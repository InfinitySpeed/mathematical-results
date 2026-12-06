from fractions import Fraction as F
def diagonal(M):
    A=[[F(v) for v in x] for x in M];n=len(A)
    for i in range(n):
        assert A[i][i]
        for j in range(i+1,n):
            c=A[j][i]/A[i][i]
            for k in range(j,n): A[k][j]=A[j][k]=A[j][k]-c*A[i][k]
    return [A[i][i] for i in range(n)]
def unit(a):
    n,d=a.numerator,a.denominator;v=0
    while n%3==0:v+=1;n//=3
    while d%3==0:v-=1;d//=3
    return v,n*pow(d,-1,3)%3
H=[[8*(i==j)-int((i-j)%15 in (1,14)) for j in range(15)] for i in range(15)]
C=[[H[i][j]-H[i][14]-H[14][j]+H[14][14] for j in range(14)] for i in range(14)]
D=[[90*(i==j)+225 for j in range(5)] for i in range(5)]
z=[unit(a) for a in diagonal(C)*5+diagonal(D)]
s=sum(a*b+(u==2)*b+(v==2)*a for i,(a,u) in enumerate(z) for b,v in z[i+1:])
assert s%2==1
print('Hasse invariant at 3 = −1; 15^5 impossible')
