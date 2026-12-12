from collections import defaultdict
from pathlib import Path
import sys
def load(path):
    G = {}
    for line in Path(path).read_text().splitlines():
        v, *ns = map(int,line.split())
        assert v not in G and len(ns) == len(set(ns)) == 8 and v not in ns
        G[v] = set(ns)
    assert all(v in G[w] for v in G for w in G[v])
    seen=set()
    todo=[next(iter(G))]
    while todo:
        v=todo.pop()
        if v not in seen:
            seen.add(v)
            todo.extend(G[v]-seen)
    assert len(seen)==len(G)
    return G
def short(G,limit=6):
    # Every cycle of length 3..6 splits into two internally disjoint
    # paths of length at most 3 between its least vertex and another vertex.
    assert limit==6
    cycles=set()
    for r in G:
        paths=defaultdict(list)
        def dfs(path):
            if len(path)>1: paths[path[-1]].append(tuple(path[1:-1]))
            if len(path)==4: return
            for w in G[path[-1]]:
                if w>r and w not in path: dfs(path+[w])
        dfs([r])
        for end,items in paths.items():
            for i,p in enumerate(items):
                for q in items[:i]:
                    if set(p).isdisjoint(q):
                        c=(r,*p,end,*q[::-1])
                        cycles.add(min(c,(r,*c[:0:-1])))
    return sorted(cycles)
def generate():
    for line in Path("rank755.txt").read_text().splitlines():
        c,v,*added=map(int,line.split())
        if c>1: break
        G=load("8.txt")
        for w in G.pop(v): G[w].remove(v)
        for a,b in zip(added[::2],added[1::2]):
            G[a].add(b)
            G[b].add(a)
        file=Path(f"near754/remove-{v}.txt")
        file.write_text(''.join(f"{i} "+' '.join(map(str,sorted(ns)))+'\n' for i,ns in sorted(G.items())))
        print(file,len(G),short(load(file)),flush=True)
if __name__=="__main__":
    if len(sys.argv)>1:
        for path in sys.argv[1:]:
            g=load(path)
            print(path,len(g),short(g),flush=True)
    else:
        generate()
