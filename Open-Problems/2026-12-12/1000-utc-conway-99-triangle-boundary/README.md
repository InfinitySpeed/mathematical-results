# Conway 99: exact triangle-boundary projections

**The existence problem remains open.** See the [dated primary-source gate](STATE-OF-THE-ART.md). This run tests the 36-boundary/60-core route, not a 99-vertex construction claim.

- [Proofs and scope](PROOFS.md): triangle-to-core transfer identities give the complete conditional core characteristic polynomial, its triangle/square/pentagon counts, and the number of core pairs at distance ≥3, in terms of its marked cubic boundary.
- [Five adaptive stages and 14 tested hypotheses](hypotheses.md), with 36 target hypotheses not tested. Among 648 labeled four-row residual boundaries for the four-prism branch, 12 disconnect and 270 violate nonnegativity. All 366 survivors, in 24 classes under the stated restricted relabeling, **pass** the six-factor projection. This is a verified failure of this proposed filter.
- [Exact integer replay](verification/replay.js) and [factor witnesses](verification/witnesses.json). As an optional independent witness generator, [split.py](verification/split.py) uses SciPy/HiGHS. The certificate check uses only Node.js standard libraries, never a floating-point solver. Run from this directory: `node verification/replay.js verification/witnesses.json`.

No priority claim for the transfer identities or pre-existing component restrictions, and no global elimination.
