#include <bits/stdc++.h>
using namespace std;
struct P {int b,c,d; string label;};
vector<P> pareto(vector<P> v){
 sort(v.begin(),v.end(),[](auto const&a,auto const&b){return make_tuple(a.c,a.b,-a.d)<make_tuple(b.c,b.b,-b.d);});
 vector<int> ft(1001,-1); vector<P> out;
 for(auto& q:v){
  const int p=q.b+1;int maxd=-1;
  for(int j=p;j>0;j-=j&-j)maxd=max(maxd,ft[j]);
  if(maxd>=q.d)continue;
  for(int j=p;j<(int)ft.size();j+=j&-j)ft[j]=max(ft[j],q.d);
  out.push_back(std::move(q));
 }
 return out;
}
struct Inv {int b,e,c,d,t;};
vector<int> decode(string const&s){
 int n=s[0]-63;assert(0<n&&n<=17);
 vector<int>a(n);int at=0;
 for(int j=1;j<n;j++)for(int i=0;i<j;i++,at++)
  if((s[1+at/6]-63)>>(5-at%6)&1){a[i]|=1<<j;a[j]|=1<<i;}
 return a;
}
Inv inv(const vector<int>& a){
 int n=a.size(),b=0,e=0,c=0,t=0;vector<int> twins(n);
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){
  int both=(1<<i)|(1<<j);
  if(!((a[i]^a[j])&~both))b++,twins[i]|=1<<j,twins[j]|=1<<i;
  else if(a[i]&a[j])e++;
 }
 // Walk first forces, not all triples: each legal first force has two
 // complement-neighbors in the white set, and forces a non-neighbor.
 static vector<unsigned> S(1<<17);static unsigned stamp=0;++stamp;
 for(int i=0;i<n;i++)for(int u=a[i];u;u&=u-1){
  int j=__builtin_ctz(u);
  for(int v=u&(u-1);v;v&=v-1){
   int k=__builtin_ctz(v);
   if(twins[j]>>k&1)continue;
   for(int w=((1<<n)-1)&~(a[i]|(1<<i));w;w&=w-1){
    const int z=(1<<j)|(1<<k)|(w&-w);
    if(S[z]!=stamp)S[z]=stamp,c++;
   }
  }
 }
 set<int> four;
 for(int i=0;i<n;i++)if(__builtin_popcount((unsigned)a[i])==3&&S[a[i]]==stamp){
  t++;
  for(int w=((1<<n)-1)&~(a[i]|(1<<i));w;w&=w-1)four.insert(a[i]|(w&-w));
 }
 return {b,e,c,(int)four.size(),t};
}
Inv direct(vector<int> a){
 int n=a.size(),b=0,e=0,c=0,d=0,t=0;
 vector<int> g(n+1);for(int i=0;i<n;i++)g[i]=((1<<(n+1))-1)&~(a[i]|(1<<i));
 g[n]=(1<<n)-1;
 auto success=[&](int w){
  while(w){bool found=false;for(int u=((1<<(n+1))-1)&~w;u;u&=u-1){
   const int x=w&g[__builtin_ctz(u)];
   if(x&&!(x&(x-1))){w^=x;found=true;break;}
  }
  if(!found)return false;}
  return true;
 };
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){
  const int ij=(1<<i)|(1<<j);
  b+=!success(ij);
  e+=success(ij|(1<<n));
  for(int k=j+1;k<n;k++){
   const int ijk=ij|(1<<k);
   c+=success(ijk); t+=success(ijk|(1<<n));
   for(int l=k+1;l<n;l++)d+=success(ijk|(1<<l));
  }
 }
 return {b,e,c,d,t};
}
int main(int argc,char**argv){
 int cap=argc>1?atoi(argv[1]):14;
 vector<vector<pair<Inv,string>>> comps(cap+1);
 string s;vector<int> counts(cap+1);set<array<int,6>> seen;long long check=0;
 while(cin>>s){
  auto g=decode(s);const int n=g.size();assert(n<=cap);
  counts[n]++;
  if(n<2)continue;
  auto x=inv(g);
  if(n<=10 || counts[n]%4201==0){
   auto y=direct(g); assert(tie(x.b,x.e,x.c,x.d,x.t)==tie(y.b,y.e,y.c,y.d,y.t));++check;
  }
  if(seen.insert({n,x.b,x.e,x.c,x.d,x.t}).second)comps[n].push_back({x,s});
 }
 cout<<"literal controls "<<check<<"\n"; for(int i=1;i<=cap;i++)cout<<"cores "<<i<<" "<<counts[i]<<" "<<comps[i].size()<<"\n";
 for(int n=5;n<=36;n++){
  vector<vector<P>> C(cap+1),D(n+1);D[0]={{0,0,0,""}};
  for(int k=2;k<=min(n,cap);k++){
   for(auto const&[x,s]:comps[k])C[k].push_back({x.b,x.c+(n-k)*x.e,x.d+(n-k)*x.t,s});
   C[k]=pareto(move(C[k]));
  }
  long long joined=0;
  for(int h=2;h<=n;h++){
   vector<P> Z;
   for(int k=2;k<=min(h,cap);k++)for(auto const&a:C[k])for(auto const&b:D[h-k]){
    Z.push_back({a.b+b.b,a.c+b.c,a.d+b.d,a.label+" "+b.label});
   }
   joined+=Z.size();D[h]=pareto(move(Z));
  }
  long long best=LLONG_MIN;P top{};int h0=-1;
  for(int h=0;h<=n;h++)for(auto const& x:D[h])if(x.d>0){
    int u=n-h,tw=x.b+u*(u-1)/2;
    long long value=1LL*(n*(n-1)/2-tw)*x.d-1LL*x.c*x.c;
    if(value>best){best=value;top=x;h0=h;}
  }
  cout<<"order "<<n<<" "<<best<<" "<<joined<<" "<<h0<<" "<<top.b<<" "<<top.c<<" "<<top.d<<top.label<<"\n";
 }
}
