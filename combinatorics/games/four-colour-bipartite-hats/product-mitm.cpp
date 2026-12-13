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

int main(){
 init();moremaps();U x;vector<M> W;while(cin>>x){assert(blocker(x));W.push_back(mask(x));}assert(W.size()==764);
 const M avail={~0ull,~0ull,(1ull<<22)-1};
 sort(W.begin(),W.end(),[&](const auto&a,const auto&b){return both(a,avail)<both(b,avail);});
 vector<pair<int,int>> pairs;for(int a=0;a<150;a++)for(int b=a+1;b<150;b++)pairs.emplace_back(a,b);
 int chunks=(pairs.size()+63)/64;vector<vector<U>> R(W.size(),vector<U>(chunks));
 auto yes=[](const M&m,int p){return bool(m[p/64]>>(p%64)&1);};
 for(int q=0;q<W.size();q++)for(int j=0;j<pairs.size();j++){auto [a,b]=pairs[j];if(yes(W[q],a)||yes(W[q],b))R[q][j/64]|=1ull<<(j%64);}
 vector<int> live(chunks);vector<U> bits(chunks);long long steps=0,intchecks=0;
 for(int a=0;a<150;a++)for(int b=a+1;b<150;b++)for(int c=b+1;c<150;c++){
   int active=-1;
   for(int q=0;q<W.size();q++)if(!yes(W[q],a)&&!yes(W[q],b)&&!yes(W[q],c)){
     int checks=0;
     if(active<0){for(int i=0;i<chunks;i++)if(R[q][i]){live[checks++]=i;bits[i]=R[q][i];}}
     else for(int i=0;i<active;i++){int j=live[i];bits[j]&=R[q][j];if(bits[j])live[checks++]=j;}
     active=checks;intchecks++;
     if(!active)break;
   }
   if(active){cout<<"UNEXPECTED COVER "<<a<<" "<<b<<" "<<c<<endl;return 2;}steps++;
 }
 cout<<"PASS direct meet-in-the-middle "<<steps<<" triples "<<pairs.size()<<" pairs "<<intchecks<<" witness intersections"<<endl;
}
