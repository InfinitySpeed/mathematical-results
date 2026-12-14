undefined
const say=x=>typeof text==='function'?text(x):console.log(JSON.stringify(x));
const b2=run(2),b3=run(3),b4=run(4),a4=run(5,'A',true),check=run(4,'B',true);
if(JSON.stringify(check.results)!==JSON.stringify(b4.results))throw Error('diameter vector disagreement');
for(const [r,expected] of [[b2,[8,9,8,0]],[b3,[48,209,40,3]],[b4,[384,103484,218,14]],[a4,[120,3061,103,3]]]){
 if(JSON.stringify([r.bfg,r.total,r.eq,r.gap])!==JSON.stringify(expected))throw Error('summary counters mismatch');
}
for(const {results,...compact} of [b2,b3,b4,a4,check])say(compact);
if(typeof process!=='undefined'&&process.argv.includes('--table'))for(const row of b4.results)say(row);
