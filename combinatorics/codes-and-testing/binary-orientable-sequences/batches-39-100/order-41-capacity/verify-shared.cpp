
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
 int trailing;assert(!(f>>trailing)&&f.eof());
 auto mate=[](U v){return rv(v,m);};
 auto state=[](Terminal t){return 2*min(t.v,rv(t.v,m))+t.s;};
 vector<U> dest(N),states(N);
 for(int i=0;i<N;++i){dest[i]=mate(T[i].v);states[i]=state(T[i]);}

 // A catalogue row lists disjoint terminals x,y,z and two class IDs.
 // Every selected route at x,y contains class e, and every selected
 // route at x,z contains class f, unless its slack exceeds the budget.
 if(argc!=5)return 2;
 assert(A.empty()&&price.empty());
 struct Triple {int x,y,z;U e,f;};
 vector<Triple> rows;
 vector<array<U,2>> must(N,{UINT64_MAX,UINT64_MAX});
 vector<int> targets;
 {
   ifstream f(argv[4]);Triple t;
   while(f>>t.x>>t.y>>t.z>>t.e>>t.f){
     auto[x,y,z,e,p]=t;
     assert(x!=y&&x!=z&&y!=z&&e<rv(e,n)&&p<rv(p,n));
     for(int i:{x,y,z}){assert(i>=0&&i<N&&must[i][0]==UINT64_MAX);targets.push_back(i);}
     must[x]={e,p};must[y]={e,UINT64_MAX};must[z]={p,UINT64_MAX};
     rows.push_back(t);
   }assert(f.eof()&&!rows.empty());
 }
 vector<int> minbad(N,INT_MAX),index(N,-1);
 const int NT=targets.size();
 for(int i=0;i<NT;++i)index[targets[i]]=i;
 vector<vector<int>> dualbad(NT,vector<int>(NT,INT_MAX));
 const int scale=SF*S, limit=4*scale; // each path below this cap checked exhaustively
 const auto pmin=*min_element(P.begin(),P.end());
 assert(1LL*SF*(K-S*L)+limit<2LL*pmin); // no unenumerated path of length >= L can qualify
 vector<long long> membership(N,0);
 assert(Bn<=63);
 for(int i=0;i<N;++i)for(int b:member[i])membership[i]|=1ull<<b;
 for(int d=0;d<L;++d){
   long long ceiling=1LL*SF*(K-S*d), reach=ceiling+limit;
   if(2LL*pmin>reach)break;
   vector<pair<U,int>> Q; Q.reserve(N);
   for(int j=0;j<N;++j)if(1LL*P[j]+pmin<=reach)Q.emplace_back((d>=m?0:dest[j]>>d),j);
   sort(Q.begin(),Q.end());
   const U pMask=d>=m?0:(1ULL<<(m-d))-1,lo=(1ULL<<d)-1;
   #pragma omp parallel for schedule(dynamic,32)
   for(int ii=0;ii<(int)targets.size();++ii){
     int i=targets[ii];U prefix=T[i].v&pMask;
     for(auto q=lower_bound(Q.begin(),Q.end(),pair{prefix,0});q!=Q.end()&&q->first==prefix;++q){
       int j=q->second;if(i==j)continue;
       long long slack=(long long)P[i]+P[j]-ceiling;
       uint64_t bits=membership[i]&membership[j];
       while(bits){slack+=Z[__builtin_ctzll(bits)];bits&=bits-1;}
       if(slack>limit)continue;
       int jj=index[j];
       if(slack>=minbad[i]&&(jj<0||slack>=dualbad[ii][jj]))continue;
       for(unsigned k=0;k<(d<=m?1u:1u<<(d-m));++k){
         U suffix=((U)k<<m)|(dest[j]&lo);
         U u=T[i].v,st=states[i],words[64];
         bool good=true,has[2]={false,must[i][1]==UINT64_MAX}, other[2]={false,must[j][1]==UINT64_MAX};
         for(int pos=0;pos<d;pos++){
           U w=(u<<1)|((suffix>>(d-pos-1))&1),r=rv(w,n);
           if(w==r){good=false;break;}
           auto [a,b]=ends(w);
           if(a!=st){good=false;break;}
           words[pos]=min(w,r);
           if(words[pos]==must[i][0])has[0]=true;
           if(words[pos]==must[i][1])has[1]=true;
           if(words[pos]==must[j][0])other[0]=true;
           if(words[pos]==must[j][1])other[1]=true;
           st=b;u=w&mask;
         }
         if(!good||st!=(states[j]^1)||u!=dest[j]||(has[0]&&has[1]))continue;
         sort(words,words+d);
         if(adjacent_find(words,words+d)!=words+d)continue;
         assert(slack>=0); minbad[i]=min(minbad[i],(int)slack); 
         if(jj>=0&&!(other[0]&&other[1]))dualbad[ii][jj]=min(dualbad[ii][jj],(int)slack);
       }
     }
   }
 }
 const long long base=(1LL*K*(N/2))*SF-total;
 assert(base%scale==0);

 const int G=rows.size();
 assert(G<=16);
 vector<int> s(G);
 for(int g=0;g<G;++g){
   auto[x,y,z,e,f]=rows[g];s[g]=min({limit,minbad[x],minbad[y],minbad[z]});
   cout<<"triple "<<x<<" "<<y<<" "<<z<<" threshold "<<s[g]<<"\n";
 }
 vector<vector<int>> both(G,vector<int>(G,limit));
 for(int a=0;a<G;++a)for(int b=a+1;b<G;++b)
   for(int i=3*a;i<3*a+3;++i)for(int j=3*b;j<3*b+3;++j){
     assert(dualbad[i][j]==dualbad[j][i]);
     both[a][b]=min(both[a][b],dualbad[i][j]);
   }
 vector<int> dp(1<<G,INT_MAX);dp[0]=0;
 for(unsigned mask=1;mask<dp.size();++mask){
   int a=__builtin_ctz(mask);unsigned rest=mask^(1u<<a);
   dp[mask]=s[a]+dp[rest];
   for(unsigned q=rest;q;q&=q-1){int b=__builtin_ctz(q);dp[mask]=min(dp[mask],both[a][b]+dp[rest^(1u<<b)]);}
 }
 const long long necessary=(dp.back()+scale-1)/scale;
 cout<<"Verified "<<G<<" disjoint triples; minimum shared-path slack "<<dp.back()<<" / "<<scale<<"; extra integral omissions "<<necessary<<"\n";
 cout<<"M <= "<<((NN-(1ULL<<((n+1)/2)))/2-base/scale-necessary)<<"\n";
}
