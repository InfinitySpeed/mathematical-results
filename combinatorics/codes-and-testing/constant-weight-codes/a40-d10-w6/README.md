# Local exchanges around Brouwer's 45-word weight-six code

For this exact seed of 45 weight-six binary words of length 40 and distance
at least 10, every 46-word packing omits at least ten seed words. This does
not change [Brouwer's public interval 45–46](https://aeb.win.tue.nl/codes/Andw.html#d10).
The seed is the expanded [published orbit recipe](https://aeb.win.tue.nl/codes/cwc/d10/i40.6).

A six-subset outside the seed can be inserted only if every seed word
sharing at least two of its coordinates is deleted. For each deletion mask
of size k the search asks for k+1 mutually compatible available words;
a minimum-size augmentation must touch each deleted seed word at least
twice. Otherwise restore that word and omit at most one insertion to get a
smaller augmentation. The tests proceeded in increasing radius.

The 20-element coordinate stabilizer allows enumeration up to symmetry:
a lexicographically minimal sorted deletion mask has minimal prefixes,
since a smaller transformed prefix would also give a smaller full image.
Burnside's lemma checks the enumeration against the independent cycle-type
counts: 1 identity, 10 permutations of type 1¹2⁴4⁹, 4 of type 5⁹, and 5 of
type 1⁹2¹⁸. The total is 44,337,205 at radius nine. A separate exact
implementation was compared on two complete prefixes totaling 3,766,132.

At radius ten, 315,079 canonical masks whose second zero-based index is at
least 22 are excluded. That is a slice of the 159,568,101 representatives,
not a closure of radius ten.

```sh
g++ -O3 -std=c++17 independent-eight.cpp -o check8 && ./check8 8 < seed.txt
g++ -O3 -std=c++17 radius-nine.cpp -o check9 && ./check9 9 < seed.txt
g++ -O3 -std=c++17 radius-ten-slice.cpp -o check10 && ./check10 10 < seed.txt
```
