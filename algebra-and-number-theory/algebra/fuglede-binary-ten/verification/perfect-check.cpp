#include <algorithm>
#include <array>
#include <bit>
#include <cassert>
#include <fstream>
#include <iostream>
#include <map>
#include <sstream>
#include <string>
#include <vector>
using namespace std;
int main(int argc,char**argv){
 assert(argc>=3);ifstream raw(argv[1]);ifstream cert(argv[2]);
 std::string ln;unsigned rid=0;map<int,int> histogram;unsigned long long periods=0,balls=0;
 while(getline(raw,ln)){
  istringstream words(ln);
  unsigned token;vector<unsigned> C;
  while(words>>hex>>token){assert(((token>>3)&1)==0);C.push_back((token%8)+8*(token/16));}
  assert(C.size()==2048);unsigned a=C.front();
  array<unsigned char,32768> present{},cover{};
  for(unsigned &x:C){
   x^=a;assert(x<32768&&!present[x]);present[x]=1;
   assert(!cover[x]++);balls++;
   for(int j=0;j<15;j++){assert(!cover[x^(1u<<j)]++);balls++;}
  }
  assert(all_of(cover.begin(),cover.end(),[](auto x){return x==1;}));
  int id,dim,ok;array<unsigned,4> certs{};unsigned long long nodes;
  assert(cert>>id>>dim>>ok>>certs[0]>>certs[1]>>certs[2]>>certs[3]>>nodes);
  assert(id==int(++rid)&&ok==1);
  // Check the direct translation stabilizer, not the Walsh-support span.
  unsigned K=0;
  for(unsigned u:C){
   if(!all_of(C.begin(),C.end(),[&](unsigned x){return present[x^u]!=0;}))continue;
   ++K;
   for(unsigned v:certs)assert((popcount(u&v)&1)==0);
  }
  assert(K==(1u<<dim));periods+=K;histogram[dim]++;
  // The actual quotient labels, not just row weights, are checked.
  unsigned got=0;
  for(int j=0;j<15;j++){
   unsigned label=0;for(int r=0;r<4;r++)if(certs[r]>>j&1)label|=1u<<r;
   assert(label>0 && !(got>>label&1));got|=1u<<label;
  }
  assert(got==65534);
 }
 assert(rid==5983);int extra;assert(!(cert>>extra));
 cout<<rid<<" perfect codes and simplex labels; "<<balls<<" radius-one points; "<<periods<<" exact kernel memberships\n";
 for(auto [d,k]:histogram)cout<<d<<":"<<k<<" ";cout<<"\n";
}
