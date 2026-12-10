#!/usr/bin/env python3
"""Apply a small integer patch to the published unmarked dual."""
import sys

with open(sys.argv[1]) as base, open(sys.argv[2]) as delta:
    n,k,sf,b,priced = map(int, next(base).split())
    assert priced == 0
    M = int(next(delta))
    assert n <= M
    pn = {}
    for line in delta:
        i,w = map(int,line.split())
        assert 0 <= i < M and i not in pn
        pn[i] = w
    print(M,k,sf,b,0)
    for i in range(n):
        old = int(next(base))
        print(pn.get(i,old))
    for i in range(n,M):
        print(pn[i])
    for _ in range(b):
        print(next(base).rstrip())
    assert not base.read().strip()
