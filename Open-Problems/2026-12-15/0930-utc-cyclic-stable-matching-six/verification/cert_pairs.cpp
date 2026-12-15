#include <algorithm>
#include <array>
#include <bit>
#include <cstdint>
#include <iostream>
#include <fstream>
#include <numeric>
#include <vector>
using namespace std;
using P=array<int,6>;
const int Orig[3][7][7]={
{{1,3,4,5,0,2,6},{0,1,3,4,5,6,2},{0,2,3,5,4,1,6},{2,1,3,4,5,6,0},{2,1,3,4,5,6,0},{4,5,3,1,6,0,2},{4,0,1,5,6,3,2}},
{{2,0,3,5,4,1,6},{1,2,4,0,5,3,6},{1,2,4,3,5,6,0},{0,3,5,1,6,4,2},{0,3,4,5,6,1,2},{4,3,0,5,6,1,2},{4,3,5,2,1,6,0}},
{{2,3,0,4,1,5,6},{1,2,0,5,6,4,3},{0,1,3,4,5,6,2},{0,3,4,1,5,2,6},{1,3,4,5,6,0,2},{2,3,4,5,6,0,1},{2,5,4,6,1,3,0}}};
struct Match {uint8_t b[6],c[6],a[6];};
vector<Match> matches;
void init(){
 P p{0,1,2,3,4,5};do{P q{0,1,2,3,4,5};do{Match m;for(int a=0;a<6;a++){m.b[a]=p[a];m.c[p[a]]=q[a];m.a[q[a]]=a;} matches.push_back(m);}while(next_permutation(q.begin(),q.end()));}while(next_permutation(p.begin(),p.end()));
}

using U=uint64_t;
using W=__uint128_t;
const W F=(W(1)<<120)-1;
int ctz(W w){U q=U(w);return q?countr_zero(q):64+countr_zero(U(w>>64));}
int pc(W w){return popcount(U(w))+popcount(U(w>>64));}
struct H{U a=0,b=0,c=0;void add(int i){if(i<64)a|=1ull<<i;else if(i<128)b|=1ull<<(i-64);else c|=1ull<<(i-128);}
 void del(int i){if(i<64)a&=~(1ull<<i);else if(i<128)b&=~(1ull<<(i-64));else c&=~(1ull<<(i-128));}
 void keep(H q){a&=q.a;b&=q.b;c&=q.c;} bool on()const{return a||b||c;}};
