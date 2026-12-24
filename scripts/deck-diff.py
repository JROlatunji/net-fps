"""What's changed in the plan deck: words, and pieces moved, added, resized or deleted.
    python scripts/deck-diff.py docs/decks/level-2-plan.pptx <the deck as it is now.pptx>     (needs python-pptx)
Export the deck from Google Drive as .pptx first. Once it's been talked about, save the new one over the old."""
import sys
from pptx import Presentation

IN = 914400


def read(path):
    out = {}
    for n, s in enumerate(Presentation(path).slides, 1):
        title = s.shapes.title.text_frame.text if s.shapes.title is not None else ''
        note = s.notes_slide.notes_text_frame.text if s.has_notes_slide and s.notes_slide.notes_text_frame else ''
        out[s.slide_id] = (n, title, note, {h.shape_id: h for h in s.shapes})
    return out


def what(h):
    t = h.text_frame.text.strip().replace('\n', ' / ') if h.has_text_frame else ''
    try:
        kind = str(h.auto_shape_type).split(' ')[0].lower()
    except (ValueError, AttributeError):
        kind = 'text' if h.has_text_frame else 'line or picture'
    col = [e.get('val') for e in h._element.spPr.xpath('./a:solidFill/*')] if hasattr(h._element, 'spPr') else []
    name = f"{(col or [''])[0]} {kind} ({h.name.split(';')[1] if ';' in h.name else h.name})".strip()  # (accent1 yellow, 2 blue, 3 pink, 4 red, 5 green)
    return f'{name!r}' + (f' “{t[:60]}”' if t else '')


where = lambda h: tuple(round((v or 0) / IN, 2) for v in (h.left, h.top, h.width, h.height))
old, new = read(sys.argv[1]), read(sys.argv[2])
changes = 0
for i, (n, title, note, shapes) in new.items():
    lines = []
    if i not in old:
        lines = ['NEW SLIDE'] + [f'  has {what(h)} at {where(h)[:2]}' for h in shapes.values()]
    else:
        m, t0, note0, was = old[i]
        if m != n: lines.append(f'moved from {m}')
        if note != note0: lines.append(f'speaker notes now: {note}')
        for k, h in shapes.items():
            if k not in was:
                lines.append(f'ADDED {what(h)} at {where(h)}')
                continue
            o = was[k]
            a, b = (x.text_frame.text if x.has_text_frame else '' for x in (o, h))
            if a != b: lines.append(f'WORDS {o.name!r}:\n      was: {a}\n      now: {b}')
            p, q = where(o), where(h)
            if max(abs(u - v) for u, v in zip(p[:2], q[:2])) > 0.04: lines.append(f'MOVED {what(h)} {p[:2]} -> {q[:2]}')
            if max(abs(u - v) for u, v in zip(p[2:], q[2:])) > 0.04: lines.append(f'RESIZED {what(h)} {p[2:]} -> {q[2:]}')
        lines += [f'DELETED {what(o)} from {where(o)[:2]}' for k, o in was.items() if k not in shapes]
    if lines:
        changes += len(lines)
        print(f'\nSlide {n}: {title}')
        for l in lines: print('  ' + l)
for i, (n, title, *_) in old.items():
    if i not in new:
        changes += 1
        print(f'\nDELETED SLIDE {n}: {title}')
print(f'\n{changes} changes' if changes else 'nothing changed')
