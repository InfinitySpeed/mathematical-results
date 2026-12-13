"""Find a shell incidence using paired complementary face labels.
This is a restricted construction; failure is not an exclusion of a shell.
"""
import argparse,itertools as it,collections,json,time
from pathlib import Path
import numpy as np
from ortools.sat.python import cp_model
from shell import shell,verify_B
P=list(it.combinations(range(6),2))
F=sorted(set(it.permutations((0,0,1,1,2,2))))
IND={q:i for i,q in enumerate(F)}
groups=collections.defaultdict(list)
for i,f in enumerate(F):
    for p,q in P:groups[p,q,f[p],f[q]].append(i)
def setup(seconds,seed,workers=1):
    s=cp_model.CpSolver()
    s.parameters.max_time_in_seconds=seconds
    s.parameters.num_search_workers=workers
    s.parameters.random_seed=seed
    return s
def getrows(seed,limit):
    M=cp_model.CpModel()
    b=[M.new_bool_var('f'+str(i)) for i in range(len(F))]
    for (p,q,c,d),lst in groups.items():M.add(sum(b[i] for i in lst)==(2 if c==d else 4))
    M.add(b[0]==1)
    import random
    rnd=random.Random(seed)
    M.minimize(sum(rnd.randint(0,100)*v for v in b))
    return M,b
def parity_worker(R,seed,seconds):
    M=cp_model.CpModel()
    v=[[M.new_bool_var(f'b{i}:{j}')for j in range(6)]for i in range(30)]
    for i in range(30): M.add(v[i][0]==0) # complementing a whole row leaves its pair unchanged
    for j in range(6): M.add(v[0][j]==0) # independent prism face switches
    def xor(x,y,name):
        t=M.new_bool_var(name)
        M.add_bool_xor((x,y,t.Not()))
        return t
    g=collections.defaultdict(list)
    for r,f in enumerate(R):
        for p,q in P:g[p,q,f[p],f[q]].append(xor(v[r][p],v[r][q],f'pair:{r}:{p}:{q}'))
    for (p,q,c,d),lst in g.items():M.add(sum(lst)==(1 if c==d else 2))
    n_conf=0
    for i,j in it.combinations(range(len(R)),2):
        subset=[k for k in range(6) if R[i][k]==R[j][k]]
        if len(subset)<=2:continue
        n_conf+=1
        z=[xor(v[i][k],v[j][k],f'dist:{i}:{j}:{k}')for k in subset]
        M.add_linear_constraint(sum(z),len(subset)-2,2)
    s=setup(seconds,seed)
    st=s.solve(M)
    if st in (cp_model.OPTIMAL,cp_model.FEASIBLE):
        rows=[]
        for i,f in enumerate(R):
            z=[s.value(w)for w in v[i]]
            for flip in range(2):rows.append(sorted(f[j]*12+2*j+(z[j]^flip)for j in range(6)))
        return s.status_name(st),rows,n_conf
    return s.status_name(st),None,n_conf
def run(count,seconds=15):
    C,b=getrows(111,seconds)
    for trial in range(count):
        s=setup(5,111+trial)
        st=s.solve(C)
        if st not in (cp_model.FEASIBLE,cp_model.OPTIMAL):
            print(json.dumps({'color_status':s.status_name(st),'trial':trial}),flush=True);break
        J=[i for i,x in enumerate(b)if s.value(x)]
        R=[F[i]for i in J]
        assert len(J)==30
        C.add(sum(b[i]for i in J)<=29)
        tag,S,n=parity_worker(R,111+trial,seconds)
        print(json.dumps({'trial':trial,'parity_status':tag,'pair_conflict_rules':n}),flush=True)
        if S is not None:
            ck=verify_B(shell(prism=True),S)
            assert all(ck[x] for x in ('balanced','gram','simple_intersections','local_matching'))
            print(json.dumps({'verified_B':ck}),flush=True)
            Path('six_prisms-B.json').write_text(json.dumps(S,indent=2)+'\n');return
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--trials',type=int,default=10);p.add_argument('--seconds',type=int,default=12)
    a=p.parse_args();run(a.trials,a.seconds)
