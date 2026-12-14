#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <tuple>
using namespace std;
struct Ring {
 uint64_t A[42]={}; int k,h,extra,third; unsigned long long nodes=0, pre=0, solution=0; bool cap=false; int label[42]; bool backward=false; uint64_t limit=150000000;
 void edge(int a,int b){A[a]^=1ull<<b; A[b]^=1ull<<a;}
 bool path(int a,int b,int len,uint64_t used){
   if(len==1) return A[a]>>b&1;
   uint64_t cand=A[a]&~used&~(1ull<<b);
   for(;cand;cand&=cand-1){int v=__builtin_ctzll(cand);if(path(v,b,len-1,used|(1ull<<v)))return true;}
   return false;
 }
 bool valid(int i,int p){
   if(!A[p])return true;
   int a=i,b=p;
   if(backward)swap(a,b);
   uint64_t bit=1ull<<a;
   if(path(a,b,3,bit)||path(a,b,7,bit))return false;
   int alive=k;
   for(int z=k;z<k+h;z++)alive+=A[z]!=0;
   return alive<16||!path(a,b,15,bit);
 }
 bool c32(){
  if(k+h<32)return false;
  for(int s=0;s<k+h;s++){
   uint64_t x=A[s]&~((1ull<<(s+1))-1);
   for(;x;x&=x-1){int u=__builtin_ctzll(x);if(path(s,u,31,1ull<<s))return true;}
  }
  return false;
 }
 void go(int i,int nxt){
   if(cap)return; if(++nodes>limit){cap=true;return;}
   if(i==k){ pre++;if(!c32()){solution++; if(solution==1){printf(" witness"); for(int j=0;j<k;j++)printf(" %d",label[j]); puts(""); fflush(stdout);}}return;}
   int p=backward?k-1-i:i;
   if(p==0||p==extra||p==third){label[p]=-1;go(i+1,nxt);return;}
   for(int z=0;z<=nxt&&z<h;z++)if(valid(p,k+z)){
     label[p]=z; edge(p,k+z);go(i+1,max(nxt,z+1));edge(p,k+z);
   }
 }
};
int main(int argc,char**argv){
 int k=atoi(argv[1]);int h=argc>=3?atoi(argv[2]):6;
 for(int d=1;d<k-1;d++)for(int e=d+1;e<k;e++){
   // Choose the start so the cyclic gap word is lexicographically minimal.
   if(make_tuple(d,e-d,k-e)>min(make_tuple(e-d,k-e,d),make_tuple(k-e,d,e-d)))continue;
   Ring a;a.k=k;a.h=h;a.extra=d;a.third=e;a.backward=argc>=4;
   for(int i=0;i<k;i++)a.edge(i,(i+1)%k);
   a.go(0,0);
   printf("%d %d %d %d %llu %llu %llu %d\n",k,h,d,e,a.nodes,a.pre,a.solution,a.cap);fflush(stdout);
 }
}
