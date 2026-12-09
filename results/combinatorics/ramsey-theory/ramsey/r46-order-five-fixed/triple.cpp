#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
using U=uint32_t;
int pc(U u){return __builtin_popcount(u);}
int low(U u){return __builtin_ctz(u);}
array<U,20>E;
int d[]={1,1,1,1},P[4][4];
int canon(int x){int a=x;for(int j=0;j<4;++j){x=((x<<1)|(x>>4))&31;a=min(a,x);}return a;}
void edges(int i,int j,int M){
 P[i][j]=M;
 for(int a=0;a<5;++a)for(int b=0;b<5;++b){
  if(i==j&&a==b)continue;
  int x=5*i+a,y=5*j+b;U u=1u<<x,v=1u<<y;
  if(M>>((b+5-a)%5)&1){E[x]|=v;E[y]|=u;}
  else{E[x]&=~v;E[y]&=~u;}
 }
}
bool clique(U s,int t,bool red){
 if(t<=0)return true;
 while(pc(s)>=t){
  int i=low(s);s&=s-1;
  if(clique(s&(red?E[i]:~E[i]),t-1,red))return true;
 }
 return false;
}
U vertices(int m){U b=0;for(int i=0;i<4;++i)if(m>>i&1)b|=31u<<(5*i);return b;}
vector<int> pair_masks[3][3];
uint64_t T[5]={},qnum=0;
array<uint64_t,5> bins{};
void run(int i,int j){
 if(j==3){
  U V=(1u<<15)-1;
  if(clique(V,4,true)||clique(V,6,false))return;
  int n4=0;
  n4=clique(V,4,false)?4:3;assert(n4==4);
  ++bins[n4];++qnum;
  cout<<d[1]<<' '<<d[2]<<' '<<d[3]<<" "<<P[0][1]<<" "<<P[0][2]<<" "<<P[0][3]<<" "<<P[1][2]<<" "<<P[1][3]<<" "<<P[2][3]<<' '<<n4<<'\n';
  return;
 }
 for(int m:pair_masks[d[i]][d[j]]){
  if(i==0&&m!=canon(m))continue; // rotate each other orbit separately
  edges(i,j,m);
  if(i==j-1){
   U V=vertices((1<<(j+1))-1);
   ++T[j];
   if(clique(V,4,true))continue;
   bool reject=false;
   for(int a=0;a<j&&!reject;++a)for(int b=a+1;b<j&&!reject;++b)
    if(clique(vertices((1<<a)|(1<<b)|(1<<j)),5,false))reject=true;
   if(!reject)run(0,j+1);
  }else run(i+1,j);
 }
}
int main(){
 for(int a=1;a<=2;++a)for(int b=1;b<=2;++b){
  edges(0,0,(1<<a)|(1<<(5-a)));edges(1,1,(1<<b)|(1<<(5-b)));
  for(int M=0;M<32;++M){
   edges(0,1,M);
   U V=vertices(3);
   if(!clique(V,4,true)&&!clique(V,4,false)){
    assert(clique(V,3,false));
    pair_masks[a][b].push_back(M);
   }
  }
 }
 for(d[1]=1;d[1]<=2;++d[1])for(d[2]=1;d[2]<=2;++d[2]){
  E.fill(0);
  for(int a=0;a<4;++a)edges(a,a,(1<<d[a])|(1<<(5-d[a])));
  run(0,1);
 }
 cerr<<"moving graphs "<<qnum<<"; evaluated "<<T[1]<<"/"<<T[2]<<"/"<<T[3]<<"; hist ";for(auto a:bins)cerr<<a<<" ";cerr<<endl;
}
