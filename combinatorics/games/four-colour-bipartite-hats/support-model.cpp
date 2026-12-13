
#include <array>
#include <cassert>
#include <vector>
#include <iostream>
using namespace std;
int w(array<int,4> a,array<int,4>b){int v=0;for(int i=0;i<4;i++)for(int j=i+1;j<4;j++){int k=-1,l=-1;for(int h=0;h<4;h++)if(h!=i&&h!=j){if(k<0)k=h;else l=h;}v+=a[i]*a[j]*b[k]*b[l];}return v;}
int main(){
 vector<array<int,4>> A;for(int a=0;a<=4;a++)for(int b=0;b<=4-a;b++)for(int c=0;c<=4-a-b;c++)A.push_back({a,b,c,4-a-b-c});int max2=0,max3=0,max4=0;
 for(auto a:A)for(auto b:A){max2=max(max2,w(a,b));for(auto c:A){int s=w(a,b)+w(a,c)+w(b,c);max3=max(max3,s);for(auto d:A)max4=max(max4,s+w(a,d)+w(b,d)+w(c,d));}}
 assert(max2==16&&max3==32&&max4==64);cout<<"MAX "<<max2<<" "<<max3<<" "<<max4<<endl;
 vector<array<int,4>> P;for(int a=0;a<=1;a++)for(int b=0;b<=1+a;b++)for(int c=0;c<=1+max(a,b);c++)P.push_back({0,a,b,c});int min4=999,maxv=0,cases=0;array<int,4> wit{};
 for(int i=0;i<P.size();i++)for(int j=i;j<P.size();j++)for(int k=j;k<P.size();k++)for(int l=k;l<P.size();l++){
   array<int,4> I={i,j,k,l};int count=0;for(int s=1;s<16;s++)if(__builtin_popcount(s)>=2){
    int prod=1;for(int u:I){int m=0;for(int x=0;x<4;x++)if(s>>x&1)m|=1<<P[u][x];prod*=4-__builtin_popcount(m);}
    int q=__builtin_popcount(s);count+=(q%2?-(q-1):(q-1))*prod;
   }
   int direct=0;for(int y=0;y<256;y++){int survive=0;for(int x=0;x<4;x++){bool no=true;for(int u=0;u<4;u++)if((y>>(2*u)&3)==P[I[u]][x]){no=false;break;}survive+=no;}direct+=survive>=2;}assert(direct==count);cases++;
   if(count<min4){min4=count;wit=I;}maxv=max(maxv,count);
 }
 assert(min4==72&&cases==3060);cout<<"4-right min-rich "<<min4<<" max "<<maxv<<" partitions "<<P.size()<<" witness ";for(auto i:wit)cout<<i<<" ";cout<<endl;
}
