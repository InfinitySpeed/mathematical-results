# Cyclic three-sided matching: exact systems of tops and size-six robustness

- **Exactly 105 fixed prefix entries are necessary and sufficient for each of the two published size-seven examples** to remain without a weakly stable matching for every completion of all omitted tails. The author had explicitly left the first system-of-tops calculation open. The two certificates cover 106,168,320 and 28,311,552 labelled completions respectively. The optimum is relative to prefixes of each original profile.
- **Every size-six deletion of one agent per side from either example remains solvable after any arbitrary replacement of any one entire preference list.** This is exact coverage of 8,890,560 deletion/agent/ranking tuples. The first example's no-replacement deletions were known; the second's deletions and simultaneous quantifier over all single-list changes are new to this dossier.
- Four bounded direct hunts and a scoped static-robustness census found no size-six obstruction. The **unrestricted question at size six remains open**. The result is computer-assisted and is not Lean formalized.

[Primary dated baseline](STATE-OF-THE-ART.md) · [Prefix optima and proof](PROOF.md) · [Size-six robustness](ROBUSTNESS.md) · [Ledger](LEDGER.md). Raw original preference data are attributed under CC BY 4.0 in the proof. Other code is written here.

## Reproduce

From this directory, with a modern C++ compiler and standard Python:

```sh
g++ -O3 -std=c++20 upper.cpp -o upper
g++ -O3 -std=c++20 deletions.cpp -o deletions
python3 replay.py
```

This independently checks the finite lower bounds, then uses a separate upper verifier on every matching of each size-seven profile and checks positive match witnesses against all one-list completions. It also reproduces the exact sizes of the nonadaptive uncertainty families. `prefix_search.cpp` is the optional discovery engine that regenerated the uniquely blocked matchings and their minimal row depths, derived the tiny monotone problem, and found the optimal prefixes. Compile it similarly and pass `exact` with the respective 21×7 original preference rows on standard input. Source templates are in `certificates.json`; every entry is zero-based unless a depth is specified.
