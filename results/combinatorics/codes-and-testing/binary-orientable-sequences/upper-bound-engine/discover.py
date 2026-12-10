#!/usr/bin/env python3
"""Search from empty marks (or resume) and independently check the best upper dual."""
import argparse, json, os, re, subprocess, time
from pathlib import Path
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('order',type=int,choices=range(5,44),metavar='ORDER')
p.add_argument('--solver',required=True,type=Path)
p.add_argument('--verifier',required=True,type=Path)
p.add_argument('--workdir',required=True,type=Path)
p.add_argument('--rounds',type=int,default=3)
p.add_argument('--threads',type=int,default=4)
p.add_argument('--radius',type=int,choices=(0,1,2),default=1,help='depth for marked-class neighbourhood')
p.add_argument('--target',type=int,help='stop when certified M is at most this threshold; never an assumption')
p.add_argument('--resume',action='store_true',help='continue after all completed rounds')
a=p.parse_args()
if a.rounds<1 or a.threads<1:p.error('rounds and threads must be positive')
run=a.workdir.resolve(); solver=a.solver.resolve(strict=True); verifier=a.verifier.resolve(strict=True)
run.mkdir(exist_ok=a.resume)
n=a.order; mask=(1<<n)-1
env=os.environ|{'OMP_NUM_THREADS':str(a.threads)}
def rev(e): return int(f'{e:0{n}b}'[::-1],2)
def can(e): return min(e,rev(e))
def extend(current,raw):
    for e in raw:
        seen={e,can(e^mask)}
        todo=seen.copy()
        for _ in range(a.radius):
            todo={w for q in todo for w in (
                can((q<<1)&mask),can(((q<<1)&mask)|1),
                can(q>>1),can((q>>1)|(1<<(n-1))))}-seen
            seen.update(todo)
        current.update(w for w in seen if w!=rev(w))
def emit(obj):print(json.dumps(obj,sort_keys=True),flush=True)
saved=[]
for d in sorted(run.glob('round-*')):
    if not d.is_dir():continue
    report=d/'certified.json'
    if report.exists():
        r=json.loads(report.read_text())
        if r['order']!=n:raise RuntimeError('workdir contains another order')
        got=subprocess.check_output([verifier,'port35-best.dual','marks.txt',str(n)],cwd=d,text=True)
        if int(re.search(r'M <=\s+(\d+)',got).group(1))!=r['upper']:
            raise RuntimeError(f'resume certificate disagrees with manifest: {d}')
        saved.append((r,d))
marks=set()
for r,d in saved:
    extend(marks,map(int,(d/'last-conflicts.txt').read_text().split()))
best=min(saved,key=lambda x:x[0]['upper']) if saved else None
start=time.monotonic()
for k in range(len(saved)+1,a.rounds+1):
    if best and a.target is not None and best[0]['upper']<=a.target:break
    d=run/f'round-{k:04d}'
    if d.exists():
        if not a.resume:raise RuntimeError(f'round already exists: {d}')
        aside=run/f'interrupted-{k:04d}-{time.time_ns()}'
        d.rename(aside)
    d.mkdir(exist_ok=False)
    (d/'marks.txt').write_text(''.join(f'{x}\n' for x in sorted(marks)))
    t=time.monotonic()
    with (d/'solver.log').open('w') as f:
        subprocess.run([solver,'80',str(n),'marks.txt'],cwd=d,env=env,stderr=f,stdout=f,check=True)
    slv=time.monotonic()-t
    t=time.monotonic()
    out=subprocess.check_output([verifier,'port35-best.dual','marks.txt',str(n)],cwd=d,text=True)
    (d/'verification.log').write_text(out)
    upper=int(re.search(r'M <=\s+(\d+)',out).group(1))
    vtime=time.monotonic()-t
    raw=list(map(int,(d/'last-conflicts.txt').read_text().split()))
    r=dict(round=k,order=n,upper=upper,marks=len(marks),conflicts=len(raw),
           solver_seconds=round(slv,3),verify_seconds=round(vtime,3))
    tmp=d/'certified.tmp';tmp.write_text(json.dumps(r)+'\n');tmp.replace(d/'certified.json')
    emit(r)
    if not best or upper<best[0]['upper']:best=(r,d)
    if not raw:break
    extend(marks,raw)
if best:
    emit(dict(best=best[0],certificate_directory=best[1].name,new_wall_seconds=round(time.monotonic()-start,3)))
