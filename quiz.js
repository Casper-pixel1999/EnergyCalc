const sessions=[]
function shuffled(items){
 const a=items.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
function startQuiz(id,items){
 sessions[id]={items:shuffled(items||banks[id]||drills()),index:0,wrong:[],answer:0,order:shuffled([1,2,3])}
 showQuiz(id)
}
function showQuiz(id){
 const s=sessions[id]
 if(!s)return startQuiz(id)
 const root=$('#quiz')
 root.replaceChildren()
 function add(tag,text,cls='',parent=root){
  const el=document.createElement(tag)
  el.textContent=text
  el.className=cls
  parent.append(el)
  return el
 }
 const n=s.items.length
 const done=s.index+Number(!!s.answer)
 const row=add('div','','row')
 add('span',t('Верно |Correct ')+(done-s.wrong.length)+' / '+n,'',row)
 const restart=t('Сначала|Restart')
 add('button',restart,'',row).onclick=()=>startQuiz(id)
 const bar=add('progress','')
 bar.max=n;bar.value=done;bar.setAttribute('aria-label',t('Пройдено|Completed'))
 if(s.index===n){
  add('h2',t('Результат|Score')+' · '+Math.round(100*(n-s.wrong.length)/n)+'%')
  if(s.wrong.length){
   add('button',t('Повторить ошибки|Retry mistakes')+' ('+s.wrong.length+')','primary').onclick=()=>startQuiz(id,s.wrong)
   for(const q of s.wrong)add('p',t(q[0])+' → '+t(q[1])+' · '+t(q[4]),'note')
  }else add('p',t('Все ответы верны!|All answers correct!'),'note')
  add('button',t('Новая попытка|New attempt'),'primary').onclick=()=>startQuiz(id)
  return
 }
 const q=s.items[s.index]
 add('h2',(s.index+1)+'. '+t(q[0]))
 for(const k of s.order){
  const right=s.answer&&k===1, wrong=s.answer===k&&k!==1
  const b=add('button',(right?'✓ ':wrong?'✕ ':'')+t(q[k]),'choice'+(right?' correct':wrong?' wrong':''))
  b.disabled=!!s.answer
  b.onclick=()=>{
   if(s.answer)return
   s.answer=k
   if(k!==1)s.wrong.push(q)
   showQuiz(id)
   root.querySelector('.primary').focus({preventScroll:true})
  }
 }
 if(s.answer){
  const msg=add('p',(s.answer===1?t('Верно! |Correct! '):t('Правильный ответ — |Correct answer — ')+t(q[1])+'. ')+t(q[4]),'note')
  msg.setAttribute('role','status')
  add('button',s.index===n-1?t('Итоги|Results'):t('Далее →|Next →'),'primary').onclick=()=>{
   s.answer=0;s.index++;s.order=shuffled([1,2,3]);showQuiz(id)
   root.querySelector('.choice, .primary').focus({preventScroll:true})
  }
 }
}
