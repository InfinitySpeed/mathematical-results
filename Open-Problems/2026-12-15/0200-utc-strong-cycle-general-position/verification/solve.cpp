
#include <algorithm>
#include <array>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <set>
#include <vector>
using namespace std;
using U=uint64_t;
struct Solver{
 int s,t,k,m;
 U all;
 vector<int> x,z,W;
 vector<int> dist;
 vector<U> allow;
 long long nodes=0, cap;
 bool stop=false;
 set<vector<int>> seen;
 int d(int a,int b,int n){int v=abs(a-b);return min(v,n-v);}
 int did(int i,int j){return dist[i*s*t+j];}
 U allowed(int a,int b,int row){return allow[(a*s*t+b)*s+row];}
 bool dfs(int depth,vector<U> poss){
  ++nodes;if(depth==k)return true;
  if(nodes>cap){stop=true;return false;}
  const int row=x[depth];
  U C=poss[row];
  if(depth==0)C&=1;
  if(depth&&x[depth-1]==row)C&=all<<((z.back()%t)+1);
  while(C){
   int y=__builtin_ctzll(C);C&=C-1;int pt=row*t+y;
   bool good=true;
   for(int q=0;q<m;q++){
    int u=(y+t-q)%t;if(W[u]==6){good=false;break;}
   }
   if(!good)continue;
   for(int q=0;q<m;q++)W[(y+t-q)%t]++;
   for(int w:W)if(w+k-depth-1<k-6){good=false;break;}
   if(good){
    vector<U> N=poss;N[row]&=~(1ULL<<y);
    for(int q:z)for(int r=row;r<s;r++)N[r]&=allowed(pt,q,r);
    for(int i=depth+1;i<k&&good;){int j=i+1;while(j<k&&x[j]==x[i])j++;
     U a=N[x[i]];if(x[i]==row)a&=all<<(y+1);
     if(__builtin_popcountll(a)<j-i)good=false;i=j;}
    if(good){z.push_back(pt);if(dfs(depth+1,N))return true;z.pop_back();}
   }
   for(int q=0;q<m;q++)W[(y+t-q)%t]--;
   if(stop)break;
  }
  return false;
 }
 bool profile(const vector<int>& a){
  auto best=a;
  for(int j=0;j<s;j++)for(int e:{-1,1}){
   vector<int> b;for(int i=0;i<s;i++)b.push_back(a[(j+s+e*i)%s]);
   best=min(best,b);
  }
  if(!seen.insert(best).second)return false;
  x.clear();for(int i=0;i<s;i++)for(int j=0;j<best[i];j++)x.push_back(i);
  z.clear();return dfs(0,vector<U>(s,all));
 }
 bool profiles(int i,int n,vector<int>& a){
  if(i==s){
   if(n)return false;
   int h=s/2+1;
   for(int i=0;i<s;i++){
    int w=0;for(int j=0;j<h;j++)w+=a[(i+j)%s];if(w>6||w<k-6)return false;
   }
   return profile(a);
  }
  for(int v=0;v<=n&&v<=6;v++){
   a[i]=v;
   bool ok=true;int h=s/2+1;
   if(i+1>=h){int w=0;for(int j=i-h+1;j<=i;j++)w+=a[j];if(w>6||w<k-6)ok=false;}
   if(ok&&profiles(i+1,n-v,a))return true;
   if(stop)return false;
  }return false;
 }
 void go(int s0,int t0,int k0,long long lim){
  s=s0;t=t0;k=k0;m=t/2+1;cap=lim;assert(t<63);
  int n=s*t;all=(1ULL<<t)-1;W.assign(t,0);
  dist.resize(n*n);allow.resize(n*n*s);
  for(int i=0;i<n;i++)for(int j=0;j<n;j++)dist[i*n+j]=max(d(i/t,j/t,s),d(i%t,j%t,t));
  for(int i=0;i<n;i++)for(int j=0;j<i;j++)for(int r=0;r<s;r++){
   U M=0;for(int y=0;y<t;y++){
    int q=r*t+y,a=did(i,j),b=did(i,q),c=did(j,q);
    if(a+b+c!=2*max({a,b,c}))M|=1ULL<<y;
   }
   allow[(i*n+j)*s+r]=allow[(j*n+i)*s+r]=M;
  }
  vector<int>a(s,0);bool found=profiles(0,k,a);
  cout<<s<<" "<<t<<" "<<k<<" "<<(found?"SAT":stop?"CAP":"UNSAT")<<" "<<seen.size()<<" "<<nodes;
  if(found)for(int i:z)cout<<" "<<i/t<<","<<i%t;
  cout<<endl;
 }
};
int main(int argc,char** argv){
 int s=atoi(argv[1]),a=atoi(argv[2]),b=atoi(argv[3]),k=atoi(argv[4]);long long limit=atoll(argv[5]);
 for(int t=a;t<=b;t++)if(t!=8){Solver z;z.go(s,t,k,limit);}
}
