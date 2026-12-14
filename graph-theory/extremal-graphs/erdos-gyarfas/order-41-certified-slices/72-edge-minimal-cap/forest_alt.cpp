#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Search{
uint64_t A[41]={}; vector<int> W; vector<int> leaves; int cur=0;
long long tested=0,seeds=0,pre=0,sat=0,cap=100000000,mx=0;
void edge(int a,int b){A[a]^=1ull<<b;A[b]^=1ull<<a;}
bool path(int a,int b,int len,uint64_t V){
 if(len==1)return A[a]>>b&1;
 uint64_t C=A[a]&~V&~(1ull<<b);
 while(C){int j=__builtin_ctzll(C);C&=C-1;if(path(j,b,len-1,V|(1ull<<j)))return true;}
 return false;
}
 bool join(int a,int b,int len){
  vector<pair<int,uint64_t>> front;
  auto gen=[&](auto&& rec,int v,int r,uint64_t mask)->void{
   if(!r){front.emplace_back(v,mask);return;}
   uint64_t cand=A[v]&~mask&~(1ull<<b);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;rec(rec,u,r-1,mask|(1ull<<u));}
  };
  auto scan=[&](auto&& rec,int v,int r,uint64_t mask)->bool{
   if(!r){for(auto [w,x]:front)if(w==v&&(x&mask)==(1ull<<v))return true;return false;}
   uint64_t cand=A[v]&~mask&~(1ull<<a);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;if(rec(rec,u,r-1,mask|(1ull<<u)))return true;}
   return false;
  };
  gen(gen,a,len/2,1ull<<a);return scan(scan,b,(len+1)/2,1ull<<b);
 }
bool ok(int a,int b){return !A[b]||(!join(a,b,3)&&!join(a,b,7));}
bool extend16(int a,int b){return !A[b]||!path(a,b,15,1ull<<a);}
bool bad(){
 for(int a=0;a<41;a++){uint64_t C=A[a]&~((1ull<<(a+1))-1);while(C){
  int b=__builtin_ctzll(C);C&=C-1;if(path(a,b,31,1ull<<a))return true;
 }}return false;
}
void lay(int i,int next){
 if(++tested>cap||sat)return;
 if(i==(int)W.size()){pre++;sat+=!bad();return;}
 int a=W[i];
 for(int b=35;b<=min(40,next);b++)if(ok(a,b)&&extend16(a,b)){
  edge(a,b);lay(i+1,max(next,b+1));edge(a,b);if(tested>cap||sat)return;
 }
}
void seed(int i,int next){
 if(i==(int)leaves.size()){seeds++;lay(0,next);return;}
 int a=leaves[i];
 for(int b=35;b<=min(39,next);b++)for(int c=b+1;c<=min(40,next+(b==next));c++){
  if(!ok(a,b)||!extend16(a,b))continue;edge(a,b);
  if(ok(a,c)&&extend16(a,c)){edge(a,c);seed(i+1,max(next,c+1));edge(a,c);}
  edge(a,b);if(tested>cap||sat)return;
 }
}
vector<int> leg(int l,int begin=-1){
 vector<int> out;int x=begin;
 if(begin==-1){x=cur++;leaves.push_back(x);}
 for(int j=1;j<=l;j++){edge(x,cur);x=cur++;if(j<l)out.push_back(x);}
 leaves.push_back(x);return out;
}
void build(vector<int> a,vector<int> b={}){
 vector<vector<int>> ps; if(b.size()){int r=cur++;for(int x:b)ps.push_back(leg(x,r));}
 for(int x:a) ps.push_back(leg(x));
 for(auto p:ps)W.insert(W.end(),p.begin(),p.end());
 if(cur!=35)throw 1;reverse(W.begin(),W.end());reverse(leaves.begin(),leaves.end());seed(0,35);
}
};
int main(int argc,char**argv){
 bool branched=argc>1;long long t=0,s=0,p=0,sv=0,sk=0,mx=0,ct=0;
 auto run=[&](vector<int> a,vector<int> b={}){
  Search Q;Q.build(a,b);ct++;t+=Q.tested;s+=Q.seeds;p+=Q.pre;sv+=Q.sat;sk+=Q.tested>Q.cap;mx=max(mx,Q.tested);
  for(int x:a)cout<<x<<' ';cout<<": ";for(int x:b)cout<<x<<' ';cout<<": "<<Q.tested<<' '<<Q.seeds<<' '<<Q.pre<<' '<<Q.sat<<' '<<(Q.tested>Q.cap)<<endl;
 };
 if(!branched)for(int a=1;a<32;a++)for(int b=a;a+b<=32;b++){int c=32-a-b;if(c>=b)run({c,b,a});}
 else for(int a=1;a<32;a++)for(int b=a;a+b<32;b++)for(int c=1;c<32;c++)for(int d=c;a+b+c+d<32;d++){int f=32-a-b-c-d;if(f>=d)run({b,a},{f,d,c});}
 cerr<<"FINAL "<<ct<<' '<<t<<' '<<s<<' '<<p<<' '<<sv<<' '<<sk<<' '<<mx<<endl;
}
