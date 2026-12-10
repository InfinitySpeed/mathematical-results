#include <lemon/smart_graph.h>
#include <lemon/matching.h>
#include <bits/stdc++.h>
#include <omp.h>
#ifdef NDEBUG
#error This search engine requires active assertions.
#endif
using namespace std;
using U=uint64_t;
static inline U rev(U x,int n){x=((x&0x5555555555555555ULL)<<1)|((x>>1)&0x5555555555555555ULL); x=((x&0x3333333333333333ULL)<<2)|((x>>2)&0x3333333333333333ULL);x=((x&0x0f0f0f0f0f0f0f0fULL)<<4)|((x>>4)&0x0f0f0f0f0f0f0f0fULL);return __builtin_bswap64(x)>>(64-n);}
 // The key and shortest distance fit in one word. Avoid allocating
 // an unordered_map node for each of the millions of candidate pairs.
 struct Flat {
   static constexpr U empty=UINT64_MAX;
   vector<U> cells;
   size_t used=0;
   static U hash(U x){
      x=(x^(x>>30))*0xbf58476d1ce4e5b9ULL;
      x=(x^(x>>27))*0x94d049bb133111ebULL;
      return x^(x>>31);
   }
   explicit Flat(size_t hint=1024){
     size_t cap=1024;while(cap*7/10<hint)cap*=2;
     cells.assign(cap,empty);
   }
   size_t locate(U k)const{
     size_t mask=cells.size()-1,i=hash(k)&mask;
     while(cells[i]!=empty&&cells[i]>>6!=k)i=(i+1)&mask;
     return i;
   }
   void grow(){
     vector<U> before;before.swap(cells);cells.assign(before.size()*2,empty);
     for(U x:before)if(x!=empty)cells[locate(x>>6)]=x;
   }
   void insert(U k,int d){
     assert(d>=-1&&d<63&&k<(1ULL<<58)-1);
     size_t i=locate(k);
     U x=(k<<6)|(d+1);
     if(cells[i]!=empty){if(x<cells[i])cells[i]=x;return;}
     if((used+1)*10>cells.size()*7){grow();i=locate(k);}
     cells[i]=x;++used;
   }
   int distance(U k)const{
     U x=cells[locate(k)];
     return x==empty?INT_MAX:int(x&63)-1;
   }
   size_t size()const{return used;}
 };
 struct CompactWeights {
   using Key=lemon::SmartGraph::Edge;
   using Value=int;
   const lemon::SmartGraph::EdgeMap<uint8_t>& distances;
   int K,S;
   int operator[](Key e) const {return K-S*(int(distances[e])-1);}
 };
