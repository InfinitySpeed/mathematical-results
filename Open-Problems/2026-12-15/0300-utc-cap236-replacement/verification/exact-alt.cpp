
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <map>
#include <numeric>
#include <set>
#include <string>
#include <vector>
using namespace std;
using U=uint64_t;
struct Mask{
 array<U,4> a{};
 void put(int p){a[p/64]|=1ull<<(p%64);}
 void drop(int p){a[p/64]&=~(1ull<<(p%64));}
 bool has(int p)const{return a[p/64]>>(p%64)&1;}
 int inter(Mask b)const{int s=0;for(int k=0;k<4;k++)s+=__builtin_popcountll(a[k]&b.a[k]);return s;}
};
vector<array<int,2187>> sym;
int idx[2187],third0[2187][2187],R;
vector<int> seed,X[2];
vector<pair<int,int>> E[2187];
Mask M[2187];short pair_at[2187][236];
array<int,7> c[2187];
void prepare(){
 set<int> D{123,124,135,146,156,236,245,256,345,346};
 fill(idx,idx+2187,-1);for(auto &u:pair_at)fill(u,u+236,-1);
 for(int v=0;v<2187;v++){
  int x=v,s=0,h=0,n2=0;
  for(int j=0;j<7;j++){c[v][j]=x%3;x/=3;if(j<6&&c[v][j]){s=10*s+j+1;h++;n2+=c[v][j]==2;}}
  int z=c[v][6];
  if(z==2?h==1:(h==6&&n2%2==0)||(h==3&&(D.count(s)==(z==0)))){
   idx[v]=seed.size();seed.push_back(v);
  }
 }
 assert(seed.size()==236);
 array<int,6> pr{0,1,2,3,4,5};
 do{
   bool ok1=true,ok2=true;
   for(int a=0;a<6;a++)for(int b=a+1;b<6;b++)for(int d=b+1;d<6;d++){
    array<int,3> w{pr[a]+1,pr[b]+1,pr[d]+1};sort(w.begin(),w.end());
    bool j=D.count(100*(a+1)+10*(b+1)+d+1),k=D.count(100*w[0]+10*w[1]+w[2]);ok1&=j==k;ok2&=j!=k;
   }
   if(!ok1)continue;
   for(int sg=0;sg<64;sg++)if(__builtin_popcount(sg)%2==0){
    array<int,2187> g{};
    for(int v=0;v<2187;v++){
     array<int,7> u=c[v];for(int j=0;j<6;j++)u[pr[j]]=((sg>>j)&1)?(3-c[v][j])%3:c[v][j];
     if(ok2)u[6]=(4-u[6])%3;int w=0;for(int j=6;j>=0;j--)w=3*w+u[j];g[v]=w;
     assert((idx[v]>=0)==(idx[w]>=0));
    }
    sym.push_back(g);
   }
 }while(next_permutation(pr.begin(),pr.end()));
 for(int i=0;i<2187;i++)for(int j=0;j<=i;j++){
  int z=0;for(int k=6;k>=0;k--)z=3*z+(6-c[i][k]-c[j][k])%3;
  third0[i][j]=third0[j][i]=z;
 }
 for(int i=0;i<236;i++)for(int j=0;j<i;j++){
  int z=third0[seed[i]][seed[j]];assert(idx[z]<0);
  assert(!M[z].has(i)&&!M[z].has(j));M[z].put(i);M[z].put(j);E[z].push_back({i,j}); pair_at[z][i]=j;pair_at[z][j]=i;
 }
}
int cover(int i,int j,int q){
 Mask a=M[i],b=M[j];int cnt=E[i].size()+E[j].size()+(q>=0);
 if(q>=0){
  for(int s=0;s<2;s++){
   int v=s?j:i;Mask &r=s?b:a;
   if(!r.has(q))continue;
   for(auto [u,w]:E[v])if(u==q||w==q){r.drop(u);r.drop(w);--cnt;break;}
  }
 }
 cnt-=a.inter(b);
 for(auto [u,w]:E[i])if(a.has(u)&&a.has(w)&&b.has(u)&&b.has(w))cnt++;
 for(auto [u,w]:E[j])if(a.has(u)&&a.has(w)&&b.has(u)&&b.has(w))cnt++;
 return cnt;
}
vector<vector<unsigned char>> A;vector<int> Xv;
vector<int> best,used;int target;long long verified=0,vcNodes=0;bool gotVC=false;Mask chosen;vector<int> actual;
struct Pack{vector<pair<int,int>> mat; Mask vertices,forced;int nf=0;};
void append(Pack &m,int u,int v){if(!m.vertices.has(u)&&!m.vertices.has(v)){m.vertices.put(u);m.vertices.put(v);m.mat.push_back({u,v});}}
extern bool relaxed;
Pack nextpack(const Pack &prev,int v){
 Pack m=prev;
 if(!relaxed) for(int j:used){int q=idx[third0[Xv[j]][v]];if(q>=0&&!m.forced.has(q)){m.forced.put(q);m.nf++;}}
 m.vertices=m.forced;m.mat.clear();for(auto [u,w]:prev.mat)append(m,u,w);
 for(auto [u,w]:E[v])append(m,u,w);
 if((int)m.mat.size()+m.nf>R)return m;
 for(int j:used)for(auto [u,w]:E[Xv[j]])append(m,u,w);
 if((int)m.mat.size()+m.nf>R)return m;
 if(used.size()>=2){
  int list[64],K=0;list[K++]=v;for(int j:used)list[K++]=Xv[j];
  for(size_t j=0;j<m.mat.size();j++){
   auto [u,w]=m.mat[j];bool ok=false;
   for(int i=0;i<K;i++){
    int a=pair_at[list[i]][u];if(a<0||m.vertices.has(a))continue;
    for(int k=0;k<K;k++){
     int b=pair_at[list[k]][w];if(b<0||a==b||m.vertices.has(b))continue;
     m.mat[j]={u,a};m.mat.push_back({w,b}); m.vertices.put(a);m.vertices.put(b);ok=true;break;
    } if(ok)break;
   }
   if((int)m.mat.size()+m.nf>R)break;
  }
 }
 return m;
}
long long calls,limit;bool capped;bool relaxed;

