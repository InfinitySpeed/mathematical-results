# Adaptive hypothesis ledger

Twelve structural claims were examined in four iterations. These counts are not the number of cases in the replay.

| ID | Stage | Exact question | Result |
| --- | --- | --- | --- |
| H01 | 1 | Can the constant-one prime assignment prevent every first occurrence below 2^k? | False for individual zero labels as stated because 1 is zero; true for all other numbers below 2^k. |
| H02 | 1 | Does constant-one on primes exclude triples below 3^k? | Yes: some odd entry other than 1 has between 1 and k−1 prime factors. |
| H03 | 1 | Can one make all odd prime labels zero with v₂ alone and avoid triples indefinitely? | No; exact first start 2^k−1, separately checked. |
| H04 | 2 | For the cutoff assignment, do all even starts fail below 2 B^(k−1)? | Yes, the endpoint of valuation one. |
| H05 | 2 | Are odd candidates below that cutoff exactly the pairs with two smooth endpoints and divisible middle label? | Yes, algebra and dual factorization replay. |
| H06 | 2 | Does B=5 already remove all odd starts under the cutoff? | Yes, its only odd smooth pair at distance two is 1,3. |
| H07 | 3 | Can any fixed finite cutoff B eventually work as k grows? | Yes; rational S-unit finiteness bounds all remaining middles. |
| H08 | 3 | Does the explicit S-unit height permit B to grow on the L_k scale? | Yes, Győry–Yu's rational specialization and PNT. |
| H09 | 3 | Can loss in the lower leading constant be avoided for every fixed c<1? | Yes; log H_B ≤ (c+o(1)) log k. Optimality is not asserted. |
| H10 | 4 | Can the same assignment exclude every odd difference d<B? | Yes, since 2d lies in the same prime support. |
| H11 | 4 | Must k be prime for the needed finite realisability? | No; any positive rational odd radical in the cyclotomic field is rational. |
| H12 | 4 | Does the even-start endpoint obstruction persist unchanged for even d? | No; e.g., n=d=4 gives endpoints 4,12, neither of valuation one. |

## Deferred, untested (not included in the tested count)

- H13: Find an explicit useful exponent threshold for c=1/2 from explicit prime counts.
- H14: Check whether a p-adic estimate for v₂ of a smooth endpoint pair beats the full height bound.
- H15: Use alternative quantitative S-unit estimates to improve second-order terms of B.
- H16: Derive the uniform k^(1−o(1)) base conditional on abc.
- H17: Replace v₂ by a higher integer weight and analyze the cost of the new even-endpoint gap.
- H18: Replace large-prime unit weights by weights depending on dyadic prime bands.
- H19: Set nonzero labels for selected small odd primes and classify the new odd endpoints.
- H20: Use negative labels for selected primes while controlling cancellation at the cutoff.
- H21: Allow differences divisible by 2 exactly once by a second labeling stage.
- H22: Allow differences of bounded 2-adic valuation using two classes of labels.
- H23: Allow differences d between B and B² with one extra prime factor outside the smooth cutoff.
- H24: Handle all differences in a fixed progression of odd d by a refined valuation bound.
- H25: Treat unequal odd spacings d₁,d₂ with d₁+d₂≡2 mod 4.
- H26: Find a comparable effective growing-exponent lower bound for pairs.
- H27: Study progression triples in a translate of the label-zero class.
- H28: Count distinct compatible Kummer assignments at the proved horizon.
- H29: Quantify the relative density of realizing primes at the new horizon.
- H30: Bound least realizing prime in terms of k and B under GRH.
- H31: Prove least-prime bounds without GRH via a tailored discriminant bound.
- H32: Find exact first return for B=5 for infinitely many k.
- H33: Globally classify B=7 odd endpoints using a complete smooth-number certificate.
- H34: Globally classify B=11 odd endpoints and their middle weights.
- H35: Use smooth-pair databases to optimize B for k between 5 and 1000.
- H36: Compare the proposed label against the first quintic computational bound end to end.
- H37: Compare the proposed label against the first septic computational bound end to end.
- H38: Use single-prime label perturbations near the first hit for k=5.
- H39: Use constrained randomized labeling on large primes for k=7.
- H40: Use a split between fixed small primes and exact optimized large labels.
- H41: Prove a lower asymptotic for the maximal horizon within the cutoff-label family.
- H42: Prove an upper asymptotic for the maximal horizon within the cutoff-label family.
- H43: Estimate the distribution of middle weights within all odd smooth pairs.
- H44: Study simultaneous label-zero avoidance for several odd exponents by CRT.
- H45: Extend the construction to higher-dimensional additive patterns with odd endpoints.
- H46: Check whether fixed-k extremizers can be assumed to have finitely many distinct large-prime labels.
- H47: Find an invariant forbidding infinite label assignments with no triple.
- H48: Develop a finite covering certificate proving finiteness at k=5.
- H49: Develop a finite covering certificate proving finiteness at k=7.
- H50: Compare every structural lemma with an independent specialized number theory review.
