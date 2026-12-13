#include <bits/stdc++.h>
using namespace std;
using P=array<int,6>;using Rank=array<P,18>;using I7=array<array<int,7>,21>;using Mask=uint32_t;
vector<P> perms; vector<array<unsigned char,18>> all;
using Bits=array<uint64_t,12>;
Bits valid[6][64], full;
void init(){
 P p={0,1,2,3,4,5};do{perms.push_back(p);}while(next_permutation(p.begin(),p.end()));
 for(int i=0;i<720;i++){auto&p=perms[i];P rank;for(int z=0;z<6;z++)rank[p[z]]=z;
  full[i/64]|=1ull<<(i%64);
  for(int z=0;z<6;z++){int lower=0;for(int j=rank[z]+1;j<6;j++)lower|=1<<p[j];
   for(int f=lower;;f=(f-1)&lower){valid[z][f][i/64]|=1ull<<(i%64);if(!f)break;}
  }
 }
 for(auto&p:perms)for(auto&q:perms){array<unsigned char,18> a;for(int i=0;i<6;i++)a[i]=p[i],a[6+p[i]]=q[i],a[12+q[i]]=i;all.push_back(a);}
}
I7 input(){I7 x;for(auto&r:x)for(int&i:r)if(!(cin>>i))exit(2);return x;}
Rank remove3(const I7& x,P dd){
 Rank r;int k=0;
 for(int s=0;s<3;s++)for(int i=0;i<7;i++)if(i!=dd[s]){
  int h=0,d=dd[(s+1)%3];for(int j:x[7*s+i])if(j!=d)r[k][j-(j>d)]=h++;++k;
 }return r;
}
using Look=array<P,18>;
Look look(const Rank&r){
 Look w;for(int i=0;i<18;i++)for(int j=0;j<6;j++){int z=0;for(int k=0;k<6;k++)if(r[i][k]<r[i][j])z|=1<<k;w[i][j]=z;}
 return w;
}
void pref(const Look&w,const array<unsigned char,18>& m,int*g,int*reva){
 for(int i=0;i<18;i++)g[i]=w[i][m[i]];
 fill(reva,reva+6,0);
 for(int c=0;c<6;c++)for(unsigned z=g[12+c];z;z&=z-1)reva[__builtin_ctz(z)]|=1<<c;
}
bool ok(const Look&w,const array<unsigned char,18>&m){
 int g[18],ar[6];pref(w,m,g,ar);
 for(int a=0;a<6;a++)if(ar[a])for(unsigned z=g[a];z;z&=z-1)if(g[6+__builtin_ctz(z)]&ar[a])return false;
 return true;
}
pair<int,int> stats(const Rank&r,int cutoff=INT_MAX){
 auto w=look(r);int n=0,id=-1;
 for(int i=0;i<(int)all.size();i++)if(ok(w,all[i])){if(id<0)id=i;if(++n>=cutoff)break;}
 return {n,id};
}
void triples(const int*g,const int*ar,auto callback){
 for(int a=0;a<6;a++)if(ar[a])for(unsigned bz=g[a];bz;bz&=bz-1){
  int b=__builtin_ctz(bz);
  for(unsigned cz=g[6+b]&ar[a];cz;cz&=cz-1)if(!callback(a,b,__builtin_ctz(cz)))return;
 }
}
int forbid(int v,const int*g,const int*ar){
 int f=0;
 if(v<6){for(int b=0;b<6;b++)if(g[6+b]&ar[v])f|=1<<b;}
 else if(v<12){int b=v-6;for(int a=0;a<6;a++)if(g[a]>>b&1)f|=ar[a];}
 else{int c=v-12;for(int a=0;a<6;a++)for(unsigned bz=g[a];bz;bz&=bz-1)if(g[6+__builtin_ctz(bz)]>>c&1){f|=1<<a;break;}}
 return f;
}
void certify(const Rank&r,int id){
 auto w=look(r);Bits covered[18]{};int stable=0,first=-1,hits[18]{},cert[18][720];memset(cert,-1,sizeof(cert));
 for(int i=0;i<(int)all.size();i++){
  auto&m=all[i];int g[18],ar[6];pref(w,m,g,ar);unsigned candidates=(1<<18)-1;bool st=true;
  triples(g,ar,[&](int a,int b,int c){st=false;candidates&=(1u<<a)|(1u<<(6+b))|(1u<<(12+c));return candidates;});
  if(st){stable++;if(first<0)first=i;}
  for(;candidates;candidates&=candidates-1){
   int v=__builtin_ctz(candidates);if(hits[v]==720)continue;
   auto& b=valid[m[v]][forbid(v,g,ar) & ~(1<<m[v])];
   for(int q=0;q<12;q++){uint64_t t=b[q]&~covered[v][q];hits[v]+=__builtin_popcountll(t); for(;t;t&=t-1)cert[v][64*q+__builtin_ctzll(t)]=i;covered[v][q]|=b[q];}
  }
 }
 cout<<"D "<<id<<" "<<stable<<" "<<first;
 for(int v=0;v<18;v++)cout<<" "<<hits[v];
 cout<<"\n";
 for(int v=0;v<18;v++)if(hits[v]<720)
  for(int i=0;i<720;i++)if(cert[v][i]<0)cout<<"COUNTEREXAMPLE "<<id<<" "<<v<<" "<<i<<"\n";
 // For independent verification of positives, output a compact witness cover, grouped by duplicated matchings.
 if(getenv("FULL_COVER"))for(int v=0;v<18;v++){set<int>s(begin(cert[v]),end(cert[v]));s.erase(-1);cout<<"W "<<id<<" "<<v;for(int i:s)cout<<" "<<i;cout<<"\n";}
}
struct Veto{
 int singles=0;
 vector<int> rest;
 int mid;
};
vector<Veto> build_robust(const Rank&r){
 auto w=look(r);vector<Veto> out;
 for(int i=0;i<(int)all.size();i++)if(ok(w,all[i])){
  auto&m=all[i];int g[18],ar[6];pref(w,m,g,ar);Veto record;record.mid=i;
  for(int a=0;a<6;a++)for(int b=0;b<6;b++)if(m[a]!=b)for(int c=0;c<6;c++)if(m[6+b]!=c&&m[12+c]!=a){
   int v=0;if(!(g[a]>>b&1))v|=1<<a;if(!(g[6+b]>>c&1))v|=1<<(6+b);if(!(g[12+c]>>a&1))v|=1<<(12+c);
   assert(v);if(!(v&(v-1)))record.singles|=v;else record.rest.push_back(v);
  }
  auto&r=record.rest;
  sort(r.begin(),r.end());r.erase(unique(r.begin(),r.end()),r.end());
  r.erase(remove_if(r.begin(),r.end(),[&](int a){return a&record.singles;}),r.end());
  stable_sort(r.begin(),r.end(),[](int a,int b){return __builtin_popcount(a)<__builtin_popcount(b);});
  out.push_back(move(record));
 }
 sort(out.begin(),out.end(),[](const Veto&a,const Veto&b){
   return make_pair(__builtin_popcount(a.singles),a.rest.size())<make_pair(__builtin_popcount(b.singles),b.rest.size());
 });
 return out;
}
void robust(const Rank&r,int id,int K){
 auto rec=build_robust(r);int cnt[19]{},fail[19]{},one[19]{};
 cout<<"R "<<id<<" "<<rec.size();
 for(int sz=1;sz<=K;sz++){
   for(unsigned mask=(1u<<sz)-1;mask<(1u<<18);){
    ++cnt[sz];
    auto it=find_if(rec.begin(),rec.end(),[&](const Veto& a){return !(a.singles&mask)&&none_of(a.rest.begin(),a.rest.end(),[&](int v){return (v&mask)==(unsigned)v;});});
    if(it==rec.end()){++fail[sz];if(!one[sz])one[sz]=mask;}
    else if(getenv("FULL_ROBUST"))cout<<"\nV "<<id<<" "<<mask<<" "<<it->mid;
    unsigned low=mask&-mask,next=mask+low;mask=next|(((mask^next)>>2)/low);
   }
   cout<<" "<<sz<<" "<<cnt[sz]<<" "<<fail[sz]<<" "<<one[sz];
 }
 cout<<"\n";
}

