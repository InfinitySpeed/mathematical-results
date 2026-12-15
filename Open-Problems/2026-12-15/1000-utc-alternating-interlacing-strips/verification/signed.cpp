#include <algorithm>
#include <array>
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
struct Counter {
  int n,h,S; string word;
  vector<int> size,x;
  vector<vector<vector<U>>> go;
  vector<vector<U>> tail;
  vector<vector<vector<int>>> leftflip,rightflip;
  vector<vector<vector<uint8_t>>> ok;
  vector<W> f; U visit=0; int reverse;
  Counter(int n,int h,string w,int r):n(n),h(h),S(1<<h),word(w),size(n),x(n),go(n),tail(n),leftflip(n),rightflip(n),ok(n),reverse(r){
    for(int j=0;j<n;j++){
      size[j]=1<<min(h,n-j);
      int pred=j?size[j-1]:1;
      ok[j].assign(pred,vector<uint8_t>(size[j],1));
      if(j)for(int a=0;a<pred;a++)for(int b=0;b<size[j];b++){
        bool valid=word[j-1]=='U'?((a&1)>=(b&1)):((a&1)<=(b&1));
        for(int k=1;(1<<k)<pred;k++)if(((a^b)&(1<<(k-1)))==0 && ((a^(a>>1))&(1<<(k-1)))) valid=false;
        ok[j][a][b]=valid;
      }
    }
    for(int j=n-1;j>=0;j--){
      tail[j].assign(size[j],j==n-1?1:0);
      if(j!=n-1)for(int a=0;a<size[j];a++)for(int b=0;b<size[j+1];b++)if(ok[j+1][a][b])tail[j][a]+=tail[j+1][b];
      int pred=j?size[j-1]:1;
      go[j].assign(pred,vector<U>(size[j]));
      leftflip[j].assign(pred,vector<int>(size[j]));
      rightflip[j].assign(size[j],vector<int>(j+1<n?size[j+1]:1));
      for(int p=0;p<pred;p++){
       U seen=0;for(int a=0;a<size[j];a++){go[j][p][a]=seen;if(ok[j][p][a])seen+=tail[j][a];}
      }
      for(int p=0;p<pred;p++)for(int a=0;a<size[j];a++)for(int u=1;u<size[j];u*=2)if(!(a&u)&&ok[j][p][a|u])leftflip[j][p][a]|=u;
      for(int a=0;a<size[j];a++)for(int q=0;q<int(rightflip[j][a].size());q++)for(int u=1;u<size[j];u*=2)if(!(a&u)&&(j+1>=n||ok[j+1][a|u][q]))rightflip[j][a][q]|=u;
    }
  }
  U states(){U s=0;for(U y:tail[0])s+=y;return s;}
  void process(U ri){
    visit++;
    W c=f[ri]; if(!c)return;
    for(int j=0;j<n;j++){
      int p=j?x[j-1]:0,a=x[j],q=j+1<n?x[j+1]:0;
      int bits=leftflip[j][p][a]&rightflip[j][a][q];
      U old=go[j][p][a]+(j+1<n?go[j+1][a][q]:0);
      while(bits){
        int u=bits&-bits,b=a|u;bits^=u;
        U nw=go[j][p][b]+(j+1<n?go[j+1][b][q]:0);
        U dest=ri+nw-old;
        if(dest<=ri||dest>=f.size())throw 2;
        int row=n-(int)countr_zero((unsigned)u),sg=0;
        if(row>=2&&row<=reverse&&j+1<n&&(x[j+1]&u))sg^=1;
        if(row==reverse)for(int ell=j+1;ell<n;ell++)if(x[ell]&u)sg^=1;
        W z;if(__builtin_add_overflow(f[dest],sg?-c:c,&z))throw 3;f[dest]=z;
      }
    }
  }
  void dfs(int j,int p,U r){
    if(j==n){process(r);return;}
    for(int b=0;b<size[j];b++)if(ok[j][p][b]&&tail[j][b]){
      x[j]=b;dfs(j+1,b,r+go[j][p][b]);
    }
  }
  W count(U cap){
    U M=states(); if(M>cap)throw 4;
    f.assign(M,0);f[0]=1;dfs(0,0,0);
    if(visit!=M)throw 5;return f.back();
  }
};
int main(int argc,char **argv){
 if(argc!=5)return 10;
 int h=atoi(argv[1]); U cap=strtoull(argv[2],nullptr,10); string w=argv[3];
 int n=w.size()+1;if(n<2||n>18||h<2||h>min(10,n))return 11;
 if(h!=n)return 12;
 Counter q(n,h,w,atoi(argv[4]));
 try{
  W v=q.count(cap);cout<<n<<" "<<h<<" "<<w<<" "<<q.states()<<" "<<argv[4]<<" "<<dec(v)<<endl;
 }catch(int what){cout<<"NO_VERDICT "<<n<<" "<<h<<" "<<w<<" "<<q.states()<<" "<<what<<endl;return 12;}
}
