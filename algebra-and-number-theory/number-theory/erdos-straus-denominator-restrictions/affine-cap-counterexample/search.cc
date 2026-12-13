#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
struct Engine{
 const unsigned L=20000000;
 vector<unsigned> sp,pr;
 Engine():sp(L+1){for(unsigned n=2;n<=L;n++){if(!sp[n]){sp[n]=n;if(n<=200000)pr.push_back(n);} if(n<=L/n&&sp[n]==n)for(unsigned j=n*n;j<=L;j+=n)if(!sp[j])sp[j]=n;}}
 template<class F> void factors(U n,F f){
  for(U q:pr){if(n<=L||q*q>n)break;if(n%q==0){int e=0;do{n/=q;e++;}while(n%q==0);f(q,e);}}
  while(n>1&&n<=L){unsigned q=sp[n];int e=0;do{n/=q;e++;}while(n%q==0);f(q,e);}
  if(n>1)f(n,1);
 }
 vector<U> divs(U n,int k){
  vector<U>D{1};factors(n,[&](U q,int e){size_t m=D.size();U a=1;for(int j=0;j<e*k;j++){a*=q;for(size_t i=0;i<m;i++)D.push_back(D[i]*a);}});return D;
 }
 int fixed(U p,U c){
  U x=(p+c)/4,ri=(c-(c+1)/4)%c,rii=(c-x%c)%c;
  auto list=divs(x,2);
  for(U a:list){U r=a%c;if(r==ri)return 1;if(r==rii)return 2;}
  return 0;
 }
 bool binary(U p){for(U k=4;(p-1)%k==0;k*=2)if(fixed(p,k-1))return true;return false;}
 pair<U,int> affine(U p,int a){
  for(int ep:{1,-1}){
   U n=a*p+ep;for(U s:divs(n,1)){
    if((s+ep)%(4*a)!=3*a)continue;
    U c=(s+ep)/a;if(c>=p)continue;
    if(int t=fixed(p,c))return {c,t};
   }
  }
  return {};
 }
};
int main(int argc,char**argv){
 U start=argc>1?stoull(argv[1]):1009,end=argc>2?stoull(argv[2]):1000000000;
 const U STEP=2000000;Engine E; long long count=0,binary_fail=0;const U R[]={1,121,169,289,361,529};
 for(U lo=start;lo<=end;lo+=STEP){
  U hi=min(end+1,lo+STEP);vector<char>comp(hi-lo);
  for(U q:E.pr){if(q*q>=hi)break;for(U j=max(q*q,((lo+q-1)/q)*q);j<hi;j+=q)comp[j-lo]=1;}
  for(U base=(lo/840)*840;base<hi;base+=840)for(U r:R){
   U p=base+r;if(p<lo||p>=hi||comp[p-lo])continue;
   count++;if(E.binary(p))continue;binary_fail++;
   int A=1;pair<U,int> w;for(;A<=7;A++)if((w=E.affine(p,A)).first)break;
   if(A==8){
    cout<<"first failure: "<<p<<" primes "<<count<<" binary failures "<<binary_fail<<"\n";
    for(;A<=256;A++)if((w=E.affine(p,A)).first){cout<<"next A="<<A<<" c="<<w.first<<" type="<<w.second<<"\n";break;}
    for(U c=3;c<p;c+=4)if(int t=E.fixed(p,c)){cout<<"first shift "<<c<<" type "<<t<<"\n";break;}
    return 0;
   }
  }
  if((lo-start)%(10*STEP)==0)cerr<<"until "<<hi-1<<" "<<count<<" "<<binary_fail<<"\n";
 }
 cout<<"no failure up to "<<end<<" tested "<<count<<" binary failures "<<binary_fail<<"\n";
}
