# Exact binary orientable sequence maximum, order 42

The maximum period is **2,199,001,272,144 bits**.

An order-42 cyclic binary sequence is orientable when its length-42 windows
are pairwise distinct and no window is the reverse of another. The proof
requires both an attaining sequence and a matching upper bound.

- The attaining omission set has 20,934,832 reversal classes. Two independent
  checkers establish signed balance and connectivity of the retained classes.
  Neither checker found a detached component carrying an edge.
- There are 2,199,022,206,976 non-palindromic reversal classes in total.
  The checked integer dual proves that at least 20,934,832 are omitted.
  It accounts explicitly for a set of important physical classes
  via private split-terminal pairs; any valid sequence induces a feasible
  solution in the certified relaxation.

It is a computational proof with independently replayable verification.
No claim of external review or publication priority is made.

## Verify the upper bound

Unpack [the exact certificate](Binary-orientable-order-42-exact-upper.zip).
Build each checker with C++17 and keep assertions enabled:

~~~sh
g++ -O3 -std=c++17 -fopenmp verify.cpp -o verify
OMP_NUM_THREADS=3 ./verify upper.dual marks.txt 42
g++ -O3 -std=c++17 -fopenmp verify-reverse.cpp -o verify-reverse
OMP_NUM_THREADS=3 ./verify-reverse upper.dual marks.txt 42
~~~

Both checkers validate 18,066,794 nontrivial inequalities over 2,099,126
terminals and 350 odd sets. The dual certifies `85749071872 / 4096 =
20934832` omissions. It explicitly tracks 987 physical classes and uses
the longer generic route cutoff of 60, checking shorter routes directly.
The preceding certificate left one bit unproved.

## Reproduce the attaining witness

The [witness replay](../batches-39-100/Order-42-gap-1-replay.zip) was first
published at a one-bit gap. Its witness attains the exact bound proved here.
The omission-list SHA-256 is
`f46a3bb94f10c3976370db7bc29cefd216ade64ff0dd85238d9d481a438a2d04`.
