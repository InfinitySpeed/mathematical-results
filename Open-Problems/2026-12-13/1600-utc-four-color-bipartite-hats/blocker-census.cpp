#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
#include <array>
using namespace std;
using U=uint64_t;
struct Form{int i;array<U,4> fib;};
U cubes[64];vector<Form> forms;
int mul(int a,int b){int z=0;for(int j=0;j<2;j++){if(b&1)z^=a;b>>=1;a<<=1;if(a&4)a^=7;}return z;}
int dot(int a,int b){int z=0;for(int j=0;j<3;j++){z^=mul(a&3,b&3);a>>=2;b>>=2;}return z;}
void init(){
 for(int z=0;z<64;z++)for(int x=0;x<64;x++){int v=z^x;if((v&3)&&(v&12)&&(v&48))cubes[z]|=1ull<<x;}
 for(int j=1;j<64;j++){int k=j;while(!(k&3))k>>=2;if((k&3)!=1)continue;Form F{};F.i=j;for(int x=0;x<64;x++)F.fib[dot(j,x)]|=1ull<<x;forms.push_back(F);}
}
bool blocker(U s){if(__builtin_popcountll(s)<4)return false;for(int z=0;z<64;z++)if(!(s&cubes[z]))return false;return true;}
U minblock(U s){assert(blocker(s));U t=s;while(t){int j=__builtin_ctzll(t);if(blocker(s^(1ull<<j)))s^=1ull<<j;t&=t-1;}return s;}
unsigned signature(U s){unsigned y=0;for(unsigned i=0;i<forms.size();i++){bool ok=1;for(auto f:forms[i].fib)if(!(s&f)){ok=0;break;}if(ok)y|=1u<<i;}return y;}
struct Check{
 vector<int> v; int rank=0; long long nodes=0;
 Check(unsigned mask){
   U span=1;vector<int> tail;
   for(unsigned j=0;j<forms.size();j++)if(mask>>j&1){
     int a=forms[j].i;
     if(span>>a&1)tail.push_back(j);else{
       v.push_back(j);rank++;U S=span;
       for(int x=0;x<64;x++)if(S>>x&1){
        for(int b=1;b<4;b++){int A=a,y=0;for(int t=0;t<3;t++){y|=mul(b,A&3)<<(2*t);A>>=2;}span|=1ull<<(x^y);}
       }
     }
   }
   for(int j:tail)v.push_back(j);
 }
 U bad(U s=~0ull,unsigned i=0){
  nodes++;if(!blocker(s))return 0;if(i==v.size())return minblock(s);
  for(int a=0;a<(i<(unsigned)rank?1:4);a++){U q=bad(s&~forms[v[i]].fib[a],i+1);if(q)return q;}return 0;
 }
};

#include <map>
#include <set>
#include <chrono>
vector<U> blocks; U N=~0ull; long long calls=0;
long long tally[9]={};int autom[6][3]={{0,1,2},{0,2,1},{1,0,2},{1,2,0},{2,0,1},{2,1,0}};
U span(const vector<int>& v){U x=0;for(int z:v)x|=1ull<<z;return x;}
void dfs(U s,U cand,U hit){
 ++calls;
 if(hit==N){++tally[__builtin_popcountll(s)];blocks.push_back(s);return;}
 if(__builtin_popcountll(s)>=8)return;
 U rem=N^hit,best=0;unsigned bn=65;
 while(rem){int z=__builtin_ctzll(rem);rem&=rem-1;U w=cubes[z]&cand;unsigned f=__builtin_popcountll(w);if(f<bn){bn=f;best=w;if(!f)return;}}
 while(best){int x=__builtin_ctzll(best);U one=1ull<<x;best^=one;cand^=one;
  U all=s|one;bool good=true;
  U once=0,again=0;while(all){int p=__builtin_ctzll(all);all&=all-1;again|=once&cubes[p];once|=cubes[p];}
  U priv=once^again;all=s|one;
  while(all){int p=__builtin_ctzll(all);all&=all-1;if(!(cubes[p]&priv)){good=false;break;}}
  if(good)dfs(s|one,cand,hit|cubes[x]);
 }
}

int main(){
 init();dfs(1,~1ull,cubes[0]);cout<<"calls "<<calls<<" blockers "<<blocks.size()<<endl;
 const long long expect[]={36,7290,390582,1114344,362367};
 for(int k=4;k<=8;k++){assert(tally[k]==expect[k-4]);cout<<"size "<<k<<" anchored "<<tally[k]<<" global "<<tally[k]*64/k<<endl;}
}
