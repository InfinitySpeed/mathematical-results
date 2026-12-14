const fs=require('fs');const lines=fs.readFileSync(0,'utf8').trim().split('\n');const [n,clauses]=JSON.parse(lines.shift());
const buckets=Array.from({length:2*n+2},()=>[]),units=[],C=[],sig=new Set(),marks=new Int8Array(n+1);let empty=false;
const ix=a=>2*Math.abs(a)+(a<0);
function put(c){
const key=[...c].sort((a,b)=>a-b).join(',');if(sig.has(key))return;sig.add(key);
if(c.length<2){if(!c.length)empty=true;else units.push(c[0]);return;}
const i=C.length;C.push(c);buckets[ix(c[0])].push(i);buckets[ix(c[1])].push(i);
}
for(const c of clauses)put(c);
function rup(c){
if(empty)return true;
marks.fill(0);const Q=[];
function push(l){const v=Math.abs(l),s=l>0?1:-1;if(marks[v]===-s)return false;if(!marks[v]){marks[v]=s;Q.push(l);}return true;}
const val=l=>marks[Math.abs(l)]*(l>0?1:-1);
for(const l of units)if(!push(l))return true;
for(const l of c)if(!push(-l))return true;
for(let p=0;p<Q.length;p++){
const f=-Q[p],wp=buckets[ix(f)];
for(let h=0;h<wp.length;){const id=wp[h],a=C[id];if(a[0]===f)[a[0],a[1]]=[a[1],a[0]];
if(a[1]!==f)throw Error('watch invariant');if(val(a[0])===1){h++;continue;}
let t=2;while(t<a.length&&val(a[t])===-1)t++;
if(t<a.length){[a[1],a[t]]=[a[t],a[1]];const last=wp.pop();if(h<wp.length)wp[h]=last;buckets[ix(a[1])].push(id);continue;}
if(!push(a[0]))return true;h++;
}}
return false;
}
let checked=0, input=0;
for(const line of lines){
if(!line||line==='unsat'||line.startsWith('d '))continue;
const raw=line.split(/ +/), original=raw[0]==='i';if(original)raw.shift();
if(raw.pop()!=='0')throw Error('bad proof line');
const c=raw.map(Number);if(c.some(x=>!Number.isInteger(x)||!x||Math.abs(x)>n))throw Error('bad variable');
const key=[...c].sort((a,b)=>a-b).join(',');
if(original&&sig.has(key)){input++;continue;}
if(!rup(c))throw Error('unjustified '+checked+' '+line);
checked++;put(c);if(!c.length)break;
}
if(!empty)throw Error('no contradiction');
console.log(JSON.stringify({initialClauses:clauses.length,knownProofInput:input,rupAdditions:checked,empty}));
