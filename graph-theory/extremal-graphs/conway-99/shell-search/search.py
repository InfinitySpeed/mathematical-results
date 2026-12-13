"""Simultaneous shell neighborhoods via integer set packing."""
import argparse, itertools as it, json, time, collections
from pathlib import Path
import numpy as np
from ortools.sat.python import cp_model
from shell import grams,verify_B,PAIR,PIND

def run(name,seconds,workers,without_triples=False,seed=309,raw=False):
    a=np.load(Path('inputs')/(name+'.npz')); H=a['H']; S=a['supports']; Q=grams(H)
    model=cp_model.CpModel()
    start=time.monotonic()
    V=[model.new_bool_var('b'+str(i)) for i in range(len(S))]
    eq=[[] for _ in PAIR]
    tri=collections.defaultdict(list); on=[[] for _ in range(36)]
    for i,arr in enumerate(S.tolist()):
        for v in arr:on[v].append(i)
        for t in it.combinations(arr,2):eq[PIND[t]].append(i)
        if not without_triples:
            for t in it.combinations(arr,3):tri[t].append(i)
    for (a,b),ids in zip(PAIR,eq):
        if ids or Q[a,b]:model.add(sum(V[i] for i in ids)==int(Q[a,b]))
    for ids in on: model.add(sum(V[i] for i in ids)==10)
    model.add(sum(V)==60)
    if not without_triples:
        for ids in tri.values():
            if len(ids)>1:model.add_at_most_one(V[i] for i in ids)
    # This is sound only for the six-isomorphic-prism case: the stabilizer
    # permutes all six prism positions, globally permutes the colors, and
    # independently toggles the two faces in each prism. It acts transitively
    # on balanced six-sets. Thus any solution can contain the first support.
    if name=='six_prisms':model.add(V[0]==1)
    if raw:
        Path('models').mkdir(exist_ok=True)
        model.export_to_file(str(Path('models')/(name+'.pbtxt')))
    print(json.dumps({'name':name,'supports':len(S),'triplet_constraints':sum(len(z)>1 for z in tri.values()),'build_s':time.monotonic()-start,'phase':'start'}),flush=True)
    s=cp_model.CpSolver()
    s.parameters.max_time_in_seconds=seconds
    s.parameters.num_search_workers=workers
    s.parameters.random_seed=seed
    ret=s.solve(model)
    stats={'name':name,'phase':'done','status':s.status_name(ret),'wall_s':s.wall_time,'conflicts':s.num_conflicts,'branches':s.num_branches,'relaxed':without_triples}
    if ret in (cp_model.OPTIMAL,cp_model.FEASIBLE):
        rows=[S[i].tolist() for i,v in enumerate(V) if s.value(v)]
        chk=verify_B(H,rows)
        stats['exact_validation']=chk
        assert chk['n']==60 and chk['balanced'] and chk['gram'] and chk['local_matching']
        if not without_triples:assert chk['simple_intersections'] and chk['distinct']==60
        Path(name+('-relaxed' if without_triples else '')+'-B.json').write_text(json.dumps(rows,indent=2)+'\n')
    print(json.dumps(stats),flush=True)

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('name');p.add_argument('--seconds',type=int,default=120);p.add_argument('--workers',type=int,default=1)
    p.add_argument('--relaxed',action='store_true');p.add_argument('--export',action='store_true')
    a=p.parse_args();run(a.name,a.seconds,a.workers,a.relaxed,raw=a.export)
