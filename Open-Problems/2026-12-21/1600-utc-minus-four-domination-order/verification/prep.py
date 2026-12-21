import gzip
out=open('atlas.txt','w')
k=None; edges=[]
for l in gzip.open('atlas.dat.gz','rt'):
 a,b=l.split()
 if a=='GRAPH':
  if k is not None and k>0: print(k,len(edges),*(u for e in edges for u in e),file=out)
  k=None;edges=[]
 elif a=='NODES':k=int(b)
 else:edges.append((int(a),int(b)))
if k:print(k,len(edges),*(u for e in edges for u in e),file=out)
