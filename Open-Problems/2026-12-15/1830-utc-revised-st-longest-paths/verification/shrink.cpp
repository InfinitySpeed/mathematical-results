#define main demo_main
#include "check.cpp"
#undef main
vector<U> compress(int n, vector<U>const&T,U deleteSet) {
 vector<U> Q;for(U x:T){U z=0;int j=0;for(int i=0;i<n;i++)if(!(deleteSet>>i&1)){z|=(x>>i&1)<<j;j++;}
  if(__builtin_popcountll(z)>=2)Q.push_back(z);}
 return Q;
}
int main(int argc,char**argv){
 int drop=atoi(argv[1]);int n=37;auto T=original();long long masks=0,good=0,eligible=0;
 auto gen=[&](auto&&gen,int i,int k,U mask)->void{
  if(!k){
   masks++;auto Q=compress(n,T,mask);U cover=0;
   for(U q:Q){if(q&q<<1)return;cover|=q;}
   if(cover!=((1ull<<(n-drop))-1))return;
   eligible++;if(chord(n-drop,Q).longer)return;
   assert(!paths(n-drop,Q).longer);
   good++;if(good<=8){cout<<"mask "<<mask<<" n "<<n-drop<<" T "<<Q.size()<<" total "<<n-drop+Q.size()<<" sets";for(U q:Q)cout<<" "<<q;cout<<endl;}
   return;
  }
  for(int j=i;j<=n-1-k;j++)gen(gen,j+1,k-1,mask|(1ull<<j));
 };
 gen(gen,1,drop,0);cout<<"drop "<<drop<<" cases "<<masks<<" feasible "<<eligible<<" counterexamples "<<good<<endl;
}
