import os;os.environ['OPENBLAS_NUM_THREADS']='1';os.environ['OMP_NUM_THREADS']='1'
import numpy as np, math,time
z=np.load('lita6488.npz')
R=6488;D=24*24; arr=[];maxs=[];scales=[]
for f in 'uvw':
 den=z[f+'_denominators'];num=z[f+'_numerators'];ptr=z[f+'_indptr'];idx=z[f+'_indices']
 L=math.lcm(*np.unique(den).tolist())
 ints=num*(L//den)
 assert len(ptr)==R+1 and ptr[-1]==len(idx)==len(ints)
 assert (idx>=0).all() and (idx<D).all()
 m=np.zeros((R,D),dtype=np.int64)
 for q in range(R):
    l,r=ptr[q:q+2]
    jj=idx[l:r]
    assert len(set(jj))==len(jj)
    m[q,jj]=ints[l:r]
 arr.append(m);maxs.append(np.abs(m).max(axis=1).tolist());scales.append(L)
scale=math.prod(scales)
B=sum(a*b*c for a,b,c in zip(*maxs))+scale
primes=(999983,999979,999961)
assert len(set(primes))==3 and all(all(p%d for d in range(2,math.isqrt(p)+1)) for p in primes)
assert math.prod(primes)>B
for p in primes:
 assert R*(p-1)**2<2**53
 u,v,w=[x%p for x in arr];start=time.monotonic()
 for q in range(D):
    I,J=divmod(q,24); j=np.flatnonzero(w[:,q])
    left=(u[j]*w[j,q,None]%p).astype('float64').T
    right=v[j].astype('float64')
    got=np.rint(left@right).astype('int64')%p
    k=np.arange(24)
    assert np.count_nonzero(got)==24 and np.all(got[I*24+k,k*24+J]==scale%p),(p,q)
 print('prime',p,'all 576 output tensor slices passed; seconds',time.monotonic()-start,flush=True)
print('EXACT via CRT, coefficient-difference bound',B,'versus modulus product',math.prod(primes))
