#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <stdexcept>
#include <vector>
using M=std::uint64_t;
struct Color{
 std::array<M,35> red{},blue{};
 Color(){for(int a=0;a<35;a++)blue[a]=((M(1)<<35)-1)^(M(1)<<a);}
 void set(int a,int b,bool r) {
  M ea=M(1)<<a,eb=M(1)<<b;
  if(r){red[a]|=eb;red[b]|=ea;blue[a]&=~eb;blue[b]&=~ea;}
  else{blue[a]|=eb;blue[b]|=ea;red[a]&=~eb;red[b]&=~ea;}
 }
 void internal(int block,int pattern){
   for(int a=0;a<7;a++)for(int b=a+1;b<7;b++){
     const int distance=std::min(b-a,7-(b-a));
     set(7*block+a,7*block+b,pattern&(1<<(distance-1)));
   }
 }
 void between(int a,int b,int pattern){
   for(int u=0;u<7;u++)for(int v=0;v<7;v++)
     set(7*a+u,7*b+v,pattern&(1<<((v-u+7)%7)));
 }
 static int take(M &s){ int u=63-__builtin_clzll(s);s^=M(1)<<u;return u;}
 static bool clique(const std::array<M,35>& adj,M s,int k) {
   if(k==1)return s!=0;
   while(__builtin_popcountll(s)>=k){
     int u=take(s); M linked=s&adj[u];
     if(k==2 ? linked!=0 : clique(adj,linked,k-1))return true;
   }
   return false;
 }
 bool allowed(int n,int r,int b)const{
   M mask=(M(1)<<n)-1;
   return !clique(red,mask,r)&&!clique(blue,mask,b);
 }
 bool pair_check()const{
   for(int v=0;v<35;v++){
     int d=__builtin_popcountll(red[v])+(v>=21);
     if(d<11||d>17)return false;
   }
   for(int a=21;a<28;a++)for(int b=28;b<35;b++){
     if(red[a]&(M(1)<<b)){
       if(clique(red,red[a]&red[b],2))return false;
     } else {
       if(clique(blue,blue[a]&blue[b],4))return false;
     }
   }
   return true;
 }
};
bool max_rotation(int x){
 for(int i=1;i<7;i++)if((((x<<i)|(x>>(7-i)))&127)>x)return false;
 return true;
}
typedef std::vector<std::array<int,3>> Arr;
int main(){
 Color C;
 std::vector<int> pair5[7][7],pair6[7][7],two_neigh[7];
 for(int i=1;i<=6;i++)for(int j=1;j<=6;j++){
   C.internal(0,i); C.internal(1,j);
   for(int x=0;x<128;x++){
      C.between(0,1,x);
      if(C.allowed(14,4,5))pair5[i][j].push_back(x);
      if(C.allowed(14,4,6))pair6[i][j].push_back(x);
      if(i==1 && (j==1||j==2||j==4) && C.allowed(14,3,6))
            two_neigh[j].push_back(x);
   }
 }
 long long coresTested=0,coresOk=0,firsts=0,seconds=0,crossTested=0,witnesses=0;
 Color G;
 for(int a=6;a>=1;a--)for(int b=a;b>=1;b--)for(int c=b;c>=1;c--){
    G.internal(0,a);G.internal(1,b);G.internal(2,c);
    int seen=0;
    for(int X:pair5[a][b])if(max_rotation(X))for(int Y:pair5[a][c])if(max_rotation(Y))for(int Z:pair5[b][c]){
      G.between(0,1,X);G.between(0,2,Y);G.between(1,2,Z);
      ++coresTested;
      if(!G.allowed(21,4,5))continue;
      ++seen;++coresOk;
      auto attach=[&](int inside,int slot){
         Arr out;
         // Test in a separate copy on blocks 0,1,2,3; position in final graph is irrelevant.
         auto partial=G;
         partial.internal(3,inside);
         for(int X:pair6[a][inside])if(max_rotation(X))
            for(int Y:pair6[b][inside])for(int Z:pair6[c][inside]){
              int d=2*__builtin_popcount(inside)+__builtin_popcount(X)+__builtin_popcount(Y)+__builtin_popcount(Z)+1;
              if(d<8||d>17)continue;
              partial.between(0,3,X);partial.between(1,3,Y);partial.between(2,3,Z);
              if(partial.allowed(28,4,6))out.push_back({X,Y,Z});
            }
         return out;
      };
      auto first=attach(1,3);firsts+=first.size();
      if(first.empty())continue;
      G.internal(3,1);
      for(int type:{1,2,4}){
         auto second=attach(type,4);seconds+=second.size();
         G.internal(4,type);
         for(auto F:first)for(auto S:second){
            for(int block=0;block<3;block++){
               G.between(block,3,F[block]);G.between(block,4,S[block]);
            }
            for(int link:two_neigh[type]){
               G.between(3,4,link);++crossTested;
               if(G.pair_check()){
                   if(!G.allowed(35,4,6))throw std::runtime_error("inconsistent validation");
                   ++witnesses;
               }
            }
         }
      }
    }
    std::cerr<<a<<' '<<b<<' '<<c<<" accepted cores "<<seen<<'\n'<<std::flush;
 }
 std::cout<<"coreTests "<<coresTested<<" coreOK "<<coresOk<<" A "<<firsts<<" B "<<seconds<<" crossTests "<<crossTested<<" witnesses "<<witnesses<<'\n';
}
