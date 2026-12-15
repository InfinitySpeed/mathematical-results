import math,sys,subprocess
from collections import Counter
import smooth
def trial(n,start,end,limit):
    FN=smooth.phi(n); hits=[];done=0
    for t in range(start,end+1):
        f=smooth.phi(t);A=t*t*FN*FN+f*f*(n*n-t*n);B=2*n*t*f*f
        Q=t*A*A+n*B*B
        if Q==0:print("degenerate",t);continue
        z,F=smooth.factor_batch([Q])[0];assert z==Q
        ds=[1]
        for p,e in Counter(F).items():
            old=ds[:]
            for j in range(1,e+1):
                u=p**j
                if u>limit+n:break
                ds.extend(x*u for x in old if x*u<=limit+n)
        done+=1
        for d in ds:
            if d<=n or (d-n)%t:continue
            u=(d-n)//t;q=math.isqrt(u)
            if q<2 or q*q!=u or t%q==0 or not smooth.prime(q):continue
            PH=f*q*(q-1);m=t*u
            if (FN*FN+PH*PH)%d==0:hits.append((n,m,t,q));print(hits[-1],flush=True)
    print("tried",done,"results",len(hits),flush=True)
    return hits
if __name__=='__main__':trial(1029983,1,128,1029983**2)
