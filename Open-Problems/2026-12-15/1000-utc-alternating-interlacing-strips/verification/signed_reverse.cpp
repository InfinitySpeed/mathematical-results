#include <algorithm>
#include <bit>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
using U=uint64_t;
using W=__int128_t;
string dec(W x){bool neg=x<0;if(neg)x=-x;string s;do{s+=(char)('0'+x%10);x/=10;}while(x);reverse(s.begin(),s.end());return (neg?"-":"")+s;}
struct Tester{
 int n,h,sk;string w;vector<int>d,P,col;vector<vector<vector<unsigned char>>> permitted;
 vector<vector<vector<U>>> ahead;vector<vector<U>> prefix;
 vector<vector<vector<int>>> downL,downR;
 vector<W> count;U seen=0;
 Tester(int n,int h,string w):n(n),h(h),w(w),d(n),P(n),col(n),permitted(n),ahead(n),prefix(n),downL(n),downR(n){
  for(int j=0;j<n;j++){d[j]=min(n-j,h);P[j]=1<<d[j];}
  for(int j=0;j+1<n;j++){
   permitted[j].assign(P[j],vector<unsigned char>(P[j+1]));
   for(int a=0;a<P[j];a++)for(int b=0;b<P[j+1];b++){
    int u=a%2,v=b%2;bool yes=(w[j]=='U'?(u>=v):(u<=v));
    for(int k=1;k<d[j];k++){
     int parent=(a>>k)&1,l=(a>>(k-1))&1,r=(b>>(k-1))&1;
     if(parent!=l&&parent!=r)yes=false;
    }
    permitted[j][a][b]=yes;
   }
  }
  for(int j=0;j<n;j++){
   prefix[j].assign(P[j],j==0?1:0);
   if(j)for(int b=0;b<P[j];b++)for(int a=0;a<P[j-1];a++)if(permitted[j-1][a][b])prefix[j][b]+=prefix[j-1][a];
   const int Q=(j+1<n)?P[j+1]:1, L=j?P[j-1]:1;
   ahead[j].assign(Q,vector<U>(P[j]));
   downL[j].assign(L,vector<int>(P[j]));
   downR[j].assign(Q,vector<int>(P[j]));
   for(int next=0;next<Q;next++){
    U f=0;for(int a=0;a<P[j];a++){ahead[j][next][a]=f;if(j==n-1||permitted[j][a][next])f+=prefix[j][a];}
   }
   for(int l=0;l<L;l++)for(int a=0;a<P[j];a++)for(int b=1;b<P[j];b*=2)if((a&b)&&(!j||permitted[j-1][l][a^b]))downL[j][l][a]|=b;
   for(int q=0;q<Q;q++)for(int a=0;a<P[j];a++)for(int b=1;b<P[j];b*=2)if((a&b)&&(j+1==n||permitted[j][a^b][q]))downR[j][q][a]|=b;
  }
 }
 U total(){U t=0;for(auto u:prefix.back())t+=u;return t;}
 void dfs(int j,int next,U rank){
  if(j<0){
   W now=count[rank];seen++;if(!now)return;
   for(int x=0;x<n;x++){
    int l=x?col[x-1]:0,a=col[x],r=x+1<n?col[x+1]:0;
    int choices=downL[x][l][a]&downR[x][r][a];
    U orig=ahead[x][r][a]+(x?ahead[x-1][a][l]:0);
    while(choices){
     int b=choices&-choices;choices^=b;int c=a^b;
     U v=ahead[x][r][c]+(x?ahead[x-1][c][l]:0);
     U k=rank+v-orig;if(k>=rank)throw 98;
     int row=n-(int)countr_zero((unsigned)b);
     int sign=1;
     if(row>=2&&row<=sk&&x+1<n&&(col[x+1]&b))sign=-sign;
     if(row==sk)for(int ell=x+1;ell<n;ell++)if(col[ell]&b)sign=-sign;
     W s;if(__builtin_add_overflow(count[k],sign<0?-now:now,&s))throw 97;count[k]=s;
    }
   }
   return;
  }
  for(int a=P[j]-1;a>=0;a--)if(prefix[j][a]&&(j==n-1||permitted[j][a][next])){
   col[j]=a;dfs(j-1,a,rank+ahead[j][next][a]);
  }
 }
 W run(U cap){
  U N=total();if(N>cap)throw 96;count.assign(N,0);count.back()=1;
  dfs(n-1,0,0);if(N!=seen)throw 95;return count.front();
 }
};
int main(int argc,char **argv){
 if(argc!=5)return 10;
 int h=atoi(argv[1]);U cap=strtoull(argv[2],nullptr,10);string w=argv[3];int n=w.size()+1;
 if(h<2||h>n||h>10||n>18)return 11;
 if(h!=n)return 12;
 Tester q(n,h,w);q.sk=atoi(argv[4]);
 try{W v=q.run(cap);cout<<n<<" "<<h<<" "<<w<<" "<<q.total()<<" "<<argv[4]<<" "<<dec(v)<<endl;}
 catch(int e){cout<<"NO_VERDICT "<<n<<" "<<h<<" "<<w<<" "<<q.total()<<" "<<e<<endl;return 12;}
}
