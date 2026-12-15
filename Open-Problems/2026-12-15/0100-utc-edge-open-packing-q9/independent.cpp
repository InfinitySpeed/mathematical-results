#include <array>
#include <bit>
#include <cstdint>
#include <iostream>
using U=uint64_t;
std::array<std::array<U,4>,256> N;
std::array<U,5> rows{};
uint64_t all=0,dist=0,nb34=0,center28=0;
void scan(U packed){
 ++all;
 // Five direct bit planes, with zero row anchored.
 std::array<unsigned,6> r{};
 for(int t=0;t<5;t++)for(int j=0;j<8;j++)r[t+1]|=((packed>>(5*j+t))&1u)<<j;
 for(int i=1;i<6;i++)for(int j=0;j<i;j++)if(r[i]==r[j])return;
 ++dist;
 int size=0;
 std::array<U,4> X{};
 for(int i=0;i<4;i++){for(int x:r)X[i]|=N[x][i];size+=std::popcount(X[i]);}
 if(size!=34)return;
 ++nb34;
 int c=0;
 for(unsigned x=0;x<256;x++){
  int count=0;for(int y=0;y<4;y++)count+=std::popcount(X[y]&N[x][y]);
  c+=(count%2==0);
 }
 center28+=(c==28);
}
void enum_reverse(unsigned left,int max,U a){
 if(!left){scan(a);return;}
 for(int c=max;c>=0;c--)enum_reverse(left-1,c,(a<<5)|unsigned(c));
}
int main(){
 for(unsigned x=0;x<256;x++){N[x][x>>6]|=U(1)<<(x&63);for(int j=0;j<8;j++){unsigned y=x^(1u<<j);N[x][y>>6]|=U(1)<<(y&63);}}
 enum_reverse(8,31,0);
 std::cout<<all<<' '<<dist<<' '<<nb34<<' '<<center28<<'\n';
 return !(all==61523748&&dist==54681234&&nb34==7&&center28==0);
}
