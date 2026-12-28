# Sources and validation

Primary baseline: Etzion and Chee, [Punctured de Bruijn Arrays on the Hexagonal Grid](https://arxiv.org/abs/2612.33399v1), §VIII–IX. The authors' projection construction, Moore-determinant method, known large-alphabet theorem, and existing binary radius-2 example are credited. The alternative binary radius-2 polynomial is not claimed as a new parameter.

The anticode shapes were already classified by Blackburn–Etzion–Martin–Paterson ([arXiv:0811.3832](https://arxiv.org/abs/0811.3832), [DOI](https://doi.org/10.1109/TIT.2009.2039046)); their classification is only reformulated here. Related work includes MacWilliams–Sloane (1976), Etzion (2011), Blackburn–Chee–Etzion–Lao ([DOI](https://doi.org/10.1109/TIT.2026.3686267), rectangular windows), and Horan–Stevens ([DOI](https://doi.org/10.1016/j.disc.2015.11.015), cross windows). Rechecked the current primary record and targeted arXiv, Zenodo, and public GitHub searches on exact title, identifier, primitive folding and maximal anticode terminology; no matching general existence result was located. Priority remains provisional.

Independent mathematical review and separately implemented integer-root/finite-field checks agree:
- All 181 binary shape rank witnesses pass. Primitive binary polynomials are taken from the Mullen–Panario *Handbook of Finite Fields* [GF2 table](https://people.math.carleton.ca/~daniel/hff/primitive/PrimGF2_to_640.txt). The table's published primitivity guarantees are assumed.
- The exact 1,635 nonbinary-parameter census passes 1,623 cases by inequalities; the remaining 12 have explicit rank witnesses and fully replayed primitive order certificates (64 prime-factor quotient tests plus 12 full-order tests). Tables for [GF3](https://people.math.carleton.ca/~daniel/hff/primitive/PrimGF3_to_378.txt) and [GF5](https://people.math.carleton.ca/~daniel/hff/primitive/PrimGF5_to_83.txt) are the source of the polynomial forms; exact certificates are provided independently.
- 33 distinct factors in the exceptional nonbinary certificates were verified prime by trial division.

No general theorem for arbitrary small dilations or nonsaturated windows is claimed.
