#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U rv(U x,int n){x=((x&0x5555555555555555ull)<<1)|((x>>1)&0x5555555555555555ull);x=((x&0x3333333333333333ull)<<2)|((x>>2)&0x3333333333333333ull);x=((x&0x0f0f0f0f0f0f0f0full)<<4)|((x>>4)&0x0f0f0f0f0f0f0f0full);return __builtin_bswap64(x)>>(64-n);}
struct Range{U a,b;bool operator<(const Range& q)const{return a!=q.a?a<q.a:b<q.b;}};
int main(int argc,char**argv){
 ios::sync_with_stdio(false);cin.tie(nullptr);
 int n=atoi(argv[1]);assert(3<=n&&n<=50);int m=n-1;U V=1ull<<m,mask=V-1,NN=V*2;
 string hub=argv[2];int h=hub.size();assert(h>=2&&h<=16);
 vector<U> A;U w;while(cin>>w){assert(w<NN&&w<rv(w,n));A.push_back(w);}
 assert(is_sorted(A.begin(),A.end())&&adjacent_find(A.begin(),A.end())==A.end());
 auto canon=[&](U x,int q){return min(x,rv(x,q));};
 auto pal=[&](U w){return w==rv(w,n);};
 auto has=[&](U w){return !pal(w)&&!binary_search(A.begin(),A.end(),canon(w,n));};
 auto palword=[&](U a,int k){return (a<<(k/2))|rv(a>>(k%2),k/2);};
 auto key=[&](U w,int side){U r=rv(w,n);return 2*min(w,r)+(side^(w>r));};
 auto port=[&](U v,U w,int side)->pair<U,int>{
   U r=rv(v,m), c=min(r,v);
   if(v!=r)return {c,((v!=c)^(side==1))?-1:1};
   U lo=ULLONG_MAX;
   for(U q:{v<<1,(v<<1)|1})if(!pal(q))lo=min(lo,key(q,0));
   return {c,key(w,side)==lo?1:-1};
 };
 vector<U> def;
 for(U a=0;a<(1ull<<((n+1)/2));a++){
   U w=palword(a,n);def.push_back(canon(w>>1,m));def.push_back(canon(w&mask,m));
 }
 for(U a=0;a<(1ull<<((m+1)/2));a++)def.push_back(palword(a,m));
 sort(def.begin(),def.end());def.erase(unique(def.begin(),def.end()),def.end());
 uint64_t balance_slabs=argc>4?strtoull(argv[4],nullptr,10):1;
 assert(balance_slabs&&balance_slabs<=V&&V%balance_slabs==0);
 int deficits=0;
 for(U lo=0;lo<V;lo+=V/balance_slabs){
   U hi=lo+V/balance_slabs;
   vector<U> changes;
   if(balance_slabs==1)changes.reserve(2*A.size()+3*(1ull<<((n+1)/2)));
   auto add=[&](U v,int s){assert(s==1||s==-1);if(lo<=v&&v<hi)changes.push_back(2*v+(s==1));};
   for(U w:A){auto [a,s]=port(w>>1,w,0);auto [b,t]=port(w&mask,w,1);add(a,s);add(b,t);}

 for(U v:def){
    if(v<lo||v>=hi)continue;
    int b=0;
    if(v==rv(v,m)){int c=0;for(U u:{v<<1,(v<<1)|1})c+=!pal(u);b=(c==1);}
    else for(U x:{0ull,1ull})b+=int(!pal((v<<1)|x))-int(!pal((x<<m)|v));
    deficits+=abs(b);
    for(int k=0;k<abs(b);k++)add(v,b<0?1:-1);
 }
 sort(changes.begin(),changes.end());
 for(size_t i=0,j;i<changes.size();i=j){int b=0;
   for(j=i;j<changes.size()&&changes[j]/2==changes[i]/2;j++)b+=changes[j]%2?1:-1;
   assert(b==0);
 }

 }
 def.clear();def.shrink_to_fit();
 cerr<<"Omissions balance checked with "<<deficits<<" defect ports.\n";
 vector<vector<U>> prefix(h,vector<U>(n+1));
 for(int a=0;a<h;a++){
   for(int d=1;d<=n;d++)prefix[a][d]=(prefix[a][d-1]<<1)|(hub[(a+d-1)%h]=='1');
   assert(has(prefix[a][n]));
 }
 auto merge=[](vector<Range>&L){
   sort(L.begin(),L.end());size_t i=0;
   for(auto q:L){if(i&&q.a<=L[i-1].b)L[i-1].b=max(L[i-1].b,q.b);else L[i++]=q;}
   L.resize(i);
 };
 vector<Range>I;
 uint64_t slabs=argc>3?strtoull(argv[3],nullptr,10):1;
 assert(slabs&&slabs<=V&&V%slabs==0);
 for(U offset=0;offset<V;offset+=V/slabs){
 const U limit=offset+V/slabs;
 vector<Range>active{{offset,limit}};
 for(int phase=0;phase<h;phase++){
   vector<Range>L;
   // Count the phase intervals first, then allocate exactly once. A suffix
   // of a matching phase prefix is another (shifted) phase prefix, so no
   // longer candidate can exist after all phases mismatch a depth.
   size_t count=0;bool collect=false;
   auto profile=[&](U w){
     for(int d=1;d<=m;d++){
       U s=w&((1ull<<d)-1);
       if(prefix[phase][d]==s){
          U z=rv(w>>d,n-d)<<(d-1),t=z+(1ull<<(d-1));
          U a=max(z,offset),b=min(t,limit);
          if(a>=b)continue;
          if(!collect){++count;continue;}
          L.push_back({a,b});
       }else{
          bool any=false;for(int a=0;a<h;++a)if(prefix[a][d]==s){any=true;break;}
          if(!any)break;
       }
     }
   };
   auto each=[&](){
     for(U w:A){profile(w);profile(rv(w,n));}
     for(U a=0;a<(1ull<<((n+1)/2));a++)profile(palword(a,n));
   };
   each();L.reserve(count);collect=true;each();assert(L.size()==count);
   auto before=L.size();merge(L);cerr<<"phase intervals "<<before<<" -> "<<L.size()<<"\n";
   vector<Range>J;size_t i=0,j=0;
   while(i<active.size()&&j<L.size()){
     U a=max(active[i].a,L[j].a),b=min(active[i].b,L[j].b);if(a<b)J.push_back({a,b});
     if(active[i].b<L[j].b)++i;else ++j;
   }
   active.swap(J);
 }
 I.insert(I.end(),active.begin(),active.end());
 }
 U exceptional=0;for(auto q:I)exceptional+=q.b-q.a;
 cerr<<"Both/All hub phases fail for "<<exceptional<<" raw contexts.\n";
 assert(exceptional<=50000000);
 auto blocked=[&](U x){auto it=upper_bound(I.begin(),I.end(),Range{x,V});return it!=I.begin()&&x<prev(it)->b;};
 vector<U> B; B.reserve(exceptional);
 for(auto q:I)for(U x=q.a;x<q.b;x++){U y=rv(x,m);if(x<=y&&blocked(y))B.push_back(x);}
 cerr<<"Exceptional quotient vertices "<<B.size()<<"\n";
 vector<int> par(B.size());vector<uint8_t> boundary(B.size());iota(par.begin(),par.end(),0);
 auto find=[&](int a){while(a!=par[a])a=par[a]=par[par[a]];return a;};
 auto locate=[&](U c){auto t=lower_bound(B.begin(),B.end(),c);return t!=B.end()&&*t==c?int(t-B.begin()):-1;};
 for(size_t i=0;i<B.size();i++){
    U v=B[i],r=rv(v,m);
    for(U x:{v,r})for(U b:{0ull,1ull})for(U w:{(x<<1)|b,(b<<m)|x})if(has(w)){
      U p=canon(w>>1,m),q=canon(w&mask,m);assert(v==p||v==q);int j=locate(v==p?q:p);
      if(j<0)boundary[find(i)]=1;
      else{int a=find(i),b=find(j);if(a!=b){par[b]=a;boundary[a]|=boundary[b];}}
    }
 }
 vector<U>E;
 for(size_t i=0;i<B.size();i++)if(!boundary[find(i)]){
    U v=B[i],r=rv(v,m);
    for(U x:{v,r})for(U b:{0ull,1ull})for(U w:{(x<<1)|b,(b<<m)|x})if(has(w))E.push_back(canon(w,n));
 }
 sort(E.begin(),E.end());E.erase(unique(E.begin(),E.end()),E.end());
 U lower=(NN-(1ull<<((n+1)/2)))/2-A.size()-E.size();
 cout<<"All "<<lower<<" retained hub-component reversal classes balanced and connected; "<<E.size()<<" detached retained classes; M"<<n<<" >= "<<lower<<"\n";
}
