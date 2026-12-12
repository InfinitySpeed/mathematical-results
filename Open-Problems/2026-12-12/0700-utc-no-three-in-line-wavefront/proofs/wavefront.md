# Exact fixed-density bracket for Prellberg's construction

Use [Prellberg, arXiv:2612.12629v1, Theorem 2, §4–5](https://arxiv.org/html/2612.12629v1), his quadratic order, his original density matrix (10), and his directed-ray signed-jump integration. The code at [verification/certificate.cpp](../verification/certificate.cpp) is an attribution-preserving reimplementation for this notebook. It bounds the same quantity (J(p)), using actual continuum covers, and makes no assumption that a grid of point samples contains a maximizer.

## 1. Coupled bound for the start of a swept ray

After coordinate reflection the ray has direction (1,m), with 0<m<1; coordinates are stretched to a board of side M. For a point in [X,X+d]×[Y,Y+d] the earlier part of the ray starts at horizontal position
[
x+2[(c_x-x)+m(c_y-y)]_+/(1+m^2).
]
On a slope interval [a/N,b/N], put A=c_x-X-d and B=c_y-Y-d. If (A+mB\ge0) on the interval, the start is at least
[
X+d+2\min\left(\frac{A+(a/N)B}{1+(a/N)^2},\frac{A+(b/N)B}{1+(b/N)^2}\right).
]
Indeed the raw (no positive part) expression decreases with x and y, so minimize it at their upper ends jointly. The minimum of the two ratios is nonnegative; subtract this minimum times 1+m² from the numerator, giving a concave quadratic nonnegative at both ends. In the remaining slope intervals use start≥X. All rounding for lower start bounds is downward. This is at least as strong as the cause-independent lower start used in the paper whenever both numerators are positive, and never requires a floating-point square root or division.

A row-boundary crossing lies between the outward-rounded values (X+N(jQ-Y-d)/b) and (X+d+N(jQ-Y)/a). As in §5 of the source, clip to each vertical strip, use the earlier bound for positive density jumps and the later bound for negative ones. The downward starting position may add nonnegative mass. Join complementary rays to cover each of the four direction sectors. Squared interval upper bounds divided by the bin count bound the continuum integrals. Inductively subdivide a box into exact four children whenever it does not pass its target; transposition is valid since the density and clock are symmetric. A leaf over the target at the chosen depth is **UNRESOLVED**, never passed.

At threshold 3.26 the coupled cutoff accepts after 130,591 tested boxes, 34,851 fewer (21.1%) than the source-style uncoupled cutoff at the same target (165,442). At threshold **3.255** it accepts over 224,037 tested boxes with upper numerator 12,582,106,180,855 and denominator 3,865,470,566,400. No numerical sampled maximum is used. Short depth five is a failing negative control. A separate direct cellwise global upper algorithm at 3.27 timed out without a certificate; its failure does not invalidate the signed-jump result.

The primitive height-one maxima for the axis and two diagonals are 119/60, 67/60, 87/60, verified by the exact row/diagonal sums; higher heights have upper bound 3.1/h. Scaling the underlying density by s slightly above (1.510805\cdot360/541) leaves all line loads below 2. Because (3(3.255)s^2/\pi^2<1) at that scale with strict slack, Theorem 2 proves the lower value. [verify constants](../verification/exact-constants.js) uses rational squares; (pi) can be bounded by (3.14159265<\pi<3.14159266) (e.g. Machin with alternating-series errors).

## 2. A rigorous ceiling on the same rescaling strategy

At (p=(83/100,289/300)), use the same signed-jump formula in reverse: move the start later using upper numerator and lower denominator; take the later crossing for positive jumps and the earlier crossing for negative jumps. Truncating a negative result to zero is safe. Squared lower bounds are summed over the four sectors. With 131,072 equal slope bins this gives
[
J(p)\ge 4116282877675156884492/1266637395197952000000>3.2497.
]
A second evaluator uses no signed jumps: it keeps only the guaranteed interior intersection in each cell-by-strip, and obtains 4116137278448653155973 divided by the same denominator, still enough to exclude 1.51206. Both are integer and code in [lower.cpp](../verification/lower.cpp), [lower-direct.cpp](../verification/lower-direct.cpp).

The leading coefficient of (R_v/\log n) is in fact (3J(p_v)/\pi^2+o(1)), not just an upper bound: the omitted squared single-site masses in the source derivation sum to O(1) over all lines through v, since each earlier site lies on exactly one such line and each mass is O(1/n). The other errors are bounded as in equation (11). Choose grid sites tending to the specified p; (J(p_v)\to J(p)) by bounded convergence (for almost every slope the cell-edge and circular breakpoints have measure zero). Thus this J lower certificate is a necessary ceiling for any scale satisfying the uniform risk condition of **this** Theorem 2 certificate. The exact square check gives
[
\frac{541\pi}{360\sqrt{3J(p)}}<1.512021.
]
It says nothing about a new density, a different sweep, or an asymptotic upper bound for D(n).

## Replay

From the verification folder: `g++ -O3 -std=c++17 -fopenmp certificate.cpp -o cert; ./cert 3255 coupled`. The control modes `./cert 3260 paper`, `./cert 3260 coupled` and `./cert 3255 coupled 5` test the old/new cutoff and inadequate spatial subdivision. Compile the two lower programs with `g++ -O3 -std=c++17` and run each with `131072`; `node exact-constants.js 3255`. For the primary 20×20 outside control, use the cited pinned JSON as `density20.json` and run `python3 public20-line.py`; exact output 25 primitive representatives, 2,900 breakpoints, maximum (3966091/2000000) at direction (1,−1). This merely independently verifies its primitive-line certificate, not the angular and lifting proofs.