void put(const Rank&r){
 cout<<"PROFILE";
 for(int i=0;i<18;i++)for(int j=0;j<6;j++)cout<<" "<<r[i][j];cout<<"\n"<<flush;
}
int moving(Rank&r,int v,int x,int before){
 if(r[v][x]<r[v][before])return 0;
 int from=r[v][x],to=r[v][before];for(int j=0;j<6;j++)if(r[v][j]>=to&&r[v][j]<from)++r[v][j];r[v][x]=to;return from-to;
}
void hunt(Rank start,int maxiter,unsigned seed,int variant){
 mt19937 rng(seed);Rank pos=start,best=start;auto [score,id]=stats(pos);int bestscore=score,at=0;
 cout<<"INIT "<<seed<<" "<<score<<" "<<id<<"\n";put(pos);
 for(int i=0;i<maxiter;i++){
  if(i-at>160){pos=best;score=bestscore;id=stats(pos,1).second;at=i;}
  Rank next=pos;
  int p=0;
  if(variant>0&&rng()%100<(variant==1?70:85)){
   int mi=id;
   // Stop at one of the first stable matchings, but vary its identity.
   Look w=look(pos);int jump=rng()%all.size();
   for(int j=0;j<12000;j++){int idx=(jump+j)%all.size();if(ok(w,all[idx])){mi=idx;break;}}
   auto&m=all[mi];
   struct Action{int a,b,c,dist,bad;};vector<Action> moves;
   for(int a=0;a<6;a++)for(int b=0;b<6;b++)if(m[a]!=b)for(int c=0;c<6;c++)if(m[6+b]!=c&&m[12+c]!=a){
    int da=pos[a][b]-pos[a][m[a]],db=pos[6+b][c]-pos[6+b][m[6+b]],dc=pos[12+c][a]-pos[12+c][m[12+c]];
    int bad=(da>0)+(db>0)+(dc>0), dist=max(0,da)+max(0,db)+max(0,dc);
    if(bad==1||(variant==2&&dist<=3))moves.push_back({a,b,c,dist,bad});
   }
   if(!moves.empty()){
    Action a=moves[rng()%moves.size()];
    p+=moving(next,a.a,a.b,m[a.a]);p+=moving(next,6+a.b,a.c,m[6+a.b]);p+=moving(next,12+a.c,a.a,m[12+a.c]);
   }
  }
  if(!p){
   int v=rng()%18,a=rng()%5,k=-1,l=-1;
   for(int j=0;j<6;j++){if(next[v][j]==a)k=j;else if(next[v][j]==a+1)l=j;}
   swap(next[v][k],next[v][l]);
  }
  int pad=1+rng()%(score>30?8:score>8?4:2);if(rng()%100<8)pad=max(pad,score/5);
  auto [s,ni]=stats(next,score+pad+1);
  if(s<bestscore){bestscore=s;best=next;at=i;cout<<"NEW "<<seed<<" "<<i<<" "<<s<<" "<<ni<<"\n";put(next);if(!s)return;}
  if(s<=score || (s<=score+pad&&rng()%100<(variant==1?15:35))){score=s;id=ni;pos=next;}
 }
 cout<<"END "<<seed<<" "<<bestscore<<" "<<maxiter<<"\n";put(best);
}

int main(int argc,char**argv){
 init();string mode=argv[1];
 if(mode=="hunt"){
 auto x=input();int id=stoi(argv[2]);hunt(remove3(x,{id/49,id/7%7,id%7,0,0,0}),stoi(argv[3]),stoul(argv[4]),stoi(argv[5]));
 }
 if(mode=="robust"){auto x=input();int from=stoi(argv[2]),to=stoi(argv[3]),k=stoi(argv[4]);for(int i=from;i<to;i++)robust(remove3(x,{i/49,i/7%7,i%7,0,0,0}),i,k);}
 if(mode=="deletions"){
  auto x=input(); int from=stoi(argv[2]),to=stoi(argv[3]);
  for(int i=from;i<to;i++)certify(remove3(x,{i/49,i/7%7,i%7,0,0,0}),i);
 }
}
