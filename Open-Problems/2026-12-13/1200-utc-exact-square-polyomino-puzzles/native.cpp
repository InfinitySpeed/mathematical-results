
#include <bits/stdc++.h>
using namespace std;
using B=__uint128_t; using U=uint64_t;
struct Hash{size_t operator()(B x)const{U z=(U)x+0x9e3779b97f4a7c15ull+((U)(x>>64)*0x94d049bb133111ebull); z=(z^(z>>30))*0xbf58476d1ce4e5b9ull; z=(z^(z>>27))*0x94d049bb133111ebull;return z^(z>>31);}};
int pc(B x){return __builtin_popcountll((U)x)+__builtin_popcountll((U)(x>>64));}
int lo(B x){return (U)x?__builtin_ctzll((U)x):64+__builtin_ctzll((U)(x>>64));}
B bit(int i){return B(1)<<i;}
struct VecH{size_t operator()(const vector<int>& x)const{U r=117;for(auto a:x)r=(r+1)*0x9e3779b97f4a7c15ull+(U)a;return Hash{}(r);}};
struct MemoKey{B u;U sig;bool operator==(MemoKey const&o)const{return u==o.u&&sig==o.sig;}};
struct MemoH{size_t operator()(MemoKey const&x)const{return Hash{}(x.u)^Hash{}(B(x.sig)+1234);}};
struct Piece{bool hole;int area;vector<B> places;};
struct Row{int m,k;bool ho;U nodes;int ways;};
int n,N,cap,method; static U budget=1000000; struct Budget{};B FULL;int symp[8][128];vector<pair<int,int>>edges;int number[128][128];
unordered_map<B,int,Hash> known,types;vector<Piece> pieces;
int normxy(int x,int y,int g){int a=x,b=y;if(g&1)swap(a,b);if(g&2)a=n-1-a;if(g&4)b=n-1-b;return a*n+b;}
vector<int> Group(string s){
 if(s=="D")return {0,1,2,3,4,5,6,7};
 if(s=="C4")return {0,3,5,6};
 if(s=="Vaxis")return {0,2,4,6};
 if(s=="Vdiag")return {0,1,6,7};
 if(s=="R")return {0,6};
 if(s=="A")return {0,2};
 if(s=="X")return {0,1};
 if(s=="E")return {0};throw runtime_error("group");
}
vector<vector<pair<int,int>>> orbits(string gp,bool alt){
 vector<vector<pair<int,int>>> e;
 if(!alt&&gp=="D"){
  e.resize(((n+1)/2)*(n/2));
  for(auto [u,v]:edges){
   int r=u/n,c=u%n;
   if(v-u==n)swap(r,c);
   int j=(n/2)*min(r,n-1-r)+min(c,n-2-c);e[j].push_back({u,v});
  }
  return e;
 }
 vector<bool> seen(edges.size(),0);
 for(int i=0;i<(int)edges.size();++i)if(!seen[i]){
  vector<pair<int,int>> orb;auto[u,v]=edges[i];
  for(int g:Group(gp)){int a=symp[g][u],b=symp[g][v];if(a>b)swap(a,b);int j=number[a][b];assert(j>=0);if(!seen[j])seen[j]=1,orb.push_back({a,b});}
  e.push_back(orb);
 }
 return e;
}
void init(int side){
 n=side;N=n*n;FULL=(B(1)<<N)-1;edges.clear();known.clear();types.clear();pieces.clear();
 memset(number,-1,sizeof(number));
 for(int i=0;i<N;i++){
  if(i%n+1<n)number[i][i+1]=edges.size(),edges.push_back({i,i+1});
  if(i/n+1<n)number[i][i+n]=edges.size(),edges.push_back({i,i+n});
  for(int g=0;g<8;g++)symp[g][i]=normxy(i/n,i%n,g);
 }
}
B canonicalOrtho(B s,int g,int &w,int &h){
 int r0=n,c0=n,r1=-1,c1=-1;B t=0;
 for(;s;s&=s-1){int u=symp[g][lo(s)],r=u/n,c=u%n;r0=min(r0,r);c0=min(c0,c);r1=max(r1,r);c1=max(c1,c);t|=bit(u);}
 w=c1-c0+1;h=r1-r0+1;
 return t>>(r0*n+c0);
}
bool hole(B s){
 // Exterior flood fill on the (n+2)×(n+2) board, via an integer queue.
 int d=n+2;array<bool,200> block{};array<int,200> q{};int p=0,j=1;block[0]=1;
 for(;s;s&=s-1){int a=lo(s);block[(a/n+1)*d+(a%n+1)]=1;}
 while(p<j){int i=q[p++];int ar[4]={i%d?i-1:-1,i%d+1<d?i+1:-1,i>=d?i-d:-1,i+d<d*d?i+d:-1};
  for(int k:ar)if(k>=0&&!block[k])block[k]=1,q[j++]=k;}
 return find(block.begin(),block.begin()+d*d,false)!=block.begin()+d*d;
}
int add(B S){
 auto ii=known.find(S);if(ii!=known.end())return ii->second;
 B k=~B(0);array<B,8>T;array<int,8>W,H;
 for(int g=0;g<8;g++){T[g]=canonicalOrtho(S,g,W[g],H[g]);k=min(k,T[g]);}
 auto jj=types.find(k);if(jj!=types.end()){known[S]=jj->second;return jj->second;}
 int id=pieces.size();types[k]=id;known[S]=id;Piece x{hole(S),pc(S),{}};
 // Omit placements for mono; it is the interchangeable remainder.
 if(x.area>1){
  for(int g=0;g<8;g++){
   bool seen=0;for(int u=0;u<g;u++)if(T[g]==T[u])seen=1;
   if(seen)continue;
   for(int r=0;r+H[g]<=n;r++)for(int c=0;c+W[g]<=n;c++){
    B p=T[g]<<(r*n+c);x.places.push_back(p);
   }
  }
  sort(x.places.begin(),x.places.end());
 }
 pieces.push_back(move(x));return id;
}
int uf[128];int finduf(int x){while(uf[x]!=x)x=uf[x]=uf[uf[x]];return x;}
vector<B> separate(U mask,const vector<vector<pair<int,int>>>&E){
 iota(uf,uf+N,0);
 for(;mask;mask&=mask-1){int j=__builtin_ctzll(mask);
   for(auto [u,v]:E[j]){int a=finduf(u),b=finduf(v);if(a!=b)uf[a]=b;}}
 array<B,128>Z{};
 for(int u=0;u<N;u++)Z[finduf(u)]|=bit(u);
 vector<B>S;for(int i=0;i<N;i++)if(Z[i])S.push_back(Z[i]);
 return S;
}
vector<int> ids(vector<B>const&S){vector<int>K;for(B s:S)K.push_back(add(s));sort(K.begin(),K.end());return K;}

