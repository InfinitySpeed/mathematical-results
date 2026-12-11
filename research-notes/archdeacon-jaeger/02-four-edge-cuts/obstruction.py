from verify import RV as R, S, classes
P=[(0,1),(0,2),(0,3)]
def signature(t):
    for x in R:
        for i in t:
            x=tuple(a-b for a,b in zip(x,R[i]))
            if x not in S:break
        else:return True
    return False
ok={t for t in classes if signature(t)}
assert len(ok)==14
print("Square signature:",len(ok),"of",len(classes))
for i,j in P:
    want={t for t in classes if tuple(a+b for a,b in zip(R[t[i]],R[t[j]])) in S}
    assert len(want)==8 and len(want-ok)==4
    print(i,j,"cap cases missing on square:",len(want-ok))
