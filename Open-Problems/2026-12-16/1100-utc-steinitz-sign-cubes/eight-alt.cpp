
#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <set>
#include <vector>
using namespace std;
using U=uint64_t;
struct C{U low,high,cut;};
vector<unsigned> masks,tris;vector<C> test;
U bad[35]{};
vector<int> rows;
vector<vector<unsigned>> wrong;
unsigned long long checked=0;
void go(int i,int r,U forbidden,U chosen){
 if(!r){
  checked++;
  for(C t:test)if(!(t.cut&chosen)&&(t.low&~forbidden)&&(t.high&~forbidden))return;
  vector<unsigned>P;for(int j:rows)P.push_back(masks[j]);wrong.push_back(P);return;
 }
 for(int j=i;j<=(int)masks.size()-r;j++){
  rows.push_back(j);go(j+1,r-1,forbidden|bad[j],chosen|(1ull<<j));rows.pop_back();
 }
}
int main(){
 for(unsigned p=1;p<255;p++)if(__builtin_popcount(p)==3)tris.push_back(p);else if((p&1)&&__builtin_popcount(p)==4)masks.push_back(p);
 for(unsigned i=0;i<35;i++){
  unsigned x=masks[i];U a=0,b=0;
  for(unsigned j=0;j<tris.size();j++)if((tris[j]&x)==tris[j])a|=1ull<<j;else if(tris[j]&x){}else b|=1ull<<j;
  bad[i]=a|b;test.push_back({a,b,1ull<<i});
 }
 const U BASE=1u;
 for(int d:{6,7}){
  checked=0;wrong.clear();rows={0};go(1,d-1,bad[0],BASE);
  cout<<d<<" "<<checked<<" "<<wrong.size()<<endl;
 }
 // Compare all normalized failures to the full column-permutation
 // orbit of the seven nontrivial characters on F_2^3.
 vector<unsigned> ai;for(unsigned c=1;c<8;c++){unsigned s=0;for(int x=0;x<8;x++)if(__builtin_popcount(c&x)%2==0)s|=1<<x;ai.push_back(s);}
 array<int,8>P{0,1,2,3,4,5,6,7};set<vector<unsigned>> all,canonical;
 do{vector<unsigned> out;for(unsigned s:ai){unsigned q=0;for(int i=0;i<8;i++)if(s>>i&1)q|=1u<<P[i];if(!(q&1))q^=255;out.push_back(q);}
  sort(out.begin(),out.end());all.insert(out);if(out.front()==masks[0])canonical.insert(out);
 }while(next_permutation(P.begin(),P.end()));
 set<vector<unsigned>> R(wrong.begin(),wrong.end()); if(R!=canonical||all.size()!=30)return 3;
 cout<<"unique affine family "<<all.size()<<" total, "<<canonical.size()<<" through fixed first cut"<<endl;
}

