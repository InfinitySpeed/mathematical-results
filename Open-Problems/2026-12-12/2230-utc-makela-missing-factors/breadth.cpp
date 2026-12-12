#include <bits/stdc++.h>
using namespace std;
uint64_t used=~uint64_t(0);
bool square_suffix(const string& s,int cap){
 int n=s.size(), d[3]={};
 for(int h=1;h<=cap&&2*h<=n;++h){
  ++d[s[n-2*h]-'0']; ++d[s[n-2*h+1]-'0']; d[s[n-h]-'0']-=2;
  if(h>=2 && (h>=64 ? used==~uint64_t(0) : (used>>h&1)) && !(d[0]||d[1]||d[2]))return true;
 }
 return false;
}
bool literal(const string& s){
 for(int i=0;i<int(s.size());++i)for(int h=2;i+2*h<=int(s.size());++h){
  auto u=s.substr(i,h),v=s.substr(i+h,h);
  sort(u.begin(),u.end());sort(v.begin(),v.end());
  if(u==v)return false;
 }
 return true;
}
int main(int argc,char**argv){
 int cap=stoi(argv[1]); vector<string> f;
 for(int i=2;i<argc;++i){
  string arg=argv[i];
  if(arg.rfind("mask=",0)==0) used=stoull(arg.substr(5)); else f.push_back(arg);
 }
 vector<string> current{""};uint64_t total=0;vector<string> prior;
 for(int n=0;n<200;++n){
  if(current.empty()){
   cout<<"COMPLETE "<<n-1<<" "<<prior.size()<<" "<<total<<"\n";
   for(auto&s:prior){if(used==~uint64_t(0)&&cap>=(int)s.size()/2&&!literal(s)) return 4;cout<<s<<"\n";}
   return 0;
  }
  total+=current.size(); vector<string> next;
  for(const auto& w:current)for(char c='0';c<='2';++c){
   string s=w+c;
   if(any_of(f.begin(),f.end(),[&](const string& a){return s.find(a)!=string::npos;}))continue;
   if(!square_suffix(s,cap))next.push_back(s);
  }
  if(next.size()>2000000){cout<<"CUT "<<n+1<<"\n";return 3;}
  prior=move(current); current=move(next);
 }
 return 5;
}
