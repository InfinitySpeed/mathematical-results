# Order 41: physical-class capacity certificate

The first capacity certificate gives **1,099,490,708,310**, six bits below the
matching-only upper bound. The witness used in the original comparison was
**1,099,490,708,169**, giving a then-current gap of 141. This is not an exact optimum.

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
Their sum is 6, so the elementary argument gives at least 3 extra omissions.

The stronger checker raises the enumeration cap to four units. For each
triple it finds a lower bound for the slack of a route missing a required
class at a selected terminal. It also checks the minimum slack of a single
route that misses required classes at selected terminals from *both* of
two distinct triples. Indeed every triple has at least one terminal whose
route misses a required class, by physical capacity. Choosing such a
terminal in each triple partitions the triples into singleton or paired
blocks according to whether the chosen terminals use the same path.
A four-bit subset dynamic program minimizes the resulting costs over all
partitions. It gives six units of necessary path slack, without charging
any odd-set deficit or closed trail.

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
g++ -O3 -std=c++17 -fopenmp verify-shared.cpp -o check-shared
OMP_NUM_THREADS=3 ./check-matching matching/upper.dual matching/marks.txt 41
OMP_NUM_THREADS=3 ./check-capacity matching/upper.dual matching/marks.txt 41 triples.txt
OMP_NUM_THREADS=3 ./check-shared matching/upper.dual matching/marks.txt 41 triples.txt
~~~

## Stronger bound by explicitly enforcing six physical classes

The six-class certified upper bound is **1,099,490,708,292** (24 below the
unmarked matching bound). The six contested reversal classes identified
above can be enforced exactly, rather than charged indirectly. Remove
each marked class from the routes and introduce its two signed endpoints
as extra terminals. If a marked class is used, split the physical path
there. If it is not used, match its two new terminals with the private
length-minus-one edge. The sum of lengths plus the number of marked
classes is then exactly the original omission count (apart from
nonnegative unmarked closed trails). Every actual omission pattern still
induces a feasible matching. The dual for this refined relaxation
certifies at least 19,870,908 omissions.

The sparse patch changes the integer node potentials; all 22 odd-set
terms are unchanged. Reconstruct the certificate and independently
check all relevant route inequalities:

~~~sh
python3 reconstruct-marked-dual.py matching/upper.dual marked-dual.patch > marked.dual
OMP_NUM_THREADS=3 ./check-matching marked.dual marked-classes.txt 41
~~~

## Bulk capacity split

The same construction with 522 distinct marked classes gives
**M41 ≤ 1,099,490,708,214**. The dual certifies at least 19,870,986
omissions, 102 above the unmarked relaxation. The marks are the union
of the initial six classes and the repeated physical classes in a
deterministically shuffled unmarked relaxed solution. The archive
../Order-41-522-class-upper.zip contains the complete dual, marks,
standalone verifier and output. No lower bound is inferred from this
relaxation; its selected routes still have capacity conflicts.

~~~sh
unzip -o ../Order-41-522-class-upper.zip -d bulk
g++ -O3 -std=c++17 -fopenmp bulk/verify.cpp -o check-bulk
OMP_NUM_THREADS=3 ./check-bulk bulk/upper.dual bulk/marks.txt 41
~~~
