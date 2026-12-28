# 1:2:4 Rigidity for Erdős–Gyárfás

**Latest edition:** [Contraction Rigidity for Erdős–Gyárfás (v2)](v2/) · [Zenodo DOI](https://doi.org/10.5281/zenodo.25724459). The files at this directory level are the preserved first edition.

AI-assisted mathematical preprint, strengthened edition. Not peer reviewed.

[Manuscript (PDF)](manuscript.pdf) · [LaTeX source](manuscript.tex) · [Formal proofs](lean/) · [Verification scope](verification.md) · [Zenodo v1](https://doi.org/10.5281/zenodo.25722724)

## Main theorem

For three jointly liftable dyadic projections of lengths L, 2L, and 4L, an edge appearing at adjacent scales is a bridge in the overlap graph. Every cycle of the endpoint-only overlap graph has length divisible by three. With a adjacent-overlap edges, c endpoint-only edges, h branch vertices and κ connected components, the sharp inequality is

```
3a + 2c ≤ 3(h − κ).
```

The condition is necessary and sufficient in the literal internally private path model; this characterization is checked in Lean 4.19. The paper also proves a four-scale forest theorem, exact binary scale-gap criterion, a signed overlap quotient obstruction, and a sharp-case block characterization. The strengthened edition adds induced bridgeless extreme-overlap blocks, simple quotient graphs, a square-free short quotient, a mixed-triangle obstruction, an exact three-unit port condition and a coupled local/global density inequality.

The general Erdős–Gyárfás conjecture remains open. The paper does not claim to solve the cubic case, or to prove that arbitrary graphs admit the simultaneous projections assumed here.

## Reproduce

- Build the manuscript with `pdflatex manuscript.tex` twice.
- Run `node verify.mjs`, `node verify-quotient-networks.mjs`, and `node verify-quotient-arithmetic.mjs` for exact finite checks independently of Lean.
- Use Lean 4.19.0 to run each standalone file in `lean/` separately, as documented in [verification.md](verification.md).

## Attribution

The closest prior work is [Davis, Coupled projections at two dyadic scales](https://github.com/1337isnot1337/solved-conjectures/blob/825d8f1ec69cfbe7a3cc6e887dadc264814c8a5a/research/erdos-gyarfas-conjecture/MIXED-LENGTH-SUBDIVISIONS.md) and [Ducoffe–Dumitru, Towards a more structured search for Erdős–Gyárfás counter-examples](https://arxiv.org/abs/2609.28594). The all-cycles-multiple-of-three edge bound is credited to Akbari et al. (2009). No claim of exhaustive priority or human review is made.
