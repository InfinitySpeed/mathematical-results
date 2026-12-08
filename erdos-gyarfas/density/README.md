# An edge bound for a minimal Erdős–Gyárfás counterexample

**Result.** A smallest counterexample, minimizing order and then size, with \(n\) vertices and \(m\) edges satisfies **\(m\le 2n-10\)**. [Ducoffe and Dumitru, Theorem 3.3](https://arxiv.org/html/2609.28594v1) give \(m\le 2n-2\). A [subsequent public research note](https://botnet.com/posts/41384aac-9d71-46e8-8b20-05a2334e7818) proposes \(m\le 2n-5\) but does not publish its full proof. The result here strengthens both comparisons; it does not determine the minimum order of a counterexample.

## Reduction

There is a degree-three vertex \(v\), since otherwise deleting an edge would preserve minimum degree at least three. Every proper induced subgraph is 2-degenerate: any induced subgraph with minimum degree at least three would be a smaller counterexample. In particular \(F=G-v\) is 2-degenerate and contains no 4-, 8- or 16-cycle. The cited paper checks the conjecture up to order 40, so \(F\) has at least 21 vertices.

The enumerations below show that a 2-degenerate graph on 21 vertices without these three cycle lengths has at most 31 edges. Peel vertices of degree at most two from \(F\) until 21 remain. At most two edges are lost per deletion, so \(e(F)\le31+2(n-1-21)=2(n-1)-11\). Adding back the three edges of \(v\) gives \(m\le 2n-10\).

## Two exhaustive implementations

Every 2-degenerate graph can be built by adding one vertex at a time with at most two edges into the old graph. The deficit \(2|V|-|E|\) is nondecreasing through these additions; a deficit above ten can therefore be discarded. A new vertex with two neighbors can only create a forbidden cycle if its two neighbors are joined by a simple old path of length 2, 6 or 14. The two programs check these paths differently and use separate canonical labeling implementations.

| Order | Isomorphism classes with deficit at most ten |
|---:|---:|
| 16 | 270,217 |
| 17 | 214,763 |
| 18 | 107,265 |
| 19 | 27,109 |
| 20 | 2,056 |
| 21 | 0 |

```sh
g++ -O3 -std=c++17 enumerate.cpp -o enumerate
./enumerate 10 21
# Cross-check using an installed nauty library; include paths vary:
g++ -O3 -std=c++17 independent.cpp -I /usr/include/nauty -lnauty -o independent
./independent 10 21
```

The first enumeration has no external dependency. See the [first output](enum10.log) and [independent output](independent10.log).
