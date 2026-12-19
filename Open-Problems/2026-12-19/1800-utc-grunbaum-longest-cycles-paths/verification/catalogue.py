import hashlib
from pathlib import Path
for record in Path(__file__).with_name('catalogue-sources.txt').read_text().splitlines():
 expected,url=record.split()
 p=url.split('/')[-1]; data=Path(p).read_bytes()
 assert hashlib.sha256(data).hexdigest()==expected
 sizes=[]; min3=10**9
 for b in data.splitlines():
  b=b.removeprefix(b'>>graph6<<')
  if not b:continue
  n=b[0]-63;assert 3<=n<=25
  x=0; d=[0]*n
  for v in range(1,n):
   for u in range(v):
    if (b[1+x//6]-63)>>(5-x%6)&1:d[u]+=1;d[v]+=1
    x+=1
  assert min(d)>=3
  min3=min(min3,d.count(3));sizes.append(sum(d)//2)
 print(p,len(sizes),min3,min(sizes),max(sizes),expected)
