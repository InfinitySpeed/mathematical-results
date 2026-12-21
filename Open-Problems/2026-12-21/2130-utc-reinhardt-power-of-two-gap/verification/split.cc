#include<bits/stdc++.h>
using namespace std;
struct P {long long x,y;int end;};
int main(int argc,char**argv){
 int n=atoi(argv[1]);const long long Q=100000000000000LL,T=1000000LL;
 vector<P>v(n);for(int i=0;i<n;i++)cin>>v[i].x>>v[i].y;
 auto mk=[&](int h,int sign){
   vector<P> out;
   auto f=[&](auto&&self,int s,int left,long long x,long long y,int sg)->void{
     if(!left){out.push_back({x,y,s-1});return;}
     for(int j=s;j<=n-left;j++)self(self,j+1,left-1,x+sg*v[j].x,y+sg*v[j].y,-sg);
   };
   f(f,1,h,0,0,sign);return out;
 };
 for(int h=1;h<=(argc>2?atoi(argv[2]):3);h++){
  auto A=mk(h,-1);
  // A right-half tuple is generated in decreasing order of indices.
  // Because k is odd, its final sign is +1 regardless of h.
  vector<P>B;
  auto f=[&](auto&&self,int s,int left,long long x,long long y,int sg)->void{
    if(!left){B.push_back({x,y,s+1});return;}
    for(int j=s;j>=left;j--)self(self,j-1,left-1,x+sg*v[j].x,y+sg*v[j].y,-sg);
  };
  f(f,n-1,h,0,0,1);
  sort(B.begin(),B.end(),[](auto p,auto q){return p.x<q.x;});
  long long xr=0,ord=0,hits=0;
  for(auto a:A){
    auto l=lower_bound(B.begin(),B.end(),-Q-a.x-T,[](auto p,long long x){return p.x<x;});
    for(;l!=B.end()&&l->x<=-Q-a.x+T;l++){
      xr++;if(a.end>=l->end)continue;ord++;
      if(llabs(a.y+l->y)<=T)hits++;
    }
  }
  cout<<n<<" "<<2*h+1<<" "<<A.size()<<" "<<B.size()<<" "<<xr<<" "<<ord<<" "<<hits<<endl;
  if(hits)return 1;
 }
}
