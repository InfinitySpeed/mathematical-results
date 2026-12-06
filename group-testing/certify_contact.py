from fractions import Fraction as Q
import sys
S = 1 << 65
def cd(a,b): return -((-a)//b)
def q(x):
    x=Q(x); return x.numerator*S//x.denominator,cd(x.numerator*S,x.denominator)
def add(x,y): return x[0]+y[0],x[1]+y[1]
def sub(x,y): return x[0]-y[1],x[1]-y[0]
def mul(x,y):
    a=(x[0]*y[0],x[0]*y[1],x[1]*y[0],x[1]*y[1]); return min(a)//S,cd(max(a),S)
def div(x,y):
    assert y[0]*y[1]>0
    if y[0]<0: x=(-x[1],-x[0]);y=(-y[1],-y[0])
    ns=(x[0]*S//y[0],x[0]*S//y[1],x[1]*S//y[0],x[1]*S//y[1]); up=(cd(x[0]*S,y[0]),cd(x[0]*S,y[1]),cd(x[1]*S,y[0]),cd(x[1]*S,y[1])); return min(ns),max(up)
def n(a):return a*S,a*S
def sm(a,x):assert a>=0;return a*x[0],a*x[1]
def F(u,v):
    assert 5*S<3*u[0] and u[1]<2*S and 0<v[0]<=v[1]<S and v[1]<u[0]
    return div(mul(mul(v,sub(n(4),sm(3,u))),sub(sm(2,v),u)),mul(mul(sub(n(2),u),sub(sm(3,u),n(2))),sub(v,u)))
c=Q(sys.argv[1]) if len(sys.argv)>1 else Q(18567,20000)
N=int(sys.argv[2]) if len(sys.argv)>2 else 1_000_000
b=Q(sys.argv[3]) if len(sys.argv)>3 else Q(999,500)
num,den=c.numerator,c.denominator
def above(x):return den*(2*S-x)*(3*x-2*S)>num*S**2
lo=q(Q(17,10))[0];hi=q(Q(171,100))[1];assert above(lo) and not above(hi)
while hi-lo>1:
    mid=(hi+lo)//2
    if above(mid):lo=mid
    else:hi=mid
u=(lo,hi);y=q(c);assert 2*y[0]>u[1]
first=cd(hi*N,S);end=int(b*N);assert Q(end,N)==b
assert (first*S)//N>=hi
for j in range(first,end+1):
    v=(j*S//N,cd(j*S,N));h=sub(v,u);assert h[0]>=0
    box=(y[0]-h[1],y[1]+h[1]);ff=F((u[0],v[1]),box)
    assert -S<ff[0]<=ff[1]<S
    y=add(y,mul(h,ff));u=v
    if 2*y[1]<u[0]:break
dif=sub(sm(2,y),u);assert dif[1]<0
print('Certified:',c,'end',Q(j,N),'steps',j-first+1,'2y-u interval',dif,'/',S)
