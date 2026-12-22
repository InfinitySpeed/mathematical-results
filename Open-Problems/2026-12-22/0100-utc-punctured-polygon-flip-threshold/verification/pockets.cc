#include<bits/stdc++.h>
using namespace std; using U=uint64_t;
struct Shape{
 int n; vector<pair<int,int>> A,edges;
 vector<vector<U>> bt; vector<vector<vector<U>>> memo;
 Shape(int n,int w):n(n), bt(n+1,vector<U>(n+1)), memo(n,vector<vector<U>>(n)) {
  A={{0,0}};for(int a:{0,1})for(int i=1;i<n;i++)if((w>>(i-1)&1)==a)A.push_back({i,a});
  for(int x=0;x<n;x++)for(int y=x+1;y<=n;y++)if((y!=x+1||y==n)&&(x!=0||y!=n-1)){
   bt[x][y]=bt[y][x]=U(1)<<edges.size();edges.emplace_back(x,y);
  }
 }
 int rad(int i,int j)const{auto[x,a]=A[i];auto[y,b]=A[j];return (y>x?1:-1)*(a==b?1:-1);}
 bool ok()const{int U=0,L=-1;for(auto [j,k]:A)if(k==0)U=max(U,j);else if(L<0)L=j;return 0<L&&L<U;}
 string key()const{
  string best;for(int d:{1,-1})for(int j=0;j<n;j++){
   string a;for(int p=0;p<n;p++)for(int q=p+1;q<n;q++)
    a+=char('0'+(d*rad((j+d*p+n)%n,(j+d*q+n)%n)>0));
   if(best.empty()||a<best)best=a;
  }return best;
 }
 const vector<U>& pocket(int i,int s){
  auto& v=memo[i][s];if(!v.empty())return v;
  if(s==1){v.push_back(0);return v;}
  for(int k=1;k<s;k++)for(U a:pocket(i,k))for(U b:pocket((i+k)%n,s-k))v.push_back(a|b|bt[i][(i+s)%n]);
  return v;
 }
 vector<U> states(){
  vector<U> R;
  for(int k=1;k<(1<<n);k++){
   if(__builtin_popcount((unsigned)k)<3)continue;
   vector<int> L;for(int j=0;j<n;j++)if(k>>j&1)L.push_back(j);
   U q=0;bool ok=1;
   for(int i=0;i<(int)L.size();i++){int x=L[i],y=L[(i+1)%L.size()];ok&=rad(x,y)>0;q|=bt[x][n];}
   if(!ok)continue;
   vector<U> W(1,q);
   for(int i=0;i<(int)L.size();i++){int x=L[i],y=L[(i+1)%L.size()];vector<U>Z;
    for(U a:W)for(U b:pocket(x,(y-x+n)%n))Z.push_back(a|b);
    swap(W,Z);
   }
   for(U x:W){assert(__builtin_popcountll(x)==n);R.push_back(x);}
  }
  sort(R.begin(),R.end());assert(adjacent_find(R.begin(),R.end())==R.end());
  return R;
 }
};
void run(Shape&sh,int w,bool first,int maxsources){
 const auto G=sh.states();int L=G.size();
 vector<vector<int>> adj(L); unordered_map<U,vector<int>> M;M.reserve(L*sh.n/2);long long edges=0;
 for(int i=0;i<L;i++)for(U m=G[i];m;m&=m-1){
  auto& v=M[G[i]^(m&-m)];for(int j:v){adj[i].push_back(j);adj[j].push_back(i);edges++;}v.push_back(i);
 }
 vector<U> P(L),S(L);vector<int>D(L),Q(L);
 U su=0,we=0;long long a=0,b=0;int tested=0;
 for(int i=0;i<L&&tested<maxsources;i++){
  tested++;fill(D.begin(),D.end(),-1);D[i]=0;P[i]=S[i]=G[i];Q[0]=i;int tail=1;
  for(int h=0;h<tail;h++){int x=Q[h];const int d=D[x]+1;U p=P[x],s=S[x];
   for(int y:adj[x])if(D[y]<0){D[y]=d;Q[tail++]=y;P[y]=G[y]&p;S[y]=G[y]&s;}
    else if(D[y]==d){P[y]|=G[y]&p;S[y]&=s;}
  }
  assert(tail==L);
  for(int j=i+1;j<L;j++){
   U p=G[i]&G[j],s=p&~S[j],t=p&~P[j];assert(!(t&~s));
   if(s&&!su)cout<<"W S "<<sh.n<<" "<<w<<" "<<D[j]<<" "<<__builtin_ctzll(s)<<" "<<G[i]<<" "<<G[j]<<endl;
   if(t&&!we)cout<<"W W "<<sh.n<<" "<<w<<" "<<D[j]<<" "<<__builtin_ctzll(t)<<" "<<G[i]<<" "<<G[j]<<endl;
   if(s&&first)return;
   su|=s;we|=t;a+=__builtin_popcountll(s);b+=__builtin_popcountll(t);
  }
 }
 cout<<"C "<<sh.n<<" "<<w<<" "<<L<<" "<<edges<<" "<<tested<<" "<<a<<" "<<b<<" "<<__builtin_popcountll(su)<<" "<<__builtin_popcountll(we)<<endl;
}
int main(int argc,char**argv){
 int n=atoi(argv[1]), r=atoi(argv[2]),mod=atoi(argv[3]),first=atoi(argv[4]),maxsources=atoi(argv[5]);set<string>seen;int idx=0;
 for(int w=0;w<(1<<(n-1));w++){
  Shape sh(n,w);if(!sh.ok()||!seen.insert(sh.key()).second)continue;
  if(idx++%mod==r&&(argc<7||w>atoi(argv[6])))run(sh,w,first,maxsources);
 }
 cout<<"END "<<n<<" "<<idx<<endl;
}
