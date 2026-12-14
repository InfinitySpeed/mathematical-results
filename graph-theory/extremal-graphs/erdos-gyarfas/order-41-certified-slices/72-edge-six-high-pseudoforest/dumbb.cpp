#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
using namespace std;
struct Ring {
 uint64_t A[42]={}; int k,h,extra; unsigned long long nodes=0, pre=0, solution=0; bool cap=false; int label[42]; bool backward=false; uint64_t limit=150000000;
 void edge(int a,int b){A[a]^=1ull<<b; A[b]^=1ull<<a;}
 bool path(int a,int b,int len,uint64_t used){
   if(len==1) return A[a]>>b&1;
   uint64_t cand=A[a]&~used&~(1ull<<b);
   for(;cand;cand&=cand-1){int v=__builtin_ctzll(cand);if(path(v,b,len-1,used|(1ull<<v)))return true;}
   return false;
 }
 bool join(int a,int b,int n){
   vector<uint64_t> f[42];
   auto go=[&](auto&& self,int u,int d,uint64_t S)->void {
     if(!d){f[u].push_back(S);return;}
     for(uint64_t z=A[u]&~S&~(1ull<<b);z;z&=z-1){int v=__builtin_ctzll(z);self(self,v,d-1,S|(1ull<<v));}
   };
   auto check=[&](auto&& self,int u,int d,uint64_t S)->bool {
     if(!d){for(auto x:f[u])if((S&x)==(1ull<<u))return true;return false;}
     for(uint64_t z=A[u]&~S&~(1ull<<a);z;z&=z-1){int v=__builtin_ctzll(z);if(self(self,v,d-1,S|(1ull<<v)))return true;}
     return false;
   };
   go(go,a,n/2,1ull<<a);
   return check(check,b,(n+1)/2,1ull<<b);
 }
 bool valid(int i,int p){
   if(!A[p])return true;
   if(join(p,i,3)||join(i,p,7))return false;
   int alive=k;
   for(int z=k;z<k+h;z++)alive+=A[z]!=0;
   return alive<16||!path(p,i,15,1ull<<p);
 }
 bool c32(){
  if(k+h<32)return false;
  for(int s=0;s<k+h;s++){
   uint64_t x=A[s]&~((1ull<<(s+1))-1);
   for(;x;x&=x-1){int u=__builtin_ctzll(x);if(path(s,u,31,1ull<<s))return true;}
  }
  return false;
 }
 vector<int> W;
 void walk(int i,int nxt,int holes){
   if(cap||solution)return; if(++nodes>limit){cap=true;return;}
   if(i==(int)W.size()){
     pre++;if(!c32()){solution++;}return;
   }
   int p=W[i];
   for(int z=0;z<=nxt&&z<h;z++)if(valid(p,k+z)){
     label[p]=z;edge(p,k+z);walk(i+1,max(nxt,z+1),holes);edge(p,k+z);
   }
   if(holes){label[p]=-1;walk(i+1,nxt,holes-1);}
 }
};
int main(int argc,char**argv){
 int n=atoi(argv[1]);
 vector<int> L={3,5,6,7,9,10,11,12,13};
 for(int a:L)for(int b:L)if(b>=a&&a+b<=n){
  int w=n+1-a-b;Ring R; R.k=n;R.h=6;R.limit=3000000;
  R.label[0]=R.label[a]=-1;
  for(int j=0;j<a;j++)R.edge(j,(j+1)%a);
  for(int j=0;j<b;j++)R.edge(a+j,a+(j+1)%b);
  int x=0;
  for(int j=1;j<w;j++){R.edge(x,a+b+j-1);x=a+b+j-1;}
  R.edge(x,a);
  // Add ring vertices first; the bridge is already present.
  for(int i=a+b-1;i>a;i--)R.W.push_back(i);
  for(int i=a-1;i>0;i--)R.W.push_back(i);
  for(int i=n-1;i>=a+b;i--)R.W.push_back(i);
  R.walk(0,0,1);
  printf("%d %d %d %d %llu %llu %llu %d",n,a,b,w,R.nodes,R.pre,R.solution,R.cap);
  if(R.solution){printf(" :");for(int i=0;i<n;i++)printf(" %d",R.label[i]);}puts("");fflush(stdout);
 }
}
