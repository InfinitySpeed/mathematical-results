#include <algorithm>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
using U=uint64_t;
U phi(U n){U r=n;for(U p=2;p*p<=n;++p)if(n%p==0){r-=r/p;while(n%p==0)n/=p;}return n>1?r-r/n:r;}
int main(int argc,char**argv){
 if(argc!=3)return 2;
 const U n=std::stoull(argv[1]),M=std::stoull(argv[2]);
 if(n<1||M<1||M>1000000000||n>1000000000)return 2;
 const U r=std::sqrt((long double)M)+1, H=1<<20;
 std::vector<char> mark(r+1);
 std::vector<U> primes;for(U p=2;p<=r;++p)if(!mark[p]){
 primes.push_back(p);for(U q=p*p;q<=r;q+=p)mark[q]=1;}
 const U f=phi(n);
 std::vector<uint32_t> v(H),z(H);
 for(U l=1;l<=M;l+=H){
  U R=std::min(M,l+H-1),len=R-l+1;
  for(U j=0;j<len;++j)v[j]=z[j]=l+j;
  for(U p:primes){
   if(p*p>R)break;
   for(U q=((l+p-1)/p)*p;q<=R;q+=p){U j=q-l;z[j]-=z[j]/p;while(v[j]%p==0)v[j]/=p;}
  }
  for(U j=0;j<len;++j){
   if(v[j]>1)z[j]-=z[j]/v[j];
   if((U(z[j])*z[j]+f*f)%(n+l+j)==0){
    std::cout<<n<<" "<<(l+j)<<" "<<f<<" "<<z[j]<<" "<<(l+j)<<"\n";return 0;
   }
  }
 }
 std::cout<<n<<" 0 "<<f<<" 0 "<<M<<"\n";
}