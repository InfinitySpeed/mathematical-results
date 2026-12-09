#include <cassert>
#include <cstdio>
long long c2(long long a){return a*(a-1)/2;}
bool excludes(int n,int m,const int* a){
 int d=m-a[n-1], excess=2*m-n*d, L=n-excess;
 if(d<1||L<2)return false;
 int H=n-L;
 int minimum=L*d;
 int maxdegrees=d;
 long long upper_internal=minimum/2;
 for(int k=2;k<=L&&k<=n-24;k++){
  int ceiling=a[n-k]+k*d-m;
  if(ceiling<0)return true;
  if(ceiling+1<k&&ceiling<maxdegrees)maxdegrees=ceiling;
  if(ceiling*c2(L)/c2(k)<upper_internal)upper_internal=ceiling*c2(L)/c2(k);
 }
 minimum=L*(d-maxdegrees);
 if(L*d-2*upper_internal>minimum)minimum=L*d-2*upper_internal;
 long long q=0;
 for(int i=0;i<L;i++)q+=c2((minimum+i)/L);
 return minimum>2*m-L*d || q>2*c2(H);
}
int main(){
 int a[52]={};int seed[]={68,73,79,84,89};
 for(int i=0;i<5;i++)a[24+i]=seed[i];
 for(int n=29;n<=51;n++){int m=n*a[n-1]/(n-2);while(excludes(n,m,a))m--;a[n]=m;if(n>=31)printf("%d %d\n",n,m);}
 assert(a[33]==120&&a[40]==170&&a[50]==257&&a[51]==266);
}
