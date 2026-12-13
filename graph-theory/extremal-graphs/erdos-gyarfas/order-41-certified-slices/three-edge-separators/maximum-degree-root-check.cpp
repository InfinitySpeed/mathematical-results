#include <bits/stdc++.h>
using namespace std;
struct Search {
 int n,d,t,u,S,A[18]={}, deg[18]={};
 vector<pair<int,int>> pairs; vector<int> h;
 long long graphs=0, marked=0, survive=0, assignments=0;
 const int low=3;
 void edge(int a,int b){A[a]^=1<<b;A[b]^=1<<a;int e=(A[a]>>b&1)?1:-1;deg[a]+=e;deg[b]+=e;}
 bool makes4(int a,int b){for(int w=A[a];w;w&=w-1)if(A[__builtin_ctz(w)]&A[b])return true;return false;}
 vector<pair<int,int>> cycles;
 void paths(int st,int last,int used,int k){
   if(k>=3 && A[last]>>st&1)cycles.push_back({used,k});
   for(int a=A[last]&~used&~((1<<(st+1))-1);a;a&=a-1){int z=__builtin_ctz(a);paths(st,z,used|(1<<z),k+1);}
 }
 void leaf(){
  int cm=0;for(int i=0;i<n;i++)if(deg[i]==3)cm|=1<<i;
  graphs++;if(__builtin_popcount((unsigned)cm)<5)return;
  cycles.clear();for(int i=0;i<n;i++)paths(i,i,1<<i,1);
  sort(cycles.begin(),cycles.end());cycles.erase(unique(cycles.begin(),cycles.end()),cycles.end());
  for(int m=cm;m;m=(m-1)&cm)if(__builtin_popcount((unsigned)m)==5){
   marked++;bool bad=false;int intMarks=0;
   for(auto [b,k]:cycles){int j=__builtin_popcount((unsigned)(m&b));
    int lo=k+3*j,hi=k+6*j;
    for(int s:{4,8,16,32})if(lo<=s&&s<=hi)bad=true;
    if(k==3) intMarks|=b&m;
    if(bad)break;
   }
   if(!bad){
    ++survive; cout<<"SURVIVE "<<n<<" "<<d<<" "<<t<<" "<<m<<" ";for(int i=0;i<n;i++)cout<<A[i]<<" ";cout<<"\n";
   }
  }
 }
 void dfs(int at){
  if(at==(int)pairs.size()){
    for(int i=d+1;i<n;i++) if(deg[i]<3)return;
    leaf();return;
  }
  auto [a,b]=pairs[at];
  if(a!=S){
   S=a;for(int i=d+1;i<a;i++)if(deg[i]<3){S=-1;return;}
  }
  if(deg[a]+(n-b)<3){S=-1;return;}
  if(deg[a]<d&&deg[b]<d&&!makes4(a,b)){edge(a,b);dfs(at+1);edge(a,b);}
  dfs(at+1);S=-1;
 }
 void variants(int pos,int rem){
  if(pos==d){assignments++;
   int k=d+1;
   for(int i=0;i<d;i++)for(int j=0;j<h[i];j++)edge(i+1,k++);
   S=-1;dfs(0);
   k=d+1;
   for(int i=0;i<d;i++)for(int j=0;j<h[i];j++)edge(i+1,k++);
   return;
  }
  for(int j=(pos<2*t?1:2);j<=min(rem,d-1-(pos<2*t));j++){h[pos]=j;variants(pos+1,rem-j);}
 }
 void run(int N){
  n=N;
  for(d=3;d<n;d++){
   if(2*d-2*(d/2)>n-1-d)continue;
   for(t=0;t<=d/2;t++){
    if(2*d-2*t>n-1-d)continue;
    for(int i=1;i<=d;i++)edge(0,i);
    for(int i=1;i<=2*t;i+=2)edge(i,i+1);
    h.assign(d,0);pairs.clear();
    for(int i=d+1;i<n;i++)for(int j=i+1;j<n;j++)pairs.push_back({i,j});
    variants(0,n-1-d);
    for(int i=1;i<=2*t;i+=2)edge(i,i+1);
    for(int i=1;i<=d;i++)edge(0,i);
   }
  }
  cout<<"SUMMARY "<<n<<" "<<assignments<<" "<<graphs<<" "<<marked<<" "<<survive<<"\n";
 }
};
int main(){
 for(int n=6;n<=11;n++){Search m;m.run(n);}
}
