from native import *
def tryone(m):
 z=execute([(0,j) for j in range(2,6*m+2)],None,[11,17,29,53],1500000)
 z['m']=m
 if z['blocks'] is not None:assert ps(m,2,[[k for _,k in b] for b in z['blocks']])
 return z
if __name__=='__main__':
 with open('more.jsonl','w',buffering=1) as f,multiprocessing.Pool(5) as pool:
  for z in pool.imap_unordered(tryone,[16,17,19,20,21,22,24]):
   f.write(json.dumps(z)+'\n');print({k:v for k,v in z.items() if k!='blocks'},flush=True)
