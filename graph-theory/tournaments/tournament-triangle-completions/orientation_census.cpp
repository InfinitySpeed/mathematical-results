#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <random>
#include <set>
#include <utility>
#include <vector>
using namespace std;
using P=pair<int,int>;
int bitcount(unsigned m){return __builtin_popcount(m);}
vector<unsigned> comps(const vector<unsigned>&a,unsigned S){
 vector<unsigned> out;
 while(S){
  unsigned f=S&-S, C=f;S^=f;
  while(f){unsigned j=f&-f;f^=j;unsigned next=a[__builtin_ctz(j)]&S;S ^= next;f |= next;C|=next;}
  out.push_back(C);
 }
 return out;
}
bool bip(const vector<unsigned>&a,unsigned S){
 unsigned seen=0,plus=0;
 while(S&~seen){
   unsigned f=(S&~seen)&-(S&~seen);seen|=f;
   while(f){
    unsigned b=f&-f;f^=b;unsigned v=__builtin_ctz(b);
    unsigned old=a[v]&S&seen;
    if((plus&b ? old&plus : old&~plus))return false;
    unsigned q=a[v]&S&~seen;seen|=q;f|=q;
    if(!(plus&b))plus|=q;
   }
 }
 return true;
}
unsigned formula(const vector<unsigned>&a){
 unsigned F=(1u<<a.size())-1;unsigned ans=1;
 for(unsigned C:comps(a,F)){
  int n=bitcount(C);
  unsigned spec=0;
  if(n==1)spec=2;
  else{
   int low=0;
   bool cycle=true;
   for(unsigned q=C;q;q&=q-1){int d=bitcount(a[__builtin_ctz(q)]);cycle&=d==2;low+=(d==1);}
   if(cycle){for(int j=0;j<=n;j+=2)spec|=1u<<j;}
   else{
    int hi=0;
    for(unsigned q=C;;q=(q-1)&C){if(bitcount(q)>hi&&bip(a,q))hi=bitcount(q);if(!q)break;}
    bool gap=hi==n;
    if(gap)for(unsigned q=C;q;q&=q-1)if(comps(a,C^(q&-q)).size()>1){gap=false;break;}
    for(int j=low;j<=hi;j++)if(!(gap&&j==n-1))spec|=1u<<j;
   }
  }
  unsigned next=0;for(unsigned q=spec;q;q&=q-1)next|=ans<<__builtin_ctz(q);ans=next;
 }
 return ans;
}
unsigned direct(int n,const vector<P>&edges,const vector<unsigned>&adj){
 vector<int> out(n,0),deg(n);for(int i=0;i<n;i++)deg[i]=bitcount(adj[i]);
 unsigned seen=0;
 auto dfs=[&](auto&&self,int i)->void{
  if(i==(int)edges.size()){
   int z=0;for(int u=0;u<n;u++)z+=(out[u]==0||out[u]==deg[u]);
   seen|=1u<<z;return;
  }
  auto[u,v]=edges[i];++out[u];self(self,i+1);--out[u];++out[v];self(self,i+1);--out[v];
 };
 dfs(dfs,0);return seen;
}
void check(int n,const vector<P>& edges){
 vector<unsigned> a(n,0);for(auto[u,v]:edges)a[u]|=1u<<v,a[v]|=1u<<u;
 unsigned x=direct(n,edges,a),y=formula(a);
 if(x!=y){
  cerr<<"Mismatch n="<<n<<" direct="<<x<<" predicted="<<y<<"\n";
  for(auto[u,v]:edges)cerr<<" "<<u<<","<<v;cerr<<"\n";
  abort();
 }
}
int main(){
 uint64_t all=0;
 for(int n=1;n<=6;n++){
  vector<P> E;for(int a=0;a<n;a++)for(int b=a+1;b<n;b++)E.push_back({a,b});
  uint64_t ori=0;
  for(unsigned z=0;z<(1u<<E.size());z++){
   vector<P> ed;for(unsigned q=z;q;q&=q-1)ed.push_back(E[__builtin_ctz(q)]);
   check(n,ed);ori+=1u<<ed.size();
  }
  all+=ori;cout<<"ORIENTATION "<<n<<" "<<(1u<<E.size())<<" "<<ori<<"\n";
 }
 cout<<"ORIENTATION-TOTAL "<<all<<"\n";
 mt19937 gen(87921);
 int big=0;
 for(int n=7;n<=11;n++)for(int j=0;j<20;j++){
  vector<P> E;for(int a=0;a<n;a++)for(int b=a+1;b<n;b++)E.push_back({a,b});
  shuffle(begin(E),end(E),gen);
  int m=n-1+gen()%max(2,17-n);
  E.resize(m);check(n,E);big++;
 }
 cout<<"LARGER "<<big<<"\n";
 vector<vector<int>> tab={{10},{7,10},{2},{1,3,5,6,7,8},{1,3,6,7},{1,3},{6},{5,6},{3,5,6,7,10},{6}};
 array<int,10> out{},in{};for(int i=0;i<10;i++)for(int j:tab[i])out[i]|=1<<(j-1),in[j-1]|=1<<i;
 vector<P> missing;for(int i=0;i<10;i++)for(int j=i+1;j<10;j++)if(!(out[i]>>j&1)&&!(out[j]>>i&1))missing.push_back({i,j});
 assert(missing.size()==20);array<int,121> H{};
 auto dfs=[&](auto&&self,int k)->void{
  if(k==20){
   int score=0;for(int i=0;i<10;i++)for(unsigned q=out[i];q;q&=q-1)score+=bitcount(out[__builtin_ctz(q)]&in[i]);
   assert(score%3==0);H[score/3]++;return;
  }
  auto[u,v]=missing[k];
  out[u]|=1<<v;in[v]|=1<<u;self(self,k+1);out[u]^=1<<v;in[v]^=1<<u;
  out[v]|=1<<u;in[u]|=1<<v;self(self,k+1);out[v]^=1<<u;in[u]^=1<<v;
 };
 dfs(dfs,0);cout<<"TABLE1";for(int i=0;i<=120;i++)if(H[i])cout<<" "<<i<<":"<<H[i];cout<<"\n";
}
