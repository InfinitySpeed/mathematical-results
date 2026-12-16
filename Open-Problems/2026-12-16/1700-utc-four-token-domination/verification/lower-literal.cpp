#include <algorithm>
#include <array>
#include <cassert>
#include <functional>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
struct Row{int a,f,p,r;long long cnt[3]={};};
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
     if(r->r==0&&4*r->a==tri&&2*C>3*tri)continue;r->cnt[2]++;
   }
  };
  p?go(go,1,p-1,1):go(go,0,0,0);
  cout<<"p "<<p<<" "<<visits<<"\n";
 }
 for(auto r:R)cout<<r.a<<" "<<r.f<<" "<<r.p<<" "<<r.r<<" "<<r.cnt[0]<<" "<<r.cnt[1]<<" "<<r.cnt[2]<<"\n";
}