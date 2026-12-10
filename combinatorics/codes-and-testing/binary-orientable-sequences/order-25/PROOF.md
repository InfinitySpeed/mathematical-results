# The exact maximum period of a binary orientable sequence of order 25 is 16,729,014

A cyclic bit string is orientable at order 25 when its 25-bit windows are nonpalindromic and all distinct up to reversal. The best prior published construction located, [van den Berg, Table 1](https://doi.org/10.5281/zenodo.24717490), has period 16,723,980. Section 6.4 leaves exact values for orders 21 and above open. The PDF in the Zenodo record used for this comparison has MD5 `5d2f60d2e119851ebb6dc3f3b4dd2618`. This package raises the construction by 5,034 and proves that a further increase at order 25 is impossible. It is a computational proof with exact, standalone verification, not a Lean formalization or a statement of external acceptance.

## Lower bound: check the whole word

The file `order25-word.bits` is one period, with a final newline. Its length is 16,729,014. Its SHA-256 is `164d51f8d30e693a8af28a87062aaa9320fc8861e760be8c7ccd09f5057201e2`.

Run the packed word checker as shown in the replay instructions below. The checker reads each of the 16,729,014 cyclic windows, including windows crossing the final boundary, and rejects any repeat, its reversal, or a palindrome. The standalone checker, `verify_word_packed.cpp`, uses rolling binary windows and marks their reversal classes in a bitset. It does not import the optimization code. The optional generator `make_word25.cpp` uses the listed omitted reversal pairs to orient the selected quotient edges, joins components that share reversed vertices, and reads an Euler tour. All selected edges were in a single quotient component. The direct window check is sufficient even without trusting this construction procedure.

## 1. Necessary signed balance

Use the length-24 de Bruijn vertices and length-25 arcs. Exclude palindromic arcs and take one representative for each pair of arcs related by reversal. A valid sequence selects at most one arc per reversal pair. The quotient vertex representing a pair of nonpalindromic vertices uses the difference of the original outgoing-minus-incoming totals at the two labels. This linear form has zero sum on any cyclic sequence. Thus an arc from u to v uses a positive prefix port when u is the canonical representative of its reversal class and a negative prefix port otherwise. At the suffix the convention is reversed. Reversing the selected arc leaves these signed contributions unchanged. If both endpoints belong to the same class, count both ports.

At a palindromic length-24 vertex there are at most two nonpalindromic incident pair ends: incoming arcs reverse to outgoing arcs, and there are at most two outgoing arcs. A cyclic sequence uses an even number of ends there. Give the two ends opposite arbitrary signs (or any sign if there is only one), so balance is again necessary. A cyclic sequence therefore gives a selection of reversal pairs whose selected positive and negative port counts agree at every quotient vertex. We do not require connectivity for the upper bound.

## 2. Convert every balanced support to a perfect matching

Each reversal pair contributes two vertex nodes to an auxiliary graph, one for each port incidence. Connect them with an omission edge of weight -1. At every quotient vertex, link each positive port node to each negative port node with a weight-0 internal edge. Parallel edges, if any, are retained.

A balanced support extends to a perfect matching: use the omission edge of each unselected pair, and at each quotient vertex match the selected positive nodes bijectively to the selected negative nodes. Conversely any perfect matching selects exactly those reversal pairs whose omission edges are not used; the internal edges make their port counts balance. The total number of reversal pairs is (2^25-2^13)/2=16,773,120, so a sequence's period equals 16,773,120 plus the weight of the corresponding perfect matching. The auxiliary graph has 33,546,240 nodes and 50,307,075 edges, all of which the checker regenerates.

## 3. Integer upper certificate

The certificate gives one integer potential y_v per auxiliary graph node and nonnegative odd-set penalties z_B at scale 4. For every edge uv of weight w, it verifies

    y_u + y_v + sum_{B containing u and v} z_B >= 4*w.

For any perfect matching, summing over its edges uses each node potential once and counts internal matching edges in an odd set B at most floor(|B|/2) times. Thus its weight is at most

    (sum_v y_v + sum_B floor(|B|/2)*z_B) / 4 = -176,424 / 4 = -44,106.

The period is at most 16,773,120 - 44,106 = 16,729,014, matching the directly verified word. No floating-point tolerance or solver transcript appears in this inference.

The compact certificate represents its 610 odd sets by a forest: a node is contained in its listed innermost set and all the ancestors of that set. An artificial root with penalty zero is used only for the checker. The checker validates parent indices, cardinalities, oddness, nonnegative penalties, all 50,307,075 edge inequalities and the integer objective. Lowest common ancestors give the sum of penalties shared by the edge endpoints. The verifier uses a bit-reversal implementation different from the one used to construct the matching instance.

## Comparison with doubling

The exact order-25 value is twice the exact order-24 value plus 92. A separate direct integration of the order-24 cyclic word gives a valid period of 16,728,922. The order-25 exact proof does not depend on that lift.

## Replay

    g++ -O3 -std=c++17 verify_word_packed.cpp -o verify_word_packed
    ./verify_word_packed order25-word.bits 25
    gzip -dc order25-compact.dual.gz > order25-compact.dual
    g++ -O3 -std=c++17 verify_compact25.cpp -o verify_compact25
    ./verify_compact25 order25-compact.dual

Expected upper-check output: `Verified dual; halfedges 33546240, matching edges 50307075, odd sets 610, integer objective -176424/4, period at most 16729014`. The certificate archive SHA-256 is `4a9694f82463a31c38573fe1e12b5596f864f7e8d886840ec5e07c9992bc5c68`.

The matching optimizer used LEMON with a SmartGraph, sparse per-node queues, phased fractional initialization, and disk-backed blossom data. Only the bundled graph-independent witness checker and standalone integer certificate checker are needed for verification. The supplied omission list can regenerate the witness.
