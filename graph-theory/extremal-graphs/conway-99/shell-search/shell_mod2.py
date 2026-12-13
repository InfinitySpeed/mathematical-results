"""Necessary parity span test (over F2) without invoking an optimizer."""
from pathlib import Path
import itertools as it,json
import numpy as np
from shell import grams,PAIR,PIND
def mod2(H,S):
    Q=grams(H)
    target=0
    for i in range(36):target|=(int(Q[i,i])%2)<<i
    for k,(i,j) in enumerate(PAIR):target|=(int(Q[i,j])%2)<<(36+k)
    seen=set();basis={}
    # Repeat sample order only to spread early basis vectors; all are considered
    # if no spanning equality is found.
    # A full contradiction is only reported after exhausting all columns.
    count=0
    for ss in S.tolist():
        count+=1
        word=sum(1<<int(i)for i in ss)
        for t in it.combinations(ss,2):word|=1<<(36+PIND[t])
        while word:
            h=word.bit_length()-1
            if h in basis:word^=basis[h]
            else:basis[h]=word;break
        while target and target.bit_length()-1 in basis:target^=basis[target.bit_length()-1]
        if target==0:return {'required_parity_in_span':True,'supports_examined':count,'basis_so_far':len(basis)}
    return {'required_parity_in_span':False,'supports_examined':count,'basis_rank':len(basis),'contradiction':hex(target)}
for f in sorted(Path('inputs').glob('*.npz')):
    a=np.load(f)
    print(json.dumps({'shell':f.stem,**mod2(a['H'],a['supports'])}),flush=True)
