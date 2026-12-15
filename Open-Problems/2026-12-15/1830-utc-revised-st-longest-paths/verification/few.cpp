#define main demo_main
#include "check.cpp"
#undef main
int main(int argc,char**argv){
 int t=atoi(argv[1]);long long limit=atoll(argv[2]);bool al=argc>3;
 const int full=(1<<t)-1;
 vector<U> T(t);array<int,12> cnt{};long long calls=0,moment=0,ended=0,bad=0,closed=0;
 bool stopped=false,hit=false;
 vector<int> trace;
 auto go=[&](auto&&go,int n,int prev,int seen,U edges)->void{
  if(stopped||hit)return;
  if(++calls>limit){stopped=true;return;}
  if(n>=4) {
   auto r=al?chord(n,T):paths(n,T);
   if(r.longer){bad++;return;}
  }
  int need=0;for(int j=0;j<t;j++)need+=max(0,3-cnt[j]);
  if(!need){hit=true;for(int v:trace)cout<<v<<" ";cout<<endl;return;}
  if(need>0&&n==t*(t-1)+1){ended++;return;}
  for(int M=1;M<=full;M++){
   if(M&prev)continue;
   int newbits=M&~seen;int a=__builtin_popcount((unsigned)seen), b=__builtin_popcount((unsigned)newbits);
   if(newbits != (((1<<b)-1)<<a))continue; // first-use canonical relabelling
   U add=0;for(int i=0;i<t;i++)if(prev>>i&1)for(int j=0;j<t;j++)if(M>>j&1)add|=1ull<<(i*t+j);
   if(add&edges)continue;
   int deficit=need;for(int j=0;j<t;j++)if((M>>j&1)&&cnt[j]<3)deficit--;
   int unused=t*(t-1)-__builtin_popcountll(edges|add);
   // Each further new point of S with s outside neighbors consumes at least s new ordered pairs.
   if(deficit>unused){moment++;continue;}
   for(int j=0;j<t;j++)if(M>>j&1){T[j]|=1ull<<n;cnt[j]++;}
   trace.push_back(M);go(go,n+1,M,seen|M,edges|add);trace.pop_back();
   for(int j=0;j<t;j++)if(M>>j&1){T[j]^=1ull<<n;cnt[j]--;}
   if(stopped||hit)return;
  }
  closed++;
 };
 go(go,0,0,0,0);
 cout<<"t "<<t<<" alt "<<al<<" calls "<<calls<<" forced_longer "<<bad<<" moment "<<moment<<" ended "<<ended<<" survivors "<<hit<<" cap "<<stopped<<" tried "<<closed<<endl;
}
