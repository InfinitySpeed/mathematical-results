#include <bits/stdc++.h>
using namespace std;
struct Arc { int v,e; };
struct Path { uint16_t es[5]; uint8_t n; };
constexpr int N=755;
vector<Arc> G[N];
vector<array<int,2>> Ed;
Path P[N][N];
int bad[3],newE[3][2];
uint64_t patterns, testcnt, bfschecks, onepass;
bool disjoint(array<int,2> x,array<int,2> y) {
 return x[0]!=y[0]&&x[0]!=y[1]&&x[1]!=y[0]&&x[1]!=y[1];
}
bool removed(int z){ return z==bad[0]||z==bad[1]||z==bad[2]; }
bool intact(int x,int y){
 auto& p=P[x][y];
 if(p.n==255)return false;
 for(int k=0;k<p.n;k++)if(removed(p.es[k]))return false;
 return true;
}
void paths(){
 for(int s=0;s<N;s++){
  for(int j=0;j<N;j++)P[s][j].n=255;
  if(G[s].empty())continue;
  int q[N],m=1;q[0]=s;P[s][s].n=0;
  for(int a=0;a<m;a++){
   int u=q[a];auto p=P[s][u];if(p.n==5)continue;
   for(auto [v,e]:G[u])if(P[s][v].n==255){
    auto l=p;l.es[l.n++]=e;P[s][v]=l;q[m++]=v;
   }
  }
 }
}
bool has_path(int s,int t,int extra){
 int q[N],depth[N]; fill_n(depth,N,-1);q[0]=s;depth[s]=0;int len=1;
 for(int i=0;i<len;i++){
  int x=q[i],d=depth[x];
  if(d==5)continue;
  for(auto [v,e]:G[x])if(!removed(e)&&depth[v]<0){
   if(v==t)return true;
   depth[v]=d+1;q[len++]=v;
  }
  for(int j=0;j<extra;j++){
   int v=x==newE[j][0]?newE[j][1]:x==newE[j][1]?newE[j][0]:-1;
   if(v>=0&&depth[v]<0){if(v==t)return true;depth[v]=d+1;q[len++]=v;}
  }
 }
 return false;
}
int eid(int x,int y){
 for(auto [v,e]:G[x])if(v==y)return e;
 abort();
}
int main(int argc,char**argv){
 if(argc!=9)return 2;
 ifstream in(argv[1]);string ln;map<int,vector<int>> gs;
 while(getline(in,ln)){istringstream x(ln);int u,v;x>>u;while(x>>v)gs[u].push_back(v);}
 for(auto [u,vs]:gs)for(int v:vs)if(u<v){int id=Ed.size();Ed.push_back({u,v});G[u].push_back({v,id});G[v].push_back({u,id});}
 if(Ed.size()!=3016||gs.size()!=754)return 3;
 paths();
 set<int> cyc;
 for(int i=0;i<6;i++)cyc.insert(eid(atoi(argv[2+i]),atoi(argv[2+(i+1)%6])));

 for(int z:cyc){
  auto u=Ed[z];bad[0]=z;bad[2]=-1;
  for(int i=0;i<(int)Ed.size();i++)if(i!=z&&!(cyc.count(i)&&i<z)&&disjoint(u,Ed[i])){
   auto v=Ed[i];bad[1]=i;patterns++;
   for(int a=0;a<2;a++){
    if(intact(u[0],v[a])||intact(u[1],v[1-a]))continue;
    onepass++;
    newE[0][0]=u[0];newE[0][1]=v[a];
    newE[1][0]=u[1];newE[1][1]=v[1-a];
    if(has_path(u[0],v[a],0)||has_path(u[1],v[1-a],1))continue;
    cout << "valid 2-switch " << z << " " << i << " " << a << "\n";return 1;
   }
  }
 }
 cout<<"no replacement "<<patterns<<" "<<2*patterns<<" "<<onepass<<"\n";
}
