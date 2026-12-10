# Four improved ORTEC2022 VRPTW MonoCost solutions

These are four improvements on separate published instances of the asymmetric vehicle-routing problem with time windows. The comparison uses the public ORTEC2022 comparison pinned at commit `204a9b7cb73e84825f03ccb304b45a74967c9092`. MAMUT lists all 13 improvements across this dossier and its addenda as [accepted, incumbent-verified MonoCost solutions](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/main/CHANGELOG.md#2026-12-09), credited to InfinitySpeed. The [verification record](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/main/contributions/2026-12-09-issue-1.json) identifies the one corrected-window curated variant. None is a proof of optimality.

| Instance and pinned previous solution | Published baseline | New cost | Routes, unchanged |
|---|---:|---:|---:|
| [ORTEC-VRPTW-ASYM-86f2c4bf-d1-n487-k44](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/final/n=400/ORTEC-VRPTW-ASYM-86f2c4bf-d1-n487-k44.bks.MonoCost.json) | 241552 | 241544 | 22 |
| [ORTEC-VRPTW-ASYM-c7de4e2f-d1-n471-k34](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/final/n=400/ORTEC-VRPTW-ASYM-c7de4e2f-d1-n471-k34.bks.MonoCost.json) | 191528 | 191503 | 21 |
| [ORTEC-VRPTW-ASYM-4154709c-d1-n375-k24](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/final/n=300/ORTEC-VRPTW-ASYM-4154709c-d1-n375-k24.bks.MonoCost.json) | 260855 | 260845 | 20 |
| [ORTEC-VRPTW-ASYM-067d6ec2-d1-n364-k22](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/204a9b7cb73e84825f03ccb304b45a74967c9092/VRPTW/final/n=300/ORTEC-VRPTW-ASYM-067d6ec2-d1-n364-k22.bks.MonoCost.json) | 174405 | 174384 | 19 |

[Candidate routes and original instance paths](../results/optimization/routing/ortec2022-vrptw/routes.json). No third-party instance matrices are republished in this deposit. The [MAMUT benchmark description](https://mamut-routing.univ-ubs.fr/docs/benchmarks/families/vrptw/ortec2022/) describes the dataset and its licence.

Method: PyVRP 0.14.1 iterated local search warm-started from the published incumbent, CPU, seed 592, search budget 7 seconds per instance. The optional mixed-integer recombination of route pools did not further reduce these four reported costs. Research and verification were AI-assisted.

Each previous and new solution was checked using the official MAMUT checker and a separately written exact integer replay of capacity, customer uniqueness, time windows and objective. The routes use depot 0 implicitly and 1-based customer IDs. To replay without installing specialist software, save the following as `verify.py` next to `routes.json` and run `python3 verify.py`. It fetches the source instances, recomputes costs, and checks all four previous scores as well as all four new constructions.

```python
import json
from urllib.request import urlopen
from urllib.parse import quote

BASE = "https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Ortec2022/204a9b7cb73e84825f03ccb304b45a74967c9092/"

def get(path):
    with urlopen(BASE + quote(path, safe="/="), timeout=30) as f:
        return json.load(f)

def verify(d, s):
    assert s["instance_name"] == d["instance_name"]
    assert s["objective_function"] == "MonoCost"
    a, b = d["arc_costs"], d["time_windows"]
    srv, q, depot = d["service_times"], d["demands"], d["depot"]
    limit = d["num_vehicles"]
    assert all(isinstance(z, int) for row in a for z in row)
    assert all(isinstance(z, int) for row in b for z in row)
    assert all(isinstance(z, int) for z in srv)
    assert limit is None or len(s["routes"]) <= limit
    seen, total = set(), 0
    for route in s["routes"]:
        assert route and sum(q[j] for j in route) <= d["vehicle_capacity"]
        i, t = depot, b[depot][0] + srv[depot]
        for j in route:
            assert 1 <= j <= d["num_customers"] and j not in seen
            seen.add(j)
            t = max(b[j][0], t + a[i][j])
            assert t <= b[j][1]
            t += srv[j]
            total += a[i][j]
            i = j
        assert t + a[i][depot] <= b[depot][1]
        total += a[i][depot]
    assert len(seen) == d["num_customers"] and total == s["cost"]
    return total

with open("routes.json") as f:
    for row in json.load(f).values():
        d, incumbent = get(row["instance_path"]), get(row["comparison_path"])
        a, b = verify(d, incumbent), verify(d, row["solution"])
        assert b < a == row["previous_cost"]
        print(d["instance_name"], a, "->", b)
```
