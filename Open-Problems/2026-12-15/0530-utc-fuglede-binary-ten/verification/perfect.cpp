#include <algorithm>
#include <array>
#include <bit>
#include <cassert>
#include <cstdint>
#include <cctype>
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>
using namespace std;
int rank2(const vector<int>& a){
 std::array<int,15> b{};int r=0;
 for(unsigned x:a){while(x){int i=31-__builtin_clz(x);if(b[i])x^=b[i];else{b[i]=x;r++;break;}}}
 return r;
}
int main(int argc,char**argv){
 assert(argc>=2);
 ifstream in(argv[1]);string ln;int row=0;uint64_t nodes=0;
 while(getline(in,ln)){
  row++;vector<int> C;C.reserve(2048);const char* q=ln.c_str();
  for(size_t p=0;p<ln.size();){
   while(p<ln.size()&&isspace(q[p]))p++;
   if(p==ln.size())break;
   unsigned x=0;
   for(int j=0;j<4;j++){unsigned c=q[p+j];x=(x<<4)+(c>='a'?c-'a'+10:c>='A'&&c<='F'?c-'A'+10:c-'0');}
   assert(!(x&8));C.push_back((x&7)|((x>>4)<<3));p+=4;
  }
  assert(C.size()==2048);
  int u=C[0];for(int& x:C)x^=u;
  std::array<int,32768> F{};for(int x:C){assert(!F[x]);F[x]=1;}
  // Exact Walsh dependency method: the kernel is the annihilator of the Walsh support.
  for(int s=1;s<32768;s<<=1)for(int a=0;a<32768;a+=2*s)for(int j=0;j<s;j++){
   int u=F[a+j],v=F[a+j+s];F[a+j]=u+v;F[a+j+s]=u-v;
  }
  vector<int> supp, cand;
  for(unsigned i=1;i<32768;i++)if(F[i])supp.push_back(i);
  int kdim=15-rank2(supp);
  // Weight-eight words in the span of support = dual of the period kernel.
  vector<int> span{0};std::array<bool,32768> contains{};contains[0]=1;
  for(int x:supp)if(!contains[x]){
   auto L=span.size();for(size_t i=0;i<L;i++){int y=x^span[i];span.push_back(y);contains[y]=1;}
  }
  for(unsigned x=0;x<32768;x++)if(contains[x]&&popcount(x)==8)cand.push_back(x);
  vector<int> X{0};std::array<int,4> cert{};uint64_t nn=0;
  auto rec=[&](auto&& recurse,const vector<int>& A,int d)->bool{
   nn++;
   if(d==4)return true;
   for(int k=0;k<int(A.size());k++){
    int x=A[k];cert[d]=x;
    if(d==3)return true; // list already consists of valid extensions
    std::vector<int> next;
    for(int j=k+1;j<int(A.size());j++){
     int y=A[j]^x;bool ok=true;
     for(unsigned z:X)if(popcount(unsigned(y^z))!=8){ok=false;break;}
     if(ok)next.push_back(A[j]);
    }
    auto L=X.size();for(size_t i=0;i<L;i++)X.push_back(X[i]^x);
    if(recurse(recurse,next,d+1))return true;
    X.resize(L);
   }
   return false;
  };
  bool ok=rec(rec,cand,0);nodes+=nn;
  if(ok){
   unsigned mask=0;for(int i=0;i<15;i++){
    int v=0;for(int j=0;j<4;j++)v|=((cert[j]>>i)&1)<<j;
    assert(v>0&&!(mask&(1u<<v)));mask|=1u<<v;
   }
  }
  cout<<row<<" "<<kdim<<" "<<ok;
  for(int x:cert)cout<<" "<<x;
  cout<<" "<<nn<<"\n";
 }
 assert(row==5983);cerr<<"total search nodes "<<nodes<<"\n";
}
