
#include <bitset>
#include <vector>
#include <iostream>
#include <cassert>
#include <array>
using namespace std;
constexpr int N=16384;
using Vec=bitset<N>;
struct T{Vec m,d;};
bool sub(const T& a,const T& b){return (a.m & ~b.m).none()&&(a.d & ~b.d).none();}
T join(const T& a,const T& b){return {a.m|b.m,a.d|b.d};}
T up(const T& a){return {a.m<<1,a.d<<1};}
T block(const T& a){
 T b;
 for(int p=2;p<=16384;p*=2) {
  for(int i=0;i<=p-1;i++)if(a.m.test(i))b.m.set(p-1-i);
  if(p>=4)for(int i=0;i<=p-2;i++)if(a.d.test(i))b.d.set(p-2-i);
 }return b;
}
bool ok(const T& a,const T& b){return ((a.m&b.m)|(a.d&b.d)).none();}
T st(int h){
 T a;
 for(int j=0;j<=h;j++)if((j&1)==(h&1))a.m.set(j);
 a.d.set(h);
 for(int j=1;j<=h;j++){
  const int v=j&-j;
  if((j/v)%4==1 && j+v<=h+1) a.d.set(h-j);
 }
 return a;
}
int main(){
 const T M{Vec(1),Vec(0)},D{Vec(0),Vec(1)},L{Vec(1),Vec(1)};
 assert(sub(st(0),L));vector<T> F,B;
 for(int h=0;h<=8189;h++){F.push_back(up(st(h)));B.push_back(block(F.back()));}
 const int n=F.size();
 vector<Vec> adj(n);long long unary=0,binary=0,pairs=0,triples=0;
 for(int i=0;i<n;i++){
  assert(!ok(B[i],L)); // no degree-one root
  for(const T& r:{M,D})if(ok(B[i],r)){assert(sub(st(i+1),join(F[i],r)));unary++;}
  for(int j=i;j<n;j++){
   if(!ok(B[i],F[j]))continue;pairs++;
   assert(sub(st(j+1),join(F[i],F[j])));binary++;
   auto P=join(B[i],B[j]);assert(!ok(P,M)&&!ok(P,D)); // no degree-two root
   adj[i].set(j);adj[j].set(i);
  }
 }
 for(int i=0;i<n;i++)for(int j=i;j<n;j++)if(adj[i].test(j)){assert((adj[i]&adj[j]).none());triples++;}
 cout<<"untruncated distance rule, no root through height 8190; exact canonical coverage "<<unary<<' '<<binary<<' '<<pairs<<' '<<triples<<endl;
}
