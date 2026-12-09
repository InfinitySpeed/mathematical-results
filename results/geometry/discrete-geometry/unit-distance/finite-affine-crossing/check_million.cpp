#include <cassert>
#include <cstdint>
#include <iostream>
using I=__int128_t;
I wedges(I n,I m){I d=(2*m)/n,r=(2*m)%n;return n*d*(d-1)/2+r*d;}
bool oldreject(I n,I m){
 I q=n*(n-1)-wedges(n,m);
 assert(q>=0);
 if((100*m>=695*n &&4*m*m*m>29*n*n*q) ||
    (30*m>=203*n &&6000*m*m*m>41209*n*n*q) ||
    (100*m>=739*n &&2592*m*m*m>17689*n*n*q))return true;
 const I A[]={1,7,37,45,54}, B[]={3,25,155,203,266}, D[]={1,3,9,9,9};
 for(I j=4;j<=n;++j) for(int l=0;l<5;++l){
  I den=D[l]*j*(j-1)*(j-2)*(j-3);
  I num=(A[l]*m*j*(j-1)-B[l]*(j-2)*n*(n-1))*(n-2)*(n-3);
  if(num>(q/4)*den)return true;
 }
 return false;
}
bool cube(I n,I m,I d1000,I threshold){
 I q=n*(n-1)-wedges(n,m);
 return m>=threshold*n&&4000*m*m*m>d1000*n*n*q;
}
int main(){
 const long long rows[][2]={{1000,15391},{2000,40288},{5000,142442},
 {10000,368017},{30000,1641933},{100000,8372424},{1000000,185239756}};
 for(auto &row:rows){
  I n=row[0],m=row[1];
  assert(!oldreject(n,m)&&oldreject(n,m+1));
  std::cout<<row[0]<<' '<<row[1]<<'\n';
 }
 const I n=1000000,pub=183933053,full=183361365;
 assert(!cube(n,pub,26692,71)&&cube(n,pub+1,26692,71));
 assert(!cube(n,full,26432,78)&&cube(n,full+1,26432,78));
 std::cout<<"1000000 183933053 183361365\n";
}
