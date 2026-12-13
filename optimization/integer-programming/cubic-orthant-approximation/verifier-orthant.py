"""Finite exact diagnostics, not the proof of hardness. Python + SymPy."""
from random import Random
from fractions import Fraction as Q
from math import gcd
from sympy import Matrix, eye, ilcm
from sympy.matrices.normalforms import hermite_normal_form
from sympy.ntheory.modular import crt

R = Random(540713)
S = Matrix([[0,0,1],[0,1,0],[1,0,0]])
e = Matrix([1,0,0])
def mod(A,p): return A.applyfunc(lambda x:int(x)%p)
def mpow(A,k,p):
    Y=eye(3)
    while k:
        if k&1:Y=mod(Y*A,p)
        A=mod(A*A,p)
        k//=2
    return Y
def norm(y,T):
    return int((y[0]*eye(3)+y[1]*T+y[2]*T*T).det())
def solve_upper(U,v):
    x=[Q(0)]*3
    for i in [2,1,0]: x[i]=(v[i]-sum(int(U[i,j])*x[j] for j in range(i+1,3)))/int(U[i,i])
    return x
seen=0
for M in [2,3,7,11,13,7*11,7*11*13,7*11*13*17]:
    if gcd(5,M)!=1: continue
    Pi=5*M
    for _ in range(12):
        # Choose a lattice Lambda0 containing MZ^3 in reversed coordinates.
        U=hermite_normal_form(Matrix.hstack(M*eye(3),Matrix(3,3,[R.randrange(M) for i in range(9)])))
        a0=int(crt([5,M],[3,R.randrange(M)])[0]);b0=int(crt([5,M],[2,R.randrange(M)])[0])
        b=b0+Pi**2;a=a0+Pi**6
        T=Matrix([[0,0,1],[1,0,b],[0,1,a]])
        assert T.det()==1
        assert a>=4 and b*b<=a and a>M*(b+2)
        assert a**3-a*a*a-b*a-1<0
        assert (a+1)**3-a*(a+1)**2-b*(a+1)-1>0
        assert a*a*b*b+4*b**3-4*a**3-27-18*a*b<0
        assert all(M%int(U[i,i])==0 for i in range(3))
        assert all(0<=int(x)<=M for x in U)
        assert all(x>0 for x in solve_upper(U,[Q(a),Q(b),Q(1)]))
        # The bottom substitution checks the endpoint interval exactly;
        # worst off-diagonal entries are covered by a>M(b+2).
        for k in [1,2,3]:
            p=5**k; V=p*S*U
            assert mpow(T,p,p)==eye(3)
            z0=Matrix([int(crt([p,M],[int(e[i]),R.randrange(M)])[0]) for i in range(3)])
            assert all(x>=0 for x in z0) and mod(z0,p)==e
            assert all(x>=0 for x in V)
            # Direct checks of positivity and gap congruence on fresh orthant points.
            for u in [Matrix([0,0,0]),Matrix([1,2,3]),Matrix([4,0,1])]:
                y=z0+V*u
                assert all(x>=0 for x in y) and norm(y,T)>0 and norm(y,T)%p==1
            # Differential CRT check on orbit direction, with exact modular classes.
            for m in [0,1,2,p,p+1]:
                y=mpow(T,m,p)*e
                assert (mod(y,p)==e)==(mpow(T,m,p)==eye(3))
            seen+=1
print(f"{seen} lattice/lift/modulus checks; {3*seen} exact orthant norms")
