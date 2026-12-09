from fractions import Fraction as F
hi=F(3605552,1000000)
assert hi*hi>13
U=(hi-1)/36
V=F(35555,524288)
C=1/(1/U+4/V)
assert 35<36 and C/U+4*C/V==1
assert C<F(13737,1000000)<F(1,50)
print('Exact rational upper enclosure:',C,'< 0.013737 < 1/50')
