# Exact affine peaceable-queen constructions after the first shortfall

Let `a(n)` be the maximum size of two equal peaceful armies on an ordinary `n×n` chessboard, and put `F(n)=floor(7n²/48)`. This note gives explicit **lower witnesses**, not values of `a(n)` or upper bounds. For every `n≥48`, write `n=24t+r` with `0≤r<24`. Then:

- If `n` is even, the construction has exactly `F(n)` queens of each color.
- If `n` is odd, it has at least `F(n)−|t−4|−δ_r` queens of each color, where `δ_r=0` for `r=5,9` and `1` otherwise.
- In particular it gives explicit post-49 odd `F(n)`-witnesses of 1487 per color at `n=101` and 1607 at `n=105`. No optimality is asserted on either board.

This is a repaired, exact discrete construction in the Ainley/Jubin four-region tradition, using Davies's parameter bank and up to two switches of difference diagonals. It is not a claim to have discovered the even-board inequality first. [Clinch–Drescher–Huynh–Saffidine, §1](https://arxiv.org/html/2406.06974) summarize Ainley's lower bound with blanket floor wording; [Davies, Theorem 1](https://hexagonmath.org/pdf/2612.00851v1), proves the blanket inequality is false at 49 and supplies exact witnesses through 48. The construction here neither contradicts that shortfall nor decides the limiting density. See [pre-test literature gate](BASELINE.md).

## Explicit witness

Use zero-based `x,y`. For residue `r`, read the tuple `v` and list `fs` from the machine-readable [templates.json](templates.json). Set `(a,l,m,h,s,d,e,f)=t·(12,6,12,18,24,−8,0,8)+v`. A line is white in each of four respective families when `y<a`; `x<l` or `m≤x<h`; `x+y≤s`; and `d≤x−y≤e` or `x−y≥f`. For every pair `(g,z)` in `fs`, toggle the color of difference diagonal `x−y=gt+z`. Fill every square whose four lines have the same color, then trim the larger army. No opposite colors share a line, so they are peaceful without needing any blocking assumption.

## Symbolic proof of the counts

Without the toggles, split each color into two column intervals and two difference-diagonal intervals, with one row interval and one sum-diagonal interval. Each component has integer bounds `X0≤x≤X1, Y0≤y≤Y1, S0≤x+y≤S1, D0≤x−y≤D1`. For a fixed row `y`, its permitted x-range starts at `max(X0,S0−y,D0+y)` and ends at `min(X1,S1−y,D1+y)`. Toggled diagonals subtract their previous eligible color-count and add their new eligible color-count; the same summation applies with `D0=D1`. The two toggled diagonals, if any, are distinct throughout the asserted parameter range.

All six affine functions of y have slope 0 or ±1 and affine-in-t intercepts of even t-slope. Include the floor of every crossing and the next integer as breakpoints, and also include `Y0,Y1+1`. Those breakpoint positions are integer affine functions of t, even for denominator 2. Verify their order remains fixed for every `t≥2` by testing each adjacent difference at 2 and its t-slope. Test the analogous affine orders of the six values at the first row of every resulting slice. These controls establish the same active interval functions on each slice for every t, with integer ties isolated by including both crossing cuts. If the upper function lies below the lower, the slice contributes zero; otherwise it contributes the sum of the inclusive affine width. If a slice has `k` rows, initial width `w`, and width slope `b`, this is `kw+b·k(k−1)/2`. Since k and w are affine in t, this proves each count is a quadratic polynomial on the entire parameter domain. The code derives its coefficients by exact arithmetic on the formal polynomial. It does not infer global validity from three sampled boards.

Put `q=floor(7r²/48)`. The result is `W=B=84t²+7rt+q=F(n)` if r is even. If r is odd the exact two counts are `W=F(n)+4−t−δ_r` and `B=F(n)+t−4−δ_r`. Taking the smaller proves the stated lower bound. All coefficient equalities and order inequalities are checked by the standalone verifier. The 168 literal board controls independently calculate every square's color and check the two resulting line sets are disjoint. This directly includes the two odd floor witnesses. The [attempt ledger](HYPOTHESES.tsv) records unsuccessful offsets as searches rather than upper bounds.

Run `node verify.js`. No external package is needed.