struct G{int x,y;array<W,120> remain;int sum=14400;G(int a,int b):x(a),y(b){remain.fill(F);}};
struct Seed {vector<pair<int,U>> gaps;};
int main(int argc,char **argv){
 if(argc!=3)return 2;
 ofstream cert(argv[2]);
 init(); vector<P> ranks[6]; P p{0,1,2,3,4,5};
 do{P inv;for(int i=0;i<6;i++)inv[p[i]]=i;ranks[p[0]].push_back(inv);}while(next_permutation(p.begin(),p.end()));
 W allow[6][6][64]={};
 for(int h=0;h<6;h++)for(int x=0;x<6;x++)for(int i=0;i<120;i++){
  int bad=0;for(int t=0;t<6;t++)if(ranks[h][i][t]<ranks[h][i][x])bad|=1<<t;
  for(int s=0;s<64;s++)if(!(s&bad))allow[h][x][s]|=W(1)<<i;
 }
 vector<int>A,B;int idx[18][18];
 for(int a=0;a<18;a++)for(int b=a+1;b<18;b++){idx[a][b]=idx[b][a]=A.size();A.push_back(a);B.push_back(b);}
 H by[6][6][6];for(int a=0;a<6;a++)for(int b=0;b<6;b++)for(int c=0;c<6;c++)for(int e=0;e<153;e++)if(A[e]==a||A[e]==b+6||A[e]==c+12||B[e]==a||B[e]==b+6||B[e]==c+12)by[a][b][c].add(e);
 Seed seeds[343];ifstream f(argv[1]);int da,db,dc,e;U z;size_t ngap=0;
 while(f>>da>>db>>dc>>e>>z){seeds[(da*7+db)*7+dc].gaps.emplace_back(e,z);ngap+=popcount(z);}
 if(ngap!=5155){cerr<<"Unexpected number of top cells "<<ngap;return 3;}
 long long total=0,alltests=0;int npairs=0,uncoveredPairs=0;
 for(int da=0;da<7;da++)for(int db=0;db<7;db++)for(int dc=0;dc<7;dc++){
  auto &seed=seeds[(da*7+db)*7+dc];npairs+=seed.gaps.size(); if(seed.gaps.empty()){cout<<da<<" "<<db<<" "<<dc<<" 0 0 0\n";continue;}
  int dels[]{da,db,dc};int rank[3][6][6];
  for(int s=0;s<3;s++)for(int i=0;i<7;i++)if(i!=dels[s]){
   int z=0,j=i-(i>dels[s]),D=dels[(s+1)%3];for(int c:Orig[s][i])if(c!=D)rank[s][j][c-(c>D)]=z++;
  }
  vector<G> T[153]; H open;
  for(auto [e,w]:seed.gaps){
   open.add(e);while(w){int u=countr_zero(w);w&=w-1;T[e].emplace_back(u/6,u%6);}
  }
  int calls=0;
  for(auto &m:matches){
   if(!open.on())break;
   H elig=open;
   for(int a=0;a<6&&elig.on();a++)for(int b=0;b<6&&elig.on();b++)if(rank[0][a][b]<rank[0][a][m.b[a]])
    for(int c=0;c<6;c++)if(rank[1][b][c]<rank[1][b][m.c[b]]&&rank[2][c][a]<rank[2][c][m.a[c]]){
     elig.keep(by[a][b][c]);if(!elig.on())break;
    }
   if(!elig.on())continue;
   int partner[18];for(int i=0;i<6;i++)partner[i]=m.b[i],partner[6+i]=m.c[i],partner[12+i]=m.a[i];
   for(int h=0;h<3;h++){U it=h==0?elig.a:h==1?elig.b:elig.c;while(it){
    int e=64*h+countr_zero(it);it&=it-1;int u=A[e],v=B[e],un[2]={},bin=0;
    int src=((u/6+1)%3==v/6)?0:1;
    int uer[2]={u,v};
    for(int a=0;a<6;a++)for(int b=0;b<6;b++)if(m.b[a]!=b)for(int c=0;c<6;c++)if(m.c[b]!=c&&m.a[c]!=a){
     int people[]{a,6+b,12+c},offer[]{b,c,a};
     bool ok=true;int msk=0;
     for(int s=0;s<3;s++)if(people[s]==u)msk|=1;else if(people[s]==v)msk|=2;else if(rank[s][people[s]%6][offer[s]]>rank[s][people[s]%6][partner[people[s]]]){ok=false;break;}
     if(!ok||!msk)continue;
     if(msk==1)un[0]|=1<<offer[u/6];
     else if(msk==2)un[1]|=1<<offer[v/6];
     else bin|=1<<offer[uer[1-src]/6];
    }
    for(auto &g:T[e])if(g.sum){
     auto set=[&](W X,W Y){W x=X;bool changed=false;while(x){int i=ctz(x);x&=x-1;const W z=g.remain[i]&Y;changed|=bool(z);g.sum-=pc(z);g.remain[i]&=~Y;}if(changed)cert<<(da*49+db*7+dc)<<" "<<e<<" "<<(&m-matches.data())<<" "<<(6*g.x+g.y)<<" "<<U(X)<<" "<<U(X>>64)<<" "<<U(Y)<<" "<<U(Y>>64)<<"\n";};
     W X=allow[g.x][partner[u]][un[0]], Y=allow[g.y][partner[v]][un[1]];
     if(!bin)set(X,Y);
     else if(src==0){const W reject=allow[g.x][partner[u]][1<<(v%6)];set(X&reject,Y);set(X&~reject,Y&allow[g.y][partner[v]][bin]);}
     else {const W reject=allow[g.y][partner[v]][1<<(u%6)];set(X,Y&reject);set(X&allow[g.x][partner[u]][bin],Y&~reject);}
    }
    if(all_of(T[e].begin(),T[e].end(),[](const G &g){return !g.sum;}))open.del(e);
    ++calls;
   }}
  }
  int more=0,nt=0;
  for(int e=0;e<153;e++){
   bool any=false;
   for(auto &g:T[e])if(g.sum){
    any=true;more+=g.sum;
    for(int i=0;i<120;i++)if(g.remain[i]){int k=ctz(g.remain[i]);cout<<"WITNESS "<<da<<" "<<db<<" "<<dc<<" "<<A[e]<<" "<<B[e]<<" ";
     for(int v:ranks[g.x][i])cout<<v;cout<<" ";for(int v:ranks[g.y][k])cout<<v;cout<<endl;break;}
   }
   nt+=any;
  }
  cout<<da<<" "<<db<<" "<<dc<<" "<<calls<<" "<<more<<" "<<nt<<endl;
  total+=more;uncoveredPairs+=nt;alltests+=calls;
 }
 cout<<"TOTAL "<<ngap<<" "<<npairs<<" "<<alltests<<" "<<total<<" "<<uncoveredPairs<<endl;
}

