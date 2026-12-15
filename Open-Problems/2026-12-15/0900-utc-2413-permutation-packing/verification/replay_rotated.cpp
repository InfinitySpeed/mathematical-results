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
 int m=p.size();for(int i=0;i<=m;i++)for(int j=0;j<=m;j++)gain[i][j]=0;
 string b=p;
 for(int rot=0;rot<4;rot++){
  int f[26][26]={},events[26]={};
  for(int j=m-3;j>=0;j--){
   for(int k=j+1;k<m-1;k++)for(int l=k+1;l<m;l++)if(b[k]<b[l]&&b[l]<b[j]){++events[b[k]+1];--events[b[l]+1];}
   int accum=0;for(int x=0;x<=m;x++)f[j][x]=(accum+=events[x]);
  }
  for(int i=0;i<=m;i++)for(int x=0;x<=m;x++){
   if(rot==0)gain[i][x]+=f[i][x];
   if(rot==1)gain[i][x]+=f[x][m-i];
   if(rot==2)gain[i][x]+=f[m-i][m-x];
   if(rot==3)gain[i][x]+=f[m-x][i];
  }
  string a=b;for(int i=0;i<m;i++)b[(int)a[i]]=m-1-i;
 }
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
  cout<<"DONE "<<N<<" "<<best<<" "<<histogram[best]<<" "<<sum<<" ";
  for(char x:one)cout<<int(x)+1<<",";
  cout<<endl;
}
