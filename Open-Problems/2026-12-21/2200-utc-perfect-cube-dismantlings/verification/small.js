const count=(n,reverse=false)=>{
function sep(a){if(a.length<2)return true;let lo=n,hi=-1;for(let i=0;i<a.length-1;i++){lo=Math.min(lo,a[i]);hi=Math.max(hi,a[i]);if(hi-lo===i&&(lo===Math.min(...a)||hi===Math.max(...a))&&sep(a.slice(0,i+1))&&sep(a.slice(i+1)))return true}return false}
let trie=[Array(n).fill(-1)],seen=0;
function gen(a,mask){if(a.length===n){if(!sep(a))return;seen++;let t=0;for(let x of a){if(trie[t][x]<0){trie[t][x]=trie.length;trie.push(Array(n).fill(-1))}t=trie[t][x]}return}for(let x=0;x<n;x++)if(!(mask>>x&1))gen([...a,x],mask|(1<<x));}gen([],0);
const b=new Int8Array(n**3),g=Array.from({length:n},()=>new Int8Array(n)), c=new Int32Array(n),s=new Int32Array(n);
function fill(){b.fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)b[(i*n+j)*n+g[i][j]]=1;let add,nn=n*n,count=n*n;do{add=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let z=0;z<n;z++){let k=(i*n+j)*n+z;if(!b[k]&&((i&&b[k-nn])||(i+1<n&&b[k+nn]))&&((j&&b[k-n])||(j+1<n&&b[k+n]))&&((z&&b[k-1])||(z+1<n&&b[k+1]))){b[k]=1;add++;count++}}}while(add);return count===n**3}
let candidates=0,win=0,layers=Array(n+1).fill(0), hist={};
function row(i,j,t){if(j===n){layers[i+1]++;if(i+1===n){candidates++;let pass=fill();win+=pass;let count=b.reduce((a,x)=>a+x,0);hist[count]=(hist[count]||0)+1;return;}return row(i+1,0,0);}for(let a=0;a<n;a++){const z=reverse?n-1-a:a;let u=trie[t][z],v=trie[c[j]][z],w=trie[s[z]][j];if(u<0||v<0||w<0)continue;const oldc=c[j], olds=s[z];c[j]=v;s[z]=w;g[i][j]=z;row(i,j+1,u);c[j]=oldc;s[z]=olds;}}
row(0,0,0);return {n,seen,candidates,win,layers,hist};
};
for(let n=1;n<=6;n++) console.log(count(n));
