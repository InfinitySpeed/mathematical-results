# A binary covering array with 3,492 rows

The witness proves CAN(9,20,2) ≤ 3,492. The checker enumerates all 167,960 sets
of nine columns and validates all 512 patterns in each, for 85,995,520
projection-pattern conditions and zero missing patterns. All 3,492 rows are
distinct. This is a feasibility certificate, not a proof of optimality.

This is 460 fewer rows than the specific published 3,952-row construction
in [ca-tools PR #219](https://github.com/chrispbsmolen/ca-tools/pull/219).
That comparison does not assert priority or claim that 3,952 is the latest
independent bound.

```sh
sha256sum -c SHA256SUMS
g++ -O3 -std=c++20 check.cpp -o check
./check CA_3492_9_20_2.txt
```
