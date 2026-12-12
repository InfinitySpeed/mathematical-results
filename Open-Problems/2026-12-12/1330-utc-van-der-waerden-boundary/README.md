# A 30-flip local obstruction at the Rabung witness for W(2,7)

The 3703-position public two-coloring is 7-AP-free, verified against all 1,140,833 interval progressions. A length-3704 coloring obtained by adding one position at either end of this exact witness, with either color, must change **at least 30 original positions**, and those changes touch **at least six residue classes modulo 617**. These are local lower bounds on the extent of repair, not bounds on the global van der Waerden number. We do not exhibit a length-3704 coloring or assert priority.

## Radius proof

Fix the side and color of the new endpoint. Let F be the set of old positions recolored from this augmented baseline. Initially the new endpoint cannot lie in F. At every certificate stage retain an allowed set U containing F. For x in U, a seven-term progression whose unique minority-colored point in the baseline is x would become monochromatic if x were flipped and no other point of that progression were flipped. Thus if x lies in F, then F must meet the live support of each such progression, defined as its other six points intersected with U. If any live support is empty, x cannot be flipped. Alternatively, if there are 29 pairwise disjoint nonempty live supports, any repair containing x needs x and at least 29 more flips. For an assumed cap of 29, x is therefore excluded. Simultaneous exclusions are valid because every proof in the round uses the allowed set before the round. Finally each of the four cases reaches an original monochromatic progression disjoint from the allowed set. This contradicts the assumed repair.

The discoverer proposes supports by four deterministic orderings and up to 60 additional reproducible shuffled orderings. Neither exhaustiveness nor quality of that heuristic is trusted: the independent Python verifier checks the actual progressions, colors, disjoint supports, deletion ordering, and final blocked progression exactly. It also regenerates the seed by Euler's criterion and checks all APs by independent bitset shifts. Both endpoint colors independently pass for both sides. Remaining allowed counts are 10, 247, 10, 247; the final progressions (zero-based start, step) are (0,617), (0,47), (1,617), and (3421,47). In total 72,668 literal arithmetic-progression witnesses are checked in the four certificates. A cap of 30 remains undecided by this method.

## Residue-class proof

On the original interval 0..3702, the seed is the cyclic modulo-617 quadratic coloring (with residue 0 colored 0), except that position 3702 is flipped. A repair touching at most four residues can use at most 25 original flips, contradicting the radius proof. Consider a repair touching five residues. The union of these residues has capacity at most 31 (one class of seven, four of six). Having at least 30 flips means that at most one position in this union is left unchanged. Thus the repaired core interval differs in at most two positions from the exactly periodic coloring obtained by flipping the five corresponding residue colors in the unexceptional quadratic template.

The original cyclic template has no monochromatic seven-term progression with nonzero step; we check all 190,036 canonical orientations. Moreover every nonzero residue has at least ten pairwise disjoint critical supports in this cyclic template. This is a set-theoretic check on actual cyclic progressions; the certificate script verifies it for each residue. Unlike all nonzero residues, 0 has no such support. Flipping exactly five cyclic colors, including some nonzero color, must therefore create a monochromatic nonzero-step cyclic progression, by the same support argument. Orient that progression with a step d at most 308 and choose its start a in 0..616. The three ordinary progressions of starts a, a+617, and a+1234 are in 0..3702 since 616+6*308+1234=3698. They are disjoint: equal residues within a fixed seven-term progression force equal term indices because 617 is prime and d is nonzero modulo 617; equal indices in different lifts give different points. Two exceptions cannot hit all three, so the repaired core interval is not valid. This excludes every five-residue repair independently of the color or side of the appended point.

## Five adaptive iterations

1. Reconstruct the public witness and compare interval and literal residue models. The pure periodic seed fails at step 617; its single last-position edit gives the published certificate.
2. Enumerate untreated endpoint obstructions. Each end gives respectively one and six monochromatic rows for new colors 0 and 1. One round of disjoint-support packing excludes cap 5 for all cases but does not close cap 6 for color 0.
3. Repeated support restriction. Employing only the four deterministic proposal orders, cap 28 closes in all four cases; cap 29 closes only one case, so depth did not suffice by itself.
4. Diverse support proposals and independent certificate replay. Cap 29 closes all cases; cap 30 remains unknown. Tested three exact certificate rejection controls: inconsistent witness colors, removal of an essential end marker, and a fabricated blocked progression.
5. Residue-class projection. The hoped-for nonzero support bound extends to every nonzero residue but not 0. Lift an obstruction three times disjointly to prove the six-class result.

Count: 12 scoped structural statements/restricted questions investigated; 38 of the requested 50 not tested. AP counts, per-vertex proofs, deletion stages, and alternate proposal orders are not additional hypotheses. No unrestricted value or unconditional bound claimed.

## Replay

    g++ -O3 -std=c++17 certificate.cpp -o certificate
    ./certificate 29 | python3 verify.py
    python3 cyclic.py

For the optional source comparison, download the text linked from the baseline witness YAML and pass the local file name as the optional parameter to verify.py. A different C++ library can implement std::shuffle differently; the exact checker must accept all four cases with 'blocked', not 'UNKNOWN', to certify the 29 statement. The recorded positive proof used GNU libstdc++.
