"""Complete the distant adjacency matrix after a verified shell incidence."""
from pathlib import Path
import argparse, itertools as it,json,time
import numpy as np
from ortools.sat.python import cp_model
from shell import B_from_rows,verify_B,verify_A

def block_checks(H,B,K,d,la,mu):
    m=B.shape[1]; a=la-mu
    return {'symmetric':bool(np.array_equal(K,K.T)),'zero_diag':bool(np.all(np.diag(K)==0)),
            'binary':bool(np.all((K==0)|(K==1))),'degrees':bool(np.all(K.sum(0)+B.sum(0)==d)),
            'cross_equation':bool(np.array_equal(H@B+B@K,mu+a*B)),
            'remote_equation':bool(np.array_equal(K@K+B.T@B,(d-mu)*np.eye(m,dtype=np.int16)+a*K+mu))}
def complete(H,B,d=14,la=1,mu=2,seconds=60,cores=1,linear=False):
    m=B.shape[1]; s=B.shape[0]; a=la-mu
    M=cp_model.CpModel()
    D=mu+a*B-H@B
    I=B.T@B
    if np.min(D)<0:
        return {'status':'negative cross demand'},None
    K={}
    allowed=[set()for _ in range(m)]
    # Forbid an edge if its forced contribution violates either shell row equation,
    # or if its endpoints would have too many common neighbors already in the shell.
    for i,j in it.combinations(range(m),2):
        if I[i,j]>la or np.any(B[:,i]>D[:,j]) or np.any(B[:,j]>D[:,i]):continue
        K[i,j]=M.new_bool_var(f'K{i}:{j}')
        allowed[i].add(j);allowed[j].add(i)
    def ex(i,j):return K.get((min(i,j),max(i,j)),0)
    for i in range(m):
        M.add(sum(ex(i,j)for j in allowed[i])==d-int(B[:,i].sum()))
        for w in range(s):
            M.add(sum(ex(i,j)for j in allowed[i]if B[w,j])==int(D[w,i]))
    if not linear:
        for i,j in it.combinations(range(m),2):
            z=[]
            for k in sorted(allowed[i]&allowed[j]):
                v=M.new_bool_var(f'w{i}:{j}:{k}')
                M.add_multiplication_equality(v,[ex(i,k),ex(j,k)])
                z.append(v)
            M.add(sum(z)==mu-int(I[i,j])+a*ex(i,j))
    solver=cp_model.CpSolver()
    solver.parameters.max_time_in_seconds=seconds
    solver.parameters.num_search_workers=cores
    st=solver.solve(M)
    p={'status':solver.status_name(st),'time':solver.wall_time,'possible_remote_edges':len(K),'branches':solver.num_branches,'linear_only':linear}
    if st in (cp_model.OPTIMAL,cp_model.FEASIBLE):
        rv=np.zeros((m,m),dtype=np.int16)
        for (i,j),v in K.items():rv[i,j]=rv[j,i]=solver.value(v)
        c=block_checks(H,B,rv,d,la,mu)
        assert all(w for k,w in c.items()if k!='remote_equation' or not linear)
        p['block_checks']=c
        return p,rv
    return p,None
def control():
    # Petersen, disjointness graph on the two-subsets of a five-set.
    sites=[set(k)for k in it.combinations(range(5),2)]
    A=np.array([[int(not (x&y))for y in sites]for x in sites],dtype=np.int16)
    sh=np.flatnonzero(A[0])
    rem=[j for j in range(1,10)if not A[0,j]]
    H=A[np.ix_(sh,sh)];B=A[np.ix_(sh,rem)]
    p,Ki=complete(H,B,d=3,la=0,mu=1,seconds=3)
    assert Ki is not None
    AA=np.block([[np.zeros((1,1),dtype=np.int16),np.ones((1,3),dtype=np.int16),np.zeros((1,6),dtype=np.int16)],
      [np.ones((3,1),dtype=np.int16),H,B],[np.zeros((6,1),dtype=np.int16),B.T,Ki]])
    assert np.array_equal(AA@AA,2*np.eye(10,dtype=np.int16)-AA+1)
    print(json.dumps({'control':'Petersen (10,3,0,1), reconstructed from an anchor neighborhood','verification':p}))
def run(name,linear,seconds):
    H=np.load(Path('inputs')/(name+'.npz'))['H']
    rows=json.loads(Path(name+'-B.json').read_text())
    check=verify_B(H,rows)
    assert check['n']==60 and all(check[k]for k in ('balanced','gram','simple_intersections','local_matching'))
    B=B_from_rows(rows)
    p,K=complete(H,B,linear=linear,seconds=seconds)
    if K is not None:
        chk=verify_A(H,B,K)
        if not linear:assert all(chk.values())
        p['full_99_validation']=chk
        Path(name+'-K.json').write_text(json.dumps(K.tolist())+'\n')
    print(json.dumps({'name':name,'completion':p}),flush=True)
if __name__=='__main__':
    a=argparse.ArgumentParser()
    a.add_argument('name',nargs='?')
    a.add_argument('--seconds',type=int,default=60)
    a.add_argument('--linear',action='store_true')
    x=a.parse_args()
    if x.name:run(x.name,x.linear,x.seconds)
    else:control()
