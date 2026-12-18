#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <random>
#include <vector>
using namespace std;
int main(int argc,char**argv){
 int n=atoi(argv[1]),g=atoi(argv[2]),N=5*n,K=(N-1)/4,r0=atoi(argv[3]),I=atoi(argv[4]);int st=atoi(argv[5]);
 mt19937 rng(r0); vector<int> O(N),S(n),D(n),x(K+1),f(n),bestS,bestD;
 int best=1e9;long long searched=0;
 for(int i=0;i<n;i++)f[i]=i<5*g?i%5:-1;
 for(int run=0;run<st;run++){
  fill(O.begin(),O.end(),0);fill(x.begin(),x.end(),0);int cost=0;
  vector<int> ord(n);iota(ord.begin(),ord.end(),0);shuffle(ord.begin(),ord.end(),rng);
  stable_sort(ord.begin(),ord.end(),[&](int i,int j){return (f[i]>=0)>(f[j]>=0);});
  auto val=[&](int a,int d){int val=0;for(int k=0;k<5;k++)val+=O[a+k*d];return val;};
  auto add=[&](int a,int d,int t){for(int k=0;k<5;k++)O[a+k*d]+=t;};
  auto valid=[&](int d,int j){return !x[d] && (d%5==0)==(f[j]>=0);};
  auto options=[&](int j,int orig,bool full){vector<int>P;
   if(orig)P.push_back(orig);for(int d=1;d<=K;d++)if(d!=orig&&valid(d,j)&&(full||rng()%5==0))P.push_back(d);return P;};
  for(int j:ord){
   int v0=1000,aa=-1,dd=-1,c=0;
   if(run%3==0&&!bestD.empty()&&rng()%100<66&&valid(bestD[j],j)){aa=bestS[j];dd=bestD[j];v0=val(aa,dd);}
   if(dd<0)for(int d:options(j,0,true))for(int a=max(0,f[j]);a+4*d<N;a+=(f[j]>=0?5:1)){
    int v=val(a,d)+(rng()%100<6?1:0);if(v<v0){v0=v;aa=a;dd=d;c=1;}else if(v==v0&&rng()%++c==0){aa=a;dd=d;}
   }
   if(dd<0)abort();D[j]=dd;S[j]=aa;x[dd]=1;cost+=val(aa,dd);add(aa,dd,1);
  }
  for(int it=0;it<I;it++){
   ++searched;
   if(cost<best){best=cost;bestD=D;bestS=S;}
   if(!cost){cout<<"SAT "<<n<<" "<<g<<" "<<r0<<" "<<searched;
    for(int j=0;j<n;j++)cout<<" "<<S[j]<<":"<<D[j];cout<<endl;return 0;}
   int j=rng()%n,m=val(S[j],D[j])-5;
   for(int q=0;q<7;q++){int k=rng()%n,v=val(S[k],D[k])-5;if(v>m){j=k;m=v;}}
   if(rng()%100<5)j=rng()%n;
   const int d0=D[j],s0=S[j];x[d0]=0;add(s0,d0,-1);int old=val(s0,d0),v0=old,aa=s0,dd=d0,c=0;
   auto opts=options(j,d0,it%5==0);
   int phase=100*it/I;bool jump=int(rng()%100)<(phase<40?8:phase<70?4:1);
   if(jump){int d=opts[rng()%opts.size()],low=max(0,f[j]),step=f[j]>=0?5:1,M=N-1-4*d;
    if(M>=low){dd=d;aa=low+step*(rng()%((M-low)/step+1));v0=val(aa,dd);}}
   else for(int d:opts)for(int a=max(0,f[j]);a+4*d<N;a+=(f[j]>=0?5:1)){
    if(a==s0&&d==d0)continue;int v=val(a,d);
    if(v<v0||(!c&&v==v0)){dd=d;aa=a;v0=v;c=1;}else if(v==v0&&rng()%++c==0){dd=d;aa=a;}
   }
   x[dd]=1;add(aa,dd,1);D[j]=dd;S[j]=aa;cost+=v0-old;
  }
 }
 cout<<"OPEN "<<n<<" "<<g<<" "<<r0<<" "<<searched<<" "<<best<<endl;
}
