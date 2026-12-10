# Poryos2026: poryos-lyon-n500-poi

New feasible Euclidean CVRP result relative to the official public baseline pinned at family commit 73638311c9f88e17ebad67b2d6b47bc2a6f7b0ce. 500 customers; 35 routes in both certificates; display costs 256769.316 m and 256760.567 m. Exact sums respectively 72274137241111071229/281474976710656 and 72271674616539829661/281474976710656. The maintainers verified and published this solution as best-known for the Euclidean instance ([issue #3](https://github.com/ANR-MAMUT/MAMUT-routing-Poryos2026/issues/3)); optimality is not proved. The arc lengths are straight-line distances for OSM-derived locations, not road-network distances.

Official family: https://mamut-routing.univ-ubs.fr/docs/benchmarks/families/collections/poryos2026/

Install mamut-routing-lib==0.13.0; use Python 3.11+ subject to the library's requirements. From this archive directory:

    sh fetch-lyon.sh
    python verify.py poryos-lyon-n500-poi.vrp.json poryos-lyon-n500-poi.bks.MonoCost.json poryos-lyon-n500-poi.json

Both official exact checker backends recompute both costs independently. The optional solve.py uses PyVRP 0.14.1, the public feasible routes for a warm start and a time limit; verification needs no solver.

A separate exact fraction sum of every reconstructed arc also agrees. Research and verification were AI-assisted.
