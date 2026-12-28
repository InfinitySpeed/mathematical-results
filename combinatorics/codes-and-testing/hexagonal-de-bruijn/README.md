# Punctured de Bruijn tori for all maximal hexagonal anticodes

A complete affirmative answer to the small-alphabet existence question in [Etzion–Chee, §IX](https://arxiv.org/abs/2612.33399v1), strengthened to every maximal anticode window.

For every prime power \(q\), every maximal hexagonal anticode \(S\), and \(m=|S|\), there exist a primitive element \(\alpha\in\mathbb F_{q^m}\) and an integer \(c\) such that \(\{\alpha^{a+cb}:(a,b)\in S\}\) is a basis over \(\mathbb F_q\). Consequently the cyclic torus of order \(q^m-1\) admits every nonzero window once. This includes all balls of all radii and all maximal anticode shapes of all diameters. A further theorem covers every sufficiently large integer dilation of any fixed full-dimensional lattice polygon.

The baseline had a general theorem for \(q>2R\) and examples for maximal anticodes; the small alphabets and remaining anticode shapes are the new scope. This does not assert a regular hexagonal fundamental domain.

- [Ball existence proof](ball-existence.md)
- [Primitive folding and general anticode theorem](primitive-and-anticodes.md)
- [Finite inequality census](inequality-census.js)
- [Independent rank and primitive-order replay](verify.js)
- [Sources and certificate scope](sources.md)

Run `node inequality-census.js` and `node verify.js` with Node.js, no dependencies. Binary large-degree primitivity is supplied by a cited published table rather than independently factoring all group orders. Scientific priority remains provisional; the result has not undergone peer review.
