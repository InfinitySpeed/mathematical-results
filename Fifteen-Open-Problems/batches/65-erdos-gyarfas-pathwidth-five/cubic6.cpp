
#include <bits/stdc++.h>
using namespace std;
struct State {array<uint32_t,1800> a{}; bool operator==(const State&) const=default;};
struct Node {State s;int par;unsigned char m,f,p; uint16_t d;};
struct Graph {bool ok; int deg[7]{};int nb[7][6]{};};
int B=4,K=6,idx[7][7],Fj[32768],N,mask,forbid; vector<pair<int,int>> E;
vector<array<int,6>> perms; vector<array<int,1800>> PM;
vector<int> F; vector<array<int,3>> key;
vector<array<int,3>> step[64][7];
vector<Node> S;
vector<uint32_t> table(1024);
uint64_t hashS(const State& a){uint64_t h=0x5bddA5b22d82113aull;for(int i=0;i<N;i++){h^=a.a[i]+0x9e3779b97f4a7c15ull+(h<<6)+(h>>2);} h^=h>>30;h*=0xbf58476d1ce4e5b9ull;return h^(h>>27);}
Graph graph(int m){
 Graph g{};g.ok=true;int p[7]={0,1,2,3,4,5,6};
 auto root=[&](int a){while(a!=p[a])a=p[a];return a;};
 for(int j=0;j<(int)E.size();j++)if(m>>j&1){auto [u,v]=E[j];g.nb[u][g.deg[u]++]=v;g.nb[v][g.deg[v]++]=u;auto x=root(u),y=root(v);if(x==y)g.ok=false;p[x]=y;}
 for(int j=0;j<=B;j++)if(g.deg[j]>2)g.ok=false;return g;
}
pair<State,int> canon(const State& a){
 State r=a;int q=0;
 for(int u=1;u<(int)PM.size();u++){const auto&pm=PM[u];for(int i=0;i<N;i++){int x=a.a[pm[i]],y=r.a[i];if(x==y)continue;if(x<y){for(int j=0;j<N;j++)r.a[j]=a.a[pm[j]];q=u;}break;}}
 return {r,q};
}
size_t pos(const State& a){size_t i=hashS(a)&(table.size()-1);while(table[i]&&!(S[table[i]-1].s==a))i=(i+1)&(table.size()-1);return i;}
void grow(){table.assign(2*table.size(),0);for(uint32_t i=0;i<S.size();i++)table[pos(S[i].s)]=i+1;}
bool down=false;size_t cap;
void insert(State a,int par,int m,int f,int d){
 auto [s,p]=canon(a);
 if(table.size()<=2*S.size())grow();
 size_t j=pos(s);if(table[j])return;
 if(S.size()>=cap){down=true;return;}
 table[j]=S.size()+1;S.push_back({s,par,(unsigned char)m,(unsigned char)f,(unsigned char)p,(uint16_t)d});
}
int main(int argc,char**argv){
 B=atoi(argv[1]);cap=stoull(argv[2]);int L=0;set<int> T;for(int i=3;i<argc;i++){int a=atoi(argv[i]);T.insert(a);forbid|=1<<(a-2);L=max(L,a-2);}mask=(1u<<(L+1))-1;
 for(int v=1;v<=B;v++)for(int u=0;u<v;u++){idx[u][v]=idx[v][u]=E.size();E.push_back({u,v});}
 K=B*(B-1)/2;const int all=(1<<K)-1;
 for(int t=0;t<=all;t++){Graph g=graph(t);if(g.ok){int j=F.size();Fj[t]=j;F.push_back(t);vector<int>ends;for(int v=0;v<B;v++)if(g.deg[v]==1)ends.push_back(v);if(ends.size()==2)key.push_back({j,ends[0],ends[1]});}}
 N=B+F.size();cerr<<"forest "<<F.size()<<"\n";if(N>1800||L>30)return 2;
 array<int,6> p={0,1,2,3,4,5};
 do {perms.push_back(p);array<int,1800> a{};for(int i=0;i<B;i++)a[i]=p[i];for(int j=0;j<(int)F.size();j++){int v=0;for(int k=0;k<K;k++)if(F[j]>>k&1){auto[u,w]=E[k];v|=1<<idx[p[u]][p[w]];}a[B+j]=B+Fj[v];}PM.push_back(a);}while(next_permutation(p.begin(),p.begin()+B));
 for(int ad=0;ad<1<<B;ad++)for(int sub=ad;;sub=(sub-1)&ad){
  for(int j=0;j<(int)F.size();j++){int t=F[j]|(sub<<K);auto g=graph(t);if(!g.ok)continue;
   for(int f=0;f<=B;f++){int d=g.deg[f];if(d==1)continue;int v=0;
    auto newidx=[&](int x){return x-(x>f);};
    for(int k=0;k<(int)E.size();k++)if(t>>k&1){auto[u,w]=E[k];if(u!=f&&w!=f)v|=1<<idx[newidx(u)][newidx(w)];}
    if(d==2)v|=1<<idx[newidx(g.nb[f][0])][newidx(g.nb[f][1])];
    step[ad][f].push_back({j,Fj[v],__builtin_popcount(sub)});
   }
  }if(!sub)break;
 }
 for(int t=0;t<=all;t++){
  auto g=graph(t);bool hits=false;
  for(int u=0;u<B;u++){
   auto dfs=[&](auto&&dfs,int v,int seen,int len)->void{
    for(int j=0;j<g.deg[v];j++){int w=g.nb[v][j];if(w==u){if(len>=3&&T.count(len))hits=true;}else if(!(seen>>w&1))dfs(dfs,w,seen|(1<<w),len+1);}
   };dfs(dfs,u,1<<u,1);
  }
  if(hits||any_of(g.deg,g.deg+B,[](int a){return a>3;}))continue; State s; for(int u=0;u<B;u++)s.a[u]=min(3,g.deg[u]);
  for(int j=0;j<(int)F.size();j++)if((F[j]&t)==F[j])s.a[B+j]=1<<__builtin_popcount(F[j]);
  insert(s,-1,t,0,B);
 }
 int last=-1,depth=0;size_t trans=0,expanded=0;
 for(size_t at=0;at<S.size()&&!down;at++){
  auto z=S[at];expanded++;if(z.d!=depth){depth=z.d;cerr<<depth<<" "<<at<<" "<<S.size()<<"\n";}
  bool fin=true;for(int i=0;i<B;i++)if(z.s.a[i]!=3)fin=false;
  if(fin){last=at;break;}
  for(int m=0;m<1<<B;m++){
   bool hit=false;for(auto [j,u,v]:key)if((m>>u&1)&&(m>>v&1)&&(z.s.a[B+j]&forbid)){hit=true;break;}
   for(int i=0;i<B;i++)if((m>>i&1)&&z.s.a[i]>=3)hit=true; if(__builtin_popcount(m)>3)hit=true;
   if(hit)continue;int d[7];for(int i=0;i<B;i++)d[i]=min(3,int(z.s.a[i])+(m>>i&1));d[B]=min(3,__builtin_popcount(m));
   for(int f=0;f<=B;f++)if(d[f]>=3){
    State a;for(auto [j,q,h]:step[m][f])a.a[B+q]|=(z.s.a[B+j]<<h)&mask;
    for(int i=0,w=0;i<=B;i++)if(i!=f)a.a[w++]=d[i];trans++;insert(a,at,m,f,z.d+1);
   }
  }
 }
 cout<<"width "<<B<<" states "<<S.size()<<" expanded "<<expanded<<" transitions "<<trans<<" cap "<<down<<" depth "<<depth<<" terminal "<<last<<"\n";
 if(last>=0){
  vector<Node> route;for(;last>=0;last=S[last].par)route.push_back(S[last]);reverse(route.begin(),route.end());
  vector<int> active;vector<pair<int,int>> edges;
  for(int i=0;i<K;i++)if(route[0].m>>i&1)edges.push_back(E[i]);
  for(int j=0;j<B;j++)active.push_back(perms[route[0].p][j]);
  for(int i=1;i<(int)route.size();i++){const auto q=route[i];int v=B+i-1;for(int j=0;j<B;j++)if(q.m>>j&1)edges.emplace_back(active[j],v);active.push_back(v);active.erase(active.begin()+q.f);auto copy=active;for(int j=0;j<B;j++)active[j]=copy[perms[q.p][j]];}
  cout<<"edges ";for(auto[u,v]:edges)cout<<u<<","<<v<<" ";cout<<"\n";
  cout<<"ops ";for(const auto[q,par,m,f,p,d]:route)cout<<int(m)<<","<<int(f)<<","<<int(p)<<" ";cout<<"\n";
 }
}
