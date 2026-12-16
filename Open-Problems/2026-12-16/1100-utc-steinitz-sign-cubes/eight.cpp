#include <iostream>
#include <vector>
#include <array>
#include <cstdint>
#include <algorithm>
using namespace std;
using U=uint64_t;
std::vector<unsigned> S;
std::array<std::array<U,8>,35> B;
unsigned long long tested=0,bad=0;
std::vector<int> W;bool first=true;
bool fits(U ok,const std::array<U,8>&X) {
 while(ok){int j=__builtin_ctzll(ok);U bit=1ull<<j;ok&=ok-1;
  int L=0,R=0;for(int a=0;a<8;a++)if(!(X[a]&bit)){if(S[j]>>a&1)L++;else R++;}
  if(L&&R)return true;
 }
 return false;
}
void scan(int j,int k,U used,std::array<U,8> X){
 if(!k){tested++;if(!fits(((1ull<<35)-1)^used,X)){bad++;if(first){
  cout<<"first obstruction";for(int i:W)cout<<' '<<S[i];cout<<endl;first=false;
 }}return;}
 for(int c=j;c<=35-k;c++){
  auto Y=X;for(int a=0;a<8;a++)Y[a]|=B[c][a];W.push_back(c);scan(c+1,k-1,used|(1ull<<c),Y);W.pop_back();
 }
}
int main(int argc,char**argv){
 for(unsigned s=1;s<256;s+=2)if(__builtin_popcount(s)==4)S.push_back(s);
 if(S.size()!=35)return 2;
 for(int i=0;i<35;i++)for(int j=0;j<35;j++){
  unsigned x=S[i]&S[j];int n=__builtin_popcount(x);if(n==1||n==3){
   // Each half has a singleton side for this split. That singleton
   // row may not be omitted from its half when making the size-3 prefix.
   unsigned a=n==1?x:(S[j]&~S[i]),b=n==1?(255^S[i]^S[j]^x):(S[i]&~S[j]);
   if(__builtin_popcount(a)!=1||__builtin_popcount(b)!=1)return 3;
   B[i][__builtin_ctz(a)]|=1ull<<j;B[i][__builtin_ctz(b)]|=1ull<<j;
  }
 }
 for(int d=atoi(argv[1]);d<=atoi(argv[2]);d++){
  tested=bad=0;first=true;W={0};scan(1,d-1,1,B[0]);cout<<d<<" "<<tested<<" "<<bad<<endl;
 }
}
