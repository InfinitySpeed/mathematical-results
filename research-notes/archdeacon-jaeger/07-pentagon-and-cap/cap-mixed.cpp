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
 int n,m; vector<array<int,3>> ei,nb;vector<array<int,2>> E;int steps=0,limit;vector<array<int,4>> sq;
 G(string s,int L):n(s[0]-63),ei(n),nb(n),limit(L){
   int q=0; vector<int> degree(n);
   for(int j=1;j<n;j++)for(int i=0;i<j;i++,q++)if((s[1+q/6]-63)>>(5-q%6)&1){
    int e=E.size();int a=degree[i]++,b=degree[j]++; assert(a<3&&b<3);E.push_back({i,j});ei[i][a]=e+1;ei[j][b]=-e-1;nb[i][a]=j;nb[j][b]=i;
   }
   for(int i=0;i<n;i++)assert(degree[i]==3);m=E.size();
   for(int a=0;a<n;a++)for(int b:nb[a])if(b>a)for(int c:nb[b])if(c>a)for(int d:nb[c])if(d>b&&find(nb[d].begin(),nb[d].end(),a)!=nb[d].end())sq.push_back({a,b,c,d});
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
 bool run(array<U,64>& cert,int root=0,int edge=-1,U domain=ALL){
   array<U,64> in; in.fill(ALL);int k=0;
   array<int,3> t={pairid[0][1],pairid[1][2],pairid[2][0]};
   for(int e:ei[root]){in[abs(e)-1]=1u<<(e>0?t[k]:D[t[k]]);k++;}
   if(edge>=0)in[edge]&=domain;
   return rec(in,(1ull<<n)-1,cert);
 }
};

struct RootPairs{
 array<array<int,2>,20> p;
 RootPairs(){
  for(int a=0;a<5;a++)for(int b=0;b<5;b++)if(a!=b)p[pairid[a][b]]={a,b};
 }
 int get(const G &g,const array<U,64>& w,int v, int f)const{
   int e=g.ei[v][0],h=g.ei[v][1];
   auto [a,b]=p[__builtin_ctz(w[abs(e)-1])];if(e<0)swap(a,b);
   auto [c,d]=p[__builtin_ctz(w[abs(h)-1])];if(h<0)swap(c,d);
   bool neg=c!=b;if(neg){swap(a,b);swap(c,d);}assert(c==b && d!=a);
   int im[5]={-1,-1,-1,-1,-1};im[a]=0;im[b]=1;im[d]=2;
   int t=3;for(int &x:im)if(x<0)x=t++;
   auto [x,y]=p[__builtin_ctz(w[f])];if(neg)swap(x,y);
   return pairid[im[x]][im[y]];
 }
};
int main(int argc,char**argv){
 ios::sync_with_stdio(false);cin.tie(nullptr);init();RootPairs p;
 int L=argc>1?atoi(argv[1]):30000,n=0;uint64_t cases=0,flex=0,timeout=0,single=0,nobase=0,ncover=0,mixed=0;
 uint32_t mix=0;for(int a=0;a<3;a++)for(int b=3;b<5;b++)mix|=1u<<pairid[a][b]|1u<<pairid[b][a];
 while(cin){
   vector<string> in;string s;while(in.size()<2048&&cin>>s)if(s[0]!='>')in.push_back(s);if(in.empty())break;
   n+=in.size();vector<string> out(in.size());
   #pragma omp parallel for reduction(+:cases,flex,timeout,single,nobase,ncover,mixed) schedule(dynamic,4)
   for(int i=0;i<int(in.size());i++){
     auto &s=in[i];G g(s,L);array<U,64>w;
     if(!g.run(w)){nobase++;out[i]=s+"\n";continue;}
     vector<array<int,2>> pairs;
     for(int v=0;v<g.n;v++)for(int e=0;e<g.m;e++)if(g.E[e][0]!=v&&g.E[e][1]!=v)pairs.push_back({v,e});
     cases+=pairs.size();vector<uint32_t> seen(pairs.size());vector<char> failed(pairs.size());
     auto stdis=[&](uint32_t x){return bool(x&(x-1));};
     out[i]=s;
     auto capture=[&](const array<U,64>& w){
       string c=" ";for(int j=0;j<g.m;j++)c+=char('A'+__builtin_ctz(w[j]));
       out[i]+=c;ncover++;
       for(size_t h=0;h<pairs.size();h++){
        auto [v,e]=pairs[h];
        if(stdis(seen[h])&&(seen[h]&mix))continue;
        int signedID=p.get(g,w,v,e);auto [a,b]=p.p[signedID];seen[h]|=1u<<signedID;
        if(a>=3||b>=3){
          if(a>=3)a=7-a;if(b>=3)b=7-b;seen[h]|=1u<<pairid[a][b];
        }
       }
     };
     capture(w);
     for(size_t h=0;h<pairs.size();h++){
       if(seen[h]&mix)continue;
       auto [v,e]=pairs[h];
       g.steps=0;
       if(g.run(w,v,e,mix)){capture(w);continue;}
       if(g.steps<=L)single++;else timeout++;
       if(stdis(seen[h]))continue;
       g.steps=0;
       if(g.run(w,v,e,ALL&~seen[h])){capture(w);assert(stdis(seen[h]));}
       else{
          if(g.steps>L){timeout++;failed[h]=1;}
          else {single++;failed[h]=2;}
       }
     }
     for(size_t h=0;h<pairs.size();h++){
       if(stdis(seen[h]))flex++;
       else{auto [v,e]=pairs[h];out[i]+=" !"+to_string(v)+":"+to_string(e)+":"+to_string(failed[h])+":"+to_string(__builtin_ctz(seen[h]));}
       if(seen[h]&mix)mixed++;
     }
     out[i]+="\n";
   }
   for(auto &l:out)cout<<l;
 }
 cerr<<"graphs="<<n<<" cases="<<cases<<" flex="<<flex<<" mixed="<<mixed<<" undecided="<<timeout<<" forced="<<single<<" no-base="<<nobase<<" witnesses="<<ncover<<"\n";
}
