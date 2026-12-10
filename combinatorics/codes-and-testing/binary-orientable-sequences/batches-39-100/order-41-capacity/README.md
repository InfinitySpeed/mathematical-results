# Order 41: physical-class capacity certificate

The certified upper bound is **1,099,490,708,313**, three bits below the
matching-only upper bound. The best checked witness remains
**1,099,490,708,169**, leaving a gap of 144. This is not an exact optimum.

The existing matching dual bounds the number of omitted classes below by
19,870,884. In any actual omitted-class decomposition its slack identity
expresses the excess above that bound as the sum of nonnegative path slacks,
odd-set deficits and closed-trail lengths. Each physical reversal class has
capacity one and can therefore occur on at most one decomposition path.

Each row of triples.txt contains distinct terminals x,y,z and classes e,f.
Below the row's checked slack threshold both x and y require their path to
contain e, and both x and z require their path to contain f. If all three
paths had slack strictly below the threshold, x would have to be paired
with y and with z. This is impossible. The rows have disjoint terminal sets;
choosing one high-slack terminal from each row counts each path at most
twice. The four checked thresholds are 1, 2, 2 and 1, in omitted-class units.
Their sum is 6, so there are at least 3 extra omissions.

The verifier enumerates all competing signed routes from the listed
terminals below the threshold cap; it starts at each listed terminal and
allows every other terminal as its destination. It checks port continuity,
palindrome exclusion, reversal-class capacity within a route, and the
dual slack in exact integer arithmetic. The nonselected longer paths
are excluded from the low-slack test by the minimum dual potential.

## Replay

From this directory, extract the existing matching certificate and first
check its dual, then reproduce the capacity strengthening:

~~~sh
unzip -o ../Order-41-upper-certificate.zip -d matching
g++ -O3 -std=c++17 -fopenmp matching/verify.cpp -o check-matching
g++ -O3 -std=c++17 -fopenmp verify-triples.cpp -o check-capacity
OMP_NUM_THREADS=3 ./check-matching matching/upper.dual matching/marks.txt 41
OMP_NUM_THREADS=3 ./check-capacity matching/upper.dual matching/marks.txt 41 triples.txt
~~~
