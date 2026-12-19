# Exact balance for posets with tree incomparability graphs

Let F_0=0, F_1=1 be the Fibonacci numbers. Among all n-element posets whose incomparability graph is a tree, the smallest balance constant is

```
F_(n-1) / F_(n+1),  n >= 2.
```

Equality holds for exactly one isomorphism class: the unbroken ladder L_n, on 0,...,n−1 with comparabilities precisely i<j when j−i≥2. The ladder itself is classical; the conclusion here is its extremal property among **all** tree incomparability graphs of the same size, not merely its evaluation.

Furthermore, put c=(3−sqrt(5))/2. In all nonchain posets with **forest** incomparability graph, the entire spectrum at or below c is

```
{ F_(2j) / F_(2j+2) : j = 1, 2, 3, ... }
 = {1/3, 3/8, 8/21, 21/55, ...}.
```

Such a poset is exactly an ordinal sum of singletons and odd-order unbroken ladders, with at least one ladder. The largest ladder gives its balance. In particular any non-pagoda with balance below 3/8 necessarily has a cycle in its incomparability graph. This does **not** improve the unrestricted infimum or the order-23 construction in the baseline.

## Rank two, forests, and the strip

If P has three mutually incomparable elements, the union of their strict lower sets, extended by any one of the three, gives three distinct equal-size ideals. Thus having at most two ideals at each cardinality forces width at most two. Fix chains X and Y in any width-two P. The feasible numbers of X-elements in a rank-k ideal form one integer interval [lo_k,hi_k]: this follows immediately from the two sets of inequalities on the chain prefixes (the number of Y-elements required by a growing X-prefix increases, while k−i decreases, and conversely). Both endpoints step by 0 or 1. Indeed every nonfull ideal can grow one step and every nonempty ideal can lose a maximal element.

A singleton ideal layer is exactly an ordinal cut: if the strict order between every inside and outside element did not agree with the cut, some linear extension could place an outside element before an inside one. For a width-two poset, the pair x_i,y_j is resolved at rank i+j−1 by checking whether the X-count is at least i. Therefore the number of incomparable pairs equals the sum over ranks of hi_k−lo_k. If each internal layer has two positions, exactly n−1 pairs are incomparable. The incomparability graph is connected, since different connected components are ordinally ordered. To see the latter, an outside element must be on the same side of both ends of each incomparable edge (else transitivity would make the endpoints comparable); propagate along paths, then apply twice to two components. Thus n−1 edges give a tree; singleton cuts yield a forest in the general thin case. In the converse direction a forest forbids an antichain of size three. Three positions on a layer of a width-two poset yield two X-elements in the larger X-prefix but not the smaller, and two Y-elements in the reverse difference; all four cross comparisons are incomparable, forming a 4-cycle. These arguments prove equivalence of the rank-layer and forest descriptions without any poset enumeration.

In the connected case, order the two states at each of the n−1 nontrivial layers by X-count. Between successive layers their two counts either both stay put or both increase by one. The two possible transfer matrices are the two transpose unit shears (each bit represents which state can switch). The entrance and exit each allow both states once. This gives a word of length m=n−2. For each rank, the unique relevant pair has the two state probabilities; the balance is the largest of the smaller probabilities over the layers. The strip uniquely determines the poset up to the chain naming, as the same rank test determines all cross comparisons. Interchanging the chains complements the word.

## The run formula

