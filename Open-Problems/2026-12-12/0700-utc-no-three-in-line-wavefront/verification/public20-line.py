from fractions import Fraction as F
import hashlib,json,math
expected='c7106adae4110f2ece1adb999648d9f72863e17e2de9232a68ab2006b954ae49'
p=open('density20.json','rb').read()
assert hashlib.sha256(p).hexdigest()==expected
z=json.loads(p);H=z['numerators'];M=z['M'];D=z['denominator']
assert M==20 and D==100000 and all(H[i][j]==H[j][i] and H[i][j]>=0 for i in range(M) for j in range(M))
def calc(a,b,c):
 # x in [0,M], y=(b*x+c)/a on the scaled board.
 if not b:
  j=math.floor(F(c,a))
  return F(sum(H[i][j] for i in range(M)),D*M*a) if 0<=j<M else F(0)
 pts=sorted({F(i) for i in range(M+1)}|{F(j*a-c,b) for j in range(M+1) if 0<F(j*a-c,b)<M})
 s=F(0)
 for i,j in zip(pts,pts[1:]):
  mid=(i+j)/2; u=math.floor(mid);v=math.floor((b*mid+c)/a)
  if 0<=v<M:s+=(j-i)*H[u][v]
 return s/(D*M*a)
rows=[]
for a in range(1,7):
 for b in range(-a,a+1):
  if math.gcd(a,b)!=1:continue
  C={a*y-b*x for x in range(M+1) for y in range(M+1)}
  if b==0:C={F(2*a*j+a,2) for j in range(M)}
  peak,c=max((calc(a,b,c),c)for c in C)
  rows.append((a,b,len(C),str(peak),str(c)))
z=max((F(r[3]),r[0],r[1],r[4]) for r in rows)
assert z[0]==F(3966091,2000000)
assert F(max(max(row) for row in H),7*D)<1
print(json.dumps({'directions':len(rows),'knots':sum(r[2] for r in rows),'peak':str(z[0]),'direction':z[1:3],'rows':rows}))
