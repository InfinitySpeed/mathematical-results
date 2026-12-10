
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
 assert(argc==8||argc==9);n=atoi(argv[3]);assert(5<=n&&n<=43);m=n-1;L=n+4;V=1ULL<<m;mask=V-1;NN=1ULL<<n;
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
 unordered_set<U> clashes;
 {ifstream f(argv[5]);U w;while(f>>w)clashes.insert(w);assert(f.eof());}
 vector<U> support;
 {ifstream f(argv[6]);U w;while(f>>w)support.push_back(w);assert(f.eof());}
 sort(support.begin(),support.end());support.erase(unique(support.begin(),support.end()),support.end());
 vector<unsigned char> hot(N);
 {
  ifstream f(argv[4]);int i,j,d;
  while(f>>i>>j>>d){
    assert(0<=i&&i<j&&j<N&&-1<=d&&d<L);
    if(d<=0)continue;
    for(unsigned p=0;p<(d<=m?1u:1u<<(d-m));++p){
      U add=((U)p<<m)|(dest[j]&((1ULL<<d)-1)),u=T[i].v;
      for(int bit=d-1;bit>=0;--bit){
        U w=(u<<1)|((add>>bit)&1);
        if(clashes.count(can(w,n)))hot[i]=hot[j]=1;
        u=w&mask;
      }
    }
  }
  assert(f.eof());
 }
 if(argc==9){ifstream f(argv[8]);assert(f);int i;while(f>>i){assert(0<=i&&i<N);hot[i]=1;}assert(f.eof());}
 struct Pick{int score;vector<U> e;};
 vector<vector<Pick>> picks(N);
 const size_t cap=max(1,atoi(argv[7]));
 const int allowance=4*scale;
 auto offer=[&](int i,int score,U* P,int d){
   if(!hot[i])return;
   auto &v=picks[i];
   if(v.size()>=cap&&score>=v.back().score)return;
   Pick p{score,vector<U>(P,P+d)};
   auto it=lower_bound(v.begin(),v.end(),score,[](auto &x,int z){return x.score<z;});
   v.insert(it,move(p));if(v.size()>cap)v.pop_back();
 };
 cerr<<"hot terminals "<<count(hot.begin(),hot.end(),1)<<"\n";
 long long examined=0,replayed=0;
 const long long pmin=*min_element(P.begin(),P.end());
 for(int d=0;d<=L;++d){
   long long budget=1LL*SF*(K-S*d);
   if(2*pmin>budget+allowance)break;
   vector<pair<U,int>> Q;Q.reserve(N);
   for(int j=0;j<N;++j)if(P[j]+pmin<=budget+allowance)Q.emplace_back((d>=m?0:dest[j]>>d),j);
   sort(Q.begin(),Q.end(),[&](auto a,auto b){return tie(a.first,P[a.second])<tie(b.first,P[b.second]);});
   U pm=d>=m?0:(1ULL<<(m-d))-1,lo=(1ULL<<d)-1;
   for(int i=0;i<N;++i){
     long long threshold=budget-P[i];
     if(threshold+allowance<pmin)continue;
     U k=T[i].v&pm;
     auto val=[&](auto q){return pair<U,long long>{q.first,P[q.second]};};
     for(auto q=lower_bound(Q.begin(),Q.end(),pair<U,long long>{k,threshold-zsum[i]},
                           [&](auto a,auto b){return val(a)<b;});q!=Q.end()&&q->first==k;++q){
       int j=q->second;
       long long gap=threshold-P[j];
       if(gap< -allowance)break;if(i>=j||(!hot[i]&&!hot[j]))continue;
       for(size_t a=0,b=0;a<member[i].size()&&b<member[j].size();){
         if(member[i][a]<member[j][b])++a;else if(member[i][a]>member[j][b])++b;
         else{gap-=Z[member[i][a]];++a;++b;}
       }
       if(gap>0||gap< -allowance)continue;
       ++examined;
       if(!d)continue;
       for(unsigned p=0;p<(d<=m?1u:1u<<(d-m));++p){
         U add=((U)p<<m)|(dest[j]&lo);
         ++replayed;
         U a=T[i].v,st=from[i],bloom=0;
         bool good=true;U edges[64];
         for(int bit=d-1;bit>=0;--bit){
           U w=(a<<1)|((add>>bit)&1),r=rv(w,n),e=min(w,r);
           if(w==r||trackedPhysical.count(e)){good=false;break;}
           auto[u,v]=ends(w);
           if(u!=st){good=false;break;}
           U h=1ULL<<((e^(e>>9)^(e>>19))&63);
           if((bloom&h)&&find(edges+bit+1,edges+d,e)!=edges+d){good=false;break;}
           bloom|=h;edges[bit]=e;
           a=w&mask;st=v;
         }
         if(good&&st==to[j]){
           int fresh=0, bad=0;
           for(int b=0;b<d;++b){if(clashes.count(edges[b]))++bad;if(!binary_search(support.begin(),support.end(),edges[b]))++fresh;}
           if(bad||!fresh)continue;
           int score=fresh*64+d+int((-gap)*32/scale);
           offer(i,score,edges,d);offer(j,score,edges,d);
         }
       }
     }
   }
 }
 vector<U> out;
 for(auto& row:picks)for(auto& path:row)for(U e:path.e)
   if(!binary_search(support.begin(),support.end(),e))out.push_back(e);
 sort(out.begin(),out.end());out.erase(unique(out.begin(),out.end()),out.end());
 for(U e:out)cout<<e<<'\n';
 cerr<<"candidate pairs "<<examined<<" fragment checks "<<replayed<<" added physical classes "<<out.size()<<"\n";
}
