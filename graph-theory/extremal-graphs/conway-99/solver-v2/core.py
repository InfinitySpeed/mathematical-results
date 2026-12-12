#!/usr/bin/env python3
"""Certify a local rooted profile impossible using only its missing-cell core."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess as sp
import time

def sha(path):
    with path.open('rb') as f:
        return hashlib.file_digest(f,'sha256').hexdigest()

def audit(p, path, axes):
    path.mkdir(parents=True,exist_ok=False)
    base=path/'core.cnf';cert=path/'proof.drat';start=time.monotonic()
    opts=['--core-project'] if p.project else []
    x=sp.run([p.kernel,'core',str(base),'--axes',axes,*opts],text=True,capture_output=True,check=True)
    obj=dict(axes=axes,edges=axes.count('1'),status='UNKNOWN',generation=x.stderr.strip(),project=p.project,
             cnf_sha256=sha(base),cnf_bytes=base.stat().st_size)
    with (path/'solver.txt').open('wb') as f:
        try:
            r=sp.run([p.solver,'-q',str(base),str(cert)],stdout=f,stderr=sp.STDOUT,timeout=p.seconds)
        except sp.TimeoutExpired:
            r=None
    obj['search_seconds']=round(time.monotonic()-start,5)
    if r is not None and r.returncode==20:
        obj['status']='UNSAT_UNVERIFIED'
        if p.verifier:
            q=sp.run([p.verifier,str(base),str(cert)],capture_output=True,timeout=max(30,p.seconds))
            (path/'verify.txt').write_bytes(q.stdout+q.stderr)
            if b's VERIFIED' in q.stdout.splitlines():obj['status']='UNSAT_VERIFIED'
        obj['proof_sha256']=sha(cert)
    elif r is not None and r.returncode==10:
        obj['status']='RELAXATION_SAT'
    if obj['status'] in ['RELAXATION_SAT','UNKNOWN']:
        cert.unlink(missing_ok=True)
    obj['elapsed_seconds']=round(time.monotonic()-start,5)
    (path/'result.json').write_text(json.dumps(obj,indent=2)+'\n')
    return obj

if __name__=='__main__':
    a=argparse.ArgumentParser()
    a.add_argument('out',type=Path)
    a.add_argument('--kernel',default='./conway')
    a.add_argument('--solver',default='kissat')
    a.add_argument('--verifier')
    a.add_argument('--target',type=int,default=117)
    a.add_argument('--seconds',type=float,default=5)
    a.add_argument('--limit',type=int)
    a.add_argument('--only-edges',type=int)
    a.add_argument('--start',type=int,default=0)
    a.add_argument('--replay',action='store_true')
    a.add_argument('--project',action='store_true')
    p=a.parse_args()
    if p.replay:
        old=json.loads((p.out/'result.json').read_text())
        if 'proof_sha256' not in old or not p.verifier:raise ValueError('replay needs a proof and verifier')
        cnf=p.out/'replay.cnf'; proof=p.out/'proof.drat'
        sp.run([p.kernel,'core',str(cnf),'--axes',old['axes'],*(['--core-project'] if old.get('project') else [])],check=True)
        if sha(cnf)!=old['cnf_sha256'] or sha(proof)!=old['proof_sha256']:raise ValueError('hash mismatch')
        r=sp.run([p.verifier,str(cnf),str(proof)],capture_output=True,timeout=max(30,p.seconds))
        if b's VERIFIED' not in r.stdout.splitlines():raise ValueError('proof rejected')
        print('UNSAT_VERIFIED')
        raise SystemExit(0)
    p.out.mkdir(parents=True,exist_ok=False)
    plan=sp.check_output([p.kernel,'plan',str(p.target)],text=True).splitlines()
    plan=[x.split()[1] for x in plan if p.only_edges is None or int(x.split()[0])==p.only_edges]
    plan=plan[p.start:p.start+p.limit if p.limit is not None else None]
    results=[]
    for i,axes in enumerate(plan,p.start):
        r=audit(p,p.out/f'{i:03d}-{axes}',axes)
        results.append(r);print(r['edges'],axes,r['status'],r['elapsed_seconds'],flush=True)
    (p.out/'summary.json').write_text(json.dumps(results,indent=2)+'\n')
