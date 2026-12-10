#include <lemon/smart_graph.h>
#include <lemon/matching.h>
#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
static inline U rev(U x,int n){x=((x&0x5555555555555555ULL)<<1)|((x>>1)&0x5555555555555555ULL); x=((x&0x3333333333333333ULL)<<2)|((x>>2)&0x3333333333333333ULL);x=((x&0x0f0f0f0f0f0f0f0fULL)<<4)|((x>>4)&0x0f0f0f0f0f0f0f0fULL);return __builtin_bswap64(x)>>(64-n);}
struct Port {U w; int side; bool operator<(const Port& a) const {return tie(w,side)<tie(a.w,a.side);}};
struct T {U c; int s;};
int main(int argc,char**argv){
 using Clock=chrono::steady_clock;
 auto tick=Clock::now();
 auto lap=[&](const char* label){auto now=Clock::now(); cerr<<"TIMING "<<label<<" "<<chrono::duration<double>(now-tick).count()<<'\n';tick=now;};
 int n=atoi(argv[2]),m=n-1,L=n+4;assert(5<=n&&n<=37); U V=1ULL<<m,mask=V-1;
 unordered_map<U,array<U,2>> p;set<U> cand;
 auto vrev=[&](U v){return rev(v,m);};
 auto wrev=[&](U w){return rev(w,n);};
 auto palin=[&](U v){return vrev(v)==v;};
 auto palw=[&](U w){return wrev(w)==w;};
 auto mkpal=[](U x,int k){return (x<<(k/2)) | rev(x>>(k%2),k/2);};
 for(int h=0;h<(1<<((n+1)/2));++h){U w=mkpal(h,n);cand.insert(w>>1);cand.insert(w&mask);}
 for(int h=0;h<(1<<((m+1)/2));++h){
   U v=mkpal(h,m);cand.insert(v); vector<Port> pp;
   for(int a:{0,1}){
     U w=(v<<1)|a, r=wrev(w);if(w!=r)pp.push_back({min(w,r),w<r?0:1});
     w=(U(a)<<m)|v;r=wrev(w);if(w!=r)pp.push_back({min(w,r),w<r?1:0});
   }
   sort(pp.begin(),pp.end());pp.erase(unique(pp.begin(),pp.end(),[](auto a,auto b){return a.w==b.w&&a.side==b.side;}),pp.end());assert(pp.size()<=2);
   p[v]={UINT64_MAX,UINT64_MAX};
   for(unsigned k=0;k<pp.size();++k) p[v][k]=2*pp[k].w+pp[k].side;
 }
 auto outsign=[&](U w){U r=wrev(w),e=2*min(w,r)+(w>r); auto &a=p.at(w>>1); assert(a[0]==e||a[1]==e); return a[0]==e?1:0;};
 auto insign=[&](U w){U r=wrev(w),e=2*min(w,r)+(w<r); auto &a=p.at(w&mask); assert(a[0]==e||a[1]==e); return a[0]==e?0:1;};
 vector<T> t;
 for(U v:cand) for(int s=0;s<(palin(v)?2:1);++s){
  int b=0;
  for(int a:{0,1}){
   U w=(v<<1)|a;if(!palw(w)&&(!palin(v)||outsign(w)==s))--b;
   w=(U(a)<<m)|v;if(!palw(w)&&(!palin(v)||insign(w)==s))++b;
  }
  for(int i=0;i< -b;++i)t.push_back({v,s});
 }
 assert(t.size()%2==0);
 int TN=t.size();assert(TN%2==0);
 vector<U> A;unordered_set<U> trackedPhysical;ifstream arcfile(argv[3]);U e;
 while(arcfile>>e){assert(e<rev(e,n)&&trackedPhysical.insert(e).second);A.push_back(e);}
 assert(arcfile.eof());
 for(U e:A){
    U a=e>>1,b=e&mask;
    t.push_back({vrev(a),palin(a)?1-outsign(e):0});
    t.push_back({b,palin(b)?insign(e):0});
 }
 auto mate=[&](T v){return palin(v.c)?T{v.c,1-v.s}:T{vrev(v.c),0};};
 bool splitmode=false;
 auto path=[&](T u,T v,uint64_t add,int len,vector<U>* out=nullptr){
  for(int i=len;i>0;--i){U w=(u.c<<1)|((add>>(i-1))&1),r=wrev(w);if(w==r||(!splitmode&&trackedPhysical.count(min(w,r))))return false;
    if(palin(u.c)&&u.s!=outsign(w))return false;
    if(out)out->push_back(min(w,r));
    u.c=w & mask;u.s=palin(u.c)?insign(w):0;
  } return u.c==v.c&&u.s==v.s;
 };


 cerr<<"terminals "<<t.size()<<endl;
 vector<T> t2;for(auto v:t)t2.push_back(mate(v));
 using namespace lemon;
 int N=t.size();const int S=1024, SF=4,K=L*S;
 lap("terminals");
 vector<vector<int>> member(N);
 vector<int>P(N), Z;
 unordered_map<U,int> price;
 unordered_map<uint64_t,vector<int>> known;
 auto add=[&](int i,int j,int d){
   assert(i<j);auto id=(uint64_t)i*N+j;auto &cur=known[id];
   if(find(cur.begin(),cur.end(),d)==cur.end())cur.push_back(d);
 };
 for(int i=0;i<TN;i+=2)add(i,i+1,L);for(int i=TN;i<N;i+=2)add(i,i+1,-1);
 int i,j,d;
 for(int k=0;k<=min(m,n/2+1);k++){
  vector<pair<U,int>> G; for(int j=0;j<N;j++)G.emplace_back(t2[j].c>>k,j);
  sort(G.begin(),G.end());
  U lb=(1ULL<<(m-k))-1, sb=(1ULL<<k)-1;
  for(int z=0;z<N;z++){
   U key=t[z].c&lb;
   for(auto it=lower_bound(G.begin(),G.end(),make_pair(key,z+1));it!=G.end()&&it->first==key;it++)
     if(path(t[z],t2[it->second],t2[it->second].c&sb,k))add(z,it->second,k);
  }
  cerr<<"seed d "<<k<<" edges "<<known.size()<<endl;
 }
 lap("seed");
 auto cost=[&](const vector<U>& W){int q=0;for(U u:W){auto it=price.find(u);if(it!=price.end())q+=it->second;}return q;};
 auto simple=[](const vector<U>& W){U b=0;
   for(size_t i=0;i<W.size();++i){U e=W[i];U z=1ULL<<((e^(e>>9)^(e>>19))&63);if((b&z)&&find(W.begin(),W.begin()+i,e)!=W.begin()+i)return false;b|=z;}
   return true;
 };
 auto plen=[&](int i,int j,int d,vector<U>& W){
   W.clear();if(d==L||d==-1)return true;
   if(d<=m)return path(t[i],t2[j],t2[j].c&((1ULL<<d)-1),d,&W)&&simple(W);
   int top=INT_MAX;vector<U>X;X.reserve(d);
   for(int p=0;p<(1<<(d-m));++p){
     X.clear(); if(path(t[i],t2[j],((uint64_t)p<<m)|t2[j].c,d,&X)&&simple(X)){
       int q=cost(X);
       if(q<top){W=X;top=q;}
     }
   }
   return top!=INT_MAX;
 };
 vector<U> W;W.reserve(30);
 long long best=0;

 unordered_set<U> tracked; for(auto [e,p]:price)tracked.insert(e); int limit=atoi(argv[1]);
 for(int iter=0,steps=0;iter<limit;++iter){
   SmartGraph g;vector<SmartGraph::Node> X(N);for(auto &u:X)u=g.addNode();
   SmartGraph::EdgeMap<int> C(g), D(g);
   for(auto &[k,R]:known){
     int i=k/N,j=k%N,val=INT_MIN,bd=0;
     for(int d:R){if(!plen(i,j,d,W))continue;int q=K-S*d-cost(W);if(q>val){val=q;bd=d;}}
     if(val!=INT_MIN){auto e=g.addEdge(X[i],X[j]);C[e]=val;D[e]=bd;}
   }
   
   lap("graph");
   MaxWeightedPerfectMatching<SmartGraph,SmartGraph::EdgeMap<int>> mm(g,C);assert(mm.run());
   for(int i=0;i<N;++i){P[i]=mm.nodeValue(X[i]);member[i].clear();}
   Z.resize(mm.blossomNum());
   long long total=0;for(int x:P)total+=x;
   for(int b=0;b<mm.blossomNum();++b){
     Z[b]=mm.blossomValue(b);assert(Z[b]>=0);total+=1LL*Z[b]*(mm.blossomSize(b)/2);
     if(Z[b])for(decltype(mm)::BlossomIt q(mm,b);q!=INVALID;++q)member[g.id(q)].push_back(b);
   }
   lap("matching+dual");
   int fails=0;
   for(int d=0;d<=L;++d){
     vector<pair<U,int>> Q;
     for(int j=0;j<N;++j)Q.push_back({(d>=m?0:t2[j].c>>d),j});
     sort(Q.begin(),Q.end(),[&](auto a,auto b){return a.first!=b.first?a.first<b.first:P[a.second]<P[b.second];});
     U pm=d>=m?0:(1ULL<<(m-d))-1;
     
     for(int i=0;i<N;++i){
       U key=t[i].c & pm;
       for(auto it=lower_bound(Q.begin(),Q.end(),make_pair(key,0),[](auto u,auto v){return u.first<v.first;});it!=Q.end()&&it->first==key;++it){
         int j=it->second, gap=SF*(K-S*d)-P[i]-P[j];
         if(gap<=0)break;if(i>=j)continue;
         for(size_t a=0,b=0;a<member[i].size()&&b<member[j].size();){
           if(member[i][a]<member[j][b])++a;else if(member[i][a]>member[j][b])++b;
           else{gap-=Z[member[i][a]];++a;++b;}
         }
         if(gap<=0||!plen(i,j,d,W)||gap<=SF*cost(W))continue;
         add(i,j,d);++fails; if(fails%1000000==0)cerr<<"separation "<<iter<<" d "<<d<<" accumulated "<<fails<<" edges "<<known.size()<<endl;
       }
     }
   }
   lap("separation");
   if(fails){cerr<<"iter "<<iter<<" separated "<<fails<<" edges "<<known.size()<<endl;continue;}
   long long ps=0;for(auto [e,p]:price)ps+=p;
   long long obj=(1LL*K*(N/2)+1LL*S*A.size())*SF-total-SF*ps;
   unordered_map<U,int> counts;
   int relaxed=0;
   vector<pair<pair<int,int>,int>> paths;
   for(int i=0;i<N;++i){
      auto arc=mm.matching(X[i]);int j=g.id(g.target(arc));if(i>=j)continue;
      int d=D[arc];if(d==L)++relaxed;
      assert(plen(i,j,d,W));for(U e:W)++counts[e];
      paths.push_back({{i,j},d});
   }
   assert(!relaxed);
   for(auto [term,d]:paths)if(d!=-1){
      for(int u:{term.first,term.second})if(u>=TN&&((u-TN)&1)==0)++counts[A[(u-TN)/2]];
   }
   int clashes=0;vector<U> out, conflict;
   for(auto [e,c]:counts){out.push_back(e);if(c>1){clashes+=c-1;conflict.push_back(e);}}
   sort(out.begin(),out.end());sort(conflict.begin(),conflict.end());
   {ofstream f("last-omissions.txt");for(U e:out)f<<e<<'\n';}
   {ofstream f("last-conflicts.txt");for(U e:conflict)f<<e<<'\n';}
   cerr<<"actual quotient vertices "<<N<<" chosen physical "<<out.size()<<" marked "<<A.size()<<endl;
   cerr<<"iter "<<iter<<" obj "<<obj<<"/4096 ("<<double(obj)/4096<<") prices "<<price.size()<<" clashes "<<clashes<<" relaxed "<<relaxed<<endl;
   if(obj>best){
      best=obj;
      ofstream out("port35-best.dual.tmp");
      out<<N<<" "<<K<<" "<<SF<<" "<<count_if(Z.begin(),Z.end(),[](int q){return q>0;})<<" "<<price.size()<<"\n";
      for(auto x:P)out<<x<<"\n";
      for(int b=0;b<mm.blossomNum();++b)if(Z[b]){out<<Z[b]<<' '<<mm.blossomSize(b);for(decltype(mm)::BlossomIt q(mm,b);q!=INVALID;++q)out<<' '<<g.id(q);out<<"\n";}
      for(auto [e,p]:price)out<<e<<" "<<p<<"\n";
      out.close();assert(rename("port35-best.dual.tmp","port35-best.dual")==0);
      ofstream primal("port35-best.paths");for(auto [a,d]:paths)primal<<a.first<<' '<<a.second<<' '<<d<<'\n';
   }
   lap("output");
   return 0;
 }
 return 3;
}
