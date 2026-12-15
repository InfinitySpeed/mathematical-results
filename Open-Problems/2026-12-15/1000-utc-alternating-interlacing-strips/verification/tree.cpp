#include <algorithm>
#include <gmpxx.h>
#include <functional>
#include <iostream>
#include <set>
#include <string>
#include <vector>
using namespace std;
using Z=mpz_class;
using Dense=vector<vector<Z>>;
using Sparse=vector<vector<pair<int,int>>>;
int pathWeight(int a,int b,int k){
 int cur=a,product=1;
 for(int i=0;i<k;i++){
  int x=(cur>>i)&1,y=(b>>i)&1;
  if(i==k-1)product*=x==y?2:1;
  else if(x!=y&&x!=((cur>>(i+1))&1))return 0;
  if(x!=y)cur^=1<<i;
 }
 return product;
}
Dense left(const Sparse &A,const Dense &X){
 int n=A.size();Dense Y(n,vector<Z>(n));
 for(int i=0;i<n;i++)for(auto [j,w]:A[i])for(int k=0;k<n;k++){
  if(w==1)Y[i][k]+=X[j][k];else Y[i][k]+=w*X[j][k];
 }
 return Y;
}
Z power(int n,int k){Z z=1;while(k--)z*=n;return z;}
int main(){
 int h,L,maximum,num,den,weighted,q;
 while(cin>>h>>L>>maximum>>num>>den>>weighted>>q){
  set<string> S;for(int z=0;z<q;z++){string s;cin>>s;S.insert(s);}
  const int k=h-2,N=1<<k; Sparse B(N),C(N);
  int F[][2]={{1,1},{0,1}},E[][2]={{0,1},{1,1}};
  for(int a=0;a<N;a++)for(int b=0;b<N;b++){
   int u[2]={},i=a&1,j=b&1;
   for(int x=0;x<2;x++)for(int c=0;c<2;c++)u[x]+=E[i][c]*F[j][c^x];
   int p=pathWeight(a,b,k)*u[0],r=pathWeight(a,(N-1)^b,k)*u[1];
   if(p)B[a].emplace_back(b,p);
   if(r)C[a].emplace_back(b,r);
  }
  Dense I(N,vector<Z>(N));for(int i=0;i<N;i++)I[i][i]=1;
  for(int i=0;i<L;i++)I=left(B,I);
  vector<Dense> W{I};for(int i=0;i<maximum;i++)W.push_back(left(B,W.back()));
  int seen=0;size_t checks=0;
  function<void(string,Dense)> dfs=[&](string s,Dense X){
   if(S.contains(s)){
    ++seen;int c=weighted?count(s.begin(),s.end(),'C'):1;
    auto u=power(num,c),v=power(den,c);
    const auto &Y=W[s.size()];
    for(int a=0;a<N;a++)for(int b=0;b<N;b++){
     ++checks;if(v*X[a][b]>u*Y[a][b]){cerr<<"inequality fail "<<h<<" "<<s<<"\n";exit(2);}
    }
    return;
   }
   if((int)s.size()>=maximum){cerr<<"uncovered "<<s<<"\n";exit(3);}
   dfs("B"+s,left(B,X));dfs("C"+s,left(C,X));
  };
  dfs("C",left(C,I));if((int)S.size()!=seen||seen!=q)return 4;
  cout<<"VERIFIED "<<h<<" "<<seen<<" "<<maximum<<" "<<checks<<endl;
 }
}
