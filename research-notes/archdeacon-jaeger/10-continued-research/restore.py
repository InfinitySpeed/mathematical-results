"""Reassemble an unchanged archive and verify SHA-256, using Python only."""
import hashlib
import json
from pathlib import Path
import sys
base=Path(__file__).resolve().parent
catalog=json.loads((base/'manifest.json').read_text())
names={r['name'] for r in catalog}
wanted=set(sys.argv[1:]) or names
if wanted-names:
    sys.exit('Unknown archive(s): '+', '.join(sorted(wanted-names)))
dst=base/'restored'
dst.mkdir(exist_ok=True)
for record in catalog:
    if record['name'] not in wanted:continue
    data=b''.join((base/p).read_bytes() for p in (record.get('parts') or [record['path']]))
    if len(data)!=record['bytes'] or hashlib.sha256(data).hexdigest()!=record['sha256']:
        raise SystemExit('Integrity check failed: '+record['name'])
    (dst/record['name']).write_bytes(data)
print('Verified and restored',len(wanted),'archives')
