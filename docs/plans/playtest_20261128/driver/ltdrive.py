"""Hold one HOI4 Live Tools 1.4.0 stdio MCP server open for the ZIN Windows playtest of 28 November 2026.

usage: python ltdrive.py RUN_DIR          (runs until RUN_DIR/stop exists or the server exits)
       python ltdrive.py call RUN_DIR TOOL '{json args}' [timeout_s]   (one tool call through the running driver)

The server is not registered in any client configuration: this driver starts it with HOI4_LIVE_MODE=test, its own
artifacts folder and a call log, so no global or project settings change. Requests go in as RUN_DIR/req/<id>.json and
replies come back as RUN_DIR/resp/<id>.json; images in a reply are written beside it as <id>_<n>.png.
"""
import base64
import json
import os
import pathlib
import subprocess
import sys
import threading
import time
import uuid

LAUNCHER = pathlib.Path(os.environ['LOCALAPPDATA']) / 'hoi4-live-tools' / 'app' / 'hoi4-live-tools.cmd'
STEAM_VARS = ('SteamAppId', 'SteamGameId', 'STEAM_COMPAT_CLIENT_INSTALL_PATH', 'SteamClientLaunch', 'SteamEnv')


def serve(run):
    (run / 'req').mkdir(parents=True, exist_ok=True)
    (run / 'resp').mkdir(parents=True, exist_ok=True)
    env = {k: v for k, v in os.environ.items() if k not in STEAM_VARS}
    env['HOI4_LIVE_MODE'] = 'test'
    env['HOI4_LIVE_ARTIFACTS'] = str(run / 'artifacts')
    env['HOI4_LIVE_CALL_LOG'] = str(run / 'calls.jsonl')
    log = open(run / 'server.stderr.log', 'ab')
    p = subprocess.Popen(['cmd.exe', '/d', '/c', str(LAUNCHER)], stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                         stderr=log, env=env)
    (run / 'driver.pid').write_text(f'{os.getpid()} server {p.pid}')
    pending = {}

    def send(msg):
        p.stdin.write((json.dumps(msg) + '\n').encode('utf-8'))
        p.stdin.flush()

    def reader():
        for line in p.stdout:
            try:
                msg = json.loads(line)
            except ValueError:
                continue
            rid = msg.get('id')
            if rid is None:
                continue
            name = pending.pop(rid, str(rid))
            out = run / 'resp' / f'{name}.json'
            res = msg.get('result') or {}
            for i, part in enumerate(res.get('content', [])):
                if part.get('type') == 'image' and part.get('data'):
                    img = run / 'resp' / f'{name}_{i}.png'
                    img.write_bytes(base64.b64decode(part['data']))
                    part['data'] = f'<written to {img}>'
            tmp = out.with_suffix('.tmp')
            tmp.write_text(json.dumps(msg, ensure_ascii=False, indent=1), encoding='utf-8')
            tmp.replace(out)

    threading.Thread(target=reader, daemon=True).start()
    pending[0] = '_initialize'
    send({'jsonrpc': '2.0', 'id': 0, 'method': 'initialize',
          'params': {'protocolVersion': '2025-06-18', 'capabilities': {},
                     'clientInfo': {'name': 'zin-playtest-driver', 'version': '1'}}})
    for _ in range(600):
        if (run / 'resp' / '_initialize.json').exists():
            break
        time.sleep(0.1)
    send({'jsonrpc': '2.0', 'method': 'notifications/initialized'})
    n = 1
    while p.poll() is None and not (run / 'stop').exists():
        for req in sorted((run / 'req').glob('*.json')):
            try:
                body = json.loads(req.read_text(encoding='utf-8'))
            except ValueError:
                continue
            req.unlink()
            pending[n] = req.stem
            send({'jsonrpc': '2.0', 'id': n, 'method': 'tools/call',
                  'params': {'name': body['tool'], 'arguments': body.get('args', {})}})
            n += 1
        time.sleep(0.2)
    try:
        p.stdin.close()
    except OSError:
        pass
    try:
        p.wait(timeout=60)
    except subprocess.TimeoutExpired:
        p.kill()
    print('server exit', p.returncode)


def call(run, tool, args, timeout):
    rid = time.strftime('%H%M%S') + '_' + tool + '_' + uuid.uuid4().hex[:4]
    tmp = run / 'req' / f'{rid}.tmp'
    tmp.write_text(json.dumps({'tool': tool, 'args': args}), encoding='utf-8')
    tmp.replace(run / 'req' / f'{rid}.json')
    out = run / 'resp' / f'{rid}.json'
    t0 = time.time()
    while not out.exists():
        if time.time() - t0 > timeout:
            print(f'TIMEOUT after {timeout}s; the reply will land in {out}')
            return 2
        time.sleep(0.3)
    msg = json.loads(out.read_text(encoding='utf-8'))
    if 'error' in msg:
        print('RPC ERROR', json.dumps(msg['error'], ensure_ascii=False))
        return 1
    res = msg['result']
    for part in res.get('content', []):
        if part.get('type') == 'text':
            print(part['text'])
        else:
            print('[image]', part.get('data'))
    if res.get('isError'):
        print('(tool reported an error)')
        return 1
    return 0


if __name__ == '__main__':
    if sys.argv[1] == 'call':
        run = pathlib.Path(sys.argv[2])
        args = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
        sys.exit(call(run, sys.argv[3], args, int(sys.argv[5]) if len(sys.argv) > 5 else 900))
    serve(pathlib.Path(sys.argv[1]))
