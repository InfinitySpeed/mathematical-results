# Per-round decisions

1. **Cut and circulation.** Tree scores were a rigorous sufficient test after deleting one edge, but the explicit C7 example showed that deleting any edge can fail. The integer circulation relaxation in turn missed the C9 obstruction. Thus the main search needed legal-play equivalence rather than an arbitrary edge or move order.
2. **Exact ancestry.** Label-combination forests removed the scheduling issue. Padding by three transformed a mass search into three minimum-cost searches. Literal play controls tested the equivalence.
3. **Restricted thresholds.** The compressed recursions allowed a census of all binary off-source patterns up to C19, rather than only sampling source pile sizes. A two-mark family continued to hit the restricted upper bounds.
4. **Unbounded lower proof.** Samples suggested three expressions for the extreme two-mark family. Explicit construction proved the upper directions; fitted lower labels were upgraded to universally checked affine inequalities, plus two exact finite tools at small h.
5. **Audit and scope.** Replayed minima through independent recurrences, checked the symbolic table by both rational algebra and integer interpolation, and used a safe weighted-cover upper corollary after refuting the cover-plus-surplus shortcut. The full unrestricted formula is still open.
