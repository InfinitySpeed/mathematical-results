# The exact maximum period of a binary orientable sequence of order 23 is 4,172,220

A cyclic bit string is orientable at order 23 when its 23-bit windows are nonpalindromic and all distinct up to reversal. The best prior published construction located, [van den Berg, Table 1](https://doi.org/10.5281/zenodo.24717490), has period 4,169,792. Section 6.4 leaves exact values for orders 21 and above open. The PDF in the Zenodo record used for this comparison has MD5 `5d2f60d2e119851ebb6dc3f3b4dd2618`. This package raises the construction by 2,428 and proves that a further increase at order 23 is impossible. It is a computational proof with exact, standalone verification, not a Lean formalization or a statement of external acceptance.

## Lower bound: check the whole word

The file `order23-word.bits` is one period, with a final newline. Its length is 4,172,220. Its SHA-256 is `8172d89a623ee1d1ef39a67bc82fb3f404f0072da495f43ce3717c6c993cd145`.

Run `python3 verify_word.py order23-word.bits 23`. The checker reads each of the 4,172,220 cyclic windows, including windows crossing the final boundary, and rejects any repeat, its reversal, or a palindrome. A second checker, `verify_word_packed.cpp`, independently verifies rolling binary windows and marks their reversal classes in a bitset. It does not import the optimization code. The optional generator `make_word23.cpp` uses the listed omitted reversal pairs to orient the selected quotient edges, joins components that share reversed vertices, and reads an Euler tour. All selected edges were in a single quotient component. The direct window check is sufficient even without trusting this construction procedure.

## 1. Necessary signed balance

Use the length-22 de Bruijn vertices and length-23 arcs. Exclude palindromic arcs and take one representative for each pair of arcs related by reversal. A valid sequence selects at most one arc per reversal pair. The quotient vertex representing a pair of nonpalindromic vertices uses the difference of the original outgoing-minus-incoming totals at the two labels. This linear form has zero sum on any cyclic sequence. Thus an arc from u to v uses a positive prefix port when u is the canonical representative of its reversal class and a negative prefix port otherwise. At the suffix the convention is reversed. Reversing the selected arc leaves these signed contributions unchanged. If both endpoints belong to the same class, count both ports.

At a palindromic length-22 vertex there are at most two nonpalindromic incident pair ends: incoming arcs reverse to outgoing arcs, and there are at most two outgoing arcs. A cyclic sequence uses an even number of ends there. Give the two ends opposite arbitrary signs (or any sign if there is only one), so balance is again necessary. A cyclic sequence therefore gives a selection of reversal pairs whose selected positive and negative port counts agree at every quotient vertex. We do not require connectivity for the upper bound.

## 2. Convert every balanced support to a perfect matching

Each reversal pair contributes two vertex nodes to an auxiliary graph, one for each port incidence. Connect them with an omission edge of weight -1. At every quotient vertex, link each positive port node to each negative port node with a weight-0 internal edge. Parallel edges, if any, are retained.

A balanced support extends to a perfect matching: use the omission edge of each unselected pair, and at each quotient vertex match the selected positive nodes bijectively to the selected negative nodes. Conversely any perfect matching selects exactly those reversal pairs whose omission edges are not used; the internal edges make their port counts balance. The total number of reversal pairs is (2^23-2^12)/2=4,192,256, so a sequence's period equals 4,192,256 plus the weight of the corresponding perfect matching. The auxiliary graph has 8,384,512 nodes and 12,570,627 edges, all of which the checker regenerates.

## 3. Integer upper certificate

The certificate gives one integer potential y_v per auxiliary graph node and nonnegative odd-set penalties z_B at scale 4. For every edge uv of weight w, it verifies

    y_u + y_v + sum_{B containing u and v} z_B >= 4*w.

For any perfect matching, summing over its edges uses each node potential once and counts internal matching edges in an odd set B at most floor(|B|/2) times. Thus its weight is at most

    (sum_v y_v + sum_B floor(|B|/2)*z_B) / 4 = -80,144 / 4 = -20,036.

The period is at most 4,192,256 - 20,036 = 4,172,220, matching the directly verified word. No floating-point tolerance or solver transcript appears in this inference.

The compact certificate represents its 9,694 odd sets by a forest: a node is contained in its listed innermost set and all the ancestors of that set. An artificial root with penalty zero is used only for the checker. The checker validates parent indices, cardinalities, oddness, nonnegative penalties, all 12,570,627 edge inequalities and the integer objective. Lowest common ancestors give the sum of penalties shared by the edge endpoints. The verifier uses a bit-reversal implementation different from the one used to construct the matching instance.

## Comparison with doubling

For the previously certified value M22 = 2,086,042, the exact order-23 value is 2 × M22 + 136. This is a distinction between the integer optima, not a contradiction of van den Berg’s doubling theorem for the fractional relaxation. The order-23 proof below does not depend on the order-22 computation.

## Replay

    python3 verify_word.py order23-word.bits 23
    gzip -dc order23-compact.dual.gz > order23-compact.dual
    g++ -O3 -std=c++17 verify_compact23.cpp -o verify_compact23
    ./verify_compact23 order23-compact.dual

Expected upper-check output: `Verified dual; halfedges 8384512, matching edges 12570627, odd sets 9694, integer objective -80144/4, period at most 4172220`. The certificate archive SHA-256 is `c82231184de4784a3989d7c72ed412cf32561a128c4e5a2bd68bf6c3e2e531b0`.

For optional optimization replay, `match_full.cpp` uses LEMON's maximum-weight perfect matching implementation (the job used a tpet/lemon source archive with SHA-256 `f52e56fe480fd333e0df9e944e3c0e69056bdf2040b0c3f87f1d35fc1e94a3ca`, compiled as C++17). The omission list and compacted dual already supplied are sufficient; LEMON is not needed to verify the result. The order-23 computation does not need van den Berg's sequence or the order-22 optimum as an input.
