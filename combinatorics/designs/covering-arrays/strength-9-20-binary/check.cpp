#include <bit>
#include <array>
#include <vector>
#include <set>
#include <cstdint>
#include <cstdlib>
#include <fstream>
#include <iostream>
using namespace std;
void subsets(int pos,int left,uint32_t m,vector<uint32_t>& dst){if(!left){dst.push_back(m);return;}for(int j=pos;j<=20-left;j++)subsets(j+1,left-1,m|(1u<<j),dst);}
int main(int argc,char** argv){
 vector<uint32_t> masks;subsets(0,9,0,masks);if(masks.size()!=167960)abort();
 for(int q=1;q<argc;q++){
  ifstream f(argv[q]);if(!f)return 1;vector<uint32_t> a;int x;
  while(f>>x){uint32_t r=0;for(int j=0;j<20;j++){if(j&&(!(f>>x)))abort();if(x!=0&&x!=1)abort();r|=x<<j;}a.push_back(r);}
  if(a.empty())return 2;
  size_t abs=0;uint64_t pats=0;
  for(uint32_t m:masks){
    uint32_t low=m&1023,high=m>>10;array<unsigned short,1024> l{},h{};
    auto build=[](uint32_t mask,int target,auto& out){for(uint32_t j=1;j<1024;j++){uint32_t bit=j&-j;out[j]=out[j^bit];if(mask&bit)out[j]|=1u<<(target+popcount(mask&(bit-1)));}};
    build(low,0,l);build(high,popcount(low),h);
    uint64_t bits[8]={};
    for(uint32_t r:a){auto v=l[r&1023]|h[r>>10];bits[v>>6]|=1ULL<<(v&63);}
    for(auto b:bits)abs+=64-popcount(b);
    pats+=512;
  }
  cout<<argv[q]<<" rows="<<a.size()<<" distinct="<<set<uint32_t>(a.begin(),a.end()).size()<<" column_sets="<<masks.size()<<" patterns="<<pats<<" missing="<<abs<<endl;
  if(abs)return 3;
 }
}
