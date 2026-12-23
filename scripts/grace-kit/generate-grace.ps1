<#
.SYNOPSIS
  Makes all of Grace's voice lines with Qwen3-TTS voice cloning, from her two reference clips.

.DESCRIPTION
  Run from this folder:
    powershell -ExecutionPolicy Bypass -File .\generate-grace.ps1
  With no parameters it uses refs\normal.mp4 + refs\normal.txt and refs\stress.mp4 + refs\stress.txt
  (or .m4a, .mp3, .wav, .mov: any file with her voice in it).
  The first run sets up a Python environment in .venv (PyTorch, qwen-tts) and downloads the model.
  The finished lines are in out\grace\<id>.mp3, and all together in grace-lines.zip.
  Rerunning skips lines that are already made with the same words.

.EXAMPLE
  .\generate-grace.ps1 -NormalRef C:\clips\normal.mp4 -NormalText "Exactly what she says in it." -StressRef C:\clips\stress.mp4 -StressText C:\clips\grace-stress.txt

.EXAMPLE
  .\generate-grace.ps1 -Only sauce1,mass1 -Force -Takes 3
#>
[CmdletBinding()]
param(
  [string]$NormalRef,           # her normal-voice clip: .mp4, .m4a, .mp3, .wav or any file with sound
  [string]$NormalText,          # exactly what she says in it: the words, or a .txt file
  [string]$StressRef,           # her high-stress clip
  [string]$StressText,          # exactly what she says in it: the words, or a .txt file
  [ValidateSet('1.7B', '0.6B')]
  [string]$Model = '1.7B',      # 0.6B needs less memory and is much faster on a CPU
  [ValidateSet('auto', 'cuda', 'cpu')]
  [string]$Device = 'auto',     # auto: the NVIDIA GPU if there is one, otherwise the CPU
  [string[]]$Only,              # only these line ids, e.g. -Only sauce1,mass1
  [switch]$NewOnly,             # only the lines the game has no recording of yet
  [switch]$Force,               # redo lines that already have a file
  [int]$Tries = 6,              # tries at a line until it sounds like her; the best is kept
  [switch]$Recheck,             # also make again the finished lines that don't sound like her
  [int]$Takes = 1,              # extra takes per line in out\takes, to pick the best
  [int]$Seed = 1234,
  [switch]$Wav,                 # also keep a .wav of each line in out\wav
  [switch]$DryRun,              # check everything and list the work, without the model
  [string]$TorchIndex = 'cu128',# PyTorch build: cu128 (RTX 20xx to 50xx), cu126, or cpu
  [switch]$Reinstall            # set up the Python environment again
)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$env:PYTHONUTF8 = '1'
$env:PYTHONIOENCODING = 'utf-8'
$env:HF_HUB_DISABLE_SYMLINKS_WARNING = '1'

function Say($text) { Write-Host "== $text" -ForegroundColor Cyan }
function Fail($text) { Write-Host "!! $text" -ForegroundColor Red; exit 1 }
function Run($exe, [string[]]$argList) {
  & $exe @argList
  if ($LASTEXITCODE -ne 0) { Fail "This step failed (exit code $LASTEXITCODE): $exe $($argList -join ' ')" }
}

# --- 1. Python (3.10 to 3.12; the Qwen3-TTS README recommends 3.12) ---------------------
$venvPy = Join-Path $PSScriptRoot '.venv\Scripts\python.exe'
if ($Reinstall -and (Test-Path '.venv')) { Say 'Removing the old .venv'; Remove-Item -Recurse -Force '.venv' }
if (-not (Test-Path $venvPy)) {
  $python = $null
  $ErrorActionPreference = 'Continue'  # a missing or Store-stub python writes to stderr; that's fine here
  foreach ($c in 'py -3.12', 'py -3.11', 'py -3.10', 'python', 'python3') {
    $parts = $c -split ' '
    if (-not (Get-Command $parts[0] -ErrorAction SilentlyContinue)) { continue }
    $extra = @($parts | Select-Object -Skip 1)
    try { $ver = & $parts[0] @extra -c 'import sys; print(*sys.version_info[:2], sep=chr(46))' 2>$null } catch { continue }
    if ($LASTEXITCODE -eq 0 -and "$ver" -match '^3\.(10|11|12)$') { $python = $parts; break }
  }
  $ErrorActionPreference = 'Stop'
  if (-not $python) {
    Fail ('Python 3.10, 3.11 or 3.12 was not found. Install Python 3.12 from https://www.python.org/downloads/windows/ ' +
          '(tick "Add python.exe to PATH"), open a new PowerShell window, and run this again.')
  }
  Say "Making a Python environment in .venv with $($python -join ' ') ($ver)"
  $extra = @($python | Select-Object -Skip 1)
  Run $python[0] ($extra + @('-m', 'venv', '.venv'))
}

