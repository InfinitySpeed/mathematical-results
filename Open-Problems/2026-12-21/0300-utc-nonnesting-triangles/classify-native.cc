#include <algorithm>
#include <array>
#include <bit>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <set>
#include <vector>
using namespace std;
struct Bits{
 static constexpr int K=6;
 array<uint64_t,K>a{};
 void set(int i){a[i/64]|=1ull<<(i%64);}
 void off(int i){a[i/64]&=~(1ull<<(i%64));}
 int first()const{for(int j=0;j<K;j++)if(a[j])return 64*j+countr_zero(a[j]);return -1;}
 Bits both(const Bits&b)const{Bits r;for(int j=0;j<K;j++)r.a[j]=a[j]&b.a[j];return r;}
 void remove(const Bits&b){for(int j=0;j<K;j++)a[j]&=~b.a[j];}
};
using Tri=array<int,3>;
bool bad(const Tri&a,const Tri&b,int n) {
 int apex=-1,c=0;for(int x:a)for(int y:b)if(x==y)apex=x,c++;
 if(c!=1)return false;
 array<int,2>x{},y{};int i=0,j=0;
 for(int u:a)if(u!=apex)x[i++]=(u+n-apex)%n;
 for(int v:b)if(v!=apex)y[j++]=(v+n-apex)%n;
 sort(x.begin(),x.end());sort(y.begin(),y.end());
 return (x[0]<y[0]&&y[1]<x[1])||(y[0]<x[0]&&x[1]<y[1]);
}
struct Search{
 vector<Tri>T;
 vector<Bits>compat;
 long long visits=0,cap;
 int n,goal;bool failed=false,tooMany=false;
 vector<int> selected;
 set<vector<Tri>> canon;
 void see(){
  vector<Tri> best;
  for(int s=0;s<n;s++)for(int d:{-1,1}){
    vector<Tri> seq;
    for(int i:selected){Tri t=T[i];for(int& x:t)x=(s+d*x+n)%n;sort(t.begin(),t.end());seq.push_back(t);}
    sort(seq.begin(),seq.end());
    if(best.empty()||seq<best)best=seq;
  }
  canon.insert(best);
 }
 void search(Bits p,int k) {
  if(++visits>cap){tooMany=true;return;}
  array<int,364> v{},D{};int m=0,c=0;
  Bits a=p;
  while(a.first()>=0){Bits l=a;c++;for(int q;(q=l.first())>=0;){
    v[m]=q;D[m++]=c;a.off(q);l.off(q);l.remove(compat[q]);
  }}
  while(m){--m;if(k+D[m]<goal)return;int q=v[m];selected.push_back(q);
   if(k+1==goal){see();selected.pop_back();p.off(q);continue;}
   search(p.both(compat[q]),k+1);if(failed||tooMany)return;selected.pop_back();p.off(q);
  }
 }
 void run(int num,long long limit){
  n=num;cap=limit;int best=(n*n)/4-1;goal=best;
  for(int a=0;a<n;a++)for(int b=a+1;b<n;b++)for(int c=b+1;c<n;c++)T.push_back({a,b,c});
  vector<pair<int,Tri>> order;
  for(auto a:T){int d=0;for(auto b:T)d+=bad(a,b,n);order.push_back({-d,a});}
  sort(order.begin(),order.end(),[](auto a,auto b){if(a.first!=b.first)return a.first>b.first;return a.second<b.second;});
  for(int i=0;i<int(T.size());i++)T[i]=order[i].second;
  Bits P;map<Tri,vector<int>> bins;
  vector<Tri> base;
  for(int i=0;i<int(T.size());i++){auto a=T[i];if(a[0]<((n+1)/2-1)&&a[1]>=((n+1)/2-1)&&a[2]==a[1]+1||a[0]>=((n+1)/2-1)&&a[1]==a[0]+1&&a[2]==a[1]+1)base.push_back(a);
   Tri k{a[1]-a[0],a[2]-a[1],a[0]+n-a[2]};sort(k.begin(),k.end());bins[k].push_back(i);
   P.set(i);Bits adj;for(int j=0;j<int(T.size());j++)if(i!=j&&!bad(a,T[j],n))adj.set(j);compat.push_back(adj);
  }
  assert(int(base.size())==best);
  for(unsigned i=0;i<base.size();i++)for(unsigned j=0;j<i;j++)assert(!bad(base[i],base[j],n));
  vector<vector<int>> orbit;for(auto [k,b]:bins)orbit.push_back(b);
  sort(orbit.begin(),orbit.end(),[](auto a,auto b){return a[0]>b[0];});
  for(auto O:orbit){int i=O[0];selected={i};search(P.both(compat[i]),1); if(failed||tooMany)break;for(int j:O)P.off(j);}
  cout<<n<<" lower="<<best<<" visits="<<visits<<" result="<<(failed?"counterexample":tooMany?"cap":"exact")<<endl;
  for(const auto& H:canon){cout<<"orbit";for(const auto&t:H)cout<<" "<<t[0]<<","<<t[1]<<","<<t[2];cout<<"\n";}
  if(failed)for(int i:selected){auto t=T[i];cout<<t[0]<<","<<t[1]<<","<<t[2]<<"\n";}
 }
};
int main(int argc,char**argv){for(int i=1;i<argc;i++){Search s;s.run(atoi(argv[i]),atoi(argv[i])==13?30000000:45000000);}}
