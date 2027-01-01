// Inputs in V, W, A, m, mm², Ah, h and percentages.
function calculate(mode,v){
 const k=v.ph===3?Math.sqrt(3):1
 switch(mode){
 case 0:{
 const S=v.p/v.f
 return [S/k/v.u,S,Math.sqrt(S*S-v.p*v.p)]}
 case 1:{
 const a=(v.ph===3?k:2)*v.r*v.l*v.i
 return [a/v.s,100*a/v.s/v.u, v.u-a/v.s]}
 case 2:{
 const s=(v.ph===3?k:2)*v.r*v.l*v.i*100/v.u/v.d
 return [s,v.u*v.d/100,v.i]}
 case 3:{
 const peak=v.n*v.w,day=peak*v.h*v.e/100000
 return [day,peak,30*day]}
 case 4:{
 const E=v.u*v.c*v.dod/100,dc=v.p*100/v.e+v.idle
 return [E/dc,E,dc/v.u]}
 }
}
if(typeof module!=='undefined')module.exports=calculate
