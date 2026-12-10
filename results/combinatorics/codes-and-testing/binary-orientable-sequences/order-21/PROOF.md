# Exact maximum period at order 21: 1,038,614

A cyclic binary word of order 21 is orientable if every length-21 cyclic window is nonpalindromic, distinct, and not the reverse of another window. This package gives a word of length 1,038,614 and excludes every longer word. The upper proof combines a complete pruning lemma and an independently checked integer matching dual. The starting seed and its lift use the n=20 witness and flow potentials from F. G. A. van den Berg, DOI 10.5281/zenodo.24717490 (CC BY 4.0 data); the approach uses and extends that paper's parity correction. The earlier order-21 published construction in Table 1 has length 1,037,322.

## 1. Lower certificate

File n21-final.bits (SHA-256 dc2e3c2e650efbc2d0bc82d51430d118023c2acaf104761856afef248ce68d92) is the cyclic word, stored as one line terminated by a newline. Run:

    python3 verify21.py n21-final.bits 21

This checks each cyclic window directly, including those crossing the end, not just the graph encoding. The older anchor witness n21-8612.bits, needed to regenerate the reduced upper-proof graph, can be checked the same way.

## 2. Necessary equations on reversal pairs

The nonpalindromic length-21 words give directed arcs in the binary de Bruijn graph whose vertices are length-20 words. Write R for reversal; there is one Boolean selection variable per arc pair (w,Rw), and one vertex in the quotient per pair (v,Rv), allowing a singleton quotient vertex for a palindrome. For a nonpalindromic vertex representative use the signed difference of incidence at v and Rv: at an arc's prefix the sign is + if the prefix is the representative, - otherwise; at the suffix use the opposite convention. Reversing the representative arc does not change the signed column. At a palindromic quotient vertex there are at most two nonpalindromic edge ends (the two possible extensions). Selected degree must be even. Assign arbitrary opposite signs to its two ends, or either sign if there is only one, so even degree is equivalent to zero signed sum. These conservation equations hold for every orientable cycle, even though connectivity is not enforced for the upper bound. Loops count both ends.

Set Q(v)=p(D(v))-p(D(Rv)), where D is adjacent XOR and p is the published order-20 potential on length-19 vertices, in pot20.txt. On a pair e represented by an arc u->v set a_e=2+Q(v)-Q(u), independent of orientation. For every support g satisfying the above conserved signed sums, sum of a_e over g equals 2|g|, because Q is antisymmetric and zero at palindromic vertices. Let E+ consist of the pairs with a_e>0, and let B=sum max(0,a_e)=2,077,332. The cost of the deviations E+ symmetric difference g, under weights |a_e|, is exactly B-2|g|. Thus any witness with period at least 1,038,613 (hence any purported improvement over the previous 1,038,612) has cost at most 106.

## 3. Complete pruning for cost at most 106

Contract all zero-weight edges. Inside each connected zero component, try to flip signs at original quotient vertices so that each zero edge has opposite endpoint signs. This is a linear-time parity union-find test. When consistent, the signed balance sum over that component is unaffected by any zero-edge selection; the signed imbalance b from E+ forces |b| unmatched incidences with sign -sign(b) in the deviations. All remaining incidences at that component can be paired with the opposite sign. When inconsistent, discard its signed equations at this stage and instead use the necessary parity condition: all incidences can be paired regardless of sign except one if the E+ degree is odd. There are exactly eight terminal stubs, all on consistent components. This relaxation keeps nonzero edges whose endpoints are in the same contracted component as loops.

Pair the local incidences of any feasible deviation set as above. Its positive-weight edges decompose into terminal-to-terminal paths respecting the transition signs and closed walks. Shortest path distances are computed in a directed graph of two states per consistent component (the sign that can next depart), and one state per inconsistent component. Reversing a path swaps the direction and complements the intermediate state, so the distance between two required terminal signs is symmetric. The minimum pairing cost J for these distances is 100. In the actual path decomposition:
 
- If an edge of weight w occurs on the path from terminal i to j, the other three paths cost at least the minimum pairing value for the other six terminals. The two sides of the distinguished edge cost at least the respective path distances from i and j to its two endpoint states. Therefore the sum of those two shortest distances, w, and the minimum remaining pairing must be at most 106. Test both traversal directions. Allow a distance of zero at a matching start terminal. The test only lower bounds the actual distances, so false positives are safe.
- Any closed walk costs at most 106-J=6. Test whether a state of the edge can return to its start with cost at most 6 minus the edge weight. One direction suffices since reversing a closed walk corresponds to reversing all states. Shortest paths may reuse physical edge pairs; allowing that only adds false positives.

