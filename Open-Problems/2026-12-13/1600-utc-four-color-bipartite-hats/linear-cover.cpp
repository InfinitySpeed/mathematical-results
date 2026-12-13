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
const int P=11;
using M=array<U,P>;
inline bool touch(const M&a,const M&b){for(int i=0;i<P;i++)if(a[i]&b[i])return true;return false;}
inline int both(const M&a,const M&b){int s=0;for(int i=0;i<P;i++)s+=__builtin_popcountll(a[i]&b[i]);return s;}
inline M cap(M a,const M&b){for(int i=0;i<P;i++)a[i]&=b[i];return a;}
inline bool subset(const M&a,const M&b){for(int i=0;i<P;i++)if(a[i]&~b[i])return false;return true;}
void moremaps(){
 forms.clear();for(int a=1;a<64;a++)for(int b=a+1;b<64;b++)if((a^b)>b){
   Form F{};for(int x=0;x<64;x++)F.fib[__builtin_parity(a&x)+2*__builtin_parity(b&x)]|=1ull<<x;forms.push_back(F);
 }assert(forms.size()==651);
}

M mask(U s){M m{};for(unsigned i=0;i<forms.size();i++){bool ok=1;for(auto f:forms[i].fib)if(!(s&f)){ok=0;break;}if(ok)m[i/64]|=1ull<<(i%64);}return m;}
vector<M> cons;vector<U> ss;
void insert(U s){
 M m=mask(s);for(const auto& a:cons)if(subset(a,m))return;
 for(int i=(int)cons.size()-1;i>=0;i--)if(subset(m,cons[i])){cons.erase(cons.begin()+i);ss.erase(ss.begin()+i);}
 cons.push_back(m);ss.push_back(s);
}
long long visits=0;
long long limit=80000000;bool capped=false;
vector<int> chosen;
bool solver(M avail,int k,const vector<int>& Q){
 ++visits;if(visits>=limit){capped=true;return false;}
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
   chosen.push_back(64*i+x);if(solver(avail,k-1,nex))return true;chosen.pop_back();if(capped)return false;
 }
 return false;
}
U bad(const vector<int>& a,int d=0,U s=~0ull){
 if(!blocker(s))return 0;if(d==(int)a.size())return minblock(s);
 for(U f:forms[a[d]].fib){U t=bad(a,d+1,s&~f);if(t)return t;}
 return 0;
}


#include <map>
#include <numeric>
using Linear=pair<int,int>;
vector<Linear> coefs;
int indexOf[64][64];
int changeMask(int a,const array<pair<int,int>,3>& in,const array<int,3>& sigma){
 int x=0;
 for(int j=0;j<3;j++){
   int u=(a>>(2*j))&3;
   int p=__builtin_parity(u&in[j].first)+2*__builtin_parity(u&in[j].second);
   x|=p<<(2*sigma[j]);
 }
 return x;
}
int main(){
 init();moremaps();
 for(int a=1;a<64;a++)for(int b=a+1;b<64;b++)if((a^b)>b){
   indexOf[a][b]=coefs.size();coefs.emplace_back(a,b);
 }
 vector<pair<int,int>> maps2;
 for(int a=1;a<=3;a++)for(int b=1;b<=3;b++)if(a!=b)maps2.emplace_back(a,b);
 vector<int> reps;
 vector<int> marked(651);
 for(int i=0;i<651;i++)if(!marked[i]){
   auto [a,b]=coefs[i];int count=0;reps.push_back(i);array<int,3> P={0,1,2};
   do{
    for(auto X:maps2)for(auto Y:maps2)for(auto Z:maps2){
     array<pair<int,int>,3> m={X,Y,Z};int u=changeMask(a,m,P),v=changeMask(b,m,P);
     array<int,3> w={u,v,u^v};sort(w.begin(),w.end());int j=indexOf[w[0]][w[1]];
     if(!marked[j]){marked[j]=i+1;count++;}else assert(marked[j]==i+1);
    }
   }while(next_permutation(P.begin(),P.end()));
   cout<<"ORBIT rep "<<i<<" size "<<count<<endl;
 }
 assert(reps.size()==10&&all_of(marked.begin(),marked.end(),[](int q){return q>0;}));
 U w;int read=0;while(cin>>w){assert(blocker(w));insert(w);read++;}assert(read==1041&&cons.size()==1041);
 long long total=0;
 for(auto a:reps){
  vector<int> Q;for(int j=0;j<(int)cons.size();j++)if(!(cons[j][a/64]>>(a%64)&1))Q.push_back(j);
  M avail;avail.fill(~0ull);avail[10]=(1ull<<11)-1;avail[a/64]^=1ull<<(a%64);
  sort(Q.begin(),Q.end(),[&](int a,int b){return both(avail,cons[a])<both(avail,cons[b]);});
  visits=0;capped=false;chosen={a};bool ok=solver(avail,4,Q);
  if(capped||ok){cout<<"FAIL "<<a<<" after "<<visits<<endl;return 3;}
  total+=visits;cout<<"PASS rep "<<a<<" constraints "<<Q.size()<<" nodes "<<visits<<endl;
 }
 cout<<"PASS full 651-map lower bound; "<<total<<" nodes"<<endl;
}
