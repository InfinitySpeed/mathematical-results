from native import *
def tryone(m):
 z=execute([(0,j) for j in range(2,6*m+2)],None,list(range(67,99)),380000)
 z['m']=m
 if z['blocks'] is not None:assert ps(m,2,[[k for _,k in b] for b in z['blocks']])
 return z
if __name__=='__main__':
 with open('narrow.jsonl','w',buffering=1) as f,multiprocessing.Pool(2) as pool:
  for z in pool.imap_unordered(tryone,[21,24]):
   f.write(json.dumps(z)+'\n');print({k:v for k,v in z.items() if k!='blocks'},flush=True)
