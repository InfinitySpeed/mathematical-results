# At the 73-edge boundary, the five-high cubic tree needs three or four branches
The general verified order remains 40 ([Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594)). We use the [73-edge structural reduction](https://github.com/InfinitySpeed/mathematical-results/blob/cb02382c3bb98f5988c50bced90331acbd29ee3d/graph-theory/extremal-graphs/erdos-gyarfas/order-41-certified-slices/73-edge-equality-structure/README.md) and the [exact cubic path limits](https://github.com/InfinitySpeed/mathematical-results/blob/b4fc59ebd1dbc26cb7bf775b278570ea12f3777c/graph-theory/extremal-graphs/erdos-gyarfas/order-41-certified-slices/73-edge-triangle-hitters/README.md). Hypothesis: G is a hypothetical minimum-edge order-41 EG counterexample, has 73 edges and five high vertices H (degree ≥4), and the induced subgraph L on cubic vertices is a tree. This note excludes 0–2 branch vertices in L and classifies the possible auxiliary leaf graph for the remaining branch counts 3 or 4. Neither of the remaining shapes is claimed realizable or excluded; the global order is not resolved.

## Exact reduction for branch count two
L has 36 vertices and 35 edges, is subcubic, and with exactly two degree-3 vertices in L it has four leaves. Its unique reduced shape is the path linking the branch pair, of s edges, and two arms at each end, of lengths a,b and c,d. All lengths are positive. Choose a≤b, c≤d, and (a,b)≤lex(c,d); every shape admits this choice, even ties. The path connecting two original tree leaves has at most one hole when both are on the same side and at most two holes otherwise; choose just one of the two high labels at each of its leaves. A hole indicates an L-degree-three vertex, omitted from high-label requirements; every other path vertex has a high neighbor. Previous path caps 22 and 25 vertices imply a+b≤21, c+d≤21, and s+b+d≤24 (longest cross-path). Since 2(b+d)≥35−s, this gives s≤13. Exact constraints produce 762 tuples, enumerated by the source. Prior path caps also exclude the zero-branch case (36-vertex path, maximum 18) and the one-branch case (all three arm-pair sums≤21 implies 35 edges≤31).

Every L-branch has zero high neighbors, every L-interior degree-two vertex exactly one, each of the four leaves exactly two distinct high neighbors. H is independent. Add those edges onto the complete tree with five initially isolated high labels. Enumerate leaf pairs first, then all 30 degree-two labels; unused high labels are allowed, relaxing the requirement of actual high degree. At each stage reject any new C4 or C8 by testing for a prior simple endpoint path of length 3 or 7. Do not prohibit C16/C32 to strengthen confidence in scope of rejection; all actual examples would still be searched. Label order is normalized by first occurrence: at any step use an existing label or the first unseen label, never a later unseen label; for two new labels at a leaf use consecutive unseen labels. This works even if labels first co-occur because leaf pairs are unordered.

Native replay A (full endpoint path from high end with bit-mask DFS): 30,822,038 degree-two labeling nodes, maximum 263,140, zero survivors, zero 3,000,000-node limits, all 762 shapes. Source/hash b2.cpp bb02bb4c39faf38d7d431d8172d206e657bb50d8b498a5cc391d14cf046dca25, receipt out.txt e4c5e0bab04ff5b344eda9d6d16dfe7c3177ab3054e814f484ebbfee165cb914. Table columns central s, shapes, nodes, max per shape:
```
1 110 7367384 160032
2 105 299246 4216
3 99 1091496 19976
4 90 1844220 41212
5 81 3072518 84008
6 70 3418488 109900
7 60 3951170 155612
8 48 3198424 181572
9 38 2784282 218144
10 27 1800946 236536
11 19 1290096 263140
12 10 515612 158636
13 5 188156 82540
```

## Upper count and auxiliary graph at branches 3/4
Every leaf of L induces a 2-element subset of H. Any repeated pair yields C4 in G using the two leaves, so these edges make a simple graph M on 5 vertices. A C4 in M yields C8 in G, with the four distinct leaves inserted. For any C4-free simple five-vertex graph, Σ binom(d(v),2)≤10 (each pair has at most one common neighbor); ≥7 edges would force that sum ≥13 by convex balancing with degree sum≥14. Thus M has at most 6 edges = leaves, and the number of degree-three vertices in L is leaves−2≤4. The remaining possibilities are exactly branch counts 3 or 4 (not asserted realizable).

If M has six edges, its minimum degree is at least two (otherwise a four-vertex subgraph has at least five edges, hence C4). A degree-four vertex has four neighbors inducing a matching, hence exactly two disjoint edges and M is the bowtie of two triangles sharing that vertex. Otherwise max-degree three and the degree sequence is 2,2,2,3,3, connected (two components would each need ≥3 vertices). Such a graph is a theta or two cycles joined by a path after suppressing degree-two vertices; the latter needs two vertex-disjoint cycles and at least six vertices. Theta arm lengths sum six and at most one arm length is one, forcing 1,2,3 or 2,2,2; either gives C4. Hence only bowtie. At five edges M is connected because if disconnected the component 4+1 gives at most four edges by C4-freeness and split 3+2 gives at most four. Thus M is unicyclic, either C5 or a triangle with two extra edges forming (i) two leaves at one triangle vertex, (ii) one leaf at each of two distinct triangle vertices, (iii) a length-two pendant path. As a secondary check, 1024 labeled masks yield 15 C4-free six-edge graphs, all degree signature 22224, and 162 five-edge graphs with signatures 11224:30, 11233:60, 12223:60, 22222:12. Every assertion concerns the 73-edge equality tree slice only.

## Literal replay A
```cpp
#include <algorithm>
#include <array>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Solver{
 uint64_t A[41]={}; vector<int> W; int P[4]; int cold=2;
 uint64_t nodes=0, cap=3000000; bool sat=false;
 void edge(int a,int b){A[a]^=1ull<<b;A[b]^=1ull<<a;}
 vector<int> arm(int x,int len,int tail=-1){
  vector<int> v; for(int j=1;j<=len;j++){int y=j==len&&tail>=0?tail:cold++;edge(x,y);if(y!=tail)v.push_back(y);x=y;}return v;
 }
 bool path(int a,int b,int len,uint64_t V){
  if(len==1)return A[a]>>b&1;
  uint64_t C=A[a]&~V&~(1ull<<b);
  while(C){int j=__builtin_ctzll(C);C&=C-1;if(path(j,b,len-1,V|(1ull<<j)))return true;}
  return false;
 }
 bool ok(int a,int b){
  if(!A[b])return true;
  return !path(b,a,3,1ull<<b)&&!path(b,a,7,1ull<<b);
 }
 bool count(){return ++nodes<=cap;}
 void fill(int i,int next){
  if(!count())return;if(i==(int)W.size()){sat=true;return;}int a=W[i];
  for(int b=36;b<=min(40,next);b++)if(ok(a,b)){
   edge(a,b);fill(i+1,max(next,b+1));edge(a,b);if(sat||nodes>cap)return;
  }
 }
 void seed(int i,int next){
  if(i==4){fill(0,next);return;}
  int a=P[i];
  for(int x=36;x<=min(39,next);x++)for(int y=x+1;y<=min(40,next+(x==next));y++)if(ok(a,x)){
    edge(a,x);if(ok(a,y)){edge(a,y);seed(i+1,max(next,y+1));edge(a,y);}edge(a,x);
    if(sat||nodes>cap)return;
  }
 }
 void go(array<int,5> s){
  auto [c,a,b,d,e]=s; auto mid=arm(0,c,1);
  array<vector<int>,4> branches={arm(0,a),arm(0,b),arm(1,d),arm(1,e)};
  for(int i=0;i<4;i++){auto &v=branches[i];P[i]=v.back();v.pop_back();}
  W=mid;for(int k=0;k<21;k++)for(auto& x:branches)if(k<(int)x.size())W.push_back(x[k]);
  if(cold!=36||W.size()!=30)throw 1;
  seed(0,36);
 }
};
int main(){
 uint64_t sum=0,mx=0;int ct=0,lim=0,sat=0;
 for(int s=1;s<=13;s++)for(int a=1;a<22;a++)for(int b=a;a+b<=21;b++)for(int c=1;c<22;c++){
  int d=35-s-a-b-c;if(d<c||c+d>21||s+b+d>24)continue;
  if(a>c||(a==c&&b>d))continue;
  Solver Q;array<int,5>T={s,a,b,c,d};Q.go(T);ct++;sum+=Q.nodes;mx=max(mx,Q.nodes);lim+=Q.nodes>Q.cap;sat+=Q.sat;
  cout<<s<<' '<<a<<' '<<b<<' '<<c<<' '<<d<<' '<<Q.nodes<<' '<<Q.sat<<' '<<(Q.nodes>Q.cap)<<'\n';
 }
 cerr<<"FINAL "<<ct<<' '<<sum<<' '<<mx<<' '<<sat<<' '<<lim<<'\n';
}
```
## Literal replay B
Independent simple-path split algorithm (no full 7-path DFS) and reverse leaf/arm exposure; proofs of first-occurrence normalization and half-path equivalence as above. Join paths of lengths 1/2 or 3/4 only when their vertex sets intersect exactly at the join.
```cpp
#include <algorithm>
#include <array>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Solver{
 uint64_t A[41]={}; vector<int> W; int P[4]; int cold=2;
 uint64_t nodes=0, cap=3000000; bool sat=false;
 void edge(int a,int b){A[a]^=1ull<<b;A[b]^=1ull<<a;}
 vector<int> arm(int x,int len,int tail=-1){
  vector<int> v; for(int j=1;j<=len;j++){int y=j==len&&tail>=0?tail:cold++;edge(x,y);if(y!=tail)v.push_back(y);x=y;}return v;
 }
 bool pmeet(int a,int b,int length){
  array<vector<uint64_t>,41> front;
  auto gen=[&](auto&& rec,int v,int r,uint64_t mask)->void{
   if(!r){front[v].push_back(mask);return;}
   uint64_t cand=A[v]&~mask&~(1ull<<b);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;rec(rec,u,r-1,mask|(1ull<<u));}
  };
  auto scan=[&](auto&& rec,int v,int r,uint64_t mask)->bool{
   if(!r){for(auto x:front[v])if((x&mask)==(1ull<<v))return true;return false;}
   uint64_t cand=A[v]&~mask&~(1ull<<a);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;if(rec(rec,u,r-1,mask|(1ull<<u)))return true;}
   return false;
  };
  gen(gen,a,length/2,1ull<<a);return scan(scan,b,(length+1)/2,1ull<<b);
 }
 bool ok(int a,int b){return !A[b]||(!pmeet(a,b,3)&&!pmeet(a,b,7));}
 bool count(){return ++nodes<=cap;}
 void fill(int i,int next){
  if(!count())return;if(i==(int)W.size()){sat=true;return;}int a=W[i];
  for(int b=36;b<=min(40,next);b++)if(ok(a,b)){
   edge(a,b);fill(i+1,max(next,b+1));edge(a,b);if(sat||nodes>cap)return;
  }
 }
 void seed(int i,int next){
  if(i==4){fill(0,next);return;}
  int a=P[i];
  for(int x=36;x<=min(39,next);x++)for(int y=x+1;y<=min(40,next+(x==next));y++)if(ok(a,x)){
    edge(a,x);if(ok(a,y)){edge(a,y);seed(i+1,max(next,y+1));edge(a,y);}edge(a,x);
    if(sat||nodes>cap)return;
  }
 }
 void go(array<int,5> s){
  auto [c,a,b,d,e]=s; auto mid=arm(0,c,1);
  array<vector<int>,4> branches={arm(0,a),arm(0,b),arm(1,d),arm(1,e)};
  for(int i=0;i<4;i++){auto &v=branches[i];P[i]=v.back();v.pop_back();}
  reverse(mid.begin(),mid.end()); W=mid;reverse(P,P+4);for(int k=0;k<21;k++)for(int j=3;j>=0;j--)if(k<(int)branches[j].size())W.push_back(branches[j][k]);
  if(cold!=36||W.size()!=30)throw 1;
  seed(0,36);
 }
};
int main(){
 uint64_t sum=0,mx=0;int ct=0,lim=0,sat=0;
 for(int s=1;s<=13;s++)for(int a=1;a<22;a++)for(int b=a;a+b<=21;b++)for(int c=1;c<22;c++){
  int d=35-s-a-b-c;if(d<c||c+d>21||s+b+d>24)continue;
  if(a>c||(a==c&&b>d))continue;
  Solver Q;array<int,5>T={s,a,b,c,d};Q.go(T);ct++;sum+=Q.nodes;mx=max(mx,Q.nodes);lim+=Q.nodes>Q.cap;sat+=Q.sat;
  cout<<s<<' '<<a<<' '<<b<<' '<<c<<' '<<d<<' '<<Q.nodes<<' '<<Q.sat<<' '<<(Q.nodes>Q.cap)<<'\n';
 }
 cerr<<"FINAL "<<ct<<' '<<sum<<' '<<mx<<' '<<sat<<' '<<lim<<'\n';
}
```

Replay B completed all 762, 44,279,436 labeling nodes, maximum 268,032, zero survivors, zero caps. Exact list by tuple and result bits identical to A. Source SHA256 0e377ae581e3140e429451f9fd5c7387a52c489845e229ca68b48acd1924f9f5, receipt 0be6b316c8e627c0a1022a50a1ca21b4be1ae789823dc22f294cc9e66c3c608c. Grouped table as above:
```
1 110 8416750 191730
2 105 326442 4216
3 99 1266400 19976
4 90 2251904 41212
5 81 3904216 84008
6 70 4383676 109900
7 60 5376856 155612
8 48 4890990 181572
9 38 4681530 218144
10 27 3668082 221298
11 19 2848296 263140
12 10 1533148 257936
13 5 731146 268032
```
