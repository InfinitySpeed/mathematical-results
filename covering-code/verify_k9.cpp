#include <array>
#include <bit>
#include <cstdint>
#include <cstdio>
#include <set>
#include <vector>
#include <string>
#include <stdexcept>
using namespace std;
using Word=array<int,8>;
int add(int x,int y){return (x%3+y%3)%3+3*((x/3+y/3)%3);}
int mul(int x,int y){
 int a=x%3,b=x/3,c=y%3,d=y/3;
 return (a*c+6-b*d)%3+3*((a*d+b*c)%3);
}
int main(){
 vector<Word> words;
 for(int a=0;a<9;++a)for(int b=0;b<9;++b){
  Word w;for(int x=0;x<8;++x)w[x]=add(mul(a,x),b);words.push_back(w);
 }
 for(string seed:{"08572805","07547136","00780720","06067363"}){
   for(int a=0;a<9;++a){Word w;for(int j=0;j<8;++j)w[j]=add(seed[j]-'0',a);words.push_back(w);}
 }
 if(set<Word>(words.begin(),words.end()).size()!=117||words.size()!=117)throw runtime_error("Wrong code size");
 for (auto &w:words){for(int i:w)printf("%d",i);puts("");}
 using Bits=array<uint64_t,12>;
 vector<array<Bits,4>> suffix(words.size());
 for(size_t w=0;w<words.size();++w){
   for(int i=0;i<729;++i){
    int q=i,ag=0;
    for(int j=5;j<8;++j){ag+=q%9==words[w][j];q/=9;}
    for(int k=0;k<=ag;++k)suffix[w][k][i/64]|=UINT64_C(1)<<(i%64);
   }
 }
 uint64_t count=0;
 for(int i=0;i<59049;++i){
  int p[5],q=i;for(auto& x:p){x=q%9;q/=9;}
  Bits have{};
  for(size_t w=0;w<words.size();++w){
   int ag=0;for(int j=0;j<5;++j)ag+=p[j]==words[w][j];
   if(ag>=3){have=suffix[w][0];break;}
   for(int j=0;j<12;++j)have[j]|=suffix[w][3-ag][j];
  }
  for(uint64_t u:have)count+=popcount(u);
  for(int j=0;j<11;++j)if(have[j]!=~UINT64_C(0))throw runtime_error("Uncovered prefix/full block");
  if(have[11]!=(UINT64_C(1)<<25)-1)throw runtime_error("Uncovered prefix/final block");
 }
 if(count!=43046721)throw runtime_error("Wrong universe count");
 fprintf(stderr,"EXACT: %d codewords, all %llu words covered at radius 5.\n",int(words.size()),(unsigned long long)count);
}
