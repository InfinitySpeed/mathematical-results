# Larger lower orders for Grünbaum’s longest cycles and paths

Suppose that the longest cycle leaves exactly k>=2 vertices uncovered, and that **every** prescribed k-set can be the uncovered set. A counterexample to Grünbaum's conjecture with these properties requires at least **2k²+3k+2 vertices**. With paths instead of cycles it requires **2k²+4k+2**. The unrestricted conjectures remain open.

The earlier analytic lower orders were k²+2k+3 and k²+2k+2. The new proof counts runs of contacts along an omitted induced path and retains the variation at both of its ends. There are also stronger maximum-degree bounds. For k=2, verified corollaries of the published complete hypohamiltonian census give n>=21 for all cycle candidates, n>=26 at girth at least five, and n>=28 at girth at least six. Later incomplete census rows are not used to exclude any order.

[Proof](proofs/contact-runs.md) • [Public baseline](STATE-OF-THE-ART.md) • [Four rounds](iterations.md) • [Hypothesis ledger](hypotheses.csv)

Reproduce the combinatorial controls with `node verification/contacts.mjs`. For the catalogue controls, run `bash verification/catalogue.sh` from this folder. It fetches the published data, checks the pinned SHA256 values and compares two independent graph6 decoders. No data are republished in this folder.
