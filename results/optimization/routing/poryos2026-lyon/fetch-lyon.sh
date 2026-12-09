#!/bin/sh
set -eu
name=poryos-lyon-n500-poi
base=https://raw.githubusercontent.com/ANR-MAMUT/MAMUT-routing-Poryos2026/73638311c9f88e17ebad67b2d6b47bc2a6f7b0ce/CVRP/euclidean/lyon/n=500/$name/$name
for suffix in manifest.json vrp.json bks.MonoCost.json; do
  curl -fsSLo "$name.$suffix" "$base.$suffix"
done
