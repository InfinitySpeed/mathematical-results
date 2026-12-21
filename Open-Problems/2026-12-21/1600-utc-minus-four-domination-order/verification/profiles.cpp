#include<bits/stdc++.h>
using namespace std;using I=long long;
int main(){
 I choose[15][15]{},p[16],q[16],r[16];p[0]=q[0]=r[0]=1;
 for(int i=1;i<=15;i++){p[i]=5*p[i-1];q[i]=3*q[i-1];r[i]=4*r[i-1];}
 for(int i=0;i<15;i++){choose[i][0]=choose[i][i]=1;for(int j=1;j<i;j++)choose[i][j]=choose[i-1][j]+choose[i-1][j-1];}
 for(int n=12;n<=14;n++){
  I bins[5]{};int a[14],edge=0,delta=0;
  auto go=[&](auto&&go,int i,int L,int sum)->void{
   if(i<n){for(int v=L;v<n;v++){a[i]=v;go(go,i+1,v,sum+v);}return;}
   if(sum<2*(n-1)||(sum&1))return;
   int t=0;for(int j=1;j<=n;j++){t+=a[n-j];int z=0;for(int k=0;k<n-j;k++)z+=min(a[k],j);if(t>j*(j-1)+z)return;}
   if(a[n-1]==n-1){bins[0]++;return;}
   auto w=[&](int d){return p[d]+((n+d)%2?-q[d]:q[d]);};
   if(n*w(n-1-a[0])<2*q[n]){bins[1]++;return;}
   I W=0;for(int i=0;i<n;i++)W+=w(n-1-a[i]);if(W<2*q[n]){bins[2]++;return;}
   I f=0;for(int k=n%2;k<=n-1-a[0];k+=2){I A=0;for(int i=0;i<n;i++)A+=choose[n-1-a[i]][k];f+=min(A,choose[n][k])*r[k];}
   if(f<q[n]){bins[3]++;return;}
   bins[4]++;edge=max(edge,sum/2);delta=max(delta,a[0]);
  };
  go(go,0,1,0);cout<<n;for(auto u:bins)cout<<" "<<u;cout<<" edges "<<edge<<" min degree "<<delta<<"\n";
 }
}
