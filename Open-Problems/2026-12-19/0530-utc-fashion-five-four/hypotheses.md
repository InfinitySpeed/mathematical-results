# Adaptive ledger: four stages, 15 evaluated, 35 deferred

| ID | Stage | Checked route | Outcome |
|---|---|---|---|
| 01 | 1 | Whole-part baseline | Defect s; published control. |
| 02 | 1 | Inherit four-part split | Upper bound ceil(3s/4), credit independent dossier. |
| 03 | 1 | Remove one private color | Reduces to known four-part obstruction. |
| 04 | 1 | Handle unused colors without private ones | Total mass excludes at most three. |
| 05 | 2 | Color-support mass caps with minimum row degree | Integer list of five support-size profiles. |
| 06 | 2 | 2224 | Exact pair incidence budget forces 3(s−d). |
| 07 | 2 | 2225 | One large defect ≥4(s−d). |
| 08 | 2 | 2233 | All intersection sizes excluded. |
| 09 | 3 | 2234 nested support | 6s/7 lower bound. |
| 10 | 3 | 2234 non-nested support | Front-load the pair count; 3s/4 lower bound. |
| 11 | 3 | 2235 clustered pair usage | Incompatible with two-row A demand. |
| 12 | 3 | 2235 split pair usage | Matching 3s/4 inequality. |
| 13 | 4 | Independent count-matrix search | 16 exact decisions, 3,175 memoized states. |
| 14 | 4 | Literal vertex replay | Eight decisions, 271,102 nodes; 300 integer witness checks separately. |
| 15 | 4 | Unequal extension via truncation | Exact same defect with the fifth part arbitrarily larger than the other four equal parts. |

Deferred, **not tested**: IDs 16–29 = equal-part cases (parts, colors) (6,3),(6,4),(6,5),(7,3),(7,4),(7,5),(7,6),(8,3),(8,5),(8,6),(8,7),(9,4),(9,5),(10,6); these are candidate comparison/generalization checks, not all claimed open (baseline sanity is required). IDs 30–40 = optimal support structure, uniqueness up to relabeling, sharp thresholds with one smaller part, two larger parts, two smaller parts, all distinct parts, weighted objectives, finite enumeration of extremizers, period of integer corrections, unrestricted k+1 parts, and 2k−1 parts. IDs 41–50 = hybrid extension, match utility with unequal degrees, permit per-color defects, per-part defect thresholds, equitable color sizes, precoloring extension, list version, signed analog, graphon blow-up formulation, and compare the ordinary optimum with fractional overlap optimum.
