"""Two-cell equitable partitions allowed by the spectrum of srg(99,14,1,2).

A cell of size m whose vertices have a neighbours inside, while outside vertices
have b neighbours inside, has quotient eigenvalues 14 and a - b, which must be
3 or -4. Counting edges across the cut gives m(14 - a) = (99 - m) b.
"""
for theta in (3, -4):
    for a in range(15):
        b = a - theta
        if not 0 <= b <= 14:
            continue
        for m in range(1, 99):
            if m * (14 - a) == (99 - m) * b and m <= 49:
                print(f"eigenvalue {theta:>2}: cell {m:>2}, inside degree {a:>2}, outside vertices see {b}")
