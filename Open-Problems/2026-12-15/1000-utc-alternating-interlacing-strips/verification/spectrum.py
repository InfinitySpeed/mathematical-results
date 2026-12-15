from sympy import Matrix, Poly, fraction, simplify, symbols, expand, cancel
t=symbols('t')
def K(d,e):
 return Matrix([[int(not (a%2==0 and b%2==0) and all( not (((a>>(k-1)&1)==((b>>(k-1)&1)^1)) and (a>>k&1)!=(a>>(k-1)&1)) for k in range(1,d))) for b in range(1<<e)] for a in range(1<<d)])
for h in range(1,8):
 M=K(h,h); target=Matrix([1,1]);
 for j in range(2,h+1): target=K(j,j-1)*target
 char=M.charpoly(t).as_expr()
 q=expand(t**M.rows*char.subs(t,1/t))
 x=target; s=[]
 for j in range(M.rows+1):s.append(sum(x));x=M*x
 temp=Poly(q,t)
 p=0
 for n in range(M.rows+1):
  a=sum(temp.nth(j)*s[n-j] for j in range(n+1))
  p+=a*t**n
 a,b=fraction(cancel(p/q))
 print(h, str(a), str(b), s[:4],flush=True)
