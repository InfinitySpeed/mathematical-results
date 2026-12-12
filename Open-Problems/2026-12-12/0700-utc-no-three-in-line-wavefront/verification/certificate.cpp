#include <algorithm>
#include <array>
#include <cassert>
#include <chrono>
#include <iostream>
#include <numeric>
#include <vector>
#include <omp.h>
using I=long long;
constexpr I Q=32768, M=6*Q;
constexpr int H[6][6]={
 {0,27,28,23,22,19},{27,31,14,12,12,21},{28,14,5,8,10,15},
 {23,12,8,7,8,12},{22,12,10,8,7,10},{19,21,15,12,10,9}};
static_assert(4LL*32768LL*(31*M)*(31*M)<9223372036854775807LL);
enum Mode {Strong,Paper};
I ray(I X,I Y,I D,I a,I N,bool xr,bool yr,Mode mode){
 if(xr) X=M-X-D;
 if(yr) Y=M-Y-D;
 const I A=(xr?0:M)-X-D,B=(yr?0:M)-Y-D,b=a+1;
 I start;
 if(mode==Paper) {
   const I m=N*A+(yr?b:a)*B;
   start=X+2*N*std::max(I(0),m)/(N*N+b*b);
 } else {
   const I z0=2*N*std::max(I(0),N*A+a*B)/(N*N+a*a);
   const I z1=2*N*std::max(I(0),N*A+b*B)/(N*N+b*b);
   start=std::max(X,X+D+std::min(z0,z1));
   // In a parameter interval whose numerator crosses zero or is negative,
   // dropping the negative part before adding X+D would be invalid.
   if(N*A+std::min(a*B,b*B)<=0) {
     start=X;
   }
 }
 I y0=Y/Q;
 I lo[7],hi[7];
 for(I j=y0+1;j<=6;j++){
   lo[j]=X+N*(j*Q-Y-D)/b;
   hi[j]=a?X+D+(N*(j*Q-Y)+a-1)/a:M;
 }
 I total=0;
 for(I i=start/Q;i<6;i++){
   const I left=std::max(start,i*Q),right=(i+1)*Q;
   auto host=[&](I j){return j==6?0:H[xr?5-i:i][yr?5-j:j];};
   I prev=host(y0);
   total+=prev*(right-left);
   for(I j=y0+1;j<=6;j++){
     I h=host(j),delta=h-prev;prev=h;
     if(delta)total+=delta*(right-std::clamp(delta>0?lo[j]:hi[j],left,right));
   }
 }
 return total;
}
struct Info{
 std::array<I,12> ct{};
 I maxn=0,minFail=0;
 bool fail=false;
 int cut=11;
};
void box(I X,I Y,I d,int p,Info& stat,I target,Mode mode){
 if(X>Y||stat.fail)return;
 stat.ct[p]++;
 I N=16LL<<p, S=0, cap=I((__int128)target*M*M*N/10);
 for(int swap=0;swap<2;swap++)for(int s=0;s<2;s++)for(I a=0;a<N;a++){
   const I u=swap?Y:X,v=swap?X:Y;
   const I z=std::min(31*M,ray(u,v,d,a,N,0,s,mode)+ray(u,v,d,a,N,1,1-s,mode));
   S+=z*z;
   if(mode==Strong&&S>cap)goto split;
 }
 if(S<=cap){stat.maxn=std::max(stat.maxn,(S+N-1)/N);return;}
 split:
 if(p==stat.cut){stat.fail=true;stat.minFail=S;return;}
 for(int xy=0;xy<4;xy++)box(X+(xy&1)*d/2,Y+(xy>>1)*d/2,d/2,p+1,stat,target,mode);
}
int main(int argc,char** argv){
 I target=argc>1?std::stoll(argv[1]):3260;
 if(target<3200 || target>3290)return 3;
 Mode mode=argc>2&&std::string(argv[2])=="paper"?Paper:Strong;
 const int cut=argc>3?std::stoi(argv[3]):11;
 if(cut<0||cut>11)return 3;
 std::vector<std::pair<I,I>> jobs;for(int u=0;u<6;u++)for(int v=u;v<6;v++)jobs.push_back({u*Q,v*Q});
 std::vector<Info> states(jobs.size());
 #pragma omp parallel for schedule(dynamic)
 for(int i=0;i<int(jobs.size());i++){
  const auto [X,Y]=jobs[i];
  states[i].cut=cut;box(X,Y,Q,0,states[i],target,mode);
 }
 bool fail=false;I peak=0;std::array<I,12> stats{};
 for(const auto& z:states){fail|=z.fail;peak=std::max(peak,z.maxn);for(int i=0;i<12;i++)stats[i]+=z.ct[i];}
 for(I c:stats)std::cout<<c<<' ';
 std::cout<<"\n"<<(fail?"UNRESOLVED":"PASS")<<" "<<peak<<" / "<<100*M*M<<" target="<<target<<" mode="<<(mode==Strong?"coupled":"paper")<<"\n";
 return fail;
}
