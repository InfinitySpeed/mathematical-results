from itertools import product

def K(j): return 0 if j==0 else 5 if j==11 else j//6+(j+4)//6+1

def dp(s):
    p=[0]
    for j in range(1,len(s)+1):
        p.append(1+min(p[i] for i in range(j) if s[i:j]==s[i:j][::-1]))
    return p

def extend(states,j):
    R=set(); l=j+1; shift=2 if l%6==0 else 0
    for w,ds in states:
        for b in '01':
            v=w+b
            m=min([ds[-i]+1-shift for i in range(1,min(8,len(v))+1) if v[-i:]==v[-i:][::-1]]+[K(l)-2*(l//6)])
            if m >= (0,1,1,1,1,2)[l%6]:
                R.add((v[-7:],(tuple(x-shift for x in ds)+(m,))[-8:]))
    return R
S={('',(0,))}; states={}
for j in range(24):
    S=extend(S,j)
    if j==3:S={s for s in S if s[0][0]=='0' and s[0]==s[0][::-1]}
    if (j+1)%6==0: states[j+1]=S
assert [len(states[j]) for j in (6,12,18,24)]==[6,3,8,8]
assert states[18]==states[24]
M={s for s in states[18] if s[1][-1]==1}
assert M=={('0001011',(-2,-2,-1,-1,-1,0,0,1))}
print('midpoint',M)
for j in range(24,30): M=extend(M,j)
assert not M
print('full sets at 18,24',sorted(states[18]));print('midpoint continuation empty')

def check_small(n,L,I):
    # full, literal enumeration with safe Ravsky suffix upper bound
    cand=['0']; nodes=1
    for j in range(1,L):
        cand=[x+b for x in cand for b in '01' if dp(x+b)[-1]+K(L-j-1)>=2*n-1]
        nodes+=len(cand)
    assert all(dp(y)[-1]>=2*n-1 for y in cand)
    tested=0
    for y in cand:
        for a in map(''.join,product('01',repeat=I)):
            tested+=1
            assert max(dp(a+y))>n
    print('small lower',n,L,I,len(cand),tested,nodes)
check_small(3,11,2);check_small(6,30,11)
ex=['0','1010110','01101011001011','001101001011000100101100','11010011010110010110010001110100','110100011101001011100010111000101110001011','001101001110100011000101110010110010110010110001011','110100110101001101001011001010110010111000101100101011001011']
for n in range(1,41):
    k=n//2
    if n<=8: w=ex[n-1]; i=(0,1,3,6,8,12,15,18)[n-1]; y=w[i:]
    elif n%2:
        y='011000101110'+'010110'*(2*k-3)+'001011'; i=3*n-6; w=y[4:4+i][::-1]+y
    else:
        v='001011'+'100101'*(k-3)+'10001011'; B='1000101110'+'010110'*(k-3)+'001011';y=v+B;i=len(v)-2;w=v[2:][::-1]+y
    assert len(w)==([1,7,14,24,32,42][n-1] if n<=6 else 9*n-12)
    assert max(dp(w))==n and dp(y)[-1]==2*n-1
print('40 full witnesses verified')
