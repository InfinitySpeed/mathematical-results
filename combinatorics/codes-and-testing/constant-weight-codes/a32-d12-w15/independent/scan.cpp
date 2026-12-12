#include <bits/stdc++.h>
#include <immintrin.h>
#include <omp.h>
using namespace std;
using U=uint32_t;
struct Hit {U word; array<int,7> ids;int n;};
int main(){
 ifstream f("ref.hex"); string v; f>>v; vector<U> C; while(f>>v) C.push_back(stoul(v,nullptr,16));
 if(C.size()!=646) return 1;
 reverse(C.begin(),C.end()); set<U> ref(C.begin(),C.end());if(ref.size()!=C.size()) return 2;
 for(int i=0;i<646;i++){if(popcount(C[i])!=15)return 3;for(int j=0;j<i;j++)if(popcount(C[i]^C[j])<12)return 4;}
 vector<Hit> all; uint64_t checks=0;
 vector<U> prefix;for(U i=0;i<256;i++)prefix.push_back(i);
 #pragma omp parallel reduction(+:checks)
 {
 vector<Hit> local;
 #pragma omp for schedule(dynamic,2)
 for(int hi=0;hi<256;hi++){
 int w=15-popcount(U(hi)); U lo=(1u<<w)-1; const U end=1u<<24;
 for(;lo<end;){U x=(U(hi)<<24)|lo; checks++;
 int count=0, ids[7]={};
 #ifdef __AVX512VPOPCNTDQ__
 auto X=_mm512_set1_epi32(x), T=_mm512_set1_epi32(12);
 int i=0;for(;i+16<=646;i+=16){
 auto P=_mm512_loadu_si512(C.data()+i);
 auto mask=_mm512_cmp_epu32_mask(_mm512_popcnt_epi32(_mm512_xor_si512(P,X)),T,_MM_CMPINT_LT);
 if(count+popcount(unsigned(mask))>7){count=8;break;}
 while(mask){int k=countr_zero(unsigned(mask));mask&=mask-1;ids[count++]=i+k;}
 }
 for(;count<8&&i<646;i++)if(popcount(x^C[i])<12){if(count<7)ids[count]=i;count++;}
 #else
 for(int i=0;i<646;i++)if(popcount(x^C[i])<12){ if(count<7)ids[count]=i;count++;if(count>7)break;}
 #endif
 if(count<=7 && !ref.count(x)){Hit h{};h.word=x;h.n=count;for(int j=0;j<count;j++)h.ids[j]=645-ids[count-1-j];local.push_back(h);}
 U r=lo&-lo, s=lo+r;lo=(((s^lo)>>2)/r)|s;
 }
 }
 #pragma omp critical
 all.insert(all.end(),local.begin(),local.end());
 }
 cerr<<"scanned "<<checks<<" kept "<<all.size()<<"\n";
 sort(all.begin(),all.end(),[](auto a,auto b){return a.word<b.word;});
 if(checks!=565722720)return 6; ofstream out("blockers7.tsv"); for(auto h:all){out<<hex<<h.word<<dec;for(int j=0;j<h.n;j++)out<<" "<<h.ids[j];out<<"\n";}
}
