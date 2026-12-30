# Odd-prime labelings of generalized Petersen graphs

We prove odd primality for the complete fixed-step family GP(n,4) by six elementary prefix permutations. Using a theorem of Chen and Li, we also settle GP(n,3) and prove that the proportion of admissible generalized Petersen parameters covered by odd-prime labelings tends to one. The latter argument extends to connected cubic I-graphs. The general conjecture remains open.

## Definitions and existing results

A graph of order N is *odd prime* if it admits a bijection from its vertices to 1,3,…,2N−1 under which adjacent labels are relatively prime. For I(n,j,k), take vertices u_i,v_i indexed modulo n, with edges u_i u_{i+j}, v_i v_{i+k}, and u_i v_i, where 1≤j,k<n/2. It has order 2n and is connected precisely when gcd(n,j,k)=1. Write GP(n,k)=I(n,1,k).

Prajapati and Shah conjectured odd primality of all generalized Petersen graphs (Conjecture 2.13). The cases k=1,2 were established previously. Chen and Li's Theorem 1.3 and Corollary 1.7(c) give the bipartite cases (even n, odd k) and the following more general deletion criterion, used in Sections 2–3:

For a graph of order N, suppose deleting t vertices leaves a bipartite graph H with bipartition (A,B), |A|≥|B|, and degree excess E(H)=Σ_{v∈A} max(d_H(v)−1,0)≤N. The graph is odd prime if:
- t≤4 and N≥219;
- 217≤N≤200,000,000 and t≤N/200;
- N>200,000,000 and t≤min(0.00119N,P−3), where P=1+π(2N−1)−π((2N−1)/3).

For the last range their Lemma 4.1(a) yields P−1>1.1N/log(2N). These imported results are cited from the preprint; we do not claim independent formal verification of it.

## 1. The fixed step 4

**Theorem.** GP(n,4) is odd prime for every n≥9.

**Proof.** For i≥4, set u_i=4i+1, v_i=4i+3. Assign the remaining eight odd labels to (u0,v0,u1,v1,u2,v2,u3,v3) using one of these six rows:

| Row | Prefix labels |
|---|---|
| A | 3, 5, 7, 9, 13, 1, 15, 11 |
| B | 13, 3, 15, 11, 7, 1, 5, 9 |
| C | 3, 11, 7, 9, 13, 5, 15, 1 |
| D | 1, 3, 15, 13, 7, 11, 5, 9 |
| E | 3, 1, 7, 9, 15, 11, 13, 5 |
| F | 11, 3, 15, 1, 7, 13, 5, 9 |

Each row is a permutation of the first eight odd numbers and satisfies the 12 fixed edges incident with this prefix (four spokes, four forward outer edges, four forward inner edges). All other non-wrapping external edges have label differences 2, 4, or 16. The only remaining checks are the wrap outer edge u_{n−1}u0, and the four wrap inner edges v_{n−4+j}v_j, j=0,1,2,3. Their high labels are respectively 4n−3, 4n−13, 4n−9, 4n−5, 4n−1. For n≥9 these endpoints are outside the prefix.

Forbidden residues for each row (a dash indicates no restriction):

| Row | mod 3 | mod 5 | mod 11 | mod 13 |
|---|---:|---:|---:|---:|
| A | 0 | 2 | 3 | — |
| B | 1 | — | 5 | 4 |
| C | 0 | 0 | 6 | — |
| D | 1 | — | 4 | 12 |
| E | 0 | 4 | 4 | — |
| F | 1 | — | 9 | 11 |

If n≠0 mod 3, one of A,C,E works: modulus 5 can exclude at most one row, and modulus 11 can exclude at most one. If n≠1 mod 3, one of B,D,F works by the analogous argument with moduli 11 and 13. Every n satisfies at least one of these two cases. This proves that GP(n,4) is odd prime for every n≥9. The proof does not use a previous labeling theorem.

## 2. The fixed step 3

**Theorem.** GP(n,3) is odd prime for every n≥7, assuming Chen–Li's theorem below.

For even n Chen–Li's Corollary 1.7(c) applies. For odd n assign u_i the color i mod 2 and v_i the opposite. All spokes and non-wrapping outer/inner edges are bichromatic; at most four monochromatic wrap edges. Delete one endpoint per such edge, leaving a bipartite subcubic H satisfying E(H)≤2n (proof below). Chen–Li Theorem 1.3(ii) grants odd primality for t≤4 when graph order N=2n≥219, i.e. all odd n≥111. For the remaining 52 odd values n=7,9,…,109, [gp3-certificates.txt](gp3-certificates.txt) gives complete labelings. The standard-library checker verifies their bijections and all 9,048 edges. Thus the finite part is a witness check, not an assumption of successful heuristic search.

