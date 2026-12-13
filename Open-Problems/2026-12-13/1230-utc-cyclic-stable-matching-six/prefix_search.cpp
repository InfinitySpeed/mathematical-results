#include <bits/stdc++.h>
using namespace std;
constexpr int N=7;
using P=array<int,N>;using I=array<P,3*N>;using D=array<int,3*N>;using U=uint32_t;
vector<P>Pm; vector<array<unsigned char,3*N>> mat; I row;
int ix=0; D dep,wt; int req[3*N][N],inv[3*N][N];
struct MKey{int a,b;};
vector<MKey> must;
int stable=0;
long long nchk=0;
void input(){
 for(int i=0;i<3*N;i++)for(int j=0;j<N;j++){int t;cin>>t;row[i][j]=t;inv[i][t]=j;}
 P p={0,1,2,3,4,5,6};do {Pm.push_back(p);}while(next_permutation(p.begin(),p.end()));
 for(auto&p:Pm)for(auto&q:Pm){array<unsigned char,3*N> a;for(int i=0;i<N;i++)a[i]=p[i],a[N+p[i]]=q[i],a[2*N+q[i]]=i;mat.push_back(a);}
}
void prep(const D&d){
 for(int i=0;i<3*N;i++)for(int j=0;j<N;j++){
  int z=0;for(int k=0;k<min(inv[i][j],d[i]);k++)z|=1<<row[i][k];req[i][j]=z;
 }
}
void poss(const auto&m,int*g,int*cr){
 for(int i=0;i<3*N;i++)g[i]=req[i][m[i]];
 fill(cr,cr+N,0);
 for(int c=0;c<N;c++)for(unsigned z=g[2*N+c];z;z&=z-1)cr[__builtin_ctz(z)]|=1<<c;
}
bool fast(const auto&m){
 int g[3*N],cr[N];poss(m,g,cr);
 for(int a=0;a<N;a++)if(cr[a])for(unsigned z=g[a];z;z&=z-1)if(g[N+__builtin_ctz(z)]&cr[a])return true;
 return false;
}
void scan(){
 D d;d.fill(N-1);prep(d);
 for(int i=0;i<(int)mat.size();i++){
  int g[3*N],cr[N];poss(mat[i],g,cr);int ua=-1,ub=-1,uc=-1,num=0;
  for(int a=0;a<N&&num<2;a++)if(cr[a])for(unsigned z=g[a];z&&num<2;z&=z-1){
   int b=__builtin_ctz(z);unsigned c=g[N+b]&cr[a];
   if(!c)continue;if(c&(c-1)){num=2;break;}num++;ua=a;ub=b;uc=__builtin_ctz(c);
  }
  if(!num)stable++;
  if(num==1){must.push_back({i,ua*49+ub*7+uc});dep[ua]=max(dep[ua],1+inv[ua][ub]);dep[N+ub]=max(dep[N+ub],1+inv[N+ub][uc]);dep[2*N+uc]=max(dep[2*N+uc],1+inv[2*N+uc][ua]);}
 }
}
int check(const D&d){
 prep(d);++nchk;
 for(int k: wt)if(k>0&&!fast(mat[k-1]))return k-1;
 for(int i=0;i<(int)mat.size();i++)if(!fast(mat[i])){
  wt[ix++%wt.size()]=i+1;return i;
 }
 return -1;
}
void printd(const char*label,const D&d){
 cout<<label<<" "<<accumulate(d.begin(),d.end(),0);for(int a:d)cout<<" "<<a;cout<<"\n"<<flush;
}
struct Clause{vector<U> opts;int idx;};
map<vector<U>,int> cv;
U lvl[3*N][N];
int nb=0;
long long visits=0;
vector<Clause> cls;
U bestmask=0;int bestcount=100;
unordered_map<U,int> dead;
vector<U> simplify(vector<U> a){
 sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());
 stable_sort(a.begin(),a.end(),[](U x,U y){return __builtin_popcount(x)<__builtin_popcount(y);});
 vector<U> r;for(U x:a)if(none_of(r.begin(),r.end(),[&](U y){return (x&y)==y;}))r.push_back(x);return r;
}
void make_clause(int i){
 int g[3*N],cr[N];poss(mat[i],g,cr);vector<U>a;
 for(int u=0;u<N;u++)for(unsigned zs=g[u];zs;zs&=zs-1){
  int v=__builtin_ctz(zs);
  for(unsigned cs=g[N+v]&cr[u];cs;cs&=cs-1){
   int w=__builtin_ctz(cs);
   a.push_back(lvl[u][inv[u][v]+1]|lvl[N+v][inv[N+v][w]+1]|lvl[2*N+w][inv[2*N+w][u]+1]);
  }
 }
 assert(!a.empty()&&none_of(a.begin(),a.end(),[](U e){return !e;}));
 a=simplify(a);
 sort(a.begin(),a.end());cv.emplace(move(a),i);
}
void dfs(U cur){
 ++visits;int cost=__builtin_popcount(cur);
 if(cost>=bestcount||!dead.try_emplace(cur,0).second)return;
 vector<U> br;int score=INT_MIN;
 for(auto& c:cls){
  bool done=false;vector<U> w;int minadd=100;
  for(U b:c.opts){
   U d=b&~cur;int add=__builtin_popcount(d);
   if(!d){done=true;break;}
   if(cost+add<bestcount){w.push_back(d);minadd=min(minadd,add);}
  }
  if(done)continue;
  if(w.empty())return;
  int sc=minadd*10-int(w.size())*30;
  if(sc>score){br=move(w);score=sc;}
 }
 if(br.empty()){bestcount=cost;bestmask=cur;return;}
 br=simplify(br);
 for(U b:br)dfs(cur|b);
}
void exact(){
 for(int i=0;i<3*N;i++)for(int j=1;j<N;j++){
  lvl[i][j]=lvl[i][j-1];if(j>dep[i])lvl[i][j]|=1u<<nb++;
 }
 assert(nb<32);prep(dep);vector<int> unset;
 for(int i=0;i<(int)mat.size();i++)if(!fast(mat[i]))unset.push_back(i);
 prep(D{6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6});
 for(int j:unset)make_clause(j);
 for(auto&[o,i]:cv)cls.push_back({o,i});
 sort(cls.begin(),cls.end(),[](auto&a,auto&b){return a.opts.size()<b.opts.size();});
 cout<<"REDUCED "<<nb<<" "<<unset.size()<<" "<<cls.size()<<"\n";
 for(auto&c:cls){cout<<"CLAUSE "<<c.idx;for(auto a:c.opts)cout<<" "<<a;cout<<"\n";}
 cout<<flush;dfs(0);
 D result=dep;for(int i=0;i<3*N;i++)for(int j=dep[i]+1;j<N;j++)if((bestmask&lvl[i][j])==lvl[i][j])result[i]=j;
 printd("GLOBAL",result);cout<<"OPT "<<visits<<" "<<dead.size()<<" "<<bestmask<<" "<<bestcount<<" "<<check(result)<<"\n"<<flush;
}

