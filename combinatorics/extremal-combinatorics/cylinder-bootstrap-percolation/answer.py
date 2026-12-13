"""Exact seed minimum for deterministic threshold three on C_m x P_n."""
import sys

def perfect(m, n):
    """For m>=3,n>=2, is there an independent seed set with all trees rooted?"""
    while True:
        if m < 3 or n < 2:
            raise ValueError("outside the cylinder range")
        if m % 2:
            return False
        if m == 4:
            return n in (2, 5)
        if n == 3:
            return False
        if n % 2 == 0:
            return m*(n+1) % 3 == 0
        m, n = m//2, (n-1)//2

def minimum(m, n):
    if m < 3 or n < 1:
        raise ValueError("require m>=3,n>=1")
    if n == 1:
        return m
    if m == 3:
        return n+2
    if m == 4:
        return 3*n//2+1+(n == 3)
    if n == 2:
        return m+(m % 2)
    if n == 3:
        return (3*m+1)//2
    L = (m*(n+1)+2*(m % 2)+2)//3
    return L + (m % 2 == 0 and n % 2 == 1 and m*(n+1) % 3 == 0 and not perfect(m,n))

if __name__ == "__main__":
    print(minimum(*map(int,sys.argv[1:])))
