#include <bits/stdc++.h>
#include <immintrin.h>
#include <omp.h>
using namespace std;
using U=uint32_t;
struct Hit {U word; vector<int> ids;};
int main(int argc,char**argv){
 const int k=stoi(argv[1]);
 if(k<1||k>8)return 5;
 ifstream f("ref.hex"); string v; f>>v; vector<U> C; while(f>>v) C.push_back(stoul(v,nullptr,16));
 if(C.size()!=646) return 1;
 set<U> ref(C.begin(),C.end());if(ref.size()!=C.size()) return 2;
 for(int i=0;i<646;i++){if(popcount(C[i])!=15)return 3;for(int j=0;j<i;j++)if(popcount(C[i]^C[j])<12)return 4;}
 vector<Hit> all; uint64_t checks=0;
 vector<U> low[16];
 for(U a=0;a<65536;a++)if(popcount(a)<=15)low[popcount(a)].push_back(a);
 #pragma omp parallel reduction(+:checks)
 {
 vector<Hit> local;
 #pragma omp for schedule(dynamic,32)
 for(int hi=0;hi<65535;hi++){
 int w=15-popcount(U(hi));
 for(U lo:low[w]){U x=(U(hi)<<16)|lo; checks++;
 int count=0, ids[8]={};
 #ifdef __AVX512VPOPCNTDQ__
 auto X=_mm512_set1_epi32(x), T=_mm512_set1_epi32(12);
 int i=0;for(;i+16<=646;i+=16){
 auto P=_mm512_loadu_si512(C.data()+i);
 auto mask=_mm512_cmp_epu32_mask(_mm512_popcnt_epi32(_mm512_xor_si512(P,X)),T,_MM_CMPINT_LT);
 if(count+popcount(unsigned(mask))>k){count=k+1;break;}
 while(mask){int c=countr_zero(unsigned(mask));mask&=mask-1;ids[count++]=i+c;}
 }
 for(;count<=k&&i<646;i++)if(popcount(x^C[i])<12){if(count<k)ids[count]=i;count++;}
 #else
 for(int i=0;i<646;i++)if(popcount(x^C[i])<12){if(count<k)ids[count]=i;if(++count>k)break;}
 #endif
 if(count<=k && !ref.count(x))local.push_back({x,{ids,ids+count}});
 }
 }
 #pragma omp critical
 all.insert(all.end(),local.begin(),local.end());
 }
 cerr<<"scanned "<<checks<<" kept "<<all.size()<<"\n";
 if(checks!=565722720)return 6;
 sort(all.begin(),all.end(),[](auto a,auto b){return a.word<b.word;});
 ofstream out("blockers"+to_string(k)+".tsv"); for(auto h:all){out<<hex<<h.word<<dec;for(int id:h.ids)out<<" "<<id;out<<"\n";}
}
