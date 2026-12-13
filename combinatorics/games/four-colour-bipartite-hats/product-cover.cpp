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

#include <chrono>
#include <functional>
const int P=3;
using M=array<U,P>;
inline bool touch(const M&a,const M&b){for(int i=0;i<P;i++)if(a[i]&b[i])return true;return false;}
inline int both(const M&a,const M&b){int s=0;for(int i=0;i<P;i++)s+=__builtin_popcountll(a[i]&b[i]);return s;}
inline M cap(M a,const M&b){for(int i=0;i<P;i++)a[i]&=b[i];return a;}
inline bool subset(const M&a,const M&b){for(int i=0;i<P;i++)if(a[i]&~b[i])return false;return true;}
void moremaps(){
 forms.clear();
 for(int i=0;i<3;i++){Form F{};for(int x=0;x<64;x++)F.fib[(x>>(2*i))&3]|=1ull<<x;forms.push_back(F);}
 for(int i=0;i<3;i++)for(int j=i+1;j<3;j++)for(int a=1;a<8;a++)for(int b=1;b<8;b++){
   Form F{};for(int x=0;x<64;x++){
    int u=(x>>(2*i))&3,v=(x>>(2*j))&3;
    int g=u>0?((a>>(u-1))&1):0,h=v>0?((b>>(v-1))&1):0;F.fib[g+2*h]|=1ull<<x;
   }
   forms.push_back(F);
 }
 assert(forms.size()==150);
}
M mask(U s){M m{};for(unsigned i=0;i<forms.size();i++){bool ok=1;for(auto f:forms[i].fib)if(!(s&f)){ok=0;break;}if(ok)m[i/64]|=1ull<<(i%64);}return m;}
vector<M> cons;vector<U> ss;
void insert(U s){
 M m=mask(s);for(const auto& a:cons)if(subset(a,m))return;
 for(int i=(int)cons.size()-1;i>=0;i--)if(subset(m,cons[i])){cons.erase(cons.begin()+i);ss.erase(ss.begin()+i);}
 cons.push_back(m);ss.push_back(s);
}
long long visits=0;
long long limit=5000000;
vector<int> chosen;
bool solver(M avail,int k,const vector<int>& Q){
 ++visits;if(visits>=limit)throw 1;
 if(Q.empty())return true;
 if(k==0)return false;
 if(k==1){for(int q:Q)avail=cap(avail,cons[q]);for(int i=0;i<P;i++)if(avail[i]){chosen.push_back(64*i+__builtin_ctzll(avail[i]));return true;}return false;}
 int nb=10000,idx=-1;M uni{};int pack=0;
 for(int q:Q){
  const int c=both(avail,cons[q]);if(!c)return false;
  if(c<nb){nb=c;idx=q;}
  const M w=cap(avail,cons[q]);if(!touch(w,uni)){for(int i=0;i<P;i++)uni[i]|=w[i];if(++pack>k)return false;}
 }
 M branch=cap(avail,cons[idx]);
 vector<int> nex;nex.reserve(Q.size());
 for(int i=0;i<P;i++)while(branch[i]){
   int x=__builtin_ctzll(branch[i]);const U one=1ull<<x;branch[i]^=one;avail[i]^=one;
   nex.clear();for(int q:Q)if(!(cons[q][i]&one))nex.push_back(q);
   chosen.push_back(64*i+x);if(solver(avail,k-1,nex))return true;chosen.pop_back();
 }
 return false;
}

int main(){
 init();moremaps();U w;int read=0;while(cin>>w){assert(blocker(w));insert(w);read++;}
 assert(read==764&&cons.size()==764);
 vector<int> Q;for(int j=0;j<(int)cons.size();j++)Q.push_back(j);
 const M avail={~0ull,~0ull,(1ull<<22)-1};
 sort(Q.begin(),Q.end(),[&](int a,int b){return both(avail,cons[a])<both(avail,cons[b]);});
 if(solver(avail,5,Q)){cout<<"COVER exists; assertion failed"<<endl;return 2;}
 cout<<"PASS no at-most-five cover for 150 product/unary maps; "<<Q.size()<<" checked blocker constraints; "<<visits<<" nodes"<<endl;
}
