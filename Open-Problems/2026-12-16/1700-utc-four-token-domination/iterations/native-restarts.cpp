#include <algorithm>
#include <array>
#include <iostream>
#include <random>
#include <vector>
#include <numeric>
using namespace std;
int main(){vector<int>M;for(int u=0;u<2048;u++)if(__builtin_popcount(u)==4)M.push_back(u);
 int n=M.size();vector<vector<int>> E(n);for(int i=0;i<n;i++)for(int j=0;j<n;j++){int q=M[i]^M[j];if(i==j||(__builtin_popcount(q)==2&&__builtin_popcount(q&3)==1))E[i].push_back(j);}
 vector<int> warm={263,523,51,1572,596,344,771,1155,15,1043,1091,1320,163,99,408,609,389,1553,30,195,209,660,326,201,1157,1050,54,305,673,105,169,226,1094,1074,1345,46,785,705,1410,1546,1285,801,778,538,525};int best=45;
 for(int k=44;k>=42;k--){bool pass=false;int miss=n;for(int seed=1;seed<=36&&!pass;seed++){
  mt19937 rng(seed*19937+k*11);vector<int>D(n),cov(n),used,age(n,-100),W(n,1);
  auto add=[&](int i){D[i]=1;used.push_back(i);for(int j:E[i])cov[j]++;};
  auto del=[&](int i){D[i]=0;used.erase(find(used.begin(),used.end(),i));for(int j:E[i])cov[j]--;};
  if(seed%4)for(auto x:warm)add(lower_bound(M.begin(),M.end(),x)-M.begin());
  while((int)used.size()>k)del(used[rng()%used.size()]);
  while((int)used.size()<k){int i=rng()%n;if(!D[i])add(i);}
  const int bound=120000;
  for(int t=0;t<bound;t++){
   int h=-1,bad=0;for(int v=0;v<n;v++)if(!cov[v]&&rng()%++bad==0)h=v;
   if(bad<miss){miss=bad;cout<<"diag "<<k<<" "<<seed<<" "<<t<<" "<<bad<<endl;}
   if(h<0){warm.clear();cout<<"witness "<<k;for(int i:used){cout<<" "<<M[i];warm.push_back(M[i]);}cout<<endl;pass=true;break;}
   int r=-1,s=-1,cost=-1000000,ties=0;
   if(seed%3==0){
    for(int j:E[h])if(!D[j])for(int i:used){
     if(t-age[j]<4 && t%7!=0)continue;
     int q=0;
     for(int u:E[j])if(!cov[u])q+=W[u];
     for(int u:E[i])if(cov[u]==1&&find(E[j].begin(),E[j].end(),u)==E[j].end())q-=W[u];
     if(q>cost){ties=0;cost=q;}if(q==cost&&rng()%++ties==0){r=i;s=j;}
    }
    if(r>=0){del(r);add(s);age[r]=t;}
   }else{
    for(int i:used){int q=0;for(int v:E[i])if(cov[v]==1)q-=W[v];if(q>cost){ties=0;cost=q;}if(q==cost&&rng()%++ties==0)r=i;}
    del(r);age[r]=t;cost=-1000000;ties=0;
    for(int j:E[h])if(!D[j]&&j!=r){int q=-(t-age[j]<5);for(int u:E[j])if(!cov[u])q+=W[u];if(q>cost){ties=0;cost=q;}if(q==cost&&rng()%++ties==0)s=j;}
    add(s<0?r:s);
   }
   for(int v=0;v<n;v++)if(!cov[v])W[v]++;
   if(t%801==800)for(int &x:W)x=max(1,(2*x)/3);
  }
 }if(!pass)break;}
}