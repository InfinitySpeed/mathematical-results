from experiment import *
T,_=scan([('original',U,V)],1,88523)
sets={k:targets(*k) for k in T}
signed=set.union(*sets.values());signed|={tuple(-x for x in z) for z in signed}
wants=catalogs(signed)
un={}
for p in wants.values():un.update(p)
print('catalog',len(un),flush=True)
fc=forward_code.replace('for xy in kept:', 'for xy in kept[::max(1,len(kept)//128)][:128]:')
ns=dict(vars(forward));exec(fc,ns)
found,_=ns['forward']({k:0 for k in un})
for k,ss in sets.items():
 bad=[]
 for z in ss | {tuple(-x for x in z) for z in ss}:
  if any(m&found.get(k,0) for k,m in wants[z].items()):bad.append(z)
 print('bounded checker',max(label(*k)),len(bad),len(ss)*2,flush=True)
