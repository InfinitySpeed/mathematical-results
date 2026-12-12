# Boolean complexity

Exact bounds for restricted classes of Boolean gates. These are computational research proofs with reproducible integer certificates. No unrestricted sensitivity bound, Lean formalization, publication priority, or peer-reviewed status is asserted.

- [Weighted fractional block-sensitivity composition through five-input gates](32-five-input-fractional-composition.md). The bound applies to arbitrary real capacities and overlapping sensitive blocks; it preserves the inequalities under disjoint-variable composition at arbitrary depth with gates of fan-in at most five.
- [Six-input fractional packing at inputs with no sensitive single-coordinate flip](39-six-input-zero-singleton.md). This is a separate restricted theorem, not closure for arbitrary six-input composition.

Run `node replay.js` in this directory to reproduce the five- and six-input certificates. The older technical subcases are included as supporting lemmas. The complete [research notebook](https://github.com/InfinitySpeed/mathematical-results/tree/research/fifteen-open-problems/Fifteen-Open-Problems) remains separate. These proofs use the spectral form of Huang's inequality from Aaronson–Ben-David–Kothari–Rao–Tal; the unrestricted quadratic inequality has known counterexamples, such as Meiburg's.
