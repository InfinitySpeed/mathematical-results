
#include <bits/stdc++.h>
#ifdef NDEBUG
#error The independent verifier requires active assertions.
#endif
using namespace std;
using U=uint64_t;
int n,m,L;
U V,mask,NN;
U rv(U x,int n){x=((x&0x5555555555555555ULL)<<1)|((x>>1)&0x5555555555555555ULL); x=((x&0x3333333333333333ULL)<<2)|((x>>2)&0x3333333333333333ULL);x=((x&0x0f0f0f0f0f0f0f0fULL)<<4)|((x>>4)&0x0f0f0f0f0f0f0f0fULL);return __builtin_bswap64(x)>>(64-n);}
U can(U w,int z){return min(w,rv(w,z));}
U port(U v,U w,int side){
 U r=rv(v,m), c=min(r,v),lo=UINT64_MAX;
 if(v!=r)return 2*c+((v==c)^(side==1));
 auto key=[](U x,int a){U xr=rv(x,n);return 2*min(x,xr)+(a^(x>xr));};
 for(U u:{v<<1,(v<<1)|1})if(u!=rv(u,n))lo=min(lo,key(u,0));
 return 2*c+(key(w,side)==lo);
}
pair<U,U> ends(U w){return {port(w>>1,w,0)^1,port(w&mask,w,1)};}
struct Terminal{U v;int s;};
int main(int argc,char**argv){
 assert(argc==5);n=atoi(argv[3]);assert(5<=n&&n<=43);m=n-1;L=n+4;V=1ULL<<m;mask=V-1;NN=1ULL<<n;
 vector<U> def;
 for(U a=0;a<(1ULL<<((n+1)/2));a++){U w=(a<<(n/2))|rv(a>>(n%2),n/2);def.push_back(can(w>>1,m));def.push_back(can(w&mask,m));}
 for(U a=0;a<(1ULL<<((m+1)/2));a++)def.push_back((a<<(m/2))|rv(a>>(m%2),m/2));
 sort(def.begin(),def.end());def.erase(unique(def.begin(),def.end()),def.end());
 vector<Terminal>T;
 for(U c:def){
   U r=rv(c,m);assert(c<=r);int b=0;
   vector<U> A;
   for(U x:{0ULL,1ULL})for(U w:{(c<<1)|x,(x<<m)|c})if(w!=rv(w,n))A.push_back(can(w,n));
   sort(A.begin(),A.end());A.erase(unique(A.begin(),A.end()),A.end());
   for(U w:A){auto [u,v]=ends(w);if(u/2==c)b+=(u%2?-1:1);if(v/2==c)b+=(v%2?1:-1);}
   for(int a=0;a<abs(b);a++)T.push_back({b>0?c:r,b>0?0:1});
 }
 sort(T.begin(),T.end(),[](auto u,auto v){return u.v!=v.v?u.v<v.v:u.s>v.s;});
 int TN=T.size();assert(TN==(n%2?(1LL<<((n+1)/2))-2:(1LL<<(n/2))));
 vector<U> A;unordered_set<U> trackedPhysical;ifstream arcfile(argv[2]);U e;
 while(arcfile>>e){assert(e<rv(e,n)&&trackedPhysical.insert(e).second);A.push_back(e);}
 assert(arcfile.eof());
 for(U e:A){
    auto [a,b]=ends(e);
    T.push_back({rv(e>>1,m),int((a^1)&1)});
    T.push_back({e&mask,int(b&1)});
 }
 int N,K,SF,Bn,Pn;std::ifstream f(argv[1]);
 assert(f>>N>>K>>SF>>Bn>>Pn&&N==(int)T.size()&&K>=L&&K%L==0&&SF==4&&Bn>=0&&Pn>=0);
 int S=K/L;
 vector<int>P(N),Z(Bn);
 vector<vector<int>> member(N);
 long long total=0;
 for(int &v:P){assert(f>>v);total+=v;}
 for(int b=0;b<Bn;++b){
   int k;assert(f>>Z[b]>>k);assert(Z[b]>=0&&3<=k&&k<=N&&(k&1)==1);
   total+=1LL*Z[b]*(k/2);
   for(int a=0;a<k;++a){int v;assert(f>>v&&0<=v&&v<N&&(member[v].empty()||member[v].back()!=b));member[v].push_back(b);}
 }
 unordered_map<U,int> price;
 long long sum=0;
 for(int p=0;p<Pn;++p){U e;int c;assert(f>>e>>c&&0<=e&&e<rv(e,n)&&c>0&&!trackedPhysical.count(e)&&price.emplace(e,c).second);sum+=c;}
 int extra;assert(!(f>>extra)&&f.eof());
 auto mate=[](U v){return rv(v,m);};
 auto state=[](Terminal t){return 2*min(t.v,rv(t.v,m))+t.s;};
 // This search consumes a dual already accepted by the independent verifier.
 // Only the integral zero-price zero-slack target is supported.
 assert(Pn==0&&S>0);
 long long obj=(1LL*K*(N/2)+1LL*S*A.size())*SF-total-SF*sum, scale=SF*S;
 assert(obj>=0 && obj%scale==0);
 vector<long long> zsum(N);
 vector<U> dest(N),from(N),to(N);
 for(int i=0;i<N;++i){
   for(int b:member[i])zsum[i]+=Z[b];
   dest[i]=mate(T[i].v);from[i]=state(T[i]);to[i]=from[i]^1;
 }
 vector<U> support;{
  ifstream f(argv[4]);U w;
  while(f>>w){assert(w<rv(w,n));support.push_back(w);}
  assert(f.eof()&&is_sorted(support.begin(),support.end())&&adjacent_find(support.begin(),support.end())==support.end());
 }
 assert(2*support.size()+N<UINT32_MAX);
 const uint32_t E=2*support.size(), Nil=UINT32_MAX;
 vector<pair<U,uint32_t>> rec;
 rec.reserve(E+N);
 size_t marked=0;
 for(uint32_t i=0;i<support.size();i++){
    U w=support[i];if(trackedPhysical.count(w)){marked++;continue;}
    auto [a,b]=ends(w);
    rec.emplace_back(a,2*i);rec.emplace_back(b^1,2*i+1);
 }
 vector<uint32_t> mateid(E+N,Nil);
 vector<unsigned char> private_used(N);
 for(int i=0;i<N;i++){
   if(i>=TN&&!binary_search(support.begin(),support.end(),A[(i-TN)/2])){
      mateid[E+i]=E+(TN+((i-TN)^1));private_used[i]=1;
   }else rec.emplace_back(from[i]^1,E+i);
 }
 sort(rec.begin(),rec.end());
 for(size_t a=0,b=0;a<rec.size();a=b){
    U u=rec[a].first>>1;
    b=a;while(b<rec.size()&&rec[b].first/2==u)++b;
    assert((b-a)%2==0);
    size_t off=(b-a)/2;
    for(size_t j=0;j<off;j++){
      assert((rec[a+j].first&1)==0&&(rec[a+off+j].first&1)==1);
      uint32_t x=rec[a+j].second,y=rec[a+off+j].second;
      assert(mateid[x]==Nil&&mateid[y]==Nil);
      mateid[x]=y;mateid[y]=x;
    }
 }
 rec.clear();rec.shrink_to_fit();
 vector<unsigned char> seen(N);
 vector<int> used_inside(Bn);vector<vector<pair<int,int>>> crosses(Bn);
 long long slack_total=0,positive=0,closed=0,walked=0;
 auto step=[&](uint32_t t){
    uint32_t u=mateid[t^1];assert(u!=Nil);
    return u;
 };
 for(int i=0;i<N;i++)if(!seen[i]){
    uint32_t a=E+i,b=mateid[a];
    int d=private_used[i]?-1:0;
    while(b<E){assert(d>=0&&d<=int(support.size()));b=step(b);++d;}
    int j=b-E;assert(i<j&&j<N&&!seen[j]);
    seen[i]=seen[j]=1;
    if(d>0)walked+=d;
    long long lhs=1LL*P[i]+P[j];
    for(int k:member[i])if(binary_search(member[j].begin(),member[j].end(),k)){
      lhs+=Z[k];++used_inside[k];
    }
    for(int k:member[i])if(!binary_search(member[j].begin(),member[j].end(),k))crosses[k].emplace_back(i,j);
    for(int k:member[j])if(!binary_search(member[i].begin(),member[i].end(),k))crosses[k].emplace_back(i,j);
    long long slack=lhs-1LL*SF*(K-S*d);assert(slack>=0);
    if(slack>0){cout<<i<<"\n"<<j<<"\n";positive++;}
    slack_total+=slack;
 }
 long long unused_odd=0;
 for(int k=0;k<Bn;k++){
   size_t b=0;
   for(auto const& x:member)if(binary_search(x.begin(),x.end(),k))b++;
   assert(used_inside[k]<=int(b/2));
   unused_odd+=1LL*Z[k]*(b/2-used_inside[k]);
   if(Z[k]&&used_inside[k]<int(b/2)){
      cerr<<"underfilled odd set "<<k<<" of size "<<b<<"; crossings "<<crosses[k].size()<<"\n";
      for(auto[i,j]:crosses[k])cout<<i<<"\n"<<j<<"\n";
   }
 }
 // Unpaired closed trails are counted from total support minus marked
 // classes and open fragments. This identity cross-checks the audit.
 closed=(long long)support.size()-marked-walked;
 assert(closed>=0);
 const long long diff=(long long)support.size()-obj/scale;
 assert(slack_total+unused_odd+scale*closed==scale*diff);
 cerr<<"omissions gap "<<diff<<"; positive-slack pairs "<<positive<<"; path slack "
     <<slack_total<<"/"<<scale<<"; odd-set slack "<<unused_odd<<"/"<<scale<<"; closed omissions "<<closed<<"\n";
}
