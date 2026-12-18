#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <set>
#include <utility>
#include <vector>
using namespace std;
int anchor=-1;
struct Solver {
 int n,N,K,g; bool rev,strict,cap=false; long long limit,nodes=0;
 vector<int>L,R,U,D,C,S; vector<pair<int,int>> val; vector<int> head,tail,stock; array<int,5> bh{}; unsigned mask;
 vector<pair<int,int>> W;
 int b[5]={}, tot=0;
 Solver(int n_,int g_,bool rev_,bool strict_,long long l,unsigned m):n(n_),N(5*n),K((N-1)/4),g(g_),rev(rev_),strict(strict_),limit(l),mask(m){
  head.assign(K+1,0); int c=N;
  if(g){for(int j=0;j<5;j++)bh[j]=++c;for(int j=5;j<=K;j+=5)if((mask>>(j/5-1))&1)head[j]=++c;}
  else for(int j=1;j<=K;j++)if(j%5)head[j]=++c;
  int primary=c;
  if(g)for(int j=1;j<=K;j++)if(j%5)head[j]=++c;
  L.resize(c+1);R.resize(c+1);U.resize(c+1);D.resize(c+1);C.resize(c+1);S.resize(c+1);val.resize(c+1);

  for(int i=0;i<=c;i++){L[i]=(i?i-1:primary);R[i]=(i<primary?i+1:0);if(i>primary)L[i]=R[i]=i;U[i]=D[i]=i;C[i]=i;}
  auto add=[&](int a,int d){
   int first=L.size();array<int,7> cols{a+1,a+d+1,a+2*d+1,a+3*d+1,a+4*d+1,head[d],bh[a%5]}; int z=(d%5?6:7);
   for(int j=0;j<z;j++){int i=L.size(),x=cols[j];
    L.push_back(first+(j+z-1)%z);R.push_back(first+(j+1)%z);
    U.push_back(U[x]);D.push_back(x);C.push_back(x);S.push_back(0);val.emplace_back(a,d);D[U[x]]=i;U[x]=i;S[x]++;
   }
  };
  for(int jj=K;jj>0;jj--){int d=rev?K+1-jj:jj;if(!head[d])continue;int mx=N-1-4*d;
   for(int aa=0;aa<=mx;aa++){int a=rev?mx-aa:aa;if(g&&d==5*(32-__builtin_clz(mask))&&(a>mx-a||anchor>=0&&a!=anchor))continue;add(a,d);}
  }
 }
 void cover(int c){R[L[c]]=R[c];L[R[c]]=L[c];for(int i=D[c];i!=c;i=D[i])for(int j=R[i];j!=i;j=R[j]){U[D[j]]=U[j];D[U[j]]=D[j];--S[C[j]];}}
 void uncover(int c){for(int i=U[c];i!=c;i=U[i])for(int j=L[i];j!=i;j=L[j]){++S[C[j]];D[U[j]]=j;U[D[j]]=j;}R[L[c]]=c;L[R[c]]=c;}
 bool dfs(int k){
  if(++nodes>limit){cap=true;return false;}
  if(R[0]==0)return tot==5*g;
  if(tot+int(n-k)<5*g)return false;
  int c=R[0];for(int j=R[0];j;j=R[j]){if(S[j]<S[c]||(rev&&S[j]==S[c]))c=j;if(!S[c])return false;}
  cover(c);
  for(int i=D[c];i!=c;i=D[i]){auto [a,d]=val[i];int r=d%5?-1:a%5;
    if(r>=0&&b[r]>=g)continue;
    if(r>=0){++b[r];++tot;}W.push_back({a,d});
    for(int j=R[i];j!=i;j=R[j])cover(C[j]);
    if(dfs(k+1))return true;
    for(int j=L[i];j!=i;j=L[j])uncover(C[j]);
    W.pop_back();if(r>=0){--b[r];--tot;}
    if(cap)break;
  }
  uncover(c);return false;
 }
 void out(bool y){
  cout<<n<<" "<<g<<" "<<rev<<" "<<strict<<" "<<mask<<" "<<(y?"SAT":cap?"OPEN":"UNSAT")<<" "<<nodes<<" anchor="<<anchor;
  if(y){
   set<int>P,Q;for(auto [a,d]:W){Q.insert(d);for(int j=0;j<5;j++)P.insert(a+j*d);}
   if(int(P.size())!=N||*P.begin()!=0||*P.rbegin()!=N-1||int(Q.size())!=n)abort();
   for(auto [a,d]:W)cout<<" "<<a<<":"<<d;
  }cout<<endl;
 }
};
int main(int argc,char**argv){int lo=atoi(argv[1]),hi=atoi(argv[2]),g=atoi(argv[3]),rev=atoi(argv[4]);long long l=atoll(argv[5]);
 if(argc>6)anchor=atoi(argv[6]);
 for(int n=lo;n<=hi;n++){int m=(5*n-1)/20; for(unsigned M=0;M<(g?1u<<m:1u);M++)if(__builtin_popcount(M)==5*g){ Solver s(n,g,rev,!g,l,M);bool y=s.dfs(0);s.out(y);if(y)break;}}
}

