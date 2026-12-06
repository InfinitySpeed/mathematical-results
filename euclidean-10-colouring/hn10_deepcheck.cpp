#include <iostream>
#include <fstream>
#include <vector>
#include <array>
#include <cstdint>
#include <algorithm>
#include <chrono>
#include <climits>
using namespace std;
using i64=long long;
constexpr i64 S=1'000'000;
using aa=array<int,8>;
using W=array<array<int,2>,8>;
using G=array<vector<W>,2>;
const int maxdepth=120;
i64 nodes=0; int deepest=0, stop=0; long long cap=20'000'000;
bool readOld(int mode){return mode>0;}
bool attained(const aa&a,const aa&b,const W&w,i64 limit){
    i64 q=0;
    for(int i=0;i<8;i++){
        i64 d=max(abs(a[i]-w[i][1]),abs(b[i]-w[i][0]));
        q+=d*d;
        if(q>limit)return false;
    }
    return true;
}
bool ok(aa&a,aa&b, const G&g, const array<i64,3>&L, int dep){
    nodes++;deepest=max(dep,deepest);
    if(nodes>cap){stop=1;return false;}
    i64 q=0,m=0,sa=0;
    int j=0;
    for(int i=0;i<8;i++){
        i64 ui=max(abs(a[i]),abs(b[i]));
        i64 li=(a[i]<=0&&b[i]>=0)?0:min(abs(a[i]),abs(b[i]));
        sa+=li;m=max(m,li);q+=ui*ui;
        if(b[i]-a[i]>b[j]-a[j])j=i;
    }
    if(sa>S || q-2*m*S<=L[0])return true;
    for(int j=0;j<2;j++) if(L[j+1]>=0)
        for(const auto&w:g[j])if(attained(a,b,w,L[j+1]))return true;
    if(dep>=maxdepth || a[j]==b[j]){stop=2;return false;}
    int l=a[j],r=b[j],v=(l+r)/2;
    if(v==l || v==r){stop=3;return false;}
    b[j]=v;
    bool t=ok(a,b,g,L,dep+1);
    b[j]=r;
    if(!t)return false;
    a[j]=v;
    t=ok(a,b,g,L,dep+1);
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
    // Verify harder sectors first.
    sort(z.rbegin(),z.rend());
    i64 grand=0,largest=0;
    int maxh=0,maxz=0,dmax=0,fail=0;
    for(int i=0;i<nz;i++){
        auto&t=z[i];
        array<i64,3>L;
        for(int p=0;p<3;p++)L[p]=(2*(target-t[p])*S)/3;
        L[0]-=S*S;
        // |u|∞ <= (3/2 - nearest threshold)/(3/2) for possible failures.
        int M=min<i64>(S,(-L[0]+S-1)/S);
        for(int h=0;h<nh;h++){
            nodes=0;deepest=0;stop=0;
            aa l,r;
            l.fill(-M);r.fill(M);
            bool pass=ok(l,r,hs[h],L,0);
            grand+=nodes;
            if(nodes>largest)largest=nodes,maxh=h,maxz=i;
            dmax=max(dmax,deepest);
            if(!pass){
                cout<<"FAIL "<<i<<" "<<h<<" queries="<<nodes<<" depth="<<deepest<<" code="<<stop
                    <<"  S="<<t[0]<<","<<t[1]<<","<<t[2]<<endl;
                if(++fail>=10)return 2;
            }
        }
        if(i%5==0)cout<<"progress "<<i<<"/"<<nz<<" nodes="<<grand<<" max="<<largest<<endl;
    }
    cout<<"END fail="<<fail<<" nodes="<<grand<<" max="<<largest<<" at z="<<maxz<<" h="<<maxh<<" depth="<<dmax<<endl;
    return fail?2:0;
}

