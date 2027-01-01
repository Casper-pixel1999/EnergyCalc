# EnergyCalc 1.1

[Открыть калькулятор · Launch EnergyCalc](https://energycalc-lab.modest-koala-4496.chatgpt.site/) · [Скачать для работы без интернета · Download ZIP](./EnergyCalc.zip?raw=true)

Расчёт тока, падения напряжения, сечения жилы, солнечной выработки и автономности аккумулятора. Все вычисления выполняются в браузере.

## Тесты и задачи

- ТОЭ — 15 авторских вопросов по цепям постоянного и синусоидального тока.
- ЭТМ — 15 вопросов по проводникам, диэлектрикам, полупроводникам и магнитным материалам.
- Задачи — 10 примеров с новыми числами на каждую попытку. После ответа появляется пояснение. На экране итогов можно повторить ошибки.

Переключение между вкладками сохраняет попытку до перезагрузки. Вопросы предназначены для самостоятельной подготовки и не являются официальными билетами.

## Быстрый старт

Откройте index.html в современном браузере. Вводите числа с точкой или запятой.
Пример для однофазной сети 230 В и 2300 Вт при cos φ = 1 даёт 10 А.
Для трёх фаз укажите полную активную мощность всех фаз и линейное напряжение.
Расчёт сечения ограничен падением напряжения. Он не подтверждает допустимость кабеля по нагреву и условиям защиты.

## Quick start\n\nTry 15 circuit theory questions, 15 electrical materials questions or 10 randomized calculation problems. Each answer includes feedback. Retry missed questions on the results screen. Progress stays in memory until reload.\n\nOpen index.html locally. No build, external libraries or server required.
Use EN for English. Examples are illustrative. Cable area only covers resistive
voltage drop at 20 °C. Verify ampacity and protection independently.
Battery and solar estimates assume constant conditions.
See https://www.electrical-installation.org/enwiki/Calculation_of_voltage_drop_in_steady_load_conditions

Run node test.cjs with Node 18+ to test calc.js. Browser input validation and
translations live in ui.js. Include a numerical test with formula changes.
For distribution run python -m zipfile -c EnergyCalc.zip index.html ui.js calc.js questions.js quiz.js README.md LICENSE test.cjs
from this directory before publishing the static files. MIT license.