struct Port {U w; int side; bool operator<(const Port& a) const {return tie(w,side)<tie(a.w,a.side);}};
struct T {U c; int s;};
int main(int argc,char**argv){
 using Clock=chrono::steady_clock;
 auto tick=Clock::now();
 auto lap=[&](const char* label){auto now=Clock::now(); cerr<<"TIMING "<<label<<" "<<chrono::duration<double>(now-tick).count()<<'\n';tick=now;};
 if(argc!=4){cerr<<"usage: solve ITERATION_LIMIT ORDER MARKS_FILE\n";return 2;}
 int n=atoi(argv[2]),m=n-1,L=n+4;
 if(n<5||n>43){cerr<<"order must be 5..43\n";return 2;} U V=1ULL<<m,mask=V-1;
 vector<array<U,2>> p(1ULL<<((m+1)/2)); vector<U> cand;
 auto pidx=[&](U v){return v>>(m/2);};
 auto vrev=[&](U v){return rev(v,m);};
 auto wrev=[&](U w){return rev(w,n);};
 auto palin=[&](U v){return vrev(v)==v;};
 auto palw=[&](U w){return wrev(w)==w;};
 auto mkpal=[](U x,int k){return (x<<(k/2)) | rev(x>>(k%2),k/2);};
 for(int h=0;h<(1<<((n+1)/2));++h){U w=mkpal(h,n);cand.push_back(w>>1);cand.push_back(w&mask);}
 for(int h=0;h<(1<<((m+1)/2));++h){
   U v=mkpal(h,m);cand.push_back(v); vector<Port> pp;
   for(int a:{0,1}){
     U w=(v<<1)|a, r=wrev(w);if(w!=r)pp.push_back({min(w,r),w<r?0:1});
     w=(U(a)<<m)|v;r=wrev(w);if(w!=r)pp.push_back({min(w,r),w<r?1:0});
   }
   sort(pp.begin(),pp.end());pp.erase(unique(pp.begin(),pp.end(),[](auto a,auto b){return a.w==b.w&&a.side==b.side;}),pp.end());assert(pp.size()<=2);
   p[pidx(v)]={UINT64_MAX,UINT64_MAX};
   for(unsigned k=0;k<pp.size();++k) p[pidx(v)][k]=2*pp[k].w+pp[k].side;
 }
 auto outsign=[&](U w){U r=wrev(w),e=2*min(w,r)+(w>r); auto &a=p[pidx(w>>1)]; assert(a[0]==e||a[1]==e); return a[0]==e?1:0;};
 auto insign=[&](U w){U r=wrev(w),e=2*min(w,r)+(w<r); auto &a=p[pidx(w&mask)]; assert(a[0]==e||a[1]==e); return a[0]==e?0:1;};
 sort(cand.begin(),cand.end());cand.erase(unique(cand.begin(),cand.end()),cand.end());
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
 const unsigned index_bits=64-__builtin_clzll((U)N-1);
 const U index_mask=(1ULL<<index_bits)-1;
 vector<vector<int>> member(N);
 vector<int>P(N), Z;
 unordered_map<U,int> price;
 auto simple=[](const vector<U>& W){U b=0;
   for(size_t i=0;i<W.size();++i){U e=W[i];U z=1ULL<<((e^(e>>9)^(e>>19))&63);if((b&z)&&find(W.begin(),W.begin()+i,e)!=W.begin()+i)return false;b|=z;}
   return true;
 };
 // No residual prices: among valid routes for a pair, the shortest dominates.
 Flat known(N);
 auto add=[&](int i,int j,int d){
   assert(i<j);auto id=((U)i<<index_bits)|j;
   known.insert(id,d);
 };
 for(int i=0;i<TN;i+=2)add(i,i+1,L);for(int i=TN;i<N;i+=2)add(i,i+1,-1);
 int i,j,d;
 int seed_end=min(m,n/2+1);
 if(const char* x=getenv("ORIENT_SEED_OFFSET")) seed_end=clamp(n/2+atoi(x),0,m);
 vector<vector<pair<int,int>>> seeds(seed_end+1);
 #pragma omp parallel for schedule(dynamic,1)
 for(int k=0;k<=seed_end;k++){
  vector<pair<U,int>> G; G.reserve(N); for(int j=0;j<N;j++)G.emplace_back(t2[j].c>>k,j);
  sort(G.begin(),G.end());
  U lb=(1ULL<<(m-k))-1, sb=(1ULL<<k)-1;
  vector<U> route;route.reserve(k);
  for(int z=0;z<N;z++){
   U key=t[z].c&lb;
   for(auto it=lower_bound(G.begin(),G.end(),make_pair(key,z+1));it!=G.end()&&it->first==key;it++){
     route.clear();
     // Once cached, a seed is not revalidated on graph construction. A signed
     // walk can repeat a physical reversal class even with legal ports.
     if(path(t[z],t2[it->second],t2[it->second].c&sb,k,&route)&&simple(route))
       seeds[k].emplace_back(z,it->second);
   }
  }
 }
 for(int k=0;k<=seed_end;++k) {
   for(auto [i,j]:seeds[k]) add(i,j,k);
   cerr<<"seed d "<<k<<" edges "<<known.size()<<endl;
 }
 seeds.clear();
 lap("seed");
 auto cost=[&](const vector<U>& W){int q=0;for(U u:W){auto it=price.find(u);if(it!=price.end())q+=it->second;}return q;};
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
 long long best=0,anytime_best=LLONG_MIN;

 unordered_set<U> tracked; for(auto [e,p]:price)tracked.insert(e); int limit=atoi(argv[1]);
 for(int iter=0,steps=0;iter<limit;++iter){
   SmartGraph g;g.reserveNode(N);g.reserveEdge(known.size());vector<SmartGraph::Node> X(N);for(auto &u:X)u=g.addNode();
   SmartGraph::EdgeMap<uint8_t> D(g);
   CompactWeights C{D,K,S};
   vector<U> ordered;
   ordered.reserve(known.size());
   int tie=getenv("ORIENT_ORDER")?atoi(getenv("ORIENT_ORDER")):1;
   for(U x:known.cells)if(x!=Flat::empty){
     U code=x;
     if(tie==2)code=((x&63)<<(2*index_bits))|(x>>6);
     ordered.push_back(code);
   }
   if(tie==3){sort(ordered.begin(),ordered.end()); mt19937_64 rnd(83041); shuffle(ordered.begin(),ordered.end(),rnd);} else if(tie)sort(ordered.begin(),ordered.end());
   for(auto code:ordered){
     U k=tie==2?(code&((1ULL<<(2*index_bits))-1)):(code>>6);
     int bd=int(tie==2?(code>>(2*index_bits)):(code&63))-1;
     int i=k>>index_bits,j=k&index_mask;
     auto e=g.addEdge(X[i],X[j]);D[e]=uint8_t(bd+1);
   }
   vector<U>().swap(ordered);
   lap("graph");
   MaxWeightedPerfectMatching<SmartGraph,CompactWeights> mm(g,C);
   mm.fractionalInit();
   lap("fractional-init");
   if(!mm.start()){cerr<<"No perfect matching in the restricted graph\n";return 4;}
   lap("integer-completion");
   for(int i=0;i<N;++i){P[i]=mm.nodeValue(X[i]);member[i].clear();}
   Z.resize(mm.blossomNum());
   long long total=0;for(int x:P)total+=x;
   for(int b=0;b<mm.blossomNum();++b){
     Z[b]=mm.blossomValue(b);assert(Z[b]>=0);total+=1LL*Z[b]*(mm.blossomSize(b)/2);
     if(Z[b])for(decltype(mm)::BlossomIt q(mm,b);q!=INVALID;++q)member[g.id(q)].push_back(b);
   }
   lap("matching+dual");
   size_t fails=0;
   vector<size_t> seen(L+1);
   const int pmin=*min_element(P.begin(),P.end());
   struct Violation{int i,j,gap;};
   vector<vector<Violation>> cuts(L+1);vector<vector<pair<int,int>>> near_cuts(L+1);
   const int guard=getenv("ORIENT_GUARD")?clamp(atoi(getenv("ORIENT_GUARD")),0,4)*SF*S:0;
   #pragma omp parallel for schedule(dynamic,1)
   for(int d=0;d<=L;++d){
     const int budget=SF*(K-S*d);
     if(2LL*pmin>=budget+guard)continue;
     vector<U> W; W.reserve(L);
     vector<pair<U,int>> Q; Q.reserve(N);
     for(int j=0;j<N;++j)if(1LL*P[j]+pmin<budget+guard)Q.push_back({(d>=m?0:t2[j].c>>d),j});
     sort(Q.begin(),Q.end(),[&](auto a,auto b){return a.first!=b.first?a.first<b.first:P[a.second]<P[b.second];});
     U pm=d>=m?0:(1ULL<<(m-d))-1;
     
     for(int i=0;i<N;++i){
       int saved=0;
       if(1LL*P[i]+pmin>=budget+guard)continue;
       U key=t[i].c & pm;
       for(auto it=lower_bound(Q.begin(),Q.end(),make_pair(key,0),[](auto u,auto v){return u.first<v.first;});it!=Q.end()&&it->first==key;++it){
         int j=it->second, gap=SF*(K-S*d)-P[i]-P[j];
         if(gap<=-guard)break;if(i>=j)continue;
         for(size_t a=0,b=0;a<member[i].size()&&b<member[j].size();){
           if(member[i][a]<member[j][b])++a;else if(member[i][a]>member[j][b])++b;
           else{gap-=Z[member[i][a]];++a;++b;}
         }
         if(gap<=-guard)continue;
         if(gap<=0 && d==L)continue;
         if(gap<=0 && known.distance(((U)i<<index_bits)|j)<=d)continue;
         if(!plen(i,j,d,W))continue;
         if(gap>0){++seen[d]; if((saved<2 || N<250000 || getenv("ORIENT_KEEP_ALL")) && cuts[d].size()<1500000ULL/(L+1)){cuts[d].push_back({i,j,gap});++saved;}}
       }
     }
   }
   vector<unsigned char> hot(N);
   size_t kept=0;
   for(int d=0;d<=L;++d){fails+=seen[d];for(auto [i,j,gap]:cuts[d]){add(i,j,d);++kept;hot[i]=hot[j]=1;}}
   if(fails)cerr<<"violations "<<fails<<" retained "<<kept<<endl;
   size_t extras=0;
   if(fails)for(int d=0;d<L;++d)for(auto [i,j]:near_cuts[d]){
     if((hot[i]||hot[j])&&extras<(size_t)fails*3){add(i,j,d);++extras;}
   }
   if(extras)cerr<<"extra short routes "<<extras<<endl;
   lap("separation");
   // A conservative anytime dual: cover all detected positive violations
   // by increasing nonnegative node-potential increments. Existing
   // inequalities stay true, including private dummy and overlength arcs.
   if(fails&&fails==kept&&fails<=100000&&getenv("ORIENT_ANYTIME")){
     vector<Violation> bad;bad.reserve(fails);vector<long long> pressure(N);
     for(const auto& row:cuts)for(auto x:row){bad.push_back(x);pressure[x.i]+=x.gap;pressure[x.j]+=x.gap;}
     sort(bad.begin(),bad.end(),[](auto a,auto b){return std::tie(a.gap,a.i,a.j)>std::tie(b.gap,b.i,b.j);});
     vector<int> boost(N),candidate(N);long long charge=LLONG_MAX;
     for(int policy=0;policy<3;++policy){
        fill(candidate.begin(),candidate.end(),0);
        for(auto[i,j,gap]:bad){
           int missing=gap-candidate[i]-candidate[j];
           if(missing>0)candidate[policy==0?i:policy==1?j:pressure[i]>=pressure[j]?i:j]+=missing;
        }
        long long val=accumulate(candidate.begin(),candidate.end(),0LL);
        if(val<charge){charge=val;boost.swap(candidate);}
     }
     long long q=(1LL*K*(N/2)+1LL*S*A.size())*SF-total-charge;
     if(q>anytime_best){
        anytime_best=q;
        ofstream f("anytime.dual.tmp");
        f<<N<<" "<<K<<" "<<SF<<" "<<count_if(Z.begin(),Z.end(),[](int q){return q>0;})<<" 0\n";
        for(int i=0;i<N;++i)f<<1LL*P[i]+boost[i]<<"\n";
        for(int b=0;b<mm.blossomNum();++b)if(Z[b]){
          f<<Z[b]<<' '<<mm.blossomSize(b);
          for(decltype(mm)::BlossomIt q(mm,b);q!=INVALID;++q)f<<' '<<g.id(q);
          f<<"\n";
        }
        f.close();if(!f||rename("anytime.dual.tmp","anytime.dual"))return 6;
        cerr<<"Anytime fully feasible omission bound "<<q<<"/4096\n";
        if(getenv("ORIENT_ANYTIME_ONLY"))return 0;
     }
   }
   if(fails){cerr<<"iter "<<iter<<" separated "<<fails<<" edges "<<known.size()<<endl;continue;}
   long long ps=0;for(auto [e,p]:price)ps+=p;
   long long obj=(1LL*K*(N/2)+1LL*S*A.size())*SF-total-SF*ps;
   if(getenv("ORIENT_BOUND_ONLY")){
     ofstream f("port35-best.dual.tmp");
     f<<N<<" "<<K<<" "<<SF<<" "<<count_if(Z.begin(),Z.end(),[](int q){return q>0;})<<" "<<price.size()<<"\n";
     for(int q:P)f<<q<<"\n";
     for(int b=0;b<mm.blossomNum();++b)if(Z[b]){
       f<<Z[b]<<' '<<mm.blossomSize(b);
       for(decltype(mm)::BlossomIt q(mm,b);q!=INVALID;++q)f<<' '<<g.id(q);
       f<<"\n";
     }
     for(auto [e,p]:price)f<<e<<" "<<p<<"\n";
     f.close();
     if(!f||rename("port35-best.dual.tmp","port35-best.dual"))return 6;
     cerr<<"bound only "<<obj<<"/4096\n";
     lap("output");
     return 0;
   }
   vector<U> physical; physical.reserve((1LL*N/2)*(n/2+1));
   int relaxed=0;
   vector<pair<pair<int,int>,int>> paths;
   for(int i=0;i<N;++i){
      auto arc=mm.matching(X[i]);int j=g.id(g.target(arc));if(i>=j)continue;
      int d=int(D[arc])-1;if(d==L)++relaxed;
      if(!plen(i,j,d,W)){cerr<<"Invalid chosen fragment\n";return 5;}physical.insert(physical.end(),W.begin(),W.end());
      paths.push_back({{i,j},d});
   }
   assert(!relaxed);
   for(auto [term,d]:paths)if(d!=-1){
      for(int u:{term.first,term.second})if(u>=TN&&((u-TN)&1)==0)physical.push_back(A[(u-TN)/2]);
   }
   sort(physical.begin(),physical.end());
   int clashes=0;vector<U> conflict;
   size_t unique_size=0;
   for(size_t a=0,b=0;a<physical.size();a=b){
     U e=physical[a]; for(b=a+1;b<physical.size()&&physical[b]==e;++b){}
     if(b-a>1){clashes+=b-a-1;conflict.push_back(e);}
     physical[unique_size++]=e;
   }
   physical.resize(unique_size);
   auto &out=physical;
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
      out.close();if(!out||rename("port35-best.dual.tmp","port35-best.dual")!=0){cerr<<"Cannot commit dual certificate\n";return 6;}
      ofstream primal("port35-best.paths");for(auto [a,d]:paths)primal<<a.first<<' '<<a.second<<' '<<d<<'\n';
   }
   lap("output");
   return 0;
 }
 return 3;
}
