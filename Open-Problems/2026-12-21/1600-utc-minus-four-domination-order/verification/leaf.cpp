#include<bits/stdc++.h>
using namespace std;
using I=long long;
int lo,hi;I p[20],q[20];long long graphs[16]{}, tried[16][16]{}, pass[16][16]{}, roots[16][16]{};
bool conn(const vector<unsigned>& A){unsigned f=(1u<<A.size())-1,U=1,Q=1;while(Q){int u=__builtin_ctz(Q);Q^=1u<<u;unsigned v=A[u]&~U;U|=v;Q|=v;}return U==f;}
void check(const vector<unsigned>&A, int maxsup=16){
 if(!conn(A))return;int k=A.size();graphs[k]++;unsigned F=(1u<<k)-1,U1=0;
 for(int i=0;i<k;i++)if(__builtin_popcount(A[i])==2)U1|=1u<<i;
 vector<unsigned> miss(F+1);miss[0]=F;
 for(unsigned S=1;S<=F;S++){int j=__builtin_ctz(S);miss[S]=miss[S^(1u<<j)]&~A[j];}
 for(unsigned U=0;U<=F;U++){
  if((U&U1)!=U1)continue;int t=__builtin_popcount(U);if(t>hi-k||t>maxsup)continue;
  if(!t&&k<lo)continue;
  unsigned W=F^U;int idx[18],ell[18]{};int z=0;
  for(unsigned b=U;b;b&=b-1)idx[z++]=__builtin_ctz(b);
  I coeff0=0;for(unsigned T=W;;T=(T-1)&W){if(!(miss[T]&W))coeff0+=p[__builtin_popcount(T)];if(!T)break;}
  if(coeff0%3)continue;
  int lim=1<<t;vector<I> B(lim);B[0]=coeff0;vector<unsigned> sub(lim);
  for(int s=1;s<lim;s++){int a=__builtin_ctz(s);unsigned P0=sub[s^(1<<a)]|(1u<<idx[a]);sub[s]=P0;I v=0;
    for(unsigned T=W;;T=(T-1)&W){if(!(miss[T|P0]&W))v+=p[__builtin_popcount(T|P0)];if(!T)break;}B[s]=v;
  }
  auto dfs=[&](auto&&dfs,int at,int left,int L,int minval)->void{
   if(at==t){
    if(left)return;
    ++tried[k][k+L];if(U&&coeff0%q[minval])return;++pass[k][k+L];
    int a[1<<8];a[0]=0;I val=B[0]*p[L];
    for(int s=1;s<lim;s++){int b=__builtin_ctz(s);a[s]=a[s^(1<<b)]+ell[b];val+=B[s]*q[a[s]]*p[L-a[s]];}
    if(val==0){
      roots[k][k+L]++;
      if(roots[k][k+L]==1){cout<<"ROOT "<<k+L<<" CORE "<<k<<" ";for(int i=0;i<k;i++)for(int j=i+1;j<k;j++)if(A[i]>>j&1)cout<<i<<","<<j<<" ";cout<<" LEAVES ";for(int i=0;i<t;i++)cout<<idx[i]<<","<<ell[i]<<" ";cout<<"\n"<<flush;}
    }
    return;
   }
   for(int l=1;l<=left-(t-at-1);l++){ell[at]=l;dfs(dfs,at+1,left-l,L,min(minval,l));}
  };
  if(t>8)continue;
  for(int L=max(t,lo-k);L<=hi-k;L++)dfs(dfs,0,L,L,20);
 }
}
int main(int argc,char**argv){
 lo=atoi(argv[1]);hi=atoi(argv[2]);int mode=atoi(argv[3]);p[0]=q[0]=1;for(int i=1;i<20;i++){p[i]=-4*p[i-1];q[i]=-3*q[i-1];}
 int k,m;mt19937 rng(87415);
 if(mode==0||mode==1){
 while(cin>>k>>m){vector<unsigned>A(k);for(int i=0;i<k;i++)A[i]=1u<<i;for(int i=0,a,b;i<m;i++){cin>>a>>b;A[a]|=1u<<b;A[b]|=1u<<a;}
  if(mode==0)check(A);
  else if(k==7&&conn(A)){
   for(unsigned U=1;U<(1u<<k);U++){vector<unsigned>B=A;B.push_back(U|(1u<<k));for(unsigned b=U;b;b&=b-1)B[__builtin_ctz(b)]|=1u<<k;check(B);}
  }
 }
 }else{
  int n=atoi(argv[4]),extra=atoi(argv[5]);int loops=atoi(argv[6]);
  for(int r=0;r<loops;r++){
    vector<unsigned>A(n);for(int i=0;i<n;i++)A[i]=1u<<i;
    auto add=[&](int i,int j){A[i]|=1u<<j;A[j]|=1u<<i;};
    for(int i=1;i<n;i++)add(i,rng()%i);
    for(int j=0;j<extra;j++){
     int a,b;do{a=rng()%n;b=rng()%n;}while(A[a]>>b&1);add(a,b);
    }check(A);
  }
 }
 for(int k=1;k<=hi;k++)if(graphs[k]){
  cout<<"core="<<k<<" masks="<<graphs[k];for(int j=lo;j<=hi;j++)cout<<" n="<<j<<":"<<tried[k][j]<<","<<pass[k][j]<<","<<roots[k][j];cout<<"\n";
 }
}
