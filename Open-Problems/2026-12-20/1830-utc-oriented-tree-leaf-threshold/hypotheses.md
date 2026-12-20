# Adaptive ledger

Three rounds, 10 assessed, 40 not tested.

1. Uniqueness of maximizing order: not needed; local feedback suffices.
2. Forward out-leaf-only transitions: exact median feedback supplies leaves and the next vertex; proved and replayed exhaustively locally.
3. Terminal out-leaf-only reserve: 2s-1, not 2s; proved by feedback.
4. Mixed forward transition for a<=s: proved using rightmost out-neighbor and greedy quota allocation.
5. The same zero penalty extends to a=s+1: proved, because an offset at least 2a guarantees a incoming leaves.
6. Arbitrary mixed transition can be covered at surcharge 2(a-s-1)_+: proved; finite controls from exact orders.
7. Reverse transition swaps incoming and outgoing roles: proved by reversing arcs and order.
8. Two independent extensions from an interior pivot: proved; 604 seeded control embeddings use an interior pivot.
9. Exact all-order n+k-2 for the endpoint-compatible zero-penalty class: proved by counting the two possible extra degree-one ends.
10. The forward broom attains the bound: literature lower example, not claimed as new.

11–50 not tested: unrestricted multi-pivot splicing, non-directed spines, smaller transition budgets in general, equality classification and improved universal linear n/k constant.
