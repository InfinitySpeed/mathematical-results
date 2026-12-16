# Replay

Data: [House of Graphs connected cubic graph catalogue](https://houseofgraphs.org/meta-directory/cubic), as maintained by the graph-generation community. The files are not vendored. Download and check them:

```sh
for n in 04 06 08 10 12 14 16 18 20; do
  curl -fLsS https://houseofgraphs.org/data/cubics/cub$n.g6 -o cub$n.g6
done
sha256sum -c SHA256SUMS
for impl in scan-bitset scan-literal; do
  g++ -O3 -std=c++17 "$impl.cpp" -o "$impl"
  ./"$impl" cub04.g6 cub06.g6 cub08.g6 cub10.g6 cub12.g6 cub14.g6 cub16.g6 cub18.g6 cub20.g6 > "$impl.out" 2> "$impl.counts"
done
diff -u scan-bitset.counts scan-literal.counts
diff -u scan-bitset.out scan-literal.out
diff -u expected.counts scan-bitset.counts
diff -u expected.out scan-bitset.out
node verify.js
```

The graph6 lists contain 1, 2, 5, 19, 85, 509, 4060, 41301 and 510489 graphs. Both scanners filter out any graph with a bridge before studying its edge deletions. Bitset uses exact square independences and uncovered-mask minimization. Literal uses disjoint closed neighborhoods and a separate forced-cover decision with candidate exclusions. Shared graph6 parsing and bridge filtering are deliberately simple. The JavaScript comparison for the sharp block uses independently constructed distances via Floyd–Warshall and literal subsets; it does not reuse either C++ solver. The abstract proof is checked on 65,534 binary patterns and 131,068 endpoint obligations via a max-plus recurrence.
