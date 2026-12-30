# Verification record

All archived exact certificates were rerun successfully on Node.js. The finite prefix traversal reproduced every recorded node count, bound-check count, Hermite-fallback count and zero-failure assertion at ranks 7–13. The full integer fixed-point tail certificate reproduced the strict total-error inequalities for all displayed thresholds. The low-total enumeration reproduced counts at each rank, and the independent literal-subset/direct lattice-count plus Sturm check reproduced all 893 controls. See `low-ranks.log` and `high-ranks.log` for the actual outputs.

The analytical audit checked the count transformation, codegree determination for each finite split, phase ordering and endpoint bounds, inversion exponents and the maximum over subset sums, positivity and directed rounding of every ratio bound, the $z\ge N$ tail and far-root residual, coverage of the sorted-prefix recursion, signed Horner error, and the exact Hermite definiteness criterion. All acceptances are exact integer/rational signs or positive-definite certificates. The only floating-point input to the finite search is proposing a rational sample point; its order and all accepted signs are checked exactly.

The primary statements are computer-assisted mathematical proofs with executable certificate replays, not formally machine-checked proof objects or independent human peer review.
