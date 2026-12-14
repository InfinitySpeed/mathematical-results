#include <algorithm>
#include <cstdint>
#include <iostream>
using namespace std;
struct Ring{
 uint64_t A[42]={}; int k, h=6;
 long long nodes=0,pre=0,final=0,cap=100000000;
 void edge(int a,int b){A[a]^=1ull<<b;A[b]^=1ull<<a;}
 bool path(int a,int b,int len,uint64_t V){
  if(len==1)return A[a]>>b&1;
  uint64_t C=A[a]&~V&~(1ull<<b);
  while(C){int j=__builtin_ctzll(C);C&=C-1;if(path(j,b,len-1,V|(1ull<<j)))return true;}
  return false;
 }
 bool bad(){
  for(int a=0;a<k+h;a++){uint64_t C=A[a]&~((1ull<<(a+1))-1);while(C){
   int b=__builtin_ctzll(C);C&=C-1;
   if(path(a,b,15,1ull<<a)||(k+h>=32&&path(a,b,31,1ull<<a)))return true;
  }}
  return false;
 }
 void go(int i,int next,int rem){
  if(++nodes>cap)return;
  if(i==k){pre++;final+=!bad();return;}
  for(int b=k;b<=min(k+h-1,next);b++){
   if(A[b]&&(path(b,i,3,1ull<<b)||path(b,i,7,1ull<<b)))continue;
   edge(i,b);go(i+1,max(next,b+1),rem);edge(i,b);if(nodes>cap)return;
  }
  if(rem)go(i+1,next,rem-1);
 }
};
int main(){
 for(int q=0;q<2;q++)for(int k=3;k<=31;k++)if(k!=4&&k!=8&&k!=16){
  Ring Q;Q.k=k;for(int a=0;a<k;a++)Q.edge(a,(a+1)%k);
  if(!q)Q.go(0,k,0);else Q.go(1,k,0);
  cout<<q<<' '<<k<<' '<<Q.nodes<<' '<<Q.pre<<' '<<Q.final<<' '<<(Q.nodes>Q.cap)<<endl;
 }
}
