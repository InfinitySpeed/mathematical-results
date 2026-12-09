#include <cassert>
#include <iostream>
using I=__int128_t;
I c(I x){return x*(x-1)/2;}
I upper(I n,I m){
 I d=2*m/n,r=2*m%n;
 return 2*c(n)-(n-r)*c(d)-r*c(d+1);
}
bool reject(I n,I m,bool sample){
 I q=upper(n,m);
 if(q<0)return true;
 if((100*m>=695*n && 4*m*m*m>29*n*n*q) ||
    (30*m>=203*n && 6000*m*m*m>41209*n*n*q) ||
    (100*m>=739*n && 2592*m*m*m>17689*n*n*q))return true;
 const I A[]={1,7,37,45,54}, B[]={3,25,155,203,266}, D[]={1,3,9,9,9};
 for(I j=sample?4:n;j<=n;++j)
  for(int l=0;l<5;++l){
   I den=D[l]*j*(j-1)*(j-2)*(j-3);
   I num=(A[l]*m*j*(j-1)-B[l]*(j-2)*n*(n-1))*(n-2)*(n-3);
   if(num>(q/4)*den)return true; // Integer crossing count.
  }
 return false;
}
int main(){
 int sizes[]={30,32,35,40,50,51,60,75,90,100,150,200,300,400,500};
 int direct[]={113,123,140,168,230,236,297,403,520,603,1069,1613,2859,4284,5859};
 int sample[]={113,123,140,168,230,236,297,403,520,603,1069,1607,2849,4270,5841};
 for(int i=0;i<15;++i){
  auto n=sizes[i];
  assert(!reject(n,direct[i],false));assert(reject(n,direct[i]+1,false));
  assert(!reject(n,sample[i],true));assert(reject(n,sample[i]+1,true));
  std::cout<<n<<' '<<direct[i]<<' '<<sample[i]<<'\n';
 }
}