## 3. A density-one theorem for I-graphs

**Theorem.** For each n≥1,000,000 let L(n) be 103 if n≤100,000,000, otherwise ceil(max(425,0.46 log(4n))). Every connected I(n,j,k) is odd prime unless there is a nonzero short relation ka≡jb (mod n), with |a|,|b|≤L(n) and a,b of opposite parity. More sharply, the proof gives a test from a shortest vector of the lattice below; existence of a short relation is necessary for possibly unresolved cases, NOT sufficient for a failed labeling. In particular any graph of this family with odd girth >2L(n)+2 is odd prime (bipartite graphs also are). For GP, at most floor((3L²+L)/4) parameter values k in 1≤k<n/2 can be unresolved. Thus in the finite order range 10^6≤n≤10^8 at most 7,982 parameters remain, and for 10^8<n with 0.46 log(4n)≤425 at most 135,575. At n=100,000,001, at least 99.72885% of the 50,000,000 admissible k are covered. As n→∞, at most O(log² n) values are left unresolved; at most O(n log² n log log n) connected I-graph parameter pairs are left unresolved. These are counts of parameter pairs, not of isomorphism classes. Neither bound proves that the remaining cases fail.

**Proof.** Let Λ={(jm,km)+nℤ² : m∈ℤ}. Its index in ℤ² (covolume) is n since gcd(n,j,k)=1 makes the map m mod n ↦(jm,km) mod n injective. For a shortest nonzero v=(a,b)∈Λ let λ=||v||₂ and μ=max(|a|,|b|). There are more than n integer points in {0,…,ceil(√n)}², but only n cosets modulo Λ. Two distinct points lie in the same coset, so λ≤√2 ceil(√n). The shortest vector is primitive in Λ (otherwise dividing by an integer yields a shorter lattice vector), so extend to basis v,w with det(v,w)=±n. Center z=(n/2,n/2). Its coefficient along w is det(v,z)/det(v,w)=±(a−b)/2. Round this coefficient to integer J. The residual z−Jw has determinant with v either zero or ±n/2. Choose p supported on a single coordinate, realizing det(v,p)=det(v,z−Jw), using the larger of |a| or |b| as coefficient. Then ||p||₁≤n/(2μ) (zero if same-parity), and write z−Jw−p=c v. Rounding c to integer I, z−(Iv+Jw)=p+δv with |δ|≤1/2. Hence for lattice point (x,y)=(Iv+Jw) reduced coordinatewise modulo n, t=|n−2x|+|n−2y|≤n/μ+|a|+|b|≤n/μ+2μ, and t≤|a|+|b| if a,b same parity. Reduction modulo n cannot increase distance to n/2.

Choose m with jm≡x, km≡y mod n. Color outer vertex i by whether mi mod n lies in the first half [0,ceil(n/2)) and inner vertex the opposite. All spokes are proper. Exact count of monochromatic outer edges is |n−2x| and inner edges |n−2y|: write g=gcd(m,n), q=n/g, and note the residues mi mod n visit the g-multiples exactly g times each; on Z_q, the first ceil(q/2) consecutive residues versus its complement have q−2min(s,q−s) monochromatic edges under shift s=x/g (likewise y/g). Multiplication by g proves the formula. Thus deleting one endpoint for each of t monochromatic edges leaves bipartite subcubic H. Take its larger color class A, smaller B. With m_H edges and A_+ the nonisolated A vertices, E(H)=m_H−|A_+|≤(2/3)m_H≤2|B|≤N where graph order N=2n, using maximum degree 3. This is exactly the Chen–Li Theorem 1.3 hypothesis, not their distinct feedback-vertex threshold.

### Explicit thresholds

For 10^6≤n≤10^8, N∈[217,2e8] and their (iii) permits t≤N/200=n/100. If same-parity, t≤2μ≤2√2 ceil√n<.01n. Otherwise if μ≥103, convexity of n/μ+2μ on interval [103, √2 ceil√n] puts maximum at endpoints: lower 1/103 +206/n ≤.00991474<.01; upper ≤4√n+5<.01n (if interval empty no candidate). For n>10^8 use Chen–Li Theorem 1.3(iv) and Lemma 4.1(a), with graph order N and L_source=log(2N)=log(4n), P=1+π(2N−1)−π((2N−1)/3), P−1>1.1N/L_source. Sufficient t≤D(n)=min(.00238n,2.2n/log(4n)−2). Set M=max(425,.46log(4n)). Same-parity t≤2μ always below D. For μ≥M apply convexity at M and √2 ceil√n (when interval nonempty). At M, n/M+2M ≤(.002353+.0000085)n <.00238n, using 1/M≤1/425 and 2M/n≤8.5e−6 for n>1e8. Also n/M≤n/(.46log(4n)) <2.173914 n/log(4n), and 2M+2≤.026086 n/log(4n), by monotonicity of log(n)/n and log²(n)/n and checking n=1e8. At upper endpoint ≤4√n+5, comfortably below both bounds by monotonicity and n=1e8 check. Thus if the graph is not certified, shortest v must have opposite parity and μ<M≤L(n), and relation ka≡jb (mod n) follows from lattice membership.

