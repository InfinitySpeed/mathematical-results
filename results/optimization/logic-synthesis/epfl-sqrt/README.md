# EPFL 128-bit integer square root (LUT-6)

**Size-track submission: 2,044 LUT-6, 1,971 logic levels, 12,037 LUT input pins.** [EPFL pull request #112](https://github.com/lsils/benchmarks/pull/112) is open; not yet accepted.

| Circuit | LUT-6 | Logic levels | LUT input pins |
|---|---:|---:|---:|
| [Merged EPFL size table](https://github.com/lsils/benchmarks/blob/82d8cc6910419298e713a46644ed59fd3df53038/best_results/README.md) | 2,958 | 1,440 | — |
| [Public size proposal PR #63](https://github.com/lsils/benchmarks/pull/63), head `73edb05` | 2,046 | 1,974 | 12,069 |
| This candidate | **2,044** | **1,971** | **12,037** |

The candidate uses **2 fewer LUTs** (0.098%) and **3 fewer levels** than the public area proposal. This is a size-track comparison, not a claim about the separate depth track, measured FPGA timing, optimality, or acceptance.

- [Proof package and submitted BLIF](epfl-sqrt-proof.zip): original EPFL circuit, final netlist, exact checkers, replay instructions and hashes. The stage-wise SAT proofs establish equivalence for all unsigned 128-bit inputs. Independent simulation also passes 51,815 exact cases.
- [Other verified timing models](epfl-sqrt-timing-models.zip): 2,060/1,955, 2,144/1,871 and 2,223/1,797 (LUTs/levels). These trade extra LUTs for fewer logic levels and are not the size submission. Use the proof package's `prprove.py` with the corresponding `.stages` file to replay each one.
- Submitted netlist SHA-256: `486d6e613eb64eea5aec02642a52584936f2731959515e7799e3ea3297e11d0a`.

**Contributors and lineage:** Thibault Gagnaire--Peguet (independent, AI-assisted). The candidate incorporates choices from WentseChen’s public [PR #63](https://github.com/lsils/benchmarks/pull/63), which credits lmtlssss/colony.technology [PR #74](https://github.com/lsils/benchmarks/pull/74). [PR #48](https://github.com/lsils/benchmarks/pull/48) describes the non-restoring arithmetic.
