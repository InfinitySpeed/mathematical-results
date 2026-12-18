#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <set>
#include <numeric>
#include <random>
#include <vector>
using namespace std;
int main(int argc,char**argv){
 int n=atoi(argv[1]),g=atoi(argv[2]),N=5*n,K=(N-1)/4,r0=atoi(argv[3]),I=atoi(argv[4]);int st=atoi(argv[5]);
 mt19937 rng(r0); vector<int> O(N),S(n),D(n),x(K+1),f(n),bestS,bestD;
 int best=1e9;long long searched=0,repairCalls=0,repairNodes=0;
 using U=uint64_t;
 struct Mask{array<U,8> m{};void set(int i){m[i/64]|=(U(1)<<(i%64));}bool has(int i)const{return m[i/64]>>(i%64)&1;}bool intersects(const Mask&b)const{for(int i=0;i<8;i++)if(m[i]&b.m[i])return true;return false;}Mask meet(const Mask&b)const{Mask r;for(int i=0;i<8;i++)r.m[i]=m[i]|b.m[i];return r;}};
 if(N>512||K>127)return 2;
 struct Tile{int a,d,r;Mask M;};
 vector<Tile> tiles;vector<vector<int>> tIndex(K+1);
 for(int d=1;d<=K;d++){
  tIndex[d].resize(N-4*d);
  for(int a=0;a+4*d<N;a++){Mask m;for(int k=0;k<5;k++)m.set(a+k*d);tIndex[d][a]=tiles.size();tiles.push_back({a,d,d%5?-1:a%5,m});}
 }
 auto repair=[&](int release)->bool{
   repairCalls++;
   vector<int> js(n),fixed,sol; iota(js.begin(),js.end(),0);shuffle(js.begin(),js.end(),rng);
   if(repairCalls%3==0)stable_sort(js.begin(),js.end(),[&](int i,int j){return D[i]/6>D[j]/6;});
   Mask taken;array<int,5>b{};Mask used;
   auto legal=[&](const Tile &t,const Mask&A,const Mask&E,const array<int,5>&R){return !A.intersects(t.M)&&!E.has(t.d)&&(t.r<0||R[t.r]<g);};
   for(int j:js){
    if(int(fixed.size())>=n-release)break;int u=tIndex[D[j]][S[j]];const auto&t=tiles[u];
    if(!legal(t,taken,used,b))continue;
    Mask T=taken.meet(t.M),E=used;E.set(t.d);auto C=b;if(t.r>=0)C[t.r]++;
    Mask can;array<int,5> R{};int tot=0;
    for(const auto&w:tiles)if(legal(w,T,E,C)){can=can.meet(w.M);if(w.r>=0)R[w.r]++;tot++;}
    bool okay=true;for(int i=0;i<N;i++)if(!T.has(i)&&!can.has(i)){okay=false;break;}
    for(int r=0;r<5;r++)if(R[r]<g-C[r])okay=false;
    if(!okay)continue;
    fixed.push_back(u);taken=T;used=E;b=C;
   }
   int left=n-fixed.size();if(left>27)return false;
   vector<vector<int>> L(N+5);
   for(int u=0;u<int(tiles.size());u++){const auto&t=tiles[u];if(!legal(t,taken,used,b))continue;
    for(int k=0;k<5;k++)L[t.a+k*t.d].push_back(u);
    if(t.r>=0)L[N+t.r].push_back(u);
   }
   int seen=0;bool stop=false;
   auto run=[&](auto&&run,Mask A,Mask E,array<int,5> b,int l)->bool{
    if(++seen>42000){stop=true;return false;}if(!l){for(int x:b)if(x!=g)return false;return true;}
    vector<int> W;int bestk=100000;
    auto search=[&](int i){vector<int>Z;for(int j:L[i])if(legal(tiles[j],A,E,b)){Z.push_back(j);if(int(Z.size())>=bestk)break;}
      if(Z.empty())return false;if(int(Z.size())<bestk){bestk=Z.size();W.swap(Z);}return true;};
    for(int i=0;i<N;i++)if(!A.has(i)){if(!search(i))return false;if(bestk==1)break;}
    for(int i=0;i<5;i++)if(b[i]<g){if(!search(N+i))return false;if(bestk==1)break;}
    for(int j:W){const Tile&t=tiles[j];auto Q=E;Q.set(t.d);auto r=b;if(t.r>=0)r[t.r]++;
     sol.push_back(j);if(run(run,A.meet(t.M),Q,r,l-1))return true;sol.pop_back();if(stop)break;}
    return false;
   };
   bool okay=run(run,taken,used,b,left);repairNodes+=seen;
   if(okay){fixed.insert(fixed.end(),sol.begin(),sol.end());for(int j=0;j<n;j++){S[j]=tiles[fixed[j]].a;D[j]=tiles[fixed[j]].d;}}
   return okay;
 };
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
   if(cost>0&&cost<=best+1&&it%479==0&&repair(13+int(rng()%11)))cost=0;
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
 cout<<"OPEN "<<n<<" "<<g<<" "<<r0<<" "<<searched<<" "<<best<<" repairs "<<repairCalls<<" nodes "<<repairNodes<<endl;
}
