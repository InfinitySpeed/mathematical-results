#include<bits/stdc++.h>
using namespace std; using I=long long;
int main(int argc,char**argv){
 int lo=atoi(argv[1]),hi=atoi(argv[2]),maxk=atoi(argv[3]),minexpanded=atoi(argv[4]);int n,m;
 I p[16],q[16];p[0]=q[0]=1;for(int j=1;j<=hi;j++){p[j]=-4*p[j-1];q[j]=-3*q[j-1];}
 long long counts[16][16]{}, roots[16][16]{},hosts[16]{};
 while(cin>>n>>m){
  vector<unsigned>A(n);vector<pair<int,int>> E;
  for(int i=0,a,b;i<m;i++){cin>>a>>b;A[a]|=1<<b;A[b]|=1<<a;E.emplace_back(a,b);}
  if(n>maxk)continue;
  unsigned F=(1<<n)-1,seen=1;
  for(int i=0;i<n;i++)for(unsigned Q=seen;Q;Q&=Q-1)seen|=A[__builtin_ctz(Q)];
  if(seen!=F)continue;hosts[n]++;
  vector<pair<unsigned,unsigned>> active;
  for(unsigned S=1;S<=F;S++){
   unsigned N=0;for(unsigned t=S;t;t&=t-1)N|=A[__builtin_ctz(t)];
   if((N|S)==F)active.push_back({S,S&~N});
  }
  int sizes[16]={};
  auto check=[&](int G,int extra,unsigned large){
   if(__builtin_popcount(large)<minexpanded)return;
   I m0[1<<8],m1[1<<8];m0[0]=m1[0]=1;
   for(unsigned U=1;U<=F;U++){int i=__builtin_ctz(U);unsigned V=U&(U-1);m0[U]=m0[V]*(q[sizes[i]]-1);m1[U]=m1[V]*p[sizes[i]];}
   // I is the set of expanded independent modules; all other modules cliques.
   for(unsigned I0=large;;I0=(I0-1)&large){
    I val=0;
    for(auto[S,U]:active){unsigned U0=I0&U;val+=m0[S^U0]*m1[U0];}
    counts[n][G]++;
    if(val==0){
      roots[n][G]++;if(roots[n][G]<=3){
       cout<<"ROOT "<<G<<" modules "<<n<<" independent_mask "<<I0<<" sizes ";for(int i=0;i<n;i++)cout<<sizes[i]<<" ";
       cout<<"quotient_edges";for(auto[u,v]:E)cout<<" "<<u<<","<<v;cout<<"\n"<<flush;
      }
    }
    if(!I0)break;
   }
  };
  auto gen=[&](auto&&gen,int s,int G,int extra,unsigned S)->void{
   if(s==n){if(extra==0)check(G,extra,S);return;}
   int minval=s==n-1?extra:0;
   for(int a=minval;a<=extra;a++){
    sizes[s]=a+1;gen(gen,s+1,G,extra-a,S|(a?(1u<<s):0));
   }
  };
  for(int g=max(n,lo);g<=hi;g++)gen(gen,0,g,g-n,0);
 }
 for(int n=1;n<=maxk;n++)if(hosts[n]){
  cout<<"core "<<n<<" hosts "<<hosts[n];
  for(int i=lo;i<=hi;i++)cout<<" total "<<i<<" "<<counts[n][i]<<" "<<roots[n][i];
  cout<<"\n";
 }
}
