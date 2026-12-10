#!/usr/bin/env python3
"""Independent bit-mask implementation and small exhaustive check."""
from collections import Counter
import argparse

def blocks(h, distance):
    # A palindrome with period 2*distance is constant on residues paired
    # by reflecting modulo 2*distance.
    groups = {}
    modulus = 2*distance
    for i in range(h):
        r=i%modulus
        k=min(r,(2*h-1-r)%modulus)
        groups[k]=groups.get(k,0)|(1<<i)
    return tuple(sorted(groups.values()))

def join(a,b):
    # Partitions are represented by disjoint bit masks rather than parent
    # pointers. Join two partitions by completing overlapping components.
    out=[]
    for y in (*a,*b):
        keep=[]
        for x in out:
            if x&y:y|=x
            else:keep.append(x)
        keep.append(y)
        out=keep
    return tuple(sorted(out))

def exact_deficit(h):
    hist={}
    total=0
    for d in range(1,h):
        p=blocks(h,d)
        nxt=Counter(hist)
        nxt[p]+=1
        for partition,coefficient in hist.items():
            nxt[join(partition,p)]-=coefficient
        hist={a:c for a,c in nxt.items() if c}
        total+=sum(c*(1<<len(x)) for x,c in hist.items())
    return h*(1<<h)-total

def brute(h):
    bit=[0]*(1<<h)
    for d in range(h-1,0,-1):
        p=blocks(h,d)
        for word in range(1<<h):
            if all(word & x in (0,x) for x in p):bit[word]=h-d
    return h*(1<<h)-sum(bit)

def main():
    a=argparse.ArgumentParser(description=__doc__)
    a.add_argument('table')
    a.add_argument('--brute-through',type=int,default=13)
    ns=a.parse_args()
    seen=set()
    with open(ns.table) as f:
        for line in f:
            h,deficit,e,o,states=map(int,line.split())
            assert h not in seen;seen.add(h)
            assert exact_deficit(h)==deficit, h
            assert e==(1<<(2*h-1))-deficit//2 and o==2*e
            if h<=ns.brute_through:assert brute(h)==deficit,h
    assert seen==set(range(2,51))
    print("Independent symbolic evaluation agrees at h=2..50; explicit enumeration also agrees through h="+str(ns.brute_through))
if __name__=='__main__':main()
