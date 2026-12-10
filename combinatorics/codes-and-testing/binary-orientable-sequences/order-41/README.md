# Exact binary orientable sequence maximum, order 41

**The maximum period is 1,099,490,708,194 bits.**

- **Attainment.** The reconstructed omission list contains 19,871,006
  reversal classes. Two independent computations check the signed balance
  and the connectivity needed for a single cyclic witness. The second
  checker reports 3,605 exceptional raw contexts, 159 exceptional quotient
  contexts and no stranded component carrying an edge.
- **Upper bound.** There are 1,099,510,579,200 non-palindromic reversal
  classes. A matching dual in which 846 chosen physical classes are
  enforced with split terminal pairs proves that any sequence must omit
  at least 19,871,006 classes. Every sequence induces a feasible
  decomposition in this relaxation; leftover closed trails contribute
  only nonnegative length. The dual certifies the exact integer
  minimum `81391640576 / 4096 = 19871006` for the relaxation.
- **Comparison.** The attaining witness is 734 bits longer than the
  checked lift from the exact order-40 witness. The final upper bound
  is 122 bits below the unmarked matching upper bound and 20 below the
  previous 522-class upper bound. These are comparisons to the named
  computational reference points, not a claim of external acceptance
  or publication priority.

## Verify the upper bound

Download [the certificate archive](Binary-orientable-order-41-exact-upper.zip),
then run:

~~~sh
unzip Binary-orientable-order-41-exact-upper.zip
g++ -O3 -std=c++17 -fopenmp verify.cpp -o verify
OMP_NUM_THREADS=3 ./verify upper.dual marks.txt 41
~~~

Both the core arithmetic and the enumeration of all relevant route
inequalities use exact integers. The archive contains the full dual,
the marked classes, the checker, two upper-check logs, the witness hash
and the two connectivity-check logs.

## Reproduce the attaining witness

The [witness replay](../batches-39-100/order-41-shuffled-witness/)
documents the deterministic reconstruction from the exact order-40
data. Run the prior relaxed repair, the shuffled replay, then the
union replay. The final omission-list SHA-256 is
`a8881cef322ceba1b84e876d59d35799dd23649370aed0a46c0b5e9d7deb9108`.
No optimizer run is needed to verify the upper bound. The witness
reconstruction does run the documented searches.
