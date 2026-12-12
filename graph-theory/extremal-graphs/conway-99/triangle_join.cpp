// Input: one normalized XY instance per line, 60 four-bit-support masks.
#include <bit>
#include <array>
#include <vector>
#include <iostream>
#include <algorithm>
#include <cassert>
using namespace std;
using B=unsigned long long;
constexpr B full=(1ULL<<60)-1;
struct Choice {int i,j; B a,b;};
struct Search {
  unsigned row[60]{},nearby[36]{};
  B col[24]{},allowed[12]{},conflict[60]{};
  int P[12]{},need[24]{};
  vector<Choice> choices;
  void link(int a,int b){
    if(b<24)nearby[a]|=1u<<b;
    if(a<24)nearby[b]|=1u<<a;
  }
  void enumerate(B pool, int n, B used, vector<B>& out){
    if(!n){out.push_back(used);return;}
    if(popcount(pool)<n)return;
    B take=0;
    int best=100;
    for(int h=0;h<24;h++)if(need[h]){
      B hit=pool&col[h];
      int slack=popcount(hit)-need[h];
      if(slack<0)return;
      if(slack<best){best=slack;take=hit;}
    }
    while(take){
      B bit=take&-take;take-=bit;pool-=bit;
      B next=pool&~conflict[countr_zero(bit)];
      unsigned r=row[countr_zero(bit)];
      for(unsigned s=r;s;s&=s-1){
        int h=countr_zero(s);
        if(!--need[h])next&=~col[h];
      }
      enumerate(next,n-1,used|bit,out);
      for(unsigned s=r;s;s&=s-1)++need[countr_zero(s)];
    }
  }
  vector<B> domain(int i,int j){
    vector<B> out;
    B pool=allowed[i];
    for(int h=0;h<24;h++){
      need[h]=2-int(nearby[24+i]>>h&1)-popcount(nearby[24+i]&nearby[h])-int(nearby[24+j]>>h&1);
      if(need[h]<0)return out;
      if(!need[h])pool&=~col[h];
    }
    enumerate(pool,10,0,out);
    return out;
  }
  bool compatible(Choice a,Choice b){
    for(int p=0;p<2;p++)for(int q=0;q<2;q++){
      B both=(p?a.b:a.a)&(q?b.b:b.a);
      if(!has_single_bit(both))return false;
      unsigned r=row[countr_zero(both)];
      int i=p?a.j:a.i,k=q?b.j:b.i;
      for(int h=0;h<24;h++){
        int seen=popcount(nearby[h]&r)+int(r>>h&1)+
                 int(nearby[24+i]>>h&1)+int(nearby[24+k]>>h&1);
        if(seen>2)return false;
      }
      for(int h=0;h<12;h++){
        bool covered=h==a.i||h==a.j||h==b.i||h==b.j;
        if(popcount(nearby[24+h]&r)+covered>2)return false;
      }
    }
    return true;
  }
  bool join(unsigned left,const vector<int>& ids){
    if(!left)return true;
    int counts[12]{};
    for(int k:ids){counts[choices[k].i]++;counts[choices[k].j]++;}
    int h=countr_zero(left);
    for(unsigned s=left;s;s&=s-1)if(counts[countr_zero(s)]<counts[h])h=countr_zero(s);
    for(int k:ids){
      auto a=choices[k];
      if(a.i!=h&&a.j!=h)continue;
      unsigned rem=left^(1u<<a.i)^(1u<<a.j);
      vector<int> next;
      for(int l:ids){
        auto b=choices[l];
        if(!(rem>>b.i&1)||!(rem>>b.j&1))continue;
        if(compatible(a,b))next.push_back(l);
      }
      if(join(rem,next))return true;
    }
    return false;
  }
  bool run(){
    for(int r=0;r<60;r++){
      for(int q=0;q<60;q++)if(popcount(row[r]&row[q])>=2)conflict[r]|=1ULL<<q;
      assert(popcount(row[r]&4095u)==2&&popcount(row[r])==4);
      for(unsigned s=row[r];s;s&=s-1)col[countr_zero(s)]|=1ULL<<r;
    }
    for(int i=0;i<24;i++){
      assert(popcount(col[i])==10);
      for(int j=i/12*12;j<i;j++)if(!(col[i]&col[j]))link(i,j);
    }
    for(int i=0;i<12;i++){
      int found=0;
      for(int j=0;j<12;j++){
        int d=2-popcount(col[i]&col[12+j])-(i==j)-int(nearby[i]>>j&1)-int(nearby[12+i]>>(12+j)&1);
        assert(d==0||d==1);
        if(d){P[i]=j;found++;}
      }
      assert(found==1);
    }
    for(int i=0;i<12;i++){
      link(i,12+i);link(i,24+i);link(24+i,12+P[i]);
    }
    for(int i=0;i<12;i++)for(int r=0;r<60;r++){
      bool ok=popcount(nearby[24+i]&row[r])<=1;
      for(unsigned s=nearby[24+i];s;s&=s-1){
        int h=countr_zero(s);
        if(popcount(nearby[h]&row[r])+int(row[r]>>h&1)>1)ok=false;
      }
      if(ok)allowed[i]|=1ULL<<r;
    }
    vector<int> ids;
    for(int i=0;i<12;i++){
      for(int j=i+1;j<12;j++){
        auto a=domain(i,j);
        if(a.empty())continue;
        auto b=domain(j,i);
        for(B x:a)for(B y:b)if(!(x&y)){
          ids.push_back(choices.size());choices.push_back({i,j,x,y});
        }
      }
      if(none_of(choices.begin(),choices.end(),[i](Choice c){return c.i==i||c.j==i;}))return false;
    }
    return join(4095,ids);
  }
};
int main(){
  int count=0,survivors=0;
  while(true){
    Search s;
    if(!(cin>>s.row[0]))break;
    for(int i=1;i<60;i++)if(!(cin>>s.row[i]))return 2;
    if(s.run()){cout<<"candidate "<<count<<endl;survivors++;}
    count++;
    if(count%1000==0)cerr<<count<<endl;
  }
  cout<<"total "<<count<<" candidates "<<survivors<<endl;
}
