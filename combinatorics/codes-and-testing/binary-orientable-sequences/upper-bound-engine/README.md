# Fast upper-bound search for binary orientable sequences

This engine searches for and independently verifies upper bounds on the period
of a binary orientable sequence. It does not construct an optimal sequence, and
a certified upper bound alone need not be exact. The matching dual and its
marked-class file remain the certificate. No previously known optimum is used
as a constraint.

## Build and run

Requires Linux, GNU C++17 with OpenMP, Python 3 and the LEMON graph headers.

```sh
make -j3                         # with system LEMON headers
# or: make -j3 CPPFLAGS=-I/path/to/lemon-source-root
python3 discover.py 36 --solver solve --verifier verify --workdir run36 \
  --rounds 2 --threads 6
python3 discover.py 37 --solver solve --verifier verify --workdir run37 \
  --rounds 2 --radius 2 --threads 6
python3 bench.py --repeats 2 --threads 6
```

Each completed round stores the matching dual, the exact marked set, an
independent verification transcript and phase timings. Use `--resume` and an
increased total round limit to continue in the same directory. Resume checks
the stored duals again. `--target` is an optional stopping threshold checked
against the independent verifier output; it does not enter the optimization.
The verification executable must be built with assertions enabled.

## Changes and invariants

- Faster terminal generation sorts and deduplicates a contiguous list, and
  directly indexes palindromic contexts by their upper half.
- This engine uses zero residual arc prices. Hence the shortest **valid,
  simple** fragment for a fixed pair dominates all longer fragments for that
  pair. Its length is cached, so matching iterations no longer replay every
  known fragment. The private dummy for a marked class has its original cost.
- Matching edges are inserted in endpoint order instead of hash-table order.
  This changes tie-breaking and memory locality but not the mathematical
  matching objective.
- Length buckets are examined in parallel and merged serially. A node is
  skipped only when even the smallest vertex dual gives nonpositive slack.
  Odd-set duals are nonnegative, so they cannot make a skipped pair violate
  its constraint. The certificate verifier still checks all relevant pairs.
- Collision counts use a sorted contiguous array. A wider neighbourhood of
  colliding classes may tighten the next relaxation without changing what
  the resulting certificate proves.

`baseline.cpp` is the prior single-threaded engine with phase timing added;
`fixtures/` freezes the same published marked sets for both runs. The benchmark
checks that both engines reproduce the same exact upper bound. Timing excludes
compilation and reports verification separately. Search from an empty marked
set is a separate test, since tie-breaking can change subsequent marked sets.

## Results

Paired fixed-input runs on the same AMD EPYC 9V74 cloud machine, with GCC
14.2 and six OpenMP workers for the new engine. These are elapsed solver
times, not extrapolated to other orders. Independent replay is additional.

| Order | Prior engine | New engine | Speed-up | Independently verified upper bound |
|---:|---:|---:|---:|---:|
| 36 | 23.49 s | 9.80 s | 2.40× | 34,357,388,844 |
| 37 | 52.95 s | 27.37 s | 1.94× | 68,714,778,136 |

An additional one-thread control on order 36 took 12.83 s with the new engine,
so parallelism alone does not account for the difference. Peak RSS in the paired
runs dropped from 474 to 308 MiB at order 36 and from 904 to 575 MiB at order 37.

Empty-mark regression runs agree on the verified upper bound at every order
5–28 (`python3 regress.py`). At order 36 the new solver independently
rediscovered the exact upper bound in two passes. At order 37, radius 2 takes
the collisions from the first pass and reaches the exact upper bound on the
second pass; radius 1 took three. Radius 2 is a search heuristic, not a
guarantee of stronger bounds for every order. On order 38 the same pipeline
verified an upper bound of **137,433,986,454**, 52 below its empty-mark bound.
The [proof-guided witness engine](PROOF-GUIDED.md) subsequently attained this bound; see the [order-38 replay proof](../order-38/).

See the [logical audit](LOGIC-AUDIT.md) for the distinction between signed
walks and physical trails, and for an independently checkable restriction of
the order-38 witness search.
