#include <iostream>
#include <fstream>
#include <vector>
#include <array>
#include <cmath>
#include <cstdint>
#include <algorithm>
using namespace std;
using i64=long long;
constexpr i64 S=1'000'000;
using aa=array<int,8>;
using W=array<array<int,2>,8>;
using G=array<vector<W>,3>;
constexpr int maxdepth=130;
i64 nodes=0; int deepest=0, stop=0; i64 cap=3'000'000;
bool attained(const aa&a,const aa&b,const W&w,i64 limit){
    i64 q=0;
    for(int i=0;i<8;i++){
        i64 d=max(abs(a[i]-w[i][1]),abs(b[i]-w[i][0]));
        q+=(i&1?3:1)*d*d;
        if(q>limit)return false;
    }
    return true;
}
bool ok(aa&a,aa&b, const G&g, const array<i64,3>&L, i64 eps, int dep){
    nodes++;deepest=max(dep,deepest);
    if(nodes>cap){stop=1;return false;}
    i64 minnorm=0;
    int j=0;
    for(int i=0;i<8;i++){
        i64 li=(a[i]<=0&&b[i]>=0)?0:min(abs(a[i]),abs(b[i]));
        minnorm+=(i&1?3:1)*li*li;
        i64 d=b[i]-a[i],rd=b[j]-a[j];
        if((i&1?3:1)*d*d>(j&1?3:1)*rd*rd)j=i;
    }
    if(minnorm>=eps)return true;
    for(const auto&w:g[0]){
        i64 lo=0;
        for(int i=0;i<8;i++){
            const i64 c=w[i][0],d=w[i][1];
            lo+=(i&1?3:1)*min({c*a[i],c*b[i],d*a[i],d*b[i]});
        }
        if(lo>=eps)return true;
    }
    for(int j=0;j<3;j++) if(L[j]>=0)
        for(const auto&w:g[j])if(attained(a,b,w,L[j]))return true;
    if(dep>=maxdepth || a[j]==b[j]){stop=2;return false;}
    int l=a[j],r=b[j],v=(l+r)/2;
    if(v==l || v==r){stop=3;return false;}
    b[j]=v;
    bool t=ok(a,b,g,L,eps,dep+1);
    b[j]=r;
    if(!t)return false;
    a[j]=v;
    t=ok(a,b,g,L,eps,dep+1);
    a[j]=l;
    return t;
}
int main(int argc,char**argv){
    if(argc<2)return 1;
    ifstream f(argv[1]);
    int nz,nh,target; f>>nz>>nh>>target;
    vector<array<int,3>> z(nz);
    for(auto&w:z)for(auto&c:w)f>>c;
    vector<G> hs(nh);
    for(auto&h:hs)for(auto&k:h){
        int l; f>>l; k.resize(l);
        for(auto&w:k)for(auto&q:w)f>>q[0]>>q[1];
    }
    if(argc>=3)cap=atoll(argv[2]);
    sort(z.rbegin(),z.rend());
    i64 grand=0,largest=0;
    int maxh=0,maxz=0,dmax=0,fail=0;
    for(int i=0;i<nz;i++){
        auto&t=z[i];
        array<i64,3>L;
        for(int p=0;p<3;p++)L[p]=(target-t[p])*S;
        // Eps is an integer upper bound in units of S^2 for 4/3 - T0.
        const i64 eps=(4*S*S+2)/3-L[0];
        if(eps<=0)continue;
        aa lo,hi;
        for(int j=0;j<8;j++){
            i64 q=(i64)ceil(sqrt((long double)eps/(j&1?3:1)));
            while(q*q*(j&1?3:1)<eps)q++;
            lo[j]=-q;hi[j]=q;
        }
        for(int h=0;h<nh;h++){
            nodes=0;deepest=0;stop=0;
            aa l=lo,r=hi;
            bool pass=ok(l,r,hs[h],L,eps,0);
            grand+=nodes;
            if(nodes>largest)largest=nodes,maxh=h,maxz=i;
            dmax=max(dmax,deepest);
            if(!pass){
                cout<<"FAIL "<<i<<" "<<h<<" queries="<<nodes<<" depth="<<deepest<<" code="<<stop
                    <<"  S="<<t[0]<<","<<t[1]<<","<<t[2]<<endl;
                if(++fail>=10)return 2;
            }
        }
        cout<<"progress "<<i<<"/"<<nz<<" nodes="<<grand<<" max="<<largest<<endl;
    }
    cout<<"END fail="<<fail<<" nodes="<<grand<<" max="<<largest<<" at z="<<maxz<<" h="<<maxh<<" depth="<<dmax<<endl;
    return fail?2:0;
}

