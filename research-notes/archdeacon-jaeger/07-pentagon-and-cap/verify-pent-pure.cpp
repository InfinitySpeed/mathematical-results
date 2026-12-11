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
 vector<pair<int,int>> R;for(int a=0;a<5;a++)for(int b=0;b<5;b++)if(a!=b)R.push_back({a,b});
 string s,w,t,line;uint64_t ng=0,np=0,un=0;
 while(cin>>s){
  if(s[0]=='>')continue;Graph g(s);assert(bool(getline(cf,line)));istringstream cs(line);assert(bool(cs>>t)&&t==s);ng++;
  vector<array<int,5>> pent;
  for(int a=0;a<g.n;a++){
   uint64_t nb=g.nb[a]&~((1ull<<(a+1))-1);
   for(auto m=nb;m;m&=m-1)for(auto p=m&(m-1);p;p&=p-1){
    int b=__builtin_ctzll(m),e=__builtin_ctzll(p); // b<e
    uint64_t cb=g.nb[b]&~((1ull<<(a+1))-1)&~(1ull<<e);
    uint64_t de=g.nb[e]&~((1ull<<(a+1))-1)&~(1ull<<b);
    for(auto x=cb;x;x&=x-1)for(auto y=de;y;y&=y-1){
     int c=__builtin_ctzll(x),d=__builtin_ctzll(y);
     if(g.ei[c][d])pent.push_back({a,b,c,d,e});
    }
   }
  }
  sort(pent.begin(),pent.end()); // writer follows ascending graph6 neighbor order
  for(auto q:pent){
   assert(bool(cs>>w));np++;
   if(w=="NO"||w=="LIMIT"){
     for(int i=0,v;i<5;i++){assert(bool(cs>>v));assert(v==q[i]);}un++;continue;
   }
   assert(w.size()==size_t(g.m));int bal[64][5]={};
   for(int u=0;u<g.n;u++)for(int v=u+1;v<g.n;v++)if(g.ei[u][v]){
    int h=w[g.ei[u][v]-1]-'A';assert(h>=0&&h<int(R.size()));
    auto [a,b]=R[h];++bal[u][a];--bal[u][b];++bal[v][b];--bal[v][a];
   }
   for(int u=0;u<g.n;u++)for(int c=0;c<5;c++)assert(!bal[u][c]);
   int color=-1;
   for(int i=0;i<5;i++){
    int f=g.ei[q[i]][q[(i+1)%5]];assert(f);
    auto [u,v]=R[w[abs(f)-1]-'A'];int want=f>0?u:v;
    if(color<0)color=want;else assert(color==want);
   }
  }
  assert(!(cs>>w));
 }
 assert(!getline(cf,line));
 cout<<"graphs="<<ng<<" pentagons="<<np<<" verified pure="<<np-un<<" not verified="<<un<<"\n";
}
