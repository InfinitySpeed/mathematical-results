
#include <bitset>
#include <vector>
#include <iostream>
#include <cassert>
#include <array>
using namespace std;
constexpr int N=2048;
using Vec=bitset<N>;
struct T{Vec m,d;};
bool sub(const T& a,const T& b){return (a.m & ~b.m).none()&&(a.d & ~b.d).none();}
T join(const T& a,const T& b){return {a.m|b.m,a.d|b.d};}
T up(const T& a){return {a.m<<1,a.d<<1};}
T block(const T& a){
 T b;
 for(int p=2;p<=2048;p*=2) {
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

int main() {
  constexpr int H=1023;
  vector<T> W,B; vector<Vec> S;
  for(int h=0;h<=H;h++){
   W.push_back(st(h));B.push_back(block(up(W.back())));
   if(h) {
    Vec rec;
    if(h&1){for(int i=0;i<=(h-1)/2;i++)if(W[(h-1)/2].d.test(i))rec.set(2*i+1);}
    else {for(int i=0;i<h/2;i++)if(W[h/2-1].d.test(i))rec.set(2*(i+1));}
    for(int j=1;j<=h;j+=4)rec.set(h-j);
    assert(rec==W[h].d);
   }
   bool threshold=false, oddTarget=false;
   for(int p=2;p-2<=h;p*=2)if(W[h].d.test(p-2))threshold=true;
   assert(threshold);
   for(int p=4;p-3<=h;p*=2)if(W[h].d.test(p-3))oddTarget=true;
   assert(oddTarget == ((h&3)!=0));
   Vec Z;for(int p=4;p<=2048;p*=2)for(int i=0;i<=p-3;i++)if(W[h].d.test(i))Z.set(p-3-i);
   S.push_back(Z);
  }
  long long mixed=0,odd=0,even=0,pass=0,degreeTwo=0,triples=0;
  vector<T> A;for(auto a:W)A.push_back(up(a));
  auto v2=[](int x){return __builtin_ctz((unsigned)x);};
  for(int a=0;a<=H;a++)for(int b=a;b<=H;b++){
   if((a^b)&1){assert((S[a]&W[b].d).any());mixed++;}
   if((a&b)&1){assert((B[a].d&A[b].d).any());odd++;}
   bool expect=false;
   if(!((a|b)&1)){
    even++;
    int j=v2(a+2);
    expect=(a+2==(1<<j))&&v2(b+2)==j+1;
    assert(expect==!(B[a].d&A[b].d).any());
    if(expect){
     pass++;assert(A[b].d.test(2));assert(A[b].m.test(1));degreeTwo++;
     assert(sub(st(b+1),join(A[a],A[b])));triples++;
    }
   }
   assert(expect==ok(B[a],A[b]));
  }
  cout<<"recurrences "<<H<<" threshold/nonmembership "<<H+1<<" mixed "<<mixed<<" odd "<<odd<<" even "<<even<<" compatible "<<pass<<" root-degree-two "<<degreeTwo<<" merges "<<triples<<endl;
}
