"""Integer check of the coefficient identity in NORM-28.md (Python 3.9+)."""
from collections import Counter
from math import isqrt


# The two rows give (a,b,c,v1,v2) for Q(X,Y)=aX^2+bXY+cY^2.
BINARY = {1: (1, 1, 16, 2, -4), 2: (4, 1, 4, 1, 1)}
# Multipliers for pole orders 14,13,12. Each row is (auxiliary, degree, list).
TESTS = [
    (0, 0, (0, -288, 0)),
    (1, 0, (-72, -648, -2088)),
    (1, 2, (1,)),
    (2, 0, (-36, -324, -612)),
    (2, 2, (2,)),
]


SIGNED_TESTS = [
    (0, 0, (0, -144, 0)),
    (1, 0, (-117, -1053, -5013)),
    (1, 2, (5,)),
    (2, 0, (-18, -162, -306)),
    (2, 2, (1,)),
]

# The first entry in each row is at pole order 15.
TWO_SIZES = [
    (0, 0, (0, 0, 16560, -1152)),
    (1, 0, (-144, -1845, -22077, -126405)),
    (1, 2, (20, 101)),
    (2, 0, (144, 2142, 10062, 29934)),
    (2, 2, (-8, -47)),
]


def test_series(weight, pole):
    """Return q^pole f_{-pole}(q) up to degree pole."""
    g, t = divmod(weight, 3)
    assert t in (0, 1) and 0 <= pole <= 15
    series = [1] + [0] * pole
    if t:
        series[0] = 0
        # 4 Q = (2x+y)^2 + 7y^2 gives |x|, |y| <= 2 sqrt(pole).
        bound = isqrt(4 * pole)
        for x in range(-bound, bound + 1):
            for y in range(-bound, bound + 1):
                q = x*x + x*y + 2*y*y
                if q <= pole:
                    series[q] += 1
    for i in range(1, pole + 1):
        k = 7*g + 4*pole
        if i % 7 == 0:
            k += -4*pole - g
        # Multiply or divide by (1 - q^i) once per iteration.
        for _ in range(max(k, 0)):
            for j in range(pole, i - 1, -1):
                series[j] -= series[j-i]
        for _ in range(max(-k, 0)):
            for j in range(i, pole + 1):
                series[j] += series[j-i]
    return series


