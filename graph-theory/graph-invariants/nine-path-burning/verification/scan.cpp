#include <cstdio>
#include <vector>
#include <algorithm>
#include <cstdint>
#include <cstdlib>
#include <cassert>
using namespace std;
using U=uint64_t;
struct Test {
 int m,L,H,K,how,cap;
 vector<vector<U>> options;
 vector<vector<vector<U>>> top;
 vector<int> B;
 int a[9]; U answer[9], ALL;
 long long visits=0, nt=0, nodes=0, covered=0, countbad=0, exactbad=0, timeout=0;
 int vnodes=0, cntPart=0;
 Test(int m_,int L_,int H_,int how_,int cap_,int K_=9):m(m_),L(L_),H(H_),K(K_),how(how_),cap(cap_),options(H+1),top(H+1, vector<vector<U>>(m)),B(H+1),ALL((1ull<<m)-1){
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
   vnodes=0;int q=go((1<<K)-1,ALL);
   if(q<0){timeout++;return;}
   if(q==0){if(!exactbad){fprintf(stderr,"first counter ");for(int j=0;j<K;j++)fprintf(stderr,"%d ",a[j]);fputs("\n",stderr);} exactbad++;return;}
   if(!check())abort();
   covered++;
 }
 void gen(int i,int q,int S,int sumB){
   if(i==K){leaf(sumB);return;}
   int l=K-i;
   for(int x=max(q,S-(l-1)*H);x<=min(H,S/l);x++){a[i]=x;gen(i+1,x,S-x,sumB+B[x]);}
 }
 void run(){
   gen(0,L,m*m,0); printf("%d %d %d %d %lld %lld %lld %lld %lld %lld\n",m,L,H,how,nt,covered,countbad,exactbad,timeout,nodes);
 }
};
int main(int argc,char**argv){Test t(atoi(argv[1]),atoi(argv[2]),atoi(argv[3]),atoi(argv[4]),atoi(argv[5]));t.run();}