Orient the two names along one maximal run so that state-2 probability increases under its r identical shears. Let a be the ratio of counts of prefixes reaching state 2 to state 1 just before the run, and b the ratio of suffix counts from state 1 to state 2 just after it. With these orientations, a,b lie in (0,1], since the adjacent run uses the opposite shear (or the boundary gives 1). Before the run the prefix vector has ratios (1,a), after it the suffix vector has ratios (b,1). At step i=0,...,r, the two weights are b+r−i and a+i, so their probabilities have denominator r+a+b. The best smaller probability on the run is therefore
```
r=2d:   (d+min(a,b))/(2d+a+b),
r=2d+1: (d+max(a,b))/(2d+1+a+b).
```
In particular all r≥4 give at least 2/5: the even lower bound is d/(2d+1) by max≤1, and the odd lower bound uses a+b≤2max. If all run lengths are ≤3 then every outside ratio is ≥1/4: it is 1 at an endpoint, or 1/(adjacent run length + ratio in (0,1]) by a shear. Hence a run of length 2 gives at least (1+1/4)/(2+1+1/4)=5/13. A boundary run of length 3 gives at least 2/5. It follows that below 5/13 all runs have lengths 1 or 3 and both ends have length 1.

## Optimality and the spectrum

For the alternating word, forward and backward path counts are consecutive Fibonacci numbers, with the smaller counts aligned at every rank. At rank k+1, the minority count is F_(k+1) F_(m−k+1) and the total is F_(m+3). The identity
```
F_(m+1) = F_(k+1) F_(m−k+1) + F_k F_(m−k)
```
makes the endpoints maximal. The word of L_n is alternating: at each internal rank its two ideals are the natural prefix and the prefix with the two frontier labels exchanged, with successive labels alternating between the chains. The two alternating words give the same isomorphism class.

For m=0,1 all words alternate, and for m=2,3,4 the best nonalternating values are 1/2, 2/5, 2/5 respectively by the run formula (or the 14 words after a first-bit normalization). These are strictly above the alternating values. For m≥5 the alternating bound is strictly below 5/13. Suppose a nonalternating word were no worse. Its first run of length 3 is after k≥1 initial length-one runs. Let f(x)=1/(1+x).

* If k is odd, the first-run suffix ratio is f iterated k−1 times on the ratio 1/(3+u) where 0<u≤1. For the all-alternating word of the same length the corresponding input is in [1/2,1]. Because k−1 is even and f is strictly decreasing, that suffix ratio is strictly smaller than in the all-alternating word. The first run's balance is 1/(2+b), so it is strictly worse. The same comparison against input (sqrt(5)−1)/2 proves it is also strictly above c.
* If k is even, the length-3 run has forward ratio a=f iterated k times on 1, equal to F_(k+1)/F_(k+2). Its local bound at fixed a over all b occurs at b=a (the formula decreases up to this point and increases afterwards). It is at least (1+a)/(3+2a)=F_(k+3)/F_(k+5). This is the alternating value at the even word length k+2, and is strictly larger than the alternating value at m≥k+3. Indeed the even-indexed subsequence decreases to c and the odd-indexed subsequence increases to c from below; this also follows from the monotone even iterates of f around its fixed point. In particular the length-3 run already exceeds c.

The same dichotomy applies whenever a nonalternating word had balance ≤c, since c<5/13. Thus in a connected component all and only odd m admit values ≤c. For ordinal sums, cross comparisons are deterministic and the linear extensions on each component are uniform, so the overall balance is the maximum of the component values. This proves the spectrum and its equality statement. The saturated lower gap outside ordinal sums of singletons and the 3-point ladder in this forest class is 3/8−1/3=1/24.

## Checks and boundaries

The no-branching hypothesis applies to the **incomparability** graph, not the Hasse diagram. The proof makes no claim about width two with a 4-cycle, which includes the known best broken-rung witnesses. The literature uses the grid/shear approach (notably Sah and Dolores-Cuenca–Mendoza-Cortes); see the dated baseline. The formula for one full ladder is not claimed new. No matching published extremal theorem or complete scoped spectrum was located in the checked sources. Replays below test the independent implementations; the all-order conclusion is analytic.

### Replay
Run `node verification/check.js` for exact word, literal-path, forest, and reflected-cap checks. `node verification/pilots.js` runs the separate heuristic tests. `verification/receipts.json` records results. Four adaptive iterations, 20 assessed, 30 explicitly untested. See the [ledger](hypotheses.csv).
