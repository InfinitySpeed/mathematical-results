# Scoped hypotheses (05:00 UTC rotation)

| ID | Stage | Tested proposition or target | Exact outcome |
| --- | ---: | --- | --- |
| H01 | 1 | The explicit nominal construction avoids a convex heptagon | Confirmed, known construction; two independent geometric methods. |
| H02 | 1 | This fixed realization allows no admissible insertion avoiding a heptagon | Confirmed; previously known construction class, here exact arrangement replay. |
| H03 | 2 | At most 46 of its hexagons suffice as an insertion certificate | Confirmed; complete independent transposed sweep. |
| H04 | 2 | At most 45 witnesses from the extracted pool of 212 suffice | Refuted by exact hitting-set search; no global minimum over all hexagons. |
| H05 | 3 | Every insertion in this realization creates at least two heptagons | Refuted by explicit rational insertion with one, verified independently. |
| H06 | 4 | A fixed +7 change to each local vertical separation preserves saturation and heptagon avoidance | Confirmed for the regenerated coordinates. |
| H07 | 4 | The chosen strictly concave outer center arrangement preserves both properties | Confirmed for that realization; not all concave center choices. |
| H08 | 4 | The chosen raw mixed outer center prototype is admissible | Refuted by exact collinearity detection. |
| H09 | 5 | The mixed prototype with deterministic quadratic curvature adjustment is heptagon-free and saturated | Confirmed for this realization, with 17,006 six-subsets. |
| H10–H50 | none | Not executed in this bounded run | Not tested. In particular no search has proved a bound for one-point replacement or for saturated sets below 28. |

The initial greedy certificate-pruning loop was stopped after discovering a bookkeeping iteration issue (re-insertion into an iterated Set). The corrected code iterates a stable snapshot and exact restricted minimization is checked separately. No partial run was used as a certificate.
