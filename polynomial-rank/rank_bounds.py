q=2
B={1:list(range(17)),2:[0,1,3,5,8,11,13,16,19,21,24,27,27,27,27,29,31]}
for k in range(3,8):
    row=[0,1]
    for n in range(2,17):
        row.append(B[k-1][n]+max(n-1,(row[n-1]+q-1)//q))
    B[k]=row
for k,n,expected in [(3,4,12),(3,16,59),(5,6,54),(7,5,77)]:
    assert B[k][n]==expected
    print(f'r_{k}({n}) >= {B[k][n]} over GF({q})')
