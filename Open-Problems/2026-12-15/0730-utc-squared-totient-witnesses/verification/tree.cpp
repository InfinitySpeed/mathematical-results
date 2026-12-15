#include <algorithm>
#include <cstdint>
#include <iostream>
#include <vector>
using U=uint64_t;
std::vector<uint32_t> p;
U n,B,Nphi,seen=0,hits=0,best=0;
U phi(U a){U r=a;for(U q=2;q*q<=a;++q)if(a%q==0){r-=r/q;while(a%q==0)a/=q;}return a>1?r-r/a:r;}
void search(U m,U f,size_t j,size_t prev){
 ++seen;
 if((Nphi*Nphi+f*f)%(n+m)==0){++hits;if(!best||m<best)best=m;}
 for(size_t i=j;i<p.size();i++){
    U q=p[i];if(q>B/m)break;
    search(m*q,f*(q-(i!=prev)),i,i);
 }
}
int main(int argc,char**argv){
 if(argc!=3)return 2;
 n=std::stoull(argv[1]);B=std::stoull(argv[2]);if(!n||!B||n>1000000000||B>1000000000)return 2;
 std::vector<bool> vis(B+1);
 for(U i=2;i<=B;++i)if(!vis[i]){
   p.push_back(i);if(i<=B/i)for(U j=i*i;j<=B;j+=i)vis[j]=true;
 }
 Nphi=phi(n);
 search(1,1,0,p.size());
 if(seen!=B)return 3;
 std::cout<<n<<" "<<best<<" "<<seen<<" "<<hits<<"\n";
}