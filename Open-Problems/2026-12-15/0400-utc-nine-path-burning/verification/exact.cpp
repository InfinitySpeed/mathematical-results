#include <cstdio>
#include <vector>
#include <algorithm>
#include <cstdint>
#include <cstdlib>
#include <array>
using U=uint64_t;
struct Test{
 int m,K=9,L,H;U ALL;
 std::vector<std::vector<std::vector<U>>> masks;
 int a[9], b[9];U res[9];
 long long nodes=0;int maxnodes=0,ticks=0;
 Test(int m,int L,int H,int lim):m(m),L(L),H(H),ALL((1ull<<m)-1),masks(H+1,std::vector<std::vector<U>>(m+1)),maxnodes(lim){build(m-1,0,0ull,0);}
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
int main(int argc,char**argv){
   Test t(atoi(argv[1]),atoi(argv[2]),atoi(argv[3]),atoi(argv[4]));
   long long n=0,ok=0,bad=0,limit=0;
   while(scanf("%d",&t.a[0])==1){
      for(int i=1;i<9;i++) if(scanf("%d",&t.a[i])!=1)return 2;
      if(t.a[0]<t.L||t.a[8]>t.H)return 3;
      n++;int q=t.solve();
      if(q==1){if(!t.check())abort(); ok++;}
      if(q==0)bad++;
      if(q<0)limit++;
      if(q!=1){for(int i=0;i<9;i++)fprintf(stderr,"%d%c",t.a[i],i==8?'\n':' ');fprintf(stderr,"verdict %d nodes %d\n",q,t.ticks);}
   }
   printf("%d %d %d %lld %lld %lld %lld %lld\n",t.m,t.L,t.H,n,ok,bad,limit,t.nodes);
}
