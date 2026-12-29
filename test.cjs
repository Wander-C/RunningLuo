const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const elems={},document={getElementById(id){return elems[id]??={getContext(){return {}},classList:{toggle(){}},replaceChildren(){},append(){}}},createElement:()=>({})},window={},Image=class{},requestAnimationFrame=()=>{};
eval(src+`
start();
for(const kind of [3,4,5]){
 const o={x:X,kind};
 if(kind===5)o.x+=s.v*.27;
 assert(collides(o,68));
 if(kind===3)assert(!collides(o,34));
 else {s.y=110;assert(!collides(o,68));s.y=0}
}
for(let i=0;i<450&&state==='play';i++)step(1/120);
assert(s.heart<3);
pause();assert(state==='pause');resume();
for(let trial=0;trial<5;trial++){
 mode=trial?1:0;start();let jumps=0;let types=new Set(),zones=new Set();
 for(let i=0;i<(mode?30000:12000)&&state==='play';i++){
  let o=s.obs.find(o=>o.x>s.d+X-110);
  if(o){types.add(o.kind);zones.add(stops[s.zone]);
   let t=(o.x-s.d-X)/s.v;
   if([0,4].includes(o.kind)&&t<.38&&!o.used){o.used=true;jump()}
   if([1,5].includes(o.kind)&&t<.56&&!o.used){o.used=true;jump()}
   if([1,5].includes(o.kind)&&t<.265&&!o.second){o.second=true;jump();jumps++}
   if([2,3].includes(o.kind)&&t<.39&&!o.used){o.used=true;slide()}
  }
  step(1/120);
  assert(!s.obs.some(o=>o.done));
 }
 console.log(trial,state,s.d/20,s.heart,s.total,jumps,s.time);
 assert(mode?s.d>90000:s.d===30000);
 assert(s.heart===3);assert.equal(types.size,6);assert.equal(zones.size,5);
 if(!mode)assert.deepEqual([...zones],['幽囚狱','鳞渊境','丹鼎司','长乐天','星槎海中枢']);
}
`);

