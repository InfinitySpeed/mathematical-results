# Prescribed path ends and articulation transfer
- [Literature gate and exact target](STATE-OF-THE-ART.md)
- [Proof, verification, limitations](RESULT.md)
- [Iterations](iterations.md) · [Hypothesis ledger](hypotheses.md)

To reproduce the small graph census, place nauty's `geng` on PATH and from the verification directory run:
```sh
for n in 2 3 4 5 6 7; do geng -cq "$n" 0:10 > "n$n.g6"; done
cat n?.g6 | python3 verify.py
python3 more.py
```
