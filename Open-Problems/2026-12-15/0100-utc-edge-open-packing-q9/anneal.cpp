#include <cstdio>
#include <random>
#include <array>
#include <cstdlib>
#include <cmath>
#include <algorithm>
int main(int argc,char**argv){
 uint64_t seed=argc>1?std::strtoull(argv[1],0,10):77177401;
 std::mt19937_64 g(seed);
 std::array<int,9> delta={0,1,2,4,8,16,32,64,128};
 int best=0;
 for(int run=0;run<32;run++){
  std::array<int,256>C{},m{};
  auto flip=[&](int i){int d=C[i]?-1:1,du=0;for(int e:delta){int &a=m[i^e];du+=(a+d==1)-(a==1);a+=d;}C[i]^=1;return du;};
  int z=0;
  if(run%2==0){
   std::array<int,8>L={1,2,3,4,5,6,7,0};std::shuffle(L.begin(),L.end(),g);int t=g()%8;
   for(int x=0;x<256;x++){int s=0;for(int i=0;i<8;i++)if(x>>i&1)s^=L[i];if(s==t)z+=flip(x);}
  }else for(int i=0;i<32;i++)z+=flip(g()%256);
  for(int it=0;it<240000;it++){
   int i=g()%256,j=-1,k=-1,du=flip(i);
   if(it%5==1){do j=g()%256;while(j==i||C[j]==C[i]);du+=flip(j);}
   if(it%17==0){do k=g()%256;while(k==i||k==j);du+=flip(k);}
   double T=(run%2==0?.75:2.)*(1.0-(it%120000)/120000.0)+.03;
   if(du>=0||double(g()>>11)/9007199254740992.0<std::exp(du/T))z+=du;
   else{if(k>=0)flip(k);if(j>=0)flip(j);flip(i);}
   if(z>best){best=z;if(best>=224){std::printf("best %d:",best);for(int x=0;x<256;x++)if(C[x])std::printf(" %d",x);std::puts("");}}
  }
 }
 std::printf("final %d\n",best);
}
