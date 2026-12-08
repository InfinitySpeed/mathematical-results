# Six independent orbits and two pentagons

This related certificate collection excludes a scoped subclass of
hypothetical 9-regular triangle-free 40-vertex witnesses with a free
order-five action. It additionally assumes each independent orbit has
no edges to at least one of the two pentagon orbits. This assumption
is not proved for every graph in the orbit composition.

See [the outcome and scope](OUTCOME.md) and [the degree and local-window
reductions](PROOF.md). Numerical status: **40 ≤ R(3,10) ≤ 41**, unchanged.
The 39 DRAT proofs refer to the weight-two case and the quotient
representatives defined in the accompanying code. This is a separate
computation; no performance attribution to Kamaro is made for it.

Regenerate the instances and independently check the included proofs:

```sh
tar -xzf proof-and-source.tar.gz
python3 inputs.py > cross.in
g++ -O3 -std=c++17 cross-cut.cpp -o cross-cut
./cross-cut <cross.in >cross-cut.log
python3 make-all.py
for f in cert/*.cnf; do drat-trim "$f" "$f.drat" | grep 's VERIFIED' || exit 1; done
```

Certificate verification is not a global Ramsey proof; the quotient
reductions in the dossier are needed to justify the scoped coverage.
