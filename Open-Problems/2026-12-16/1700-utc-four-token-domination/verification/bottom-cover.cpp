#include <algorithm>
#include <array>
#include <cassert>
#include <functional>
#include <iostream>
#include <map>
#include <vector>
#include <set>
using namespace std;
struct Row{int a,f,p,r;long long cnt[3]={};};
 
using u64=unsigned long long;using u128=__uint128_t;
u64 canon(u64 mask,const vector<array<int,2>>& pairs,int Ix[9][9]){
  int d[9]={};vector<array<int,2>> A;
  for(int j=0;j<36;j++)if(mask>>j&1){auto e=pairs[j];d[e[0]]++;d[e[1]]++;A.push_back(e);}
  array<int,9> p{0,1,2,3,4,5,6,7,8};
  sort(p.begin(),p.end(),[&](int a,int b){return d[a]!=d[b]?d[a]<d[b]:a<b;});
  auto comp=[&](int u,int v){return d[u]!=d[v]?d[u]<d[v]:u<v;};
  u64 best=1ULL<<36;
  auto go=[&](auto&&self,int s)->void{
    if(s==9){int inv[9];for(int i=0;i<9;i++)inv[p[i]]=i;u64 z=0;for(auto e:A)z|=1ULL<<Ix[inv[e[0]]][inv[e[1]]];best=min(best,z);return;}
    int t=s+1;while(t<9&&d[p[t]]==d[p[s]])t++;
    do{self(self,t);}while(next_permutation(p.begin()+s,p.begin()+t));
  };
  go(go,0);return best;
}
int cover(u64 p,int k,const vector<u64>& T,const vector<u64>& Q,long long& nodes){
  vector<u128> opt; u128 full=0;for(int j=0;j<(int)T.size();j++)if(!(p&T[j]))full|=(u128)1<<j;
  for(auto q:Q){u128 u=0;for(int j=0;j<(int)T.size();j++)if((full>>j&1)&&((T[j]&q)==T[j]))u|=(u128)1<<j;if(u)opt.push_back(u);}
  auto count=[](u128 v){return __builtin_popcountll((u64)v)+__builtin_popcountll((u64)(v>>64));};
  auto go=[&](auto&&self,u128 u,int rem)->int{
    if(++nodes>200000)return 2;
    if(!u)return 1;if(rem<=0)return 0;
    int n=count(u);if(n>4*rem)return 0;int b=max(1,n-4*(rem-1));
    vector<u128> best(200);for(int j=0;j<(int)T.size();j++)if(u>>j&1){vector<u128> a;
      for(auto x:opt)if((x>>j&1)&&count(u&x)>=b)a.push_back(x);
      if(a.size()<best.size())best=move(a);if(best.empty())return 0;
    }
    sort(best.begin(),best.end(),[&](u128 a,u128 b){return count(a&u)>count(b&u);});
    for(auto x:best){int v=self(self,u&~x,rem-1);if(v)return v;}
    return 0;
  };
  return go(go,full,k);
}

int main(int argc,char** argv){
 int cap=argc>1?atoi(argv[1]):40;vector<Row> R;
 for(int p=0;p<=cap;p++)for(int a=0;a+p<=cap;a++)for(int f=0;f+a+p<=cap;f++){
  if(6*f+5*a<180||a+f<30||3*f<36-p|| (6*f+a-126)*2<max(0,3*f-36))continue;
  for(int r=0;r<=f&&a+f+p+r<=cap;r++)if(4*a+r>=84-7*p&&p+2*a+r>=16&&a+r+4*p>=25&&
      (4*a+r)*27>=(36-p)*(63-4*p)&&(!(p>=12&&p<=15)||4*a+r>=4*(16-p)))R.push_back({a,f,p,r});
 }
 vector<array<int,2>> pairs;int Ix[9][9]={};
 for(int j=1;j<9;j++)for(int i=0;i<j;i++){Ix[i][j]=Ix[j][i]=pairs.size();pairs.push_back({i,j});}
 vector<unsigned long long>T;
 for(int i=0;i<9;i++)for(int j=i+1;j<9;j++)for(int k=j+1;k<9;k++)T.push_back((1ULL<<Ix[i][j])|(1ULL<<Ix[i][k])|(1ULL<<Ix[j][k]));
 vector<u64> U;for(int i=0;i<9;i++)for(int j=i+1;j<9;j++)for(int k=j+1;k<9;k++)for(int l=k+1;l<9;l++){u64 m=0;for(int a:{i,j,k,l})for(int b:{i,j,k,l})if(a<b)m|=1ULL<<Ix[a][b];U.push_back(m);}
 set<pair<int,u64>> shapes;
 for(int p=0;p<=cap;p++){
  vector<Row*> Q;for(auto&r:R)if(r.p==p)Q.push_back(&r);if(Q.empty())continue;
  long long visits=0;
  auto go=[&](auto&& self,int start,int d,unsigned long long P)->void{
   if(d){for(int i=start;i+d<=36;i++)self(self,i+1,d-1,P|(1ULL<<i));return;}
   visits++;
   int tri=0, PC[36]={};for(auto u:T)if(!(P&u)){
     tri++;for(;u;u&=u-1)PC[__builtin_ctzll(u)]++;
   }
   int C=0,vc[9]={},deg[9]={};
   for(int i=0;i<36;i++)if(!(P>>i&1)){int c=(PC[i]+1)/2;C+=c;for(int u:pairs[i]){vc[u]+=c;deg[u]++;}}
   int v=0,floorF=0;for(int i=0;i<9;i++){v+=(vc[i]+2)/3;floorF+=(deg[i]+1)/2;}
   for(auto r:Q){if(4*r->a+r->r<tri)continue;r->cnt[0]++;
     if(6*r->a+3*r->r<C||4*r->a+3*r->r<v||3*r->f<floorF)continue;r->cnt[1]++;
     if(r->r==0&&4*r->a==tri&&2*C>3*tri)continue;r->cnt[2]++;if(!r->r)shapes.insert({r->a,canon(P,pairs,Ix)});
   }
  };
  p?go(go,1,p-1,1):go(go,0,0,0);
  cout<<"p "<<p<<" "<<visits<<"\n";
 }
 for(auto [a,p]:shapes){long long nodes=0;int r=cover(p,a,T,U,nodes);cout<<"cover "<<a<<" "<<p<<" "<<r<<" "<<nodes<<endl;}
 for(auto r:R)cout<<r.a<<" "<<r.f<<" "<<r.p<<" "<<r.r<<" "<<r.cnt[0]<<" "<<r.cnt[1]<<" "<<r.cnt[2]<<"\n";
}