The tests cover every nonzero deviation for every possible witness above the cutoff. For a nonzero edge needing no test because the 1,038,612-bit anchor witness already deviates there, we keep it anyway. All nonzero edges outside this set are frozen to E+, the same value as for the anchor witness. In every zero component with no incident free nonzero edge, reuse the anchor witness's zero-edge selection. This is safe: its conservation equations have exactly the same nonzero contributions as any other putative witness's. Replacing zero edges preserves total period because their coefficients a_e vanish and the signed sums remain zero. No connectivity assumption is used in replacement. Free all zero edges in the remaining components. The program neigh_fast.cpp implements this complete reduction, using only exact integer weights, Dijkstra tables and finite 8-terminal pairing enumeration. It yields 24,716 free nonzero pairs, 109,700 free zero pairs and 911,226 frozen selected pairs; no additional closed-walk candidates of cost <=6 were needed. The computed graph permits every competitive original period, though it may permit disconnected supports too.

## 4. Exact upper from a matching dual

Create two endpoint nodes for every free pair and link those nodes by an omission edge of weight -1. At each original quotient vertex, link every positive endpoint to every negative endpoint with a weight-0 internal edge. Substitute a fixed signed load with the corresponding number of required opposite-sign endpoint nodes, each without an omission edge; fixed endpoints of opposite signs may be canceled beforehand. A free original pair is omitted exactly when its two endpoints match together. Every non-omitted pair's endpoints are matched at their original vertices to opposite signs, giving precisely the required balance. Conversely any balanced selection can be extended to a perfect matching by pairing the remaining signs locally. This remains valid with loops and parallel matching edges. Thus matching weight plus the number of free pairs plus the number of frozen selected pairs equals the total selected count.

For the resulting 364,948 half-endpoint nodes and 474,796 matching edges, the included dual provides integer vertex potentials y and nonnegative odd-set penalties z at scale 4. The independent Python verifier constructs exactly the matching edges from the reduced graph, tests y_u+y_v+sum_{S contains u and v} z_S >= 4*w_uv for every edge, validates odd sets and nonnegative penalties, and recomputes sum(y)+sum(floor(|S|/2)*z_S)=-28,112. In a perfect matching the endpoint terms are used once and no odd set uses more than floor(|S|/2) internal matched edges. Therefore the matching weight is at most -7,028 and the total support size is at most 911,226+134,416-7,028=1,038,614. Combining with the directly verified word proves the claimed exact value.

## Reproduction without an optimization library

    python3 verify21.py n21-final.bits 21
    python3 verify21.py n21-8612.bits 21
    g++ -O3 -std=c++17 neigh_fast.cpp -o neigh_fast
    ./neigh_fast 106 < n21-8612.bits
    sha256sum neighborhood-fast-106.txt
    python3 verify_matching.py neighborhood-fast-106.txt blossom-final.dual

Expected neighborhood SHA-256 10bc58f1c09223c040549031a351609c504a85bf5fffd5adec8e5926fe893aee. Expected certificate SHA-256 28cd684a3daced130ce6af87b49980935b2a0e2fb723d2ab7917d4de4d7e8aca. The optional generator match_nb.cpp uses LEMON (independently checked, not part of the proof checker). Match duals do not depend on floating-point calculations or tolerances. The finite code proof has not been formalized in Lean or externally reviewed.

## 5. Separate, weaker pruning as a cross-check

The file neigh_unsigned.cpp intentionally discards *all* transition signs in the contracted graph. All eight terminals are then just the eight odd components; ordinary undirected T-join decomposition suffices for the same path/cycle argument in section 3. No signed-component classification is needed: the program explicitly collapses every component to one state for all distances. Every possible witness is still retained. This conservative reduction is much larger and even retains 780,528 additional closed-walk candidates. Its matching graph has 991,260 free pairs and 56,284 frozen selected pairs. The independently checked dual blossom-unsigned.dual gives matching weight at most -8,930, again 56,284+991,260-8,930=1,038,614. Thus even the simpler parity-only reduction gives the exact upper bound. Reproduce with:

    g++ -O3 -std=c++17 neigh_unsigned.cpp -o neigh_unsigned
    ./neigh_unsigned 106 < n21-8612.bits
    python3 verify_matching.py neighborhood-unsigned-106.txt blossom-unsigned.dual
