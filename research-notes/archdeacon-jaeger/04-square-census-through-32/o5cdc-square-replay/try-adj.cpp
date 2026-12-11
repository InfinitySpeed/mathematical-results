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

vector<array<int,4>> allowed;
int canonroot(int z,int* used,int &count){
 for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(i!=j && pairid[i][j]==z){
  if(used[i]==-1)used[i]=count++;
  if(used[j]==-1)used[j]=count++;
  return pairid[used[i]][used[j]];
 }abort();
}
bool wire(array<int,4> t){
 return (t[0]==D[t[1]]&&t[2]==D[t[3]])||(t[0]==D[t[3]]&&t[1]==D[t[2]]);
}
void init_allowed(){
 set<int> R(RV,RV+20);
 set<array<int,4>> unique;
 for(int a=0;a<20;a++)for(int b=0;b<20;b++)for(int c=0;c<20;c++)for(int d=0;d<20;d++){
   array<int,4> t{a,b,c,d};if(!wire(t))continue;
   bool good=0;
   for(int z:RV){bool q=true;for(int y:t){z-=RV[y];if(!R.count(z)){q=false;break;}}if(q){good=1;break;}}
   if(good){int used[5]={-1,-1,-1,-1,-1},ct=0;for(int &x:t)x=canonroot(x,used,ct);unique.insert(t);}
 }
 allowed.assign(unique.begin(),unique.end());
 cerr<<"wire state representatives "<<allowed.size()<<"\n";
}
vector<int> ports(G&g,array<int,4> s){
 uint64_t z=0;for(int i:s)z|=1ull<<i;
 vector<int> p;
 for(int i:s){for(int j=0;j<3;j++)if(!(z>>g.nb[i][j]&1))p.push_back(g.ei[i][j]);}
 assert(p.size()==4);return p;
}
bool one(G&g,vector<int> p,array<U,64>& w){
 for(auto t:allowed){
  array<U,64> u;u.fill(ALL);for(int j=0;j<4;j++){int e=p[j];u[abs(e)-1]=1u<<(e>0?t[j]:D[t[j]]);}
  if(g.rec(u,(1ull<<g.n)-1,w))return true;if(g.steps>g.limit)return false;
 }return false;
}
int main(int argc,char**argv){
 ios::sync_with_stdio(false);cin.tie(nullptr);init();init_allowed();
 int L=argc>1?atoi(argv[1]):2000,n=0;
 for(;;){
  vector<pair<string,string>> in;
  string g,st,w;int steps,k;
  while(in.size()<2048&&cin>>g>>st){if(st!="OK"){cin>>steps>>k;continue;}cin>>w>>steps>>k;in.emplace_back(g,w);}
  if(in.empty())break;
  vector<string> O(in.size());
  #pragma omp parallel for schedule(dynamic,32)
  for(int i=0;i<int(in.size());i++){
    auto [s,w]=in[i];G g(s,L);string o;int j=0;
    for(auto q:g.sq){
     auto p=ports(g,q);array<int,4> t;
     for(int k=0;k<4;k++){int e=p[k],x=w[abs(e)-1]-'A';t[k]=e>0?x:D[x];}
     if(!wire(t)){
       array<U,64> a;g.steps=0;
       o+=s+" "+to_string(q[0])+" "+to_string(q[1])+" "+to_string(q[2])+" "+to_string(q[3])+" ";
       if(one(g,p,a)){o+="OK ";for(int e=0;e<g.m;e++)o+=char('A'+__builtin_ctz(a[e]));}
       else o+=g.steps>L?"LIMIT":"NO";
       o+=" "+to_string(g.steps)+"\n";
     }
     j++;
    }
    O[i]=o;
  }
  for(auto&o:O)if(!o.empty())cout<<o;
 }
}
