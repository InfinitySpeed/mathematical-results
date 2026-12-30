# Reproduction results

`node verify.js` completed with all assertions passing. The parity checker uses a separate dense map of odd-cycle labels so machine-word shifts never alias orbit IDs; it explicitly rejects unsupported label counts. The same-sign family is checked by matching all unremoved cycles and validating every used class.

```text
{
  cases: 2498,
  pos: 816,
  neg: 1682,
  controls: 5353299,
  charges: 13416816,
  constructed: 816,
  o5: 46,
  o5pos: 46,
  examples: [
    [ 151, true ],
    [ 251, true ],
    [ 431, true ],
    [ 571, true ],
    [ 755, true ],
    [ 803, true ],
    [ 911, true ],
    [ 971, true ],
    [ 979, true ],
    [ 1255, true ]
  ]
}
{
  exact: 16,
  states: 18456,
  wieferich: 3511,
  large: [
    { L: 102487, O: 5, M: 25619 },
    { L: 65219, O: 5, M: 16302 },
    { L: 41503, O: 5, M: 10373 },
    { L: 26411, O: 5, M: 6600 }
  ]
}
{
  family: 25,
  familyClasses: 715133,
  examplesFamily: [
    { L: 363, p: 3, q: 11, s: 2, O: 7, M: 90 },
    { L: 3993, p: 3, q: 11, s: 3, O: 10, M: 997 },
    { L: 43923, p: 3, q: 11, s: 4, O: 13, M: 10979 },
    { L: 1083, p: 3, q: 19, s: 2, O: 7, M: 270 },
    { L: 20577, p: 3, q: 19, s: 3, O: 10, M: 5143 },
    { L: 390963, p: 3, q: 19, s: 4, O: 13, M: 97739 },
    { L: 10443, p: 3, q: 59, s: 2, O: 7, M: 2610 },
    { L: 616137, p: 3, q: 59, s: 3, O: 10, M: 154033 },
    { L: 3703, p: 7, q: 23, s: 2, O: 7, M: 924 },
    { L: 85169, p: 7, q: 23, s: 3, O: 10, M: 21290 },
    { L: 15463, p: 7, q: 47, s: 2, O: 7, M: 3864 },
    { L: 3971, p: 11, q: 19, s: 2, O: 7, M: 991 }
  ]
}
```
