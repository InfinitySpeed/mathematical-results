# The exact maximum period of order 26 is 33,501,736

A binary cyclic word is orientable at order 26 when its 26-bit windows are nonpalindromic and all distinct up to reversal. The best prior published construction located, [van den Berg, Table 1](https://doi.org/10.5281/zenodo.24717490), has period 33,496,470; §6.4 leaves exact values for orders 21 and above open. The certified construction adds 5,266 bits. These files are a computer-assisted proof by independent standalone integer checks, not a Lean formalization or a claim of external acceptance.

## Lower bound

Verify all cyclic windows of `order26-word.bits` with the supplied packed checker. This is a separate, complete certificate of existence; the remaining steps only prove optimality. The optional Euler routine reconstructs the word from `order26-omissions.txt`, which is not needed to check the word.

## 1. Signed quotient and defect paths

Use vertices consisting of reversal pairs of 25-bit contexts and arcs consisting of the 33,550,336 reversal pairs of nonpalindromic 26-bit windows. At a nonpalindromic canonical context, use a positive port at a prefix in canonical orientation or a suffix in reverse orientation, and a negative port at a prefix in reverse orientation or suffix in canonical orientation. Reversing the representative of an arc does not change its signed incidences. At a palindromic context, the at most two incident nonpalindromic arc incidences receive opposite signs if both exist, in arc-code order. Any cyclic word uses an even number of incidences at such a context. Hence its retained arcs have zero signed imbalance at every context.

At each vertex pair opposite-signed omitted incidences. The remaining incidences are exactly the fixed signed defects of the full quotient. This decomposes omissions into trails pairing all 8,192 fixed defect tokens and possibly cycles. Discarding cycles can reduce the omission count but does not change signed imbalance. We do not need connectivity for this upper bound. Each trail is a walk in the two-state directed cover of the signed quotient: an arc with signed incidences (u,s),(v,t) goes from (u,−s) to (v,t), or reversely from (v,−t) to (u,s). Adjacent incidences on a trail alternate signs. In the verifier the states are raw 25-bit contexts except for split states at palindromic vertices, where sign is explicit.

## 2. A certified superset of every sufficiently short omission solution

The supplied K25 dual gives nonnegative node prices y, nonnegative odd-set penalties z, and nonnegative surcharges lambda on physical reversal classes. At scale 128 (extra dual scale S=4), a trail of length k has raw savings 128(26−k). Define its slack:
 
    s(i,j,trail) = y[i] + y[j] + sum(z[B] : i,j in B)
                   − S * (128(26−k) − sum(lambda[e] : e in trail)).

For k≤25, nonnegativity follows from the dual inequalities (checked exhaustively). For k≥26 it follows directly from nonnegative prices. In a true omission set, each physical reversal class occurs at most once among the trails. The sum of adjusted trail slacks is therefore at most the scaled dual objective plus S times the sum of all surcharges minus the scaled total raw savings. This remains true if some nonnegative odd-set capacity is unused. There are exactly 4,096 trails because they pair the fixed defects. If there are at most 48,601 omitted pairs, their total trail length is at most 48,601, giving the integer slack budget checked by `verify_support`. Thus each trail has slack at most that budget. Since y,z,lambda≥0, this also limits trail length; beyond that length the raw savings term alone makes slack too large.

A trail of length at most 25 is fixed by its endpoints and valid suffix/prefix overlap. For longer trails, enumerate the extra leading bits before the 25 endpoint bits. Each trial follows the directed cover exactly, checks palindrome ports and excludes repeated physical reversal pairs. The standalone support checker iterates terminal pairs first, then lengths and intermediate bits; it confirms that the provided support contains every arc of every eligible trail. The supplied support contains 3,289,983 reversal classes. Therefore any hypothetical sequence with at most 48,601 omitted pairs induces a set of omitted trails confined to those classes, after dropping cycles.

## 3. Exact restricted perfect-matching certificate

Mark all arcs outside the support as retained. At each context, their fixed signed imbalance can be represented by that many compulsory dummy ports of the corresponding sign. Inside the support every physical arc contributes two half-end nodes linked by an omission edge of weight −1. At each context, connect all opposite-sign variable or dummy nodes by internal edges of weight 0. Dummy nodes have no omission edge. A balanced retained set extends to a perfect matching: use omission edges for omitted pairs and bijectively pair the retained/dummy ports of opposite signs. Conversely every perfect matching has an omitted arc for each weight −1 edge and zero signed retained imbalance.

The compact dual is a laminar collection of nonnegative odd-set weights with one potential per node. The exact integer checker regenerates all matching edges, verifies their dual inequalities, validates odd-set memberships and sizes, and sums the node potentials and floor(|B|/2) times each odd-set weight. Each perfect matching's weight is bounded above by that objective divided by its scale. Consequently it must omit at least 48,600 reversal pairs, even without any connectivity requirement. Because 48,600 is no more than the starting threshold 48,601, this rules out every sequence longer than 33,501,736. The independently checked word achieves that upper bound.

## Replay

Compile with assertions enabled; do not set NDEBUG. One witness check and three upper checks suffice (no optimizer needed):

    g++ -O3 -std=c++17 verify_word_packed.cpp -o verify_word_packed
    g++ -O3 -std=c++17 verify_fastprice.cpp -o verify_fastprice
    g++ -O3 -std=c++17 verify_support.cpp -o verify_support
    g++ -O3 -std=c++17 verify_restricted.cpp -o verify_restricted
    ./verify_word_packed order26-word.bits 26
    ./verify_fastprice 26 order26-pricing.dual 128
    gzip -dc order26.support.gz > order26.support
    ./verify_support 26 order26-pricing.dual order26.support
    gzip -dc order26-restricted.dual.gz > order26-restricted.dual
    ./verify_restricted order26.support order26-restricted.dual
