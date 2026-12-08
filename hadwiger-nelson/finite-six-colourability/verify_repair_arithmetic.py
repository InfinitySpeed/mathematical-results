from fractions import Fraction as F
p = F(2038573446989,500000000000000000)
b = F(8,10**9)
v = p-2*b/3
old = p-b/2
best = lambda r:(r.denominator-1)//r.numerator
assert best(old)==245510
assert v==F(6107720340967,1500000000000000000)
assert best(v)==245590 and 245590*v<1<=245591*v
print('Previous and new edge guarantees:',best(old),best(v))
print('Improved coefficient:',v)
lean_p = F(4077152,10**12)
assert best(lean_p-2*b/3)==245590
print('The weaker, already Lean-checked input yields the same new endpoint.')
assert best(p-2*F(8031,10**12)/3)==245592
print('The numerically recertified beta=8031/10^12 yields 245592 edges.')
