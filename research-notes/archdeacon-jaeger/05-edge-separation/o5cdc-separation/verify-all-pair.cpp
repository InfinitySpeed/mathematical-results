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
 assert(argc==2);ifstream in(argv[1]);assert(in);ios::sync_with_stdio(false);cin.tie(nullptr);
 array<pair<int,int>,20> roots;int p=0;for(int a=0;a<5;a++)for(int b=0;b<5;b++)if(a!=b)roots[p++]={a,b};
 string s,t,w,line;uint64_t total=0,ng=0,nw=0,forced=0;
 while(cin>>s){
  if(s[0]=='>')continue;Graph g(s);assert(bool(getline(in,line)));istringstream cs(line);assert(bool(cs>>t)&&s==t);ng++;
  uint64_t covered[64]={};
  while(cs>>w){
   assert(w.size()==size_t(g.m));nw++;int bal[64][5]={},lab[64]={};
   for(int u=0;u<g.n;u++)for(int v=u+1;v<g.n;v++)if(g.ei[u][v]){
    int f=g.ei[u][v]-1,h=w[f]-'A';assert(h>=0&&h<20);auto [a,b]=roots[h];++bal[u][a];--bal[u][b];++bal[v][b];--bal[v][a];lab[f]=5*min(a,b)+max(a,b);
   }
   for(int u=0;u<g.n;u++)for(int c=0;c<5;c++)assert(!bal[u][c]);
   for(int e=0;e<g.m;e++)for(int f=e+1;f<g.m;f++)if(lab[e]!=lab[f])covered[e]|=1ull<<f;
  }
  for(int e=0;e<g.m;e++)for(int f=e+1;f<g.m;f++){
   if(covered[e]>>f&1){total++;continue;}
   uint64_t seen=1,act=1;
   while(act){
    int u=__builtin_ctzll(act);act&=act-1;
    for(uint64_t a=g.nb[u]&~seen;a;a&=a-1){
     int v=__builtin_ctzll(a),idx=abs(g.ei[u][v])-1;
     if(idx==e||idx==f)continue;seen|=1ull<<v;act|=1ull<<v;
    }
   }
   assert(__builtin_popcountll(seen)<g.n);forced++;
  }
 }
 assert(!getline(in,line));
 cout<<"graphs="<<ng<<" distinct-pair witnesses="<<nw<<" independently verified separated pairs="<<total<<" two-cut exclusions="<<forced<<"\n";
}
