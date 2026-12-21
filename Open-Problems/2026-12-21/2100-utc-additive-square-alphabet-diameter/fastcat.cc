#include <array>
#include <cstdint>
#include <iostream>
#include <vector>
#include <unordered_map>
#include <set>
#include <tuple>
using namespace std;
using Z=array<long long,4>;
struct Hash{size_t operator()(const Z &a) const {uint64_t h=1;for(auto v:a)h=h*1000003+v;return h;}};
struct R{Z v;int mask;};
long long mod(long long x,int d){x%=d;return x<0?x+d:x;}
struct Group{
 vector<R> elems;unordered_map<Z,vector<R>,Hash> table;
 Group(int d){int n;cin>>n;while(n--){R r;for(auto &u:r.v)cin>>u;cin>>r.mask;elems.push_back(r);Z k=r.v;for(auto &u:k)u=mod(u,d);table[k].push_back(r);}}
};
template<class T> void lift(const Z &z,const Group &a,const Group &b,const Group &c,int d,T consume){
for(auto &x:a.elems)for(auto &y:b.elems){
 Z raw,key;for(int i=0;i<4;i++){raw[i]=z[i]-x.v[i]+2*y.v[i]; key[i]=mod(raw[i],d);}
 auto p=c.table.find(key);if(p==c.table.end())continue;
 for(auto &r:p->second){Z v;for(int i=0;i<4;i++)v[i]=(raw[i]-r.v[i])/d;consume(v,x.mask,y.mask,r.mask);}
}}
Z adj(const Z &z,const Z &row){Z w{};for(int i=0;i<4;i++)for(int j=0;j<4;j++)w[i]+=z[(i+j)%4]*row[j];return w;}
int main(){
 ios::sync_with_stdio(false);cin.tie(nullptr);
 Group K(118560);vector<Group> J;for(int i=0;i<25;i++)J.emplace_back(135);
 int n;cin>>n;
 for(int index=0;index<n;index++){Z z;for(auto &x:z)cin>>x;
 set<tuple<Z,int,int,int>> mid;
 lift(adj(z,{-7549,7157,659,773}),K,K,K,118560,[&](Z v,int a,int b,int c){mid.emplace(v,min(a,c),b,max(a,c));});
 for(const auto &[z,a,b,c]:mid)lift(adj(z,{-1,17,-10,-1}),J[a],J[b],J[c],135,[&](Z v,int x,int y,int z){cout<<index<<' '<<v[0]+v[1]+v[2]+v[3]<<' '<<v[1]<<' '<<v[3]<<' '<<mod(v[2],11)<<' '<<x<<' '<<y<<' '<<z<<'\n';});
 }
}
