
import os,subprocess,gzip,itertools,json,sys,hashlib
from fractions import Fraction as F
from decimal import Decimal as D, Context, ROUND_CEILING
from math import gcd,lcm,prod
from bisect import bisect_right
def evaluate(exe,N,del0,L=60):
 R='https://raw.githubusercontent.com/fortunto2/romanoff-c45/4d32dcc095441e512f234c1f3050734a0024ab32'
 child=subprocess.Popen([exe,str(N),str(del0)],stdout=subprocess.PIPE)
 cert=json.loads(subprocess.check_output(['curl','-fsSL',R+'/cert-60.json']));base=cert['base_order']
 assert set(base)=={3,7,5,13,37,109,19,73,31,11,41,61,151,331,17,257,97,241,673,29,113,43,127,8191,53,157,1613,2731,23,89,397,683,2113,137,953}
 M0=prod(base);T=12252240
 def order(q):
  t=1;j=2%q
  while j!=1:j=j*2%q;t+=1
  return t
 ds=[order(q) for q in base];assert lcm(*ds)==T
 dsF=[list((p,k) for k in range(e+1)) for p,e in [(2,4),(3,2),(5,1),(7,1),(11,1),(13,1),(17,1)]]
 divs=[(prod(p**e for p,e in z),prod(1 if e==0 else p**(e-1)*(p-1) for p,e in z)) for z in itertools.product(*dsF)]
 S=[0];V=[0];keys=[];actual2=0;G=None
 fetch=subprocess.Popen(['curl','-fsSL','--max-time','180',R+'/certs/c45-60/seed_histogram.txt.gz'],stdout=subprocess.PIPE)
 sha=hashlib.sha256()
 s=0;v=0;prev=-1
 with gzip.GzipFile(fileobj=fetch.stdout) as f:
  for line in f:
   sha.update(line)
   if line.startswith(b'# above '):G=tuple(map(int,line.split()[2:]));continue
   if not line.strip():continue
   nu,c=map(int,line.split());assert prev<nu<=T and c>0;prev=nu
   keys.append(nu);s+=c;v+=c*nu;S.append(s);V.append(v);actual2+=c*nu*nu
 assert fetch.wait()==0 and len(keys)==1500762
 print('histogram sha256',sha.hexdigest())
 assert sha.hexdigest()=='faeb38402213e6d89d06a3fbc962f2192c0498075571697ab6530becd37fc046'
 assert prev<=G[0] and s+G[1]==M0 and v+G[2]==T*prod(q-1 for q in base)
 assert actual2+G[3]==T*sum(c*prod(q-2+(T//t%d==0) for q,d in zip(base,ds)) for t,c in divs)
 print('histogram moments 0,1,2 validated')
 # Duplicate sieve implementation independent of C++'s linear least-prime-factor sieve.
 from math import isqrt
 sieve=bytearray([1])*N;sieve[0:2]=b'\0\0'
 for p in range(2,isqrt(N)+1):
  if sieve[p]:sieve[p*p::p]=b'\0'*len(sieve[p*p::p])
 primes=[q for q in range(3,N,2) if sieve[q]];assert set(base).issubset(primes)
 phi_ratio=F(prod(primes),prod(q-1 for q in primes))
 ell=sum(F(2,(2*j+1)*3**(2*j+1)) for j in range(L))
 kappa=phi_ratio/(T*ell)
 QB=2**60;QW=2**63
 p0,b0,z0=map(int,child.stdout.readline().split());assert p0==len(primes) and b0==len(base)
 m0=m1=wtotal=rows=0
 for line in child.stdout:
  h,w=map(int,line.split());assert 0<=h<=QB and 0<w<=QW;rows+=1
  t=(QB*kappa.denominator)//(2*kappa.numerator*h) if h else T
  j=bisect_right(keys,t);m0+=w*S[j];m1+=w*h*V[j];wtotal+=w
 assert child.wait()==0 and rows==z0 and wtotal<=QW
 result=F(QW*M0-m0,2*QW*M0)+kappa*F(m1,QB*QW*M0)
 ctx=Context(prec=50,rounding=ROUND_CEILING)
 print('upper exact',ctx.divide(D(result.numerator),D(result.denominator)))
 print('omitted weight units',QW-wtotal,'primes',len(primes),'atoms',rows)
 print('improvement',ctx.divide(D((F('0.489356157186869')-result).numerator),D((F('0.489356157186869')-result).denominator)))
 limit=F('0.489355130049283' if (N,del0)==(1000000,17) else '0.489355276325033' if (N,del0)==(200000,16) else '0.489356157186869')
 assert result<limit
 return result

if __name__=='__main__':
 exe,N,grid=sys.argv[1:]
 evaluate(exe,int(N),int(grid))

