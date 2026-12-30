const text = console.log;

const cls=(x,n)=>{x=(x%n+n)%n;return Math.min(x,n-x)};
function fact(n){let f=[];for(let p=3;p*p<=n;p+=2)if(n%p===0){let a=0,pa=1;while(n%p===0){n/=p;a++;pa*=p}f.push([p,a,pa])}if(n>1)f.push([n,1,n]);return f}
function pow(a,e,m){let x=BigInt(a),r=1n,q=BigInt(m);for(let k=BigInt(e);k;k>>=1n){if(k&1n)r=r*x%q;x=x*x%q}return r}
const pc=new Map();function info(p){if(pc.has(p))return pc.get(p);let x=2,c=1;while(x!==1&&x!==p-1){x=x*2%p;c++}let v={p,c,type:c%2===0?3:(x===1?1:2),omega:(p-1)/(2*c),wief:pow(2,p-1,BigInt(p)*BigInt(p))===1n};pc.set(p,v);return v}
function pred(n){let ax=[[],[]],N=1;for(const [p,a,pa] of fact(n)){let v=info(p);if(v.type<3){N*=pa;ax[v.type-1].push({...v,a,pa})}}return {N,ax,pos:ax.some(x=>x.length>=2||x.some(v=>v.omega>1||v.a>1&&v.wief))}}
function orb(n){let id=new Int32Array((n+1)/2).fill(-1),cy=[];for(let a=1;a<id.length;a++)if(id[a]<0){let c=[],v=a;do{id[v]=cy.length;c.push(v);v=cls(2*v,n)}while(v!==a);cy.push(c)}return{id,cy,odd:cy.map(c=>c.length%2===1),fixed:cy.findIndex(c=>c.length===1)}}
function good(n,x,y,z,o){let a=o.id[cls(x,n)],b=o.id[cls(y,n)],c=o.id[cls(z,n)];return a>=0&&b>=0&&c>=0&&a!==b&&b!==c&&a!==c&&o.odd[a]&&o.odd[b]&&o.odd[c]&&a!==o.fixed&&b!==o.fixed&&c!==o.fixed}
function crt(a,b,p,q){let x=a;while(x%q!==(b%q+q)%q)x+=p;return x}
function witness(n,P){for(const ax of P.ax){if(ax.length>=2){let p=ax[0].p,q=ax[1].p;if(q===3)[p,q]=[q,p];let s=n/(p*q);if(p===3){let x=crt(1,1,p,q),y=crt(1,-1,p,q);return[s*x,s*y,s*cls(x-y,p*q)]}return[s*p,s*q,s*(p+q)]}for(const v of ax){if(v.omega>1){let o=orb(v.p);for(let a=2;a<v.p;a++)if(good(v.p,1,a,1+a,o))return[n/v.p,a*n/v.p,(1+a)*n/v.p];throw Error("prime")}
if(v.a>1&&v.wief){let d=n/(v.p*v.p);return[d,d*(1+v.p),d*v.p]}}}throw Error("recipe")}
let cases=0,pos=0,neg=0,controls=0,charges=0,constructed=0,o5=0,o5pos=0,examples=[];
for(let n=5;n<=5000;n+=2){
 let P=pred(n),o=orb(n),O=o.odd.filter(Boolean).length,xi=n%3===0?1:0;cases++;
 if(O===5&&xi===0){o5++;if(P.pos)o5pos++;if(examples.length<10)examples.push([n,P.pos])}
 if(P.pos){pos++;let w=witness(n,P);if(!good(n,...w,o))throw Error("witness "+n); if (![cls(w[0]+w[1],n),cls(w[0]-w[1],n)].includes(cls(w[2],n))) throw Error('not additive '+n);let D=new Set(w.map(v=>cls(v,n))),used=new Set(D),h=1;
 for(let c of o.cy){if(c.length===1){if(!D.has(c[0])){used.add(c[0]);h++}continue}let j=c.findIndex(x=>D.has(x)),seq=j<0?c:c.slice(j+1).concat(c.slice(0,j+1)),last=0;for(let v of seq){if(D.has(v)){last=0;continue}if(!last){last=v;continue}if(used.has(last)||used.has(v)||cls(2*last,n)!==v)throw Error("bad matching");used.add(last);used.add(v);h++;last=0}}
 if(h!==(n-1-2*O)/4+xi+1)throw Error("packing "+n);constructed++;
 }else neg++;
 if(n<=401){let ex=false;for(let x=1;x<n;x++)for(let y=x+1;y<n;y++){if(good(n,x,y,y-x,o))ex=true;controls++}if(ex!==P.pos)throw Error("literal "+n)}
 if(!P.pos&&n<=601){let a=P.ax[0].reduce((p,v)=>p*v.pa,1),b=P.ax[1].reduce((p,v)=>p*v.pa,1),C=new Array((n+1)/2);let ea=a===1?0:crt(1,0,a,n/a),eb=b===1?0:crt(1,0,b,n/b); const oddIds=new Map(); for(let j=0;j<o.cy.length;j++) if(o.odd[j]) oddIds.set(j,oddIds.size); if(oddIds.size>30) throw Error('too many odd labels');
 for(let x=1;x<C.length;x++){if(o.odd[o.id[x]]){if(x%(n/a)!==0&&x%(n/b)!==0)throw Error("axis");C[x]=[1<<oddIds.get(o.id[x]),1<<oddIds.get(o.id[x]),1]}else{if(o.odd[o.id[x]])throw Error("mixed");let pa=cls(x*ea,n),pb=cls(x*eb,n);if((pa&&!o.odd[o.id[pa]])||(pb&&!o.odd[o.id[pb]]))throw Error('projection parity');C[x]=[0,(pa?1<<oddIds.get(o.id[pa]):0)^(pb?1<<oddIds.get(o.id[pb]):0),0]}}
 const wt=x=>{let c=0;while(x){x&=x-1;c++}return c};
 for(let x=1;x<n;x++)for(let y=x+1;y<n;y++){let a0=cls(x,n),b0=cls(y,n),c0=cls(y-x,n);if(a0===b0||a0===c0||b0===c0)continue;let A=C[a0],B=C[b0],C0=C[c0],k=A[2]+B[2]+C0[2],v=wt(A[0]^B[0]^C0[0]),z=wt(A[1]^B[1]^C0[1]);if(v>(k===2?2:k===0?0:1)||z>(k===2?0:k===0?2:1))throw Error("parity "+n);charges++}
 }
}
text({cases,pos,neg,controls,charges,constructed,o5,o5pos,examples});
let exact=0,states=0;
for(let n=5;n<=35;n+=2){let m=(n-1)/2,sets=new Set();for(let x=1;x<n;x++)for(let y=x+1;y<n;y++){let mask=0;for(let v of [x,y,y-x])mask|=1<<(cls(v,n)-1);sets.add(mask)}let by=Array.from({length:m},()=>[]);for(let mask of sets)for(let j=0;j<m;j++)if(mask&(1<<j))by[j].push(mask);let memo=new Map();function go(av){if(!av)return 0;if(memo.has(av))return memo.get(av);let b=av&-av,j=31-Math.clz32(b),best=go(av^b);for(let s of by[j])if((s&av)===s)best=Math.max(best,1+go(av^s));memo.set(av,best);return best}let best=go((1<<m)-1),o=orb(n),e=(n-1-2*o.odd.filter(Boolean).length)/4+(n%3===0?1:0);if((best>e)!==pred(n).pos)throw Error("exact "+n);exact++;states+=memo.size}
if(!info(3511).wief||info(3511).type===3)throw Error("Wieferich");let large=[];for(let i=1;i<=4;i++){let L=7**i*11**(5-i),o=orb(L);let O=o.odd.filter(Boolean).length;if(O!==5||pred(L).pos)throw Error('large five-odd example');large.push({L,O,M:(L-1-2*O)/4})}text({exact,states,wieferich:3511,large});

