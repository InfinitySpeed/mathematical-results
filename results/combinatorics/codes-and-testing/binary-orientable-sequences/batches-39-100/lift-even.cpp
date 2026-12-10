#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U rv(U x,int n){x=((x&0x5555555555555555ULL)<<1)|((x>>1)&0x5555555555555555ULL); x=((x&0x3333333333333333ULL)<<2)|((x>>2)&0x3333333333333333ULL);x=((x&0x0f0f0f0f0f0f0f0fULL)<<4)|((x>>4)&0x0f0f0f0f0f0f0f0fULL);return __builtin_bswap64(x)>>(64-n);}
int main(int argc,char**argv){
 assert(argc==2);int n=atoi(argv[1]);assert(n>0&&n<=58);
 ios::sync_with_stdio(false);cin.tie(nullptr);U w;vector<U>A;
 while(cin>>w){assert(w<rv(w,n));U v=0,t=0;for(int i=n-1;i>=0;i--){t^=(w>>i)&1;v=(v<<1)|t;}
 A.push_back(min(v,rv(v,n+1)));v^=(1ULL<<(n+1))-1;A.push_back(min(v,rv(v,n+1)));}
 sort(A.begin(),A.end());assert(adjacent_find(A.begin(),A.end())==A.end());for(U e:A)cout<<e<<'\n';
}