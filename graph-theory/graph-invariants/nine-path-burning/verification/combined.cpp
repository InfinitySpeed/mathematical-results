#include <cstdio>
#include <vector>
#include <algorithm>
#include <cstdint>
#include <cstdlib>
#include <cassert>
#include <bitset>
using U=uint64_t;
struct Exact{
 int m,K=9,L,H;U ALL;
 std::vector<std::vector<std::vector<U>>> masks;
 int a[9], b[9];U res[9];
 long long nodes=0;int maxnodes=0,ticks=0;
 Exact(int m,int L,int H,int lim):m(m),L(L),H(H),ALL((1ull<<m)-1),masks(H+1,std::vector<std::vector<U>>(m+1)),maxnodes(lim){build(m-1,0,0ull,0);}
 void build(int j,int s,U B,int t){
  if(s>=L)masks[s][t].push_back(B);
  for(int i=j;i>=0;--i) if(s+2*i+1<=H)build(i-1,s+2*i+1,B|(1ull<<i),t+1);
 }
 int exact(int A,U U0){
  nodes++;if(++ticks>maxnodes&&maxnodes)return -1;
  if((A&(A-1))==0){int i=__builtin_ctz(A),s=0;for(U u=U0;u;u&=u-1)s+=2*__builtin_ctzll(u)+1;if(s==a[i]&&__builtin_popcountll(U0)==b[i]){res[i]=U0;return 1;}return 0;}
  unsigned best=~0u;int p=-1;std::vector<U> final;
  for(int z=A;z;z&=z-1){
    const int i=__builtin_ctz(z);
    std::vector<U> part;
    unsigned sz=0;
    for(U B:masks[a[i]][b[i]])if((B&U0)==B){
       if(++sz>=best)break;
       part.push_back(B);
    }
    if(!sz)return 0;
    if(sz<best){best=sz;p=i;final=std::move(part);}
  }
  for(U B:final){res[p]=B;int q=exact(A^(1<<p),U0^B);if(q)return q;}
  return 0;
 }
 int profiles(int i,int to){
  if(i==K)return to==0?exact(511,ALL):0;
  bool pending=false;
  for(int e=0;e<=to;e+=2){
    b[i]+=e;
    if(!masks[a[i]][b[i]].empty()){
      int q=profiles(i+1,to-e);if(q==1)return 1;if(q<0)pending=true;
    }
    b[i]-=e;
  }
  return pending?-1:0;
 }
 int solve(){
   int left=m;for(int i=0;i<K;i++){
     b[i]=1;while(b[i]<=m&&masks[a[i]][b[i]].empty())++b[i];if(b[i]>m)return 0;left-=b[i];
   }
   if(left<0||left%2)return 0;
   ticks=0;
   return profiles(0,left);
 }
 bool check(){
   U used=0;for(int i=0;i<K;i++){
     U B=res[i];if(used&B)return false;used|=B;int s=0;for(;B;B&=B-1)s+=2*__builtin_ctzll(B)+1;
     if(s!=a[i])return false;
   }
   return used==ALL;
 }
};

