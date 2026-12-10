#!/usr/bin/env python3
"""Pair runs on identical marked sets, with independent verification."""
import argparse, json, os, re, statistics, subprocess, tempfile, time
from pathlib import Path
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--repeats',type=int,default=2)
p.add_argument('--threads',type=int,default=6)
p.add_argument('--orders',type=int,nargs='+',choices=[36,37],default=[36,37])
a=p.parse_args()
if a.repeats<1 or a.threads<1:p.error('repeats and threads must be positive')
root=Path(__file__).resolve().parent
exact={36:34357388844,37:68714778136}
for n in a.orders:
    marks=root/'fixtures'/f'marks{n}.txt'
    measured={'baseline':[],'solve':[]}
    for i in range(a.repeats):
        for solver in (('baseline','solve') if i%2==0 else ('solve','baseline')):
            env={k:v for k,v in os.environ.items() if not k.startswith('ORIENT_')}
            env['OMP_NUM_THREADS']=str(a.threads if solver=='solve' else 1)
            with tempfile.TemporaryDirectory() as d:
                t=time.monotonic()
                r=subprocess.run([root/solver,'80',str(n),marks],cwd=d,env=env,
                    stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True)
                solver_seconds=time.monotonic()-t
                t=time.monotonic()
                out=subprocess.check_output([root/'verify','port35-best.dual',marks,str(n)],cwd=d,text=True)
                verify_seconds=time.monotonic()-t
                upper=int(re.search(r'M <=\s+(\d+)',out).group(1))
                if upper!=exact[n]:raise RuntimeError(f'{solver}: unexpected bound {upper}')
                measured[solver].append(solver_seconds)
                print(json.dumps(dict(order=n,repeat=i+1,solver=solver,upper=upper,
                    solver_seconds=round(solver_seconds,3),verify_seconds=round(verify_seconds,3))),
                    flush=True)
    b,f=(statistics.median(measured[x]) for x in ('baseline','solve'))
    print(json.dumps(dict(order=n,baseline_median_s=round(b,3),new_median_s=round(f,3),
        speedup=round(b/f,3))),flush=True)
