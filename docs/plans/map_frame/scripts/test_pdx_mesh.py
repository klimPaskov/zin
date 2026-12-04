"""The mesh writer's test: every base game mesh named here must come back byte for byte through read() and write(), and a flat mesh
the writer makes must read back to the same tokens. Run before the writer writes anything: python test_pdx_mesh.py (exit 1 on failure).
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import pdx_mesh as m
GAME = r'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV/gfx/models'
MESHES = ['border_mesh.mesh', 'border_bottom_mesh.mesh', 'hoi4_logo.mesh', 'units/ships/ships_convoy.mesh', 'nuke.mesh']
bad = 0
for rel in MESHES:
    p = os.path.join(GAME, rel); ok = m.write(m.read(p)) == open(p, 'rb').read(); bad += not ok
    print('round trip', 'ok' if ok else 'FAILED', rel)
base = m.read(os.path.join(GAME, 'hoi4_logo.mesh'))
t = m.flat_mesh(base, 'testShape', [(0, 0, 0), (1, 0, 0), (1, 0, 1), (0, 0, 1)], [(0, 1, 0)] * 4, [(1, 0, 0, 1)] * 4,
                [(0, 1), (1, 1), (1, 0), (0, 0)], [(0, 2, 1), (0, 3, 2)], 'PdxMeshBorder', 'a_d.dds', 'a_n.dds', 'a_s.dds')
b = m.write(t); tmp = os.path.join(HERE, '_test_flat.mesh'); open(tmp, 'wb').write(b)
ok = m.read(tmp) == t and m.write(m.read(tmp)) == b; os.remove(tmp); bad += not ok
print('flat mesh', 'ok' if ok else 'FAILED')
sys.exit(1 if bad else 0)
