#include <cassert>
#include <cstdint>
#include <iostream>
unsigned rev(unsigned x,int n){unsigned y=0;for(int i=0;i<n;++i){y=(y<<1)|(x&1);x>>=1;}return y;}
int main(){
 for(int n=5;n<=10;++n){
   unsigned mask=(1u<<n)-1, W[12],R[12],revtab[1u<<10];
   for(unsigned x=0;x<=mask;++x)revtab[x]=rev(x,n);
   uint64_t valid=0,repeat=0;
   for(unsigned s=0;s<(1u<<(2*n));++s){
     bool good=true;
     for(int i=0;i<=n;++i){
       W[i]=(s>>i)&mask;R[i]=revtab[W[i]];
       if(W[i]==R[i]||(i&&W[i]==R[i-1])){good=false;break;}
     }
     if(!good)continue;
     ++valid;
     bool dup=false;
     for(int i=0;i<=n;++i)for(int j=0;j<i;++j){
       assert(W[i]!=R[j]);
       if(W[i]==W[j])dup=true;
     }
     repeat+=dup;
   }
   std::cout<<n<<" "<<valid<<" "<<repeat<<" zero opposite repeats\n";
 }
}
