#ifndef CONWAY_AXIS_HPP
#define CONWAY_AXIS_HPP
#include <array>
#include <cstdint>
#include <algorithm>
#include <stdexcept>
#include <map>
#include <vector>
namespace ax {
using namespace std;
struct Table {
 array<int,22> counts{}, labels{}, old{}, oldLabels{}, admissible{}, admissibleLabels{};
 vector<int> reps;
 static int rank(int m,const vector<pair<int,int>>& e){
  int links[7]={};for(size_t i=0;i<e.size();i++)if(m>>i&1){
   auto [u,v]=e[i];links[u]|=1<<v;links[v]|=1<<u;
  }
  int colour[7]={},bip=0;
  for(int root=0;root<7;root++)if(!colour[root]){
   int q[7]={root},n=1;bool ok=true;colour[root]=1;
   for(int i=0;i<n;i++){int u=q[i];for(int z=links[u];z;z&=z-1){
    int v=__builtin_ctz(unsigned(z));
    if(!colour[v]){colour[v]=-colour[u];q[n++]=v;}
    else if(colour[v]==colour[u])ok=false;
   }}bip+=ok;
  }return 7-bip;
 }
 static int classification(int m,const vector<pair<int,int>>& e){
  int deg[7]={};
  for(size_t i=0;i<e.size();i++)if(m>>i&1){deg[e[i].first]++;deg[e[i].second]++;}
  if(__builtin_popcount(unsigned(m))>15||count(deg,deg+7,6)>2)return 0;
  int F=((1<<21)-1)^m,r=rank(F,e);
  for(int a=F;a;a&=a-1)if(rank(F^(a&-a),e)<r)return 0;
  // A 1-D nullspace forces opposite coefficient signs on incident
  // missing edges; therefore the support is a single even cycle.
  // C4 and C6 are already excluded by the local geometric proof.
  return __builtin_popcount(unsigned(F))-r==1?1:2;
 }
 explicit Table(bool filters){
  vector<pair<int,int>> e;int id[7][7]={};
  for(int i=0;i<7;i++)for(int j=i+1;j<7;j++){
   id[i][j]=id[j][i]=int(e.size());e.emplace_back(i,j);}
  array<array<array<int,128>,3>,6> move{};
  for(int a=0;a<6;a++)for(int b=0;b<3;b++)
   for(int z=0;z<128;z++)for(int t=0;t<7;t++)if(z>>t&1){
    auto [i,j]=e[7*b+t];if(i==a)i++;else if(i==a+1)i--;if(j==a)j++;else if(j==a+1)j--;
    move[a][b][z]|=1<<id[i][j];
   }
  vector<uint8_t> seen(1<<21);vector<int> q;q.reserve(5040);
  for(int m=0;m<(1<<21);m++)if(!seen[m]){
   seen[m]=1;q.clear();q.push_back(m);int canon=(m&1)?m:(1<<21);
   for(size_t i=0;i<q.size();i++){
    int z=q[i];for(int a=0;a<6;a++){
     int p=move[a][0][z&127]|move[a][1][z>>7&127]|move[a][2][z>>14];
     if(!seen[p]){seen[p]=1;q.push_back(p);if(p&1)canon=min(canon,p);}
    }
   }
   if(!m)canon=0;
   if(canon==(1<<21))throw runtime_error("missing orbit representative");
   int c=__builtin_popcount(unsigned(m));counts[c]++;labels[c]+=int(q.size());
   int ok=classification(m,e);
   if(ok){old[c]++;oldLabels[c]+=int(q.size());}
   if(ok==2){admissible[c]++;admissibleLabels[c]+=int(q.size());}
   if(ok==2||!filters)reps.push_back(canon);
  }
  int ct=0,lt=0;for(int a:counts)ct+=a;for(int a:labels)lt+=a;
  if(ct!=1044||lt!=(1<<21))throw runtime_error("axis catalogue size");
 }
};
}
#endif