int main(int argc,char**argv){
 input();scan();cout<<"SCAN "<<mat.size()<<" "<<stable<<" "<<must.size()<<"\n"<<flush;printd("FORCED",dep);
 for(int i=0;i<3*N;i++)if(dep[i])for(auto p:must){
  int a=p.b/49,b=p.b/7%7,c=p.b%7;int j=-1;
  if(i==a)j=b;else if(i==N+b)j=c;else if(i==2*N+c)j=a;
  if(j>=0&&inv[i][j]+1==dep[i]){cout<<"LOWER "<<i<<" "<<p.a<<" "<<p.b<<"\n";break;}
 }
 cout<<flush;
 int z=check(dep);cout<<"FORCEDTEST "<<z<<"\n"<<flush;if(z<0){printd("EXACT",dep);return 0;}
 if(argc>=2&&string(argv[1])=="exact"){exact();return 0;}
 D best;best.fill(N-1);
 if(argc>=2&&string(argv[1])=="check"){
  D d;for(int i=0;i<3*N;i++)d[i]=atoi(argv[2+i]);cout<<"CHECK "<<check(d)<<"\n";return 0;
 }
 mt19937 gen(441);
 int rounds=argc>1?atoi(argv[1]):3;
 for(int rep=0;rep<rounds;rep++){
  D d;d.fill(N-1);vector<int> order(3*N);iota(order.begin(),order.end(),0);if(rep>0)shuffle(order.begin(),order.end(),gen);
  for(int i:order)for(int j=d[i]-1;j>=dep[i];j--){
   d[i]=j;int w=check(d);if(w>=0){d[i]=j+1;break;}
  }
  if(accumulate(d.begin(),d.end(),0)<accumulate(best.begin(),best.end(),0)){best=d;printd("BEST",d);}
 }
 printd("TERMINAL",best);for(int i=0;i<3*N;i++)if(best[i]>0){D t=best;t[i]--;cout<<"MINIMAL "<<i<<" "<<check(t)<<"\n";}
 cout<<"END "<<nchk<<"\n"<<flush;
}
