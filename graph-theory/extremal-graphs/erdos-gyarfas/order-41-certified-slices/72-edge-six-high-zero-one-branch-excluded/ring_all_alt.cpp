#include <algorithm>
#include <array>
#include <vector>
#include <cstdint>
#include <iostream>
using namespace std;
struct Ring{
 uint64_t A[42]={}; int k, h=6;
 long long nodes=0,pre=0,final=0,cap=100000000;
 void edge(int a,int b){A[a]^=1ull<<b;A[b]^=1ull<<a;}
 bool join(int a,int b,int len){
  vector<pair<int,uint64_t>> front;
  auto gen=[&](auto&& rec,int v,int r,uint64_t mask)->void{
   if(!r){front.emplace_back(v,mask);return;}
   uint64_t cand=A[v]&~mask&~(1ull<<b);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;rec(rec,u,r-1,mask|(1ull<<u));}
  };
  auto scan=[&](auto&& rec,int v,int r,uint64_t mask)->bool{
   if(!r){for(auto [w,x]:front)if(w==v&&(x&mask)==(1ull<<v))return true;return false;}
   uint64_t cand=A[v]&~mask&~(1ull<<a);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;if(rec(rec,u,r-1,mask|(1ull<<u)))return true;}
   return false;
  };
  gen(gen,a,len/2,1ull<<a);return scan(scan,b,(len+1)/2,1ull<<b);
 }
 bool bad(){
  for(int s=0;s<k+h;s++){
   auto walk=[&](auto&& rec,int v,int d,uint64_t mask)->bool{
    if((d==15||d==31)&&(A[v]>>s&1))return true;
    if(d==31||(k+h<32&&d==15))return false;
    uint64_t C=A[v]&~mask&~((1ull<<(s+1))-1);
    while(C){int u=__builtin_ctzll(C);C&=C-1;if(rec(rec,u,d+1,mask|(1ull<<u)))return true;}
    return false;
   };
   if(walk(walk,s,0,1ull<<s))return true;
  }
  return false;
 }
 void go(int i,int next,int rem){
  if(++nodes>cap)return;
  if(i==k){pre++;final+=!bad();return;}
  for(int b=k;b<=min(k+h-1,next);b++){
   if(A[b]&&(join(i,b,3)||join(i,b,7)))continue;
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
