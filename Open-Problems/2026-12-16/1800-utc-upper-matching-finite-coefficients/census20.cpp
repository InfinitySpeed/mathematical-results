#include <bits/stdc++.h>
using namespace std;
using P=array<uint64_t,11>;
P operator+(P a,const P &b){for(int i=0;i<11;++i)a[i]+=b[i];return a;}
P mul(const P&a,const P&b){P p={};for(int i=0;i<11;++i)for(int j=0;i+j<10;++j)p[i+j]+=a[i]*b[j];return p;}
P one={1};
int n; uint32_t E[20], stamp=0; vector<uint32_t> seen(1<<20); vector<P> memo(1<<20);
int pc(unsigned m){return __builtin_popcount(m);}
int first(unsigned m){return __builtin_ctz(m);}
const P& go(unsigned m) {
 if(!m)return one;
 if(seen[m]==stamp)return memo[m];
 unsigned selected=m;int u=0,best=4;
 while(selected){int v=first(selected);selected&=selected-1;int d=pc(E[v]&m);if(d<best){best=d;u=v;}if(best<=1)break;}
 unsigned left=m^(1u<<u); P z=go(left);
 for(unsigned w=E[u]&left;w;w&=w-1){const auto& y=go(left^(1u<<first(w)));for(int j=0;j<10;j++)z[j+1]+=y[j];}
 seen[m]=stamp;return memo[m]=z;
}
P leftP[1024],rightP[1024];
vector<pair<int,int>> crossE;
P crossAns;
void crossGo(int j,unsigned a,unsigned b,int d){
 P m=mul(leftP[a],rightP[b]);for(int i=0;i+d<11;i++)crossAns[i+d]+=m[i];
 for(;j<(int)crossE.size();j++){auto [u,v]=crossE[j];if((a&(1u<<u))&&(b&(1u<<v)))crossGo(j+1,a^(1u<<u),b^(1u<<v),d+1);}
}
// Independently tabulate numbers of matchings by their exact support in each side,
// then use a subset zeta transform. No vertex-deletion recurrence.
void within(int from,int sz,P* table){
 vector<pair<int,int>> f;
 for(int u=0;u<sz;u++)for(int v=u+1;v<sz;v++)if(E[from+u]&(1u<<(from+v)))f.emplace_back(u,v);
 for(int i=0;i<(1<<sz);i++)table[i]={};
 function<void(int,unsigned,int)> rec=[&](int j,unsigned m,int d){
  table[m][d]++;
  for(;j<(int)f.size();j++){auto [u,v]=f[j];unsigned q=(1u<<u)|(1u<<v);if(!(m&q))rec(j+1,m|q,d+1);}
 };
 rec(0,0,0);
 for(int bit=0;bit<sz;bit++)for(int m=0;m<(1<<sz);m++)if(m&(1<<bit))table[m]=table[m]+table[m^(1<<bit)];
}
P split(){
 int k=n/2;crossE.clear();crossAns={};
 within(0,k,leftP);within(k,n-k,rightP);
 for(int u=0;u<k;u++)for(int v=k;v<n;v++)if(E[u]&(1u<<v))crossE.emplace_back(u,v-k);
 crossGo(0,(1u<<k)-1,(1u<<(n-k))-1,0);return crossAns;
}
void decode(const string&s){
 assert(!s.empty()&&s[0]-63==n&&(int)s.size()==1+(n*(n-1)/2+5)/6);fill(E,E+n,0);
 int t=0;for(int v=1;v<n;v++)for(int u=0;u<v;u++,t++)if((s[1+t/6]-63)>>(5-t%6)&1){E[u]|=1u<<v;E[v]|=1u<<u;}
 unsigned reach=1,todo=1;while(todo){int u=first(todo);todo&=todo-1;todo|=E[u]&~reach;reach|=E[u];}
 assert(reach==(1u<<n)-1);for(int u=0;u<n;u++)assert(pc(E[u])==3);
}
int main(int argc,char**argv){
 int lo=argc>1?atoi(argv[1]):4,hi=argc>2?atoi(argv[2]):20,dual=argc>3?atoi(argv[3]):18;
 assert(4<=lo && lo<=hi && hi<=20 && lo%2==0 && hi%2==0);
 for(n=lo;n<=hi;n+=2){
  ifstream f("cub"+string(n<10?"0":"")+to_string(n)+".g6");assert(f);
  uint64_t count=0,rep=0,h=14695981039346656037ull;
  P maxp={};array<string,11> witnesses;P wins={}; map<P,uint64_t> hist;
  string s;while(f>>s){
   decode(s);stamp++;count++;P p=go((1u<<n)-1);
   if(n<=dual||count%97==1){assert(split()==p);rep++;}
   for(int k=0;k<=n/2;k++){h^=p[k];h*=1099511628211ull;if(p[k]>maxp[k]||count==1){maxp[k]=p[k];witnesses[k]=s;wins[k]=1;}else if(p[k]==maxp[k])wins[k]++;}
   hist[p]++;
  }
  cout<<"n "<<n<<" count "<<count<<" rep "<<rep<<" digest "<<hex<<h<<dec<<" distinct "<<hist.size()<<" jointly "<<hist[maxp]<<"\n";
  for(int k=0;k<=n/2;k++)cout<<k<<" "<<maxp[k]<<" "<<wins[k]<<" "<<witnesses[k]<<"\n";
  cout.flush();
 }
}
