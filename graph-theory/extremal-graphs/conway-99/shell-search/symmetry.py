"""Generate exact set-packing problems restricted to several automorphism groups."""
from pathlib import Path
import json,itertools as it,collections,argparse
import numpy as np
from shell import verify_B,grams,B_from_rows,PAIR,PIND

def permutation(colors=(0,1,2),prisms=(0,1,2,3,4,5),flips=(0,)*6):
    return [12*colors[c]+2*prisms[p]+(b^flips[p]) for c,p,b in it.product(range(3),range(6),range(2))]
base=permutation(colors=(1,2,0))
swap=permutation(colors=(1,0,2),flips=(1,)*6)
globalflip=permutation(flips=(1,)*6)
G={
'c3':[base],
'sign_s3':[base,swap],
'c3_flip':[base,globalflip],
'c3_phase5':[base,permutation(prisms=(0,2,3,4,5,1))],
'c3_pairflip':[base,permutation(prisms=(1,0,3,2,5,4))],
'c3_pairflip_bit':[base,permutation(prisms=(1,0,3,2,5,4),flips=(1,)*6)],
'c3_flip_code':[base,permutation(flips=(1,1,1,1,0,0)),permutation(flips=(1,1,0,0,1,1))],
'sign_s3_phase2':[base,swap,permutation(prisms=(1,0,3,2,5,4))],
'c3_two_cycles':[base,permutation(prisms=(1,2,0,4,5,3))],
'c3_rotate6':[base,permutation(prisms=(1,2,3,4,5,0))],
}
def run(name,seconds=12):
    from ortools.sat.python import cp_model
    a=np.load('inputs/six_prisms.npz');H=a['H'];S=[tuple(map(int,s))for s in a['supports']];Q=grams(H)
    gg=G[name];todo=set(S);orbs=[];bad=0;good=[]
    while todo:
        t=min(todo);ss={t};Q0=[t]
        for z in Q0:
            for g in gg:
                s=tuple(sorted(g[x] for x in z))
                if s not in ss:ss.add(s);Q0.append(s)
        assert ss<=todo
        todo-=ss
        orbs.append(len(ss))
        B=B_from_rows(Q0)
        E=B@B.T
        X=B.T@B;np.fill_diagonal(X,0)
        if np.max(X)>2 or np.max(E-Q)>0:bad+=1;continue
        good.append((Q0,E))
    M=cp_model.CpModel()
    xs=[M.new_bool_var('o'+str(i))for i in range(len(good))]
    pp=[[]for _ in PAIR];tri=collections.defaultdict(list)
    for i,(S1,A1) in enumerate(good):
        for s in S1:
            for tr in it.combinations(s,3):tri[tr].append(i)
        for j,k in PAIR:
            if A1[j,k]>0:pp[PIND[j,k]].append(int(A1[j,k])*xs[i])
    for (j,k),terms in zip(PAIR,pp):
        if terms or Q[j,k]:M.add(sum(terms)==int(Q[j,k]))
    M.add(sum(len(cols)*xs[i]for i,(cols,E) in enumerate(good))==60)
    for ids in tri.values():
        if len(ids)>1:M.add_at_most_one(xs[i] for i in ids)
    solver=cp_model.CpSolver()
    solver.parameters.max_time_in_seconds=seconds
    solver.parameters.num_search_workers=1
    ret=solver.solve(M)
    out={'group':name,'orbit_sizes':dict(collections.Counter(orbs)),'valid_orbits':len(good),
         'status':solver.status_name(ret),'seconds':solver.wall_time,'branches':solver.num_branches}
    if ret in (cp_model.OPTIMAL,cp_model.FEASIBLE):
        S2=[z for i,(rows,E)in enumerate(good)if solver.value(xs[i])for z in rows]
        out['verified_B']=verify_B(H,S2)
        assert len(S2)==60 and all(out['verified_B'][x]for x in ('balanced','gram','simple_intersections','local_matching'))
        Path('six_prisms-B.json').write_text(json.dumps(S2,indent=2)+'\n')
    print(json.dumps(out),flush=True)
    return 'verified_B'in out
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--seconds',type=int,default=10)
    p.add_argument('--group',choices=G)
    a=p.parse_args()
    for name in ([a.group] if a.group else G):
        if run(name,a.seconds):break
