#include <bits/stdc++.h>
using namespace std;
using I=__int128_t;
string show(I x){if(!x)return "0";string s;while(x){s.push_back('0'+x%10);x/=10;}reverse(s.begin(),s.end());return s;}
struct DSU{
 int h;uint8_t p[50];
 DSU(int h):h(h){iota(p,p+h,0);}
 int root(int i){while(i!=p[i]){p[i]=p[p[i]];i=p[i];}return i;}
 void join(int a,int b){a=root(a);b=root(b);if(a>b)swap(a,b);p[b]=a;}
 string signature(){string s(h,'\0');for(int i=0;i<h;i++)s[i]=root(i);return s;}
};
int fold(int i,int h){return min(i,2*h-1-i);}
string period(int d,int h){
 DSU q(h);
 for(int i=0;i+2*d<2*h;i++)q.join(fold(i,h),fold(i+2*d,h));
 return q.signature();
}
string intersect(const string&a,const string&b,int h){
 DSU q(h);
 for(int i=0;i<h;i++){q.join(i,(uint8_t)a[i]);q.join(i,(uint8_t)b[i]);}
 return q.signature();
}
int main(int argc,char**argv){
 int lo=argc>1?atoi(argv[1]):2,hi=argc>2?atoi(argv[2]):50;
 assert(1<=lo&&lo<=hi&&hi<=50);
 for(int h=lo;h<=hi;h++){
  unordered_map<string,int64_t> ie;
  I sum=0;
  size_t largest=0;
  for(int d=1;d<h;d++){
   auto p=period(d,h);
   unordered_map<string,int64_t> delta;
   delta[p]++;
   for(const auto &[a,c]:ie)delta[intersect(a,p,h)]-=c;
   for(const auto &[a,c]:delta)if(c){
    auto [it,new_]=ie.try_emplace(a,c);
    if(!new_){it->second+=c;if(!it->second)ie.erase(it);}
   }
   I cardinal=0;
   for(const auto &[a,c]:ie){
    int groups=0;for(int i=0;i<h;i++)if((uint8_t)a[i]==i)++groups;
    cardinal+=I(c)*(I(1)<<groups);
   }
   assert(cardinal>=0&&cardinal<=(I(1)<<h));
   sum+=cardinal;largest=max(largest,ie.size());
  }
  I deficit=I(h)*(I(1)<<h)-sum;
  assert((deficit&1)==0);
  I upper=(I(1)<<(2*h-1))-deficit/2;
  cout<<h<<" "<<show(deficit)<<" "<<show(upper)<<" "<<show(2*upper)<<" "<<largest<<endl;
 }
}
