from math import isqrt
from pathlib import Path
exec(Path(__file__).with_name('certify_contact.py').read_text().split('c=Q(sys.argv[1])')[0])
def sqrt(x):
    assert x[0]>0
    l=isqrt(x[0]*S); h=isqrt(x[1]*S)
    return l,h+(h*h<x[1]*S)
Zp=[i*10 for i in range(27)]
Ep=[8868]*16+[8383,7794,7145,6437,5672,4851,3975,3047,2067,1037,0]
assert all(x>=y for x,y in zip(Ep,Ep[1:]))
def epoint(x):
    for i in range(len(Zp)-1):
        if 1000*x<=Zp[i+1]*S:
            w=Zp[i+1]-Zp[i]
            nn=Ep[i]*S*w+(Ep[i+1]-Ep[i])*(1000*x-Zp[i]*S)
            den=1000000*w
            return nn//den,cd(nn,den)
    return (0,0)
def rhs(z,y,new):
    e=(epoint(z[1])[0],epoint(z[0])[1]) if new else n(0)
    R=div(mul(y,y),add(y,z))
    a=div(add(n(4),sqrt(sub(n(4),sm(3,sub(R,e))))),n(3))
    return div(sub(sm(2,y),a),add(a,sm(2,z))),a,e,R
N=1000000; z=n(0); yn=q(Q(92873,100000)); yo=q(Q(18567,20000))
mincap=S; maxgap=0; minU=2*S
for j in range(1,260001):
    v=(j*S//N,cd(j*S,N)); h=sub(v,z); assert h[0]>0
    Z=(z[0],v[1]); BN=(yn[0]-h[1],yn[1]+h[1]); BO=(yo[0]-h[1],yo[1]+h[1])
    assert 0<BN[0]<=BN[1]<q(Q(19,20))[0] and 0<BO[0]<=BO[1]<S
    fn,a,e,R=rhs(Z,BN,True); fo,*_=rhs(Z,BO,False)
    assert 0<fn[0]<=fn[1]<S and 0<fo[0]<=fo[1]<S
    U=sub(a,div(e,n(2))); assert U[0]>=q(Q(17,10))[1] and a[1]<2*S
    gap=sub(BN,BO)[1]; assert gap<=q(Q(3821,10000000))[0]
    rho=div(n(1),sub(sub(sm(10,a),n(16)),q(Q(3,20))))
    u=sub(a,mul(add(q(Q(1,2)),sm(3,rho)),e)); assert u[0]>0
    cap=sub(sub(mul(u,u),sm(2,add(BN,Z))),R)
    assert cap[0]>=q(Q(41896,10000000))[1]
    mincap=min(mincap,cap[0]);maxgap=max(maxgap,gap);minU=min(minU,U[0])
    yn=add(yn,mul(h,fn));yo=add(yo,mul(h,fo));z=v
assert yn[1]<S
print('CERTIFIED. Common denominator',S,'minimum cap',mincap,'maximum gap',maxgap,'minimum a−ε/2',minU,'new at .260',yn,'old at .260',yo)

y=(yn[1],yn[1]); z=q(Q(13,50)); R=div(mul(y,y),add(y,z))
u=div(add(n(4),sqrt(sub(n(4),sm(3,R)))),n(3))
assert 2*y[0]>u[1]
N=1000000
iterations=0
for j in range(cd(u[1]*N,S),1999501):
    v=(j*S//N,cd(j*S,N)); h=sub(v,u)
    assert h[0]>=0
    box=(y[0]-h[1],y[1]+h[1]); ff=F((u[0],v[1]),box)
    assert -S<ff[0]<=ff[1]<S
    y=add(y,mul(h,ff));u=v;iterations+=1
    if 2*y[1]<u[0]: break
assert 2*y[1]<u[0]
print("CERTIFIED UPPER TRAJECTORY CONTACT",u,sub(sm(2,y),u),iterations,"denominator",S)
