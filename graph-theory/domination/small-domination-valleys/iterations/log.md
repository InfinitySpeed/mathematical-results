# Four iterations

1. Reproduce the baseline graph architecture and screen 4,790 parameter profiles by approximate Gaussian mixture and trace. Changing leaf multiplicity contributed no better candidate under the first certificate.
2. Replace the residual whole-coefficient bound by a signed difference bound. A 59,694-vertex pair passed exact checking.
3. Enumerate the sides with at most one omitted core and subtract all overlaps. Eight smaller profiles inspected by exact recurrence; 52,665 was the smallest successful in this sampled list, not an exhaustive optimum. The 52,782 and 54,348 examples also pass.
4. Check the surviving smallest pair by independent 83-bit integer trace and direct coefficient convolution, and run 64 full small omission-pattern controls (2,080 coefficient comparisons; 17,072 counted patterns). Coefficient signs hold after bipartite correction.