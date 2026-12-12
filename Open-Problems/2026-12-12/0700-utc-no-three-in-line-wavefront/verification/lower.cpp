#include <algorithm>
#include <cassert>
#include <iostream>
#include <string>
using I=long long;using J=__int128_t;
constexpr I Q=1638400,M=6*Q;
constexpr int H[6][6]={
 {0,27,28,23,22,19},{27,31,14,12,12,21},{28,14,5,8,10,15},
 {23,12,8,7,8,12},{22,12,10,8,7,10},{19,21,15,12,10,9}};
I ray(I X,I Y,I a,I N,int r,int s){
 if(r)X=M-X;
 if(s)Y=M-Y;
 const I A=(r?0:M)-X,B=(s?0:M)-Y;
 const I w=std::max(I(0),N*A+std::max(a*B,(a+1)*B));
 const I den=N*N+a*a, start=X+(2*N*w+den-1)/den;
 if(start>=M||Y==M)return 0;
 I sum=0;
 for(I j=start/Q;j<6;j++){
   const I L=std::max(start,j*Q),W=(j+1)*Q;
   auto rho=[&](I k){return k==6?0:H[r?5-j:j][s?5-k:k];};
   int old=rho(Y/Q);sum+=old*(W-L);
   for(I k=Y/Q+1;k<=6;k++){
     int now=rho(k),d=now-old;old=now;
     const I z=N*(k*Q-Y);
     const I C=d>0?(a?X+(z+a-1)/a:M):X+z/(a+1);
     sum+=d*(W-std::clamp(C,L,W));
   }
 }
 return std::max(I(0),sum);
}
std::string str(J n){
  if(!n)return "0";std::string s;while(n){s.push_back('0'+n%10);n/=10;}std::reverse(s.begin(),s.end());return s;
}
int main(int argc,char** argv){
 I N=argc>1?std::stoll(argv[1]):131072;
 assert(N>0&&N<=131072);
 J V=0,D=100*J(M)*M*N;
 for(int t=0;t<2;t++)for(int s=0;s<2;s++)for(I a=0;a<N;a++){
  I x=M*83/100,y=M*289/300; if(t)std::swap(x,y);
  I z=ray(x,y,a,N,0,s)+ray(x,y,a,N,1,1-s);
  V+=J(z)*z;
 }
 std::cout << str(V) << " / " << str(D)<<" = "<<double((long double)V/(long double)D)<<" at N="<<N<<"\n";
 for(I l:{32490,32495,32496,32497,32498})std::cout<<"certify "<<l<<"/10000 "<<(10000*V>=l*D)<<"\n";
}
