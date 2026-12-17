# Improved lower bound on infinitely many codegree intervals

Write P(t)=2/7−6^(−2t)/28, the FRPVV Corollary 6.6 step. Let t≥1, x=24·6^(t−1)c, and α=(299+√501)/1778. For 1/(4·6^(t+1)) < c < α/(24·6^(t−1)) we obtain
**f(c) ≥ P(t)+6^(−2(t−1))(x−1)(889x²−299x+25)/720.**
The increment is strictly positive. At c=1/(143·6^(t−1)) there is a stronger bound
**f(c) ≥ P(t)+6^(−2(t−1))(3339527/11696828−41/144).**
This removes 79.11% of the gap between the published lower step and the 2/7 upper bound at these points. This is a lower construction relative to the cited bound, not an exact value or a claim of comprehensive priority.

## Construction and verification
At each substitution use H6, with triples 123,125,136,145,146,234,246,256,345,356, and edges transversal to three indicated parts. As in FRPVV, leaves contain cyclic triangles of tournaments with all pair degrees (1/4+o(1)) times leaf order. Such tournaments exist by independent random orientations, Chernoff and a union bound (conditional on each pair orientation); sum of pair degrees gives density 1/4+o(1). A 4-set in a single child reduces to that child. A 4-set in three different children has at most two edges, in two children at most one, and in four children at most two by the H6 list. Thus the construction is free throughout.

First work at y=6^(t−1)c, with a six-part root. A refined child receives a balanced H6 with six tournament leaves. It has density 41/144 and minimum pair degree asymptotic to its size/24. An unrefined child has density 1/4 and pair degree asymptotic to its size/4. Use one refined child of mass x=24y and five other children of mass z=(1−x)/5. For the entire claimed interval x≥1/6 and z≥x/6, since α<6/11. Then each same-child pair has degree at least (y+o(1))n. Each pair of distinct children has two H6 neighbor children, and each child has mass ≥4y, so those pair degrees are at least 8yn+o(n). All statements are asymptotic over rounded partitions.

Five H6 triples contain the distinguished child and five do not. The density is 30xz²+30z³+(41/144)x³+(5/4)z³, or (6/5)x(1−x)²+(1/4)(1−x)³+(41/144)x³. Subtracting 41/144 gives the factorization above. The roots of the quadratic are (299±√501)/1778; 1/6 lies between them.

For the rational witness y=1/143 take five refined children of mass 24/143 each and an unrefined child of mass 23/143; all mass thresholds still hold. Ten transversal triples split five with 3 refined children and five with two; substituting the two local densities and reducing gives 3339527/11696828. The public gap there is 1/1008 before higher-level amplification. As y decreases to 1/144 from above, the limiting five-refined gain is 5/6 of that public gap (missing just one of six refinements); this does not assert continuity of f.

Finally substitute the entire six-child construction in every leaf of t−1 full balanced H6 levels. Upper cross pairs have many more neighbors, so minimum codegree scales by 6^(−(t−1)). The edge-density increment scales by 6^(−2(t−1)), because there are 6^(t−1) substituted blocks. The baseline uses exactly t balanced levels throughout this interval. In the narrower class of balanced split nodes and variable stopping with tournament leaves, extend every eligible leaf: each extension changes its density from 1/4 to 41/144 and preserves the required codegree if resulting leaves have mass at least 4c. A deeper leaf is infeasible because there are no external same-leaf pair contributions. This narrower stopping class gives exactly the existing step.

No claim about exact f(c) inside the interval or upper bounds sharper than the cited 2/7. This improves the density lower bound under a fixed codegree constraint, not the codegree threshold.
