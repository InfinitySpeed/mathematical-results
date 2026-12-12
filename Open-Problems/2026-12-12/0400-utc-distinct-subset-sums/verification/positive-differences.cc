#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
constexpr int MAX=718,CW=(MAX+64)/64,WW=(11*MAX+64)/64;
using Bits=array<U,WW+1>;using Mask=array<U,CW>;
const int seed[]={285,433,510,550,570,581,587,590,592,593,594};
int cap,radius,words; Mask allowed{};int X[11],Y[11],cores=0;uint64_t total=0,steps=0;int mode=0;
inline U piece(const Bits& d,int p){
  int i=p/64,s=p%64;
  U out=d[i]>>s;if(s)out|=d[i+1]<<(64-s);return out;
}
inline bool get(const Bits& d,int p){return (d[p/64]>>(p%64))&1;}
void advance(const Bits& A, Bits& B, int x,int sum){
  int j=x/64,s=x%64,last=(sum+x)/64;
  for(int i=0;i<=last;i++){
    U z=A[i];
    if(i>=j){z|=A[i-j]<<s;if(s&&i>j)z|=A[i-j-1]>>(64-s);}
    z|=piece(A,i*64+x);
    // Negative signed differences are folded into the positive half.
    // For positions 0..x-1, reflect the band [1..x] of A.
    B[i]=z;
  }
  for(int i=0;i<x;i++)if(get(A,x-i))B[i/64]|=1ULL<<(i%64);
}
inline U reverse64(U v){
  v=((v&0x5555555555555555ULL)<<1)|((v>>1)&0x5555555555555555ULL);
  v=((v&0x3333333333333333ULL)<<2)|((v>>2)&0x3333333333333333ULL);
  v=((v&0x0F0F0F0F0F0F0F0FULL)<<4)|((v>>4)&0x0F0F0F0F0F0F0F0FULL);
  return __builtin_bswap64(v);
}
void fastAdvance(const Bits& A,Bits& B,int x,int sum){
  int j=x/64,s=x%64,last=(sum+x)/64;
  for(int i=0;i<=last;i++){
    U z=A[i]|piece(A,i*64+x);
    if(i>=j){z|=A[i-j]<<s;if(s&&i>j)z|=A[i-j-1]>>(64-s);}
    int hi=x-i*64;
    if(hi>0)z|=hi>=63?reverse64(piece(A,hi-63)):(reverse64(A[0])>>(63-hi));
    B[i]=z;
  }
}
bool contains(const vector<int>& X){
  Bits H{};H[0]=1;
  for(int x:X){Bits K=H;int j=x/64,s=x%64;
    for(int q=0;q<WW;q++){U d=H[q];if(q+j<WW)K[q+j]|=d<<s;if(s&&q+j+1<WW)K[q+j+1]|=d>>(64-s);}
    H=K;
  }
  int n=0;for(U x:H)n+=__builtin_popcountll(x);return n==(1<<(int)X.size());
}
uint64_t cnt=0;int minH=999; vector<vector<int>> hits;
void record(int y){
  cnt++;int h=max(X[10-radius],y);
  if(h>minH)return;
  if(h<minH){minH=h;hits.clear();}
  vector<int> v(X,X+11-radius);v.insert(v.end(),Y,Y+radius-1);v.push_back(y);sort(v.begin(),v.end());
  if(!contains(v))abort();
  hits.push_back(v);
}
void dfs(const Bits& D,const Mask& C,int left,int sum){
 steps++;
 int depth=radius-left;
 for(int i=0;i<words;i++){
   U w=C[i];
   while(w){
    int x=i*64+__builtin_ctzll(w);w&=w-1;
    Mask K{};bool nonempty=false;
    for(int j=i;j<words;j++){
      // Every candidate y here is greater than x. Thus |y-x|=y-x.
      int t=j*64-x;U rem=(j==i)?w:C[j];
      if(!rem)continue;
      U F=piece(D,j*64+x);
      if(t>=0)F|=piece(D,t);else F|=(D[0]<<(-t));
      K[j]=rem&~F;
      nonempty|=K[j]!=0;
    }
    if(!nonempty)continue;
    Y[depth]=x;
    if(left==2){
      uint64_t k=0;int smallest=0;
      for(int j=i;j<words;j++)if(K[j]){k+=__builtin_popcountll(K[j]);if(!smallest)smallest=j*64+__builtin_ctzll(K[j]);}
      cnt+=k;
      int h=max(X[10-radius],smallest);
      if(h<=minH){cnt--;record(smallest);}
    }else{
      Bits T{};
      if(mode)advance(D,T,x,sum);else fastAdvance(D,T,x,sum);
      dfs(T,K,left-1,sum+x);
    }
   }
 }
}
void comb(int j,int n,const Bits& D,int sum){
 if(n==11-radius){
  Mask A{};for(int k=0;k<words;k++)A[k]=allowed[k]&~D[k];
  cnt=0;minH=999;hits.clear();cores++;dfs(D,A,radius,sum);
  total+=cnt;
  cout<<"core";for(int i=0;i<n;i++)cout<<' '<<X[i];cout<<" count "<<cnt<<" min "<<minH;
  if(!hits.empty()){ cout<<" witness";for(int z:hits[0])cout<<' '<<z; }
  cout<<'\n';
  return;
 }
 for(int i=j;i+(11-radius-n)<=11&&seed[i]<=cap;i++){
  X[n]=seed[i]; Bits E{};
  if(mode)advance(D,E,seed[i],sum);else fastAdvance(D,E,seed[i],sum);
  comb(i+1,n+1,E,sum+seed[i]);
 }
}
int main(int argc,char**argv){
 cap=atoi(argv[1]);radius=atoi(argv[2]);if(argc>3)mode=atoi(argv[3]);
 if(cap<1||cap>MAX||radius<2||radius>8)return 1;
 words=cap/64+1;for(int x=1;x<=cap;x++)if(find(begin(seed),end(seed),x)==end(seed))allowed[x/64]|=1ULL<<(x%64);
 Bits D{};D[0]=1;comb(0,0,D,0);
 cout<<"total "<<total<<" cores "<<cores<<" steps "<<steps<<"\n";
}
