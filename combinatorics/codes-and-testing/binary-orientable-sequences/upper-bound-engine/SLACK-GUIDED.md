# Narrowing witness repair using a verified dual

When a verified incumbent is close to an integral upper target, the
difference between them measures the total dual slack. Decompose the
incumbent into omission trails relative to the **same marked set** as
the upper certificate, pair unused mark endpoints with their private
dummies, and check the following identity in units of the integral
length scale:

```text
incumbent omission count - certified minimum omissions
  = sum of positive fragment slacks / scale
  + sum of positive odd-set weights times unused capacity / scale
  + closed-trail omissions.
```

The equality follows by evaluating the dual inequality on each matched
fragment and counting each marked edge once. Every term is nonnegative.
By itself this diagnostic does not show that the remaining gap can be
removed locally: the chosen trail decomposition is not unique. It does
identify a small, principled neighborhood to try before making the whole
support graph larger.

Run `make proof-guided` and use the existing witness-repair driver with
`--slack-hot --cap 4096`. The new mode uses positive-slack matches and the
crossings of underfilled positive odd sets. It replaces the heuristic
based on all conflicts in the relaxed matching for that run. It still
takes relaxed paths from the matching of the fixed marks, and it checks
a candidate independently before reporting an improvement. The ordinary
conflict-based mode remains available.

For order 40 the starting gap of 20 decomposed as 14 units of match
slack and six units of unused odd-set capacity, with no closed
omission trail. The four positive-slack matches and the crossing
matches of six underfilled odd sets reduced the focus to 20 distinct
terminals. Checking 11,204 candidate tight fragments added 142,881
physical classes absent from the incumbent. A restricted physical
matching on the union of the incumbent, relaxed support, additions and
compulsory classes reached the exact upper bound. See the [replay
archive for order 40](../order-40/) for the independent proof.
