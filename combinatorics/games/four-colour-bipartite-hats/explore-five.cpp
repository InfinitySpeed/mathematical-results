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

#include <random>
#include <cmath>
#include <cstring>
const int N=5,W=1<<(2*N);
int indices[64][27];
const int win6[6][2]={{12,32},{8,16},{12,48},{2,4},{1,4},{3,4}};
struct State {
 unsigned char f[N][64], C[W][64], H[W][28], low[W];
 U S[W];int best=0,bad=0;
 void setup(int drop,mt19937&g){
   int k=0;
   for(int i=0;i<6;i++)if(i!=drop){for(int x=0;x<64;x++)f[k][x]=drop==6?g()%4:(__builtin_parity(x&win6[i][0])+2*__builtin_parity(x&win6[i][1]));k++;}
   assert(k==N);
   memset(H,0,sizeof(H));best=bad=0;
   for(int y=0;y<W;y++){
    U v=0;for(int x=0;x<64;x++){bool no=1;for(int i=0;i<N;i++)if((y>>(2*i)&3)==f[i][x]){no=0;break;}if(no)v|=1ull<<x;}S[y]=v;int r=27;
    for(int z=0;z<64;z++){int c=__builtin_popcountll(v&cubes[z]);H[y][c]++;C[y][z]=c;r=min(r,c);}
    low[y]=r;best+=r;bad+=(r>0);
   }
 }
 void change(int i,int x,int w){
   int old=f[i][x],stage=old!=w;
   if(!stage)return;
   int sel=0;for(int j=0;j<N;j++)sel|=f[j][x]<<(2*j);
   int m=(sel&~(3<<(2*i)))^(W-1)^(3<<(2*i));
   int slot0=2*i;U X=1ull<<x;
   // Difference words from other players are chosen with each 2-bit block nonzero.
   for(int v=0;v<81;v++){
      int comb=v,z=0;
      for(int j=0;j<N;j++)if(j!=i){int u=comb%3+1;comb/=3;z|=(u^((sel>>(2*j))&3))<<(2*j);}
      int y0=z|(old<<slot0),y1=z|(w<<slot0);
      assert(!(S[y0]&X)&&(S[y1]&X));S[y0]|=X;S[y1]^=X;
      for(int k:indices[x]){
        int a=C[y0][k]++,b=C[y1][k]--;
        H[y0][a]--;H[y0][a+1]++;H[y1][b]--;H[y1][b-1]++;
      }
      int L0=low[y0],L1=low[y1],G0=L0+(!H[y0][L0]),G1=L1-(L1&&H[y1][L1-1]);
      best+=(G0-L0)+(G1-L1);bad+=(G0>0)-(L0>0)+(G1>0)-(L1>0);low[y0]=G0;low[y1]=G1;
   }
   f[i][x]=w;
 }
};
int main(int argc,char** argv){
 init();for(int x=0;x<64;x++){int i=0;for(int z=0;z<64;z++)if(cubes[z]>>x&1)indices[x][i++]=z;assert(i==27);}
 int seed=atoi(argv[1]),steps=atoi(argv[2]),reps=atoi(argv[3]);mt19937 g(seed);
 State s;
 int B=999999,bb=999999;
 for(int rep=0;rep<reps;rep++){
  s.setup(rep%6,g);
  int score=s.best+s.bad/3;
  for(int step=0;step<steps;step++){
   int i=g()%N,x=g()%64,o=s.f[i][x],w=(o+1+g()%3)%4;
   s.change(i,x,w);int cur=s.best+s.bad/3,delta=cur-score;
   double T=(1.7+0.12*(rep%4))*(1.0-double(step)/steps)+0.04;
   if(delta<=0||g()<4294967296.0*exp(-delta/T)){
    score=cur;
    if(s.bad<bb){B=min(B,s.best);bb=s.bad;cout<<"NEW bad "<<bb<<" total deficit "<<s.best<<" seed "<<seed<<" rep "<<rep<<" step "<<step<<endl;}
    if(!s.bad){cout<<"WIN"<<endl;for(int j=0;j<N;j++){for(int x=0;x<64;x++)cout<<int(s.f[j][x]);cout<<endl;}return 0;}
   }else s.change(i,x,o);
  }
  cout<<"END rep "<<rep<<" best-bad "<<bb<<" final "<<s.bad<<" deficit "<<s.best<<endl;
 }
}
