#include <algorithm>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <numeric>
#include <vector>
int main(int argc,char**argv){
 if(argc!=4)return 2;
 const int lo=std::stoi(argv[1]),hi=std::stoi(argv[2]),C=std::stoi(argv[3]);
 if(lo<1||hi<lo||C<hi)return 2;
 std::vector<uint32_t> p(C+1);std::iota(p.begin(),p.end(),0);
 for(int i=2;i<=C;i++)if(p[i]==uint32_t(i))for(int j=i;j<=C;j+=i)p[j]-=p[j]/i;
 std::vector<uint64_t> q(C+1);for(int m=1;m<=C;m++)q[m]=uint64_t(p[m])*p[m];
 for(int n=lo;n<=hi;n++){
   int m=1;for(;m<=C;m++)if((q[n]+q[m])%uint64_t(n+m)==0)break;
   std::cout<<n<<' '<<(m<=C?m:0)<<'\n';
 }
}