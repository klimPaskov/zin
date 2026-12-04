"""In-place rewrite of a shared working file that cannot lose it (the twin of tools/content/lib/safe_rewrite.mjs, which says why).

Never `open(p, 'w').write(f(open(p).read()))`: the open truncates the file before the read. Use:

    import sys; sys.path.insert(0, '<repo>/tools/content/lib'); from safe_rewrite import rewrite_file
    rewrite_file(path, lambda text: text.replace(a, b))           # same or more lines
    rewrite_file(path, keep_lines, may_drop=len(ids))             # drops up to len(ids) lines

Reads first, refuses a result with fewer lines than it read unless told how many may go, writes a temporary file beside the
target and renames it over the target. Text is read and written as UTF-8 with newlines untouched."""
import os


def line_count(text):
    return sum(1 for l in text.split('\n') if l)


def rewrite_file(path, transform, may_drop=0, create=False):
    if not os.path.exists(path) and not create:
        raise FileNotFoundError(f'safe_rewrite: {path} does not exist')
    text = ''
    if os.path.exists(path):
        with open(path, encoding='utf-8', newline='') as f:
            text = f.read()
    new = transform(text)
    if not isinstance(new, str):
        raise ValueError(f'safe_rewrite: the transform for {path} returned no text')
    before, after = line_count(text), line_count(new)
    if after < before - may_drop:
        raise ValueError(f'safe_rewrite: {path} would go from {before} to {after} lines (at most {may_drop} may be dropped); nothing written')
    tmp = f'{path}.tmp-{os.getpid()}'
    try:
        with open(tmp, 'w', encoding='utf-8', newline='') as f:
            f.write(new)
        os.replace(tmp, path)
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)
    return before, after
