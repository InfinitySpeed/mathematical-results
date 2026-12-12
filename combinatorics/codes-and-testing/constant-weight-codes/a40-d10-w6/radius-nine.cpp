#include <bits/stdc++.h>
using namespace std; using U=uint64_t;
struct Word {U x, h;};
using A=array<U,20>;
vector<U> seed;
vector<Word> words;
unordered_map<U,int> seedID;
unordered_map<U,vector<int>> buckets;
vector<array<int,40>> group;
U act[20][45];
U adj[40],external_owner[40][40]{};
uint64_t K6calls[11]{};
unsigned long long raw[11]{},hist[11]{},canon[11]{},active[11]{},twice[11]{},calls[11]{};
vector<int> chosen;
bool found=false;
int K;
set<pair<int,int>> skip;
int pfx;
unsigned long long before[6]{};
inline int pc(U x){return __builtin_popcountll(x);}
inline int low(U x){return __builtin_ctzll(x);}
inline U one(int x){return U(1)<<x;}
void gens(){
 array<int,40>I,P,Q;iota(I.begin(),I.end(),0);P=I;Q=I;
 int cycles[][4]={{0,1,8,7},{2,5,6,3},{4,9,-1,-1}};
 for(int j=0;j<40;j+=10){
  for(int r=0;r<3;r++)for(int k=0;k<(r==2?2:4);k++)P[j+cycles[r][k]]=j+cycles[r][(k+1)%(r==2?2:4)];
  for(int d=0;d<10;d++)Q[j+d]=j+(d+2)%10;
 }
 set<array<int,40>> G{I};group.push_back(I);
 for(size_t t=0;t<group.size();t++)for(auto h:{P,Q}){
  array<int,40> H;
  for(int i=0;i<40;i++)H[i]=h[group[t][i]];
  if(G.insert(H).second)group.push_back(H);
 }
 assert(group.size()==20);
 for(int t=0;t<20;t++){
  vector<int> perm(45);
  for(int i=0;i<45;i++){
   U y=0;for(U s=seed[i];s;s&=s-1)y|=one(group[t][low(s)]);
   assert(seedID.count(y));perm[i]=seedID[y];act[t][i]=one(perm[i]);
  }
  vector<int>seen(45,0);vector<unsigned long long>coef(K+1);coef[0]=1;
  for(int i=0;i<45;i++)if(!seen[i]){
   int m=0;for(int j=i;!seen[j];j=perm[j]){seen[j]=1;m++;}
   for(int k=K;k>=m;k--)coef[k]+=coef[k-m];
  }
  for(int k=0;k<=K;k++)raw[k]+=coef[k];
 }
}
void readwords(){
 // Gosper combinations, independent of pair-owner recursion.
 U w=63;
 while(w<one(40)){
  if(!seedID.count(w)){
   U c=0;
   for(int i=0;i<45;i++)if(pc(w&seed[i])>1){
    c|=one(i); if(pc(c)>K)break;
   }
   if(pc(c)<=K){hist[pc(c)]++;buckets[c].push_back(words.size());words.push_back({w,c});}
  }
  U u=w&(-w),v=w+u;w=v+(((v^w)/u)>>2);
 }
}
bool choose(const vector<int>& a,int k,U D,U once,U more,int r){
 calls[r]++;
 if(a.size()<size_t(k))return false;
 if(k==0)return more==D;
 U toa=once,tom=more;
 for(int y:a){tom|=toa&words[y].h;toa|=words[y].h;}
 if(tom!=D)return false;
 for(size_t i=0;i+k<=a.size();i++){
  int x=a[i];vector<int>b;b.reserve(a.size()-i-1);
  for(size_t j=i+1;j<a.size();j++)if(pc(words[x].x&words[a[j]].x)<=1)b.push_back(a[j]);
  chosen.push_back(x);
  if(choose(b,k-1,D,once|words[x].h,more|(once&words[x].h),r))return true;
  chosen.pop_back();
 }
 return false;
}
void enum_cliques(U cand,U x,U c,int k,int r,vector<int>& w){
 K6calls[r]++;
 if(k==0){
  if(seedID.count(x))return;
  int i=words.size();words.push_back({x,c});w.push_back(i);return;
 }
 while(pc(cand)>=k){
  int y=low(cand);cand&=cand-1;
  U h=c;for(U s=x;s;s&=s-1)h|=external_owner[y][low(s)];
  enum_cliques(cand&adj[y],x|one(y),h,k-1,r,w);
 }
}
void solve(U D,int r){
 canon[r]++;
 vector<int>w; U a=0,b=0;
 words.clear();enum_cliques(one(40)-1,0,0,6,r,w);
 if(w.size()<size_t(r+1))return;
 active[r]++;
 for(int i:w){assert((words[i].h&~D)==0);b|=a&words[i].h;a|=words[i].h;}
 if(b!=D)return;
 twice[r]++;
 U forced=0;
 if(w.size()<64){
  bool dirty=true;
  while(dirty){
   unsigned long long required=0;dirty=false;
   for(U q=D;q;q&=q-1){
    U hit=0;for(size_t i=0;i<w.size();i++)if(words[w[i]].h&(q&-q))hit|=one(i);
    if(pc(hit)<2)return;
    if(pc(hit)==2)required|=hit;
   }
   for(U need=required;need;need&=need-1){
    const U t=need&-need;const int ii=low(t);const U x=words[w[ii]].x;
    U gone=0;for(size_t j=0;j<w.size();j++)if(j!=size_t(ii)&&pc(x&words[w[j]].x)>1)gone|=one(j);
    if(gone&required)return;
    if(gone){
     vector<int> tmp;for(size_t j=0;j<w.size();j++)if(!(gone&one(j)))tmp.push_back(w[j]);w.swap(tmp);dirty=true;break;
    }
   }
   if(w.size()<size_t(r+1))return;
  }
 }
 if(choose(w,r+1,D,0,0,r)){
  found=true;cout<<"WITNESS del "<<D<<" add";for(int i:chosen)cout<<" "<<words[i].x;cout<<endl;
 }
}
void rec(int i,int rem,int r,const A& X){
 if(found)return;
 if(rem==0){solve(X[0],r);return;}
 for(int j=i;j<=45-rem;j++){
  A Y;Y[0]=X[0]|one(j);bool ok=true;
  for(int t=1;t<20;t++){
   Y[t]=X[t]|act[t][j];U z=Y[t]^Y[0];
   if(z&&(Y[t]&(z&-z))){ok=false;break;}
  }
  int F=i-1;
  bool batch=(rem==r-1);
  if(batch&&skip.count({F,j}))ok=false;
  unsigned long long init[6]={};
  if(batch&&ok){init[0]=canon[r];init[1]=active[r];init[2]=twice[r];init[3]=calls[r];init[4]=K6calls[r];}
  if(ok){
   for(U q=seed[j];q;q&=q-1){int v=low(q);adj[v]|=seed[j]^one(v);}
   rec(j+1,rem-1,r,Y);
   for(U q=seed[j];q;q&=q-1){int v=low(q);adj[v]^=seed[j]^one(v);}
   if(batch&&!found)cout<<"prefix "<<F<<" "<<j<<" "<<canon[r]-init[0]<<" "<<active[r]-init[1]<<" "<<twice[r]-init[2]<<" "<<calls[r]-init[3]<<" "<<K6calls[r]-init[4]<<endl;
  }
 }
}
int main(int argc,char**argv){
 K=argc>1?atoi(argv[1]):7;assert(K>=2&&K<=10);
 if(argc>2){
  ifstream receipts(argv[2]);string row;
  while(getline(receipts,row)){
   istringstream ls(row);string tag;int a,b;unsigned long long completed,act,two,cli,kn;
   if(ls>>tag>>a>>b>>completed>>act>>two>>cli>>kn&&tag=="prefix"){
    assert(a>=0&&a<b&&b<45&&two<=act&&act<=completed);
    assert(skip.insert({a,b}).second);
   }
  }
 }

 for(int i=0;i<45;i++){
  U w=0;for(int j=0;j<6;j++){int x;cin>>x;assert(cin&&x>=0&&x<40);w|=one(x);}
  assert(pc(w)==6);for(auto t:seed)assert(pc(t&w)<=1);
  seedID[w]=i;seed.push_back(w);
 }
 gens();
 for(int v=0;v<40;v++)adj[v]=(one(40)-1)^one(v);
 for(int j=0;j<45;j++)for(U s=seed[j];s;s&=s-1){
  int v=low(s);adj[v]^=seed[j]^one(v);
  for(U t=seed[j]^one(v);t;t&=t-1)external_owner[v][low(t)]|=one(j);
 }
 A a{};
 for(int k=K;k<=K&&!found;k++){
  rec(0,k,k,a);
  if(!found){assert(raw[k]%20==0);if(skip.empty())assert(raw[k]/20==canon[k]);}
  cout<<"d="<<k<<" reps="<<canon[k]<<" burnside="<<raw[k]/20<<" active="<<active[k]<<" twice="<<twice[k]<<" calls="<<calls[k]<<" K6nodes="<<K6calls[k]<<endl;
 }
 return found?10:0;
}
