#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <set>
#include <vector>
using namespace std;
int pc(int x){return __builtin_popcount((unsigned)x);}
bool cap(const array<int,10>& a,int n){
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)
  if(pc(a[i]&a[j])>2-((a[i]>>j)&1))return false;
 return true;
}
struct Type{array<int,10>a{};int edges=0;};
vector<Type> make_types(){
 vector<Type> out;set<int> visited;vector<pair<int,int>> pairs;
 int pid[5][5];
 for(int i=0;i<5;i++)for(int j=i+1;j<5;j++){pid[i][j]=pid[j][i]=pairs.size();pairs.push_back({i,j});}
 for(int z=0;z<1024;z++){
  if(visited.count(z)) continue;
  Type t;t.edges=pc(z);
  for(unsigned q=0;q<10;q++)if(z>>q&1){auto [i,j]=pairs[q];t.a[i]|=1<<j;t.a[j]|=1<<i;}
  array<int,5> p{0,1,2,3,4};
  do {int h=0;for(unsigned q=0;q<10;q++)if(z>>q&1){auto[i,j]=pairs[q];h|=1<<pid[p[i]][p[j]];}visited.insert(h);}
  while(next_permutation(p.begin(),p.end()));
  if(cap(t.a,5))out.push_back(t);
 }
 assert(visited.size()==1024);return out;
}
vector<int> valid;
long long tally[4]={};
array<int,10>A{};int dL[5],dR[5],rightCross[5]={},es;
void inspect(int ec){
 int e=es-ec;
 if(e!=6 && e!=-3&&e!=-12)return;
 for(int j=0;j<5;j++)if((dR[j]-rightCross[j])%3)return;
 tally[0]++;
 if(!cap(A,10))return;
 tally[1]++;
 long long rem[10]={};int budget=0,internalImbalanced=0;
 for(int i=0;i<10;i++){
  int v=A[i];internalImbalanced+=(pc(v&31)!=pc(v>>5));
  for(int j=i+1;j<10;j++){
   int c=2-((v>>j)&1)-pc(v&A[j]);
   if(c){rem[i]|=1LL<<j;rem[j]|=1LL<<i;}
   if(i/5==j/5)budget+=c;
  }
 }
 int eligibleOutsideImbalanced=(120-2*e)/9-internalImbalanced;
 if(3*eligibleOutsideImbalanced>budget)return;
 // Every allowed external support is a clique in the positive-residual graph.
 // A positive quota must be covered by at least one such support. This
 // overrelaxes multiplicities and discards all exterior-to-exterior edges.
 long long seen[10]={};
 bool hasImbalancedOutside=false;
 for(int z:valid){
  bool ok=true;
  for(int v=z;v;v&=v-1){int i=__builtin_ctz((unsigned)v);
   if(((long long)(z^(1<<i))&~rem[i])!=0){ok=false;break;}
  }
  if(!ok)continue;
  hasImbalancedOutside|=pc(z&31)!=pc(z>>5);
  for(int v=z;v;v&=v-1){int i=__builtin_ctz((unsigned)v);seen[i]|=z^(1<<i);}
 }
 if(eligibleOutsideImbalanced>0&&!hasImbalancedOutside)return;
 tally[2]++;
 for(int i=0;i<10;i++)if(seen[i]!=rem[i])return;
 tally[3]++;
}
void go(int i,int ec){
 if(i==5){inspect(ec);return;}
 for(int z=0;z<32;z++){
  int n=pc(z);if((dL[i]-n)%3)continue;
  A[i]|=z<<5;
  for(int j=0;j<5;j++)if(z>>j&1){A[5+j]|=1<<i;rightCross[j]++;}
  go(i+1,ec+n);
  for(int j=0;j<5;j++)if(z>>j&1){A[5+j]^=1<<i;rightCross[j]--;}
  A[i]^=z<<5;
 }
}
int main(){
 for(int z=3;z<1024;z++)if(pc(z)>=2&&(pc(z&31)-pc(z>>5))%3==0)valid.push_back(z);
 auto ts=make_types();cout<<"same-sign templates "<<ts.size()<<", exterior masks "<<valid.size()<<"\n";
 for(unsigned i=0;i<ts.size();i++)for(unsigned j=i;j<ts.size();j++){
  A.fill(0);es=ts[i].edges+ts[j].edges;
  for(int k=0;k<5;k++){A[k]=ts[i].a[k];A[5+k]=ts[j].a[k]<<5;dL[k]=pc(A[k]);dR[k]=pc(A[5+k]);}
  go(0,0);
 }
 for(auto x:tally)cout<<x<<" ";cout<<"\n";
 assert(tally[3]==0);
}
