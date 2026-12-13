# Near-minimum valid-extension widths of finite Gilbreath sequences
**Scope.** An all-length antidiagonal classification for the question in §16(5) of Leila Muney, [arXiv:2606.23721v2](https://arxiv.org/html/2606.23721v2#S16). See the [dated literature gate](STATE-OF-THE-ART.md). This is not a result about primes or the original Proth–Gilbreath conjecture.

## Theorem
Let S=(s₁,…,sₙ) be strictly increasing, start with (2,3), and have leftmost entry 1 in every row below the top of its iterated absolute-difference triangle. Let K(S) consist of **all integers** k for which appending k to S keeps that property. Let eⱼ be the rightmost entry in row j of S (row 0 is S), for 1≤j≤n−1. Form the word C by reading (eₙ₋₂,…,e₁) in that order, dividing each entry by 2, and deleting zeros.

For n≥3, |K(S)|≤9 if and only if C appears in the table. The set K(S) can in fact be read off exactly:

| C | Width | K(S) |
| :- | -: | :- |
| (1) | 5 | {sₙ+2j : −2≤j≤2} |
| (1,1) | 7 | {sₙ+2j : −3≤j≤3} |
| (1,2) or (1,1,1) | 9 | {sₙ+2j : −4≤j≤4} |

For n=2 the word is empty and |K(S)|=3, with K(S)={1,3,5}. Thus widths six and eight never occur. No claim is made that every word in the table occurs at every length.

## Proof
The parity pattern in row 1 is odd at its first entry and even everywhere else. This follows from the left-edge conditions. Here is a precise triangular proof: over F₂ absolute differencing equals the map (a,b)↦a+b. The parity of the bottom entry of the first j+1 terms equals Σᵢ binom(j,i)sᵢ₊₁ modulo 2, in which the last coefficient is 1. This is a triangular system and determines the parity of all s terms uniquely once s₁=2 and every left-edge difference has parity 1. The row (even,odd,odd,…) gives exactly those left-edge parities, hence it is the unique pattern. Taking differences shows row j≥1 has odd first entry and even remaining entries. In particular eₙ₋₁=1 and e₁,…,eₙ₋₂ are even. This argument also applies after appending any valid integer k, without assuming that k>sₙ.

Now keep zeros temporarily. For a valid append, let a=(eₙ₋₂/2,…,e₁/2) be the old bottom-up list, with length m=n−2, and b the new such list, with length m+1. The new right edge starts with the gap |k−sₙ| and proceeds by taking its absolute difference with each old eⱼ in order. Reading this recursion in reverse,
 
    |2b₁−1|=1,   |bᵢ₊₁−aᵢ|=bᵢ     (1≤i≤m).
 
Thus b₁ is zero or one; whenever bᵢ=0, bᵢ₊₁=aᵢ. Until the first positive new entry, the old entries are copied. At n=2 there are no old entries; inductively the first positive entry of every nonempty positive word is 1. For n≥3 this word is nonempty because e₁=sₙ−sₙ₋₁>0.

Every valid k has the parity of sₙ. To get the admissible half-distances x=|k−sₙ|/2, start from T={0,1}, which is the reverse solution to |2b₁−1|=1, then apply, in the order of the bottom-up list, Pₐ(T)={a+t:t∈T}∪{a−t:t∈T, t≤a}. This is the exact nonnegative inverse of x↦|x−a|. P₀ is the identity, so zeros are irrelevant. The two branches are respectively at or above and at or below a, and overlap only at a if 0∈T. Therefore
 
    |Pₐ(T)|=|T|+|T∩{1,…,a}|,
    |K(S)|=2|T|−1_{0∈T}.

In particular extension width cannot decrease under a further inverse step: the only way to decrease at fixed |T| would be to acquire zero, and this needs a positive a belonging to T if zero was absent, which strictly increases |T|. Equivalently a width at least ten cannot subsequently fall back under ten.

For C nonempty, its first entry is 1, giving T={0,1,2}. If there is a second entry b, then b=1 gives {0,1,2,3}, b=2 gives {0,1,2,3,4}, and b≥3 gives five positive points (width ten). From {0,1,2,3} a third positive 1 yields {0,1,2,3,4}, while any larger entry yields at least six points. From {0,1,2,3,4} any additional positive entry yields at least six points. This exhausts widths through nine; reflecting all half-distances about sₙ gives the table. For the empty word T={0,1} directly. ∎

## Verification
Four stages (see [hypothesis ledger](https://github.com/InfinitySpeed/mathematical-results/blob/bf9ed4581ae0d03f1f8f139bbf24034681a38cb5/Open-Problems/2026-12-12/2200-utc-gilbreath-extension-width/hypotheses.md)): derive and challenge the reverse cardinality formula with general centers; isolate the realizability invariant that the first positive is one; prove and exhaustively compare the small-width classification on all 587,224 increasing valid prefixes of lengths 2 through 10; independently regenerate all 2,003 prefixes through length 8 by literal triangles and check 124,779 candidate appended integers. The arbitrary-center controls cover 97,656 words with entries 0–4 and length at most seven. Run `node replay.mjs`. These finite controls do not substitute for the all-length proof.
