#include <algorithm>
#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;
int F(int x){return x<=1? 2*x-3:(x%2==0? x/2:(x-3)/2);}
int G(int x){return x<0?2*x:x==0?-3:F(x);}
int n,T; vector<int> v;
bool cut(){for(int b=0;b<n;++b){
 vector<int> l(n),r(n); bool used=false;
 for(int k=0;k<n-1;++k){int a=v[(b+k)%n];used|=a>0;l[k+1]=used?F(l[k]+a):0;}
 used=false;
 for(int k=n-1;k>0;--k){int a=v[(b+k)%n];used|=a>0;r[k-1]=used?F(r[k]+a):0;}
 for(int k=0;k<n;++k) if(v[(b+k)%n]+l[k]+r[k]>0)return true;
}return false;}
bool flux(){for(int r=0;r<n;++r)for(int k=-2*(T-1); k<=T-1; ++k){
 int x=k;for(int j=1;j<n;++j){x=G(v[(r+j)%n]+x);if(x<-2*(T-1))break;}
 if(x>=-2*(T-1) && v[r]+x+G(-k)>0)return true;
}return false;}
int main(int argc,char**argv){
n=atoi(argv[1]);int lo=atoi(argv[2]),hi=atoi(argv[3]);v.resize(n);
for(T=lo;T<=hi;++T){int wc=0,wf=0;vector<int> ex,cutex;for(int mask=0;mask<(1<<(n-1));++mask){
for(int j=1;j<n;++j)v[j]=mask>>(j-1)&1;v[0]=T-__builtin_popcount((unsigned)mask);if(v[0]<2)continue;
if(cut())continue;wc++;if(cutex.empty())cutex=v; if(flux())continue;wf++;if(ex.empty())ex=v;
}if(wf||T==lo||T==hi||T%5==0){cout<<n<<" "<<T<<" "<<wc<<" "<<wf;
if(wf){for(int i:ex)cout<<" "<<i;}cout<<endl;}
if(!wc)break;
}}

