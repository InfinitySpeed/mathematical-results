#include <array>
#include <cassert>
#include <cstdlib>
#include <iostream>
#include <string>
#include <cstdint>
using U=unsigned __int128;
constexpr unsigned B=12, M=1u<<B;
struct Ent{unsigned a,b; U cap;};std::array<Ent,M> tab;
U parse(const std::string&s){U x=0;for(char c:s){assert(c>='0'&&c<='9');assert(x<=(~U(0)-(c-'0'))/10);x=x*10+(c-'0');}return x;}
std::string str(U x){std::string s;do{s.insert(s.begin(),char('0'+x%10));x/=10;}while(x);return s;}
unsigned check(U n){
 U x=n;
 for(unsigned j=0;j<5500;j++){
  const auto&t=tab[unsigned(x&(M-1))];U h=x>>B;
  if(h>t.cap){std::cerr<<"OVERFLOW GUARD\n";return 0;}
  x=h*t.a+t.b;if(x<n)return (j+1)*B;
 }
 return 0;
}
int main(){
 for(unsigned i=0;i<M;i++){unsigned x=i,a=1;for(unsigned j=0;j<B;j++){if(x&1){x=(3*x+1)/2;a*=3;}else x/=2;}tab[i]={a,x,(~U(0)-x)/a};}
 std::string sa,sb,sd;uint64_t count=0;unsigned worst=0,rows=0;
 while(std::cin>>sa>>sb>>sd){U a=parse(sa),b=parse(sb),d=a==b?1:parse(sd);assert(a<=b&&d>0&&(b-a)%d==0);
  for(U n=a;;n+=d){unsigned k=check(n);if(!k){std::cerr<<"UNRESOLVED "<<str(n)<<"\n";return 1;}if(k>worst)worst=k;count++;if(n==b)break;}
  rows++;std::cerr<<"ROWS "<<rows<<" COUNT "<<count<<" WORST "<<worst<<"\n";
 }
 assert(rows==154&&count==70606059);std::cout<<"ALL LITERAL DESCENTS "<<rows<<" "<<count<<" "<<worst<<"\n";
}