### Odd girth and counting exceptional parameters

For odd girth: the relation gives a closed walk using b outer j-steps, two spokes, and −a inner k-steps of odd length |a|+|b|+2, hence an odd cycle no longer. An odd closed walk always contains an odd cycle, including when one coordinate vanishes. For GP a=0 impossible when |b|<n, so sign v to a>0. Fix a≤L and d=gcd(a,n). If d even then a even forces opposite-parity b odd, incompatible with d|b. If d odd, at most L/d+1 choices b∈[-L,L] divisible by d with specified parity; each congruence ak≡b has d solutions k mod n, for total ≤L+d≤L+a. Sum a gives (3L²+L)/2. The exceptional set is symmetric under k↦n−k (b↦−b) so restricting 1≤k<n/2 halves this even if endpoints 0,n/2 are present. This yields floor((3L²+L)/4). 

For all I parameter pairs, fix (a,b) nonzero. Number of (j,k) mod n satisfying relation is n gcd(a,b,n). Summing over |a|,|b|≤L, use gcd=∑_{d|a,b,n} φ(d), with d≤L and φ(d)≤d. Bound ≤n∑_{d≤L}d[(2 floor(L/d)+1)^2−1] ≤4nL²(2+log L). There are Ω(n²) connected pairs in the prescribed half-square (exclude primes dividing n via union bound ∑_{p}p⁻²<1). This proves density one. 

For the standard prime-number-theorem asymptotic, P−3∼(8/3)n/log(4n); the 0.00238n cap is eventually inactive. Any M=(3/8+ε)log(4n) works for sufficiently large n by same convex endpoint argument. Let ε↓0 to obtain limsup of the number of possible GP exceptional parameters divided by log² n ≤27/256. This asymptotic is distinct from explicit finite bound.

## Reproduction

Run `python3 verify_gp4.py` and `python3 verify_gp3.py` for the fixed-step checks. Run `python3 verify_lattice.py` for the integer lattice construction, literal coloring and deletion checks on 37,261 connected I-graphs (6,941,184 edges), followed by 40,346 seeded large-parameter checks. The universal bounds in Section 3 are proved analytically; the replay of the geometric construction is supplementary and does not compute large odd-prime labelings or reproduce Chen and Li's full proof.

## References

1. U. M. Prajapati and K. P. Shah, [On odd prime labeling](https://ijrar.com/upload_issue/ijrar_issue_20542373.pdf), Int. J. Res. Anal. Rev. 5(4), 284–294 (2018), Conjecture 2.13 and Theorem 2.12.
2. H. Carter and N. B. Fox, [Odd Prime Graph Labelings](https://arxiv.org/abs/2208.08488), arXiv:2208.08488.
3. Q. Chen and Y. Li, [An odd prime labeling for any tree and a sharp feedback vertex threshold](https://arxiv.org/html/2612.45069v1), arXiv:2612.45069v1, Theorem 1.3, Corollary 1.7(c), Lemma 4.1(a).
4. Q. Chen et al., [Odd prime labelings of Cartesian products and a proof of the Carter–Fox conjecture](https://arxiv.org/html/2612.33488v1), arXiv:2612.33488v1.
5. L. J. Ewell, [Bipartite Density of Generalized Petersen Graphs](https://egrove.olemiss.edu/etd/1324/), master's thesis, University of Mississippi (2011). Max-cut and bipartite-density results for several generalized Petersen families predate ours. We do not claim to determine the maximum cut, only supply a sufficient geometric deletion bound and derive its labeling consequences.
6. J. A. Gallian, [A Dynamic Survey of Graph Labeling](https://www.combinatorics.org/files/Surveys/ds6/ds6v24-2021.pdf), Electron. J. Combin., Dynamic Survey 6.

The known results on ordinary prime labeling, prime distance labeling, and edge colorings of extended Petersen graphs concern distinct problems. No definitive priority or peer-review claim is made. AI assistance was used in research and verification.
