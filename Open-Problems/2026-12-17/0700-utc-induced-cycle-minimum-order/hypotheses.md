# Four adaptive iterations; 17 assessed / 33 deferred

1. Degree constraints and cut counting (H01–H04).
2. Replace one cut by interaction with every second witness (H05–H07).
3. Resolve the odd parity deficit and replay small values (H08–H11).
4. Seek constructions by structured scans, followed by bounded local repair (H12–H17). Search misses do not establish an unrestricted lower bound.

- H1 · Every host has minimum degree three. Proved using both move types at vertices.
- H2 · Maximum degree is at most r+1. Proved by nonedge addition and excluding universal vertices.
- H3 · Counting the first witness cut alone. Proved m+2≤r(r+1), then improved.
- H4 · Trim the path cut to one link per interior and two at each endpoint. Proved it preserves pair upper constraints with overlap budget two.
- H5 · Use the second witness only through its endpoint neighborhood union. Proved inequality (1), with distinct deletion and insertion capacities.
- H6 · Small surplus r≤3. Proved maximum m≤6 when r=3.
- H7 · Sum pair capacities, keeping the induced graph on omitted vertices. Proved inequality (2), and the even bound.
- H8 · Constrain a single exceptionally large row. Proved a stronger bound if its degree exceeds the odd threshold by two.
- H9 · Allow four large rows at odd surplus. Excluded by a six-unit overlap demand versus budget two.
- H10 · Allow exactly three large rows and all remaining rows at the next degree. Excluded by incompatible density bounds.
- H11 · Second finite small-surplus formulation. Two exact traversal orders agree on relaxed maxima for r=3,4,5,6.
- H12 · Find smaller C12 host with two jumps. 91 canonical tuples; recovered credited 25-vertex host, no smaller one.
- H13 · Find smaller C14 host with two jumps. 275 canonical tuples through 40 vertices; no hit.
- H14 · Find smaller C16 host with two jumps. 263 canonical tuples through 40 vertices; near finalist at 30 fails antipodal addition.
- H15 · Use cubic circulants or three jump sizes to escape the two-jump branch. 46 cubic tuples across m=12,14,16; 644 three-jump tuples across m=14,16 through 27; no new host.
- H16 · Repair C16 near-finalist with two toggles. 1,599 protected edit-pair candidates, 729 pass mutual necessary condition, 66 C16-free candidates; all 66 fail saturation.
- H17 · Shorten Choi's construction by deleting specific vertex patterns. 19 exact failures and 1 timeout across four q-values; no successful shortened host.

## Not executed

- H18 · Search beyond 40 vertices with four-regular circulants. Deferred.
- H19 · Try cubic cubic voltage graphs not circulant. Deferred.
- H20 · Optimize distinct two-orbit connection systems. Deferred.
- H21 · Explore non-dihedral Cayley bases. Deferred.
- H22 · Search semiregular degree four/five hosts. Deferred.
- H23 · Use randomized constrained classical branch and bound. Deferred.
- H24 · Solve exact minimum for m=12. Deferred.
- H25 · Solve exact minimum for m=14. Deferred.
- H26 · Solve exact minimum for m=16. Deferred.
- H27 · Raise asymptotic surplus to linear. Deferred.
- H28 · Use three more cycles from the same first witness. Deferred.
- H29 · Strengthen using path order rather than just degrees. Deferred.
- H30 · Enforce simultaneous reusability of each endpoint pair. Deferred.
- H31 · Count induced path with twin restrictions. Deferred.
- H32 · Derive equality regime for the even relaxed model. Deferred.
- H33 · Classify all extremizers of the odd relaxed model. Deferred.
- H34 · Construct exact adversarial fixtures from the relaxed model. Deferred.
- H35 · Prove relaxed bound is optimal for all even r. Deferred.
- H36 · Prove relaxed bound is optimal for all odd r. Deferred.
- H37 · Use planarity to strengthen cut balance. Deferred.
- H38 · Use triangle-free witness constraints. Deferred.
- H39 · Formalize pair capacities in Lean. Deferred.
- H40 · Repeat C12 validation by branching on all subsets. Deferred.
- H41 · Test Choi vertex-minimality for every q. Deferred.
- H42 · Delete two vertices across every automorphism orbit of Choi. Deferred.
- H43 · Construct shorter Choi blocks with mixed fiber size. Deferred.
- H44 · Allow alternating 3-regular block links. Deferred.
- H45 · Try surgical replace rather than deletion of Choi blocks. Deferred.
- H46 · Try three- and four-toggle repair against every near finalist. Deferred.
- H47 · Dualize to complements of induced cycles. Deferred.
- H48 · Explore saturation for induced paths under this bound. Deferred.
- H49 · Explore a modular upper bound on the minimum order. Deferred.
- H50 · Build a publicly replayable unrestricted impossibility certificate. Deferred.