struct Count{
 struct Entry{B b; int i;};
 vector<int> I,mult; vector<U> w;
 vector<vector<Entry>> cover;
 unordered_map<MemoKey,int,MemoH> cache;
 U nodes=0;bool aborted=false;int memoN=150000;int current_cap;int which;
 Count(vector<int>const&K,int C,int scheme):cover(N),current_cap(C),which(scheme){
  for(int j:K)if(I.empty()||I.back()!=j)I.push_back(j),mult.push_back(1);else mult.back()++;
  U m=1;
  for(int i=0;i<(int)I.size();i++){
   w.push_back(m);assert(m<=numeric_limits<U>::max()/(mult[i]+1));m*=mult[i]+1;
   for(B p:pieces[I[i]].places)for(B u=p;u;u&=u-1)cover[lo(u)].push_back({p,i});
  }
  for(auto &P:cover)sort(P.begin(),P.end(),[&](Entry a,Entry b){return pieces[I[a.i]].area>pieces[I[b.i]].area;});
 }
 int single=-1;
 int search(B R,U sig,int other){
  if(aborted)return 0; ++nodes;if(nodes>budget){aborted=true;return 0;}
  if(!other)return 1;
  MemoKey key{R,sig};bool allow=other>=2&&cache.size()<(unsigned)memoN;
  if(allow){auto it=cache.find(key);if(it!=cache.end())return it->second;}
  int k=lo(R);int minlen=INT_MAX;
  if(which==1&&pc(R)<=62&&other<=13){
   for(B u=R;u;u&=u-1){
    int cell=lo(u),cc=0;
    for(auto [p,i]:cover[cell])if(mult[i]&&(p&R)==p&&++cc>=minlen)break;
    if(cc<minlen){minlen=cc;k=cell;if(!cc)break;}
   }
  }
  int bi=-1;
  vector<B> vouchers;
  if(which>=2 && other>=2){
   // Try a rare type before falling back to the cell pivot. All copies
   // of a selected type are handled together in increasing placement order.
   minlen=0;for(auto[p,i]:cover[k])if(mult[i]&&(p&R)==p)minlen++;
   if(single>=0&&mult[single])++minlen;
   if(minlen==0){if(allow)cache.emplace(key,0);return 0;}
   int minBin=min(20,minlen+3);
   for(int i=0;i<(int)I.size();i++)if(i!=single&&mult[i]&&(pieces[I[i]].places.size()<=80||which==3)){
    vector<B> P;for(B p:pieces[I[i]].places)if((p&R)==p)P.push_back(p);
    int q=mult[i],h=P.size();if(h<q){if(allow)cache.emplace(key,0);return 0;}
    U comb=1;for(int z=1;z<=min(q,h-q)&&comb<(U)minBin;z++)comb=comb*(h-z+1)/z;
    if(comb<(U)minBin){bi=i;minBin=comb;vouchers=move(P);}
   }
  }
  if(bi>=0){
   int q=mult[bi],z=0;mult[bi]=0;
   auto f=[&](auto&&self,B U0,int k,int r)->void{
    if(!r){z+=search(U0,sig-q*w[bi],other-q);return;}
    for(int j=k;j+r<=(int)vouchers.size()&&z<current_cap&&!aborted;j++)if((vouchers[j]&U0)==vouchers[j])self(self,U0^vouchers[j],j+1,r-1);
   };
   f(f,R,0,q);mult[bi]=q;
   z=min(z,current_cap);
   if(allow)cache.emplace(key,z);return z;
  }
  int z=0;
  for(auto [p,i]:cover[k])if(mult[i]&&(p&R)==p){
   --mult[i];z+=search(R^p,sig-w[i],other-1);++mult[i];if(z>=current_cap||aborted)break;
  }
  if(!aborted&&z<current_cap&&single>=0&&mult[single]){
    --mult[single];z+=search(R^bit(k),sig-w[single],other);++mult[single];
  }
  z=min(z,current_cap);
  if(allow)cache.emplace(key,z);
  return z;
 }
 int run(){
  U sig=0;int c=0,best=-1,score=INT_MAX;
  for(int i=0;i<(int)I.size();i++){
   sig+=w[i]*mult[i];
   if(pieces[I[i]].area==1)single=i;
   else{
    c+=mult[i];int P=pieces[I[i]].places.size();
    if(mult[i]==1&&P<score){score=P;best=i;}
   }
  }
  if(!c)return 1;
  if(best>=0&&(score<=64||(!which&&score<=100))){
   // Partition anchor placements by the global D4 action; all yield equal residual counts inside an orbit.
   // Orientation 0 leaves a placement unchanged; no omitted placements are used.
   const auto &P=pieces[I[best]].places; unordered_set<B,Hash> seen;int z=0;--mult[best];
   for(B a:P)if(!seen.count(a)){
    int f=0;for(int g=0;g<8;g++){
     B b=0;for(B t=a;t;t&=t-1)b|=bit(symp[g][lo(t)]);
     f+=seen.insert(b).second;
    }
    z+=f*search(FULL^a,sig-w[best],c-1);if(z>=current_cap)break;
   }
   ++mult[best];return min(z,current_cap);
  }
  return search(FULL,sig,c);
 }
};
int reportMask(int n0,U mask,int limit,int method,string gp="D"){
 init(n0);auto K=ids(separate(mask,orbits(gp,0)));Count C(K,limit,method);int z=C.run();bool ho=0;for(auto k:K)ho|=pieces[k].hole;
 cout<<"W "<<n<<" "<<mask<<" "<<K.size()<<" "<<ho<<" "<<z<<" "<<C.nodes<<"\n";return z;
}
int main(int argc,char**argv){
 string job=argv[1];
 if(job=="one"){budget=1000000000;return reportMask(atoi(argv[2]),stoull(argv[3]),atoi(argv[4]),atoi(argv[5]),argc>6?argv[6]:"D")<0;}
 int n0=atoi(argv[2]);string groups=argv[3];cap=atoi(argv[4]);method=atoi(argv[5]);int parity=atoi(argv[6]);int klimit=argc>7?atoi(argv[7]):999;bool randomMode=argc>8;U ntries=randomMode?stoull(argv[8]):0;mt19937_64 gen(7821+n0);
 init(n0);
 unordered_set<vector<int>,VecH> old;map<int,Row> best,freebest;U count=0,sum=0,above=0,pass=0,skip=0;
 auto process=[&](U x,string gp,bool oldMask,const vector<vector<pair<int,int>>>&E) {
  vector<B>S=separate(x,E);if((int)S.size()>klimit)return;
  auto K=ids(S);
  if(!old.emplace(K).second)return;
  Count C(K,cap,method);int z=C.run();if(C.aborted){skip++;sum+=C.nodes;cout<<"U "<<n<<" "<<gp<<" "<<x<<" "<<K.size()<<"\n";return;}count++;sum+=C.nodes;if(z==cap){above++;return;}
  if(parity>=0&&z%8!=parity&&(parity==1?z%2!=1:parity==2?z%4!=2:1))return;
  bool h=0;for(int t:K)h|=pieces[t].hole;
  int k=K.size();auto take=[&](map<int,Row>&M,char mode){
   if(!M.count(z)||k<M[z].k){
    M[z]={int(x),k,h,C.nodes,z};
    cout<<"B "<<mode<<" "<<n<<" "<<z<<" "<<k<<" "<<gp<<" "<<x<<" "<<C.nodes<<"\n";
   }
  };
  take(best,'G');if(!h)take(freebest,'F');pass++;
 };
 vector<string> G;stringstream ss(groups);string t;
 while(getline(ss,t,','))G.push_back(t);
 for(string gp:G){
  auto E=orbits(gp,0);assert(E.size()<33);
  for(U a=0,steps=randomMode?ntries:(U(1)<<E.size());a<steps;a++){U x=randomMode?(gen()&((U(1)<<E.size())-1)):a;if(n>=8&&(a%1024==0))cerr<<"progress "<<n<<" "<<gp<<" "<<x<<" "<<count<<" "<<sum<<"\\n";process(x,gp,true,E);}
  cout<<"D "<<n<<" "<<gp<<" "<<E.size()<<" "<<old.size()<<" "<<count<<" "<<above<<" "<<sum<<" "<<pass<<" "<<pieces.size()<<" "<<skip<<"\n";
 }
}
