#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
int main(){
 constexpr int n=7;
 std::array<std::array<int,n>,3*n> rank;
 std::array<int,3*n> depth;
 for(auto& row:rank)for(int j=0,v;j<n;j++){std::cin>>v;row[v]=j;}
 for(auto& d:depth)std::cin>>d;
 struct Trip{int a,b,c;int rb,rc,ra;};
 std::vector<Trip> triplesObserved;
 for(int a=0;a<n;a++)for(int b=0;b<n;b++)for(int c=0;c<n;c++){
   int rb=rank[a][b],rc=rank[n+b][c],ra=rank[2*n+c][a];
   if(rb<depth[a]&&rc<depth[n+b]&&ra<depth[2*n+c])triplesObserved.push_back({a,b,c,rb,rc,ra});
 }
 std::array<int,n> p,q,z,ar,br,cr;
 std::iota(p.begin(),p.end(),0);
 uint64_t count=0,unblocked=0;
 do{
   std::iota(q.begin(),q.end(),0);
   for(int a=0;a<n;a++)ar[a]=rank[a][p[a]];
   do{
     // In contrast to the native implementation, q maps B to C and its composition with p gives C to A.
     for(int b=0;b<n;b++)br[b]=rank[n+b][q[b]];
     for(int a=0;a<n;a++){int c=q[p[a]];cr[c]=rank[2*n+c][a];}
     bool hit=false;
     for(auto t:triplesObserved)if(t.rb<ar[t.a]&&t.rc<br[t.b]&&t.ra<cr[t.c]){hit=true;break;}
     ++count; if(!hit)++unblocked;
   }while(std::next_permutation(q.begin(),q.end()));
 }while(std::next_permutation(p.begin(),p.end()));
 std::cout<<"matchings="<<count<<" unblocked="<<unblocked<<" forced-blocker-types="<<triplesObserved.size()<<"\n";
 assert(count==25401600&&unblocked==0);
}
