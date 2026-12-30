# Sharp growth of binary reticulation-visible display sets

A rooted binary phylogenetic network can display many different labelled trees. Let M(n,r) be the largest possible number of displayed trees among simple binary reticulation-visible networks on n leaves with r reticulations, and put m=n−1.

## Results

* **Sharp uniform exponential constant.** For every n≥2, the maximum over r lies between 44^floor((n−2)/4) and 44^(m/4). Consequently the growth constant is exactly 44^(1/4) = 2.5755095769…, improving the preceding uniform upper base 18^(1/3) = 2.6207413942… . An explicit repeated four-reticulation-pair graft attains this rate.
* **Two central intervals.** Uniform upper and lower bounds within factors 11 and 16 determine the exact exponential rates for reticulation densities r/m in [7/5,3/2] and [2,5/2], respectively, for the full RV class.
* **Stability.** Networks attaining the optimal exponential rate have r/m tending to 3/2; all but a vanishing fraction of component resources belong to the paired four-port structure.
* **Subcubic orientation formula.** A separate exact partition function gives the complete exponential profile for an explicit local-graft subclass, not for the full class.

The proofs and exact arithmetic checks are independent of any sampled graph size. Finite network replays additionally test the constructions and numerical inequalities.

## Proofs

1. [Sharp exponent and construction](SHARP_EXPONENT.md)
2. [High central band](CENTRAL_BAND.md)
3. [Low central band](LOW_CENTRAL_BAND.md)
4. [Stability](STABILITY.md)
5. [Subcubic orientation formula](SUBCUBIC_ORIENTATIONS.md)
6. [Reproduction and numerical checks](verification/README.md)

## Prior work and scope

The results use the normalized component framework, resource identities, local display estimates, and initial decoupling inequality of M. Pons Viver, [Upper bounds for the number of phylogenetic trees displayed by a reticulation-visible network](https://arxiv.org/abs/2612.00047v2), §§2,3,6. His exact finite results in the saturation and high-reticulation ranges remain unchanged. The new ingredient is retaining a quantitative contribution from every relevant coupled external choice, including parallel bundles, instead of uncoupling essentially all such choices without quantitative loss.

The closely related work of H. Chan Jung, [Star bounds at 35/2 in the component model of reticulation-visible phylogenetic networks](https://doi.org/10.5281/zenodo.24981864), v1.0.3 ([public abstract](https://www.transoperability.com/research/168/)), establishes star-local estimates and explicitly leaves the sharp global exponential growth constant open. Its full PDF could not be retrieved during the comparison, so the exact extent of methodological overlap beyond its public abstract has not been determined. It is not claimed that the present proof invents the idea of quantitative coupling bounds.

For context, [Murakami–Semple](https://arxiv.org/abs/2606.14464) handle the smaller tree-child class; [Bordewich–Semple](https://arxiv.org/abs/1508.05424) prove the RV reticulation bound; [Chang–Fuchs](https://arxiv.org/abs/2401.08958) study enumeration and component graphs. Recent complexity results of [Pons Viver](https://arxiv.org/abs/2612.19452) and [Murakami](https://arxiv.org/abs/2612.25105v2) concern counting displayed trees of a given tree-child network, rather than this extremal problem.

These results do not give exact finite M(n,r) throughout the central region, or address non-RV networks. The principal proofs have been independently audited internally, with exact finite checks supplied, but have not undergone external peer review or formal kernel verification.
