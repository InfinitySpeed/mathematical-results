"""Conway triangle-shell construction and exact verification."""
from pathlib import Path
import itertools as it
import json
import random
import sys
import numpy as np
from scipy.sparse.csgraph import connected_components
from scipy.sparse import csr_matrix
N=36
R=60
PAIR=list(it.combinations(range(N),2))
PIND={p:i for i,p in enumerate(PAIR)}
TUP=np.array(list(it.combinations(range(12),2)),dtype=np.int16)
COL=np.array([i//12 for i in range(N)])
C=(COL[:,None]==np.arange(3)[None,:]).astype(np.int16)
def shell(seed=None,prism=False,sizes=(12,)):
    """Between-color matchings normalized on the first two color pairs.
    Component partitions here constrain the generator only, not the general model.
    """
    assert sum(sizes)==12 and all(m%2==0 for m in sizes)
    rnd=random.Random(seed)
    H=np.zeros((N,N),dtype=np.int16)
    def edge(a,b):
        H[a,b]=H[b,a]=1
    s=0
    for m in sizes:
        indices=list(range(s,s+m))
        v=indices[:]
        if not prism:rnd.shuffle(v)
        for t,i in enumerate(indices):
            edge(i,12+i);edge(i,24+i);edge(12+i,24+v[t])
        for c in range(3):
            pairing=indices[:]
            if not prism:rnd.shuffle(pairing)
            for i,j in zip(pairing[::2],pairing[1::2]):edge(i+12*c,j+12*c)
        s+=m
    return H
def grams(H):
    return 12*np.eye(N,dtype=np.int16)-H-H@H+2-C@C.T
def residual(H,B):
    return grams(H)-B@B.T
def components(H):
    c,lab=connected_components(csr_matrix(H),directed=False)
    return c,lab,np.bincount(lab,minlength=c)
def supports(H):
    Q=grams(H)
    assert np.all(Q>=0)
    k,lab,sizes=components(H)
    assert all(x%6==0 for x in sizes)
    groups=[TUP+12*j for j in range(3)]
    groups=[p[Q[p[:,0],p[:,1]]>0]for p in groups]
    sols=[]
    # Enumerate exactly, with vectorized compatibility for the two final vertices.
    for a in groups[0]:
        ok1=groups[1][np.all(Q[np.ix_(groups[1].flatten(),a)].reshape(-1,4)>0,axis=1)]
        ok2=groups[2][np.all(Q[np.ix_(groups[2].flatten(),a)].reshape(-1,4)>0,axis=1)]
        for b in ok1:
            ok=ok2[np.all(Q[np.ix_(ok2.flatten(),b)].reshape(-1,4)>0,axis=1)]
            if not len(ok):continue
            u=np.column_stack([np.tile(np.r_[a,b],(len(ok),1)),ok])
            # For shell vertex z versus proposed distant vertex x, the
            # shell already supplies H b common neighbors. It cannot exceed
            # 2 - b, including z NOT selected (the latter cap is easy to miss).
            hs=H[u].sum(axis=1)
            hs[np.arange(len(u))[:,None],u]+=1
            ok=u[np.max(hs,axis=1)<=2]
            if k>1:ok=ok[np.all(np.sum(lab[ok][:,None,:]==np.arange(k)[None,:,None],axis=2)==sizes[None,:]//6,axis=1)]
            if len(ok):sols.append(ok)
    return np.vstack(sols) if sols else np.zeros((0,6),dtype=np.int16)

def B_from_rows(rows):
    B=np.zeros((N,len(rows)),dtype=np.int16)
    for j,s in enumerate(rows):
        if len(set(s))!=6 or any(v<0 or v>=N for v in s):raise ValueError('bad support')
        B[s,j]=1
    return B
def verify_B(H,rows,full=True):
    B=B_from_rows(rows)
    p=B.T@B; np.fill_diagonal(p,0)
    return dict(n=len(rows),distinct=len({tuple(sorted(x))for x in rows}),
                balanced=bool(np.all(C.T@B==2)),gram=bool(np.array_equal(grams(H),B@B.T)),
                simple_intersections=bool(np.max(p,initial=0)<=2),
                local_matching=bool(np.max((H@B+B),initial=0)<=2))
def verify_A(H,B,K):
    A=np.block([[np.ones((3,3),dtype=np.int16)-np.eye(3,dtype=np.int16),C.T,np.zeros((3,60),dtype=np.int16)],
                [C,H,B],[np.zeros((60,3),dtype=np.int16),B.T,K]])
    want=12*np.eye(99,dtype=np.int16)-A+2
    checks={'shape':A.shape==(99,99),'symmetric':bool(np.array_equal(A,A.T)),
            'diagonal_zero':bool(np.all(np.diag(A)==0)),
            'binary':bool(np.all((A==0)|(A==1))), 'degree14':bool(np.all(A.sum(1)==14)),
            'strong_regularity':bool(np.array_equal(A@A,want))}
    return checks
def run():
    out=Path('inputs');out.mkdir(exist_ok=True)
    sols={'six_prisms':shell(prism=True)}
    targets=[('connected',(12,)),('one_prism',(2,10)),('two_prisms',(2,2,8)),('two_equal_large',(6,6))]
    for name,sizes in targets:
        for i in range(1000):
            H=shell(seed=i,sizes=sizes)
            _,_,sz=components(H)
            if np.all(grams(H)>=0) and sorted(sz.tolist())==sorted(3*x for x in sizes):
                sols[name]=H;break
        else: raise RuntimeError(name)
    for name,H in sols.items():
        B=supports(H)
        np.savez(out/(name+'.npz'),H=H,supports=B)
        print(name,components(H)[2].tolist(),len(B),flush=True)
if __name__=='__main__':run()
