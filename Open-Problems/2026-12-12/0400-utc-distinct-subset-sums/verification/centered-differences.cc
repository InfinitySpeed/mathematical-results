#include <array>
#include <algorithm>
#include <cstdint>
#include <cstdlib>
#include <iostream>
using namespace std;
using U=uint64_t;
static const int Z=128, L=2*Z+1, B=12;
using A=array<U,L>; using C=array<U,B>;
static constexpr array<int,11> S={285,433,510,550,570,581,587,590,592,593,594};
int cap,r,k;size_t coreCount=0;uint64_t total=0; C all{};
inline U read(const A& D,int x){
 int j=x/64,s=x%64;
 return (D[j]>>s)|(s?D[j+1]<<(64-s):0);
}
A add(const A& D,int x,int d){
 A E{};
 const int end=(d+x+63)/64; 
 for(int i=Z-end;i<=Z+end;i++)E[i]=D[i]|read(D,i*64+x)|read(D,i*64-x);
 return E;
}
uint64_t run(const A& D,const C& H,int left,int d){
 uint64_t count=0;
 if(left==1){for(U a:H)count+=__builtin_popcountll(a);return count;}
 for(int j=0;j<k;j++){
  U W=H[j];while(W){
   const int x=j*64+__builtin_ctzll(W);W&=W-1;
   C F{};bool any=false;
   for(int a=j;a<k;a++){
    U p=(a==j?W:H[a]);if(!p)continue;
    int o=(Z+a)*64;
    F[a]=p&~(read(D,o+x)|read(D,o-x));any|=F[a]!=0;
   }
   if(!any)continue;
   if(left==2) {for(U a:F)count+=__builtin_popcountll(a);}
   else count+=run(add(D,x,d),F,left-1,d+x);
  }
 }
 return count;
}
void visit(const A& D,int q,int keep,int d){
 if(!keep){
  C H{};for(int a=0;a<k;a++)H[a]=all[a]&~D[Z+a];
  const auto n=run(D,H,r,d);
  total+=n;cout<<++coreCount<<' '<<n<<'\n';return;
 }
 for(int j=q;j+keep<=int(S.size())&&S[j]<=cap;j++)visit(add(D,S[j],d),j+1,keep-1,d+S[j]);
}
int main(int argc,char**argv){
 cap=atoi(argv[1]);r=atoi(argv[2]);if(cap<1||cap>718||r<2||r>8)return 1;k=cap/64+1;
 for(int x=1;x<=cap;x++)if(find(S.begin(),S.end(),x)==S.end())all[x/64]|=1ULL<<(x%64);
 A D{};D[Z]=1;visit(D,0,11-r,0);
 cout<<"total "<<total<<" cores "<<coreCount<<'\n';
}
