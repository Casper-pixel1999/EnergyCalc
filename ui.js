let en=0,m=0
const $=s=>document.querySelector(s),t=s=>s.split('|')[en]||s.split('|')[0]
const names=['Ток|Current','Падение напряжения|Voltage drop','Сечение|Cable size','Панели|Solar','АКБ|Battery','Тест ТОЭ|Circuits quiz','Тест ЭТМ|Materials quiz','Задачи|Practice']
const titles=['Ток нагрузки|Load current','Падение напряжения|Voltage drop','Сечение по падению напряжения|Area by voltage drop','Выработка солнечных панелей|Solar production','Время работы от АКБ|Battery runtime','Теоретические основы электротехники|Circuit theory','Электротехнические материалы|Electrical materials','Тренажёр расчётов|Calculation practice']
const labels={ph:'Сеть|Supply',u:'Напряжение, В|Voltage, V',p:'Активная мощность, Вт|Active power, W',f:'Коэффициент мощности, cos φ|Power factor, cos φ',r:'Материал при 20 °C|Material at 20 °C',l:'Длина в одну сторону, м|One-way length, m',i:'Ток, А|Current, A',s:'Сечение жилы, мм²|Conductor area, mm²',d:'Допустимое падение, %|Allowed drop, %',n:'Количество панелей|Panel count',w:'Мощность панели, Вт|Panel rating, W',h:'Пиковые солнечные часы в сутки|Peak sun hours per day',e:'КПД системы, %|System efficiency, %',c:'Ёмкость, А·ч|Capacity, Ah',dod:'Глубина разряда, %|Depth of discharge, %',idle:'Собственные потери инвертора, Вт|Extra inverter idle draw, W'}
const defaults=[{ph:1,u:230,p:2300,f:1},{ph:1,u:230,r:.0175,l:25,i:16,s:2.5},{ph:1,u:230,r:.0175,l:25,i:16,d:3},{n:6,w:100,h:4,e:80},{u:12.8,c:300,dod:80,p:300,e:90,idle:15}]
let data=structuredClone(defaults)
const outputs=[
['Линейный ток|Line current','А|A','Полная мощность|Apparent power','В·А|VA','Реактивная мощность по модулю|Reactive power magnitude','вар|var'],
['Потеря напряжения|Voltage lost','В|V','Доля потерь|Relative drop','%','У нагрузки|At load','В|V'],
['Расчётный минимум|Calculated minimum','мм²|mm²','Допустимое падение|Allowed drop','В|V','Ток нагрузки|Load current','А|A'],
['За сутки|Per day','кВт·ч|kWh','Пиковая мощность|Peak power','Вт|W','За 30 таких дней|30 similar days','кВт·ч|kWh'],
['Автономность|Runtime','ч|h','Доступная энергия АКБ|Usable battery energy','Вт·ч|Wh','Ток от АКБ|Battery current','А|A']]
const line='Для активной нагрузки при 20 °C. ρ меди ≈ 0,0175, алюминия ≈ 0,0282 Ом·мм²/м. k = 2 для одной фазы и √3 для трёх. Нагрев и реактивность не учтены. Для выбора кабеля проверьте допустимый ток, условия прокладки и защиту.|Resistive loads at 20 °C. Copper ≈ 0.0175, aluminium ≈ 0.0282 Ω·mm²/m. k = 2 for single phase and √3 for three phases. Heating and reactance excluded. Check ampacity, installation and protection separately.'
const notes=['Для синусоидального тока. k = 1 для одной фазы и √3 для симметричной трёхфазной нагрузки. В трёхфазном режиме укажите линейное напряжение и общую мощность.|Sinusoidal current. k = 1 for single phase and √3 for balanced three-phase loads. Use line-to-line voltage and total power for three phases.',line,line,'Пиковые солнечные часы — эквивалент работы при освещённости 1000 Вт/м². Учитывайте сезон, ориентацию и тень при оценке входных данных.|Peak sun hours are equivalent hours at 1000 W/m². Adjust inputs for season, orientation and shade.','Оценка при постоянной нагрузке и номинальном напряжении. Потери холостого хода вводите отдельно, только если они не включены в КПД. Температура, износ и отключение BMS могут сократить время.|Constant load and nominal voltage. Enter idle losses only if excluded from efficiency. Temperature, aging and BMS cutoff can shorten runtime.']
function render(){
 document.documentElement.lang=en?'en':'ru'
 $('#lang').textContent=en?'RU':'EN'
 $('nav').innerHTML=names.map((s,i)=>'<button class="'+(m===i?'active':'')+'">'+t(s)+'</button>').join('')
 $('nav').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{m=i;render()})
 $('h1').textContent=t(titles[m])
 $('section').hidden=$('details').hidden=m>=5
 $('#quiz').hidden=m<5
 $('a[download]').textContent=t('Исходный код ↓|Source code ↓')
 if(m>=5)return showQuiz(m-5)
 $('section h2').textContent=t('Параметры|Inputs')
 $('#reset').textContent=t('↺ Сбросить|↺ Reset')
 $('summary').textContent=t('Формула и допущения|Formula and assumptions')
 $('code').textContent=['I = P / (k × U × cos φ)','ΔU = k × ρ × L × I / S','S = k × ρ × L × I / ΔU','E = N × P × H × η / 1000','t = U × C × DoD / (P / η + P₀)'][m]
 $('p').textContent=t(notes[m])

 $('#fields').replaceChildren()
 for(const key in data[m]){
 let label=document.createElement('label')
 label.textContent=t(key==='u'&&+data[m].ph===3?'Линейное напряжение, В|Line voltage, V':labels[key])
 const options=key==='ph'?[[1,'1 фаза|Single phase'],[3,'3 фазы|Three phases']]:key==='r'?[[.0175,'Медь|Copper'],[.0282,'Алюминий|Aluminium']]:null
 let input=document.createElement(options?'select':'input')
 if(options)for(const [v,s] of options)input.add(new Option(t(s),v))
 else input.inputMode='decimal'
 input.value=data[m][key];input.name=key
 input.oninput=()=>{data[m][key]=input.value;if(key==='ph'){data[m].u=+input.value===3?400:230;render()}else update()}
 label.append(input);$('#fields').append(label)
 }
 update()
}
function update(){
 let v={},box=$('aside')
 for(const [k,s] of Object.entries(data[m])){
 let x=Number(String(s).replace(',','.'))
 if(!/^\d*([.,]\d+)?$/.test(s)||!(x>0||k==='idle'&&x===0)||x>({f:1,e:100,dod:100,d:100,h:24}[k]||1e9)||k==='n'&&!Number.isInteger(x)){
 box.textContent=t('Проверьте поле «|Check “')+t(labels[k])+t('».|”.');return}
 v[k]=x
 }
 let a=calculate(m,v)
 if(a.some(x=>!Number.isFinite(x))||m===1&&a[2]<=0){box.textContent=t('Параметры вне диапазона модели. Проверьте значения.|Outside model range. Check inputs.');return}
 const fmt=x=>x!==0&&(x<.001||x>1e7)?x.toExponential(3):x.toLocaleString(en?'en-US':'ru-RU',{maximumFractionDigits:3,roundingMode:m===2?'ceil':'halfExpand'})
 let o=outputs[m].map(t),left=m===3?'PV':m===4?'DC':v.ph===3?'3~':'1~',right=m===3?'DC':m===4?'AC':'R'
 box.innerHTML=o[0]+'<strong>'+fmt(a[0])+' '+o[1]+'</strong><svg viewBox="0 0 360 112" aria-hidden="true"><g fill="none" stroke="#baf574" stroke-width="2"><circle cx="49" cy="56" r="25"/><path d="M49 31V16H310V36M310 76V96H49V81"/><rect x="288" y="36" width="44" height="40" rx="5"/><path d="M170 10l10 6-10 6"/></g><g text-anchor="middle" fill="white" font-size="16"><text x="49" y="62">'+left+'</text><text x="310" y="62">'+right+'</text><text x="178" y="62">'+(m===3?v.n+' × '+v.w+' W':v.u+' V')+'</text></g></svg>'+[1,2].map(i=>'<div class="row">'+o[i*2]+'<em>'+fmt(a[i])+' '+o[i*2+1]+'</em></div>').join('')
}
$('#lang').onclick=()=>{en=1-en;render()}
$('#reset').onclick=()=>{data[m]={...defaults[m]};render()}
render()
