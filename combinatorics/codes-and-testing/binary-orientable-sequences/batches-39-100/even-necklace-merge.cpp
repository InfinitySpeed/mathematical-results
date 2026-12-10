#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
static U rev(U x,int n){x=((x&0x5555555555555555ull)<<1)|((x>>1)&0x5555555555555555ull);x=((x&0x3333333333333333ull)<<2)|((x>>2)&0x3333333333333333ull);x=((x&0x0f0f0f0f0f0f0f0full)<<4)|((x>>4)&0x0f0f0f0f0f0f0f0full);return __builtin_bswap64(x)>>(64-n);}
static U rot(U x,int n){return (x<<1)|(x>>(n-1));}
int main(int argc,char**argv){
 int n=atoi(argv[1]);assert(n>0&&n<=48&&n%2==0);int h=n/2,N=n+2;
 uint64_t mask=(1ull<<N)-1;auto rotate=[&](U x){return rot(x,N)&mask;};
 vector<U> necklaces;necklaces.reserve(1ULL<<h);
 for(U y=0;y<(1ull<<h);++y){U c=(y<<h)|rev(y,h);c=(c<<2)|((y&1)?0:3);U a=c,e=c;do{e=min(e,a);a=rotate(a);}while(a!=c);necklaces.push_back(e);}
 sort(necklaces.begin(),necklaces.end());necklaces.erase(unique(necklaces.begin(),necklaces.end()),necklaces.end());
 vector<U>S;S.reserve(necklaces.size()*N);for(U c:necklaces){U a=c;do{S.push_back(a>>2);a=rotate(a);}while(a!=c);}
 sort(S.begin(),S.end());vector<U> W;for(size_t i=1;i<S.size();i++)if(S[i]==S[i-1])W.push_back(S[i]);
 assert(adjacent_find(W.begin(),W.end())==W.end());
 S.erase(unique(S.begin(),S.end()),S.end());vector<U> R;
 auto add=[&](U x){assert(!binary_search(S.begin(),S.end(),x));R.push_back(x);R.push_back(rev(x,n));};
 for(U w:W)if((w>>(n-1))==0){assert((w&1)==1);
    U z1=(1ull<<(n-2))-1,z2=z1; // special words d(0^(h-1)1)=3; d(01^(h-1))=2^(n-2)-1.
    string mid=w==3?"00101":w==z2?"01011":"01";
    U cur=w>>1, cut=(1ull<<n)-1;
    for(char c:mid){cur=((cur<<1)|(c-'0'))&cut;add(cur);}
    for(int k=n-2;k>=0;--k){cur=((cur<<1)|((w>>k)&1))&cut;add(cur);}
 }
 sort(R.begin(),R.end()); assert(adjacent_find(R.begin(),R.end())==R.end());
 cerr<<"necklaces "<<necklaces.size()<<" shared "<<W.size()<<" repairs "<<R.size()<<" S="<<S.size()<<" period "<< ((1ull<<n)-S.size()-R.size())/2 <<endl;
 // The necklace windows and short repair windows are individually
 // sorted and disjoint. Merge them while writing rather than growing
 // the dominant vector and sorting the entire output again.
 assert(!S.empty());size_t i=0,j=0;
 while(i<S.size()||j<R.size()){
   assert(i==S.size()||j==R.size()||S[i]!=R[j]);
   U w=j==R.size()||(i<S.size()&&S[i]<R[j])?S[i++]:R[j++];
   U r=rev(w,n);
   if(w<r){
     assert(binary_search(S.begin(),S.end(),r)||binary_search(R.begin(),R.end(),r));
     cout<<w<<'\n';
   }
 }
}
