# Exact missing colours and counts for rainbow trees with two leaf hubs

**Result.** With a fixed injectively labelled core and only two allowed parents of the remaining leaves, feasibility and the number of completions reduce to a linear scan of translation cycles and a single binomial coefficient. This gives exact prescribed-missing-colour counts over every finite abelian group for double stars whose hub-to-hub path has one, two or three edges. In the cyclic case, the all-orders assertion with missing colour zero is false: there is an obstruction at every even order n ≥ 4. This is NOT a counterexample to ordinary rainbow spanning embeddings or to Graham–Sloane. The sufficiently-large bounded-degree result remains intact. No first-priority claim is made.

See [the separately committed literature gate](README.md) for formulations and primary references. Jamison–Kinnersley §§2,5 already gives the basic sum obstruction, coset method and ordinary existence theorems; our target is the prescribed colour and exact number. In particular we use their middle-edge pivot (§5.6), not a new pivot.

## 1. Pinned core: theorem and proof

Let G be a finite abelian group, A and B the two distinct labels of the permitted attachment vertices, and t=B−A. Labels of the already-fixed vertices must be distinct, their edge sums distinct and in the required palette. Let D be the unused vertex labels and let R be the remaining target edge colours, shifted by −A. Assume |D|=|R|. Each candidate label x in D must be assigned to either the first or the second parent. Encode the second choice by s(x)=1, and set s=0 off D. It is necessary and sufficient that
`s(y) - s(y-t) = 1_D(y) - 1_R(y)`
for all y in G and that the sum of s equals the requested number ℓ of leaves at the second parent. Indeed the number of leaves mapping to y is exactly 1_D(y)−s(y)+s(y−t).

On each orbit of +t, test its two entering bits 0 and 1, propagate the recurrence once, reject if a bit is outside [0,1_D] or does not return to the entering bit. If two solutions coexist, they differ by a nonzero constant on the orbit, forcing them to be all-zero and all-one and forcing D and R to both contain the whole orbit. Otherwise the bit pattern is forced, or impossible. Every orbit has size d=ord(t). If any orbit is impossible the count is zero. Otherwise let f be the number of full flexible orbits, and L the number of shifted labels on all forced orbits. The exact count of leaf-label partitions is binom(f,(ℓ−L)/d), interpreted as zero for a noninteger or out-of-range lower argument. Multiply by k!ℓ! for individually named leaves. This scan takes O(|G|) group operations with direct membership tables; it also constructs every solution via independent orbit selections.

Example: in Z/4Z, t=1, D={0,1}, R={0,3}, ℓ=2, all orbit balances hold and sum(R)−sum(D)=ℓt, but the only shifted images would be {1,2}. Thus the global weighted sum and even coset balances are not sufficient. This makes no claim that this abstract palette comes from a particular pinned tree.

## 2. Short-spine formulas

Write S_j(k,ℓ) for a path of j edges between the two hubs, with k additional leaves at the first and ℓ at the second, and no leaves at internal path vertices. Assume |G|=k+ℓ+j+1. Normalize the hub labels to 0 and t≠0; to recover arbitrary first-hub label A, add A to all labels and 2A to the omitted colour. Let H=<t>, d=|H|, N=|G/H|. Binomial coefficients are zero for impossible arguments, including negative top arguments. Counts below omit the common factor k!ℓ!.

### One-edge spine
Write ℓ=qd+r, 0≤r<d. If r=d−1 there is no solution. Otherwise the only normalized omission is −rt, with count binom(N−1,q).

The core uses vertex labels 0,t and colour t. Off H all cosets fully shift or fully stay: if the omitted colour were off H, domain and target cardinalities within H would not match. On H order positions 0,…,d−1 along t. The cut at the missing domain position 1 forces every shift to be in the terminal segment ending at d−1. For a terminal segment of length r, the vacancy is at d−r modulo d. Every r from 0 to d−2 is realized exactly once.

### Two-edge spine
Write ℓ=qd+r as before. If r>d−3 there is no solution. Otherwise the only normalized omission is t, and the internal vertex must have label (d−1−r)t. The count is binom(N−1,q).

Let b be its label. The edge between the hubs is incident to every edge of the tree and does not belong to it, so its colour t must be missing (Jamison–Kinnersley §5.4). If b lay off H, H would contain two domain holes 0,t but only one target hole t, impossible. Write b=it with 2≤i≤d−1. On H the domain holes have positions 0,1,i, while target holes are 1,i,i+1 modulo d. The forced shifted positions are i+1,…,d−1, empty for i=d−1. The other cosets fully shift or fully stay. This proves both directions and the count.

