# ORTEC2022 VRPTW, improved MonoCost incumbents

Historical public baseline pinned to ORTEC2022 commit 204a9b7cb73e84825f03ccb304b45a74967c9092. Compare only exact total travel duration, not a lexicographic fleet objective. MAMUT [published these routes as verified incumbents](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/main/CHANGELOG.md#2026-12-09); optimality is not claimed. The upstream data are not repackaged; download from the cited links. They are CC BY-NC 4.0.

The published incumbent was a warm start for PyVRP 0.14.1 at seed 592, four seconds on CPU for d86faab0 and seed 599, five seconds on CPU for c0f56186. The native C++ dyadic and Python Fraction modes of the official mamut-routing-lib 0.13.0 checker independently agree on both baseline and candidate values.

| Instance | Baseline | Candidate | Improvement (seconds) | Routes | Pinned instance and BKS |
|---|---:|---:|---:|---:|---|
| ORTEC-VRPTW-ASYM-c0f56186-d1-n499-k31 | 263488 | **263410** | 78 | 25 | [instance](https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Ortec2022/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/public/n=400/ORTEC-VRPTW-ASYM-c0f56186-d1-n499-k31.vrp.json), [incumbent](https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Ortec2022/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/public/n=400/ORTEC-VRPTW-ASYM-c0f56186-d1-n499-k31.bks.MonoCost.json) |
| ORTEC-VRPTW-ASYM-d86faab0-d1-n281-k17 | 165117 | **165102** | 15 | 15 | [instance](https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Ortec2022/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/final/n=200/ORTEC-VRPTW-ASYM-d86faab0-d1-n281-k17.vrp.json), [incumbent](https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Ortec2022/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/final/n=200/ORTEC-VRPTW-ASYM-d86faab0-d1-n281-k17.bks.MonoCost.json) |

[Exact route certificates](../results/optimization/routing/ortec2022-vrptw/routes-batch4.json). AI-assisted results; public deposit, not yet integrated by the benchmark curator.

## Replay

The independent exact integer verifier in the [main dossier](../results/optimization/routing/ortec2022-vrptw/README.md) applies unchanged after replacing the file name `routes.json` with `routes-batch4.json`. The output checks both the exact baseline and the exact candidate.
