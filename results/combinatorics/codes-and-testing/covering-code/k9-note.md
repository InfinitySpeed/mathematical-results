# Upper bound K_9(8,5) <= 117

A length-8 covering code over nine symbols is a collection of words such that each of the 9^8 possible inputs lies within Hamming distance five of a listed word. The 117-word code here beats the upper bound of 120 tabulated in [Kéri's covering-code tables](https://old.sztaki.hu/~keri/codes/6-21_tables.pdf). [Marosi's 2026 update](https://arxiv.org/html/2608.19872v2) does not give a new bound for this entry. This is an upper bound, not a proof of the minimum.

Represent the elements of GF(9) by a+3b for a,b in {0,1,2}, with formal generator t and t^2=-1, so a+3b denotes a+bt. Evaluate all 81 affine maps f(x)=ax+b at x=0,1,...,7. Adjoin the all-coordinate constant translates of four words: 08572805, 07547136, 00780720, 06067363. The families are disjoint, giving 81+4*9=117 words.

The verifier uses the exact equivalence between Hamming distance at most five and agreement in at least three coordinates. For each of the 9^5 five-coordinate prefixes, it counts matches to each codeword and computes a union of exact bitsets on the 9^3 suffixes. Every bit is covered. No floating-point arithmetic is used.

Reproduction: compile with 'g++ -std=c++20 -O3 verify_k9.cpp -o verify_k9', then run './verify_k9 > code_117.txt'. Validation diagnostics are written to stderr.
