"""Experimental endpoint strengthening. Matrices and all certificates are integer."""
import sys,itertools,os,json,math,collections
from pathlib import Path
from runpy import run_path
P=Path(__file__).resolve().parent.parent
W=Path(__file__).resolve().parent
sys.path.insert(0,str(P))
S=run_path(str(P/'replay-zero-red.py'))
src=(P/'verify-exact-moment.py').read_text()
# Import the unchanged published generator, tagging its already-existing line variables.
src=src.replace("P=Path(__file__).resolve().parent","P=Path("+repr(str(P))+")")
src=src.replace("def gen(b,c,k,R,n2,tri=True):","def gen(b,c,k,R,n2,tri=True):\n J={}; RR={}")
src=src.replace("v=nvar;nvar+=1\n    e(dest,v,1)","v=nvar;nvar+=1\n    J[v]=(d,r,pg,sum(ms))\n    e(dest,v,1)")
src=src.replace("v=nvar;nvar+=1\n    e(w(('redmt',i,t)),v,1)","v=nvar;nvar+=1\n    RR[v]=(h,a,i,t,s)\n    e(w(('redmt',i,t)),v,1)")
src=src.replace("return nvar,A+sparse(bb,len(TU)),B+TU,sparse(aa,len(rhs)),rhs","return nvar,A+sparse(bb,len(TU)),B+TU,sparse(aa,len(rhs)),rhs,J,RR")
src=src[:src.index('def system(')]
GLOB={}
exec(compile(src,'published-model-with-tags', 'exec'),GLOB)
D=GLOB['D']; G=GLOB['G']; last=GLOB['last']
def generate(case,ids):
    b,c,k,R,n2=case; Z=99+n2-3*R; N=(Z,99-Z-n2,n2)
    n,A,B,M,T,J,RR=GLOB['gen'](*case)
    # Positional sparse rows, deterministic order for replays.
    AA={}; EE={}; UB={}; TB={}
    def new():
        nonlocal n
        i=n;n+=1
        return i
    def add(key,idx,a,rhs=0,eq=True):
        if not a:return
        m=EE if eq else AA
        t=TB if eq else UB
        if key not in m:m[key]={};t[key]=rhs
        assert t[key]==rhs
        m[key][idx]=m[key].get(idx,0)+a
    V,_=last(*case[:3])
    DS=(0,)+D
    if 11 in ids:
        for i,(h,a,j,t,s) in RR.items():
            if t>=4:add(('red triple norm cap',),i,1,0,False)
    # H9: signed/unsigned certified profile classes are removed only if
    # every labelled realization of the typed signature is among the banned classes.
    if 9 in ids:
        banned={tuple(map(int,l.split())) for l in (W/'forbidden-signatures.txt').read_text().splitlines() if l.strip()}
        for iv,p in enumerate(V):
            if tuple(p) in banned:add(('banned local signatures',),iv,1,0,False)
    # H8: complete within-grid geometry of the exceptional sets and the
    # single inter-grid matching capacities for exceptional slice shapes.
    if 8 in ids:
        def a8(key,i,h,r,eq=False):add(('mixed exceptional footprint',key),i,h,r,eq)
        for i,(d,r,g,h) in J.items():
            W0=r.count(0);W2=r.count(2)
            X=W0*(W0-1)//2;Y=W2*(W2-1)//2;C=W0*W2
            if (c,n2,Z)==(0,1,4):
                a8('00=',i,X,4,True);a8('02=',i,C,0,True)
            if c==0 and n2==3:a8('02cap',i,C,Z)
            if (c,n2,Z)==(1,5,2):
                a8('00=',i,X,1,True);a8('22cap',i,Y,6);a8('02cap',i,C,2);a8('total',i,Y+C,7)
            if (c,n2,Z)==(1,6,3):
                a8('22cap',i,Y,9);a8('02cap',i,C,2*Z)
    # H4/H5: distinguish the two exceptional classes in the A^2 identity.
    if 4 in ids or 5 in ids:
        for i,(d,r,g,h) in J.items():
            for a in range(3):
                for z in (0,2):
                    add(('exception neighbor sums',a,z),i,-r.count(a)*(r.count(z)-(a==z)))
            X=r.count(0);Y=r.count(2)
            if 4 in ids:add(('squared zero neighbor',),i,X*(X-1),12*Z+2*Z*Z)
            if 5 in ids:
                add(('squared two neighbor',),i,Y*(Y-1),12*n2+2*n2*n2)
                add(('cross neighbor moment',),i,X*Y,2*Z*n2)
        for a,pop in enumerate(N):
            for x in range(min(14,Z-int(a==0))+1):
                for y0 in range(min(14-x,n2-int(a==2))+1):
                    v=new();add(('exception population',a),v,1,pop)
                    add(('exception neighbor sums',a,0),v,x)
                    add(('exception neighbor sums',a,2),v,y0)
                    if 4 in ids:add(('squared zero neighbor',),v,x*x,12*Z+2*Z*Z)
                    if 5 in ids:
                        add(('squared two neighbor',),v,y0*y0,12*n2+2*n2*n2)
                        add(('cross neighbor moment',),v,x*y0,2*Z*n2)
    # H1/H2/H3/H10: project the existing line catalog onto red-count and
    # grid-load labels. The label f=15-e is nonnegative and f satisfies A f=3 f+51.
    if any(x in ids for x in (1,2,3,10)):
        poss=collections.defaultdict(set)
        K0=sorted({(d,r) for d,r,pg,h in J.values()})
        for i,p in enumerate(V):
            a=p[8];f=15-p[0]
            for d in DS:
                if p[2+d]:
                    poss[d,a].add(f)
                    add(('load endpoint marginal',d,a,f),i,-p[2+d])
            if 1 in ids:add(('colored load eigenvector',a),i,-3*f,51*N[a])
            if 2 in ids:add(('load square eigenvector',),i,-3*f*f,51*459)
            if 3 in ids:
                for s in (2,4,6,8,10,12,14,16,18,20,22):
                    for tag,dd in enumerate((DS,(2,),(4,),(2,4),(6,))):
                        cap=min(sum(p[2+d] for d in dd),(3*f+51)//s)
                        add(('root load threshold',f,tag,s),i,-cap,0,False)
            if 10 in ids:add(('load population',f),i,-1)
        for i,(d,r,g,h) in J.items():add(('line color marginal',d,r),i,-1)
        for d,r in K0:
            pools=[sorted(poss[d,a]) for a in r]
            for ff in itertools.product(*pools):
                if any(r[j]==r[j+1] and ff[j]>ff[j+1] for j in (0,1)):continue
                v=new();add(('line color marginal',d,r),v,1)
                for j,(a,f) in enumerate(zip(r,ff)):
                    add(('load endpoint marginal',d,a,f),v,1)
                    if 1 in ids:
                        for ac in range(3):add(('colored load eigenvector',ac),v,f*(r.count(ac)-(a==ac)),51*N[ac])
                    if 3 in ids:
                        h=sum(ff)-f
                        for s in (2,4,6,8,10,12,14,16,18,20,22):
                            if h<s:continue
                            for tag,dd in enumerate((DS,(2,),(4,),(2,4),(6,))):
                                if d in dd:add(('root load threshold',f,tag,s),v,1,0,False)
                    if 10 in ids:
                        for ac in range(3):add(('mod3 edge load',f,ac),v,-sum((15-ff[k])%3==ac for k in range(3) if k!=j))
                if 2 in ids:add(('load square eigenvector',),v,sum(ff)**2-sum(q*q for q in ff),51*459)
        if 10 in ids:
            allf={f for d,a in poss for f in poss[d,a]}
            for f in sorted(allf):
                for v0 in range(15):
                    for v1 in range(15-v0):
                        v2=14-v0-v1
                        if (v1+2*v2)%3:continue
                        v=new();add(('load population',f),v,1)
                        for a,h in enumerate((v0,v1,v2)):add(('mod3 edge load',f,a),v,h)
    # H6/H7: pair the red score(s) of a root with its actual local degree
    # histogram, instead of paying a generic interchangeable capacity.
    for a,hid in ((1,6),(2,7)):
        if hid not in ids or not N[a]:continue
        fam=((2,),(4,),(2,4),(0,1,2,3,4),(1,3))
        cut=list(itertools.product(range(len(fam)),range(1,17)))
        red=set()
        for i,(d,r,g,h) in J.items():
            cnt=r.count(a)
            if not cnt:continue
            val=h+4-sum(r)+a
            if d==6:
                add(('red score marginal',a,val),i,-cnt);red.add(val)
            else:
                for j,s in cut:
                    if d in fam[j] and val>=s:add(('packed root capacity',a,j,s),i,cnt,0,False)
        # Multiple axis signatures with equal degree histogram use one column family.
        groups=sorted({tuple(v[2:9]) for v in V if v[8]==a})
        for j,p in enumerate(V):
            if p[8]==a:add(('root histogram marginal',a,tuple(p[2:9])),j,-1)
        for hh in groups:
            for scores in itertools.combinations_with_replacement(sorted(red),a):
                rem=28-2*a-sum(scores)
                if rem<0:continue
                v=new();add(('root histogram marginal',a,hh),v,1)
                for h in scores:add(('red score marginal',a,h),v,1)
                for j,s in cut:
                    cap=min(sum(hh[d] for d in fam[j]),rem//s)
                    add(('packed root capacity',a,j,s),v,-cap,0,False)
    return n,A+list(AA.values()),B+list(UB.values()),M+list(EE.values()),T+list(TB.values())

def remaining():
    pending=set(S['cases']())
    pending={k for k in pending if not S['geometrically_excluded'](k)}
    for fn in ('joint-count-certificates.json','joint-integer-trees.json','closing-cr.json','closing-mcr.json'):
        pending-={tuple(j[0]) for j in json.loads((P/fn).read_text())}
    return sorted(pending)
if __name__=='__main__':
    print(remaining())