def aux_terms(aux, degree, dual, pole):
    """Yield (residue class, nine times half-norm, polynomial value)."""
    if aux == 0:
        yield 0, 0, 1
        yield 3, 0, 1
        return
    a, b, c, u, v = BINARY[aux]
    assert 4*a*c - b*b == 63
    assert (2*a*u+b*v) % 9 == (b*u+2*c*v) % 9 == 0
    assert (a*u*u + b*u*v + c*v*v) % 81 == 9
    scale = 7 if dual else 1
    limit = 81 * scale * pole
    # 4aQ=(2aX+bY)^2+63 Y^2, and the analogue for X.
    xmax = isqrt(4*c*limit // 63)
    ymax = isqrt(4*a*limit // 63)
    for j in range(5):
        h = (4 if dual else 1)*j
        for x in range(-xmax, xmax + 1):
            if (x-scale*h*u) % 9:
                continue
            for y in range(-ymax, ymax + 1):
                if (y-scale*h*v) % 9:
                    continue
                if dual and ((2*a*x+b*y) % 7 or (b*x+2*c*y) % 7):
                    continue
                q = a*x*x + b*x*y + c*y*y
                if q > limit:
                    continue
                assert q % (9*scale) == 0
                r = q // (9*scale)
                assert r % 9 == (4 if dual else 1)*j*j % 9
                mark = 2*(2*a*x+b*y)**2 - 4*a*q if degree else 1
                yield j, r, mark


def coefficients(tests=TESTS, top=14, divisor=2592):
    out = Counter()
    for aux, degree, multipliers in tests:
        weight = -20 - int(bool(aux)) - degree
        D = 2*(weight // 3)
        for pole, multiplier in zip(range(top, 0, -1), multipliers):
            if not multiplier:
                continue
            for dual in (False, True):
                order = -D-pole if dual else pole
                if order < 0:
                    continue
                factor = multiplier
                if dual:
                    e = D+2*pole-10-degree//2
                    assert e >= 0
                    factor *= -(-1)**(degree//2) * 7**e
                series = test_series(weight, order)
                for j, r, mark in aux_terms(aux, degree, dual, order):
                    for i, z in enumerate(series):
                        x = 9*(order-i)-r
                        if x < 0:
                            break
                        assert x % 9 == (5 if dual else 8)*j*j % 9
                        d = 7*x if dual else x
                        if d < (0, 44, 77, 99, 110)[j] or (j == 0 and 0 < d < 63):
                            continue
                        out[d, j] += factor*z*mark*(2 if j else 1)
    assert all(v % divisor == 0 for v in out.values())
    return {k: v//divisor for k, v in sorted(out.items()) if v}


if __name__ == "__main__":
    result = coefficients()
    expected = {
        (0, 0): 356, (44, 1): -62, (53, 1): -36, (62, 1): -28,
        (63, 0): 32, (71, 1): -16, (72, 0): -9, (77, 2): -8,
        (80, 1): -11, (81, 0): -5, (86, 2): -6, (89, 1): -4,
        (90, 0): -2, (95, 2): -4, (98, 1): -6, (99, 0): -1,
        (99, 3): -2, (104, 2): -1, (108, 3): -1, (110, 4): -1,
        (126, 0): 1,
    }
    assert result == expected, result
    assert 6*99 - 356 == 238 and 6*7 - 32 == 10
    print("Norm-28 identity verified. All 21 nonzero coefficients match.")
    signed = coefficients(SIGNED_TESTS)
    assert signed == {
        (0, 0): 544, (44, 1): -168, (53, 1): -84, (62, 1): -98,
        (63, 0): 60, (71, 1): -56, (72, 0): -8, (77, 2): -32,
        (80, 1): -42, (81, 0): 2, (89, 1): -14, (90, 0): -3,
        (98, 1): -28, (99, 3): -8, (108, 0): 1, (108, 3): -4,
        (110, 4): -2, (117, 0): 1, (119, 4): -4, (126, 0): 2,
    }, signed
    # 2 N_126 + N_117 + N_108 + 2 N_81, less all possible bad flags.
    lower = Counter({k: -v for k, v in signed.items()})
    for d, weight in [(126, 2), (117, 1), (108, 1), (81, 2)]:
        assert lower.pop((d, 0)) == -weight
        k = (d - 28 - 44) // 9
        lower[d-28, 1] -= weight*2*k
    # Replace N_98 by 99 + 7R + F. A root translate consumes three
    # units of its budget at the site carrying 19/9.
    rem = lower.pop((98, 1))
    lower[0, 0] += 99*rem + 2*2*6*99
    lower[63, 0] += 7*rem + 2*2*3*7
    assert rem == 4 and lower[63, 0] == 52
    assert lower.pop((0, 0)) == 4*557 and min(lower.values()) >= 0
    print("Signed identity verified. At least 557 antipodal pairs.")
    two = coefficients(TWO_SIZES, top=15, divisor=3456)
    assert two == {
        (0, 0): 30888, (44, 1): -1866, (53, 1): -1536, (62, 1): -1482,
        (63, 0): 1332, (71, 1): -900, (72, 0): -249, (77, 2): -240,
        (80, 1): -390, (86, 2): -132, (89, 1): -150, (90, 0): -48,
        (98, 1): -384, (99, 0): -8, (99, 3): -108, (104, 2): -24,
        (108, 3): -42, (110, 4): -24, (117, 0): 12, (117, 3): -2,
        (119, 4): -36, (126, 0): 32, (128, 4): -3,
    }, two
    assert 384*99 - 30888 == 7128
    assert 384*7 - 1332 - 32*42 == 12
    assert 384 - 32*12 == 0 and 150 - 12*10 == 30
    assert (7128+63)//64 == 112
    for s, cap in [(9, 1), (12, 3), (13, 4), (14, 5)]:
        assert (s*s - 19*s + 99)//5 == cap
    print("Two-size identity verified. At least 112 pairs with 13 or 14 per sign.")
