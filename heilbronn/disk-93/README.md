# Heilbronn triangle problem: 93 points in a disk

**Current best:** See the [newer checked configurations for 93–95 points](../../results/geometry/discrete-geometry/heilbronn/disk-93-to-95/README.md).

In a disk of area 1, an explicit set of 93 points has minimum triangle area **at least 0.00067749125**. The [public 93-point configuration](https://math.tejstead.com/heilbronn/circle/93/) has minimum area approximately **0.0006721550792** in the same normalization. The new construction improves that value by about **0.794%**.

For a stronger comparison, the best 93-point subset of the public configurations with 94 through 100 points has normalized minimum area approximately **0.0006759423998**. The new construction improves that value by about **0.229%**. The strongest deletion-only reference is obtained by deleting point 41 (zero-based) from the 94-point configuration; coordinates and attribution are in the [public dataset](https://math.tejstead.com/heilbronn/circle/94/points.json).

## Exact certificate

The [integer coordinates](../../results/geometry/discrete-geometry/heilbronn/disk-93/cert_disk_93.json) have a common denominator and lie in the radius-one disk. All **129,766** triples were checked. The exact minimum area there is

```
26605019345535210845893860407 / 12500000000000000000000000000000
```

It is attained on triple (31, 40, 66), with zero-based indexing. Dividing by π gives the area in a disk of area 1. The checker uses rational intervals for that normalization. It also optionally checks that no 93-point subset of supplied comparison coordinates reaches the new value.

```sh
python verify_cert.py cert_disk_93.json
# Optional: download the public coordinates and replay the comparisons.
mkdir -p baseline
for n in 93 94 95 96 97 98 99 100; do
  curl -fsSL "https://math.tejstead.com/heilbronn/circle/$n/points.json" -o "baseline/$n.json"
done
python verify_cert.py cert_disk_93.json baseline/*.json
```

The candidate was found by starting from a public 97-point configuration, deleting four points, and refining the remaining points with sequential linear programming. The exact certificate, not the numerical search, establishes the bound. This is a feasible lower bound for one size and one domain, not an optimality claim.

## Stronger witness from the 94-point construction

Deleting point 37 (zero-based) from the [94-point construction](../../results/geometry/discrete-geometry/heilbronn/disk-94/README.md) yields a [93-point subset certificate](../../results/geometry/discrete-geometry/heilbronn/disk-93/subset-of-94.json) with normalized minimum area **at least 0.00067873058**. This supersedes the first 93-point witness above. The exact minimum at radius one is 426459002826962373929322317957 / 200000000000000000000000000000000, attained at (41, 53, 69) in the subset's indexing.

```sh
python verify_cert.py subset-of-94.json
```

## Refitted 93-point construction

Reoptimizing the 93-point subset gives a [new exact certificate](../../results/geometry/discrete-geometry/heilbronn/disk-93/cert_refitted_93.json) with smallest triangle area **at least 0.00068017784** after normalization. This improves the public 93-point entry by about **1.19%**, the best public deletion-only reference by about **0.63%**, and the exact best subset of the new 94-point construction by about **0.21%**. All 129,766 triples were checked. The exact minimum at radius one is 21368417364662662579716278757 / 10000000000000000000000000000000, attained at (34, 46, 57), zero-based.

```sh
python verify_cert.py cert_refitted_93.json
```
