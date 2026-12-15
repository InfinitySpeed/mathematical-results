#include <algorithm>
#include <array>
#include <bit>
#include <cstdlib>
#include <iostream>
#include <map>
#include <string>
#include <unordered_set>
#include <vector>
using namespace std;
string canonical(const string &x){
  const int n=x.size(); string i=x,rr=x,ri=x;
  for(int j=0;j<n;j++){i[(int)x[j]]=n-1-j;rr[n-1-j]=n-1-x[j];ri[n-1-x[j]]=j;}
  return min(min(x,i),min(rr,ri));
}
int score(const string &p){
  unsigned below[25]={}, above[25]={};
  const int n=p.size();unsigned where[25];
  for(int i=0;i<n;i++)where[(int)p[i]]=1u<<i;
  for(int v=1;v<n;v++)below[v]=below[v-1]|where[v-1];
  for(int j=n-2;j>=0;j--)above[j]=above[j+1]|(1u<<(j+1));
  int s=0;
  for(int i=0;i<n-3;i++)for(int j=i+1;j<n-2;j++) if(p[i]<p[j]){
    unsigned low=above[j]&below[(int)p[i]], mid=below[(int)p[j]]&~(below[(int)p[i]]|where[(int)p[i]]);
    while(low){const int k=countr_zero(low);low&=low-1;s+=popcount(mid&above[k]);}
  }
  return s;
}
static int gain[26][26];
void gains(const string &p){
 int m=p.size();for(int i=0;i<=m+1;i++)for(int j=0;j<=m+1;j++)gain[i][j]=0;
 auto add=[](int p,int q,int l,int r){gain[p][l]++;gain[q+1][l]--;gain[p][r+1]--;gain[q+1][r+1]++;};
 for(int i=0;i<m;i++)for(int j=i+1;j<m;j++)for(int k=j+1;k<m;k++){
  int x=p[i],y=p[j],z=p[k];
  if(y<z&&z<x)add(0,i,y+1,z);
  if(y<x&&x<z)add(i+1,j,z+1,m);
  if(x<z&&z<y)add(j+1,k,0,x);
  if(z<x&&x<y)add(k+1,m,x+1,y);
 }
 for(int i=0;i<=m;i++){int sum=0;for(int j=0;j<=m;j++){sum+=gain[i][j];gain[i][j]=sum+(i?gain[i-1][j]:0);}}
}

int main(int argc,char **argv){
  if(argc!=4)return 2;
  int N=atoi(argv[1]),goal=atoi(argv[2]),mode=atoi(argv[3]);
  if(N<4||N>23||goal<1)return 2;
  vector<int> threshold(N+1);threshold[N]=goal;
  for(int j=N;j>4;j--)threshold[j-1]=(threshold[j]*(j-4)+j-1)/j;
  if(threshold[4]>1){cout<<"empty\n";return 0;}
  unordered_set<string> layer{string("\1\3\0\2",4)};
  size_t sum=0;
  for(int n=5;n<=N;n++){
    unordered_set<string> next;size_t hits=0,all=0;
    for(const string &p:layer){
      const int pc=score(p); gains(p);
      for(int value=0;value<n;value++){
        string base=p;for(char &x:base)if(x>=value)x++;
        string z=base;z.push_back(value);
        for(int pos=n-1;pos>=0;pos--){
          int s=pc+gain[pos][value];all++;
          if(s>=threshold[n]){
            hits++;next.insert(canonical(z));
          }
          if(pos)swap(z[pos-1],z[pos]);
        }
      }
    }
    sum+=all;layer.swap(next);
    cout<<n<<" "<<threshold[n]<<" "<<layer.size()<<" "<<hits<<" "<<all<<endl;
    if(layer.size()>size_t(mode)){cout<<"CAP_NO_VERDICT\n";return 3;}
  }
  int best=0;map<int,int> histogram;string one;
  for(auto &p:layer){int s=score(p);histogram[s]++;if(s>best||(s==best&&(one.empty()||p<one))){best=s;one=p;}}
  if(getenv("PACK_WITNESSES"))for(const auto &p:layer)if(score(p)==best){cout<<"OPT ";for(char x:p)cout<<int(x)+1<<",";cout<<"\n";}
  cout<<"DONE "<<N<<" "<<best<<" "<<histogram[best]<<" "<<sum<<" ";
  for(char x:one)cout<<int(x)+1<<",";
  cout<<endl;
}