using namespace std;
using U=uint64_t;
struct Test {
 int m,L,H,K,how,cap;
 vector<vector<U>> options;
 vector<vector<vector<U>>> top;
 vector<int> B;
 int a[9], pa[9]={}; U answer[9], old[9]={}, ALL;
 long long certificates=0, reuse=0, visits=0, nt=0, nodes=0, covered=0, countbad=0, exactbad=0, timeout=0;
 int vnodes=0, cntPart=0; Exact alt; long long fallbacks=0;
 Test(int m_,int L_,int H_,int how_,int cap_,int K_=9):m(m_),L(L_),H(H_),K(K_),how(how_),cap(cap_),options(H+1),top(H+1, vector<vector<U>>(m)),B(H+1),ALL((1ull<<m)-1),alt(m,L,H,20000000){
  for(int s=L;s<=H;s++){int t=s%2?1:2;for(;t<=m&&t*(2*m-t)<s;t+=2){} B[s]=t;}
  build(m-1,0,0);
 }
 void build(int j,int s,U b){
  if(s>=L){options[s].push_back(b);top[s][63-__builtin_clzll(b)].push_back(b);}
  for(int i=j;i>=0;--i) if(s+2*i+1<=H) build(i-1,s+2*i+1,b|(1ull<<i));
 }
 int go(int A,U u){
   nodes++; if(++vnodes>cap&&cap)return -1;
   if(!(A&(A-1))){answer[__builtin_ctz(A)]=u;return 1;}
   int p=-1;unsigned cnt=~0u;
   if(how==1){
      int nec=0; for(int z=A;z;z&=z-1){int i=__builtin_ctz(z);
        unsigned len=options[a[i]].size(); if(len<cnt){p=i;cnt=len;}
        nec+=B[a[i]];
      }
      if(nec>__builtin_popcountll(u))return 0;
      for(U b:options[a[p]]) if((b&u)==b){answer[p]=b;int f=go(A^(1<<p),u^b);if(f)return f;}
   }else{
      int q=63-__builtin_clzll(u), last=-1, nec=0;
      for(int z=A;z;z&=z-1)nec+=B[a[__builtin_ctz(z)]];
      if(nec>__builtin_popcountll(u))return 0;
      for(int i=K-1;i>=0;--i)if((A>>i&1)&&a[i]!=last){
         last=a[i];
         for(U b:top[a[i]][q])if((b&u)==b){answer[i]=b;int f=go(A^(1<<i),u^b);if(f)return f;}
      }
   }
   return 0;
 }
 bool check(){
   U used=0;for(int i=0;i<K;i++){
    U b=answer[i];if(used&b)return false;used|=b;int s=0;for(;b;b&=b-1)s+=2*__builtin_ctzll(b)+1;
    if(s!=a[i])return false;
   }
   return used==ALL;
 }
 void leaf(int sumB){
   nt++;
   if(sumB>m){countbad++;return;}
   vnodes=0;
   int q=0, A=(1<<K)-1, used=0; U u=ALL;
   for(int i=0;i<K;i++)for(int j=0;j<K;j++)if(!(used>>j&1)&&a[i]==pa[j]){
      answer[i]=old[j];u^=old[j];A^=1<<i;used|=1<<j;break;
   }
   if(!A)q=1;
   else if(vnodes=0,used)q=go(A,u);
   if(q!=1){vnodes=0;q=go((1<<K)-1,ALL);}

   if(q<0){fallbacks++;for(int i=0;i<K;i++)alt.a[i]=a[i];q=alt.solve();if(q==1){if(!alt.check())abort();for(int i=0;i<K;i++)answer[i]=alt.res[i];}}
   if(q<0){timeout++; for(int i=0;i<K;i++)fprintf(stderr,"%d%c",a[i],i+1==K?'\n':' ');return;}
   if(q==0){if(!exactbad){fprintf(stderr,"first counter ");for(int j=0;j<K;j++)fprintf(stderr,"%d ",a[j]);fputs("\n",stderr);} exactbad++;return;}
   if(!check())abort();
   covered++;
   for(int i=0;i<K;i++){pa[i]=a[i];old[i]=answer[i];}
 }
 void tail(int q,int S,int sumB){
   int l=max(q,S-H), h=min(H,S/2);
   std::bitset<256> ok;
   for(int x=l;x<=h;x++){
      int y=S-x;
      a[K-2]=x; a[K-1]=y;
      if(ok[x]){if(sumB+B[x]+B[y]>m)abort();nt++;covered++;reuse++;continue;}
      auto was=covered;
      leaf(sumB+B[x]+B[y]);
      if(covered==was)continue;
      U free=ALL;
      for(int i=0;i<K-2;i++){if((free&answer[i])!=answer[i])abort();free^=answer[i];}
      int checkS=0;
      std::bitset<256> dp;dp.set(0);
      for(U u=free;u;u&=u-1){int w=2*__builtin_ctzll(u)+1; checkS+=w;dp|=dp<<w;}
      if(checkS!=S || !dp[x])abort();
      ok|=dp;
      certificates++;
   }
 }
 void gen(int i,int q,int S,int sumB){
   if(i==K-2){tail(q,S,sumB);return;}
   if(i==K){leaf(sumB);return;}
   int l=K-i;
   for(int x=max(q,S-(l-1)*H);x<=min(H,S/l);x++){a[i]=x;gen(i+1,x,S-x,sumB+B[x]);}
 }
 void run(){
   gen(0,L,m*m,0); printf("%d %d %d %d %lld %lld %lld %lld %lld %lld %lld %lld\n",m,L,H,how,nt,covered,countbad,exactbad,timeout,nodes,certificates,reuse);
 }
};
int main(int argc,char**argv){
   Test t(atoi(argv[1]),atoi(argv[2]),atoi(argv[3]),atoi(argv[4]),atoi(argv[5]));
   if(argc==7){int x=atoi(argv[6]);t.a[0]=x;t.gen(1,x,t.m*t.m-x,t.B[x]); printf("%d %d %d %d %lld %lld %lld %lld %lld %lld %lld %lld\n",t.m,x,t.H,t.how,t.nt,t.covered,t.countbad,t.exactbad,t.timeout,t.nodes,t.certificates,t.reuse);fprintf(stderr,"fallbacks %lld\n",t.fallbacks);}
   else t.run();}

