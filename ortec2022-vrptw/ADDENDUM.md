# Three further verified ORTEC2022 MonoCost improvements

These are separate instances from the [first four](../results/optimization/routing/ortec2022-vrptw/README.md), under the same benchmark rules and upstream revision `204a9b7cb73e84825f03ccb304b45a74967c9092`. MAMUT [published these routes as verified incumbents](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/main/CHANGELOG.md#2026-12-09); optimality is not claimed.

| Instance and pinned comparison | Published cost | New cost | Routes unchanged | Seed and CPU budget |
|---|---:|---:|---:|---:|
| [ORTEC-VRPTW-ASYM-9d100d94-d1-n409-k25](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/public/n=400/ORTEC-VRPTW-ASYM-9d100d94-d1-n409-k25.bks.MonoCost.json) | 238064 | 238052 | 22 | 677, 3 s |
| [ORTEC-VRPTW-ASYM-e260d9dc-d1-n480-k45](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/public/n=400/ORTEC-VRPTW-ASYM-e260d9dc-d1-n480-k45.bks.MonoCost.json) | 231793 | 231753 | 23 | 677, 3 s |
| [ORTEC-VRPTW-ASYM-effcce2d-d1-n408-k20](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/public/n=400/ORTEC-VRPTW-ASYM-effcce2d-d1-n408-k20.bks.MonoCost.json) | 122825 | 122738 | 20 | 599, 5 s |

[Machine-readable route certificates](../results/optimization/routing/ortec2022-vrptw/routes-addendum.json). The comparison also passed both exact official MAMUT checker backends and a separate integer check. The replay in the [main dossier](../results/optimization/routing/ortec2022-vrptw/README.md) applies unchanged after replacing the file name `routes.json` with `routes-addendum.json`. No source instance matrices are republished; the JSON points to the pinned public sources. Incumbents were used as warm starts with PyVRP 0.14.1 ILS. Research and verification were AI-assisted.
