# Heilbronn triangle problem: 94 points in a disk

**Current best:** See the [newer checked configurations for 93–95 points](../../results/geometry/discrete-geometry/heilbronn/disk-93-to-95/README.md).

The [public 94-point construction](https://math.tejstead.com/heilbronn/circle/94/) gives a smallest triangle area of about **0.0006759423998** in a disk of area 1. The [new certified construction](../../results/geometry/discrete-geometry/heilbronn/disk-94/cert_disk_94.json) gives **at least 0.00067873058**, an improvement of about **0.412%**. The checker also compares it to every 94-point subset of the supplied public 94- to 100-point configurations.

The exact minimum area in a disk of radius one is

```
213229501366599482001026477791 / 100000000000000000000000000000000
```

Dividing by π gives the normalized value above. All 134,044 triples were checked and the minimum is attained at indices (29, 37, 65), zero-based.

```sh
python verify_cert.py cert_disk_94.json
# Optional: add the public coordinate snapshots as arguments to check subsets.
```

The candidate was found by reinsertion from nearby sizes and numerical refinement. The exact coordinate checker establishes a lower bound, not an optimum.
