"""Trim a textual LRAT refutation with positive-only propagation hints.
Omitting deletion actions leaves a stronger clause set and does not change
the validity of any recorded reverse-unit-propagation witness.
"""
import gzip,sys
src,dst,fn=sys.argv[1:4]
with gzip.open(fn,'rb') as f:
    base=int(f.readline().split()[3])
lines={}
empty=None
with gzip.open(src,'rb') as f:
    for row in f:
        xs=row.split()
        if xs[1]==b'd':continue
        i=int(xs[0]); end=xs.index(b'0',1)
        deps=tuple(map(int,xs[end+1:-1]))
        assert xs[-1]==b'0' and all(0<j<i for j in deps)
        lines[i]=(row,deps)
        if end==1:
            empty=i
            break
assert empty is not None
needed={empty};todo=[empty]
while todo:
    i=todo.pop()
    if i not in lines:continue
    for j in lines[i][1]:
        if j not in needed:
            needed.add(j);todo.append(j)
mapping={i:base+j for j,i in enumerate((i for i in lines if i in needed),1)}
with gzip.open(dst,'wb',compresslevel=9) as f:
    for i,(r,deps) in lines.items():
        if i not in needed:continue
        row=r.split()
        end=row.index(b'0',1)
        assert all(j<=base or j in mapping for j in deps)
        remapped=[str(mapping[i]).encode()]+row[1:end+1]+[str(mapping.get(j,j)).encode() for j in deps]+[b'0']
        f.write(b' '.join(remapped)+b'\n')
print(src,len(lines),len(needed.intersection(lines)),flush=True)