bool exactV(Pack m){
 ++verified;
 vector<pair<int,int>> C;for(int u:used)for(auto [a,b]:E[Xv[u]])if(!m.forced.has(a)&&!m.forced.has(b))C.push_back({a,b});
 Mask sel=m.forced;
 auto check=[&](auto &self,vector<pair<int,int>> K,int r)->bool{
  ++vcNodes;if(K.empty()){chosen=sel;return true;}if(r<=0)return false;
  int deg[236]={};Mask d;
  int greedy=0;for(auto [a,b]:K){if(!d.has(a)&&!d.has(b)){d.put(a);d.put(b);if(++greedy>r)return false;}deg[a]++;deg[b]++;}
  int center=-1,dd=0;vector<int> P;
  for(int i=0;i<236;i++)if(deg[i]>dd){center=i;dd=deg[i];}
  auto go=[&](Mask D,int k){
   if(k<0)return false;
   vector<pair<int,int>> N;for(auto [a,b]:K)if(!D.has(a)&&!D.has(b))N.push_back({a,b});
   Mask prior=sel;for(int u=0;u<236;u++)if(D.has(u))sel.put(u);bool ans=self(self,N,k);sel=prior;return ans;
  };
  for(auto [a,b]:K){if(deg[a]==1){Mask U;U.put(b);return go(U,r-1);}if(deg[b]==1){Mask U;U.put(a);return go(U,r-1);}}
  int v=-1,score=-1;for(auto [a,b]:K)if(a==center||b==center){int z=(a==center?b:a);if(deg[z]>score){score=deg[z];v=z;}}
  Mask Z;Z.put(center);if(go(Z,r-1))return true;Mask W;W.put(v);return go(W,r-1);
 };
 return check(check,C,R-m.nf);
}
bool dfs(const vector<int>& P,const Pack &m){
 ++calls;if(used.size()>best.size())best=used;
 if(calls>limit){capped=true;return true;}
 if((int)used.size()>=target){ if(exactV(m)){gotVC=true;actual=used;return true;} return false; }
 if(used.size()+P.size()<(size_t)target)return false;
 vector<vector<int>> colors;
 for(int y:P){
  auto it=find_if(colors.begin(),colors.end(),[&](auto &s){return none_of(s.begin(),s.end(),[&](int z){return A[z][y];});});
  if(it==colors.end())colors.push_back({y});else it->push_back(y);
 }
 vector<int> Q;Q.reserve(P.size());
 for(auto &s:colors)Q.insert(Q.end(),s.begin(),s.end());
 for(int i=(int)colors.size()-1;i>=0;i--){
  if(used.size()+i+1<(size_t)target)return false;
  for(int y:colors[i]){
   int v=Q.back();Q.pop_back();
   vector<int> L;L.reserve(Q.size());
   for(int u:Q)if(A[v][u]&&(relaxed||none_of(used.begin(),used.end(),[&](int w){return third0[Xv[v]][Xv[u]]==Xv[w];})))L.push_back(u);
   Pack n=nextpack(m,Xv[v]);if((int)n.mat.size()+n.nf>R)continue; used.push_back(v);if(dfs(L,n))return true;used.pop_back();
  }
 }
 return false;
}
int main(int argc,char** argv){
 prepare();light:
 for(R=atoi(argv[1]);R<=atoi(argv[2]);R++){
  relaxed=argc>5;target=argc>4?atoi(argv[4]):R+1;limit=atoll(argv[3]);calls=0;capped=false;Xv.clear();used.clear();best.clear();verified=vcNodes=0;gotVC=false;long long edges=0;
  for(int x=0;x<2187;x++)if(idx[x]<0&&E[x].size()<=R)Xv.push_back(x);
  int n=Xv.size();A.assign(n,vector<unsigned char>(n));vector<int>d(n);
  for(int i=0;i<n;i++)for(int j=0;j<i;j++){
   int p=Xv[i],q=Xv[j],k=relaxed?-1:idx[third0[p][q]];
   if(cover(p,q,k)<=R){A[i][j]=A[j][i]=1;edges++;d[i]++;d[j]++;}
  }
  vector<int> L(n);iota(L.begin(),L.end(),0);
  stable_sort(L.begin(),L.end(),[&](int x,int y){return E[Xv[x]].size()<E[Xv[y]].size()||(E[Xv[x]].size()==E[Xv[y]].size()&&d[x]>d[y]);});
  vector<int> inv(2187,-1);for(int v:L)inv[Xv[v]]=v;
  vector<unsigned char> usedorbit(n);int orbs=0;
  for(int v:L){
   if(usedorbit[v])continue;
   for(auto &g:sym){int k=inv[g[Xv[v]]];assert(k>=0);usedorbit[k]=1;}
   orbs++;
   vector<int> U;for(int u:L)if(A[v][u]&&E[Xv[u]].size()<=E[Xv[v]].size())U.push_back(u);
   Pack p=nextpack(Pack{},Xv[v]);used.push_back(v);
   bool stop=dfs(U,p);used.pop_back();if(stop)break;
  }
  cout<<R<<" "<<n<<" "<<edges<<" "<<best.size()<<" "<<calls<<" "<<capped<<" "<<orbs<<" "<<sym.size()<<" "<<verified<<" "<<vcNodes<<" "<<gotVC;
  if((int)best.size()>R)for(int v:best)cout<<" "<<Xv[v];
  if(gotVC){cout<<" D";for(int i=0;i<236;i++)if(chosen.has(i))cout<<" "<<seed[i];cout<<" T";for(int x:actual)cout<<" "<<Xv[x];}
  cout<<endl;
 }
}
