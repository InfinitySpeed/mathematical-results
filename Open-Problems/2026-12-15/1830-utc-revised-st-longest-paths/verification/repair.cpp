#define main demo_main
#include "check.cpp"
#undef main
int main(int argc,char**argv){
 int drop=atoi(argv[1]);int n=37;auto T=original();long long masks=0,eligible=0,roots=0,tests=0;int best=62;
 auto scan=[&](auto&&scan,int i,int k,U mask)->void{
  if(k){for(int j=i;j<=n-1-k;j++)scan(scan,j+1,k-1,mask|(1ull<<j));return;}
  masks++;vector<U> Q;int N=n-drop;U full=(1ull<<N)-1,covered=0;int ren[37],nx=0;
  for(int j=0;j<37;j++)ren[j]=(mask>>j&1)?-1:nx++;
  assert(nx==N);
  for(U x:T){U z=0;for(;x;x&=x-1){int j=__builtin_ctzll(x);if(ren[j]>=0)z|=1ull<<ren[j];}
   if(__builtin_popcountll(z)<2)continue;
   if(z&(z<<1))return;
   if(find(Q.begin(),Q.end(),z)==Q.end())Q.push_back(z);
   covered|=z;
  }
  if(chord(N,Q).longer)return;++roots;
  if((N+(int)Q.size())>=best)return;
  auto go=[&](auto&&go,U cv)->void{
   if(N+(int)Q.size()>=best)return;
   if(cv==full){
    const auto a=paths(N,Q,false),b=chord(N,Q,false);assert(a.paths==b.paths&&a.ties==b.ties&&!a.longer&&!b.longer&&a.best==N);best=N+Q.size();
    cout<<"W "<<best<<" N "<<N<<" deleted "<<mask<<" paths "<<a.paths<<" ties "<<a.ties<<" sets";for(U q:Q)cout<<" "<<q;cout<<endl;return;
   }
   int j=__builtin_ctzll(full&~cv);
   // Try one genuine endpoint link or a link joining two uncovered points; do not relabel old edges.
   U other=(full&~cv)|1ull|(1ull<<(N-1));other&=~(1ull<<j);if(j)other&=~(1ull<<(j-1));if(j<N-1)other&=~(1ull<<(j+1));
   for(;other;other&=other-1){U a=(other&-other)|(1ull<<j);Q.push_back(a);++tests;if(!chord(N,Q).longer)go(go,cv|a);Q.pop_back();}
  };
  if(covered!=full)eligible++;
  go(go,covered);
 };
 scan(scan,1,drop,0);cout<<"drop "<<drop<<" cases "<<masks<<" not_immediately_longer "<<roots<<" repaired_roots "<<eligible<<" trials "<<tests<<" best "<<best<<endl;
}
