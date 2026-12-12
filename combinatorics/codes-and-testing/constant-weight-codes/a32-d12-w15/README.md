# Local exchange bounds for two public A(32,12,15) witnesses

This is a local optimality computation, not a global upper bound. The public lower bound remains 646 (Brouwer, https://aeb.win.tue.nl/codes/Andw.html). Reference one is the file linked from that table, https://aeb.win.tue.nl/codes/cwc/d12/a32.12.15.646H, SHA-256 5c1148e859a3784d6511cf9b6b207132092fe0191ca71e5beaea349761f06a9e. Reference two is the released Apple Lamps file, https://github.com/AppleLamps/codeword-research/releases/download/a32.12.15-646/a32.12.15.646.hex, SHA-256 44c6fe6c2a3bfbfaaad7f88ec069a04c47b210f779105b870f2d4e7f261eabc2. They are distinct and even their pairwise distance histograms differ. Both have 646 distinct weight-15 words, validated over all 208,335 pairs.

For given reference C and candidate word x outside C, let B(x) be the set of members of C at distance less than 12 from x. Enumerate all C(32,15)=565,722,720 possible words, retaining the non-reference words with at most k blockers. A candidate in any improvement after at most k deletions must be in this file. For any compatible inserted set T replacing reference words, put a hyperedge B(x) on the deleted reference words for every x in T. No blocker-free word was found. Edges from distinct connected components have disjoint union supports, and unused deleted words only increase the deletion count. If the total number inserted exceeds the total number deleted, some component must contain more distinct inserted words than reference vertices in its union. Every component can be assembled by starting from one hyperedge, then adding overlapping edges one at a time; contained edges need not be added when enumerating supports. For each generated support S, collect every word with B(x) contained in S and search exactly for |S|+1 pairwise compatible words. Covers cases requiring fewer than k deletions too. Independently checked on 2,577 small comparisons against brute-force independent sets.

To replay from scratch on Linux:
- g++ -std=c++20 -O3 -march=native -fopenmp allscan.cpp -o allscan
- g++ -std=c++20 -O3 -march=native moves.cpp -o moves
- OMP_NUM_THREADS=5 ./allscan 7 && ./moves 7
- (cd apple && OMP_NUM_THREADS=5 ../allscan 5 && python ../check_moves.py 5)
- python validate_method.py

The second independent scanner uses different partitioning (8+24 instead of 16+16), a different enumeration scheme (Gosper's successor instead of nested fixed-size buckets) and reverse scan order for the reference words. All blocker files also support direct scalar rechecking by the Python script; use moves.cpp for the larger search if memory is constrained.

## Completed results
Brouwer witness: no improving exchange deleting up to seven words. The two differently partitioned full scans both return exactly the same 27,563 candidate rows at k=7. The search of all 778,647 connected supports found 53 with enough raw replacements to need a compatibility search, but none admit a lift to 647. The Python replay separately completed all 130,800 supports through k=6; the C++ implementation completed through k=7.
Apple Lamps witness: 6,065 candidate words at k=5, 22,254 connected supports, no improvement. No claim is made for distant codes.

The two `ref.hex` files are compact encodings of the cited public witnesses
for replay. To use the recorded blocker lists without repeating the full
word scan, run `tar -xf blockers.tar.xz` first, then the search commands above
without `allscan`. Completeness of those lists is checked by the full scans.
