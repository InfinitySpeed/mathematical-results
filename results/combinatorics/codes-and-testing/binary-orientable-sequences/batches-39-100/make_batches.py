#!/usr/bin/env python3
"""Evaluate certified symbolic bounds in batches of no more than five."""
from pathlib import Path
import argparse, csv
from math import isqrt
def divisors(n):return [d for d in range(1,n+1) if n%d==0]
def mobius(n):
    k=0
    for p in range(2,isqrt(n)+1):
        if n%p==0:
            n//=p;k+=1
            if n%p==0:return 0
    return -1 if (k+(n>1))%2 else 1
def construction(n):
    # Dai et al., formula reproduced by Gabric-Sawada, CPM 2024 §1.1.
    def twice_H(d):
        return sum(i*((1<<((i+1)//2))+(1<<(i//2+1))) for i in divisors(d))
    correction=sum(mobius(n//d)*(n//d)*twice_H(d) for d in divisors(n))
    assert correction%4==0
    return (1<<(n-1))-correction//4
def w(n):
    h=n//2
    u=(1<<(2*h-1))-(h-2)*(1<<(h-1))-h*(h-1)//2-2
    gain=sum((1<<(d//2))-d//2-1 for d in range(1,h))
    return (u-gain)*(1+n%2)
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('counts',type=Path)
    p.add_argument('output',type=Path)
    p.add_argument('--start',type=int,default=39)
    p.add_argument('--end',type=int,default=100)
    a=p.parse_args()
    if not 5<=a.start<=a.end<=100:p.error('require 5 <= start <= end <= 100')
    a.output.mkdir(exist_ok=True,parents=True)
    by_h={}
    for l in a.counts.read_text().splitlines():
        h,_,e,o,_=map(int,l.split());by_h[h]=(e,o)
    # Anchor the independent formula implementation to published Table 1.
    assert [construction(n) for n in range(6,21)]==[
        6,14,48,126,300,682,1530,3276,6916,14520,29808,61200,124368,252434,509220]
    for s in range(a.start,a.end+1,5):
        e=min(s+4,a.end)
        with (a.output/f'batch-{s}-{e}.csv').open('w',newline='') as f:
            writer=csv.writer(f,lineterminator='\n')
            writer.writerow(('order','published_construction_lower','published_remark_3_6_upper',
                             'exact_return_count_upper','upper_improvement','status'))
            for n in range(s,e+1):
                lo,prev,up=construction(n),w(n),by_h[n//2][n%2]
                assert lo<=up<=prev
                writer.writerow((n,lo,prev,up,prev-up,'interval' if lo<up else 'exact'))
if __name__=='__main__':main()
