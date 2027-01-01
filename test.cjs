const calc=require('./calc.js'),assert=require('node:assert/strict')
const check=(m,v,a)=>calc(m,v).forEach((x,i)=>assert(Math.abs(x-a[i])<1e-6))
check(0,{p:2300,u:230,f:1,ph:1},[10,2300,0])
check(0,{p:8000,u:400,f:.8,ph:3},[14.43375673,10000,6000])
const line={ph:1,u:230,r:.0175,l:25,i:16,s:2.5,d:3}
check(1,line,[5.6,2.43478261,224.4])
check(2,line,[2.02898551,6.9,16])
check(3,{n:6,w:100,h:4,e:80},[1.92,600,57.6])
check(4,{u:12,c:100,dod:80,p:90,e:90,idle:20},[8,960,10])
console.log('6 cases passed')
const {banks,drills}=require('./questions.js')
assert.deepEqual(banks.map(b=>b.length),[15,15])
for(const b of [...banks,drills()]){
 for(const q of b){
  assert.equal(q.length,5)
  for(const lang of [0,1]){
   const parts=q.map(x=>x.split('|')[lang]||x.split('|')[0])
   assert.ok(parts.every(Boolean))
   assert.equal(new Set(parts.slice(1,4)).size,3)
  }
 }
}
for(let n=0;n<100;n++){
 const set=drills()
 assert.equal(set.length,10)
 set.forEach(([q,result],i)=>{
  const [a,b]=q.match(/\d+/g).map(Number)
  assert.equal(parseInt(result),[a*b,a/b,a/b,a*b,a*b][i%5])
 })
}
console.log('30 quiz questions and 1000 generated exercises checked')
