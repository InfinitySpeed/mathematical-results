#include <algorithm>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>
using I=std::int64_t;
using V=std::vector<I>;
struct Mod {
 I p;
 I norm(I x)const {x%=p;return x<0?x+p:x;}
 I pow(I x,I e)const {I r=1;for(;e;e>>=1,x=x*x%p)if(e&1)r=r*x%p;return r;}
 I inv(I x)const {return pow(x,p-2);}
};
using Rows=std::vector<std::vector<std::string>>;
Rows load(std::string path){
 std::ifstream f(path);assert(f);Rows R;std::string l,w;
 while(std::getline(f,l)){if(l.empty()||l[0]=='#')continue;std::istringstream s(l);
  R.emplace_back();while(s>>w)R.back().push_back(w);}
 return R;
}
V modv(const std::vector<std::string>& a,Mod m){
 V r;for(auto&s:a){I v=0; for(char c:s)if(c!='-')v=(10*v+c-'0')%m.p;
 r.push_back(s[0]=='-'?m.norm(-v):v);}return r;
}
V closed(const Rows& R,Mod m){
 auto a=modv(R[0],m),b=modv(R[1],m);
 I p=m.p,N=p+15;
 V T(N+1),U(N+1),H(p+6);I bin[15];std::fill(bin,bin+15,1);
 I pow6=1,prev12=0;
 for(I k=0;k<=N;k++){
  const I e12=bin[11]*pow6%p,B=m.norm(e12-12*prev12);
  U[k]=bin[14]*pow6%p;
  I acc=24*B;
  if(k>=1) acc+=(k-2)*T[k-1];
  if(k>=2) acc+=(6*(k-2)+138)*T[k-2];
  if(k>=3) acc+=1080*T[k-3];
  if(k>=4) acc+=2592*T[k-4];
  T[k]=m.norm(acc);
  for(int j=1;j<15;j++){bin[j]+=bin[j-1];if(bin[j]>=p)bin[j]-=p;}
  prev12=e12;pow6=(pow6*(p-6))%p;
 }
 I inv48=m.inv(48%p);
 for(I i=0;i<=p+5;i++){I sum=0;for(I j=6;j<32&&j<=i+10;j++)
   sum+=a[j]*T[i+10-j]+b[j]*U[i+10-j];
  H[i]=((sum%p)*inv48)%p;}
 return H;
}
V ode(const Rows& R,Mod m){
 auto a=modv(R[0],m),b=modv(R[1],m),q=modv(R[2],m);
 assert(a[0]==0&&a[1]==0&&b[0]==m.p-1);
 V H(m.p+6);
 for(I k=0;k<=m.p+5;k++){
  I y=k<I(q.size())?-q[k]:0;
  for(I j=1;j<I(b.size())&&j<=k;j++)y+=b[j]*H[k-j];
  for(I j=2;j<I(a.size())&&j<=k;j++)y+=a[j]*H[k-j+1]*(k-j+1);
  H[k]=m.norm(y);
 }
 return H;
}
I digit(const V& H,Mod m){
 I p=m.p,inv120=m.inv(120%p);
 I w=120%p,ans=m.norm(-m.pow(120%p,6)*m.inv(5));
 for(I i=6;i<=p+5;++i){
  ans=(ans+w*H[i])%p;
  w=m.norm(-((w*(i-5))%p)*inv120);
 }
 return ans;
}
bool prime(I x){if(x<2)return false;for(I d=2;d<=x/d;++d)if(x%d==0)return false;return true;}
int main(int argc,char**argv){
 if(argc!=3)return 2;
 const auto C=load("closed_form_polynomials.txt"),O=load("ode_coefficients.txt");
 assert(C.size()==2&&C[0].size()==32&&C[1].size()==32);
 assert(O.size()==3&&O[0].size()==35&&O[1].size()==36&&O[2].size()==36);
 I lo=std::stoll(argv[1]),hi=std::stoll(argv[2]);
 if(lo<7||hi<lo||hi>500000)return 2; // ensures all signed intermediate accumulators fit
 for(I p=lo;p<=hi;p++)if(prime(p)){
   Mod m{p};const auto f=closed(C,m),g=ode(O,m);assert(f==g);
   const I r=digit(f,m);
   std::cout<<p<<','<<r<<'\n';
 }
}
