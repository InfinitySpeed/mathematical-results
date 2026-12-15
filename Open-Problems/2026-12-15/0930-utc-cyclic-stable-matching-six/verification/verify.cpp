#include <algorithm>
#include <array>
#include <bit>
#include <cstdint>
#include <iostream>
#include <fstream>
#include <unordered_map>
#include <cstdlib>
#include <numeric>
#include <vector>
using namespace std;
using P=array<int,6>;
const int Orig[3][7][7]={
{{1,3,4,5,0,2,6},{0,1,3,4,5,6,2},{0,2,3,5,4,1,6},{2,1,3,4,5,6,0},{2,1,3,4,5,6,0},{4,5,3,1,6,0,2},{4,0,1,5,6,3,2}},
{{2,0,3,5,4,1,6},{1,2,4,0,5,3,6},{1,2,4,3,5,6,0},{0,3,5,1,6,4,2},{0,3,4,5,6,1,2},{4,3,0,5,6,1,2},{4,3,5,2,1,6,0}},
{{2,3,0,4,1,5,6},{1,2,0,5,6,4,3},{0,1,3,4,5,6,2},{0,3,4,1,5,2,6},{1,3,4,5,6,0,2},{2,3,4,5,6,0,1},{2,5,4,6,1,3,0}}};

using U=uint64_t;
using W=__uint128_t;
constexpr U FULL=(1ull<<36)-1;
constexpr W F=(W(1)<<120)-1;
struct State {array<W,120> rem;State(){rem.fill(F);}};
int rl[343][18][6];W can[6][6][6];
void require(bool ok,const char *why){if(!ok){cerr<<why<<endl;exit(1);}}
P decode(int k){
 P ret{},pool{0,1,2,3,4,5};const int fac[]{1,1,2,6,24,120};
 for(int i=0;i<6;i++){int j=k/fac[5-i];k%=fac[5-i];ret[i]=pool[j];for(int c=j;c<5-i;c++)pool[c]=pool[c+1];}
 return ret;
}
array<int,18> matching(int code){
 auto p=decode(code/720),q=decode(code%720); array<int,18> partner;
 for(int i=0;i<6;i++)partner[i]=p[i],partner[6+p[i]]=q[i],partner[12+q[i]]=i;
 return partner;
}
int ctz(W w){U q=U(w);return q?countr_zero(q):64+countr_zero(U(w>>64));}
int main(int argc,char **argv){
 require(argc==3,"usage: verifier top-cert.txt pair-cert.txt");
 for(int seed=0;seed<343;seed++){
  int dels[]{seed/49,(seed/7)%7,seed%7};for(int side=0;side<3;side++){
   int u=0;
   for(int a=0;a<7;a++)if(a!=dels[side]){
    int v=0;for(int target:Orig[side][a])if(target!=dels[(side+1)%3])rl[seed][6*side+u][target-(target>dels[(side+1)%3])]=v++;
    u++;
   }
  }
 }
 for(int j=0;j<720;j++){P p=decode(j),inv;for(int i=0;i<6;i++)inv[p[i]]=i;for(int o=0;o<6;o++)for(int x=0;x<6;x++)if(inv[o]<inv[x])can[p[0]][x][o]|=W(1)<<(j%120);}
 vector<int>A,B;for(int a=0;a<18;a++)for(int b=a+1;b<18;b++)A.push_back(a),B.push_back(b);
 auto verify=[&](int seed,int e,int id,auto test){
  auto p=matching(id);
  for(int a=0;a<6;a++)for(int b=0;b<6;b++)for(int c=0;c<6;c++){
   int agent[]{a,6+b,12+c},offer[]{b,c,a};bool possible=true;
   for(int j=0;j<3;j++){
    int u=agent[j],off=offer[j];if(off==p[u]){possible=false;break;}
    if(u!=A[e]&&u!=B[e]&&rl[seed][u][off]>=rl[seed][u][p[u]]){possible=false;break;}
   }
   if(possible)test(agent,offer,p);
  }
 };
 vector<U> whole(343*153);
 ifstream tops(argv[1]);int seed,e,id;U mask;long topCount=0,topClaims=0;
 while(tops>>seed>>e>>id>>mask){
  require(seed>=0&&seed<343&&e>=0&&e<153&&id>=0&&id<518400&&mask&&mask<=FULL,"invalid top record");
  verify(seed,e,id,[&](auto &agent,auto &offer,auto &p){
   U bad=FULL;
   for(int j=0;j<3;j++){if(agent[j]==A[e])bad&=~(63ull<<(6*p[A[e]]));if(agent[j]==B[e])bad&=~(0x41041041ull<<p[B[e]]);}
   require(!(bad&mask),"top witness blocked for an allowed ranking");
  });
  const int k=seed*153+e;topCount+=popcount(mask&~whole[k]);whole[k]|=mask;topClaims++;
 }
 unordered_map<unsigned,State> pending;
 for(unsigned k=0;k<whole.size();k++){
  U w=whole[k]^FULL;while(w){int t=countr_zero(w);w&=w-1;pending.try_emplace(36*k+t);}
 }
 const auto gapCount=pending.size();
 ifstream parts(argv[2]);int t;U xl,xh,yl,yh;long partialClaims=0;
 while(parts>>seed>>e>>id>>t>>xl>>xh>>yl>>yh){
  require(seed>=0&&seed<343&&e>=0&&e<153&&id>=0&&id<518400&&t>=0&&t<36,"invalid rectangle record");
  unsigned k=36*(seed*153+e)+t;auto it=pending.find(k);require(it!=pending.end(),"unexpected rectangle");
  const W X=W(xl)|(W(xh)<<64),Y=W(yl)|(W(yh)<<64);
  require(X&&Y&&!(X&~F)&&!(Y&~F),"invalid ranking masks");
  verify(seed,e,id,[&](auto &agent,auto &offer,auto &p){
   for(int j=0;j<3;j++){
    if(agent[j]==A[e]&&!(X&can[t/6][p[A[e]]][offer[j]]))return;
    if(agent[j]==B[e]&&!(Y&can[t%6][p[B[e]]][offer[j]]))return;
   }
   require(false,"rectangle witness blocked");
  });
  W x=X;while(x){int j=ctz(x);x&=x-1;it->second.rem[j]&=~Y;}partialClaims++;
 }
 for(const auto &[k,v]:pending)for(auto x:v.rem)require(!x,"uncovered completion");
 cout<<"VERIFIED "<<topClaims<<" "<<topCount<<" "<<gapCount<<" "<<partialClaims<<" "<<343ull*153*720*720<<endl;
}

