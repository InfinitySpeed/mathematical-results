#include<bits/stdc++.h>
using namespace std;using I=long long;
I fast(int n, const vector<pair<int,int>>& E, int x){
 unsigned A[16]={},B[16]={};
 int dsu[16];iota(dsu,dsu+n,0);
 auto root=[&](int i){while(i!=dsu[i])i=dsu[i];return i;};
 unsigned F=0,W=(1u<<n)-1;
 for(auto[a,b]:E){
  A[a]|=1u<<b;A[b]|=1u<<a;int p=root(a),q=root(b);
  if(p==q){if(!((F>>a&1)||(F>>b&1)))F|=1u<<b;}
  else dsu[p]=q;
 }
 unsigned T=W^F, seen=F;int parent[16],order[16],z=0;
 for(unsigned b=T;b;b&=b-1){int u=__builtin_ctz(b);B[u]=A[u]&F;parent[u]=-1;}
 auto visit=[&](auto&&visit,int u)->void{
    seen|=1u<<u;
    for(unsigned b=A[u]&~seen;b;b&=b-1){int v=__builtin_ctz(b);if(seen>>v&1)continue;parent[v]=u;visit(visit,v);}
    order[z++]=u;
 };
 for(unsigned b=T;b;b&=b-1){int u=__builtin_ctz(b);if(!(seen>>u&1))visit(visit,u);}
 I tot=0;
 for(unsigned P=F;;P=(P-1)&F){
   unsigned hit=P;I xp=1;
   for(unsigned b=P;b;b&=b-1){hit|=A[__builtin_ctz(b)];xp*=x;}
   unsigned U=F&~hit;
   for(unsigned Q=U;;Q=(Q-1)&U){
    I a[16],b[16],c[16],r=1;for(int u=0;u<n;u++)a[u]=b[u]=c[u]=1;
    for(int i=0;i<z;i++){
     int u=order[i];I S=(B[u]&Q)?0:x*a[u];
     I U0=(B[u]&P)?0:c[u];I D=b[u]-U0;
     int v=parent[u];if(v<0)r*=S+D;else{a[v]*=S+D+U0;b[v]*=S+D;c[v]*=D;}
    }tot+=(__builtin_popcount(Q)&1?-1:1)*xp*r;
    if(!Q)break;
   }
   if(!P)break;
 }
 return tot;
}
I literal(int n,const vector<pair<int,int>>&E,int x){
 vector<unsigned>N(n);for(int i=0;i<n;i++)N[i]=1<<i;for(auto[u,v]:E){N[u]|=1<<v;N[v]|=1<<u;}
 unsigned F=(1u<<n)-1;vector<unsigned>A(F+1);I p[17];p[0]=1;for(int i=1;i<=n;i++)p[i]=x*p[i-1];
 I val=0;
 for(unsigned t=1;t<=F;t++){unsigned b=t&-t;A[t]=A[t^b]|N[__builtin_ctz(b)];if(A[t]==F)val+=p[__builtin_popcount(t)];}
 return val;
}
int main(int argc,char**argv){
 int n,m;long long passed=0,zero=0,control=0;int sample=argc>1?atoi(argv[1]):300;
 while(cin>>n>>m){
  vector<pair<int,int>>E(m);for(auto&[u,v]:E)cin>>u>>v;
  I ans=fast(n,E,-4);
  if(passed%sample==0){assert(ans==literal(n,E,-4));assert(fast(n,E,-6)==literal(n,E,-6));control+=2;}
  if(ans==0){++zero;if(zero<=1){cout<<"ROOT "<<n<<" "<<m;for(auto[u,v]:E)cout<<" "<<u<<","<<v;cout<<"\n"<<flush;assert(literal(n,E,-4)==0);}}
  ++passed;
 }
 cout<<"case count "<<passed<<" roots "<<zero<<" controls "<<control<<"\n";
}
