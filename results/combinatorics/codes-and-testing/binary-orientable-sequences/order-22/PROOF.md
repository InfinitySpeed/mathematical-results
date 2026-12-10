# The exact maximum period of a binary orientable sequence of order 22 is 2,086,042

A cyclic bit string is orientable at order 22 when its 22-bit windows are nonpalindromic and all distinct up to reversal. The best prior published construction located, [van den Berg, Table 1](https://doi.org/10.5281/zenodo.24717490), has period 2,084,626. Section 6.4 leaves exact values for orders 21 and above open. This package raises the construction by 1,416 and proves that a further increase at order 22 is impossible. It is a computational proof with exact, standalone verification, not a Lean formalization or a statement of external acceptance.

## Lower bound: check the whole word

The file `order22-word.bits` is one period, with a final newline. Its length is 2,086,042. Its SHA-256 is `46c45385ac9870bf034354df952ce3117eea7e3dfa89d7b891c8a94561b93ff6`.

Run `python3 verify_word.py order22-word.bits 22`. The checker reads each of the 2,086,042 cyclic windows, including windows crossing the final boundary, and rejects any repeat, its reversal, or a palindrome. It does not import the optimization code. The optional generator `make_word22.cpp` uses the listed omitted reversal pairs to orient the selected quotient edges, joins components that share reversed vertices, and reads an Euler tour. All selected edges were in a single quotient component. The direct window check is sufficient even without trusting this construction procedure.

## 1. Necessary signed balance

Use the length-21 de Bruijn vertices and length-22 arcs. Exclude palindromic arcs and take one representative for each pair of arcs related by reversal. A valid sequence selects at most one arc per reversal pair. The quotient vertex representing a pair of nonpalindromic vertices uses the difference of the original outgoing-minus-incoming totals at the two labels. This linear form has zero sum on any cyclic sequence. Thus an arc from u to v uses a positive prefix port when u is the canonical representative of its reversal class and a negative prefix port otherwise. At the suffix the convention is reversed. Reversing the selected arc leaves these signed contributions unchanged. If both endpoints belong to the same class, count both ports.

At a palindromic length-21 vertex there are at most two nonpalindromic incident pair ends: incoming arcs reverse to outgoing arcs, and there are at most two outgoing arcs. A cyclic sequence uses an even number of ends there. Give the two ends opposite arbitrary signs (or any sign if there is only one), so balance is again necessary. A cyclic sequence therefore gives a selection of reversal pairs whose selected positive and negative port counts agree at every quotient vertex. We do not require connectivity for the upper bound.

## 2. Convert every balanced support to a perfect matching

Each reversal pair contributes two vertex nodes to an auxiliary graph, one for each port incidence. Connect them with an omission edge of weight -1. At every quotient vertex, link each positive port node to each negative port node with a weight-0 internal edge. Parallel edges, if any, are retained.

A balanced support extends to a perfect matching: use the omission edge of each unselected pair, and at each quotient vertex match the selected positive nodes bijectively to the selected negative nodes. Conversely any perfect matching selects exactly those reversal pairs whose omission edges are not used; the internal edges make their port counts balance. The total number of reversal pairs is (2^22-2^11)/2=2,096,128, so a sequence's period equals 2,096,128 plus the weight of the corresponding perfect matching. The auxiliary graph has 4,192,256 nodes and 6,284,290 edges, all of which the checker regenerates.

## 3. Integer upper certificate

The certificate gives one integer potential y_v per auxiliary graph node and nonnegative odd-set penalties z_B at scale 4. For every edge uv of weight w, it verifies

    y_u + y_v + sum_{B containing u and v} z_B >= 4*w.

For any perfect matching, summing over its edges uses each node potential once and counts internal matching edges in an odd set B at most floor(|B|/2) times. Thus its weight is at most

    (sum_v y_v + sum_B floor(|B|/2)*z_B) / 4 = -40,344 / 4 = -10,086.

The period is at most 2,096,128 - 10,086 = 2,086,042, matching the directly verified word. No floating-point tolerance or solver transcript appears in this inference.

The compact certificate represents its 12,567 odd sets by a forest: a node is contained in its listed innermost set and all the ancestors of that set. An artificial root with penalty zero is used only for the checker. The checker validates parent indices, cardinalities, oddness, nonnegative penalties, all 6,284,290 edge inequalities and the integer objective. Lowest common ancestors give the sum of penalties shared by the edge endpoints. The verifier uses a bit-reversal implementation different from the one used to construct the matching instance.

## Replay

    python3 verify_word.py order22-word.bits 22
    gzip -dc order22-compact.dual.gz > order22-compact.dual
    g++ -O3 -std=c++17 verify_compact22.cpp -o verify_compact22
    ./verify_compact22 order22-compact.dual

Expected upper-check output: `Verified dual; halfedges 4192256, matching edges 6284290, odd sets 12567, integer objective -40344/4, period at most 2086042`. The certificate archive SHA-256 is `36b3ffd105461aceb8a263bd042c7ef043fd7aa5d83411330fa0340f51d43b83`.

For optional optimization replay, `match_full.cpp` uses LEMON's maximum-weight perfect matching implementation (the job used a tpet/lemon source archive with SHA-256 `f52e56fe480fd333e0df9e944e3c0e69056bdf2040b0c3f87f1d35fc1e94a3ca`, compiled as C++17). The omission list and compacted dual already supplied are sufficient; LEMON is not needed to verify the result. The order-22 computation does not need van den Berg's sequence or the order-21 optimum as an input.
