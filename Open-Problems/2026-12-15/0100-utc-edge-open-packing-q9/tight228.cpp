#include <array>
#include <bit>
#include <bitset>
#include <cstdint>
#include <iostream>
using Z=std::bitset<256>;
std::array<Z,256> hood;
std::array<int,8> col;
uint64_t total=0,distinct=0,equality=0,sizes=0,covers=0,private_cover=0;
void scan(){
 ++total;
 std::array<int,6> B{};
 for(int i=0;i<8;i++)for(int j=0;j<5;j++) B[j+1]|=((col[i]>>j)&1)<<i;
 Z X;for(int i=0;i<6;i++){
  for(int j=0;j<i;j++)if(B[i]==B[j])return;
  X|=hood[B[i]];
 }
 ++distinct;
 if(X.count()!=34)return;
 ++equality;
 // By the aggregate profile ledger, d=b=34, c=28, so D=X.
 Z C;for(int v=0;v<256;v++)if(X[v])C^=hood[v];C.flip();
 if(C.count()!=28)return;
 ++sizes;
 for(int x:B)if(C[x])return;
 for(int v=0;v<256;v++)if(!X[v]&&(C&hood[v]).count()!=1)return;
 ++covers;
 Z bset;for(int x:B)bset.set(x);
 for(int x:B){
  bool found=false;
  for(int v=0;v<256;v++)if(hood[x][v]&&!(C&hood[v]).any()&&(bset&hood[v]).count()==1){found=true;break;}
  if(!found)return;
 }
 ++private_cover;
}
void rec(int i,int low){if(i==8){scan();return;}for(int j=low;j<32;j++){col[i]=j;rec(i+1,j);}}
int main(){
 for(int v=0;v<256;v++){hood[v].set(v);for(int j=0;j<8;j++)hood[v].set(v^(1<<j));}
 rec(0,0);
 std::cout<<total<<' '<<distinct<<' '<<equality<<' '<<sizes<<' '<<covers<<' '<<private_cover<<'\n';
 return private_cover?1:0;
}
