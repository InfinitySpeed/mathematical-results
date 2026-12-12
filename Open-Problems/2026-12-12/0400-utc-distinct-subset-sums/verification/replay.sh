#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cxx=${CXX:-c++}
"$cxx" -std=c++17 -O3 positive-differences.cc -o "$tmp/pos"
"$cxx" -std=c++17 -O3 centered-differences.cc -o "$tmp/ctr"
for pair in '718 4' '594 5'; do
  read -r m r <<< "$pair"
  "$tmp/pos" "$m" "$r" > "$tmp/p"
  "$tmp/ctr" "$m" "$r" > "$tmp/c"
  python3 - "$m" "$r" "$tmp/p" "$tmp/c" <<'PY'
import re,sys
m,r=int(sys.argv[1]),int(sys.argv[2])
p,c=[open(path).read().splitlines() for path in sys.argv[3:]]
a=[int(re.search(r' count (\d+)',x)[1]) for x in p[:-1]]
b=[int(x.split()[1]) for x in c[:-1]]
assert a==b
assert (len(a),sum(a))==({(718,4):(330,3),(594,5):(462,0)}[(m,r)])
w=[]
for ln in p:
 if ' witness ' not in ln: continue
 A=list(map(int,ln.split(' witness ')[1].split()))
 assert len(A)==11 and A==sorted(set(A)) and max(A)<=m
 V=[0]
 for x in A: V+=[t+x for t in V]
 assert len(V)==len(set(V))==2048
 w.append(A)
if (m,r)==(718,4):
 assert sorted(max(A) for A in w)==[595,718,718]
 assert [285,433,511,550,570,581,588,589,590,592,595] in w
else:
 assert not w
print(m,r,len(a),sum(a),w)
PY
done
node templates.js > "$tmp/templates"
python3 - "$tmp/templates" <<'PY'
import json,sys
d=json.load(open(sys.argv[1])); rows=[x for L in d['results'] for x in L]
assert d['ncore']==462 and len(rows)==len(set(tuple(x['x']) for x in rows))==50
assert all(x['solutions']==0 for x in rows)
print('50 scoped tests',sum(x['combos'] for x in rows),'core/scale pairs',sum(x['admitted'] for x in rows),'compatible four-blocks')
PY
