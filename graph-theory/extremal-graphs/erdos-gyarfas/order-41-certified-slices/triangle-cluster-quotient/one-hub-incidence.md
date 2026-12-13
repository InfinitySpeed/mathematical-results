# Eight two-petal windmills: one hub incidence is impossible

This continues the [full-windmill exclusion](full-eight-windmills.md) for a hypothetical minimum-order, then edge-minimal Erdős–Gyárfás counterexample at order 41 with 16 triangles. In the triangle-cluster profile \((2^8,0)\), this excludes exactly one external edge incidence at a windmill hub. Combined with the preceding result, this profile requires at least two such incidences. Neither this entire profile nor order 41 is closed; the unrestricted bound remains 40.

The quotient is simple with nine vertices and minimum degree three. Its eight windmills have quotient degrees \(4,4,4,4,4,4,4,5\), because each contributes four distinct leaf incidences and exactly one hub incidence in total. The singleton has odd degree \(k\in\{3,5,7\}\) by the handshake lemma. Label the degree-five windmill 7 and the singleton 8. Among the seven other windmills, the singleton's neighbors can be put in initial order by relabeling. At each \(k\) both adjacency statuses of 7 to 8 are included; no other unproved symmetry restriction is imposed.

The exact replay enumerates every simple quotient graph extending the fixed singleton edges, completing the residual degree list by selecting later neighbors at each vertex. For each of the degree-four windmills it enumerates all three leaf pairings. At vertex 7 it chooses one of five ports to be the hub, then enumerates all three pairings of its four leaves. Between two distinct ports, distance is one if either is the hub or the leaves share a petal, otherwise two. At the singleton it is zero. It checks every quotient triangle and square once its vertices' pairings are assigned. The allowed sums are \(\{2,6\}\) and \(\{1,5\}\) respectively, by the established original-cycle lift intervals. This is a necessary-condition enumeration only, and the zero survivors suffice. In particular it need not rely on restrictions excluding edges between high original vertices.

| Singleton degree | Adjacent to vertex 7 | Graphs tested | Survivors |
|---:|:---:|---:|---:|
| 3 | no | 9,444 | 0 |
| 3 | yes | 15,740 | 0 |
| 5 | no | 8,820 | 0 |
| 5 | yes | 14,634 | 0 |
| 7 | no | 9,660 | 0 |
| 7 | yes | 15,740 | 0 |

Independently, \(k=7\) is analytically impossible: any ordinary windmill among the seven singleton neighbors has at most one edge to another singleton neighbor (the quotient triangle forces pairing with its singleton edge). It would need at least two edges to the single nonneighbor. The replay still includes both \(k=7\) branches.

An independent listing of cycles by triples and by the three cyclic orders on each four-element subset gave identical graph counts, rejection counts, and zero survivors in all six branches.

## Reproduction (plain JavaScript)

```javascript
function run(k,adj) {
const n=9,S=8,deg=[4,4,4,4,4,4,4,5],a=new Int32Array(n);for(let i=0;i<k;i++){let j=adj&&i==k-1?7:i;a[j]|=1<<8;a[8]|=1<<j;deg[j]--;}
let g=0, complete=0, c3=0, c4=0,c8=0, ans=null;
const bit=(x)=>31-Math.clz32(x&-x);
function graph(v){
 if(v==8){g++;return ports()}
 let needed=deg[v];if(needed<0||needed>7-v)return;
 function add(w,r){if(!r)return graph(v+1);for(let j=w;j<=8-r;j++){if(deg[j]<=0)continue;a[v]|=1<<j;a[j]|=1<<v;deg[j]--;add(j+1,r-1);deg[j]++;a[v]^=1<<j;a[j]^=1<<v}}
 add(v+1,needed)
}
function ports(){
 const cy=[], vals=new Int8Array(8), pair=a.slice();
 function dfs(s,v,p,b){if(p.length>=3&&(a[v]>>s&1)&&p[1]<v)cy.push(p); if(p.length==4)return; for(let z=a[v]&b;z;z&=z-1){let u=bit(z);dfs(s,u,p.concat(u),b^(1<<u));}}
 for(let v=0;v<n;v++)dfs(v,v,[v],511&~((1<<(v+1))-1));
 cy.sort((x,y)=>x.length-y.length);
 const choices=[], hubs=[];for(let i=0;i<8;i++){const N=[];for(let z=a[i];z;z&=z-1)N.push(bit(z));choices[i]=[];for(let h of i==7?N:[-1]){let M=N.filter(x=>x!=h),w=M[0];for(let z of M.slice(1))choices[i].push([w,z,h]);}}
 const at=Array.from({length:8},()=>[]);for(let p of cy){let j=Math.max(...p.filter(v=>v!=8));at[j].push(p)}
 function walk(k){
  if(k==8){complete++;if(!ans)ans=Array.from(a);return;}
  for(let m of choices[k]){pair[k]=(1<<m[0])|(1<<m[1]);hubs[k]=m[2];let ok=true;
   for(let p of at[k]){let d=0;for(let i=0;i<p.length;i++){let v=p[i];if(v==8)continue;let x=p[(i+1)%p.length],y=p[(i+p.length-1)%p.length];d+=1+Number(x!=hubs[v]&&y!=hubs[v]&&((pair[v]>>x^pair[v]>>y)&1));}
   let l=p.length;if(l==3&&d==0||[4,8,16,32].some(t=>l+d<=t&&t<=l+2*d)){ok=false;if(l==3)c3++;else if(l==4)c4++;else c8++;break;}
   }if(ok)walk(k+1);
  }
 }walk(0);
}
graph(0);return {g,complete,c3,c4,c8,ans};
}
for (const k of [3,5,7]) for (const adj of [false,true])
 console.log(k, adj, run(k,adj));
```
