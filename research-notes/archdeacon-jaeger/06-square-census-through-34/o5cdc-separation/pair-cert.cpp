#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;
using B=__uint128_t;
const U ALL=(1<<20)-1;
int RV[20],A[20],D[20],pairid[5][5];
B supports[3][20], lut[3][2][1024], FM;
vector<array<int,3>> tuples;
void init(){
 int p[]={1,5,25,125,625},k=0;
 for(int a=0;a<5;a++)for(int b=0;b<5;b++)if(a!=b){RV[k]=p[a]-p[b];pairid[a][b]=k++;}
 for(int a=0;a<5;a++)for(int b=0;b<5;b++)if(a!=b)D[pairid[a][b]]=pairid[b][a];
 for(int a=0;a<20;a++)for(int b=0;b<20;b++)for(int c=0;c<20;c++)if(!(RV[a]+RV[b]+RV[c])){
  B bit=B(1)<<tuples.size(); supports[0][a]|=bit;supports[1][b]|=bit;supports[2][c]|=bit;tuples.push_back({a,b,c});
 }
 FM=(B(1)<<tuples.size())-1;assert(tuples.size()==120);
 for(int j=0;j<3;j++)for(int h=0;h<2;h++)for(int x=1;x<1024;x++)lut[j][h][x]=lut[j][h][x&(x-1)]|supports[j][__builtin_ctz(x)+10*h];
}
int pop(B x){return __builtin_popcountll((uint64_t)x)+__builtin_popcountll((uint64_t)(x>>64));}
int low(B x){return uint64_t(x)?__builtin_ctzll((uint64_t)x):64+__builtin_ctzll((uint64_t)(x>>64));}
struct G{
 int n,m; array<int,2> neq={-1,-1}; vector<array<int,3>> ei,nb;vector<array<int,2>> E;int steps=0,limit;vector<array<int,4>> sq;
 G(string s,int L):n(s[0]-63),ei(n),nb(n),limit(L){
   int q=0; vector<int> degree(n);
   for(int j=1;j<n;j++)for(int i=0;i<j;i++,q++)if((s[1+q/6]-63)>>(5-q%6)&1){
    int e=E.size();int a=degree[i]++,b=degree[j]++; assert(a<3&&b<3);E.push_back({i,j});ei[i][a]=e+1;ei[j][b]=-e-1;nb[i][a]=j;nb[j][b]=i;
   }
   for(int i=0;i<n;i++)assert(degree[i]==3);m=E.size();
   for(int a=0;a<n;a++)for(int b:nb[a])if(b>a)for(int c:nb[b])if(c>a)for(int d:nb[c])if(d>b&&find(nb[d].begin(),nb[d].end(),a)!=nb[d].end())sq.push_back({a,b,c,d});
 }
 G(int order, vector<array<int,2>> edges, int L):n(order),m(edges.size()),ei(n),nb(n),E(edges),limit(L){
   vector<int> degree(n);
   for(int e=0;e<m;e++){
      auto [u,v]=E[e]; assert(u!=v);
      int a=degree[u]++,b=degree[v]++;assert(a<3&&b<3);
      ei[u][a]=e+1;ei[v][b]=-e-1;nb[u][a]=v;nb[v][b]=u;
   }
   for(int i=0;i<n;i++) assert(degree[i]==3);
 }
 B filter(const array<U,64>& in,int i){
   B z=FM;
   for(int j=0;j<3;j++){int k=abs(ei[i][j])-1; U u=in[k];assert(!(u&~ALL));
    if(ei[i][j]<0&&u!=ALL){U w=0;for(;u;u&=u-1)w|=1u<<D[__builtin_ctz(u)];u=w;}
    if(u!=ALL)z&=(lut[j][0][u&1023]|lut[j][1][u>>10]);}
   return z;
 }
 bool rec(array<U,64> in,uint64_t queued,array<U,64>& out){
   if(++steps>limit)return false;
   array<B,64> Bz;
   uint64_t touched=queued;
   while(queued){
     if(neq[0]>=0)for(int j=0;j<2;j++){
       U d=in[neq[j]];
       if(!(d&(d-1)) && (d&in[neq[1-j]])){
         int h=neq[1-j];in[h]&=~d;if(!in[h])return false;
         for(int u:E[h]){queued|=1ull<<u;touched|=1ull<<u;}
       }
     }
     int i=__builtin_ctzll(queued);queued&=queued-1;
     B z=filter(in,i);Bz[i]=z;if(!z)return false;
     for(int j=0;j<3;j++){
       int k=abs(ei[i][j])-1;U u=in[k];U s=0; bool neg=ei[i][j]<0;
       if(!(u&(u-1)))continue;
       for(;u;u&=u-1){int q=__builtin_ctz(u);if(z&supports[j][neg?D[q]:q])s|=1u<<q;}
       assert(s);
       if(s!=in[k]){in[k]=s;queued|=1ull<<nb[i][j];touched|=1ull<<nb[i][j];}
     }
   }
   int at=-1,small=121;B good=0;
   for(int i=0;i<n;i++){
     B b=(touched>>i&1)?Bz[i]:filter(in,i);if(!b)return false;
     int k=pop(b);
     if(k>1 && k<small){small=k;at=i;good=b;if(k==2)break;}
   }
   if(at==-1){out=in;return true;}
   for(B u=good;u;u&=u-1){
    const auto t=tuples[low(u)];auto nx=in;uint64_t q=1ull<<at;
    for(int j=0;j<3;j++){int e=ei[at][j];nx[abs(e)-1]=1u<<(e>0?t[j]:D[t[j]]);q|=1ull<<nb[at][j];}
    if(rec(nx,q,out))return true;if(steps>limit)return false;
   }return false;
 }
 bool run(array<U,64>& cert){
   array<U,64> in; in.fill(ALL);int k=0;
   array<int,3> t={pairid[0][1],pairid[1][2],pairid[2][0]};
   for(int e:ei[0]){in[abs(e)-1]=1u<<(e>0?t[k]:D[t[k]]);k++;}
   return rec(in,(1ull<<n)-1,cert);
 }
};

