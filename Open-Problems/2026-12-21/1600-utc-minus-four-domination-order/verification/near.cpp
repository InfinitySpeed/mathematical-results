#include<bits/stdc++.h>
using namespace std;using I=long long;
int main(){
 vector<pair<int,int>>B={{0,8},{1,7},{1,8},{2,7},{2,8},{3,5},{3,6},{4,5},{4,6},{4,8},{5,8},{6,7},{0,9},{3,9}};
 for(int j=10;j<15;j++)B.emplace_back(9,j);
 const int n=14,F=(1<<n)-1;I p[16];p[0]=1;for(int i=1;i<=n;i++)p[i]=-4*p[i-1];
 vector<pair<int,int>> E;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)E.emplace_back(i,j);
 uint16_t covered[1<<n];I weights[1<<n];int low[1<<n];long long tested[3]{},skipped[3]{},zeros[3]{};
 for(int S=1;S<=F;S++){low[S]=__builtin_ctz((unsigned)S);weights[S]=p[__builtin_popcount((unsigned)S)];}
 for(int v=0;v<=10;v++){
  uint16_t H[16];for(int i=0;i<n;i++)H[i]=1<<i;
  for(auto[a,b]:B)if(a!=v&&b!=v){if(a>v)a--;if(b>v)b--;H[a]|=1<<b;H[b]|=1<<a;}
  auto tog=[&](int i){auto[a,b]=E[i];H[a]^=1<<b;H[b]^=1<<a;};
  auto check=[&](int k, int x,int y){
   unsigned T=1,R=1;
   while(R){int u=__builtin_ctz(R);R^=1u<<u;unsigned Q=H[u]&~T;T|=Q;R|=Q;}
   if(T!=F){skipped[k]++;return;}
   int leaves=0;for(int i=0;i<n;i++)leaves+=__builtin_popcount(H[i])==2;
   if(leaves>=5){skipped[k]++;return;} // independently exhausted
   ++tested[k];I val=0;covered[0]=0;
   for(int S=1;S<=F;S++){unsigned a=covered[S&(S-1)]|H[low[S]];covered[S]=a;if(a==F)val+=weights[S];}
   if(val==0){++zeros[k];cout<<"ROOT after deleting "<<v<<" flips "<<x<<" "<<y<<" edges";for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(H[i]>>j&1)cout<<" "<<i<<","<<j;cout<<"\n"<<flush;}
  };
  check(0,-1,-1);
  for(int x=0;x<(int)E.size();x++){
   tog(x);check(1,x,-1);
   for(int y=x+1;y<(int)E.size();y++){tog(y);check(2,x,y);tog(y);}
   tog(x);
  }
  cout<<"deleted "<<v<<" cumulative evaluated "<<tested[0]<<" "<<tested[1]<<" "<<tested[2]<<" cumulative skipped "<<skipped[0]<<" "<<skipped[1]<<" "<<skipped[2]<<" zeros "<<zeros[0]<<" "<<zeros[1]<<" "<<zeros[2]<<"\n"<<flush;
 }
}
