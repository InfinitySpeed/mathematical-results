#!/usr/bin/env python3
"""Replay archived local proofs and report the surviving scope for any threshold."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import subprocess as sp
import sys
p=argparse.ArgumentParser()
p.add_argument('--verifier',required=True)
p.add_argument('--target',type=int,default=117)
p.add_argument('--jobs',type=int,default=1)
p.add_argument('--remaining',action='store_true',help='print uncovered canonical profiles')
a=p.parse_args()
index=json.loads(Path('evidence/proofs-index.json').read_text())
def run(x):
    d=Path(x['directory'])
    with (d/'proof.drat').open('rb') as f:
        assert hashlib.file_digest(f,'sha256').hexdigest()==x['proof_sha256']
    meta=json.loads((d/'result.json').read_text())
    assert meta['axes']==x['axes'] if x['kind']=='core' else meta['options'][meta['options'].index('--axes')+1]==x['axes']
    r=sp.run([sys.executable,'core.py' if x['kind']=='core' else 'solve.py',
              str(d),'--replay','--verifier',a.verifier],text=True,capture_output=True,check=True)
    if 'UNSAT_VERIFIED' not in r.stdout:raise RuntimeError(d)
    return x['axes']
with ThreadPoolExecutor(max_workers=a.jobs) as ex:
    proved=set(ex.map(run,(x for x in index if a.target>=x['min_target'])))
plan=[l.split()[1] for l in sp.check_output(['./conway','plan',str(a.target)],text=True).splitlines()]
assert len(set(plan))==len(plan)
remaining=[x for x in plan if x not in proved]
print(f'target={a.target} admissible={len(plan)} excluded={len(plan)-len(remaining)} remaining={len(remaining)}')
if a.remaining:print('\n'.join(remaining))
