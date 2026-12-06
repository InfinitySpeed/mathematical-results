from fractions import Fraction as F
def avg(q,h=None):
    e=F(0) if h is None else F(1,h+2)
    a=b=q+1+(q-1)*e;c=q+2+(q-2)*e
    A=c*b-2*q;B=c;D=a*c-q;C=D*b-2*q*a
    assert min(A,C)>0 and A*A>q*B*B and C*C>q*D*D
    return q*(A*C-q*B*D)/(C*C-q*D*D)
for q in range(2,101):
    delta=F(2*(q*q-2),q**6+q**5+q**4+4*q+4)
    assert avg(q)==1+delta and delta>=F(1,2*q**4)
    assert avg(q,176*q**4)>1+F(1,4*q**4)
assert avg(2,62)==F(140300416,138131009)
u=1/(avg(2,62)-1)
margin=sum(1+1/(u-j) for j in (61,61,60))-4
assert margin==F(479114372161,23091883176099)>0
old=(6*2**60)*(2+8*2**62)-2
new=(5*2**60)*(2+8*2**62)-2
assert new<old
print('Exact cubic margin above 4:',margin)
print('New/old cubic orders:',new,old)
print('Seed arithmetic checked for q=2..100; the all-q proof is in bilu-linial.md.')
