# Exact census and speed-up

| Class | Sample denominator | Candidate triples | Admissible normalized | Certified at degree 192 directly | Remaining admissible requiring exact general check |
| --- | ---: | ---: | ---: | ---: | ---: |
| Invariant | 12 | 218,501 | 172,014 | 152,093 | 19,921 |
| Complement-reflection | 12 | 2,752,104 | 1,780,934 | 1,469,102 | 311,832 |
| Complement-reflection independent Newton | 14 | 2,405,896 | 1,780,934 | 1,469,102 | 311,832 |
| Invariant alternate | 16 | 205,856 | 172,014 | not accelerated | 172,014 |
| Invariant independent Newton | 14 | 211,241 | 172,014 | not accelerated | 172,014 |

The first two census lines start with exact rational overcovers. For speed, a further 48-denominator rational grid excludes values not strictly between 0 and 1. Its unnormalized evaluations use exact JS integers: with |a|,|b|,|c| below 50,000, the largest absolute integer bound on every intermediate sum is 3,392,614,212,795,104, below 2^53. The safeguard skips the probe if those parameter ranges are exceeded.

A second fast path precomputes each degree-192 coefficient as a linear function of a,b,c. Each weight is rounded down in exact rational arithmetic to a multiple of 2^(-34). The integer coefficients and an explicit accumulated rounding interval then certify that the true degree-192 coefficients lie in [0,1]; a failed fast proof moves to the exact Sturm and numerator checker, not rejection. The endpoint coefficients are known analytically, the zero polynomial is removed, and the degree-192 fast-path property implies strict positivity of both polynomials in the interior with these endpoint/normalization conditions. The complement-reflection class needs to check only half the coefficients in the fast path.

The unaccelerated, independently checked invariant class has a single normalized polynomial below the required sign bounds at n=479,955, namely (30, -267, 597), so the vertex-level claim is uniqueness only up to the stated output complement.

Witness complement-reflection numerator at n=28,415,295, j=24,210,726 is -28010411479485105810460765471400118480. Invariant witness complementary numerator at n=479,955, j=39,250 is -492685733619885701016000.

The independent complement-reflection upper replay checks all of the hard cases by the integer Newton difference method and visits 12,228,682 exact intervals; the primary Bernstein route visited 4,993,437. Admissibility counts, slope counts and checksum agree on both distinct sample overcovers. Uniqueness is not claimed in this class.
