#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <random>
#include <set>
#include <unordered_set>
#include <vector>
using namespace std;
using B=__uint128_t; using S=uint64_t;
B bit(int i){return B(1)<<i;}
int pop(B &b){assert(b);uint64_t l=(uint64_t)b;int i=l?__builtin_ctzll(l):64+__builtin_ctzll((uint64_t)(b>>64));b^=bit(i);return i;}
int sz(B b){return __builtin_popcountll((uint64_t)b)+__builtin_popcountll((uint64_t)(b>>64));}
bool lt(S a,S b){return a!=b&&(a&b)==a;}
bool inc(S a,S b){return (a&b)!=a&&(a&b)!=b;}
struct Check{
 vector<S> f;vector<B> lo,up,ic; B full;
 Check(vector<S> const& a):f(a),lo(a.size()),up(a.size()),ic(a.size()){
  assert(a.size()<128);full=(B(1)<<a.size())-1;assert(set<S>(a.begin(),a.end()).size()==a.size());
  for(int i=0;i<(int)f.size();i++)for(int j=0;j<(int)f.size();j++){
   if(lt(f[j],f[i]))lo[i]|=bit(j);if(lt(f[i],f[j]))up[i]|=bit(j);if(inc(f[i],f[j]))ic[i]|=bit(j);}
 }
 bool pair(B x){while(x){int i=pop(x);if(x&ic[i])return true;}return false;}
 bool shared(B c,B e){if(sz(e)<2)return false;while(c){int z=pop(c);if(pair(e&ic[z]))return true;}return false;}
 bool contains(){for(int i=0;i<(int)f.size();i++){B j=ic[i]&~((bit(i+1))-1);while(j){int p=pop(j);B c=lo[i]&lo[p];if(shared(c,lo[i]&~lo[p])||shared(c,lo[p]&~lo[i]))return true;}}return false;}
 bool add(S x){
  B bx=0, ax=0, ix=0;for(int i=0;i<(int)f.size();i++){
   if(lt(f[i],x))bx|=bit(i);else if(lt(x,f[i]))ax|=bit(i);else if(inc(x,f[i]))ix|=bit(i);else return false;
  }
  // x top
  for(B z=ix;z;){int j=pop(z);B c=bx&lo[j];if(shared(c,bx&~lo[j])||shared(c,lo[j]&~bx))return true;}
  // x common bottom
  for(B z=ax;z;){int i=pop(z);for(B y=z&ic[i];y;){int j=pop(y);if(pair(lo[i]&~lo[j]&ix)||pair(lo[j]&~lo[i]&ix))return true;}}
  // x exclusive bottom
  for(B z=ax;z;){int i=pop(z);for(B y=ix&ic[i];y;){int j=pop(y);B c=lo[i]&lo[j]&ix,e=lo[i]&~lo[j]&ix;while(c){int h=pop(c);if(e&ic[h])return true;}}}
  return false;
 }
};
struct Grid{
 int k,r,h,w,t,n,u; S U,W[3],full; vector<S> P[3]; vector<S> f,base;size_t lows=0,high_cand=0,high_added=0;size_t bound;
 Grid(int k,int r):k(k),r(r){
  assert(k>=3&&r>=0&&r<=2*k);
  h=k;w=k+(r>k);t=r-(r>k?k:0);u=h*w+t;n=u+3;assert(n<64);
  U=(S(1)<<u)-1;for(int i=0;i<3;i++)W[i]=S(1)<<(u+i);full=U|W[0]|W[1]|W[2];
  P[0].resize(k);P[1].resize(w);P[2].resize(k);
  auto put=[&](int i,int j,int id){P[0][i]|=S(1)<<id;P[1][j]|=S(1)<<id;P[2][(i+j)%k]|=S(1)<<id;};
  for(int i=0;i<k;i++)for(int j=0;j<w;j++)put(i,j,i*w+j);
  for(int i=0;i<t;i++){
   int j=(k%2?i:(i<k/2?i:(i<k-1?i+1:(w==k?k/2:k))));
   put(i,j,h*w+i);
  }
  for(int i=0;i<3;i++){S all=0;for(S A:P[i]){assert(!(all&A));all|=A;}assert(all==U);for(S A:P[i])for(S C:P[(i+1)%3])assert(A&C);}
  f={0,full};for(int i=0;i<3;i++){S a=W[i],b=W[(i+1)%3],tag=a|b;f.push_back(tag);f.push_back(U|a);for(S A:P[i]){f.push_back(A|a);f.push_back((U^A)|tag);}}
  base=f;assert(!Check(f).contains());
  vector<vector<S>> lowMin(3);
  for(int i=0;i<3;i++){
   int pr=(i+2)%3;for(S A:P[i]){
    S m=0;for(S B:P[pr]){S C=A&B;assert(C);m|=C&-C;}
    lowMin[i].push_back(m);while(m!=A){f.push_back(m|W[i]);lows++;S d=A&~m;m|=d&-d;}
   }
  }
  assert(!Check(f).contains());
  bound=base.size()+lows;
  for(int i=0;i<3;i++){
   int nx=(i+1)%3;S tag=W[i]|W[nx];for(S A:P[i]){
    S forced=0;for(S m:lowMin[nx])forced|=m&A;
    int e=__builtin_popcountll(A&~forced);bound+=(S(1)<<e)-1;
    S rest=A&~forced;
    for(S s=rest;;s=(s-1)&rest){
     S Q=forced|s;if(Q!=A){S X=(U^Q)|tag;high_cand++;Check c(f);if(!c.add(X)){f.push_back(X);high_added++;assert(!Check(f).contains());}}
     if(!s)break;
    }
   }
  }
  assert(f.size()<=bound);assert(bound<=size_t(r<=k?6*k+6*r+9:8*k+7*(r-k)+10));
 }
};
int main(){
 uint64_t exact=0,samples=0,configs=0,highCount=0,accepted=0,lowCount=0;mt19937_64 g(20261230);
 for(int k=3;k<=6;k++)for(int r=0;r<=2*k;r++){
  Grid a(k,r);Check c(a.f);assert(!c.contains());configs++;unordered_set<S> fs(a.f.begin(),a.f.end());uint64_t checked=0;
  if(a.n<=22){for(S X=0;X<=a.full;X++)if(!fs.count(X)){if(!c.add(X)){cerr<<"UNSATURATED "<<k<<" "<<r<<" "<<X<<endl;return 1;}checked++;}exact+=checked;}
  else{for(int j=0;j<10000;j++){S X=g()&a.full;if(!fs.count(X)){assert(c.add(X));checked++;}}samples+=checked;}
  // Explicitly check every variant in each exceptional class: all proper subsets of each block meeting all intersections.
  for(int i=0;i<3;i++)for(S A:a.P[i]){
   for(S q=A;;q=(q-1)&A){if(q!=A){bool lo=true,hi=true;for(S z:a.P[(i+2)%3])lo&=bool(q&z);for(S z:a.P[(i+1)%3])hi&=bool(q&z);
    S X=q|a.W[i],Y=(a.U^q)|a.W[i]|a.W[(i+1)%3];
    if(lo&&!fs.count(X))assert(c.add(X));if(hi&&!fs.count(Y))assert(c.add(Y));}
    if(!q)break;
   }
  }
  highCount+=a.high_cand;accepted+=a.high_added;lowCount+=a.lows;
  cout<<k<<" "<<r<<" n="<<a.n<<" size="<<a.f.size()<<" analytic="<<a.bound<<" lower="<<a.lows<<" high="<<a.high_added<<"/"<<a.high_cand<<" checked="<<checked<<endl;
 }
 cout<<"TOTAL configs="<<configs<<" exhaustive_new_sets="<<exact<<" sampled_new_sets="<<samples<<" low_repairs="<<lowCount<<" upper_candidates="<<highCount<<" upper_repairs="<<accepted<<endl;
}

