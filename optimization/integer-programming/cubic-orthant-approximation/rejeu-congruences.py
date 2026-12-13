"""Audit exact of the CRT part of the proof on small concrete formulas."""
from itertools import product, combinations
from math import prod
from sympy import Matrix, eye, isprime, nextprime, primitive_root
from sympy.ntheory.modular import crt
from sympy.matrices.normalforms import hermite_normal_form

S=Matrix([[0,0,1],[0,1,0],[1,0,0]])
E=eye(3)
e=E[:,0]
def mod(A,p):return A.applyfunc(lambda x:int(x)%p)
def mpow(A,k,p):
    Y=eye(3)
    while k:
        if k&1:Y=mod(Y*A,p)
        A=mod(A*A,p)
        k//=2
    return Y

cases=[(3,[(0,1,2)]),(4,list(combinations(range(4),3))),
       (5,[(0,1,2),(0,3,4),(1,3,4)]),
       (6,[(0,2,4),(1,3,5),(0,3,5),(1,2,4)])]
for n,clauses in cases:
    qs=[];z=5
    for _ in range(n):
        z=int(nextprime(z));qs.append(z)
    data=[(q,(0,0,1),0) for q in qs]
    coeffmods=[5]+qs; ar=[3]*len(coeffmods); br=[-3]*len(coeffmods)
    for rec in clauses:
        q1,q2,q3=[qs[i] for i in rec];D=q1*q2*q3
        l=next(m*D+1 for m in range(1,10000) if m*D+1 not in coeffmods and isprime(m*D+1))
        g=int(primitive_root(l))
        A,B,C=[pow(g,(l-1)//q,l) for q in (q1,q2,q3)]
        P=A*B%l
        roots=[P,C,pow(P*C,-1,l)]
        left=A+B
        right=1+P*pow(C,-1,l)
        # gamma0-gamma2=left; gamma0-gamma2*C=right.
        y=(left-right)*pow(C-1,-1,l)%l
        r=(left+y)%l
        vec=tuple((pow(roots[0],j,l)+y*pow(roots[1],j,l)+P*pow(roots[2],j,l))%l for j in range(3))
        data.append((l,vec,r))
        coeffmods.append(l)
        ar.append(sum(roots)%l)
        br.append(-sum(a*b for a,b in combinations(roots,2))%l)
    M=prod(p for p,_,_ in data);Pi=5*M
    a=int(crt(coeffmods,ar)[0])+Pi**6
    b=int(crt(coeffmods,br)[0])+Pi**2
    T=Matrix([[0,0,1],[1,0,b],[0,1,a]])
    gen=[M*E[:,i] for i in range(3)]
    p0=[]
    for p,w,r in data:
        j=next(j for j in range(3) if w[j]%p)
        iv=pow(w[j],-1,p)
        p0.append(mod(r*iv*E[:,j],p))
        gen += [(M//p)*mod(E[:,i]-w[i]*iv*E[:,j],p) for i in range(3) if i!=j]
    U=hermite_normal_form(S*Matrix.hstack(*gen))
    assert all(0<=x<=M for x in U) and a>M*(b+2) and b>M
    for k in (1,2):
        p=5**k; nk=M*p
        ys=[int(crt([d[0] for d in data]+[p],[int(v[i]) for v in p0]+[int(e[i])])[0]) for i in range(3)]
        assert all(sum(w[i]*ys[i] for i in range(3))%q==r for q,w,r in data)
        V=p*S*U
        found=0
        for bit in product([0,1],repeat=n):
            m=int(crt(qs+[p],list(bit)+[0])[0])
            ym=mpow(T,m,nk)*e
            assert mod(ym,p)==e
            accept=all(sum(w[i]*int(ym[i]) for i in range(3))%q==r for q,w,r in data)
            truth=all(sum(bit[i] for i in rec)==1 for rec in clauses)
            assert accept==truth
            if accept:
                found+=1
                assert all(x.q==1 for x in V.inv()*(ym-Matrix(ys)))
        print(n,len(clauses),k,'assignments checked',2**n,'satisfying',found)
