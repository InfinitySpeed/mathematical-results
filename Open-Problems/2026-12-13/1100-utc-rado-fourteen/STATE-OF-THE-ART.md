# State of the art — minimum avoiding colours for x + 14y = 2z

Checked 13 December 2026 UTC, before new computations. All variables are positive integers and need not be distinct. Let c be the least number of colours of all positive integers excluding monochromatic solutions.

- [Fox–Kleitman, On Rado’s boundedness conjecture, JCTA (2006)](https://www.sciencedirect.com/science/article/pii/S0097316505001287), Theorem 2 and §6.3: uniform 24-colour bound for nonregular homogeneous triples and the four-regular existence question.
- [Ben Green, 100 Open Problems, #21, pp. 13–14](https://people.maths.ox.ac.uk/greenbj/papers/open-problems.pdf): asks for the sharp uniform three-variable constant. That is different from the one-equation question.
- [Toru Tanaka, Bounds and Structural Obstructions for Three-Variable Rado Boundedness (Dec. 2026), Theorems 1.1–1.2, §§5, 9](https://hexagonmath.org/pdf/2612.00973v1): uniform 12; c between 5 and 6 for the target equation, with Lean-certified bounds. The known upper colouring is (v2(n) mod 3, odd part mod 4). The lower obstruction uses Hales–Jewett and 21,241-clause LRAT on a 145-vertex augmented graph. Every avoiding five-colouring has a rainbow dilate of {1,2,7,14}. Section 9 explicitly asks whether c is 5 or 6.
- [Tanaka, Halving the Fox–Kleitman bound](https://hexagonmath.org/pdf/2612.00228v1) improves the uniform upper bound and does not settle this equation. [Coloured fibres](https://hexagonmath.org/pdf/2612.00460v1) concerns the distinct prime-power/modular conjecture.
- Focused December searches for the equation, coefficient tuple, latest Tanaka work, five-regularity, and five-colouring found no resolution in the accessible indexed sources. This is a bounded prior-art check, not a worldwide priority assertion.

Work plan: recover the exact finite multiplicative quotient constraints, test if larger odd-part resolution or valuation periods allow five colours, build obstructions and/or improved witnesses, then check independently. Quotient impossibility does not alone improve the unrestricted interval [5,6].
