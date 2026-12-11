#include <bits/stdc++.h>
using namespace std;
struct Graph{
 int n,m=0;uint64_t nb[64]={};int ei[64][64]={};
 Graph(const string&s):n(s[0]-63){
  assert(0<n&&n<=40&&s.size()==size_t(1+(n*(n-1)/2+5)/6));
  vector<bool> b;for(size_t i=1;i<s.size();i++){int x=s[i]-63;assert(x>=0&&x<64);for(int j=5;j>=0;j--)b.push_back((x>>j)&1);}
  int t=0;for(int u=0;u<n;u++)for(int v=0;v<u;v++)if(b[t++]){nb[u]|=1ull<<v;nb[v]|=1ull<<u;ei[v][u]=++m;ei[u][v]=-m;}
  assert(2*m==3*n);
  for(int j=0;j<n;j++){assert(__builtin_popcountll(nb[j])==3);for(int k=0;k<j;k++)if(nb[j]>>k&1)assert(!(nb[j]&nb[k]));}
 }
 int squares(){
  int count=0;for(int i=0;i<n;i++)for(int j=0;j<i;j++){int s=__builtin_popcountll(nb[i]&nb[j]);count+=s*(s-1)/2;}assert(count%2==0);return count/2;
 }
 vector<array<int,4>> sqs(){
  vector<array<int,4>> a;
  for(int v=0;v<n;v++)for(int w=0;w<v;w++){
   uint64_t s=nb[v]&nb[w];for(uint64_t a2=s;a2;a2&=a2-1){int x=__builtin_ctzll(a2);for(uint64_t b2=(a2&(a2-1));b2;b2&=b2-1){int y=__builtin_ctzll(b2);if(w<min(x,y))a.push_back({w,x,v,y});}}
  }return a;
 }
};
int main(int argc,char**argv){
 ios::sync_with_stdio(false);cin.tie(nullptr);assert(argc>=3);ifstream backing(argv[2]);istream &f=backing;unordered_map<string,string> extra;string g,st,w,g2;int nodes,ns;
 if(argc>3){ifstream q(argv[3]);while(q>>g>>st>>w>>nodes>>ns){assert(st=="OK");assert(extra.emplace(g,w).second);}}
 array<pair<int,int>,20> roots;int p=0;for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(i!=j)roots[p++]={i,j};
 int ix[5][5]={};for(int i=0;i<20;i++)ix[roots[i].first][roots[i].second]=i;
 
 auto key=[&](const string& g, array<int,4> q){sort(q.begin(),q.end());string k=g;for(int z:q)k+=char(z+40);return k;};
 unordered_map<string,string> alternate;array<int,4> aq;
 ifstream alt; if(argc>4){alt.open(argv[4]);assert(alt);}
 string ag; bool alt_more=bool(alt>>ag);
 uint64_t repaired=0;
 uint64_t total=0,with=0,allq=0,adj=0,diag=0,nowire=0,onlyisolated=0,sol1=0,both=0;

 while(cin>>g){
  if(g.empty()||g[0]=='>')continue;total++;Graph G(g);
  int s=G.squares();if(!s)continue;with++;
  assert(bool(f>>g2>>st));assert(g2==g);
  if(st=="OK"){assert(bool(f>>w>>nodes>>ns));} else {
    assert(st=="LIMIT");assert(bool(f>>nodes>>ns));auto jt=extra.find(g);assert(jt!=extra.end());w=jt->second;extra.erase(jt);
  }
  assert(alternate.empty());
  while(alt_more && ag==g){
    assert(bool(alt>>aq[0]>>aq[1]>>aq[2]>>aq[3]>>st>>g2>>nodes));
    assert(st=="OK");assert(alternate.emplace(key(g,aq),g2).second);
    alt_more=bool(alt>>ag);
  }
  assert(s==ns&&int(w.size())==G.m);
  vector<int> t(G.m+1),fwd(G.n*5),rev(G.n*5);
  for(int j=1;j<=G.m;j++){t[j]=w[j-1]-'A';assert(0<=t[j]&&t[j]<20);}
  for(int u=0;u<G.n;u++)for(int v=0;v<u;v++)if(G.ei[v][u]){
   const auto [a,b]=roots[t[G.ei[v][u]]];
   ++fwd[5*v+a];++rev[5*v+b];++fwd[5*u+b];++rev[5*u+a];
  }
  assert(fwd==rev);
  auto sq=G.sqs();assert(int(sq.size())==s);
  uint64_t used=0;bool isolated=1;
  for(auto q:sq){
   uint64_t z=0;array<int,4> v{};
   for(int a:q)z|=1ull<<a;
   if(z&used)isolated=0;used|=z;
   for(int i=0;i<4;i++){uint64_t out=G.nb[q[i]]&~z;assert(__builtin_popcountll(out)==1);int e=G.ei[q[i]][__builtin_ctzll(out)];auto [a,b]=roots[t[abs(e)]];v[i]=e>0?ix[a][b]:ix[b][a];}
   auto inv=[&](int a){auto [u,v]=roots[a];return ix[v][u];};
   bool a=v[1]==inv(v[0])&&v[3]==inv(v[2]);
   bool b=v[3]==inv(v[0])&&v[2]==inv(v[1]);
   bool c=v[2]==inv(v[0])&&v[3]==inv(v[1]);
   
    if(a||b)adj++;if(c)diag++;if(!a&&!b){
     nowire++;
     if(argc>4){
      auto it=alternate.find(key(g,q));assert(it!=alternate.end());
      string w=it->second;alternate.erase(it);assert(int(w.size())==G.m);
      vector<int> t(G.m+1),fwd(G.n*5),rev(G.n*5);
      for(int j=1;j<=G.m;j++){t[j]=w[j-1]-'A';assert(0<=t[j]&&t[j]<20);}
      for(int u=0;u<G.n;u++)for(int v=0;v<u;v++)if(G.ei[v][u]){
       auto [a,b]=roots[t[G.ei[v][u]]];
       ++fwd[5*v+a];++rev[5*v+b];++fwd[5*u+b];++rev[5*u+a];
      }
      assert(fwd==rev);
      for(int i=0;i<4;i++){uint64_t out=G.nb[q[i]]&~z;int e=G.ei[q[i]][__builtin_ctzll(out)];auto [a,b]=roots[t[abs(e)]];v[i]=e>0?ix[a][b]:ix[b][a];}
      bool a=v[1]==inv(v[0])&&v[3]==inv(v[2]);
      bool b=v[3]==inv(v[0])&&v[2]==inv(v[1]);
      bool c=v[2]==inv(v[0])&&v[3]==inv(v[1]);
      assert(a||b);repaired++;
     }
    }
    if((a||b)&&c)both++;allq++;

  }
  if(isolated)onlyisolated++;
 }
 assert(extra.empty());assert(alternate.empty());assert(!alt_more);assert(!(f>>g2));
 cout<<argv[1]<<" input="<<total<<" graphs-with-squares="<<with<<" graphs-with-only-disjoint-squares="<<onlyisolated<<" marked-squares="<<allq<<" adjacent="<<adj<<" diagonal="<<diag<<" both="<<both<<" none-on-first-cover="<<nowire<<" repaired="<<repaired<<"\n";
}
