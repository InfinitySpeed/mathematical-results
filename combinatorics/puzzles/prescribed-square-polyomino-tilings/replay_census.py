import json,subprocess
from pathlib import Path
p=Path(__file__).resolve().parent
data=json.loads((p/'certificates.json').read_text())
cmds=data['census_commands']
out={}
for args in cmds:
    r=subprocess.run([str(p/'native'),*map(str,args)], check=True, stdout=subprocess.PIPE,
                     stderr=subprocess.DEVNULL,text=True)
    stats=[]
    for line in r.stdout.splitlines():
        if line.startswith('D '): stats.append(line.split())
        if line.startswith('B '):
            _,mode,n,t,k,g,m,nodes=line.split()
            n,t,k=int(n),int(t),int(k)
            key=mode,n,t
            out[key]=min(out.get(key,k),k)
        if line.startswith('U '):
            _,n,g,m,k=line.split()
            assert args[1]==8 and int(k)>=16,line
    assert [int(s[4]) for s in stats]==data['inventory_counts'][str(args)], (args,stats)
    assert all(int(s[-1])==(14 if args[1]==8 else 0) for s in stats), (args,stats)
    print('Complete with declared scope:',*args,flush=True)
for mode,n,t,k,*_ in data['witnesses'][:data['minima_rows']]:
    assert all((mode,j,t) not in out for j in range(1,n)),(mode,n,t,k)
    assert out[mode,n,t]==k,(mode,n,t,k,out.get((mode,n,t)))
print('All',data['minima_rows'],'lexicographic minima reproduced.')