bool connectedWithout(const G &g,int x,int y){
 uint64_t seen=1,act=1;
 while(act){int v=__builtin_ctzll(act);act&=act-1;
 for(int k=0;k<3;k++){
   int e=abs(g.ei[v][k])-1,w=g.nb[v][k];if(e==x||e==y) continue;
   if(!(seen>>w&1)){seen|=1ull<<w;act|=1ull<<w;}
 }}
 return __builtin_popcountll(seen)==g.n;
}
bool changeAComponent(const G &g,array<U,64>& w,int e,int f){
 int A=__builtin_ctz(w[e]); assert(w[e]==w[f]);
 for(int a=0;a<5;a++)for(int b=a+1;b<5;b++){
   array<int,5> p={0,1,2,3,4};swap(p[a],p[b]);
   bool hit[20]={};for(int c=0;c<5;c++)for(int d=0;d<5;d++)if(c!=d)
    hit[pairid[c][d]]=p[c]!=c||p[d]!=d;
   if(!hit[A])continue;
   uint64_t seen=1ull<<g.E[e][0],act=seen;
   while(act){int v=__builtin_ctzll(act);act&=act-1;
     for(int k=0;k<3;k++){
       int z=abs(g.ei[v][k])-1,q=g.nb[v][k];
       if(hit[__builtin_ctz(w[z])]&&!(seen>>q&1)){seen|=1ull<<q;act|=1ull<<q;}
     }
   }
   if(!(seen>>g.E[f][0]&1)){
     array<int,20> perm;
     for(int c=0;c<5;c++)for(int d=0;d<5;d++)if(c!=d)
       perm[pairid[c][d]]=pairid[p[c]][p[d]];
     for(int z=0;z<g.m;z++)if(seen>>g.E[z][0]&1)w[z]=1u<<perm[__builtin_ctz(w[z])];
     return true;
   }
 }
 return false;
}
int main(int argc,char**argv){
 ios::sync_with_stdio(false);cin.tie(nullptr);init();
 bool exceptions=argc>1;
 string s;vector<string> all;
 while(cin>>s)if(s[0]!='>')all.push_back(s);
 const int L=50000; vector<string> certificates(all.size());
 uint64_t already=0,switchy=0,research=0,uncovered=0,cut=0,oldlimit=0,newlimit=0,both=0;
 #pragma omp parallel for reduction(+:already,switchy,research,uncovered,cut,oldlimit,newlimit,both) schedule(dynamic,32)
 for(int idx=0;idx<(int)all.size();idx++){
  const string& s=all[idx]; G orig(s,L);
  for(auto origq:orig.sq){
   int blocked=0;
   for(int k=0;k<2;k++){
    auto q=origq;rotate(q.begin(),q.begin()+k,q.end());
    uint64_t mask=0;for(int u:q)mask|=1ull<<u;
    int ids[64],wires[4];int n=0;
    for(int u=0;u<orig.n;u++)if(!(mask>>u&1))ids[u]=n++;
    for(int i=0;i<4;i++)for(int v:orig.nb[q[i]])if(!(mask>>v&1))wires[i]=ids[v];
    vector<array<int,2>> E;for(auto [u,v]:orig.E)if(!(mask>>u&1)&&!(mask>>v&1))E.push_back({ids[u],ids[v]});
    int e=E.size(),f=e+1;
    if(wires[0]==wires[1]||wires[2]==wires[3]){cut++;continue;}
    E.push_back({wires[0],wires[1]}); E.push_back({wires[3],wires[2]});
    G reduced(n,E,L);
    if(!connectedWithout(reduced,e,f)){cut++;continue;}
    array<U,64>w;
    if(!reduced.run(w)){oldlimit++;continue;}
    int kind=0;
    if(w[e]!=w[f]){already++;kind=1;}
    else if(changeAComponent(reduced,w,e,f)){switchy++;kind=2;}
    else{
     reduced.steps=0;reduced.neq={e,f};
     if(reduced.run(w)){research++;kind=3;}
     else if(reduced.steps>L){newlimit++;}
     else {uncovered++;blocked++;}
    }
    if(!kind)continue;
    int r=__builtin_ctz(w[e]),t=__builtin_ctz(w[f]);assert(r!=t);
    array<int,4> b={D[r],r,t,D[t]},inside;
    auto root=[](int x){return int(find(RV,RV+20,x)-RV);};
    bool lift=false;
    for(int z=0;z<20&&!lift;z++){
      int x=z;lift=true;
      for(int i=0;i<4;i++){x=root(RV[x]-RV[b[i]]);if(x==20){lift=false;break;}inside[i]=x;}
      if(lift)assert(x==z);
    }
    assert(lift);
    int h=0;string evidence;
    for(auto [u,v]:orig.E){
      int x=-1;
      if(!(mask>>u&1)&&!(mask>>v&1))x=__builtin_ctz(w[h++]);
      else if((mask>>u&1)&&(mask>>v&1)){
        for(int i=0;i<4;i++){if(q[i]==u&&q[(i+1)%4]==v)x=inside[i];if(q[i]==v&&q[(i+1)%4]==u)x=D[inside[i]];}
      }else for(int i=0;i<4;i++){if(q[i]==u)x=b[i];if(q[i]==v)x=D[b[i]];}
      assert(x>=0);evidence+=char('A'+x);
    }
    string out=s;
    for(int i:origq)out+=" "+to_string(i);
    certificates[idx]+=out+" "+to_string(k)+" "+to_string(kind)+" "+evidence+"\n";
   }
   both+=(blocked==2);
  }
 }
 for(const auto& cert:certificates)cout<<cert;
 cerr<<"already="<<already<<" component-switch="<<switchy<<" different-witness="<<research<<" no-separating-witness="<<uncovered<<" bad-construction="<<cut<<" default-cap="<<oldlimit<<" constrained-cap="<<newlimit<<" both-NO="<<both<<"\n";
}
