import AR

-- Theorem A (concentration) and its consequences
#check @AR.gaussian_concentration
#print axioms AR.gaussian_concentration
#print axioms AR.tail_bound
#print axioms AR.stationary_concentration

-- Theorem B (parallel exact sampling)
#check @AR.parallel_decoding
#print axioms AR.parallel_decoding
#print axioms AR.output_law

-- Theorem C (the exponent 1/2 is optimal)
#check @AR.counterexample
#print axioms AR.counterexample
#print axioms AR.exponent_half_optimal
