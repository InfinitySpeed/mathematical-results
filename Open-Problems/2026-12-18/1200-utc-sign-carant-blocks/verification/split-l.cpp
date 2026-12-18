#include <array>
#include <vector>
#include <cstdint>
#include <iostream>
#include <unordered_map>
#include <cassert>
using namespace std;
using M=array<int,64>;
using H=uint64_t;
#include "blocks.inc"
H weights[64];
struct Tom {M t; H h;};
int supp[6][2]={{0,1},{0,2},{0,3},{1,2},{1,3},{2,3}};
vector<array<int,4>> shapes;
int main(){
 H seed=217365094731271ull;for(auto &x:weights){seed^=seed<<13;seed^=seed>>7;seed^=seed<<17;x=seed;}
 for(int z=0;z<16;z++){array<int,4> g;for(int j=0;j<4;j++)g[j]=(z>>j&1)?1:-1;if(g[0]*g[1]+g[2]*g[3]==0)shapes.push_back(g);}
 assert(shapes.size()==8);
 for(int k=0;k<10;k++){
  auto &A=Ndata[k*2];auto &B=Ndata[k*2+1];long long tot=0,hashhits=0,structs=0;bool print=false;
  for(int R0=0;R0<6;R0++)for(int R1=0;R1<6;R1++)for(int C0=0;C0<6;C0++)for(int C1=0;C1<6;C1++){
   int R[2]={R0,R1}, C[2]={C0,C1};Tom L[4][8]; int r[4][2],c[4][2];
   for(int i=0;i<2;i++)for(int j=0;j<2;j++){
    int w=2*i+j;
    for(int u=0;u<2;u++){
     r[w][u]=4*i+supp[j?5-R[i]:R[i]][u];c[w][u]=4*j+supp[i?5-C[j]:C[j]][u];
    }
    for(int h=0;h<8;h++){
     auto &z=L[w][h];z.t.fill(0);
     for(int u=0;u<2;u++)for(int v=0;v<2;v++)for(int x=0;x<8;x++){
       z.t[8*x+c[w][v]]+=A[x][r[w][u]]*shapes[h][2*u+v];
       z.t[8*r[w][u]+x]+=B[c[w][v]][x]*shapes[h][2*u+v];
     }
     z.h=0;for(int t=0;t<64;t++)z.h+=weights[t]*static_cast<H>(z.t[t]);
    }
   }
   unordered_multimap<H,int> T;
   for(int a=0;a<8;a++)for(int b=0;b<8;b++)T.emplace(L[0][a].h+L[1][b].h,8*a+b);
   bool has=false;
   for(int c0=0;c0<8;c0++)for(int d0=0;d0<8;d0++){
    auto rn=T.equal_range(0-L[2][c0].h-L[3][d0].h);
    for(auto p=rn.first;p!=rn.second;p++){
     hashhits++;const int a=p->second>>3,b=p->second&7;bool ok=true;
     for(int j=0;j<64;j++)if(L[0][a].t[j]+L[1][b].t[j]+L[2][c0].t[j]+L[3][d0].t[j]){ok=false;break;}
     if(!ok)continue;
     tot++;has=true;
     if(true){print=true;M z{};int Z[4]={a,b,c0,d0};for(int m=0;m<4;m++)for(int u=0;u<2;u++)for(int v=0;v<2;v++)z[r[m][u]*8+c[m][v]]=shapes[Z[m]][2*u+v];cout<<"witness "<<k;for(auto x:z)cout<<" "<<x;cout<<"\n";}
    }
   }
   structs+=has;
  }
  cout<<"count "<<k<<" "<<tot<<" "<<structs<<" "<<hashhits<<"\n";
 }
}