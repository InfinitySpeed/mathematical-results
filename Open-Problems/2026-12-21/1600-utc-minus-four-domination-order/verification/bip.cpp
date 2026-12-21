#include<bits/stdc++.h>
using namespace std; using I=long long;
int main(int argc,char**argv){
 int lo=atoi(argv[1]),hi=atoi(argv[2]),ma=atoi(argv[3]);I p[20],q[20];p[0]=q[0]=1;for(int i=1;i<20;i++){p[i]=-4*p[i-1];q[i]=-3*q[i-1];}
 for(int a=1;a<=ma;a++)for(int n=lo;n<=hi;n++){
  int b=n-a;const int full=(1<<a)-1;int C[32]{};long long all=0,connected=0,root=0;
  auto visit=[&](){
   all++;
   unsigned H[8]={};
   for(unsigned M=1;M<=full;M++)if(C[M])for(unsigned k=M;k;k&=k-1)H[__builtin_ctz(k)]|=M;
   unsigned U=1;for(int i=0;i<a;i++)for(unsigned Q=U;Q;Q&=Q-1)U|=H[__builtin_ctz(Q)];
   if(U!=full)return;connected++;
   int F[32]{},D[32]{};
   for(int M=1;M<=full;M++)if(C[M]){F[M]=C[M];D[M]=M;}
   for(int k=1;k<=full;k*=2)for(int M=0;M<=full;M++)if(M&k){F[M]+=F[M^k];D[M]|=D[M^k];}
   int rv=0; I ans=0;
   for(int S=0;S<=full;S++){
    int f=F[full^S], Rm=full&~(D[full^S]|S);
    for(int R=Rm;;R=(R-1)&Rm){
     int g=F[full^R]-f;
     I term=p[__builtin_popcount(S)+f]*q[g];ans+=__builtin_popcount(R)&1?-term:term;
     if(!R)break;
    }
   }
   if(ans==0){root++;if(root==1){cout<<"ROOT "<<n<<" smaller side "<<a<<" multiplicities";for(int M=1;M<=full;M++)if(C[M])cout<<" "<<M<<":"<<C[M];cout<<"\n"<<flush;}}
  };
  auto gen=[&](auto&&gen,int M,int r)->void{
   if(M==full){C[M]=r;visit();return;}
   for(int v=0;v<=r;v++){C[M]=v;gen(gen,M+1,r-v);}
  };
  gen(gen,1,b);cout<<"order "<<n<<" part "<<a<<" multisets "<<all<<" connected "<<connected<<" roots "<<root<<"\n"<<flush;
 }
}
