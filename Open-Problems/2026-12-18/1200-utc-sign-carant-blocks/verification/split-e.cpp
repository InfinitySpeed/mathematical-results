#include <algorithm>
#include <array>
#include <cassert>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
using M=vector<vector<int>>;
const int P=257;
int md(long long x){x%=P;return (x+P)%P;}
int iv(int x){for(int v=1;v<P;v++)if(v*x%P==1)return v;assert(false);return 0;}
M Z(int n,int m){return M(n,vector<int>(m));}
M tr(const M&A){auto R=Z(A[0].size(),A.size());for(int i=0;i<(int)A.size();i++)for(int j=0;j<(int)A[i].size();j++)R[j][i]=A[i][j];return R;}
M mul(const M&A,const M&B){auto R=Z(A.size(),B[0].size());for(int i=0;i<(int)R.size();i++)for(int h=0;h<(int)B.size();h++)if(A[i][h])for(int j=0;j<(int)R[i].size();j++)R[i][j]+=A[i][h]*B[h][j];return R;}
bool anti(const M&A,const M&B){const auto X=mul(A,B),Y=mul(B,A);for(int i=0;i<(int)X.size();i++)for(int j=0;j<(int)X[i].size();j++)if(X[i][j]+Y[i][j])return false;return true;}
bool sc(const M&A,int d){for(int i=0;i<(int)A.size();i++)for(int j=0;j<(int)A[i].size();j++)if(A[i][j]!=(i==j?d:0))return false;return true;}
vector<pair<int,vector<int>>> rref(M A,int n){
 vector<pair<int,vector<int>>> R;
 for(auto r:A){for(auto &x:r)x=md(x);
  for(const auto &[p,a]:R){int v=r[p];if(v)for(int j=p;j<n;j++)r[j]=md(r[j]-v*a[j]);}
  int p=0;while(p<n&&!r[p])p++;if(p<n){int x=iv(r[p]);for(int j=p;j<n;j++)r[j]=md(r[j]*x);R.push_back({p,r});sort(R.begin(),R.end(),[](auto &a,auto &b){return a.first<b.first;});}
 }
 for(int i=(int)R.size()-1;i>=0;i--){const auto &[p,r]=R[i];for(int j=0;j<i;j++){int x=R[j].second[p];if(x)for(int k=p;k<n;k++)R[j].second[k]=md(R[j].second[k]-x*r[k]);}}
 return R;
}
M space(const vector<M>& ops,bool sym,const M&G,const M&H,const M&T){
 const int n=8;M B;
 for(int i=0;i<n;i++)for(int j=sym?i:0;j<n;j++){auto E=Z(n,n);E[i][j]=1;if(sym)E[j][i]=1;vector<int>x;for(auto r:E)x.insert(x.end(),r.begin(),r.end());B.push_back(x);}
 M A;
 for(auto &C:ops)for(int i=0;i<n;i++)for(int j=0;j<n;j++){
  vector<int> v(B.size());for(int k=0;k<(int)B.size();k++)for(int h=0;h<n;h++)v[k]+=C[i][h]*B[k][8*h+j]+B[k][8*i+h]*C[h][j];
  A.push_back(v);
 }
 auto R=rref(A,B.size());vector<int> good(B.size(),1);for(auto[q,r]:R)good[q]=0;
 auto HT=mul(H,tr(T));const auto GT=tr(G),HTT=tr(HT);
 M ambient;
 for(int k=0;k<(int)B.size();k++)if(good[k]){
  M X=Z(8,8);for(int j=0;j<64;j++){int x=B[k][j];for(const auto &[u,a]:R)x-=a[k]*B[u][j];X[j/8][j%8]=md(x);}
  M Y=mul(mul(G,X),GT),W=mul(mul(HT,X),HTT);vector<int> s;
  for(int i=0;i<16;i++)for(int j=0;j<16;j++)s.push_back(md(2*Y[i][j]-W[i][j]));
  ambient.push_back(s);
 }
 return ambient;
}
template<class F> long long signs(const M&B,F inspect){
 auto R=rref(B,256);if(R.size()>22){cerr<<"space too large "<<R.size()<<"\n";return -1;}
 vector<int> taken(256);for(const auto &[p,r]:R)taken[p]=1;
 vector<int> L;for(int i=0;i<256;i++)if(!taken[i])L.push_back(i);
 sort(L.begin(),L.end(),[&](int a,int b){auto score=[&](int x){int s=0;for(auto &[p,r]:R)s+=(r[x]!=0);return s;};return score(a)>score(b);});
 vector<vector<pair<int,int>>> V;for(int i:L){V.push_back({});for(int j=0;j<(int)R.size();j++)if(R[j].second[i])V.back().push_back({j,R[j].second[i]});}
 long long tot=0;vector<int> z(R.size());for(int m=0;m<(1<<R.size());m++){
  if(m&1)continue;
  for(int i=0;i<(int)z.size();i++)z[i]=(m>>i&1)?-1:1;
  int f[256];bool good=true;
  for(int j=0;j<(int)L.size();j++){int a=0;for(auto [i,k]:V[j])a+=z[i]*k;a=md(a);if(a!=1&&a!=P-1){good=false;break;}f[L[j]]=(a==1?1:-1);}
  if(!good)continue;for(int i=0;i<(int)R.size();i++)f[R[i].first]=z[i];
  M X=Z(16,16);for(int i=0;i<256;i++)X[i/16][i%16]=f[i];
  tot++;inspect(X);
 }
 return tot;
}
int main(){
 M G=Z(16,8),H=G;vector<M> N(10,Z(16,16));
 ifstream z("native.dat");for(auto &r:G)for(auto &a:r)z>>a;for(auto &r:H)for(auto &a:r)z>>a;for(auto &m:N)for(auto &r:m)for(auto &a:r)z>>a;
 ifstream f("split_l_all.log");string kind;int k,ls[10]{},es[10]{},passes[10]{},trials[10]{},sig2[10]{},total[10]{};
 while(f>>kind>>k){if(kind=="count"){int a,b,c;f>>a>>b>>c;continue;}
  assert(kind=="witness");M T=Z(8,8);for(auto&r:T)for(auto &a:r)f>>a;
  const auto Ng=mul(mul(tr(G),N[k]),G);
  M L=mul(mul(G,T),tr(H));
  for(auto &r:L)for(auto &a:r){assert(a==2||a==-2);a/=2;}
  assert(anti(N[k],L)&&sc(mul(L,L),0));ls[k]++;
  signs(space({Ng},true,G,H,T),[&](const M&E){es[k]++;if(!anti(E,N[k])||!anti(E,L)||!sc(mul(E,E),16))return;
   passes[k]++;
   const auto Eg=mul(mul(tr(G),E),G);
   sig2[k]+=signs(space({Ng,Eg},false,G,H,T),[&](const M&X){trials[k]++;
     if(!anti(N[k],X)||!anti(E,X)||!anti(L,X)||!anti(tr(L),X)||!sc(mul(X,X),0))return;
     auto A=mul(X,tr(X)),B=mul(tr(X),X);for(int i=0;i<16;i++)for(int j=0;j<16;j++)A[i][j]+=B[i][j];
     if(sc(A,32)){total[k]++;cout<<"SOL "<<k<<"\n";}
   });
  });
 }
 for(int i=0;i<10;i++)cout<<i<<" L "<<ls[i]<<" symmetrical "<<es[i]<<" E "<<passes[i]<<" L2_sign "<<sig2[i]<<" L2_trial "<<trials[i]<<" full "<<total[i]<<"\n";
}
