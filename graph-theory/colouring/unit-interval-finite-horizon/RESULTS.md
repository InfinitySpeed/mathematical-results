# Reproduction results

`result 0` is a complete Builder loss, `result 1` is a complete Builder win; an interrupted search is never recorded as a loss.

```text
4 6 3 h 0 result 0 states 1981344 memo 1981344
literal 4 6 3 result 0 states 3085517
4 5 2 h 0 result 1 states 594 memo 594
certificate 24
winning strategy: 24 nodes, 42 all-color edges, 7 terminal forced sixth colors
horizon separation exact rational binary branches 1198 widths 1..10 all t<=floor(W/2)
FirstFit construction direct literal replay 10000 parameter pairs through n,W=100
W 2 total 24 wins 6 event 4 probability 0.25 eventp 0.166666666667
W 3 total 5040 wins 130 event 72 probability 0.0257936507937 eventp 0.0142857142857
W 4 total 3628800 wins 5970 event 2880 probability 0.00164517195767 eventp 0.000793650793651
```
