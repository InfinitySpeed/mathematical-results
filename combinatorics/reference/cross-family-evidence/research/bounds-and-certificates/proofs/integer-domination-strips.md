# Exact integer domination on six additional grid strips

For the grid P_h × P_n, assign each vertex an integer in {0,...,d}, requiring each closed neighborhood to have sum at least d, and minimize total weight. Denote the optimum by f(n) when h,d are fixed. These are new parameter cases in an established family, not a result for all heights or demands.

Lee and Liu, *The integer {2}-domination number of grids*, https://arxiv.org/abs/2502.00134, studied the same condition. The three-/four-row demand-two conjectures have already been proved and are not claimed here. Fang, https://hexagonmath.org/2612.00870v1, gives exact formulas for height 3 at demand 3 and height 5 at demand 2. Targeted searches did not locate earlier exact formulas for the six parameter pairs below.

| Height h | Demand d | n ≥ N | Period p | Increment g | Certified cylinder witness (circumference, weight) |
|---:|---:|---:|---:|---:|---:|
| 6 | 2 | 30 | 15 | 41 | (15,41) |
| 7 | 2 | 24 | 11 | 34 | (11,34) |
| 8 | 2 | 34 | 13 | 46 | (26,92) |
| 4 | 3 | 24 | 10 | 28 | (10,28) |
| 5 | 3 | 19 | 3 | 10 | (6,20) |
| 6 | 3 | 32 | 5 | 20 | (5,20) |

Each row means f(n+p)=f(n)+g for every n≥N. The supplied initial tables specify the exact answer for every positive n: if n≥N, write n=N+t+kp, 0≤t<p, and take f(N+t)+kg. The initial values prior to N are also supplied. In particular these results show the exact asymptotic slopes (41/15, 34/11, 46/13 at demand two, and 14/5, 10/3, 4 at demand three in the order tabulated).

## Certified recurrence

For a length-n strip, a state is (b,r), where b is the last column and r is the vector of deficits left at that column after counting the left neighbor and all contributions within b. All earlier columns must already meet their demand. The state value is minimum total weight, or ∞ if impossible. For each column b let B(b)_i=max(0,d-b_i-b_(i-1)-b_(i+1)), with exterior vertical entries zero. The initial state for b is (b,B(b)) with value Σb_i. Extending by column c is legal iff c≥r coordinatewise; it goes to (c,max(0,B(c)-b)) at extra cost Σc_i. At termination take the minimum over (b,0). This is an exact recurrence by induction on the number of columns. In main.cpp, mixed radix reduces memory; coordinatewise prefix minima only optimize the same state update. An observed hash repeat is not accepted unless all state values, including the infinity pattern, are checked individually.

The executable checks that the full state vector at length N+p is entrywise equal to the one at N plus g (∞ remains ∞). The same transfer is used at every step and commutes with addition of a constant to all finite entries, so the equality persists arbitrarily far. There is no extrapolation from scalar output. An independent C++ verifier instead stores both actual last columns, checks dominance conditions on the previous column, and validates all exact values and recurrence, at N+1 and N+p+1 for its different state representation. The small remaining boundary equality f(N+p)=f(N)+g is also checked in both representations. replay.py compiles and runs both methods and checks their agreement. Peak RAM is several hundred MB for height 8. No commercial optimization library or floating-point computation is required for verification.

## Cylinders on arithmetic progressions

The cylinder P_h × C_n has weight at least (g/p)n: tile its labeling periodically to make a strip of width kn, then set the two outside columns to label d throughout. This gives a valid open labeling at additional cost at most 2hd. Divide by k and take k→∞ using the proven open-strip slope. Conversely, each supplied exact cylinder witness can be repeated to every multiple of its width, without changing its local constraints or average weight. Therefore the exact minimum is (g/p)n on the six witness-width progressions. This does not claim optimality on the other cylinder widths.

Run `python3 replay.py` from this archive. Recorded reports give the initial tables and independent execution. Discovery helpers (including an optional SciPy witness finder) are not needed for verification. Nothing has been submitted or externally reviewed.
