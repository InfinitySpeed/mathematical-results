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
 assert(argc==2);ios::sync_with_stdio(false);cin.tie(nullptr);ifstream cf(argv[1]);assert(cf);
 array<pair<int,int>,20> roots;int p=0;for(int a=0;a<5;a++)for(int b=0;b<5;b++)if(a!=b)roots[p++]={a,b};
 string s,t,w,line;uint64_t total=0,all=0,gct=0,nw=0,mm=0,missing=0,unordered=0,spare_only=0;
 uint32_t core=0, mx=0;
 for(int u=0;u<5;u++)for(int v=0;v<5;v++)if(u!=v){
  if(u<3&&v<3)core|=1u<<(5*u+v);
  if((u<3)!=(v<3))mx|=1u<<(5*u+v);
 }
 while(cin>>s){
  if(s[0]=='>')continue;Graph g(s);assert(bool(getline(cf,line)));istringstream cs(line);assert(bool(cs>>t)&&s==t);gct++;
  vector<pair<int,int>> ends(g.m);
  for(int u=0;u<g.n;u++)for(int v=u+1;v<g.n;v++)if(g.ei[u][v])ends[g.ei[u][v]-1]={u,v};
  vector<array<int,3>> signedE(g.n);
  for(int v=0;v<g.n;v++){
   int c=0;for(int u=0;u<g.n;u++)if(g.ei[v][u])signedE[v][c++]=g.ei[v][u];
   assert(c==3);
  }
  vector<array<uint32_t,64>> masks(g.n);
  while(cs>>w){
   if(w[0]=='!')continue;
   assert(w.size()==size_t(g.m));nw++;int bal[64][5]={};
   pair<int,int> color[64];
   for(int f=0;f<g.m;f++){
    auto [u,v]=ends[f];int h=w[f]-'A';assert(h>=0&&h<20);color[f]=roots[h];auto [a,b]=color[f];++bal[u][a];--bal[u][b];++bal[v][b];--bal[v][a];
   }
   for(int v=0;v<g.n;v++){
    for(int c=0;c<5;c++)assert(!bal[v][c]);
    auto port=[&](int j){int e=signedE[v][j];auto p=color[abs(e)-1];if(e<0)swap(p.first,p.second);return p;};
    auto f=port(0), h=port(1), z=port(2);
    int middle=(f.first==h.first||f.first==h.second)?f.first:f.second;
    assert(middle==h.first||middle==h.second);
    int a=(f.first==middle?f.second:f.first),b=(h.first==middle?h.second:h.first);
    assert(a!=b);int rename[5]={-1,-1,-1,-1,-1};rename[a]=0;rename[middle]=1;rename[b]=2;
    int j=3;for(int &x:rename)if(x<0)x=j++;
    bool rev=f.first==middle;
    auto put=[&](pair<int,int> p){if(rev)swap(p.first,p.second);return make_pair(rename[p.first],rename[p.second]);};
    assert(put(f)==make_pair(0,1)&&put(h)==make_pair(1,2)&&put(z)==make_pair(2,0));
    for(int e=0;e<g.m;e++){
      if(masks[v][e]&mx)continue;
      auto [u,w]=ends[e];if(u==v||w==v)continue;
      auto [k,l]=put(color[e]);masks[v][e]|=1u<<(5*k+l);
    }
   }
  }
  for(int v=0;v<g.n;v++)for(int e=0;e<g.m;e++){
   auto [u,w]=ends[e];if(u==v||w==v)continue;
   all++;auto m=masks[v][e];
   if(m&mx)mm++;
   uint32_t un=0;for(int a=0;a<5;a++)for(int b=a+1;b<5;b++)
       if(m&((1u<<(5*a+b))|(1u<<(5*b+a))))un|=1u<<(5*a+b);
   if((m&mx)||(un&(un-1)))unordered++;
   
   if((m&~core)||(m&(m-1)))total++;
   else{missing++;if(missing<=10)cerr<<s<<" "<<v<<" "<<e<<" "<<m<<"\n";}
  }
 }
 assert(!getline(cf,line));
 cout<<"graphs="<<gct<<" pairs="<<all<<" verified flexible="<<total<<" verified unordered="<<unordered<<" mixed="<<mm<<" not certified="<<missing<<" covers="<<nw<<"\n";
}
