# ORTEC2022 VRPTW, improved MonoCost incumbents

Historical public baseline pinned to ORTEC2022 commit 204a9b7cb73e84825f03ccb304b45a74967c9092. Compare only exact total travel duration, not a lexicographic fleet objective. MAMUT [published these routes as verified incumbents](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/main/CHANGELOG.md#2026-12-09); optimality is not claimed. The upstream data are not repackaged; download from the cited links. They are CC BY-NC 4.0.

The published incumbent was a warm start for PyVRP 0.14.1 at seed 677, two seconds on CPU. The native C++ dyadic and Python Fraction modes of the official mamut-routing-lib 0.13.0 checker independently agree on both baseline and candidate values.

| Instance | Baseline | Candidate | Improvement (seconds) | Routes | Pinned instance and BKS |
|---|---:|---:|---:|---:|---|
| ORTEC-VRPTW-ASYM-2e2ef021-d1-n210-k17 | 198614 | **197058** | 1556 | 14 | [instance](https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Ortec2022/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/public/n=200/ORTEC-VRPTW-ASYM-2e2ef021-d1-n210-k17.vrp.json), [incumbent](https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Ortec2022/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/public/n=200/ORTEC-VRPTW-ASYM-2e2ef021-d1-n210-k17.bks.MonoCost.json) |
| ORTEC-VRPTW-ASYM-fd32ebe8-d1-n201-k15 | 127913 | **127844** | 69 | 13 | [instance](https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Ortec2022/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/public/n=200/ORTEC-VRPTW-ASYM-fd32ebe8-d1-n201-k15.vrp.json), [incumbent](https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Ortec2022/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/public/n=200/ORTEC-VRPTW-ASYM-fd32ebe8-d1-n201-k15.bks.MonoCost.json) |

The 2e2ef021 result applies to the [curated MAMUT version](https://mamut-routing.univ-ubs.fr/docs/benchmarks/families/vrptw/ortec2022/) of the instance, for which a time window differs from the original release. It is not a claim about the unmodified original. [Exact route certificates](../results/optimization/routing/ortec2022-vrptw/routes-batch3.json). AI-assisted results; public deposit, not yet integrated by the benchmark curator.

## Replay

The independent exact integer verifier in the [main dossier](../results/optimization/routing/ortec2022-vrptw/README.md) applies unchanged after replacing the file name `routes.json` with `routes-batch3.json`. The output checks both the exact baseline and the exact candidate.