// Literal multi-gain construction for same-sign p*q^s.
const gcd=(x,y)=>y?gcd(y,x%y):x;
let family=0,familyClasses=0,examplesFamily=[];
for(let p=3;p<=61;p+=2)if(fact(p).length===1&&fact(p)[0][0]===p)for(let q=p+2;q<=61;q+=2)if(fact(q).length===1&&fact(q)[0][0]===q){
 const P=info(p),Q=info(q);if(P.type===3||P.type!==Q.type||P.omega!==1||Q.omega!==1||gcd(P.c,Q.c)!==1||Q.wief)continue;
 for(let s=1,L=p*q;s<=4&&L<=650000;s++,L*=q){const o=orb(L),O=o.odd.filter(Boolean).length,xi=L%3===0?1:0; if(O!==3*s+1)throw Error('orbit count '+L);
 const D=new Set(),ids=new Set();for(let j=1;j<=s;j++){let qj=q**j,d=p*qj,k=L/d,x=crt(1,1,p,qj),z=crt(1,-1,p,qj),w=[k*x,k*z,k*cls(x-z,d)]; if(!good(L,...w,o))throw Error('family witness '+L);if(cls(w[0]-w[1],L)!==cls(w[2],L))throw Error('family relation');for(let v of w){let c=cls(v,L),id=o.id[c];if(ids.has(id)||D.has(c))throw Error('overlap');ids.add(id);D.add(c)}}
 let count=s,used=new Set(D);for(let c of o.cy){if(c.length===1){if(!D.has(c[0])){used.add(c[0]);count++}continue}let j=c.findIndex(x=>D.has(x)),seq=j<0?c:c.slice(j+1).concat(c.slice(0,j+1)),last=0;for(let v of seq){if(D.has(v)){last=0;continue}if(!last){last=v;continue}if(used.has(last)||used.has(v)||cls(2*last,L)!==v)throw Error('family matching');used.add(last);used.add(v);count++;last=0}}
 if(count!==(L-1-2*O)/4+xi+s||Math.floor((O-xi)/3)!==s)throw Error('family optimum '+L);family++;familyClasses+=(L-1)/2;if(s>=2&&examplesFamily.length<12)examplesFamily.push({L,p,q,s,O,M:count});
 }
}
text({family,familyClasses,examplesFamily});

