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
 assert(argc==2);ios::sync_with_stdio(false);cin.tie(nullptr);ifstream file(argv[1]);assert(file);
 array<pair<int,int>,20> roots;int p=0;for(int a=0;a<5;a++)for(int b=0;b<5;b++)if(a!=b)roots[p++]={a,b};
 string s,t,w;array<int,4> q; int k,kind;
 bool more=bool(file>>t);uint64_t cases=0,by[4]={};
 while(cin>>s){
  if(s[0]=='>')continue; Graph g(s);auto sq=g.sqs();
  set<pair<array<int,4>,int>> keys;
  for(auto q:sq){sort(q.begin(),q.end());for(int i=0;i<2;i++)keys.insert({q,i});}
  while(more&&t==s){
   assert(bool(file>>q[0]>>q[1]>>q[2]>>q[3]>>k>>kind>>w));
   assert(0<=k&&k<=1&&1<=kind&&kind<=3&&w.size()==size_t(g.m));
   auto key=q;sort(key.begin(),key.end());assert(keys.erase({key,k})==1);
   for(int i=0;i<4;i++)assert(g.ei[q[i]][q[(i+1)%4]]);
   uint64_t mask=0;for(int i:q)mask|=1ull<<i;
   int bal[64][5]={};
   for(int v=0;v<g.n;v++)for(int u=0;u<v;u++)if(g.ei[u][v]){
    int h=w[g.ei[u][v]-1]-'A';assert(h>=0&&h<20);auto [a,b]=roots[h];
    ++bal[u][a];--bal[u][b];++bal[v][b];--bal[v][a];
   }
   for(int v=0;v<g.n;v++)for(int i=0;i<5;i++)assert(!bal[v][i]);
   array<pair<int,int>,4> h;
   for(int j=0;j<4;j++){
    int u=q[(j+k)%4];uint64_t rem=g.nb[u]&~mask;
    assert(__builtin_popcountll(rem)==1);int v=__builtin_ctzll(rem);
    int f=g.ei[u][v];h[j]=roots[w[abs(f)-1]-'A'];if(f<0)swap(h[j].first,h[j].second);
   }
   auto rev=[](pair<int,int> x){return make_pair(x.second,x.first);};
   assert(h[0]==rev(h[1])&&h[3]==rev(h[2])&&h[0]!=h[3]);
   ++cases;++by[kind];more=bool(file>>t);
  }
  assert(keys.empty());
 }
 assert(!more);cout<<"independently validated "<<cases<<" adjacent pairings; initial="<<by[1]<<" transposition="<<by[2]<<" new search="<<by[3]<<"\n";
}
