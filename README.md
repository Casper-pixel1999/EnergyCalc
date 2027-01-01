# EnergyCalc 1.0

[Открыть калькулятор · Launch EnergyCalc](https://energycalc-lab.modest-koala-4496.chatgpt.site/) · [Скачать для работы без интернета · Download ZIP](./EnergyCalc.zip?raw=true)

Расчёт тока, падения напряжения, сечения жилы, солнечной выработки и автономности аккумулятора. Все вычисления выполняются в браузере.

## Быстрый старт

Откройте index.html в современном браузере. Вводите числа с точкой или запятой.
Пример для однофазной сети 230 В и 2300 Вт при cos φ = 1 даёт 10 А.
Для трёх фаз укажите полную активную мощность всех фаз и линейное напряжение.
Расчёт сечения ограничен падением напряжения. Он не подтверждает допустимость кабеля по нагреву и условиям защиты.

## Quick start\n\nOpen index.html locally. No build, external libraries or server required.
Use EN for English. Examples are illustrative. Cable area only covers resistive
voltage drop at 20 °C. Verify ampacity and protection independently.
Battery and solar estimates assume constant conditions.
See https://www.electrical-installation.org/enwiki/Calculation_of_voltage_drop_in_steady_load_conditions

Run node test.cjs with Node 18+ to test calc.js. Browser input validation and
translations live in ui.js. Include a numerical test with formula changes.
For distribution run python -m zipfile -c EnergyCalc.zip index.html ui.js calc.js README.md LICENSE test.cjs
from this directory before publishing the static files. MIT license.
