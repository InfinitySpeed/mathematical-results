import collections,gzip,hashlib,itertools,json,urllib.request
base='https://raw.githubusercontent.com/solven-eu/matmulcatalog/master/src/main/resources/schemes/constructed/section18/2x13x18-r360-hk71-b999dd3.json'
wide='https://zortex.me/static/research/fmm-certificates/files/schemes_all_438/RECORD_13x18x24_m3252_Z.json.gz'
def fetch(url,sha):
 with urllib.request.urlopen(url,timeout=30) as f: b=f.read()
 assert hashlib.sha256(b).hexdigest()==sha
 return b
D=json.loads(fetch(base,'e289947d5db1833e78b066792eae299c090ac896ee1fb0c5d824ff0a7a88b71b'))
E=json.loads(gzip.decompress(fetch(wide,'7a9f85d6ec745d5e7b20f3e2d3fe7f8b8521fe2e7d233f054e158ccb637bc31a')))
assert D['n']==[2,13,18] and D['m']==360 and E['n']==[13,18,24] and E['m']==3252
def sparse(D):
 return [tuple(tuple((i//q,i%q,v) for i,v in zip(D[k][str(t)]['i'],D[k][str(t)]['c']) if v) for k,q in zip(('u_sparse','v_sparse','w_sparse'),(13,18,2))) for t in range(360)]
def dense(E):
 assert all(len(E[k])==3252 for k in ('u','v','w'))
 return [tuple(tuple((i//q,i%q,v) for i,v in enumerate(row) if v) for row,q in zip(ts,(18,24,13))) for ts in zip(E['u'],E['v'],E['w'])]
def check(F,N):
 d=collections.defaultdict(int);cnt=0
 for A,B,C in F:
  assert A and B and C
  for (i,j,a),(s,k,b),(t,u,c) in itertools.product(A,B,C):
   assert type(a)==type(b)==type(c)==int and 0<=i<N[0] and 0<=u<N[0] and 0<=j<N[1] and 0<=s<N[1] and 0<=k<N[2] and 0<=t<N[2]
   d[i,j,s,k,t,u]+=a*b*c;cnt+=1
 for i,j,k in itertools.product(*(range(v) for v in N)):d[i,j,j,k,k,i]-=1
 assert not any(d.values())
 return cnt
A=sparse(D);B=dense(E)
assert check(A,(2,13,18))==17786
assert check(B,(13,18,24))==18181136
T=B+[(v,tuple((i,j+24,c) for i,j,c in w),tuple((i+24,j,c) for i,j,c in u)) for u,v,w in A]
assert len(T)==3612 and check(T,(13,18,26))==18198922
b=json.dumps(T,separators=(',',':')).encode()
assert hashlib.sha256(b).hexdigest()=='1b3bc6972887e05bb379ee329089268c827907a1ad3cb9ec9c452c8aae68e60f'
print('3612 PASS: exact integers, 18198922 contributions')
