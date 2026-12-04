"""Read and write the game's binary .mesh files (the PDX "@@b@" container), for simple flat meshes made by code: the map frame's band
strips and title quad (docs/plans/map_frame/README.md §8; tests: test_pdx_mesh.py). Geometry only; the textures are generated art.

The container is a sequence of tokens after the 4-byte magic "@@b@":
  '[' * depth + name + NUL                     opens an object at that depth
  '!' + u8 name length + name + type + i32 count + data
        type 'i': count int32, 'f': count float32, 's': count strings, each i32 length + bytes (the length counts the NUL)
read() returns that token list unchanged and write() serializes it back; `python pdx_mesh.py <mesh>...` checks the round trip is
byte-identical on real files before anything is written with it.
flat_mesh() builds a new mesh token list from a base game mesh's structure (its object tree and property names), with new
positions, normals, tangents, UVs, triangles, bounds and a named shader and textures.
"""
import struct, sys


def read(path):
    b = open(path, 'rb').read()
    assert b[:4] == b'@@b@', f'{path}: not a binary PDX mesh'
    i, out = 4, []
    while i < len(b):
        c = b[i:i + 1]
        if c == b'[':
            d = 0
            while b[i:i + 1] == b'[': d += 1; i += 1
            n = b.index(b'\x00', i); out.append(('obj', d, b[i:n].decode('latin-1'))); i = n + 1
        elif c == b'!':
            ln = b[i + 1]; name = b[i + 2:i + 2 + ln].decode('latin-1'); i += 2 + ln
            t = b[i:i + 1].decode(); cnt = struct.unpack_from('<i', b, i + 1)[0]; i += 5
            if t == 'i': v = list(struct.unpack_from(f'<{cnt}i', b, i)); i += 4 * cnt
            elif t == 'f': v = list(struct.unpack_from(f'<{cnt}f', b, i)); i += 4 * cnt
            elif t == 's':
                v = []
                for _ in range(cnt):
                    l = struct.unpack_from('<i', b, i)[0]; v.append(b[i + 4:i + 4 + l]); i += 4 + l
            else: raise ValueError(f'{path}: unknown property type {t!r} at {i}')
            out.append(('prop', name, t, v))
        else:
            raise ValueError(f'{path}: unexpected byte {c!r} at {i}')
    return out


def write(tokens):
    parts = [b'@@b@']
    for tk in tokens:
        if tk[0] == 'obj':
            parts.append(b'[' * tk[1] + tk[2].encode('latin-1') + b'\x00')
        else:
            _, name, t, v = tk
            nb = name.encode('latin-1')
            parts.append(b'!' + bytes([len(nb)]) + nb + t.encode() + struct.pack('<i', len(v)))
            if t == 'i': parts.append(struct.pack(f'<{len(v)}i', *v))
            elif t == 'f': parts.append(struct.pack(f'<{len(v)}f', *v))
            else:
                for s in v: parts.append(struct.pack('<i', len(s)) + s)
    return b''.join(parts)


def sz(s):
    """A string value as the container stores it (NUL-terminated)."""
    return s.encode('latin-1') + b'\x00'


def flat_mesh(base_tokens, mesh_name, positions, normals, tangents, uvs, tris, shader, diffuse, normal, specular):
    """A one-mesh token list on the object tree of base_tokens (a base game mesh with one shape and one mesh), with new data."""
    xs = [p[0] for p in positions]; ys = [p[1] for p in positions]; zs = [p[2] for p in positions]
    lo, hi = [min(xs), min(ys), min(zs)], [max(xs), max(ys), max(zs)]
    flat = lambda rows: [float(c) for r in rows for c in r]
    data = {'p': flat(positions), 'n': flat(normals), 'ta': flat(tangents), 'u0': flat(uvs), 'tri': [int(i) for t in tris for i in t],
            'min': lo, 'max': hi, 'shader': [sz(shader)], 'diff': [sz(diffuse)], 'n_tex': [sz(normal)], 'spec': [sz(specular)]}
    out, in_material, seen_shape = [], False, False
    for tk in base_tokens:
        if tk[0] == 'obj':
            name = tk[2]
            if tk[1] == 2 and seen_shape: break               # only the first shape is kept
            if tk[1] == 2: seen_shape = True; out.append(('obj', 2, mesh_name)); continue
            in_material = name == 'material'
            if name == 'skeleton': break                       # flat meshes carry no skeleton
            out.append(tk); continue
        _, name, t, v = tk
        key = 'n_tex' if (in_material and name == 'n') else name
        if key in data and not (key in ('min', 'max') and t != 'f'):
            v = data[key]
            if t == 'i' and key not in ('tri',): v = [int(x) for x in v]
        out.append(('prop', name, t, v))
    return out


if __name__ == '__main__':
    bad = 0
    for p in sys.argv[1:]:
        ok = write(read(p)) == open(p, 'rb').read(); bad += not ok
        print('round trip', 'ok ' if ok else 'FAILED', p)
    sys.exit(1 if bad else 0)
