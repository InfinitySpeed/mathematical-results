function ok(x,msg){if(!x)throw Error(msg)}
function mul([a,b],[c,d]){return[a*c+2n*b*d,a*d+b*c]}
function power(a,k){let z=[1n,0n];while(k){if(k%2)z=mul(z,a);a=mul(a,a);k=Math.floor(k/2)}return z}
function Z(t,e){let u=power([2n,1n],t),v=power([2n,-1n],t),s=e%2?-1n:1n,z=mul(power([0n,2n],e),[u[0]+s*v[0],u[1]+s*v[1]]),d=4n**BigInt(t);ok(z[1]===0n&&z[0]%d===0n,'rational');return z[0]/d}
let graphs=0,connected=0,profile=0;for(let n=2;n<=6;n++){let ps=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ps.push([i,j]);let rem=Array(n).fill(3),E=[];function dfs(k){if(k===ps.length){if(rem.includes(3))return;let p=Array.from({length:n},(_,i)=>i),find=x=>p[x]===x?x:(p[x]=find(p[x]));for(let[a,b]of E)p[find(a)]=find(b);let counts=new Map;for(let i=0;i<n;i++){let x=find(i);if(!counts.has(x))counts.set(x,[0,0]);counts.get(x)[0]++}for(let[a,b]of E)counts.get(find(a))[1]++;let target=1n;for(let [t,e] of counts.values()){
let z=Z(t,e);target*=z;let lhs=z*z;if(e>=t){let rhs=272n**BigInt(e-t)*6n**BigInt(3*t-2*e);ok(lhs<=rhs,'first profile')}else if(t>=3)ok(lhs<=25n*6n**BigInt(t-3),'tree profile');else ok(z===2n,'edge');profile++}
let deg=Array(n).fill(0),N=0n;function orientations(i){if(i===E.length){N+=1n<<BigInt(deg.filter(x=>x>=2).length);return}let[a,b]=E[i];deg[a]++;orientations(i+1);deg[a]--;deg[b]++;orientations(i+1);deg[b]--}orientations(0);ok(N===target,'orientation formula');graphs++;if(counts.size===1)connected++;return}
let[a,b]=ps[k],lim=Math.min(rem[a],rem[b]);for(let t=0;t<=lim;t++){rem[a]-=t;rem[b]-=t;for(let i=0;i<t;i++)E.push([a,b]);dfs(k+1);E.length-=t;rem[a]+=t;rem[b]+=t}}dfs(0)}
for(let k=1;k<=500;k++){let z=Z(2*k,3*k);ok(z*z<=272n**BigInt(k),'cubic max')}
ok(Z(4,6)===272n,'K4');
// Log-slope concavity: slopes log sqrt6 / 272^(1/6) times 3, log(5/6), log(4/5).
ok(216n*36n>=272n*25n,'slope one >= two');ok(5n*5n>=4n*6n,'slope two >= three');
console.log({graphs,connected,profile,cubicOrders:500,K4:Z(4,6).toString()});
