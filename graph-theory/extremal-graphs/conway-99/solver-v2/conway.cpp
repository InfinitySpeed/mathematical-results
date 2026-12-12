#include <algorithm>
#include <array>
#include <charconv>
#include <functional>
#include <map>
#include "axis.hpp"
#include <cstdint>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
#include <utility>
using namespace std;
using V=vector<int>;
using T=array<int,3>;
struct Cnf {
 int nv=1; size_t nc=0; V buf; int gate(){return ++nv;}
 Cnf(){add({1});}
 void add(V a){int w=0;for(int l:a){if(l==1)return;if(l!=-1)a[w++]=l;}++nc;buf.insert(buf.end(),a.begin(),a.begin()+w);buf.push_back(0);}
 void clause(initializer_list<int> a){add(V(a));}
 void guarded(V a,int g){a.push_back(-g);add(move(a));}
 void sink(const string &fn){ofstream f(fn);if(!f)throw runtime_error("cannot write CNF");
  f<<"p cnf "<<nv<<' '<<nc<<'\n';
  string block;block.reserve(1<<20);for(int l:buf){char b[16];auto r=to_chars(b,b+sizeof(b),l);block.append(b,r.ptr);block+=l?' ':'\n';if(block.size()>(1<<19)){f<<block;block.clear();}}f<<block;
 }
 // Threshold recurrence. With tight=false only the forward implications
 // are necessary; the selected upper threshold is forbidden.
 V count(const V &a,int n,bool tight){
  V q(n+1,-1);q[0]=1;int i=0;
  for(int x:a){++i;V p(n+1,-1);p[0]=1;
   for(int j=1;j<=min(n,i);++j){int r=gate();p[j]=r;
    clause({-q[j],r});clause({-q[j-1],-x,r});
    if(tight){clause({-r,q[j],q[j-1]});clause({-r,q[j],x});}
   }q.swap(p);
  }return q;
 }
 void upper(const V &a,int k,int g=1){if(k<0){clause({-g});return;}if(k>=int(a.size()))return;
  if(k==0){for(int l:a)clause({-g,-l});return;}
  V q(k+1,-1);q[0]=1;int i=0;
  for(int x:a){clause({-g,-q[k],-x});if(++i==int(a.size()))break;
   V p(k+1,-1);p[0]=1;
   for(int j=1;j<=min(i,k);j++){p[j]=gate();clause({-q[j],p[j]});clause({-q[j-1],-x,p[j]});}
   q.swap(p);
  }
 }
 void exact(const V &a,int k,int g=1){if(k<0||k>int(a.size())){clause({-g});return;}
  if(k==0||k==int(a.size())){for(int l:a)clause({-g,k?l:-l});return;}
  if(k<=2){
   upper(a,k,g);guarded(a,g);
   if(k==2)for(size_t i=0;i<a.size();i++){V notAlone=a;notAlone[i]=-notAlone[i];guarded(move(notAlone),g);}
   return;
  }
  auto x=count(a,k+1,true);clause({-g,x[k]});clause({-g,-x[k+1]});
 }
 int all(const V &a){int r=gate();V rev{r};for(int l:a){clause({-r,l});rev.push_back(-l);}add(move(rev));return r;}
 int oneWayAnd(int a,int b){int x=gate();clause({-a,-b,x});return x;}
 int both(int a,int b){if(a==1)return b;if(b==1)return a;if(a==-1||b==-1)return -1;
  int t=gate();clause({-a,-b,t});clause({a,-t});clause({b,-t});return t;}
 int xor2(int a,int b){
  if(a==1)return -b;
  if(a==-1)return b;
  if(b==1)return -a;
  if(b==-1)return a;
  int t=gate();clause({a,b,-t});clause({-a,-b,-t});clause({a,-b,t});clause({-a,b,t});return t;
 }
 int majority(int a,int b,int c){
  int t=gate();for(auto p:{pair<int,int>{a,b},{a,c},{b,c}}){clause({-p.first,-p.second,t});clause({p.first,p.second,-t});}
  return t;
 }
 void sumLower(V in,int bound){
  if(bound<=0)return;
  if(bound>int(in.size())){add({});return;}
  array<V,16> b;b[0]=move(in);V out;
  for(size_t i=0;i+1<b.size();i++){
   auto &q=b[i];while(q.size()>2){
    int a=q.back();q.pop_back();int c=q.back();q.pop_back();int d=q.back();q.pop_back();
    q.push_back(xor2(xor2(a,c),d));b[i+1].push_back(majority(a,c,d));
   }if(q.size()==2){out.push_back(xor2(q[0],q[1]));b[i+1].push_back(both(q[0],q[1]));}
   else out.push_back(q.empty()?-1:q[0]);
  }
  for(size_t i=0;i<out.size();i++)if(bound>>i&1){
   V t{out[i]};for(size_t j=i+1;j<out.size();j++)t.push_back((bound>>j&1)?-out[j]:out[j]);add(move(t));
  }
 }
};
struct Bits{
 uint64_t l=0,h=0;
 void put(int i){if(i<64)l|=1ull<<i;else h|=1ull<<(i-64);}
 int inter(Bits b)const{return __builtin_popcountll(l&b.l)+__builtin_popcountll(h&b.h);}
};
struct Model {
 int n,d,m,outer,target,initial,keep,cap; Cnf w;
 array<array<int,16>,99> U{};bool global=false;
 array<array<int,99>,99> E{};array<array<int,7>,7> G{};
 vector<pair<int,int>> labels; V ee; array<array<int,14>,14>B{};
 Model(int nn,int tg):n(nn),d(nn==9?4:14),m(d/2),outer(d+1),target(tg),cap(nn==9?1:15){
  for(int i=1;i<=d;i++)for(int j=i+1;j<=d;j++)if(axis(i)!=axis(j)){
   B[i-1][j-1]=B[j-1][i-1]=outer+int(labels.size());labels.push_back({i,j});}
  if(outer+int(labels.size())!=n)throw runtime_error("bad parameters");
  for(int i=0;i<n;++i){E[i][i]=-1;
   for(int j=i+1;j<n;++j){int a;
    if(!i)a=j<=d?1:-1;else if(j<=d)a=axis(i)==axis(j)?1:-1;
    else if(i<=d){auto [u,v]=labels[j-outer];a=(i==u||i==v)?1:-1;}
    else{a=w.gate();ee.push_back(a);}
    E[i][j]=E[j][i]=a;
   }}initial=keep=w.nv;
 }
 void allocate(bool enable){
  global=enable&&target>0;
  if(global)for(int v=0;v<n;v++)for(int j=1;j<=cap;j++)U[v][j]=w.gate();
  keep=w.nv;
 }
 static int axis(int x){return (x-1)/2;}
 int p(int i,int s,int j,int t)const{return B[2*i+s][2*j+t];}
 bool has(int x,int a)const{auto [u,v]=labels[x-outer];return a==u||a==v;}
 array<int,4> sq(int a,int b)const{return {p(a,0,b,0),p(a,0,b,1),p(a,1,b,0),p(a,1,b,1)};}
 void basics(bool full,bool degree,bool canonical,bool filters,bool rootMax,int partial,bool relaxedMini){
  for(int x=outer;x<n;x++){
   if(degree||relaxedMini){V t;for(int y=outer;y<n;y++)if(x!=y)t.push_back(E[x][y]);w.exact(t,d-2);}
   if(!relaxedMini)for(int a=1;a<=d;a++){V u;for(int y=outer;y<n;y++)if(x!=y&&has(y,a))u.push_back(E[x][y]);
    int mate=((a-1)^1)+1;w.exact(u,2-has(x,a)-has(x,mate));}
  }
  if(full||partial)for(int x=outer;x<n;x++)for(int y=x+1;y<n;y++){
   int fixed=0;for(int a=1;a<=d;a++)fixed+=has(x,a)&&has(y,a);
   if(!full&&!fixed)continue;
   V s{E[x][y]};for(int z=outer;z<n;z++)if(z!=x&&z!=y)s.push_back(w.oneWayAnd(E[x][z],E[y][z]));
   w.upper(s,2-fixed);
  }
  V g;
  for(int a=0;a<m;a++)for(int b=a+1;b<m;b++){
   auto s=sq(a,b);int id=w.all({E[s[0]][s[1]],E[s[0]][s[2]],E[s[3]][s[1]],E[s[3]][s[2]],-E[s[0]][s[3]],-E[s[1]][s[2]]});
   G[a][b]=G[b][a]=id;g.push_back(id);
  }
  int need=(9*target+n-1)/n;
  // Relabel axes so a grid through the maximal-grid root uses axes 0,1.
  if(need>0)w.clause({G[0][1]});
  if(n==99&&filters)w.upper(g,15);
  if(n==99&&canonical){
   ax::Table t(filters);
   V keep;int nlab=0;for(int a:t.reps)if(__builtin_popcount(unsigned(a))>=need)keep.push_back(a);
   for(int j=need;j<=21;j++){int z=filters?t.admissibleLabels[j]:t.labels[j];nlab+=need?z*j/21:z;}
   cerr<<"axis catalogue "<<keep.size()<<" classes, covering "<<nlab<<" labelled patterns under the same root-edge normalization\n";
   map<array<int,3>,int> memo;
   function<int(int,const V&)> trie=[&](int bit,const V &L)->int{
    if(L.empty())return -1;
    if(bit==21)return 1;
    V E0,E1;for(int a:L)(a>>bit&1?E1:E0).push_back(a);
    int l=trie(bit+1,E0),r=trie(bit+1,E1);
    if(l==r)return l;
    array<int,3> k{bit,l,r};auto p=memo.find(k);if(p!=memo.end())return p->second;
    int u=w.gate();memo[k]=u;w.clause({-u,g[bit],l});w.clause({-u,-g[bit],r});return u;
   };
   w.clause({trie(0,keep)});
  }
  if(global){
   auto p=w.count(g,cap,true);
   V all;
   for(int v=0;v<n;v++)for(int j=1;j<=cap;j++){
    int u=U[v][j];all.push_back(u);
    if(j>1)w.clause({-u,U[v][j-1]});
    if(v==0){w.clause({-u,p[j]});w.clause({u,-p[j]});}
    if(v&&rootMax)w.clause({-u,U[0][j]});
   }
   w.sumLower(move(all),target*9);
  }
  for(auto &x:g)x=-x;
  w.upper(g,int(g.size())-need);
 }
 void axisBalance(const string &axes){
  if(n!=99||axes.size()!=21||axes.find('?')!=string::npos)return;
  vector<pair<int,int>> pairs;vector<array<int,4>> missing;
  for(int a=0,ix=0;a<m;a++)for(int b=a+1;b<m;b++,ix++)if(axes[ix]=='0'){
   pairs.push_back({a,b});missing.push_back(sq(a,b));
  }
  for(int axis=0;axis<m;axis++){
   V f;for(size_t i=0;i<pairs.size();i++)if(pairs[i].first==axis||pairs[i].second==axis)f.push_back(int(i));
   if(f.empty()||f.size()>4)continue;
   for(size_t c=0;c<pairs.size();c++)for(int z:missing[c]){
    int rhs=0;V t;for(int e:f){
     auto [a,b]=pairs[e];auto [u,v]=pairs[c];
     rhs+=(size_t(e)==c)?2:(a!=u&&a!=v&&b!=u&&b!=v);
     for(int q:missing[e])if(z!=q)t.push_back(E[z][q]);
    }
    w.exact(t,rhs);
   }
  }
 }
 void defectCore(const string &axes,bool project){
  if(n!=99||axes.size()!=21||axes.find_first_not_of("01")!=string::npos)
   throw runtime_error("defect core needs a full 21-bit axis profile");
  V points;vector<pair<int,int>> pairs;vector<array<int,4>> missing,present;
  array<pair<int,int>,99> frame{};array<bool,99> in{};
  for(int a=0,ix=0;a<m;a++)for(int b=a+1;b<m;b++,ix++){
   auto q=sq(a,b);for(int z:q)frame[z]={a,b};
   if(axes[ix]=='1'){present.push_back(q);continue;}
   pairs.push_back({a,b});missing.push_back(q);
   for(int z:q){points.push_back(z);in[z]=true;}
   V l;for(int u:q)for(int v:q)if(u<v)l.push_back(E[u][v]);
   for(int i=0;i<6;i++)for(int j=i+1;j<6;j++)for(int k=j+1;k<6;k++)w.clause({-l[i],-l[j],-l[k]});
  }
  axisBalance(axes);
  for(int x:points){
   auto [u,v]=frame[x];int degree=2;
   for(auto [a,b]:pairs)degree+=a!=u&&a!=v&&b!=u&&b!=v;
   V row;for(int y:points)if(x!=y)row.push_back(E[x][y]);w.exact(row,degree);
   for(int a=1;a<=d;a++){
    V s;for(int y:points)if(y!=x&&has(y,a))s.push_back(E[x][y]);
    int mate=((a-1)^1)+1;int k=2-has(x,a)-has(x,mate);
    if(axis(a)==u||axis(a)==v)w.exact(s,k);else w.upper(s,k);
   }
  }
  auto allowed=[&](int x,int y){
   if(in[y]||in[x]==in[y])return x!=y;
   auto [a,b]=frame[x];auto [u,v]=frame[y];return a!=u&&a!=v&&b!=u&&b!=v;
  };
  if(project){
   for(int x:points)for(auto Q:present)if(allowed(x,Q.front())){
    V s;for(int y:Q)s.push_back(E[x][y]);w.exact(s,1);
   }
   for(int x:points)for(int a=1;a<=d;a++){
    V s;for(int y=outer;y<n;y++)if(allowed(x,y)&&has(y,a))s.push_back(E[x][y]);
    int mate=((a-1)^1)+1;w.exact(s,2-has(x,a)-has(x,mate));
   }
   for(auto Q:present)for(int z:Q)for(int a=0;a<m;a++){
    int k=0;V s;for(size_t i=0;i<missing.size();i++){
     auto [u,v]=pairs[i];if((u!=a&&v!=a)||!allowed(missing[i].front(),z))continue;
     k++;for(int q:missing[i])s.push_back(E[q][z]);
    }
    w.exact(s,k);
   }
  }
  for(int x:points)for(int y:points)if(x<y){
   int k=2;for(int a=1;a<=d;a++)k-=has(x,a)&&has(y,a);
   V s{E[x][y]};
   if(project){
    for(int z=outer;z<n;z++)if(allowed(x,z)&&allowed(y,z))s.push_back(w.both(E[x][z],E[y][z]));
    w.exact(s,k);
   }else{
    for(int z:points)if(x!=z&&y!=z)s.push_back(w.oneWayAnd(E[x][z],E[y][z]));
    w.upper(s,k);
   }
  }
  cerr<<"defect core: "<<points.size()<<" far vertices"<<(project?" plus projections":"")<<"\n";
 }
 void rootPropagation(bool fullFactors){
  if(n!=99)return;
  for(int i=0;i<m;i++)for(int j=i+1;j<m;j++){
   auto Q=sq(i,j);int live=G[i][j];V iq(Q.begin(),Q.end());
   V six;for(int a=0;a<4;a++)for(int b=a+1;b<4;b++)six.push_back(E[Q[a]][Q[b]]);
   // Davis: a nongrid far cell has at most two internal edges.
   for(int a=0;a<6;a++)for(int b=a+1;b<6;b++)for(int c=b+1;c<6;c++)
    w.clause({live,-six[a],-six[b],-six[c]});
   // Every full grid dominates its entire outside, not merely the
   // model's first grid. Emit pairs directly for width 4.
   for(int z=outer;z<n;z++){
    if(find(iq.begin(),iq.end(),z)!=iq.end())continue;
    auto [a,b]=labels[z-outer];bool touch=axis(a)==i||axis(a)==j||axis(b)==i||axis(b)==j;
    V eq;for(int q:Q)eq.push_back(E[z][q]);
    if(touch){for(int r:eq)w.clause({-live,-r});}
    else{
     for(int a=0;a<4;a++)for(int b=a+1;b<4;b++)w.clause({-live,-eq[a],-eq[b]});
     w.guarded(move(eq),live);
    }
   }
   if(fullFactors)for(int a=1;a<=d;a++)if(axis(a)!=i&&axis(a)!=j)for(int q:Q){
    V t;for(int b=1;b<=d;b++)if(axis(b)!=i&&axis(b)!=j&&axis(b)!=axis(a))t.push_back(E[q][B[a-1][b-1]]);
    w.exact(t,2,live);
   }
  }
 }
 void factor(){
  if(!target||n!=99)return;
  auto s=sq(0,1);
  // F_0 consists of the ten remaining near vertices. Each of its 40
  // nonmatching pairs has exactly one fixed outer common-neighbour label.
  for(int z=outer;z<n;z++){auto [a,b]=labels[z-outer];if(axis(a)<2||axis(b)<2)continue;
   V t;for(int q:s)t.push_back(E[z][q]);w.exact(t,1);
  }
  for(int a=5;a<=d;a++)for(int q:s){V t;for(int b=5;b<=d;b++)if(axis(a)!=axis(b))t.push_back(E[q][B[a-1][b-1]]);
   w.exact(t,2);
  }
 }
 static bool alignedMask(int A){
  int counts[3][16]={};
  for(int x=0;x<2;x++)for(int y=0;y<2;y++)for(int z=0;z<2;z++){
   int f=4*x+2*y+z;
   for(int o=0;o<8;o++){int a=(o>>2)&1,b=(o>>1)&1,c=o&1;
    int a1=2*x+y,a2=2*(x^a)+z,a3=2*(y^b)+(z^c);
    bool keep=(o==7)||(!o&&(A>>f&1));
    if(o==3||o==5||o==6){bool covered=false;
     for(int t=0;t<8;t++)if(A>>t&1){int u=t>>2,v=(t>>1)&1,w=t&1;
      if((!a&&a1==2*u+v&&a2==2*u+w)||(!b&&a1==2*u+v&&a3==2*v+w)||(!c&&a2==2*u+w&&a3==2*v+w))covered=true;
     }
     keep=!covered;
    }
    if(keep){counts[0][4*a1+a2]++;counts[1][4*a1+a3]++;counts[2][4*a2+a3]++;}
   }
  }
  for(int i=0;i<4;i++)for(int j=0;j<4;j++){
   if(counts[0][4*i+j]!=1+((i>>1)!=(j>>1)))return false;
   if(counts[1][4*i+j]!=1+((i&1)!=(j>>1)))return false;
   if(counts[2][4*i+j]!=1+((i&1)!=(j&1)))return false;
  }return true;
 }
 void triples(){
  if(n!=99)return;
  V bad;int good=0;for(int A=0;A<256;A++)if(__builtin_popcount(unsigned(A))==4){if(alignedMask(A))good++;else bad.push_back(A);}
  if(good!=16)throw runtime_error("aligned-mask table");
  for(int i=0;i<m;i++)for(int j=i+1;j<m;j++)for(int k=j+1;k<m;k++){
   V q{G[i][j],G[i][k],G[j][k]};int live=w.all(q);V all;
   for(int f=0;f<8;f++){
    int a=f>>2,b=(f>>1)&1,c=f&1;
    int q0=p(i,a,j,b),q1=p(i,a,k,c),q2=p(j,b,k,c), flag=w.gate();
    all.push_back(flag);
    for(int z=outer;z<n;z++){
     auto [u,v]=labels[z-outer];int x=axis(u),y=axis(v);
     if(x==i||x==j||x==k||y==i||y==j||y==k)continue;
     w.clause({-live,-E[z][q0],-E[z][q1],-E[z][q2],flag});
    }
   }
   w.upper(all,4,live);
   for(int A:bad){V c;for(int j=0;j<8;j++)if(A>>j&1)c.push_back(-all[j]);w.guarded(move(c),live);}
  }
 }
};
struct Graph {
 array<Bits,99> bits{};
 array<array<bool,99>,99> a{};
 explicit Graph(Model &m,const V &t){
  for(int i=0;i<m.n;i++)for(int j=i+1;j<m.n;j++){
   int l=m.E[i][j];bool e=l==1||(l>1&&t[l]==1);a[i][j]=a[j][i]=e;
   if(e){bits[i].put(j);bits[j].put(i);}
  }
 }
};
V modelFile(const string&name,int n){
 ifstream f(name);if(!f)throw runtime_error("model file");V t(n+1);
 string line;bool sat=false;while(getline(f,line)){
  if(line=="s SATISFIABLE")sat=true;
  if(line.empty()||line[0]!='v')continue;
  size_t i=1;while(i<line.size()){while(i<line.size()&&line[i]==' ')i++;if(i==line.size())break;
   size_t end=line.find(' ',i);if(end==string::npos)end=line.size();
   int l=stoi(line.substr(i,end-i));i=end;
   if(l&&abs(l)<=n){if(t[abs(l)]&&t[abs(l)]!=l/abs(l))throw runtime_error("conflicting assignment");t[abs(l)]=l/abs(l);}
  }
 }if(!sat)throw runtime_error("missing SAT status");for(int l=2;l<=n;l++)if(!t[l])throw runtime_error("incomplete edge assignment");return t;
}
static void emit(const V &v){for(int l:v)if(l!=-1)cout<<l<<' ';cout<<"0\n";}
static V triReason(Model &m,T t){return {-m.E[t[0]][t[1]],-m.E[t[0]][t[2]],-m.E[t[1]][t[2]]};}
int localBudget(Model &m,const Graph &g,const V &t){
 if(!m.global)return 0;
 int cuts=0;
 for(int v=1;v<m.n;v++){
  if(t[m.U[v][1]]<=0)continue;
  V N;array<bool,99> near{};for(int u=0;u<m.n;u++)if(g.a[v][u]){N.push_back(u);near[u]=true;}
  if(int(N.size())!=m.d)throw runtime_error("degree constraint while checking budget");
  array<int,14> link{};
  for(int i=0;i<m.d;i++)for(int j=0;j<m.d;j++)if(g.a[N[i]][N[j]])link[i]|=1<<j;
  vector<pair<int,int>> match;array<unsigned char,1<<14> dead{};
  function<bool(int)> pick=[&](int mask){
   if(!mask)return true;
   if(dead[mask])return false;
   int i=__builtin_ctz(unsigned(mask));int av=link[i]&mask;
   while(av){int j=__builtin_ctz(unsigned(av));av&=av-1;
    match.emplace_back(i,j);
    if(pick(mask^(1<<i)^(1<<j)))return true;
    match.pop_back();
   }dead[mask]=1;return false;
  };
  if(!pick((1<<m.d)-1))continue;
  array<array<int,14>,14> far{};for(auto &row:far)row.fill(-1);
  for(int i=0;i<m.d;i++)for(int j=i+1;j<m.d;j++){
   int a=N[i],b=N[j];for(int z=0;z<m.n;z++)if(z!=v&&!near[z]&&g.a[a][z]&&g.a[b][z]){
    far[i][j]=far[j][i]=z;break;
   }
  }
  vector<V> no;
  const array<array<int,3>,6> spec{{{0,1,1},{0,2,1},{1,3,1},{2,3,1},{0,3,0},{1,2,0}}};
  for(int i=0;i<m.m;i++)for(int j=i+1;j<m.m;j++){
   auto [a,b]=match[i];auto [c,d]=match[j];
   array<pair<int,int>,4> ij{{{a,c},{a,d},{b,c},{b,d}}};
   for(auto [r,s,e]:spec){
    auto [x,y]=ij[r];auto [w,z]=ij[s];
    int p=far[x][y],q=far[w][z];if(p<0||q<0||p==q||int(g.a[p][q])==e)continue;
    int bad=g.a[p][q]?-m.E[p][q]:m.E[p][q];
    no.push_back({-m.E[N[x]][p],-m.E[N[y]][p],-m.E[N[w]][q],-m.E[N[z]][q],bad});
    break;
   }
  }
  int sizes=m.m*(m.m-1)/2;int bound=max(0,sizes-int(no.size()));
  if(bound>=m.cap||t[m.U[v][bound+1]]<=0)continue;
  // Emit the tight local upper bound, plus a short weaker implication
  // if it can avoid at least three patch witnesses.
  V witness;
  for(int u:N)witness.push_back(-m.E[v][u]);
  for(auto [i,j]:match)witness.push_back(-m.E[N[i]][N[j]]);
  auto save=[&](int j,int count){
   V clause=witness;clause.push_back(-m.U[v][j]);
   for(int i=0;i<count;i++)clause.insert(clause.end(),no[i].begin(),no[i].end());
   sort(clause.begin(),clause.end());clause.erase(unique(clause.begin(),clause.end()),clause.end());emit(clause);cuts++;
  };
  save(bound+1,int(no.size()));
  int high=m.cap;while(high>bound&&t[m.U[v][high]]<=0)--high;
  if(high>=bound+4)save(high,sizes-high+1);
 }
 return cuts;
}
int inspect(Model &m,Graph &g,const V &t,bool prisms,bool profile){
 vector<T> ts;
 for(int i=0;i<m.n;i++)for(int j=i+1;j<m.n;j++)if(g.a[i][j])for(int k=j+1;k<m.n;k++)if(g.a[i][k]&&g.a[j][k])ts.push_back({i,j,k});
 if(ts.size()>1200)throw runtime_error("not a model of base degree constraints");
 int nt=int(ts.size()); vector<V> nb(nt);vector<vector<unsigned char>> cr(nt,vector<unsigned char>(nt,127));
 for(int i=0;i<nt;i++)for(int j=i+1;j<nt;j++){
  bool dis=true,match=true;int c=0,u[3]={},v[3]={};
  for(int r=0;r<3;r++)for(int s=0;s<3;s++){if(ts[i][r]==ts[j][s])dis=false;if(g.a[ts[i][r]][ts[j][s]]){c++;if(++u[r]>1||++v[s]>1)match=false;}}
  if(!dis)continue;
  cr[i][j]=cr[j][i]=c;
  if(c==3&&match){nb[i].push_back(j);nb[j].push_back(i);}
 }
 int budgetCuts=localBudget(m,g,t);
 if(budgetCuts)cerr<<"global-budget cuts "<<budgetCuts<<"\n";
 int cuts=0;
 if(prisms&&m.n==99)for(int i=0;i<nt&&cuts<256;i++)for(int j=i+1;j<nt&&cuts<256;j++){
  int x=cr[i][j];int cap=x==127?0:x==0?3:x==1?1:x==2?0:x==3?1:nt;
  if(int(min(nb[i].size(),nb[j].size()))<=cap)continue;
  V q;set_intersection(nb[i].begin(),nb[i].end(),nb[j].begin(),nb[j].end(),back_inserter(q));
  if(int(q.size())<=cap)continue;
  V cut;
  auto A=[&](int h){auto v=triReason(m,ts[h]);cut.insert(cut.end(),v.begin(),v.end());};
  A(i);A(j);
  if(x!=127)for(int u:ts[i])for(int v:ts[j])cut.push_back(g.a[u][v]?-m.E[u][v]:m.E[u][v]);
  for(int z=0;z<=cap;z++){int h=q[z];A(h);for(int u:ts[h]){for(int v:ts[i])if(g.a[u][v])cut.push_back(-m.E[u][v]);for(int v:ts[j])if(g.a[u][v])cut.push_back(-m.E[u][v]);}}
  sort(cut.begin(),cut.end());cut.erase(unique(cut.begin(),cut.end()),cut.end());emit(cut);cuts++;
 }
 if(profile&&m.n==99&&m.target==117){
  // The earlier exact slice-117 bound allows at most 22 nongrid prisms.
  // A concrete witness is two faces, their matching, the three forced
  // triangle tips and one absent tip edge. Each face pair is used once.
  int proofCount=0;V proof;
  for(int i=0;i<nt&&proofCount<23;i++)for(int j:nb[i])if(j>i&&proofCount<23){
   V part=triReason(m,ts[i]), b=triReason(m,ts[j]);part.insert(part.end(),b.begin(),b.end());
   T tips{-1,-1,-1};
   for(int r=0;r<3;r++)for(int v:ts[j])if(g.a[ts[i][r]][v]){
    int u=ts[i][r];
    for(int t=0;t<m.n;t++)if(g.a[u][t]&&g.a[v][t]&&find(ts[i].begin(),ts[i].end(),t)==ts[i].end()&&find(ts[j].begin(),ts[j].end(),t)==ts[j].end()){
     tips[r]=t;part.insert(part.end(),{-m.E[u][v],-m.E[u][t],-m.E[v][t]});break;
    }
   }
   if(*min_element(tips.begin(),tips.end())<0||tips[0]==tips[1]||tips[0]==tips[2]||tips[1]==tips[2])continue;
   int gap=0;for(int u=0;u<3&&!gap;u++)for(int v=u+1;v<3&&!gap;v++)if(!g.a[tips[u]][tips[v]])gap=m.E[tips[u]][tips[v]];
   if(!gap)continue;
   proofCount++;part.push_back(gap);proof.insert(proof.end(),part.begin(),part.end());
  }
  if(proofCount==23){sort(proof.begin(),proof.end());proof.erase(unique(proof.begin(),proof.end()),proof.end());emit(proof);cerr<<"slice-117 prism budget cut 1\n";}
 }
 int bad=0;
 for(int i=0;i<m.n;i++){
  int deg=0;for(int j=0;j<m.n;j++)deg+=g.a[i][j];
  if(deg!=m.d)throw runtime_error("model does not satisfy degree constraints");
  for(int j=i+1;j<m.n;j++){
   int exp=2-int(g.a[i][j]),v=g.bits[i].inter(g.bits[j]);if(v==exp)continue;
   bad++;if(bad>4096)continue;
   V c{g.a[i][j]?-m.E[i][j]:m.E[i][j]};
   if(v>exp){int witnesses=0;
    for(int k=0;k<m.n&&witnesses<exp+1;k++)if(g.a[i][k]&&g.a[j][k]){
     c.push_back(-m.E[i][k]);c.push_back(-m.E[j][k]);++witnesses;}
   }else{for(int k=0;k<m.n;k++)if(k!=i&&k!=j&&!(g.a[i][k]&&g.a[j][k])){
     int l=!g.a[i][k]?m.E[i][k]:m.E[j][k];if(!g.a[i][k]&&!g.a[j][k]&&m.E[j][k]==-1)l=-1;c.push_back(l);}
   }
   sort(c.begin(),c.end());c.erase(unique(c.begin(),c.end()),c.end());emit(c);
  }
 }
 if(!bad){
  int t=0;for(int i=0;i<nt;i++)for(int j:nb[i])if(j>i){V q;set_intersection(nb[i].begin(),nb[i].end(),nb[j].begin(),nb[j].end(),back_inserter(q));for(int k:q)t+=k>j;}
  if(t%2)throw runtime_error("odd number of parallel families");
  int ng=t/2;cerr<<"SRG valid; grids "<<ng<<"\n";
  if(ng>=m.target)return 20;
  // In a degree-exact model, an identical positive edge set is the same graph.
  V c;for(int x=m.outer;x<m.n;x++)for(int y=x+1;y<m.n;y++)if(g.a[x][y])c.push_back(-m.E[x][y]);emit(c);
 }
 cerr<<"prism cuts "<<cuts<<", bad pair codegrees "<<bad<<"\n";return 10;
}
int main(int argc,char **argv){
 try {
  if(argc<2)throw runtime_error("gen FILE [--mini] [--lazy] [--no-rules] [--target N] [--axes BITS]; inspect MODEL [--mini] [--no-rules] [--target N]");
  string task=argv[1];if(task=="plan"){
   if(argc!=3)throw runtime_error("plan TARGET");
   int target=stoi(argv[2]);if(target<0||target>231)throw runtime_error("target range");
   ax::Table t(true);
   V q=t.reps;sort(q.begin(),q.end(),[](int a,int b){int x=__builtin_popcount(unsigned(a)),y=__builtin_popcount(unsigned(b));return x==y?a<b:x>y;});
   for(int m:q){int s=__builtin_popcount(unsigned(m));if(s<(9*target+98)/99)continue;
    cout<<s<<' ';for(int i=0;i<21;i++)cout<<char('0'+(m>>i&1));cout<<'\n';}
   return 0;
  }
  if(task=="catalogue"){
   ax::Table t(false);
   cout<<"edges,classes,labelled,prior_support_classes,prior_support_labelled,admissible_classes,admissible_labelled\n";
   for(int i=0;i<=21;i++)cout<<i<<','<<t.counts[i]<<','<<t.labels[i]<<','<<t.old[i]<<','<<t.oldLabels[i]<<','<<t.admissible[i]<<','<<t.admissibleLabels[i]<<'\n';
   return 0;
  }
  if(task=="counter"){
   if(argc!=5)throw runtime_error("counter FILE N MIN");
   Cnf f;int n=stoi(argv[3]),k=stoi(argv[4]);if(n<0||n>32)throw runtime_error("counter N");
   V in;for(int a=0;a<n;a++)in.push_back(f.gate());f.sumLower(in,k);f.sink(argv[2]);return 0;
  }
  if(task=="selftest"){
   int legal=0;for(int a=0;a<256;a++)if(__builtin_popcount(unsigned(a))==4)legal+=Model::alignedMask(a);
   if(legal!=16)throw runtime_error("quadruple table");
   cout<<"aligned quadruples "<<legal<<"/70\n";return 0;
  }
  if(argc<3)throw runtime_error("missing input or output file");
  bool mini=false,lazy=false,factor=true,corners=true,prisms=true,diagnostic=false,diagBudget=false,degree=false,profile=true,global=true,canonical=true,filters=true,rootMax=true,rootProp=true,allFactors=false,spectral=true,coreProject=false;int target=-1,rootTri=-1,partial=0;string axes;bool test=false,ftest=false,miniCutTest=false;
  for(int i=3;i<argc;i++){string s=argv[i];
   if(s=="--mini")mini=true;else if(s=="--lazy")lazy=true;else if(s=="--no-rules")factor=corners=prisms=profile=false;
   else if(s=="--no-factor")factor=false;else if(s=="--no-corners")corners=false;else if(s=="--no-prisms")prisms=false;else if(s=="--no-profile")profile=false;
   else if(s=="--no-global")global=false;else if(s=="--no-canon")canonical=false;
   else if(s=="--no-local-filters")filters=false;else if(s=="--no-root-max")rootMax=false;else if(s=="--no-root-prop")rootProp=false;else if(s=="--all-factors")allFactors=true;else if(s=="--no-spectral")spectral=false;else if(s=="--core-project")coreProject=true;
   else if(s=="--eager-overlap")partial=1;else if(s=="--keep-degree")degree=true;else if(s=="--diagnostic")diagnostic=true;else if(s=="--diagnostic-budget")diagnostic=diagBudget=true;else if(s=="--mini-cut-control")miniCutTest=true;
   else if(s=="--target"&&i+1<argc)target=stoi(argv[++i]);else if(s=="--axes"&&i+1<argc)axes=argv[++i];else if(s=="--root-triangle"&&i+1<argc){rootTri=stoi(argv[++i]);if(rootTri<0||rootTri>1)throw runtime_error("root-triangle must be 0 or 1");}else if(s=="--corner-control")test=true;else if(s=="--factor-control")ftest=true;
   else throw runtime_error("unknown flag "+s);
  }
  if(target<0)target=mini?1:117;
  if(target>(mini?9:231))throw runtime_error("target range");
  Model m(mini?9:99,target);
  m.allocate(global&&(!diagnostic||diagBudget));
  if(miniCutTest&&(!mini||target||!lazy))throw runtime_error("mini cut control needs --mini --target 0 --lazy");
  if(ftest||test||!axes.empty()){canonical=false;rootMax=false;}
  if(task=="core"){
   Model m0(99,0);m0.defectCore(axes,coreProject);m0.w.sink(argv[2]);
   cerr<<"total variables "<<m0.w.nv<<", clauses "<<m0.w.nc<<"\n";return 0;
  }
  if(task=="gen"){
   m.basics(!lazy,degree,canonical,filters,rootMax,partial,miniCutTest);
   if(miniCutTest)m.w.clause({-m.E[5][6]});
   if(rootProp)m.rootPropagation(allFactors);
   if(factor)m.factor();
   if(corners)m.triples();
   if(rootTri>=0){
    V t;for(int a=0;a<m.m;a++)for(int b=a+1;b<m.m;b++)for(int c=b+1;c<m.m;c++){
     if(rootTri)t.push_back(m.w.all({m.G[a][b],m.G[a][c],m.G[b][c]}));
     else m.w.clause({-m.G[a][b],-m.G[a][c],-m.G[b][c]});
    }if(rootTri)m.w.add(move(t));
   }
   if(!axes.empty()){
    if(axes.size()!=size_t(m.m*(m.m-1)/2))throw runtime_error("axes length");
    int h=0;for(int i=0;i<m.m;i++)for(int j=i+1;j<m.m;j++){char c=axes[h++];if(c=='0'||c=='1')m.w.clause({c=='1'?m.G[i][j]:-m.G[i][j]});else if(c!='?')throw runtime_error("axes digit");}
   }
   if(spectral) m.axisBalance(axes);
   if(ftest){
    if(mini||!target)throw runtime_error("factor control needs a normalized grid");
    int u=m.p(2,0,3,0);
    m.w.clause({m.E[u][m.p(0,0,1,0)]});m.w.clause({m.E[u][m.p(0,1,1,1)]});
   }
   if(test){
    if(mini)throw runtime_error("corner control needs Conway parameters");
    for(auto g:{m.G[0][1],m.G[0][2],m.G[1][2]})m.w.clause({g});
    int z=0;for(int v=m.outer;v<m.n&&z<5;v++){
     auto [u,t]=m.labels[v-m.outer];if(Model::axis(u)<3||Model::axis(t)<3)continue;
     int a=z>>2,b=(z>>1)&1,c=z&1;z++;
     for(int q:{m.p(0,a,1,b),m.p(0,a,2,c),m.p(1,b,2,c)})m.w.clause({m.E[v][q]});
    }
   }
   m.w.sink(argv[2]);cerr<<"edge variables "<<m.ee.size()<<", total variables "<<m.w.nv<<", clauses "<<m.w.nc<<"\n";return 0;
  }
  if(task=="inspect"){
   auto t=modelFile(argv[2],m.keep);Graph g(m,t);
   array<array<bool,7>,7> flags{};int ng=0,ix=0;bool triple=false;
   for(int a=0;a<m.m;a++)for(int b=a+1;b<m.m;b++){
    auto q=m.sq(a,b);
    bool x=g.a[q[0]][q[1]]&&g.a[q[0]][q[2]]&&g.a[q[3]][q[1]]&&g.a[q[3]][q[2]]&&!g.a[q[0]][q[3]]&&!g.a[q[1]][q[2]];
    flags[a][b]=flags[b][a]=x;ng+=x;
    if(!axes.empty()&&(axes.size()!=size_t(m.m*(m.m-1)/2)||(axes[ix]!='?'&&axes[ix]!=char('0'+x))))throw runtime_error("assignment violates axis restrictions");
    ix++;
   }
   for(int a=0;a<m.m;a++)for(int b=a+1;b<m.m;b++)for(int c=b+1;c<m.m;c++)triple|=flags[a][b]&&flags[a][c]&&flags[b][c];
   if(!diagnostic&&(ng<(9*m.target+m.n-1)/m.n||(m.target&&!flags[0][1])||(rootTri>=0&&rootTri!=int(triple))))
    throw runtime_error("assignment violates root restrictions");
   return inspect(m,g,t,prisms,profile);
  }
  throw runtime_error("unknown subcommand");
 }catch(const exception &e){cerr<<e.what()<<'\n';return 2;}
}
