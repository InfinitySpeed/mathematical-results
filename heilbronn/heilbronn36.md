# A certified upper bound for the 36-point Heilbronn number in a square

Let H(36) be the largest minimum triangle area among 36 points in the
unit square. Then H(36) is at most 0.013737, improving the displayed
[Leaps in Bounds bound of 1/50](https://leapsinbounds.org/constants/heilbronn-square-36/).
This is an elementary improvement to that table, not a proof of the exact
value nor a claim to have originated affine strip partitioning.

Write U=(sqrt(13)-1)/36 and V=35555/524288. The first is the exact
eight-point bound in a square ([Dehbi and Zeng, 2022](https://doi.org/10.1007/s11424-022-1220-7)).
The second is a rigorous upper bound in a unit-area triangle
([Chen, Zeng and Zhou](https://doi.org/10.1007/s10878-012-9585-5)).
Both transfer by any invertible affine map, scaled by the area of
the image.

Set c=1/(1/U+4/V). Split the square by vertical lines into three
rectangles of areas c/U, 2c/V, 2c/V, and cut each of the last two
rectangles along a diagonal. Assign boundary points to just one piece
containing them. There are five pieces; 36 points force at least
eight in a single piece. The rectangle has triangle bound
(c/U)U=c, and each triangular piece has bound (c/V)V=c, as required.
To compare rigorously with a decimal, use sqrt(13)<3.605552, so the
same expression with that rational replacement is less than 0.013737.

A more recent preprint claims an exact H(9) sufficient to obtain a
slightly stronger strip bound, but this submission uses only the
two peer-reviewed inputs above. An analogous strip idea is public
in the December 2026 mathematical literature for H(11), so the scope
of the novelty claim is this concrete 36-point table improvement only.
