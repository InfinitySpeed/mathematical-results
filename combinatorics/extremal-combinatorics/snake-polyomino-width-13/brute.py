#!/usr/bin/env python3
"""Check exact formula exhibits, and directly enumerate small induced paths."""
import subprocess, sys
def longest_path(h,w):
    N=h*w
    A=[0]*N
    VISITS=0
    for i in range(N):
        x,y=divmod(i,w)
        for u,v in [(x+1,y),(x-1,y),(x,y+1),(x,y-1)]:
            if 0<=u<h and 0<=v<w:A[i]|=1<<(u*w+v)
    best=0
    def search(S,z,n):
        nonlocal best,VISITS
        VISITS+=1
        best=max(best,n)
        opts=A[z]&~S
        while opts:
            t=opts&-opts
            opts-=t
            nxt=t.bit_length()-1
            if (A[nxt]&S)==(1<<z):search(S|t,nxt,n+1)
    for start in range(N):search(1<<start,start,1)
    return best,VISITS

exe=sys.argv[1] if len(sys.argv)>1 else "./snake"
visits=0;checks=0
for h in range(1,9):
    run=subprocess.run([exe,str(h),"4","1"],capture_output=True,check=True,text=True)
    by_w={int(c[2]):int(c[4]) for line in run.stdout.splitlines() if (c:=line.split())[0]=="V"}
    eq=next((tuple(map(int,c[1:])) for line in run.stdout.splitlines() if (c:=line.split())[0]=="EQUAL"),None)
    for w in range(1,5):
        if w not in by_w:
            a,p,c=eq
            assert w>=a+p
            by_w[w]=by_w[w-p]+c
        val,n=longest_path(h,w)
        assert val==by_w[w],(h,w,val,by_w[w])
        checks+=1;visits+=n
print(f"PASS literal directed paths: {checks} rectangles, {visits} path prefixes")
