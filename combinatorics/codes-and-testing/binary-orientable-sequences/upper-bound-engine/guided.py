#!/usr/bin/env python3
"""Try to attain a verified integral zero-price upper bound on a sparse support."""
import argparse, json, os, re, shutil, subprocess
from pathlib import Path
import resource
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('order',type=int,choices=range(5,40),metavar='ORDER')
p.add_argument('--dual',type=Path,required=True)
p.add_argument('--marks',type=Path,required=True)
p.add_argument('--paths',type=Path,required=True,help='relaxed matching path list from same dual')
p.add_argument('--clashes',type=Path,required=True,help='physical conflicts from same relaxed matching')
p.add_argument('--incumbent',type=Path,required=True,help='existing connected omission set')
p.add_argument('--support',type=Path,action='append',default=[],help='one additional support file; repeatable')
p.add_argument('--checker',type=Path,required=True,help='independent signed balance and connectivity executable')
p.add_argument('--phase',required=True)
p.add_argument('--workdir',type=Path,required=True)
p.add_argument('--slack-hot',action='store_true',help='derive the hot terminals from the verified incumbent and the upper dual')
p.add_argument('--cap',type=int,default=16)
a=p.parse_args()
soft,hard=resource.getrlimit(resource.RLIMIT_STACK)
wanted=128*1024*1024
if soft!=resource.RLIM_INFINITY and soft<wanted:
    resource.setrlimit(resource.RLIMIT_STACK,(wanted if hard==resource.RLIM_INFINITY else min(wanted,hard),hard))
if a.cap<1:p.error('cap must be positive')
root=Path(__file__).resolve().parent
n=str(a.order)
work=a.workdir.resolve();work.mkdir()
with a.dual.open() as f:
    fields=list(map(int,f.readline().split()))
    if len(fields)!=5 or fields[4]!=0:p.error('this workflow requires zero residual prices')
def run(name,args,out):
    with (work/out).open('wb') as o,(work/f'{out}.stderr').open('wb') as err:
        subprocess.run([root/name,*args],stdout=o,stderr=err,check=True)
    return (work/out).read_text() if out.endswith('.log') else None
upperlog=run('verify',[a.dual,a.marks,n],'upper.log')
m=re.search(r'bound (\d+)/(\d+) ; integral .*?M <=\s+(\d+)',upperlog)
if not m or int(m[1])%int(m[2]):p.error('a verified integral unrounded bound is required')
target=int(m[3])
def check(f,label):
    with f.open('rb') as i,(work/(label+'.log')).open('wb') as o:
        q=subprocess.run([a.checker.resolve(),n,a.phase],stdin=i,stdout=o,
                         stderr=subprocess.STDOUT)
    if q.returncode: return None
    s=(work/(label+'.log')).read_text()
    m=re.search(rf'M{n}\s*>=\s*(\d+)',s)
    return int(m[1]) if m else None
before=check(a.incumbent,'incumbent-check')
if before is None or before>target:raise RuntimeError('incumbent did not pass the independent check')
if before==target:
    print(json.dumps(dict(upper=target,lower=before,closed=True,witness=str(a.incumbent.resolve()))))
    raise SystemExit(0)
run('force',[a.dual,a.marks,n],'compulsory.txt')
extra=[]
clashes=a.clashes
if a.slack_hot:
    run('slack-probe',[a.dual,a.marks,n,a.incumbent],'slack-hot.txt')
    extra=[work/'slack-hot.txt']
    clashes=Path(os.devnull)
run('expand',[a.dual,a.marks,n,a.paths,clashes,a.incumbent,str(a.cap),*extra],'added.txt')
out=work/'candidate.omit'
# Work directory is private until a verified witness is selected. Stream
# concatenated supports and keep the original incumbent if repair fails.
with out.open('wb') as o,(work/'repair.log').open('wb') as e:
    proc=subprocess.Popen([root/'repair',n,work/'compulsory.txt'],stdin=subprocess.PIPE,
                           stdout=o,stderr=e)
    try:
        for x in [a.incumbent,*a.support,work/'compulsory.txt',work/'added.txt']:
            with x.open('rb') as i:shutil.copyfileobj(i,proc.stdin)
    except BrokenPipeError:
        pass
    finally:
        try:proc.stdin.close()
        except BrokenPipeError:pass
    status=proc.wait()
after=check(out,'candidate-check') if not status else None
if after is not None and after>target:raise RuntimeError('candidate exceeds the independent upper bound')
best=max(before,after or before)
result=out if after is not None and after>before else a.incumbent.resolve()
print(json.dumps(dict(upper=target,lower=best,closed=best==target,
                      incumbent=before,verified_candidate=after,witness=str(result))))
