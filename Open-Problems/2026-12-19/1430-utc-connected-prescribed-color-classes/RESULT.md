# Pair fusion for prescribed color classes
## What is proved

This proves the part of [Kim–Xiang, Question 7.1](https://arxiv.org/html/2612.29071v1#S7) with every requested class of size at most three. In particular it answers the whole question when the quotient floor(n/d) is at most two, with no bound on d or n. Lists containing a class of size four or more are not settled. The general mechanism works on odd independent sets of arbitrary, even unequal, cardinalities. The argument starts from a balanced coloring; it does not re-prove the balanced case.

### 1. Fusion theorem
In a graph of maximum degree at most d, suppose disjoint independent sets comprise p pairs and r >= 2 odd blocks O_i of sizes a_i, with A = sum a_i. Other vertices are arbitrary and need not be covered. If
```
p + (1 - 1/r) A > d,
```
some two odd blocks can be replaced by pairs, possibly reassigning one old pair. All other classes stay fixed. Thus only three existing classes ever change in one operation.

**Proof.** Write e(P,O_i) for the number of graph edges from pair P to O_i. A nonedge between O_i and O_j pairs one vertex of each; pair the remaining vertices inside their old class. Otherwise, a pair P={u,v} serves as a relay if for some choice of ordering, u has a nonneighbor in O_i and v has a nonneighbor in O_j. Match those two nonedges, and pair the remaining vertices inside O_i and O_j. Suppose no two blocks can be joined directly or through one relay. The odd blocks are now pairwise completely joined in the original graph. Given P and i, let L_i be the subset of its two endpoints having at least one nonneighbor in O_i. If L_i or L_j is empty then the corresponding pair contributes all 2a_i or 2a_j possible edges. Otherwise distinct representatives would give a relay, so L_i=L_j is the same one-element set, and the other endpoint is completely joined to both blocks. In either case
```
e(P,O_i)/a_i + e(P,O_j)/a_j >= 2.
```
Summing over unordered pairs i,j gives sum_i e(P,O_i)/a_i >= r. But each vertex of O_i has already used A-a_i neighbors in the other odd blocks, hence sum_P e(P,O_i)/a_i <= d-A+a_i. Summing yields rp <= rd-(r-1)A, a contradiction. This is a local counting proof, with no matching algorithm assumed. Equality cannot universally be admitted: with p=0, take a complete r-partite graph with equally sized odd parts of size a, d=(r-1)a; no two parts can be paired.

After a fusion of blocks of sizes a,b, the number of pairs increases by (a+b)/2, r decreases by two and A decreases by a+b. Hence K=p+A/2 is invariant. The criterion is K+(1/2-1/r)A>d, so K>d guarantees any requested number of fusions through floor(r_initial/2), regardless of the choices made. One operation can be implemented by direct scans for a nonedge and then a relay, polynomial in the number of vertices given the initial coloring. Equality K=d also suffices until only two odd blocks remain, but no universal last-step claim at equality is made.

### 2. A complete interpolation theorem for palettes of sizes 1, 2 and 3
Suppose n=2k+r, 0 <= r < k, and there is a proper coloring of G into k-r independent pairs and r independent triples, with maximum degree d <= k. Then every list with t <= r triples, p pairs and n-3t-2p singletons is realizable. When r=0 this only splits existing pairs. For r>0, the fusion invariant is K = k+r/2>d. Perform
```
j = max(0, p-k+t)
```
fusions. Since p <= floor((n-3t)/2), j <= floor((r-t)/2), so at least t triples remain. Keep t, split every other triple into one pair and one singleton, and split surplus pairs into singletons. Just before the last splitting there are k-t+j pairs, enough by design. This works even if no regrouping of the requested sizes into the original balanced capacities exists. It does not assert that a specified preselected set of t triples can be preserved.

### 3. Application to the published question
Use the equitable d-coloring available for every eligible G, from [Choi–Sieniawski's proof of Chen–Lih–Wu](https://arxiv.org/abs/2612.18726) when d>=3; paths and even cycles give the degree-two case directly, and there is no non-exceptional connected graph with d=1. The published question excludes the complete graph, odd cycle and odd K_{d,d} as appropriate. For n<2d, every admissible list is a splitting of the equitable sizes 1 and 2. For 2d<=n<3d, apply section 2 with k=d.

In fact for n>=3d all lists with maximum size three are realizable, without any further bound on the number of triples. Write n=3q+u with u in {0,1,2}. If t <= n-2(q+1), use an equitable (q+1)-coloring (Hajnal–Szemerédi) and section 2. Otherwise: for u=0, t=q or q-1, and splitting classes of an equitable q-coloring works. For u=1, t=q, and split the unique quadruple into a triple and singleton in an equitable q-coloring. For u=2 there are no remaining cases. For the q-colorings use the same max-degree result at q=d and Hajnal–Szemerédi when q>d. This proves precisely the maximum-size-three part, not the unrestricted assertion. Example outside the admissible range: K4,4 has no list (3,3,2) because it cannot be divided into two 4-vertex sides, so the restriction on the number of triples cannot simply be dropped for all smaller orders.

## Verification and novelty limits
The local proof is exact; finite experiments are cross-checks, not the proof. The main verifier compares direct one-relay search with a separately implemented literal perfect matching oracle on every one of the 2,097,152 labeled graphs with known disjoint classes of sizes 3,3,2. In all 225 negative cases an independent subset and connected-component calculation found the tight Tutte certificate. Further tests include nonuniform odd blocks, menu arithmetic, and actual fusion sequences. The baseline uses the authors' exact Q7.1 and excludes the already established equitable-list case. No independent proof of this bounded-size conclusion surfaced in the checked sources; this is not a priority guarantee. No external submission.
