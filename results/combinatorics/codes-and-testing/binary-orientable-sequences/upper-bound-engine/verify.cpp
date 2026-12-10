
#include <bits/stdc++.h>
#ifdef _OPENMP
#include <omp.h>
#endif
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
 assert(argc==4);n=atoi(argv[3]);assert(5<=n&&n<=43);m=n-1;L=n+4;V=1ULL<<m;mask=V-1;NN=1ULL<<n;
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
 vector<U> dest(N),states(N);
 for(int i=0;i<N;++i){dest[i]=mate(T[i].v);states[i]=state(T[i]);}
 long long pmin=*min_element(P.begin(),P.end());
 long long checked=0,pathchecks=0;
 for(int i=TN;i<N;i+=2){
    long long lhs=1LL*P[i]+P[i+1];
    for(int k:member[i])if(binary_search(member[i+1].begin(),member[i+1].end(),k))lhs+=Z[k];
    assert(lhs>=1LL*SF*(1LL*K+S));
 }
 #ifdef _OPENMP
 const int threads=min(5,omp_get_max_threads());
 #pragma omp parallel for schedule(dynamic,1) num_threads(threads) reduction(+:checked,pathchecks)
 #endif
 for(int d=0;d<=L;++d){
   const long long ceiling=1LL*SF*(K-S*d);
   if(2*pmin>=ceiling)continue;
   vector<pair<U,int>> Q;Q.reserve(N);
   for(int j=0;j<N;++j)if(P[j]+pmin<ceiling)Q.push_back({(d>=m?0:dest[j]>>d),j});
   sort(Q.begin(),Q.end(),[&](auto a,auto b){return a.first!=b.first?a.first<b.first:P[a.second]<P[b.second];});
   U pMask=d>=m?0:(1ULL<<(m-d))-1; uint64_t lo=(1ULL<<d)-1;
   for(int i=0;i<N;++i){
     if(P[i]+pmin>=ceiling)continue;
     U k=T[i].v&pMask;
     for(auto q=lower_bound(Q.begin(),Q.end(),make_pair(k,0),[](auto u,auto v){return u.first<v.first;});q!=Q.end()&&q->first==k;++q){
       int j=q->second;
       long long gap=ceiling-P[i]-P[j];
       if(gap<=0)break;if(i>=j)continue;++checked;
       for(size_t a=0,b=0;a<member[i].size()&&b<member[j].size();){
         if(member[i][a]<member[j][b])++a;else if(member[i][a]>member[j][b])++b;
         else{gap-=Z[member[i][a]];++a;++b;}
       }
       if(gap<=0)continue;
       assert(d<L); // arbitrary overlength route at 29 and price 0 must satisfy every pair
       for(unsigned p=0;p<(d<=m?1u:1u<<(d-m));++p){
       uint64_t add=((uint64_t)p<<m)|(dest[j]&lo);
       U a=T[i].v,st=states[i],target=states[j]^1;
       bool valid=true;long long c=0;U W[64];
       for(int bit=d-1;bit>=0;--bit){
         U w=(a<<1)|((add>>bit)&1),r=rv(w,n);
         if(w==r||trackedPhysical.count(min(w,r))){valid=false;break;}
         auto[u,v]=ends(w);
         if(u!=st){valid=false;break;}
         W[bit]=min(w,r);if(auto it=price.find(W[bit]);it!=price.end())c+=it->second;
         a=w&(V-1);st=v;
       }
       if(valid&&st==target){sort(W,W+d);if(adjacent_find(W,W+d)!=W+d)continue;++pathchecks;assert(gap<=1LL*SF*c);}
       }
     }
   }
 }
 long long obj=(1LL*K*(N/2)+1LL*S*A.size())*SF-total-SF*sum, scale=SF*S;
 long long lower=(obj+scale-1)/scale;
 cout<<"Verified "<<N<<" terminals "<<Bn<<" odd sets "<<Pn<<" arc prices "<<checked<<" nontrivial pair constraints "<<pathchecks<<" priced valid paths\n";
 cout<<"Exact omission lower bound "<<obj<<"/"<<scale<<" ; integral "<<lower<<" ; M <=  "<<( (1ULL<<n)-(1ULL<<((n+1)/2)) )/2-lower<<"\n";
}
