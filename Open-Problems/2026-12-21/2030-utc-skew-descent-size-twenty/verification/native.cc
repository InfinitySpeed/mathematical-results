#include <bits/stdc++.h>
#include <gmpxx.h>
using namespace std;
using Z=mpz_class;
int n,R,W[32],O[32],A[32],B[32],Hmax;long long passed=0,bad=0,cap,skip=0,index0=0;bool ribbon;
Z H[40][40],Bin[40][40];
void norm(vector<Z>&a){
 while(!a.empty()&&!a.back())a.pop_back();
 Z g=0;for(auto &x:a){mpz_gcd(g.get_mpz_t(),g.get_mpz_t(),x.get_mpz_t());if(g==1)return;}
 if(g>1)for(auto &x:a)mpz_divexact(x.get_mpz_t(),x.get_mpz_t(),g.get_mpz_t());
}
vector<Z> rem(vector<Z>a,const vector<Z>&b){
 Z d=abs(b.back());int s=sgn(b.back());
 while(a.size()>=b.size()){
  int k=a.size()-b.size();Z v=a.back()*s;
  for(auto &x:a)x*=d;
  for(int j=0;j<int(b.size());j++)a[j+k]-=v*b[j];
  norm(a);
 }
 return a;
}
bool root(vector<Z>a){
 while(!a.empty()&&!a.front())a.erase(a.begin());
 norm(a);int d=a.size()-1;if(d<=1)return true;
 vector<Z>b(d);for(int i=1;i<=d;i++)b[i-1]=i*a[i];norm(b);
 int pm=sgn(a.back())*(d%2?-1:1), pp=sgn(a.back()), vm=0,vp=0;
 auto add=[&](const vector<Z>&z){
  int np=sgn(z.back()),nm=np*((z.size()-1)%2?-1:1);
  vp+=np!=pp;vm+=nm!=pm;pp=np;pm=nm;
 };
 add(b);
 while(1){
  auto c=rem(a,b);if(c.empty())break;for(auto &v:c)v=-v;
  add(c);a=move(b);b=move(c);
 }
 const int g=b.size()-1;
 return vm-vp==d-g&&(g==0||root(b));
}
Z js(int k){
 if(ribbon){
  Z d[32];d[0]=1;
  for(int i=0;i<R;i++){
   int s=0;for(int j=i;j>=0;j--){
    s+=W[j];if((i-j)%2)d[i+1]-=d[j]*H[k][s];else d[i+1]+=d[j]*H[k][s];
   }
  }
  return d[R];
 }
 Z T[16][16];
 for(int i=0;i<R;i++)for(int j=0;j<R;j++){int t=A[i]-B[j]-i+j;T[i][j]=(t<0?Z(0):H[k][t]);}
 Z old=1;
 for(int k=0;k<R-1;k++){
  const Z &p=T[k][k];assert(p>0);
  for(int i=k+1;i<R;i++)for(int j=k+1;j<R;j++){
   Z v=p*T[i][j]-T[i][k]*T[k][j];mpz_divexact(T[i][j].get_mpz_t(),v.get_mpz_t(),old.get_mpz_t());
  }
  old=p;
 }
 return T[R-1][R-1];
}

using I=__int128_t;
Z jsfast(int k){
 if(ribbon)return js(k);
 I T[16][16],old=1;
 for(int i=0;i<R;i++)for(int j=0;j<R;j++){
  int s=A[i]-B[j]-i+j;
  T[i][j]=(s<0?0:static_cast<I>(H[k][s].get_ui()));
 }
 for(int z=0;z<R-1;z++){
  I p=T[z][z];assert(p>0);
  for(int i=z+1;i<R;i++)for(int j=z+1;j<R;j++){
   I s,t,v;
   if(__builtin_mul_overflow(p,T[i][j],&s)||
      __builtin_mul_overflow(T[i][z],T[z][j],&t)||
      __builtin_sub_overflow(s,t,&v))return js(k);
   T[i][j]=v/old;
  }
  old=p;
 }
 I out=T[R-1][R-1];assert(out>=0);
 unsigned long long raw[2]={static_cast<unsigned long long>(out),static_cast<unsigned long long>(out>>64)};
 Z val;mpz_import(val.get_mpz_t(),2,-1,sizeof(raw[0]),0,0,raw);
 return val;
}

void process(){
 for(int i=0;i<R;i++)if(W[i]!=W[R-1-i]){if(W[i]>W[R-1-i])return;break;}
 bool eq=true;for(int i=0;i<R;i++)eq&=(W[i]==W[R-1-i]);
 if(eq)for(int i=0;i<R-1;i++)if(O[i]!=O[R-2-i]){if(O[i]>O[R-2-i])return;break;}
 B[R-1]=0;for(int i=R-2;i>=0;i--)B[i]=B[i+1]+W[i+1]-O[i];
 for(int i=0;i<R;i++)A[i]=W[i]+B[i];
 if(A[0]<R)return;
 if(++index0<=skip)return;
 int h=0, mx=*max_element(W,W+R);
 for(int j=0;j<A[0];j++){int s=0;for(int i=0;i<R;i++)s+=B[i]<=j&&j<A[i];h=max(h,s);}
 vector<Z>S(n+1),P(n);for(int k=h;k<=n-mx+1;k++){S[k]=jsfast(k);if(index0%1009==0)assert(S[k]==js(k));}
 for(int k=h;k<=n-mx+1;k++)for(int i=0;i<=k-h;i++)
  if(i%2)P[k-1]-=Bin[n+1][i]*S[k-i];else P[k-1]+=Bin[n+1][i]*S[k-i];
 assert(all_of(P.begin(),P.end(),[](auto&x){return x>=0;}));
 assert(any_of(P.begin(),P.end(),[](auto&x){return x>0;}));
 ++passed;
 if(!root(P)){
  ++bad;cout<<"FAIL ";for(int i=0;i<R;i++)cout<<A[i]<<" ";cout<<"/ ";for(int i=0;i<R;i++)cout<<B[i]<<" ";cout<<": ";for(auto &v:P)cout<<v<<" ";cout<<endl;
 }
 if(passed%10000==0)cout<<"at "<<n<<" "<<R<<" "<<passed<<" "<<bad<<" rank "<<index0<<endl;
}
void gen(int i,int remain){
 if(passed>=cap)return;
 if(i==R){if(remain==0)process();return;}
 int l=R-i-1;
 for(int x=1;x<=remain-l;x++){
  W[i]=x;
  if(i==0){gen(1,remain-x);continue;}
  for(int z=1;z<=(ribbon?1:min(x,W[i-1]));z++){O[i-1]=z;gen(i+1,remain-x);}
 }
}
int main(int argc,char**argv){
 n=atoi(argv[1]);R=atoi(argv[2]);cap=atoll(argv[3]);ribbon=argc>4&&atoi(argv[4])==1;if(argc>5)skip=atoll(argv[5]);
 for(int k=1;k<=n;k++){H[k][0]=1;for(int j=1;j<=n;j++)H[k][j]=H[k][j-1]*(k+j-1)/j;}
 for(int k=0;k<=n+1;k++){Bin[k][0]=1;for(int j=1;j<=k;j++)Bin[k][j]=Bin[k][j-1]*(k-j+1)/j;}
 gen(0,n);cout<<(passed>=cap?"cap ":"end ")<<n<<" "<<R<<" "<<passed<<" "<<bad<<" rank "<<index0<<endl;
}
