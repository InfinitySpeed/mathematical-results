#include <bits/stdc++.h>
using namespace std; using U=uint64_t;
struct Res{long long paths=0,ties=0,nodes=0;int best=0;bool longer=false;};
Res paths(int n, vector<U> const& T,bool early=true) {
 int m=n+T.size();assert(m<=63);vector<U>A(m);
 for(int i=1;i<n;i++){A[i]|=1ull<<(i-1);A[i-1]|=1ull<<i;}
 for(int j=0;j<(int)T.size();j++)for(U s=T[j];s;s&=s-1){int i=__builtin_ctzll(s);A[i]|=1ull<<(n+j);A[n+j]|=1ull<<i;}
 Res r;
 auto go=[&](auto&&go,int i,U used,int depth)->bool{
  r.nodes++; if(i==n-1){r.paths++;r.ties+=depth==n;r.best=max(r.best,depth);r.longer|=depth>n;return r.longer&&early;}
  U b=A[i]&~used;
  if((b>>(n-1))&1) if(go(go,n-1,used|(1ull<<(n-1)),depth+1))return true;
  b&=~(1ull<<(n-1));
  for(U high=b>>n;high;high&=high-1){int j=n+__builtin_ctzll(high);if(go(go,j,used|(1ull<<j),depth+1))return true;}
  U low=b&((1ull<<n)-1);for(;low;low&=low-1){int j=__builtin_ctzll(low);if(go(go,j,used|(1ull<<j),depth+1))return true;}
  return false;
 };
 go(go,0,1,1);return r;
}
Res chord(int n,vector<U>const&T,bool early=true){
  vector<vector<int>> ts(n);
  for(int j=0;j<(int)T.size();j++)for(int i=0;i<n;i++)if(T[j]>>i&1)ts[i].push_back(j);
  Res r;
  auto go=[&](auto&&go,int i,U seen,U used,int cnt)->bool{
   r.nodes++;if(i==n-1){r.paths++;r.best=max(r.best,cnt);r.ties+=cnt==n;r.longer|=cnt>n;return early&&r.longer;}
   for(int t:ts[i])if(!(used>>t&1))for(U f=T[t]&~seen;f;f&=f-1){
    int j=__builtin_ctzll(f);if(go(go,j,seen|1ull<<j,used|1ull<<t,cnt+2))return true;
   }
   for(int j:{i-1,i+1})if(j>=0&&j<n&&!(seen>>j&1)) if(go(go,j,seen|1ull<<j,used,cnt+1))return true;
   return false;
  };
  go(go,0,1,0,1);return r;
}
U bits(initializer_list<int> x){U z=0;for(int u:x)z|=1ull<<(u-1);return z;}
vector<U> original(){
 return {bits({2,19,36}),bits({4,6}),bits({9,11}),bits({13,15}),bits({18,20}),bits({22,24}),bits({27,29}),bits({31,33}),bits({10,28}),
 bits({1,3}),bits({1,5}),bits({1,7}),bits({1,8}),bits({1,21}),bits({1,23}),bits({1,25}),bits({1,26}),bits({12,37}),bits({14,37}),bits({16,37}),bits({17,37}),bits({30,37}),bits({32,37}),bits({34,37}),bits({35,37})};
}
struct Small{
 int n,cap,deg;bool alt,cut=false;long long calls=0,bad=0,dead=0,hits=0;vector<U> cards,T;vector<vector<int>> covers;vector<uint8_t> forbid;U full;
 Small(int n,int cap,int deg,bool alt):n(n),cap(cap),deg(deg),alt(alt),covers(n),full((1u<<n)-1){
  for(U u=1;u<=full;u++)if(!(u&(u<<1))&&__builtin_popcountll(u)>=deg){int j=cards.size();cards.push_back(u);for(int i=0;i<n;i++)if(u>>i&1)covers[i].push_back(j);}
  forbid.resize(cards.size());
 }
 void dfs(U seen){
  if(cut||hits)return;
  if(++calls>cap){cut=true;return;}
  if(T.size()>1&&(alt?chord(n,T):paths(n,T)).longer){bad++;return;}
  if(seen==full){hits++;for(auto t:T)cout<<" "<<t;cout<<endl;return;}
  int best=-1,nb=INT_MAX;
  for(int i=0;i<n;i++)if(!(seen>>i&1)){int k=0;for(int j:covers[i])k+=!forbid[j];if(k<nb){best=i;nb=k;}if(!k){dead++;return;}}
  vector<int> restore;
  for(int j:covers[best])if(!forbid[j]){
   forbid[j]=1;restore.push_back(j);T.push_back(cards[j]);dfs(seen|cards[j]);T.pop_back();if(cut||hits)break;
  }
  for(int j:restore)forbid[j]=0;
 }
};
int main(int argc,char**argv){
 string mode=argv[1];
 if(mode=="small"){
  int n=atoi(argv[2]),bound=atoi(argv[3]),deg=atoi(argv[4]);bool alt=argc>5;Small a(n,bound,deg,alt);a.dfs(0);
  cout<<n<<" "<<a.cards.size()<<" "<<a.calls<<" "<<a.bad<<" "<<a.dead<<" "<<a.hits<<" "<<a.cut<<endl;return 0;
 }
 int n=37;auto T=original();auto a=paths(n,T,false),b=chord(n,T,false);
 assert(a.paths==16554&&a.ties==1072&&a.best==37&&a.paths==b.paths&&a.ties==b.ties&&a.best==b.best);cout<<"base "<<a.paths<<" "<<a.ties<<" dfs "<<a.nodes<<" "<<b.nodes<<endl;
 if(mode=="upgrade"){
  int cand=0,good=0;
  for(int j=0;j<(int)T.size();j++)if(__builtin_popcountll(T[j])==2){
   vector<int> ok;for(int i=0;i<n;i++)if(!((T[j]|(T[j]<<1)|(T[j]>>1))>>i&1)){
    auto x=T;x[j]|=1ull<<i;++cand;bool yes=!chord(n,x).longer;if(yes)ok.push_back(i+1),good++;
   }
   cout<<j+1<<":";for(int i:ok)cout<<" "<<i;cout<<endl;
  }
  cout<<"candidate additions "<<cand<<" safe "<<good<<endl;
 } else if(mode=="merge"){
  int cand=0,good=0;
  for(int i=0;i<(int)T.size();i++)for(int j=i+1;j<(int)T.size();j++){
   U t=T[i]|T[j];if(t&(t<<1))continue;vector<U>x=T;x[i]=t;x.erase(x.begin()+j);
   ++cand;if(!chord(n,x).longer){++good;cout<<i+1<<" "<<j+1<<endl;}
  }
  cout<<"candidate merges "<<cand<<" safe "<<good<<endl;
 }
}
