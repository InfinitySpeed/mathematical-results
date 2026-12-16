#include <algorithm>
#include <cassert>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <string>
#include <vector>
using u64=std::uint64_t;
struct Mod{
 u64 p,recip;
 Mod(u64 p):p(p),recip(~u64(0)/p){}
 u64 operator()(u64 x) const {
   u64 q=(__uint128_t(x)*recip)>>64;
   u64 r=x-q*p;return r>=p?r-p:r;
 }
};
u64 inv6(u64 p){for(u64 j=1;j<=5;++j)if((j*p+1)%6==0)return (j*p+1)/6;return 0;}
u64 horner(u64 p){
 Mod mod(p);u64 inv=inv6(p),c=p-inv,v=1;
 for(u64 j=p-1;j;--j){
  v=mod(1+c*v);
  c=(c<inv?c+p:c)-inv;
 }
 return v;
}
u64 forward(u64 p){
 const u64 inv=inv6(p);u64 c=inv,t=1,s=1;
 for(u64 j=1;j<p;++j){
  t=t*c%p;
  s+=t;if(s>=p)s-=p;
  c+=inv;if(c>=p)c-=p;
 }
 return s;
}
u64 exact_cancel(u64 p){
 // A different modulus-free division-by-six lifting on each summand.
 u64 t=1,s=1;
 for(u64 j=1;j<p;++j){
  u64 r=t*j%p;
  const u64 a=(6-r%6)%6;
  t=(r+p*((a*(p%6))%6))/6;
  s+=t;if(s>=p)s-=p;
 }
 return s;
}
bool trial(u64 n){if(n<2)return false;for(u64 d=2;d<=n/d;++d)if(n%d==0)return false;return true;}
int main(int argc,char **argv){
 if(argc!=4)return 2;
 const std::string mode=argv[1];
 const u64 lo=std::stoull(argv[2]),hi=std::stoull(argv[3]);
 if(lo<5||hi<lo||hi>20000000)return 2;
 std::vector<bool> prime(hi+12,true);prime[0]=prime[1]=false;
 for(u64 d=2;d*d<prime.size();++d)if(prime[d])for(u64 j=d*d;j<prime.size();j+=d)prime[j]=false;
 for(u64 p=lo;p<=hi;++p){
  bool ok=mode=="forward"?trial(p):prime[p];if(!ok)continue;
  const u64 r=mode=="horner"?horner(p):mode=="forward"?forward(p):exact_cancel(p);
  assert(r<p);
  const u64 n=p+3;
  const bool elementary=prime[n-1]||prime[n+1]||(n%2==0&&prime[n/2]&&n/2!=16843&&n/2!=2124679);
  std::cout<<p<<','<<r<<','<<(4*r%p==5%p)<<','<< elementary <<'\n';
 }
}
