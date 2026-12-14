# The five-high cubic forest is excluded at the 73-edge boundary
G is a hypothetical minimum-edge order-41 Erdős–Gyárfás counterexample with 73 edges and five high vertices. L induced by cubic vertices has 36 vertices and 35 edges. Prior reduction restricts L to a tree or a unique unicyclic component with one tree. If L is a tree, at most four branch vertices occur; zero to two were previously eliminated, and three independently ruled out in the appendix below (10,396 tuples, both native replays). We eliminate both possible four-branch tree geometries. This leaves h=5 only with a unique L-cycle (length 23–30), plus the separate h=6 cases. Global order remains 40.

## Leaf pairs, path ceilings, and normalized placements
For exactly four branch vertices the six cubic-tree leaves each attach to two distinct highs, and the six unordered label pairs induce the bowtie on five highs, as proved in the [previous two-branch exclusion and auxiliary classification](https://github.com/InfinitySpeed/mathematical-results/blob/885d5a79e9e5998346ad81c215970493dddaa6c2/graph-theory/extremal-graphs/erdos-gyarfas/order-41-certified-slices/73-edge-five-high-forest/README.md). Number its edges by (01,02,12,03,04,34), where 0 is the hub. Its eight automorphisms flip the two nonhub vertices of either lobe and swap the lobes. Any assignment of the six distinct edges to the six distinguishable L leaves permits the unique normalization pos(0)<pos(1), pos(3)<pos(4), pos(0)<pos(3), the numerical positions referring to the edge list here. Hence exactly 6!/8=90 canonical sequences are sufficient.

The actual-leaf path ceilings in edges are 15 for ≤1 hole, 18 for ≤2, and 21 for ≤3, tightening to 20 with disjoint end pairs in the third case. Both independent detectors certify these limits with the reusable drivers in the appendix. A hole is a degree-three branch vertex in L on that path; such a vertex has no high label. These ceilings follow after dropping the rest of the graph but retaining both high labels per path endpoint. Two distinct edges in the same bowtie lobe share a high label; two in different lobes share one exactly when both are hub edges.

## Both reduced tree geometries
Suppress all degree-two vertices of L. The four degree-three vertices form either a star or a path in the reduced tree: the connections among them induce a four-vertex tree, and there are six pendant arms to leaves. Assign positive edge lengths summing to 35, respecting the weighted path ceilings. Any such full candidate is represented by at least one normalized tuple.

Star: each of the three outer branch nodes has a central link s and two arms a≤b to leaves. Sort the three `(s,a,b)` triples lexicographically. Each a+b≤15; in two different groups the longest cross-path length is (s+b)+(s'+b')≤21. The weighted leaf distances use either a+b for a same-group pair or the sum of depths from the center otherwise. Every cross-group path has exactly three holes, so an exact distance 21 requires intersecting label pairs.

Path: label branch nodes in their path order, with link lengths x,y,z and pendant lengths pairs a≤b and c≤d at the ends, u at the second, v at the third. Reverse to x≤z; if equality lexicographically order (a,b,u)≤(c,d,v). Check a+b,c+d≤15; x+b+u,z+d+v,y+u+v≤18; x+y+b+v,y+z+d+u≤21. A path between end groups crosses four branches and is left unconstrained by these ceilings. In the 21-edge equality case with branch-index difference two, the label pairs must share a high label. Index leaf groups by [0,0,1,2,3,3] with positions [0,x,x+y,x+y+z], making each tree distance the sum of pendant lengths plus the group-position difference.

## Exact weighted seed pruning
Before full testing, use the union of the subdivided bowtie and the L-path between two leaves: their interiors are disjoint (bowtie paths use only leaves and highs, an L-path between two leaves cannot pass a third leaf). In the same lobe, the bowtie leaf-to-leaf simple path lengths are 2,4. Across lobes they are {2,6,10} for both hub edges, {4,8} for exactly one, {6} for neither. Thus reject any seed when one of those lengths plus the tree distance is 4,8,16,32. Also enforce the above disjoint-pair tighter bound. Next exactly reject any C4/C8/C16/C32 in the entire seed. A directly enumerates weighted simple cycles in the reduced graph, counting total edge weights. B instead starts with the weighted tree then inserts the twelve high/leaf edges in reverse order, rejecting any prior weighted simple path between endpoints with lengths 3,7,15,31. Weighted cycles correspond exactly to cycles in the subdivided graph, because each suppressed degree-two segment has distinct internal vertices and no contacts at this phase. B excludes precisely the same weighted seeds by first forbidden edge insertion.

## Exact full label extension
Expand the weighted tree. The 26 nonbranch, nonleaf cubic vertices each have one high neighbor. Attach every possible label 0–4, rejecting every new C4 or C8 by a prior 3- or 7-edge simple path. The earlier inserted seed already has no C4/C8/C16/C32; the full extension deliberately does not enforce C16 or C32, nor high degree constraints, so absence is conclusive. A full endpoint DFS; B disjoint joined half-paths and reverse interior ordering. No guard was hit in either replay.

A star: 90 label placements per tuple; 163,748 length tuples and 14,737,320 leaf placements; 88,747 geometries /675,067 placements survive pairwise filters; 27,898 geometries /81,031 placements survive whole weighted seed. Extension 637,230 labeling nodes, max 11, zero caps/survivors. A path: 1,235,346 length tuples, 111,181,140 placements; 756,870/5,089,712 survive pairwise; 294,754/834,919 survive weighted seed. Extension 6,888,048 nodes, max 174, zero caps/survivors. Output format: placement orbits per shape, shapes, all placements, pairwise surviving shapes and placements, seed surviving shapes and placements, full-extension nodes and max, survivors and cutoffs.

## Literal sources
Compile each separately with `c++ -O3 -std=c++17 file.cpp` (default entries exactly the finite enumeration). The four blocks are star A, path A, star B, and path B, in that order.
```cpp
// b4full.cpp
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Solver{
 uint64_t A[41]={}; vector<int> W; int P[5]; int cold=2;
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
  for(int b=36;b<41;b++)if(ok(a,b)){
   edge(a,b);fill(i+1,max(next,b+1));edge(a,b);if(sat||nodes>cap)return;
  }
 }
};
struct Arm{int s,a,b,sum,deep;};
int main(){
 vector<Arm> rows;
 for(int s=1;s<=20;s++)for(int a=1;a<15;a++)for(int b=a;a+b<=15;b++)rows.push_back({s,a,b,s+a+b,s+b});
 vector<array<int,6>> orders;array<int,6> p={0,1,2,3,4,5};
 do {if(find(p.begin(),p.end(),0)>find(p.begin(),p.end(),1)||
        find(p.begin(),p.end(),3)>find(p.begin(),p.end(),4)||
        find(p.begin(),p.end(),0)>find(p.begin(),p.end(),3))continue;
    orders.push_back(p);
 } while(next_permutation(p.begin(),p.end()));
 bool D[6][6][36]={};
 for(int i=0;i<6;i++)for(int j=0;j<i;j++){
   vector<int> ls;
   if(i/3==j/3)ls={2,4};
   else if(i%3<2&&j%3<2)ls={2,6,10};
   else if(i%3==2&&j%3==2)ls={6};
   else ls={4,8};
   for(int l:ls)for(int e:{4,8,16,32})if(e-l>0)D[i][j][e-l]=D[j][i][e-l]=1;
 }
 int shape=0,real=0,real2=0;uint64_t total=0,sur=0,sur2=0,nodes=0,sat=0,capped=0,mx=0;
 for(unsigned i=0;i<rows.size();i++)for(unsigned j=i;j<rows.size();j++){
  auto x=rows[i],y=rows[j];if(x.deep+y.deep>21)continue;
  for(unsigned k=j;k<rows.size();k++){
   auto z=rows[k];if(x.sum+y.sum+z.sum!=35||x.deep+z.deep>21||y.deep+z.deep>21)continue;
   shape++;
   array<int,6> dist={x.s+x.a,x.s+x.b,y.s+y.a,y.s+y.b,z.s+z.a,z.s+z.b};
   int dd[6][6];for(int a=0;a<6;a++)for(int b=0;b<a;b++)dd[a][b]=a/2==b/2?(a/2==0?x.a+x.b:a/2==1?y.a+y.b:z.a+z.b):dist[a]+dist[b];
   int local=0,local2=0;
   array<vector<pair<int,int>>,15> adj;
   auto add=[&](int a,int b,int w){adj[a].emplace_back(b,w);adj[b].emplace_back(a,w);};
   auto del=[&](int a,int b){adj[a].pop_back();adj[b].pop_back();};
   add(0,1,x.s);add(0,2,y.s);add(0,3,z.s);
   add(1,4,x.a);add(1,5,x.b);add(2,6,y.a);add(2,7,y.b);add(3,8,z.a);add(3,9,z.b);
   const array<array<int,2>,6> pair={{{10,11},{10,12},{11,12},{10,13},{10,14},{13,14}}};
   auto bad=[&](){
    for(int s=0;s<15;s++) {
      auto dfs=[&](auto&& dfs,int u,int len,int depth,int seen)->bool{
       for(auto [v,l]:adj[u]){
         if(len+l>32)continue;
         if(v==s){if(depth>=2&&(len+l==4||len+l==8||len+l==16||len+l==32))return true;}
         else if(v>s&&!(seen>>v&1)&&dfs(dfs,v,len+l,depth+1,seen|(1<<v)))return true;
       }
       return false;
      };
      if(dfs(dfs,s,0,0,1<<s))return true;
    }
    return false;
   };
   for(auto label:orders){total++;bool ok=true;
    for(int a=0;a<6&&ok;a++)for(int b=0;b<a&&ok;b++)
     if(D[label[a]][label[b]][dd[a][b]]||(a/2!=b/2&&dd[a][b]==21&&label[a]/3!=label[b]/3&&!(label[a]%3<2&&label[b]%3<2)))ok=false;
    local+=ok;
    if(ok){
      for(int a=0;a<6;a++)for(auto h:pair[label[a]])add(a+4,h,1);
      if(!bad()){
       local2++;
       Solver Q;
       vector<int> core[3],leaf[6];int v=10;
       auto expand=[&](int a,int b,int len,vector<int>& W){for(int i=1;i<len;i++){Q.edge(a,v);a=v++;W.push_back(a);}Q.edge(a,b);};
       expand(0,1,x.s,core[0]);expand(0,2,y.s,core[1]);expand(0,3,z.s,core[2]);
       auto arms=array<Arm,3>{x,y,z};
       for(int a=0;a<6;a++)expand(1+a/2,4+a,(a%2?arms[a/2].b:arms[a/2].a),leaf[a]);
       for(int a=0;a<6;a++)for(auto h:pair[label[a]])Q.edge(a+4,h+26);
       array<int,3> order={0,1,2};
       sort(order.begin(),order.end(),[&](int i,int j){return arms[i].deep>arms[j].deep;});
       int a=order[0],b=order[1],j=order[2];
       auto append=[&](const vector<int>& x){Q.W.insert(Q.W.end(),x.begin(),x.end());};
       reverse(leaf[2*a+1].begin(),leaf[2*a+1].end());append(leaf[2*a+1]);
       reverse(core[a].begin(),core[a].end());append(core[a]);append(core[b]);append(leaf[2*b+1]);
       append(leaf[2*a]);append(leaf[2*b]);append(core[j]);append(leaf[2*j]);append(leaf[2*j+1]);
       if(v!=36||Q.W.size()!=26)throw 1;
       Q.fill(0,41);nodes+=Q.nodes;mx=max(mx,Q.nodes);sat+=Q.sat;capped+=Q.nodes>Q.cap;
       if(Q.sat||Q.nodes>Q.cap){cerr<<"retained "<<x.s<<','<<x.a<<','<<x.b<<" "<<y.s<<','<<y.a<<','<<y.b<<" "<<z.s<<','<<z.a<<','<<z.b<<" nodes="<<Q.nodes<<" sat="<<Q.sat<<endl;}
      }
      for(int a=5;a>=0;a--)for(int k=1;k>=0;k--)del(a+4,pair[label[a]][k]);
    }
   }
   real+=local>0;sur+=local;real2+=local2>0;sur2+=local2;
  }
 }
 cout<<orders.size()<<' '<<shape<<' '<<total<<' '<<real<<' '<<sur<<' '<<real2<<' '<<sur2<<' '<<nodes<<' '<<mx<<' '<<sat<<' '<<capped<<endl;
}
```
```cpp
// b4path.cpp
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Solver{
 uint64_t A[41]={}; vector<int> W; int P[5]; int cold=2;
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
  for(int b=36;b<41;b++)if(ok(a,b)){
   edge(a,b);fill(i+1,max(next,b+1));edge(a,b);if(sat||nodes>cap)return;
  }
 }
};
struct Arm{int s,a,b,sum,deep;};
int main(){
 vector<Arm> rows;
 for(int s=1;s<=20;s++)for(int a=1;a<15;a++)for(int b=a;a+b<=15;b++)rows.push_back({s,a,b,s+a+b,s+b});
 vector<array<int,6>> orders;array<int,6> p={0,1,2,3,4,5};
 do {if(find(p.begin(),p.end(),0)>find(p.begin(),p.end(),1)||
        find(p.begin(),p.end(),3)>find(p.begin(),p.end(),4)||
        find(p.begin(),p.end(),0)>find(p.begin(),p.end(),3))continue;
    orders.push_back(p);
 } while(next_permutation(p.begin(),p.end()));
 bool D[6][6][36]={};
 for(int i=0;i<6;i++)for(int j=0;j<i;j++){
   vector<int> ls;
   if(i/3==j/3)ls={2,4};
   else if(i%3<2&&j%3<2)ls={2,6,10};
   else if(i%3==2&&j%3==2)ls={6};
   else ls={4,8};
   for(int l:ls)for(int e:{4,8,16,32})if(e-l>0)D[i][j][e-l]=D[j][i][e-l]=1;
 }
 int shape=0,real=0,real2=0;uint64_t total=0,sur=0,sur2=0,nodes=0,sat=0,capped=0,mx=0;
 for(int x=1;x<18;x++)for(int y=1;y<18;y++)for(int z=x;z<18;z++)for(int a=1;a<15;a++)for(int b=a;a+b<=15;b++)for(int c=1;c<15;c++)for(int d=c;c+d<=15;d++)for(int u=1;u+b+x<=18&&u+d+z+y<=21;u++){
   int v=35-x-y-z-a-b-c-d-u;
   if(v<1||d+z+v>18||u+y+v>18||b+x+y+v>21)continue;
   if(x==z&&(a>c||(a==c&&(b>d||(b==d&&u>v)))))continue;
   shape++;
   array<int,6> G={0,0,1,2,3,3},L={a,b,u,v,c,d}; array<int,4> P={0,x,x+y,x+y+z};
   int dd[6][6];for(int i=0;i<6;i++)for(int j=0;j<i;j++)dd[i][j]=L[i]+L[j]+P[G[i]]-P[G[j]];
   int local=0,local2=0;
   array<vector<pair<int,int>>,15> adj;
   auto add=[&](int a,int b,int w){adj[a].emplace_back(b,w);adj[b].emplace_back(a,w);};
   auto del=[&](int a,int b){adj[a].pop_back();adj[b].pop_back();};
   add(0,1,x);add(1,2,y);add(2,3,z);for(int i=0;i<6;i++)add(G[i],4+i,L[i]);
   const array<array<int,2>,6> pair={{{10,11},{10,12},{11,12},{10,13},{10,14},{13,14}}};
   auto bad=[&](){
    for(int s=0;s<15;s++) {
      auto dfs=[&](auto&& dfs,int u,int len,int depth,int seen)->bool{
       for(auto [v,l]:adj[u]){
         if(len+l>32)continue;
         if(v==s){if(depth>=2&&(len+l==4||len+l==8||len+l==16||len+l==32))return true;}
         else if(v>s&&!(seen>>v&1)&&dfs(dfs,v,len+l,depth+1,seen|(1<<v)))return true;
       }
       return false;
      };
      if(dfs(dfs,s,0,0,1<<s))return true;
    }
    return false;
   };
   for(auto label:orders){total++;bool ok=true;
    for(int a=0;a<6&&ok;a++)for(int b=0;b<a&&ok;b++)
     if(D[label[a]][label[b]][dd[a][b]]||(G[a]-G[b]==2&&dd[a][b]==21&&label[a]/3!=label[b]/3&&!(label[a]%3<2&&label[b]%3<2)))ok=false;
    local+=ok;
    if(ok){
      for(int a=0;a<6;a++)for(auto h:pair[label[a]])add(a+4,h,1);
      if(!bad()){
       local2++;
       Solver Q;
       vector<int> core[3],leaf[6];int cursor=10;
       auto expand=[&](int a,int b,int len,vector<int>& W){for(int i=1;i<len;i++){Q.edge(a,cursor);a=cursor++;W.push_back(a);}Q.edge(a,b);};
       expand(0,1,x,core[0]);expand(1,2,y,core[1]);expand(2,3,z,core[2]);
       for(int a=0;a<6;a++)expand(G[a],4+a,L[a],leaf[a]);
       for(int a=0;a<6;a++)for(auto h:pair[label[a]])Q.edge(a+4,h+26);
       auto append=[&](const vector<int>& x){Q.W.insert(Q.W.end(),x.begin(),x.end());};
       reverse(leaf[1].begin(),leaf[1].end());append(leaf[1]);
       for(int a=0;a<3;a++)append(core[a]);append(leaf[5]);
       for(int a:{0,2,3,4})append(leaf[a]);
       if(cursor!=36||Q.W.size()!=26)throw 1;
       Q.fill(0,41);nodes+=Q.nodes;mx=max(mx,Q.nodes);sat+=Q.sat;capped+=Q.nodes>Q.cap;
       if(Q.sat||Q.nodes>Q.cap){cerr<<"retained "<<x<<','<<y<<','<<z<<" "<<a<<','<<b<<" "<<u<<','<<v<<" "<<c<<','<<d<<" nodes="<<Q.nodes<<" sat="<<Q.sat<<endl;}
      }
      for(int a=5;a>=0;a--)for(int k=1;k>=0;k--)del(a+4,pair[label[a]][k]);
    }
   }
   real+=local>0;sur+=local;real2+=local2>0;sur2+=local2;
 }
 cout<<orders.size()<<' '<<shape<<' '<<total<<' '<<real<<' '<<sur<<' '<<real2<<' '<<sur2<<' '<<nodes<<' '<<mx<<' '<<sat<<' '<<capped<<endl;
}
```
```cpp
// b4full_alt.cpp
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Solver{
 uint64_t A[41]={}; vector<int> W; int P[5]; int cold=2;
 uint64_t nodes=0, cap=3000000; bool sat=false;
 void edge(int a,int b){A[a]^=1ull<<b;A[b]^=1ull<<a;}
 vector<int> arm(int x,int len,int tail=-1){
  vector<int> v; for(int j=1;j<=len;j++){int y=j==len&&tail>=0?tail:cold++;edge(x,y);if(y!=tail)v.push_back(y);x=y;}return v;
 }
 bool match(int a,int b,int len){
  vector<pair<int,uint64_t>> front;
  auto gen=[&](auto&& rec,int v,int r,uint64_t mask)->void{
   if(!r){front.emplace_back(v,mask);return;}
   uint64_t cand=A[v]&~mask&~(1ull<<b);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;rec(rec,u,r-1,mask|(1ull<<u));}
  };
  auto scan=[&](auto&& rec,int v,int r,uint64_t mask)->bool{
   if(!r){for(auto [w,x]:front)if(w==v&&(x&mask)==(1ull<<v))return true;return false;}
   uint64_t cand=A[v]&~mask&~(1ull<<a);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;if(rec(rec,u,r-1,mask|(1ull<<u)))return true;}
   return false;
  };
  gen(gen,a,len/2,1ull<<a);return scan(scan,b,(len+1)/2,1ull<<b);
 }
 bool ok(int a,int b){return !A[b]||(!match(a,b,3)&&!match(a,b,7));}
 bool count(){return ++nodes<=cap;}
 void fill(int i,int next){
  if(!count())return;if(i==(int)W.size()){sat=true;return;}int a=W[i];
  for(int b=36;b<41;b++)if(ok(a,b)){
   edge(a,b);fill(i+1,max(next,b+1));edge(a,b);if(sat||nodes>cap)return;
  }
 }
};
struct Arm{int s,a,b,sum,deep;};
int main(){
 vector<Arm> rows;
 for(int s=1;s<=20;s++)for(int a=1;a<15;a++)for(int b=a;a+b<=15;b++)rows.push_back({s,a,b,s+a+b,s+b});
 vector<array<int,6>> orders;array<int,6> p={0,1,2,3,4,5};
 do {if(find(p.begin(),p.end(),0)>find(p.begin(),p.end(),1)||
        find(p.begin(),p.end(),3)>find(p.begin(),p.end(),4)||
        find(p.begin(),p.end(),0)>find(p.begin(),p.end(),3))continue;
    orders.push_back(p);
 } while(next_permutation(p.begin(),p.end()));
 bool D[6][6][36]={};
 for(int i=0;i<6;i++)for(int j=0;j<i;j++){
   vector<int> ls;
   if(i/3==j/3)ls={2,4};
   else if(i%3<2&&j%3<2)ls={2,6,10};
   else if(i%3==2&&j%3==2)ls={6};
   else ls={4,8};
   for(int l:ls)for(int e:{4,8,16,32})if(e-l>0)D[i][j][e-l]=D[j][i][e-l]=1;
 }
 int shape=0,real=0,real2=0;uint64_t total=0,sur=0,sur2=0,nodes=0,sat=0,capped=0,mx=0;
 for(unsigned i=0;i<rows.size();i++)for(unsigned j=i;j<rows.size();j++){
  auto x=rows[i],y=rows[j];if(x.deep+y.deep>21)continue;
  for(unsigned k=j;k<rows.size();k++){
   auto z=rows[k];if(x.sum+y.sum+z.sum!=35||x.deep+z.deep>21||y.deep+z.deep>21)continue;
   shape++;
   array<int,6> dist={x.s+x.a,x.s+x.b,y.s+y.a,y.s+y.b,z.s+z.a,z.s+z.b};
   int dd[6][6];for(int a=0;a<6;a++)for(int b=0;b<a;b++)dd[a][b]=a/2==b/2?(a/2==0?x.a+x.b:a/2==1?y.a+y.b:z.a+z.b):dist[a]+dist[b];
   int local=0,local2=0;
   array<vector<pair<int,int>>,15> adj;
   auto add=[&](int a,int b,int w){adj[a].emplace_back(b,w);adj[b].emplace_back(a,w);};
   auto del=[&](int a,int b){adj[a].pop_back();adj[b].pop_back();};
   add(0,1,x.s);add(0,2,y.s);add(0,3,z.s);
   add(1,4,x.a);add(1,5,x.b);add(2,6,y.a);add(2,7,y.b);add(3,8,z.a);add(3,9,z.b);
   const array<array<int,2>,6> pair={{{10,11},{10,12},{11,12},{10,13},{10,14},{13,14}}};
   auto extend=[&](const array<int,6>& label){
    vector<std::pair<int,int>> added;
    bool ok=true;
    for(int a=5;a>=0&&ok;a--)for(int k=1;k>=0&&ok;k--){
      int v=a+4,h=pair[label[a]][k];
      auto dfs=[&](auto&& dfs,int u,int len,int seen)->bool{
       if(u==h)return len==3||len==7||len==15||len==31;
       for(auto [b,l]:adj[u])if(len+l<=31&&!(seen>>b&1)&&dfs(dfs,b,len+l,seen|(1<<b)))return true;
       return false;
      };
      if(dfs(dfs,v,0,1<<v)){ok=false;break;}
      added.emplace_back(v,h);add(v,h,1);
    }
    reverse(added.begin(),added.end());for(auto [v,h]:added)del(v,h);
    return ok;
   };
   for(auto label:orders){total++;bool ok=true;
    for(int a=0;a<6&&ok;a++)for(int b=0;b<a&&ok;b++)
     if(D[label[a]][label[b]][dd[a][b]]||(a/2!=b/2&&dd[a][b]==21&&label[a]/3!=label[b]/3&&!(label[a]%3<2&&label[b]%3<2)))ok=false;
    local+=ok;
    if(ok){
      if(extend(label)){
       local2++;
       Solver Q;
       vector<int> core[3],leaf[6];int v=10;
       auto expand=[&](int a,int b,int len,vector<int>& W){for(int i=1;i<len;i++){Q.edge(a,v);a=v++;W.push_back(a);}Q.edge(a,b);};
       expand(0,1,x.s,core[0]);expand(0,2,y.s,core[1]);expand(0,3,z.s,core[2]);
       auto arms=array<Arm,3>{x,y,z};
       for(int a=0;a<6;a++)expand(1+a/2,4+a,(a%2?arms[a/2].b:arms[a/2].a),leaf[a]);
       for(int a=0;a<6;a++)for(auto h:pair[label[a]])Q.edge(a+4,h+26);
       array<int,3> order={0,1,2};
       sort(order.begin(),order.end(),[&](int i,int j){return arms[i].deep>arms[j].deep;});
       int a=order[0],b=order[1],j=order[2];
       auto append=[&](const vector<int>& x){Q.W.insert(Q.W.end(),x.begin(),x.end());};
       reverse(leaf[2*a+1].begin(),leaf[2*a+1].end());append(leaf[2*a+1]);
       reverse(core[a].begin(),core[a].end());append(core[a]);append(core[b]);append(leaf[2*b+1]);
       append(leaf[2*a]);append(leaf[2*b]);append(core[j]);append(leaf[2*j]);append(leaf[2*j+1]);
       if(v!=36||Q.W.size()!=26)throw 1;
       reverse(Q.W.begin(),Q.W.end());Q.fill(0,41);nodes+=Q.nodes;mx=max(mx,Q.nodes);sat+=Q.sat;capped+=Q.nodes>Q.cap;
       if(Q.sat||Q.nodes>Q.cap){cerr<<"retained "<<x.s<<','<<x.a<<','<<x.b<<" "<<y.s<<','<<y.a<<','<<y.b<<" "<<z.s<<','<<z.a<<','<<z.b<<" nodes="<<Q.nodes<<" sat="<<Q.sat<<endl;}
      }

    }
   }
   real+=local>0;sur+=local;real2+=local2>0;sur2+=local2;
  }
 }
 cout<<orders.size()<<' '<<shape<<' '<<total<<' '<<real<<' '<<sur<<' '<<real2<<' '<<sur2<<' '<<nodes<<' '<<mx<<' '<<sat<<' '<<capped<<endl;
}
```
```cpp
// b4path_alt.cpp
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Solver{
 uint64_t A[41]={}; vector<int> W; int P[5]; int cold=2;
 uint64_t nodes=0, cap=3000000; bool sat=false;
 void edge(int a,int b){A[a]^=1ull<<b;A[b]^=1ull<<a;}
 vector<int> arm(int x,int len,int tail=-1){
  vector<int> v; for(int j=1;j<=len;j++){int y=j==len&&tail>=0?tail:cold++;edge(x,y);if(y!=tail)v.push_back(y);x=y;}return v;
 }
 bool match(int a,int b,int len){
  vector<pair<int,uint64_t>> front;
  auto gen=[&](auto&& rec,int v,int r,uint64_t mask)->void{
   if(!r){front.emplace_back(v,mask);return;}
   uint64_t cand=A[v]&~mask&~(1ull<<b);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;rec(rec,u,r-1,mask|(1ull<<u));}
  };
  auto scan=[&](auto&& rec,int v,int r,uint64_t mask)->bool{
   if(!r){for(auto [w,x]:front)if(w==v&&(x&mask)==(1ull<<v))return true;return false;}
   uint64_t cand=A[v]&~mask&~(1ull<<a);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;if(rec(rec,u,r-1,mask|(1ull<<u)))return true;}
   return false;
  };
  gen(gen,a,len/2,1ull<<a);return scan(scan,b,(len+1)/2,1ull<<b);
 }
 bool ok(int a,int b){return !A[b]||(!match(a,b,3)&&!match(a,b,7));}
 bool count(){return ++nodes<=cap;}
 void fill(int i,int next){
  if(!count())return;if(i==(int)W.size()){sat=true;return;}int a=W[i];
  for(int b=36;b<41;b++)if(ok(a,b)){
   edge(a,b);fill(i+1,max(next,b+1));edge(a,b);if(sat||nodes>cap)return;
  }
 }
};
struct Arm{int s,a,b,sum,deep;};
int main(){
 vector<Arm> rows;
 for(int s=1;s<=20;s++)for(int a=1;a<15;a++)for(int b=a;a+b<=15;b++)rows.push_back({s,a,b,s+a+b,s+b});
 vector<array<int,6>> orders;array<int,6> p={0,1,2,3,4,5};
 do {if(find(p.begin(),p.end(),0)>find(p.begin(),p.end(),1)||
        find(p.begin(),p.end(),3)>find(p.begin(),p.end(),4)||
        find(p.begin(),p.end(),0)>find(p.begin(),p.end(),3))continue;
    orders.push_back(p);
 } while(next_permutation(p.begin(),p.end()));
 bool D[6][6][36]={};
 for(int i=0;i<6;i++)for(int j=0;j<i;j++){
   vector<int> ls;
   if(i/3==j/3)ls={2,4};
   else if(i%3<2&&j%3<2)ls={2,6,10};
   else if(i%3==2&&j%3==2)ls={6};
   else ls={4,8};
   for(int l:ls)for(int e:{4,8,16,32})if(e-l>0)D[i][j][e-l]=D[j][i][e-l]=1;
 }
 int shape=0,real=0,real2=0;uint64_t total=0,sur=0,sur2=0,nodes=0,sat=0,capped=0,mx=0;
 for(int x=1;x<18;x++)for(int y=1;y<18;y++)for(int z=x;z<18;z++)for(int a=1;a<15;a++)for(int b=a;a+b<=15;b++)for(int c=1;c<15;c++)for(int d=c;c+d<=15;d++)for(int u=1;u+b+x<=18&&u+d+z+y<=21;u++){
   int v=35-x-y-z-a-b-c-d-u;
   if(v<1||d+z+v>18||u+y+v>18||b+x+y+v>21)continue;
   if(x==z&&(a>c||(a==c&&(b>d||(b==d&&u>v)))))continue;
   shape++;
   array<int,6> G={0,0,1,2,3,3},L={a,b,u,v,c,d}; array<int,4> P={0,x,x+y,x+y+z};
   int dd[6][6];for(int i=0;i<6;i++)for(int j=0;j<i;j++)dd[i][j]=L[i]+L[j]+P[G[i]]-P[G[j]];
   int local=0,local2=0;
   array<vector<pair<int,int>>,15> adj;
   auto add=[&](int a,int b,int w){adj[a].emplace_back(b,w);adj[b].emplace_back(a,w);};
   auto del=[&](int a,int b){adj[a].pop_back();adj[b].pop_back();};
   add(0,1,x);add(1,2,y);add(2,3,z);for(int i=0;i<6;i++)add(G[i],4+i,L[i]);
   const array<array<int,2>,6> pair={{{10,11},{10,12},{11,12},{10,13},{10,14},{13,14}}};
   auto extend=[&](const array<int,6>& label){
    vector<std::pair<int,int>> added;
    bool ok=true;
    for(int a=5;a>=0&&ok;a--)for(int k=1;k>=0&&ok;k--){
      int v=a+4,h=pair[label[a]][k];
      auto dfs=[&](auto&& dfs,int u,int len,int seen)->bool{
       if(u==h)return len==3||len==7||len==15||len==31;
       for(auto [b,l]:adj[u])if(len+l<=31&&!(seen>>b&1)&&dfs(dfs,b,len+l,seen|(1<<b)))return true;
       return false;
      };
      if(dfs(dfs,v,0,1<<v)){ok=false;break;}
      added.emplace_back(v,h);add(v,h,1);
    }
    reverse(added.begin(),added.end());for(auto [v,h]:added)del(v,h);
    return ok;
   };
   for(auto label:orders){total++;bool ok=true;
    for(int a=0;a<6&&ok;a++)for(int b=0;b<a&&ok;b++)
     if(D[label[a]][label[b]][dd[a][b]]||(G[a]-G[b]==2&&dd[a][b]==21&&label[a]/3!=label[b]/3&&!(label[a]%3<2&&label[b]%3<2)))ok=false;
    local+=ok;
    if(ok){
      if(extend(label)){
       local2++;
       Solver Q;
       vector<int> core[3],leaf[6];int cursor=10;
       auto expand=[&](int a,int b,int len,vector<int>& W){for(int i=1;i<len;i++){Q.edge(a,cursor);a=cursor++;W.push_back(a);}Q.edge(a,b);};
       expand(0,1,x,core[0]);expand(1,2,y,core[1]);expand(2,3,z,core[2]);
       for(int a=0;a<6;a++)expand(G[a],4+a,L[a],leaf[a]);
       for(int a=0;a<6;a++)for(auto h:pair[label[a]])Q.edge(a+4,h+26);
       auto append=[&](const vector<int>& x){Q.W.insert(Q.W.end(),x.begin(),x.end());};
       reverse(leaf[1].begin(),leaf[1].end());append(leaf[1]);
       for(int a=0;a<3;a++)append(core[a]);append(leaf[5]);
       for(int a:{0,2,3,4})append(leaf[a]);
       if(cursor!=36||Q.W.size()!=26)throw 1;
       reverse(Q.W.begin(),Q.W.end());Q.fill(0,41);nodes+=Q.nodes;mx=max(mx,Q.nodes);sat+=Q.sat;capped+=Q.nodes>Q.cap;
       if(Q.sat||Q.nodes>Q.cap){cerr<<"retained "<<x<<','<<y<<','<<z<<" "<<a<<','<<b<<" "<<u<<','<<v<<" "<<c<<','<<d<<" nodes="<<Q.nodes<<" sat="<<Q.sat<<endl;}
      }

    }
   }
   real+=local>0;sur+=local;real2+=local2>0;sur2+=local2;
 }
 cout<<orders.size()<<' '<<shape<<' '<<total<<' '<<real<<' '<<sur<<' '<<real2<<' '<<sur2<<' '<<nodes<<' '<<mx<<' '<<sat<<' '<<capped<<endl;
}

```

## Final independent result
Both B topologies completed, with all shape/placement/seed counts identical to A and no survivors/caps. B star 530,853 labeling nodes max19; B path 11,962,985 max139. This closes the whole h=5 forest equality profile. Exact logs/hashes:
```
b4full.out
90 163748 14737320 88747 675067 27898 81031 637230 11 0 0
b4path.out
90 1235346 111181140 756870 5089712 294754 834919 6888048 174 0 0
b4full_alt.out
90 163748 14737320 88747 675067 27898 81031 530853 19 0 0
b4path_alt.out
90 1235346 111181140 756870 5089712 294754 834919 11962985 139 0 0
7f38318bd9346c9bc780f8b721647bd0f1f914f2186a44f5859bfa26099e3408  b4full.cpp
196f028552c4fa0abb96ed2162cb890919a63d733335cc28266fb72dc8b02c6e  b4path.cpp
b09d5fca9dcc4d1746647c031f087371c1e1c88143c99ab34c5cdf317a92ee31  b4full_alt.cpp
f9634e81fb0e41cb7708ac49ebccfa1e887df36bc7d0ed9346fad42fd1420e14  b4path_alt.cpp

```


## Appendix: three branches, and exact limits on decorated paths

## Actual leaf caps
An L-leaf has two distinct high neighbors; two different L-leaves cannot get the same pair by C4. Keeping both endpoint pairs, up to renaming use {0,1},{0,2} if sharing or {0,1},{2,3} if disjoint. Every other vertex of an L path is attached to one high or is a hole (a cubic-branch vertex of L). In a C4/C8-free graph, the already reproved one- and two-hole caps are respectively 15 and 18 edges (both endpoint pairs retained). For three holes, both exact detectors give at most 21 edges when the leaf pairs share a high label and 20 edges when they are disjoint. The main tree census only uses the weaker ceiling 23 edges, so no dependency on the stronger assertions.

## Exact geometry coverage and coloring
If L has exactly three degree-three vertices, their reduced subtree is a path joining two end branches through a middle branch. Let x,y be its two edge lengths; at the two ends respectively let a≤b and c≤d be the two leaf-arm lengths; at the middle let z be its one leaf-arm length. All seven are positive integers with x+y+a+b+c+d+z=35. Swap the ends so x≤y and lexicographically order (a,b)≤(c,d) for x=y. Paths between two actual leaves use at most one, two or three holes according to the shape. Hence a+b,c+d≤15; z+x+b,z+y+d≤18; and x+y+b+d≤23 (we deliberately use a weaker conservative value). Every actual shape satisfies these conditions, and every shape is emitted by the code. Some extra structures may pass the geometry filters, harmlessly.

Attach to the initially complete tree each of five leaves' unordered distinct high pairs, then the 28 remaining degree-two vertices' single high. No branch receives a high edge. Highs are independent. High labels unused or low degree are tolerated, i.e. we search a relaxation. The only possible new C4 or C8 arises by a previous 3- or 7-edge simple path between new-edge endpoints. Reject exactly those additions. New labels may be numbered in order of first appearance, with consecutive codes if two first appear together at a leaf: any labeled candidate can be normalized this way because each pair is unordered and arbitrary high permutations preserve all conditions. A direct graph path DFS and distinct join-of-half-paths implementation independently replay the closure; the latter also reverses leaf and degree-two exposure order. The stop guard supplies no exclusion when hit. Full output metadata appears below. Compile each three-branch program with `c++ -O3 -std=c++17` and pass `20000` as its first command-line argument (the default is an intentionally incomplete quick run).

## Direct full-path source
```cpp

#include <algorithm>
#include <array>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Solver{
 uint64_t A[41]={}; vector<int> W; int P[5]; int cold=2;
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
  if(i==5){fill(0,next);return;}
  int a=P[i];
  for(int x=36;x<=min(39,next);x++)for(int y=x+1;y<=min(40,next+(x==next));y++)if(ok(a,x)){
    edge(a,x);if(ok(a,y)){edge(a,y);seed(i+1,max(next,y+1));edge(a,y);}edge(a,x);
    if(sat||nodes>cap)return;
  }
 }
 void go(array<int,7> s){
  auto [x,y,a,b,c,d,z]=s;
  cold=3;
  auto p=arm(0,x,1),q=arm(1,y,2);
  auto A0=arm(0,a),B=arm(0,b),C=arm(2,c),D=arm(2,d),Z=arm(1,z);
  P[0]=B.back();P[1]=D.back();P[2]=A0.back();P[3]=C.back();P[4]=Z.back();
  for(auto u:{&A0,&B,&C,&D,&Z})u->pop_back();
  reverse(B.begin(),B.end());W=B;W.insert(W.end(),p.begin(),p.end());W.insert(W.end(),q.begin(),q.end());W.insert(W.end(),D.begin(),D.end());
  for(auto u:{&A0,&C,&Z})W.insert(W.end(),u->begin(),u->end());
  if(cold!=36||W.size()!=28)throw 1;seed(0,36);
 }
};
int main(int argc,char**argv){
 int upper=argc>1?atoi(argv[1]):100, minsh=argc>2?atoi(argv[2]):0;
 uint64_t sum=0,mx=0;int ct=0,lim=0,sat=0;
 for(int x=1;x<18;x++)for(int y=x;y<18;y++)for(int a=1;a<15;a++)for(int b=a;a+b<=15;b++)for(int c=1;c<15;c++)for(int d=c;c+d<=15;d++){
  int z=35-x-y-a-b-c-d;
  if(z<1||z+x+b>18||z+y+d>18)continue;
  if(x==y&&(a>c||(a==c&&b>d)))continue;
  if(x+y+b+d>23)continue;
  if(ct++<minsh)continue;if(ct>upper)goto finish;
  Solver Q;array<int,7>T={x,y,a,b,c,d,z};Q.go(T);sum+=Q.nodes;mx=max(mx,Q.nodes);lim+=Q.nodes>Q.cap;sat+=Q.sat;
  for(int n:T)cout<<n<<' ';cout<<Q.nodes<<' '<<Q.sat<<' '<<(Q.nodes>Q.cap)<<'\n';
 }
 finish: cerr<<"FINAL "<<ct<<' '<<sum<<' '<<mx<<' '<<sat<<' '<<lim<<'\n';
}
```
## Split-path source
```cpp

#include <algorithm>
#include <array>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Solver{
 uint64_t A[41]={}; vector<int> W; int P[5]; int cold=2;
 uint64_t nodes=0, cap=3000000; bool sat=false;
 void edge(int a,int b){A[a]^=1ull<<b;A[b]^=1ull<<a;}
 vector<int> arm(int x,int len,int tail=-1){
  vector<int> v; for(int j=1;j<=len;j++){int y=j==len&&tail>=0?tail:cold++;edge(x,y);if(y!=tail)v.push_back(y);x=y;}return v;
 }
 bool match(int a,int b,int len){
  vector<pair<int,uint64_t>> front;
  auto gen=[&](auto&& rec,int v,int r,uint64_t mask)->void{
   if(!r){front.emplace_back(v,mask);return;}
   uint64_t cand=A[v]&~mask&~(1ull<<b);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;rec(rec,u,r-1,mask|(1ull<<u));}
  };
  auto scan=[&](auto&& rec,int v,int r,uint64_t mask)->bool{
   if(!r){for(auto [w,x]:front)if(w==v&&(x&mask)==(1ull<<v))return true;return false;}
   uint64_t cand=A[v]&~mask&~(1ull<<a);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;if(rec(rec,u,r-1,mask|(1ull<<u)))return true;}
   return false;
  };
  gen(gen,a,len/2,1ull<<a);return scan(scan,b,(len+1)/2,1ull<<b);
 }
 bool ok(int a,int b){return !A[b]||(!match(a,b,3)&&!match(a,b,7));}
 bool count(){return ++nodes<=cap;}
 void fill(int i,int next){
  if(!count())return;if(i==(int)W.size()){sat=true;return;}int a=W[i];
  for(int b=36;b<=min(40,next);b++)if(ok(a,b)){
   edge(a,b);fill(i+1,max(next,b+1));edge(a,b);if(sat||nodes>cap)return;
  }
 }
 void seed(int i,int next){
  if(i==5){fill(0,next);return;}
  int a=P[i];
  for(int x=36;x<=min(39,next);x++)for(int y=x+1;y<=min(40,next+(x==next));y++)if(ok(a,x)){
    edge(a,x);if(ok(a,y)){edge(a,y);seed(i+1,max(next,y+1));edge(a,y);}edge(a,x);
    if(sat||nodes>cap)return;
  }
 }
 void go(array<int,7> s){
  auto [x,y,a,b,c,d,z]=s;
  cold=3;
  auto p=arm(0,x,1),q=arm(1,y,2);
  auto A0=arm(0,a),B=arm(0,b),C=arm(2,c),D=arm(2,d),Z=arm(1,z);
  P[0]=B.back();P[1]=D.back();P[2]=A0.back();P[3]=C.back();P[4]=Z.back();
  for(auto u:{&A0,&B,&C,&D,&Z})u->pop_back();
  reverse(B.begin(),B.end());W=B;W.insert(W.end(),p.begin(),p.end());W.insert(W.end(),q.begin(),q.end());W.insert(W.end(),D.begin(),D.end());
  for(auto u:{&A0,&C,&Z})W.insert(W.end(),u->begin(),u->end());
  if(cold!=36||W.size()!=28)throw 1;reverse(W.begin(),W.end());reverse(P,P+5);seed(0,36);
 }
};
int main(int argc,char**argv){
 int upper=argc>1?atoi(argv[1]):100, minsh=argc>2?atoi(argv[2]):0;
 uint64_t sum=0,mx=0;int ct=0,lim=0,sat=0;
 for(int x=1;x<18;x++)for(int y=x;y<18;y++)for(int a=1;a<15;a++)for(int b=a;a+b<=15;b++)for(int c=1;c<15;c++)for(int d=c;c+d<=15;d++){
  int z=35-x-y-a-b-c-d;
  if(z<1||z+x+b>18||z+y+d>18)continue;
  if(x==y&&(a>c||(a==c&&b>d)))continue;
  if(x+y+b+d>23)continue;
  if(ct++<minsh)continue;if(ct>upper)goto finish;
  Solver Q;array<int,7>T={x,y,a,b,c,d,z};Q.go(T);sum+=Q.nodes;mx=max(mx,Q.nodes);lim+=Q.nodes>Q.cap;sat+=Q.sat;
  for(int n:T)cout<<n<<' ';cout<<Q.nodes<<' '<<Q.sat<<' '<<(Q.nodes>Q.cap)<<'\n';
 }
 finish: cerr<<"FINAL "<<ct<<' '<<sum<<' '<<mx<<' '<<sat<<' '<<lim<<'\n';
}
```
## Three-hole reusable path driver
Replace main() of either literal C++ source with this driver. It uses both canonical endpoint-pair cases with three holes and a 30-million node guard. Only those capsules that finish with 0 solutions and no guard hit are evidence.
```cpp
int main(){
for (auto [k,q]:vector<pair<int,int>>{{24,3},{25,3},{26,3},{27,3},{28,3},{29,3},{30,3},{31,3},{32,3},{33,3},{34,3},{35,3},{36,3}}){
 Solver s;s.cap=30000000; for(int i=1;i<k;i++)s.edge(i-1,i);
 s.edge(0,36);s.edge(0,37);
 auto go=[&](auto&& go,int i,int next,int rem)->void {
  if(!s.count())return;if(i==k-1){s.sat=true;return;}
  for(int j=36;j<=min(40,next);j++)if(s.ok(i,j)){
   s.edge(i,j);go(go,i+1,max(next,j+1),rem);s.edge(i,j);if(s.sat||s.nodes>s.cap)return;
  }
  if(rem)go(go,i+1,next,rem-1);
 };
 for(auto E:vector<array<int,3>>{{36,38,39},{38,39,40}}){s.edge(k-1,E[0]);s.edge(k-1,E[1]);go(go,1,E[2],q);s.edge(k-1,E[1]);s.edge(k-1,E[0]);if(s.sat||s.nodes>s.cap)break;}
 cout<<k<<' '<<q<<' '<<s.nodes<<' '<<s.sat<<' '<<(s.nodes>s.cap)<<endl;
}}

```

Three-hole independent verification completed: the full-path and split-path scans agree for K=24…36, with respective node counts [6780832,6935463,7020868,7064966,7076642,7079788,7080545,7080577,7080577,7080577,7080577,7080577,7080577], zero survivors and cutoffs. The split-path replay for K=22 and 23 with separate end-pair strata agreed with full path: K22 overlapping valid (first witness after 226714 nodes), disjoint impossible (4660665); K23 overlapping impossible (1346247) and disjoint impossible (5095023). Hence exact upper bounds strengthen to 21 edges when pairs share a high label and 20 edges when disjoint. The direct b3 certificate only needs 23, deliberately allowing conservative extra profiles and relying on neither sharper boundary. Run this alternative short driver in either source for the tighter boundary:
```cpp
int main(){
for(int q=3;q<=3;q++)for(int k=22;k<=23;k++)for(int kind=0;kind<2;kind++){
 Solver s;s.cap=30000000; for(int i=1;i<k;i++)s.edge(i-1,i);
 s.edge(0,36);s.edge(0,37);
 auto go=[&](auto&& go,int i,int next,int rem)->void {
  if(!s.count())return;if(i==k-1){s.sat=true;return;}
  for(int j=36;j<=min(40,next);j++)if(s.ok(i,j)){
   s.edge(i,j);go(go,i+1,max(next,j+1),rem);s.edge(i,j);if(s.sat||s.nodes>s.cap)return;
  }
  if(rem)go(go,i+1,next,rem-1);
 };
 for(auto E:vector<array<int,3>>{kind==0?array<int,3>{36,38,39}:array<int,3>{38,39,40}}){s.edge(k-1,E[0]);s.edge(k-1,E[1]);go(go,1,E[2],q);s.edge(k-1,E[1]);s.edge(k-1,E[0]);if(s.sat||s.nodes>s.cap)break;}
 cout<<k<<' '<<q<<' '<<kind<<' '<<s.nodes<<' '<<s.sat<<' '<<(s.nodes>s.cap)<<endl;
}}

```

Final independent b3 result: 10,396 tuples fully closed in each replay. A 175,748,596 labeling nodes (max 48,974); B 221,516,936 (max 46,728). Both zero survivors and cutoffs. The tuple lists and closure flags are identical. H=5 equality forest therefore must have exactly four branch vertices, before applying the four-branch tests in the main section. Exact hashes and grouped counts by longest cross-path length follow.
```
ac20d4b13ae91acff16dfe252a321c94632c54b67dba98f9f5088dded90d3d3f  b3.cpp
93088320c28424191313c4abc0ae891d45ef82da6c947f09ad5a9d4d69be9763  b3.out
e55faea5d5a0f0163c390c67f77c2ca5fb60cad1730eafdfabd56dbc48ce0254  b3_alt.cpp
04b5a380b50f4aceaa8d53ce153e3ce1821c39f80c4f9cbc6383ee201e3c6dba  b3_alt.out
b3.out
13 1 31188 31188
14 14 343520 32876
15 44 1016204 41112
16 131 2840190 44784
17 257 5406774 44560
18 506 9878892 48974
19 800 14848870 34966
20 1274 22357402 29528
21 1785 30165556 25718
22 2478 40300918 23256
23 3106 48559082 22672
b3_alt.out
13 1 21410 21410
14 14 299916 21508
15 44 927908 21588
16 131 2707394 26776
17 257 5290098 27896
18 506 10345528 28766
19 800 16593764 34450
20 1274 26698862 36210
21 1785 38199000 42130
22 2478 53394596 42130
23 3106 67038460 46728
```


### One- and two-hole path driver
Replace `main()` in either three-branch source with the following driver. Every tested path completes with zero survivors and no guard hit.
```cpp
int main(){
for (auto [k,q]:vector<pair<int,int>>{{17,1},{18,1},{19,1},{20,1},{21,1},{22,1},{20,2},{21,2},{22,2},{23,2},{24,2},{25,2}}){
 Solver s;s.cap=3000000; for(int i=1;i<k;i++)s.edge(i-1,i);
 s.edge(0,36);s.edge(0,37);
 auto go=[&](auto&& go,int i,int next,int rem)->void {
  if(!s.count())return;if(i==k-1){s.sat=true;return;}
  for(int j=36;j<=min(40,next);j++)if(s.ok(i,j)){
   s.edge(i,j);go(go,i+1,max(next,j+1),rem);s.edge(i,j);if(s.sat||s.nodes>s.cap)return;
  }
  if(rem)go(go,i+1,next,rem-1);
 };
 for(auto E:vector<array<int,3>>{{36,38,39},{38,39,40}}){s.edge(k-1,E[0]);s.edge(k-1,E[1]);go(go,1,E[2],q);s.edge(k-1,E[1]);s.edge(k-1,E[0]);if(s.sat||s.nodes>s.cap)break;}
 cout<<k<<' '<<q<<' '<<s.nodes<<' '<<s.sat<<' '<<(s.nodes>s.cap)<<endl;
}}
```
