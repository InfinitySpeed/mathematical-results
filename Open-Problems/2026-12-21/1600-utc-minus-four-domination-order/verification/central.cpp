#include<bits/stdc++.h>
using namespace std;
using I=int64_t;
int main(int argc,char**argv){
 int lo=atoi(argv[1]),hi=atoi(argv[2]),mode=atoi(argv[3]);array<I,20> p,q;p[0]=q[0]=1;for(int i=1;i<20;i++){p[i]=-4*p[i-1];q[i]=-3*q[i-1];}
 int k,m;long long graphs[16]{},graphs_possible[16][16]{},att[16][16]{},roots[16][16]{};
 mt19937 gen(261215);
 auto run=[&](vector<unsigned> A){
  int k=A.size();graphs[k]++;
  int b0=max(1,lo-(k+1)),b1=hi-(k+1);unsigned F=(1u<<k)-1;
  vector<unsigned>C(F+1);vector<I> W(F+1);
  W[F]=1;for(unsigned S=1;S<=F;S++){unsigned a=S&-S;C[S]=C[S^a]|A[__builtin_ctz(a)];W[F^C[S]]+=p[__builtin_popcount(S)];}
  I D=W[0]; vector<pair<int,I>> use;
  for(int b=b0;b<=b1;b++){if(D%q[b])continue;use.emplace_back(b,-(D/q[b])*p[b-1]);graphs_possible[k][b]++;}
  if(use.empty())return;
  for(unsigned A0=1;A0<=F;A0<<=1)for(unsigned mask=0;mask<=F;mask++)if(mask&A0)W[mask]+=W[mask^A0];
  for(auto[b,T]:use)for(unsigned U=1;U<=F;U++){
   att[k][b]++;
   if(W[U]!=T)continue;roots[k][b]++;if(roots[k][b]==1){cout<<"ROOT "<<k+1+b<<" block "<<k<<" leaves "<<b<<" attachment "<<U<<" edges";
    for(int u=0;u<k;u++)for(int v=u+1;v<k;v++)if(A[u]>>v&1)cout<<" "<<u<<","<<v;
    cout<<" D="<<D<<" P="<<W[U]<<"\n"<<flush;}
  }
 };
 if(mode==0){
   while(cin>>k>>m){vector<unsigned>A(k);for(int i=0;i<k;i++)A[i]=1<<i;for(int i=0,a,b;i<m;i++){cin>>a>>b;A[a]|=1<<b;A[b]|=1<<a;}run(A);}
 }else{
   int k=atoi(argv[4]),extra=atoi(argv[5]),M=atoi(argv[6]);
   for(int t=0;t<M;t++){
    vector<unsigned>A(k);for(int i=0;i<k;i++)A[i]=1<<i;
    auto add=[&](int a,int b){A[a]|=1<<b;A[b]|=1<<a;};
    for(int i=1;i<k;i++)add(i,gen()%i);
    for(int i=0;i<extra;i++){int a,b;do{a=gen()%k;b=gen()%k;}while(A[a]>>b&1);add(a,b);}
    run(A);
   }
 }
 for(int k=1;k+2<=hi;k++)if(graphs[k]){
  cout<<"core "<<k<<" graphs "<<graphs[k];
  for(int b=max(1,lo-k-1);b<=hi-k-1;b++)cout<<" ; leaves "<<b<<" possible "<<graphs_possible[k][b]<<" att "<<att[k][b]<<" roots "<<roots[k][b];
  cout<<"\n";
 }
}