# --- 2. Packages: PyTorch (CUDA build for an NVIDIA GPU), then qwen-tts ------------------
$hasNvidia = [bool](Get-Command nvidia-smi -ErrorAction SilentlyContinue)
if (-not $hasNvidia) { $flavor = 'cpu' } else { $flavor = $TorchIndex }  # a CUDA build runs on the CPU too
$marker = Join-Path $PSScriptRoot ".venv\grace-installed-v3-$flavor.txt"
if (-not (Test-Path $marker)) {
  if ($flavor -eq 'cpu') {
    if (-not $hasNvidia) {
      Write-Host 'No NVIDIA GPU found (nvidia-smi is missing), so this runs on the CPU: slow, but it works. -Model 0.6B is much faster there.' -ForegroundColor Yellow
    }
  } else {
    Say 'NVIDIA GPU found:'
    & nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader
  }
  Say 'Installing packages (a few GB the first time)'
  Run $venvPy @('-m', 'pip', 'install', '--upgrade', 'pip')
  Run $venvPy @('-m', 'pip', 'install', 'torch', 'torchaudio', '--index-url', "https://download.pytorch.org/whl/$flavor")
  # av reads the sound out of .mp4 and other video files when ffmpeg isn't installed
  # sherpa-onnx checks that each line sounds like her
  Run $venvPy @('-m', 'pip', 'install', 'qwen-tts==0.1.1', 'av', 'sherpa-onnx')
  Get-ChildItem (Join-Path $PSScriptRoot '.venv') -Filter 'grace-installed-*.txt' | Remove-Item -Force
  Set-Content -Path $marker -Value (Get-Date -Format s)
}
& $venvPy -c "import torch; print('PyTorch', torch.__version__, '| GPU:', torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'none, using the CPU')"
if ($LASTEXITCODE -ne 0) { Fail 'PyTorch did not load. Run again with -Reinstall.' }

# --- 3. Her reference clips and what she says in each ------------------------------------
function Find-Ref($name) {
  foreach ($ext in 'mp4', 'm4a', 'mov', 'mp3', 'wav', 'flac', 'ogg', 'aac', 'webm') {
    $p = Join-Path $PSScriptRoot "refs\$name.$ext"
    if (Test-Path $p) { return $p }
  }
  return $null
}
function Ask-Path($label, $value, $default) {
  if (-not $value) { $value = $default }
  while (-not $value -or -not (Test-Path -LiteralPath $value)) {
    if ($value) { Write-Host "Not found: $value" -ForegroundColor Yellow }
    $value = (Read-Host "Path to Grace's $label clip").Trim('"', ' ')
  }
  return (Resolve-Path -LiteralPath $value).Path
}
function Ask-Text($label, $value, $default) {
  if (-not $value -and (Test-Path $default)) { $value = $default }
  while (-not $value) {
    $value = (Read-Host "Exactly what she says in the $label clip (or a path to a .txt file)").Trim()
  }
  return $value
}
$NormalRef = Ask-Path 'normal-voice' $NormalRef (Find-Ref 'normal')
$NormalText = Ask-Text 'normal-voice' $NormalText (Join-Path $PSScriptRoot 'refs\normal.txt')
$StressRef = Ask-Path 'high-stress' $StressRef (Find-Ref 'stress')
$StressText = Ask-Text 'high-stress' $StressText (Join-Path $PSScriptRoot 'refs\stress.txt')
# Typed words go to Python through a .txt file, since Windows PowerShell can drop quote marks from arguments
function As-TextFile($value, $name) {
  if ($value -match '\.txt$' -and (Test-Path -LiteralPath $value)) { return (Resolve-Path -LiteralPath $value).Path }
  New-Item -ItemType Directory -Force -Path (Join-Path $PSScriptRoot 'out') | Out-Null
  $file = Join-Path $PSScriptRoot "out\$name"
  [System.IO.File]::WriteAllText($file, $value, (New-Object System.Text.UTF8Encoding $false))
  return $file
}
$NormalText = As-TextFile $NormalText 'ref-normal.txt'
$StressText = As-TextFile $StressText 'ref-stress.txt'

# ffmpeg is optional: the script reads the clips with it if it's there, and with the av package otherwise
if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
  Say 'Reading the clips with ffmpeg'
} else {
  Write-Host ('ffmpeg is not installed, so the clips are read with the av package instead. If that fails on a clip, ' +
              'install ffmpeg with: winget install ffmpeg (then open a new PowerShell window).') -ForegroundColor Yellow
}

# --- 4. Make the lines -------------------------------------------------------------------
$pyArgs = @('generate_grace.py',
  '--normal-ref', $NormalRef, '--normal-text', $NormalText,
  '--stress-ref', $StressRef, '--stress-text', $StressText,
  '--model', $Model, '--device', $Device, '--takes', "$Takes", '--tries', "$Tries", '--seed', "$Seed")
if ($Only) { $pyArgs += @('--only') + @($Only | ForEach-Object { $_ -split ',' } | Where-Object { $_ }) }
if ($NewOnly) { $pyArgs += '--new-only' }
if ($Force) { $pyArgs += '--force' }
if ($Recheck) { $pyArgs += '--recheck' }
if ($Wav) { $pyArgs += '--wav' }
if ($DryRun) { $pyArgs += '--dry-run' }
Say 'Generating Grace''s lines'
Run $venvPy $pyArgs

if (-not $DryRun) {
  Say 'Listen to a few in out\grace, then attach grace-lines.zip (in this folder) in the chat.'
  if (Test-Path 'out\report.csv') { Write-Host 'Lengths, and any line worth a listen, are in out\report.csv.' }
}