### Three-edge spine
Write ℓ+1=qd+r, 0≤r<d. If r=d−1 there is no solution. Otherwise, set c0=−rt and let E be the number of cosets C in G/H with C≠−C. Define
- X=d E binom(N−3,q−1),
- Y=max(0,min(r,d−r−2)) binom(N−1,q).

The count with omitted t is X; the count with omitted c0 is X+Y; all other omissions are impossible. The two candidate colours are distinct since r≠d−1.

Use the published pivot: replace the interior edge by the hub edge, converting the tree to a double star with k+1 and ℓ+1 leaves. Its two distinguished leaves have labels b (at hub 0) and y (at hub t). Conversely, any such double-star labelling yields a valid original labelling exactly if b+y equals t or c0. If b+y=t the missing colour is still c0; if b+y=c0 the missing colour is then t. Off H, the two marked leaf labels must lie in opposite cosets since their sum is in H. One coset must be shifted, the other unshifted, so they must differ. For each of E choices for the coset containing y, choose y in d ways, then b is forced and there are binom(N−3,q−1) choices for other shifted cosets. This contributes X for either required sum. If both marked labels lie in H, the double star assigns b=it with 2≤i≤d−r−1 and y=jt with d−r≤j≤d−1. Their ordinary index sum is strictly between d−r and 2d−r, so it cannot give c0. To give t it must equal d+1, allowing exactly max(0,min(r,d−r−2)) choices. This counts Y. The distinction between marked labels and freely permutable original leaves prevents double counting.

## 3. Consequences and comparison with published results

For S1 over the cyclic group of even order n=2m, if ℓ is even the attainable colours are exactly the even ones; if ℓ is odd they are all residues except in the balanced case ℓ=m−1, where exactly the odd ones occur. Indeed an odd t has even order and −rt has parity ℓ. For an even t, d divides m; choosing t=2 gives the maximum d=m (for n≥4), so even colours are additionally possible exactly when ℓ is not −1 mod m. The unit t=1 gives the class of parity ℓ at every order. The order n=2 can be checked directly and has only even omission.

For S2 over cyclic order n=2m, odd colours are always attainable (use t=1). Even colours are attainable exactly when ℓ mod m ≤ m−3: for an even t, d divides m, and if residue −1 or −2 occurs mod m it persists modulo each admissible d. Conversely t=2 works whenever the inequality holds. For odd cyclic order every colour is attainable for S1 and S2 by translation from the t=1 witness.

In particular for even n=2m≥6 take S2(m−1,m−2); ordinary rainbow embeddings exist, but every omitted colour is odd. At n=4 the balanced S1(1,1) already has this obstruction. This disproves the literal all-orders, all-degrees zero-omission strengthening as formulated in [Müyesser–Pokrovskiy v2, introduction immediately after Conjecture 1.3](https://arxiv.org/html/2509.05280v2), not Theorem 2.4 (bounded degree and sufficiently large order). The original 1987 statement is not independently attributed here. The specific high-degree class can also be explained without the counting theorem: the pivot forces equal coset deficits for each hub shift and rules out the even shifts when one hub has nearly half the leaves.

There is also a scope issue in the [public author copy of Jamison–Kinnersley, Theorem 5.6](https://math.uri.edu/~billk/pubs/abelian_rainbow.pdf#page=12) as literally printed: exponent 2 and k,ℓ odd satisfy its displayed conditions but S3 is impossible, e.g. (k,ℓ)=(1,3) over (Z/2Z)^3. All four spine degrees are then even; the sum of their labels must be zero since all other degrees are odd and all nonzero colours are used. The disjoint end edges of the spine therefore have equal sums. This obstruction is **already covered in the literature** by [Müyesser–Pokrovskiy v2, Theorem 1.5 obstruction (3)](https://arxiv.org/html/2509.05280v2). Our count gives no S3 over any Boolean group: E=0 and d=2 imply X=Y=0. We do not conclude that the older paper has no published correction. Ordinary existence, in particular, is not presented as a new result.

## 4. Replay
`node verification/replay.js` compares the orbit recurrence to literal assignments for 26,686 arbitrary palette instances, compares formulas to literal assignments for 106,754 short-spine cases at fixed core/colour/quota, and independently tests 7,100 length-three cells with free internal labels through group order 12. It also checks 257 full spectra for the first two lengths (including noncyclic control groups; explicit parity asserted in the cyclic cases). The finite checks are controls, not proofs of infinite statements.
