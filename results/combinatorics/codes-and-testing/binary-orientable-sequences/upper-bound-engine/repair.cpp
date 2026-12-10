#include <bits/stdc++.h>
#include <lemon/smart_graph.h>
#include <lemon/matching.h>
using namespace std; using U=uint64_t;using L=uint64_t;using G=lemon::SmartGraph;
U rev(U x,int n){x=((x&0x5555555555555555ULL)<<1)|((x>>1)&0x5555555555555555ULL); x=((x&0x3333333333333333ULL)<<2)|((x>>2)&0x3333333333333333ULL);x=((x&0x0f0f0f0f0f0f0f0fULL)<<4)|((x>>4)&0x0f0f0f0f0f0f0f0fULL);return __builtin_bswap64(x)>>(64-n);}
int main(int argc,char**argv){
 ios::sync_with_stdio(false);cin.tie(nullptr);
 if(argc!=2&&argc!=3){cerr<<"usage: repair ORDER [compulsory-omissions.txt] < support.txt\n";return 2;}
 int n=atoi(argv[1]);if(n<5||n>50)return 2;int m=n-1;U V=1ULL<<m,mask=V-1;
 vector<U> A;U w;while(cin>>w){if(w>=rev(w,n)){cerr<<"invalid reversal class\n";return 2;}A.push_back(w);}
 if(!cin.eof()||A.size()>=UINT_MAX/2u){cerr<<"invalid or too large support\n";return 2;}
 sort(A.begin(),A.end());A.erase(unique(A.begin(),A.end()),A.end());assert(A.size());A.shrink_to_fit();
 auto pal=[&](U w){return w==rev(w,n);};
 auto key=[&](U w,int side){U r=rev(w,n);return 2*min(w,r)+(side^(w>r));};
 auto palcount=[&](U v){return int(!pal(v<<1))+int(!pal((v<<1)|1));};
 auto port=[&](U v,U w,int side){
    U r=rev(v,m), c=min(r,v);
    if(v!=r)return 2*c+((v!=c)^(side==1));
    U lo=UINT64_MAX;
    for(U u:{v<<1,(v<<1)|1})if(!pal(u))lo=min(lo,key(u,0));
    return 2*c+(key(w,side)!=lo);
 };
 vector<pair<U,uint32_t>> P;P.reserve(2*A.size());
 for(U i=0;i<A.size();i++){U w=A[i],a=port(w>>1,w,0),b=port(w&mask,w,1);
   P.emplace_back(a,2*i);P.emplace_back(b,2*i+1);
 }
 sort(P.begin(),P.end());
 auto balance=[&](U v) {
    if(v==rev(v,m))return int(palcount(v)==1);
    int b=0;for(U x:{0u,1u})b+=int(!pal((v<<1)|x))-int(!pal((x<<m)|v));return b;
 };
 // Every completion has the prescribed signed imbalance at each
 // vertex. Propagate edge decisions before constructing the matcher.
 struct Vertex {U v;uint32_t begin;int demand;};
 vector<Vertex> vv;
 vector<uint32_t> endpoint(P.size());
 for(size_t i=0,j;i<P.size();i=j){
    U v=P[i].first>>1;
    for(j=i+1;j<P.size()&&(P[j].first>>1)==v;j++){}
    vv.push_back({v,(uint32_t)i,balance(v)});
    for(size_t k=i;k<j;k++)endpoint[P[k].second]=vv.size()-1;
 }
 vv.push_back({0,(uint32_t)P.size(),0});
 vector<int8_t> status(A.size(),-1); // undecided, excluded from omissions, or omitted
 vector<uint32_t> pending(vv.size()-1);
 iota(pending.begin(),pending.end(),0);
 vector<bool> queued(vv.size()-1,true);
 size_t forced_in=0,forced_out=0;
 auto schedule=[&](uint32_t vi){if(!queued[vi]){queued[vi]=true;pending.push_back(vi);}};
 auto set_edge=[&](uint32_t e,int how){
    if(status[e]>=0)return status[e]==how;
    status[e]=how;how?++forced_in:++forced_out;
    schedule(endpoint[2*e]);schedule(endpoint[2*e+1]);
    return true;
 };
 if(argc==3){
   ifstream f(argv[2]);U v;size_t required=0;
   if(!f){cerr<<"cannot open compulsory file\n";return 2;}
   while(f>>v){
      auto it=lower_bound(A.begin(),A.end(),v);
      if(it==A.end()||*it!=v){cerr<<"compulsory class missing from support\n";return 3;}
      auto id=uint32_t(it-A.begin());
      if(status[id]<0){if(!set_edge(id,1))return 3;++required;}
   }
   if(!f.eof()){cerr<<"bad compulsory file\n";return 2;}
   cerr<<"Using "<<required<<" externally certified target-specific compulsory omissions.\n";
 }
 for(size_t head=0;head<pending.size();++head){
    uint32_t vi=pending[head];queued[vi]=false;
    int residual=vv[vi].demand;
    array<uint32_t,4> ed{};
    array<int,4> sign{};
    int c=0;
    for(uint32_t k=vv[vi].begin;k<vv[vi+1].begin;++k){
       auto [lab,id]=P[k];int coeff=(lab&1)?-1:1;
       uint32_t e=id/2;
       if(status[e]==1)residual-=coeff;
       if(status[e]!=-1)continue;
       int at=0;while(at<c&&ed[at]!=e)++at;
       if(at==c){assert(c<4);ed[c++]=e;}
       sign[at]+=coeff;
    }
    int lo=0,hi=0;
    for(int k=0;k<c;++k){lo+=min(0,sign[k]);hi+=max(0,sign[k]);}
    if(residual<lo||residual>hi){cerr<<"infeasible physical support (propagation)\n";return 3;}
    if(residual==lo||residual==hi){
      for(int k=0;k<c;++k)if(sign[k]!=0)
        if(!set_edge(ed[k],(residual==hi)==(sign[k]>0)))return 3;
    }else if(c<=3){
      unsigned take=0,drop=0;
      for(unsigned bits=0;bits<(1u<<c);++bits){
        int sum=0;for(int k=0;k<c;++k)if(bits&(1u<<k))sum+=sign[k];
        if(sum==residual){take|=bits;drop|=(~bits)&((1u<<c)-1);}
      }
      if(!(take|drop)){cerr<<"infeasible physical support (enumeration)\n";return 3;}
      for(int k=0;k<c;++k){
        if(!((take>>k)&1)){if(!set_edge(ed[k],0))return 3;}
        if(!((drop>>k)&1)){if(!set_edge(ed[k],1))return 3;}
      }
    }
 }
 cerr<<"Propagation forced "<<forced_in<<" omissions and excluded "<<forced_out<<" classes.\n";
 auto reset=[](auto& v){v.clear();v.shrink_to_fit();};
 reset(pending);reset(endpoint);reset(queued);
 vector<uint32_t> next(P.size(),UINT_MAX);vector<pair<U,uint32_t>> E;
 vector<int8_t> targets;
 for(size_t vi=0;vi+1<vv.size();++vi){
    int need=vv[vi].demand;unsigned cnt=0;
    array<pair<U,uint32_t>,4> opt;
    for(uint32_t k=vv[vi].begin;k<vv[vi+1].begin;++k){
       auto [lab,id]=P[k];
       if(status[id/2]==1)need-=(lab&1)?-1:1;
       if(status[id/2]==-1)opt[cnt++]=P[k];
    }
    if(!cnt){assert(need==0);continue;}
    if(cnt==2 && !need && ((opt[0].first^opt[1].first)&1)){
      U a=opt[0].second,b=opt[1].second;next[a]=b;next[b]=a;
    }else {E.insert(E.end(),opt.begin(),opt.begin()+cnt);targets.push_back(need);}
 }
 reset(P);reset(vv);
 G g;G::EdgeMap<int> W(g);
 vector<uint32_t> orig;orig.reserve(E.size()/2);vector<int32_t> ID;
 // Sparse map of endpoint records to node ids using a dense 2M table.
 ID.assign(next.size(),-1);
 auto follow=[&](U u){U v=u^1;int len=1;while(next[v]!=UINT_MAX){ v=next[v]^1;++len; }return pair{v,len};};
 for(auto [lab,x]:E){U a=x; if(ID[a]>=0)continue;auto[b,len]=follow(a);assert(a!=b&&ID[b]<0);
   auto h=g.addNode(),k=g.addNode();ID[a]=g.id(h);ID[b]=g.id(k);
   auto e=g.addEdge(h,k);assert(g.id(e)==int(orig.size()));W[e]=-len;orig.push_back(a);
 }
 cerr<<"Contracted "<<A.size()<<" support classes into "<<orig.size()<<" path edges."<<endl;
 int dummies=0;size_t target_index=0;
 for(size_t i=0,j;i<E.size();i=j){
    U v=E[i].first>>1;
    array<array<int,2>,2> vec;array<int,2> counts={0,0};
    for(j=i;j<E.size()&&(E[j].first>>1)==v;j++){int q=E[j].first&1;assert(counts[q]<2);vec[q][counts[q]++]=ID[E[j].second];}
    int need=targets.at(target_index++)-(counts[0]-counts[1]);
    for(int q=0;q<abs(need);q++){int z=need<0;assert(counts[z]<2);vec[z][counts[z]++]=g.id(g.addNode());++dummies;}
    for(int a=0;a<counts[0];++a)for(int b=0;b<counts[1];++b)W[g.addEdge(g.nodeFromId(vec[0][a]),g.nodeFromId(vec[1][b]))]=0;
 }
 assert(target_index==targets.size());reset(targets);
 orig.shrink_to_fit(); E.clear();E.shrink_to_fit();ID.clear();ID.shrink_to_fit();
 cerr<<"physical support "<<A.size()<<" dummies "<<dummies<<" graph "<<countNodes(g)<<" nodes "<<countEdges(g)<<" edges"<<endl;
 lemon::MaxWeightedPerfectMatching<G,G::EdgeMap<int>> mm(g,W);
 if(countNodes(g)&&!mm.run()){cerr<<"physical graph infeasible"<<endl;return 3;}
 vector<U> out;out.reserve(forced_in);
 for(size_t i=0;i<A.size();++i)if(status[i]==1)out.push_back(A[i]);
 for(size_t i=0;i<orig.size();++i)if(mm.matching(g.edgeFromId(i))){U u=orig[i];for(;;){out.push_back(A[u/2]);u^=1;if(next[u]==UINT_MAX)break;u=next[u];}}
 if(countNodes(g)){assert(mm.matchingWeight()==-int(out.size()-forced_in));assert(mm.dualValue()==mm.dualScale*mm.matchingWeight());}
 sort(out.begin(),out.end());assert(adjacent_find(out.begin(),out.end())==out.end());for(U v:out)cout<<v<<'\n';
 cerr<<"restricted optimum "<<out.size()<<" ; period "<<((1ULL<<n)-(1u<<((n+1)/2)))/2-out.size()<<" ; blossoms "<<(countNodes(g)?mm.blossomNum():0)<<endl;
}
