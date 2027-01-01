// Fields: prompt, correct answer, two distractors, explanation. RU|EN.
const banks=[
`Как связаны напряжение и ток на резисторе?|Which equation holds for a resistor?;U = IR;U = I/R;U = R/I;Закон Ома даёт I = U/R.|Ohm’s law gives I = U/R.
Два резистора 6 и 3 Ом параллельно. Чему равно R?|6 and 3 Ω in parallel. Find R.;2 Ω;9 Ω;4.5 Ω;R = 6 × 3 / (6 + 3) = 2 Ω.
К узлу приходят 3 и 5 А. Сколько уходит по единственной выходной ветви?|3 and 5 A enter a node. What leaves via the only outgoing branch?;8 A;2 A;15 A;Первый закон Кирхгофа выражает сохранение заряда. Токи складываются.|Kirchhoff’s current law follows from charge conservation. Add incoming currents.
Что равно нулю в замкнутом контуре по второму закону Кирхгофа?|What sums to zero around a loop under Kirchhoff’s voltage law?;Алгебраическая сумма напряжений|Signed voltages;Сумма модулей токов|Current magnitudes;Сумма сопротивлений|Resistances;Подъёмы и падения напряжения берут с противоположными знаками.|Voltage rises and drops have opposite signs.
Амплитуда синусоидального тока 10 А. Найдите действующее значение.|A sine current peaks at 10 A. Find RMS.;≈ 7.07 A;≈ 14.14 A;5 A;I = Iₘ / √2.
Период сигнала с частотой 50 Гц?|Period of a 50 Hz signal?;20 ms;50 ms;2 ms;T = 1/f = 0.02 s.
Как найти угловую частоту?|Which expression gives angular frequency?;ω = 2πf;ω = π/f;ω = f/2π;За один период фаза меняется на 2π радиан.|One cycle spans 2π radians.
Как ведёт себя ток относительно напряжения на идеальной катушке при синусоидальном режиме?|In sinusoidal AC, current in an ideal inductor…;Отстаёт на 90°|Lags voltage by 90°;Опережает на 90°|Leads voltage by 90°;Совпадает по фазе|Is in phase;u = L di/dt. Напряжение достигает максимума раньше тока.|u = L di/dt. Voltage peaks before current.
Как ведёт себя ток на идеальном конденсаторе при синусоидальном напряжении?|In sinusoidal AC, current in an ideal capacitor…;Опережает напряжение на 90°|Leads voltage by 90°;Отстаёт на 90°|Lags voltage by 90°;Совпадает по фазе|Is in phase;i = C du/dt. Ток максимален при самом быстром росте напряжения.|i = C du/dt. Current peaks when voltage rises fastest.
Модуль ёмкостного сопротивления?|Magnitude of capacitive reactance?;1/(ωC);ωC;ωL;При удвоении частоты модуль уменьшается вдвое.|Doubling frequency halves the magnitude.
Индуктивное сопротивление катушки?|Inductive reactance?;ωL;1/(ωL);L/ω;При росте частоты сопротивление катушки растёт.|Reactance increases with frequency.
В последовательной RLC-цепи R = 3, Xₗ = 7, X꜀ = 3 Ом. Найдите модуль Z.|Series RLC with R = 3, XL = 7, XC = 3 Ω. Find the magnitude of Z.;5 Ω;13 Ω;7 Ω;Z = √(3² + (7 − 3)²) = 5 Ω.
Условие резонанса напряжений в последовательной RLC-цепи?|Series RLC resonance condition?;Xₗ = X꜀;R = 0;Xₗ = 2X꜀;Реактивные составляющие взаимно компенсируются.|The reactances cancel.
Найдите активную мощность при 100 В, 2 А и cos φ = 0,8 в однофазной синусоидальной цепи.|Single-phase sine wave at 100 V RMS, 2 A RMS and power factor 0.8. Real power?;160 W;200 W;250 W;P = UI cos φ = 100 × 2 × 0.8.
Единица электрической ёмкости в СИ?|SI unit of capacitance?;Фарад|Farad;Генри|Henry;Сименс|Siemens;C = q/U. Один фарад равен одному кулону на вольт.|C = q/U. One farad equals one coulomb per volt.`,
`Какой материал лучше проводит ток при 20 °C?|Which conducts best at 20 °C?;Медь|Copper;Стекло|Glass;Фарфор|Porcelain;В меди много свободных носителей заряда.|Copper has many mobile charge carriers.
Как меняется сопротивление чистой меди при небольшом нагреве около 20 °C?|How does pure copper resistance change with modest heating near 20 °C?;Растёт|Increases;Падает|Decreases;Не меняется|Stays constant;Колебания решётки усиливают рассеяние электронов.|Lattice vibrations increase electron scattering.
Что измеряют в Ом·м?|What is measured in Ω·m?;Удельное сопротивление|Resistivity;Проводимость участка|Conductance;Электрическую прочность|Dielectric strength;Из R = ρl/S следует ρ = RS/l.|R = ρl/S gives ρ = RS/l.
Как изменится сопротивление провода при удвоении площади сечения при прочих равных?|Double the cross-sectional area and keep other factors fixed. How does resistance change?;Уменьшится вдвое|Halves;Удвоится|Doubles;Не изменится|Stays constant;R = ρl/S.
Какой сплав выбирают для нагревательной спирали?|Which alloy suits a heating coil?;Нихром|Nichrome;Латунь|Brass;Мягкий припой|Soft solder;Нихром сочетает высокое удельное сопротивление и жаростойкость.|Nichrome combines high resistivity and heat resistance.
Что происходит при электрическом пробое диэлектрика?|What happens at dielectric breakdown?;Резко возрастает проводимость|Conductivity rises sharply;Ток всегда исчезает|Current always vanishes;Исчезает масса|Mass disappears;В сильном поле материал теряет изолирующие свойства.|The strong field causes a loss of insulation.
В однородном поле образец толщиной 2 мм пробит при 20 кВ. Найдите электрическую прочность.|In a uniform field a 2 mm sample breaks down at 20 kV. Find dielectric strength.;10 kV/mm;40 kV/mm;0.1 kV/mm;E = U / d = 20 / 2.
Что характеризует tg δ в изоляции?|What does tan δ characterize in insulation?;Диэлектрические потери|Dielectric losses;Твёрдость|Hardness;Коэрцитивную силу|Coercivity;Это отношение активной составляющей тока к реактивной в модели параллельной RC-цепи.|In a parallel RC model this is the ratio of active to reactive current.
Что произойдёт с ёмкостью воздушного конденсатора при полном заполнении диэлектриком с εᵣ = 4? Считайте εᵣ воздуха равной 1.|Fill an air capacitor with a dielectric of εᵣ = 4. Assume air has εᵣ = 1. What happens to capacitance?;Вырастет в 4 раза|Quadruples;Уменьшится в 4 раза|Falls to a quarter;Не изменится|Stays constant;C = ε₀ εᵣ S / d.
Основные носители заряда в кремнии n-типа?|Majority carriers in n-type silicon?;Электроны|Electrons;Дырки|Holes;Протоны|Protons;Донорная примесь поставляет электроны проводимости.|Donors supply conduction electrons.
Какую примесь добавляют в кремний для получения p-типа?|Which dopant gives p-type silicon?;Бор|Boron;Фосфор|Phosphorus;Мышьяк|Arsenic;Бор является акцептором. Основные носители — дырки.|Boron is an acceptor. Holes are the majority carriers.
Зачем сердечник сетевого трансформатора собирают из изолированных листов?|Why laminate a mains transformer core with insulated sheets?;Снизить вихревые токи|Reduce eddy currents;Повысить массу|Increase mass;Усилить вихревые токи|Increase eddy currents;Изоляция разделяет пути циркуляции токов и снижает нагрев.|Insulation interrupts current loops and reduces heating.
Что характерно для магнитомягких материалов?|What characterizes soft magnetic materials?;Малая коэрцитивная сила|Low coercivity;Большая коэрцитивная сила|High coercivity;Нулевая проницаемость|Zero permeability;Их легко перемагничивать, поэтому они подходят для сердечников.|They are easy to remagnetize and suit magnetic cores.
Какой материал нужен для постоянного магнита?|What type of material suits a permanent magnet?;Магнитотвёрдый|Hard magnetic;Магнитомягкий|Soft magnetic;Диамагнитный|Diamagnetic;Большая коэрцитивная сила помогает сопротивляться размагничиванию.|High coercivity helps resist demagnetization.
Что показывает площадь петли гистерезиса B–H в СИ?|What does the B–H loop area represent in SI?;Потери энергии на единицу объёма за цикл|Energy lost per volume per cycle;Сопротивление обмотки|Winding resistance;Частоту тока|Current frequency;Интеграл H dB по замкнутому циклу измеряется в Дж/м³.|The closed integral of H dB has units of J/m³.`
].map(s=>s.split('\n').map(row=>row.split(';')))

function drills(){
 const rand=n=>1+Math.floor(Math.random()*n)
 return Array.from({length:10},(_,i)=>{
 const a=rand(12), b=rand(9), u=a*b
 const [q,x,unit,why]=[
 ['I = '+a+' A, R = '+b+' Ω. U = ?',u,'V','U = I × R'],
 ['U = '+u+' V, I = '+a+' A. R = ?',b,'Ω','R = U / I'],
 ['U = '+u+' V, R = '+b+' Ω. I = ?',a,'A','I = U / R'],
 ['DC · U = '+u+' V, I = '+a+' A. P = ?',u*a,'W','P = U × I'],
 ['P = '+u+' W, t = '+b+' h. E = ?',u*b,'Wh','E = P × t']
 ][i%5]
 return [q,...[x,x+rand(5),x+5+rand(6)].map(n=>n+' '+unit),why+' = '+x+' '+unit]
 })
}
if(typeof module!=='undefined')module.exports={banks,drills}
