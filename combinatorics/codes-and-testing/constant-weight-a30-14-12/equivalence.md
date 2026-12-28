# Equivalence to the catalogue construction

Brouwer's current [table](https://aeb.win.tue.nl/codes/Andw.html), checked December 28, 2026, attributes the 39-word construction to Eli Krenzke (email December 24). The linked [hexadecimal code](https://aeb.win.tue.nl/codes/cwc/d14/a30.14.12.39H) has the same distance distribution as this repository's code and is exactly equivalent by a coordinate permutation.

Parse each 30-bit repository word as a binary integer, numbering positions 0–29 from its least significant bit. Map old position j to new position p[j], where

```
[23,24,25,26,18,19,20,21,22,10,11,12,13,14,15,16,17,9,4,5,6,7,8,0,1,2,3,27,29,28]
```

In the resulting word list, the word of index i (0-based, in code.txt order) equals the catalogue hexadecimal word of index r[i] (0-based, ignoring the `$BASE=16` line), where

```
[22,23,24,25,26,18,19,20,21,4,5,6,7,8,0,1,2,3,13,14,15,16,17,9,10,11,12,30,33,27,31,28,32,38,35,37,29,34,36]
```

All 39 transformed words were compared exactly with their indicated catalogue words, with no discrepancy. Hence the two constructions are isomorphic; this is a reproduction rather than a distinct new record. 
