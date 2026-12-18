# The Geometry of Memory under Partial Observation

InfinitySpeed. Correspondence: thibaultgagnairep@gmail.com. The manuscript is self-contained; the proofs do not rely on computational tests.

- Compile: `sh build.sh` (LaTeX with AMS, geometry, graphicx, hyperref and booktabs). The included vector figure is ready to embed.
- Regenerate the figure (optional): `python figure.py` with Matplotlib.
- Replay the checks: `python replay.py` and `python independent-audit.py` using Python 3.8+ and no extra packages. The corresponding text files show the expected output.
- Verify archive contents with `sha256sum -c SHA256SUMS`.

The tests cover finite cut arithmetic and the matched examples, numerical checks of an entropy maximization, exact small Hamming anticodes, and exact comparisons of anonymous and label-aware erasure experiments. They do not prove the asymptotic statements. The manuscript attributes the established diameter formula, rate discontinuities, and noisy alignment methods to the corresponding literature.

[Read the preprint (PDF)](Geometry-of-Memory.pdf) · [Download the reproducibility archive](Geometry-of-Memory-sources.zip)

## Artifact hashes (SHA-256)

```
377e3c391d937ff7b2bbb32a5b002581e56e9380a46f1416e46c663aae472fb1  Geometry-of-Memory.pdf
4ac53e03703ca606ed55d959b1e33aad75ddb97df6afb72a3b76716554fc126a  Geometry-of-Memory-sources.zip
```
