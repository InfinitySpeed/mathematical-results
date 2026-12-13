
import base64, concurrent.futures, gzip, hashlib, io, json, os, sys, tarfile, urllib.request, math, collections, time
URL = "https://zenodo.org/api/records/4010122"
def get(url):
    for a in range(3):
        try:
            with urllib.request.urlopen(url,timeout=25) as x: return x.read()
        except (OSError,ValueError):
            if a==2: raise
            time.sleep(1+a)
def dataset(ns):
    f = {x["key"]:x for x in json.loads(get(URL))["files"]}
    def one(n):
        info=f["alltrans%d.tar"%n]
        raw=get(info["links"]["self"])
        assert "md5:"+hashlib.md5(raw).hexdigest()==info["checksum"]
        tf=tarfile.open(fileobj=io.BytesIO(raw))
        L=[]
        for m in tf:
            if not m.isfile(): continue
            blob=tf.extractfile(m).read()
            if m.name.endswith(".gz"): blob=gzip.decompress(blob)
            elif not m.name.endswith(".g6"): continue
            for b in blob.splitlines():
                if b.startswith(b">>graph6<<"): b=b[10:]
                if not b: continue
                assert len(b)==1+(n*(n-1)//2+5)//6 and b[0]-63==n and min(b)>=63 and max(b)<=126,(n,m.name,b)
                L.append(b.decode("ascii"))
        assert len(set(L))==len(L)
        return n,info["checksum"],sorted(L)
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as e:
        return list(e.map(one,ns))

def graph6(g):
    n=ord(g[0])-63
    data=[ord(c)-63 for c in g[1:]]
    adj=[0]*n
    p=0
    for j in range(1,n):
        for i in range(j):
            if data[p//6]>>(5-p%6)&1:
                adj[i]|=1<<j
                adj[j]|=1<<i
            p+=1
    assert len(set(x.bit_count() for x in adj))==1
    return adj

def width(g):
    adj=graph6(g); n=len(adj)
    if not any(adj): return math.comb(n,n//2),math.comb(n,n//2),[math.comb(n,k) for k in range(n+1)],None
    # Enumerate independent sets from the append-by-largest recursion.
    sets=[]
    def visit(P,x):
        sets.append(x)
        while P:
            b=P&-P; P^=b
            visit(P&~adj[b.bit_length()-1],x|b)
    visit((1<<n)-1,0)
    for x in sets:
        assert all(not(x&adj[j]) for j in range(n) if x>>j&1)
    counts=[0]*(n+1)
    for x in sets:counts[x.bit_count()]+=1
    size=len(sets);peak=max(counts)
    # Strictly-contained submasks are exactly the Dilworth bipartite graph.
    ma=[-1]*(1<<n);mb=ma.copy()
    # Include the longest comparabilities first in this simple starting matching.
    for x in sorted(sets,key=int.bit_count,reverse=True):
        if not x:continue
        y=(x-1)&x
        while mb[y]>=0 and y: y=(y-1)&x
        if mb[y]<0:
            ma[x]=y
            mb[y]=x
    sys.setrecursionlimit(max(2000,2*size))
    matching=sum(ma[x]>=0 for x in sets)
    while size-matching>peak:
        D=[-1]*(1<<n)
        Q=collections.deque()
        for x in sets:
            if ma[x]<0: D[x]=0;Q.append(x)
        augment=False
        while Q:
            x=Q.popleft()
            if not x:continue
            y=(x-1)&x
            while True:
                u=mb[y]
                if u==-1: augment=True
                elif D[u]<0: D[u]=D[x]+1;Q.append(u)
                if not y:break
                y=(y-1)&x
        if not augment:break
        def dfs(x):
            if x:
                y=(x-1)&x
                while True:
                    u=mb[y]
                    if u==-1 or (D[u]==D[x]+1 and dfs(u)):
                        ma[x]=y;mb[y]=x
                        return True
                    if not y: break
                    y=(y-1)&x
            D[x]=-1
            return False
        for x in sets:
            if ma[x]<0 and dfs(x):matching+=1
    val=0
    targets=set()
    for x in sets:
        y=ma[x]
        if y>=0:
            assert x!=y and x&y==y and y not in targets and mb[y]==x
            targets.add(y);val+=1
    assert matching==val
    if size-matching==peak: return peak,peak,counts,None
    # Recover and verify a primal antichain from alternating reachability.
    LA={x for x in sets if ma[x]<0}; RB=set();Q=list(LA)
    for x in Q:
        if not x:continue
        y=(x-1)&x
        while True:
            if y!=ma[x] and y not in RB:
                RB.add(y)
                z=mb[y]
                assert z>=0
                if z not in LA:LA.add(z);Q.append(z)
            if not y:break
            y=(y-1)&x
    AC=sorted(LA-RB)
    assert len(AC)==size-matching and all((x&y) not in (x,y) for i,x in enumerate(AC) for y in AC[i+1:])
    return len(AC),peak,counts,AC

def survey(data):
    for n,checksum,rows in data:
        bad=[]
        for g in rows:
            w,p,counts,a=width(g)
            if w>p:bad.append([g,w,p,counts,a])
        print(json.dumps({"n":n,"checksum":checksum,"graphs":len(rows),"violations":bad}),flush=True)


SMALL = [[1,"trivial",["@"]],[2,"McKay",["A?","A_"]],[3,"McKay",["B?","Bw"]],[4,"McKay",["C?","C`","Cr","C~"]],[5,"McKay",["D??","DpS","D~{"]],[6,"McKay",["E???","E`?G","EwCW","EpOW","Es\\o","EtTg","Evxw","E~~w"]],[7,"McKay",["F????","FpOGg","F|oyw","F~~~w"]],[8,"McKay",["G?????","G`?G?C","Gr?GOK","GpOG_K","G~?GW[","GsCijO","GsLR?[","Gs`zro","GtlQZK","Gtt`i[","G}zPx{","Gtvjjs","Gvz~r{","G~~~~{"]],[9,"McKay",["H??????","HwC?oGD","HpOG_CD","H{ci`lM","H{_ypTT","Huki`LF","Hs~vb|}","H|vn`|^","H~~~~~~"]]]

if __name__=="__main__":
    if len(sys.argv)>1 and sys.argv[1]=="replay":
        data=json.loads(gzip.decompress(base64.b64decode(sys.stdin.read())))
    else:
        data=dataset(range(10,17))
    survey(SMALL + data)
