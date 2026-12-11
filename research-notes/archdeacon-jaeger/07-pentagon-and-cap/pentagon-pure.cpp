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
 bool run(array<U,64>& cert){
   array<U,64> in; in.fill(ALL);int k=0;
   array<int,3> t={pairid[0][1],pairid[1][2],pairid[2][0]};
   for(int e:ei[0]){in[abs(e)-1]=1u<<(e>0?t[k]:D[t[k]]);k++;}
   return rec(in,(1ull<<n)-1,cert);
 }
};

void cancers(const G &g,int depth,array<int,5>&q,vector<array<int,5>>& ans){
 if(depth==5){
    int u=q[4];if(q[1]<q[4] && find(g.nb[u].begin(),g.nb[u].end(),q[0])!=g.nb[u].end())ans.push_back(q);
    return;
 }
 int u=q[depth-1];
 for(int v:g.nb[u])if(v>q[0]&&find(q.begin(),q.begin()+depth,v)==q.begin()+depth){
   q[depth]=v;cancers(g,depth+1,q,ans);
 }
}
int main(int argc,char**argv){
 init();ios::sync_with_stdio(false);cin.tie(nullptr);string s;vector<string> in;
 while(cin>>s)if(s[0]!='>')in.push_back(s);
 const int L=argc>1?atoi(argv[1]):100000;vector<string> output(in.size());
 uint64_t yes=0,no=0,lim=0;
 uint32_t plus=0,minus=0;for(int a=1;a<5;a++){plus|=1u<<pairid[0][a];minus|=1u<<pairid[a][0];}
 #pragma omp parallel for reduction(+:yes,no,lim) schedule(dynamic,6)
 for(int i=0;i<(int)in.size();i++){
    G g(in[i],L);vector<array<int,5>> pent;array<int,5>q;
    for(int u=0;u<g.n;u++){q[0]=u;cancers(g,1,q,pent);}
    string o=in[i];
    for(auto q:pent){
     array<U,64>d,w;d.fill(ALL);g.steps=0;
     for(int j=0;j<5;j++){
       int u=q[j],v=q[(j+1)%5],e=0;
       for(int k=0;k<3;k++)if(g.nb[u][k]==v)e=g.ei[u][k];
       assert(e);d[abs(e)-1]=j==0?1u<<(e>0?pairid[0][1]:pairid[1][0]):e>0?plus:minus;
     }
     if(g.rec(d,(1ull<<g.n)-1,w)){
       yes++;
       o+=" ";for(int z=0;z<g.m;z++)o+=char('A'+__builtin_ctz(w[z]));
     }else{
       o+=g.steps>L?" LIMIT":" NO";
       if(g.steps>L)lim++;else no++;
       for(int v:q)o+=" "+to_string(v);
     }
    }
    output[i]=move(o);
 }
 for(auto &o:output)cout<<o<<"\n";
 cerr<<"graphs="<<in.size()<<" yes="<<yes<<" no="<<no<<" limit="<<lim<<"\n";
}
