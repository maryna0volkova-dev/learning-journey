/* ALG-L001: student package only; no learner reports or answer keys. */
(() => {
const C=window.LJ2_CONTENT;
if(C.lessons.some(l=>l.id==="ALG-L001"))throw Error("Duplicate ALG-L001");
C.lessons.push({
  "subject": "ALG",
  "id": "ALG-L001",
  "version": "2.0.1",
  "title": "Обыкновенные дроби: от равных долей к уравнению",
  "type": "Урок",
  "topic": "Track A: равные дроби, сокращение, сложение и вычитание с разными знаменателями; Track B: моделирование текстовой задачи квадратным уравнением (§11).",
  "goal": "Приводить дроби к общему знаменателю, складывать и вычитать их, сокращать результат; составлять квадратное уравнение для площади прямоугольника и понимать смысл положительного корня.",
  "durationMin": 40,
  "steps": [
    {
      "id": "ALG-L001-W01",
      "kind": "text",
      "phase": "Разминка",
      "complex": false,
      "final": false,
      "prompt": "Вычисли устно: 6·(−2)+15.",
      "hints": [
        "Сначала умножение, потом сложение."
      ]
    },
    {
      "id": "ALG-L001-W02",
      "kind": "choice",
      "phase": "Разминка",
      "complex": false,
      "final": false,
      "prompt": "Шоколадку разделили на 8 равных кусочков и взяли 3. Какая дробь обозначает взятую часть?",
      "options": [
        "8/3",
        "3/8",
        "3/5"
      ],
      "hints": [
        "Снизу — число всех одинаковых частей."
      ]
    },
    {
      "id": "ALG-L001-T01",
      "kind": "theory",
      "complex": false,
      "final": false,
      "title": "Одинаковая часть, разные дроби",
      "extra": "Если не помнишь, как сокращать: ищи число больше 1, на которое и числитель, и знаменатель делятся без остатка. Например, 12/18 = (12:6)/(18:6) = 2/3. Если общего делителя больше 1 нет, дробь уже несократимая. В равных дробях меняется число долей, а не величина целого.",
      "phase": "Теория",
      "rich": "<div class=\"alg-v201-theory\"><p>Вспомним: дробь 1/2 означает, что целое разделили на 2 равные части и взяли 1. Числитель — сколько частей взяли, знаменатель — на сколько частей разделили целое.</p><p>Почему 1/2 = 2/4? Если каждую из двух частей разделить ещё пополам, всего получится 4 части, а взятая половина будет состоять уже из 2. Количество не изменилось.</p><figure class=\"alg-visual\"><figcaption>Доли одного целого</figcaption><table><thead><tr><th scope=\"col\">Дробь</th><th scope=\"col\">Полоска (■ — взято, □ — осталось)</th></tr></thead><tbody><tr><td>1/2</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(2,minmax(0,1fr))\" role=\"img\" aria-label=\"1 из 2 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td></tr><tr><td>2/4</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(4,minmax(0,1fr))\" role=\"img\" aria-label=\"2 из 4 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td></tr><tr><td>4/8</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(8,minmax(0,1fr))\" role=\"img\" aria-label=\"4 из 8 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td></tr></tbody></table></figure><p>Как получить равную дробь: 1/2 = (1·2)/(2·2) = 2/4. Умножаем и верх, и низ на 2.</p><p>Сократить — обратное действие: 6/8 = (6:2)/(8:2) = 3/4. Делим и верх, и низ на общий делитель 2. Нельзя менять только одно число.</p><div class=\"alg-formula\"><strong>a/b = (a·k)/(b·k). a — числитель, b — знаменатель (не ноль), k — одинаковый ненулевой множитель.</strong></div></div>"
    },
    {
      "id": "ALG-L001-Q01",
      "kind": "choice",
      "phase": "Теория",
      "complex": false,
      "final": false,
      "prompt": "Какая дробь равна 2/3?",
      "options": [
        "2/6",
        "4/6",
        "4/3"
      ],
      "hints": [
        "Умножь числитель и знаменатель на одно число."
      ]
    },
    {
      "id": "ALG-L001-T02",
      "kind": "theory",
      "complex": false,
      "final": false,
      "title": "Сложение и вычитание дробей: как найти общий знаменатель",
      "extra": "Если трудно найти наименьший общий знаменатель, можно взять произведение исходных знаменателей. Например, 4 и 6: 4·6=24. Это всегда общий знаменатель для положительных знаменателей, но иногда результат придётся сильнее сокращать.\n\nЕсли вычитаем большее число из меньшего: 1/4 − 3/4 = (1−3)/4 = −2/4 = −1/2. При положительном знаменателе знак дроби определяется знаком числителя.\n\nТипичная ошибка: 1/2 + 1/3 ≠ 2/5. Размер долей сначала должен стать одинаковым.",
      "phase": "Теория",
      "rich": "<div class=\"alg-v201-theory\"><p>Складываем 1/2 + 1/3. Половинки и трети имеют разный размер, поэтому сначала сделаем доли одинаковыми.</p><p>1. Найди общий знаменатель. Он должен делиться на оба исходных знаменателя без остатка. Кратные 2: 2, 4, 6, 8… Кратные 3: 3, 6, 9… Первое совпадение — 6.</p><figure class=\"alg-visual\"><figcaption>Половина и треть, поделённые на шестые</figcaption><table><thead><tr><th scope=\"col\">Что взяли</th><th scope=\"col\">Равные шестые доли</th><th scope=\"col\">Дробь</th></tr></thead><tbody><tr><td>Половина</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(6,minmax(0,1fr))\" role=\"img\" aria-label=\"3 из 6 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td><td>3/6</td></tr><tr><td>Треть</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(6,minmax(0,1fr))\" role=\"img\" aria-label=\"2 из 6 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td><td>2/6</td></tr><tr><td>Вместе</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(6,minmax(0,1fr))\" role=\"img\" aria-label=\"5 из 6 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td><td>5/6</td></tr></tbody></table></figure><p>2. Найди дополнительный множитель для каждой дроби: 6:2=3; 6:3=2. На этот множитель умножаем и числитель, и знаменатель.\n1/2 = (1·3)/(2·3) = 3/6\n1/3 = (1·2)/(3·2) = 2/6</p><p>3. Складываем только числители: 3/6 + 2/6 = (3+2)/6 = 5/6. Знаменатель 6 остаётся прежним: считаем одинаковые шестые доли.</p><p>4. Проверь, можно ли сократить. У 5 и 6 общего делителя больше 1 нет.</p><p>При вычитании алгоритм тот же. Пример: 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2. Сначала приводим к шестым, затем вычитаем и сокращаем.</p><div class=\"alg-formula\"><strong>a/m + b/m = (a+b)/m; a/m − b/m = (a−b)/m. m — общий знаменатель; a, b — числители после приведения.</strong></div></div>"
    },
    {
      "id": "ALG-L001-Q02",
      "kind": "text",
      "phase": "Теория",
      "complex": false,
      "final": false,
      "prompt": "Для дробей 1/4 и 1/2 назови один общий знаменатель.",
      "hints": [
        "Подойдёт число, которое делится и на 4, и на 2."
      ]
    },
    {
      "id": "ALG-L001-T03",
      "kind": "theory",
      "complex": false,
      "final": false,
      "title": "От условия задачи к уравнению",
      "extra": "Дополнительный разбор: откуда берутся корни 4 и −6?\n\nКвадратное уравнение записывают в виде ax²+bx+c=0. В нашем x²+2x−24=0 коэффициенты: a=1 (перед x²), b=2 (перед x), c=−24 (свободное число).\n\nD=b²−4ac — дискриминант. Подставляем: D=2²−4·1·(−24)=4+96=100. Здесь −4·1·(−24)=+96, так как произведение двух отрицательных чисел положительно. √100=10, потому что 10²=100.\n\nФормула корней: x₁,₂=(−b±√D)/(2a). Знак ± означает два отдельных вычисления:\nx₁=(−2+10)/(2·1)=8/2=4;\nx₂=(−2−10)/(2·1)=−12/2=−6.\n\nБерём положительный корень, проверяем площадь. Не нужно запоминать формулу заново сегодня: решение через D — дополнительное повторение.",
      "phase": "Теория",
      "rich": "<div class=\"alg-v201-theory\"><p>У прямоугольника ширина неизвестна, длина на 2 см больше ширины, площадь 24 см².</p><p>1. Обозначим ширину: x см. Длина на 2 см больше, значит x+2 см. На рисунке видно, что к ширине прибавляются 2 см.</p><p>2. Запишем формулу площади: S=a·b. Здесь S — площадь (см²), a и b — стороны (см). Подставляем известное:\n24 = x·(x+2).\nЭто уравнение уже описывает условие задачи.</p><p>3. Если нужно представить его в привычном виде, раскрываем скобки. Внешний множитель x умножаем на каждое слагаемое:\nx(x+2) = x·x + x·2 = x²+2x.\nПолучаем x²+2x=24.\nВычитаем 24 из обеих частей, чтобы справа остался 0:\nx²+2x−24=0.</p><figure class=\"alg-visual\"><figcaption>Как условие превращается в модель</figcaption><div class=\"alg-model\" role=\"img\" aria-label=\"Прямоугольник из квадрата x на x и полосы 2 на x, обе области без заданного масштаба. Горизонтальные подписи x и 2 см, вертикальная сторона x см, полная длина x+2 см, S=24 см².\"><div class=\"alg-full\">x+2 см</div><div class=\"alg-model-labels\"><span>x</span><span>2 см</span></div><div class=\"alg-model-side\">x см</div><div class=\"alg-model-parts\"><span>x·x</span><span>x·2</span></div><div class=\"alg-model-area\">S=24 см²</div></div><table><thead><tr><th scope=\"col\">Что известно</th><th scope=\"col\">Запись</th></tr></thead><tbody><tr><td>Ширина</td><td>x см</td></tr><tr><td>Длина</td><td>x+2 см</td></tr><tr><td>Площадь</td><td>24 см²</td></tr><tr><td>Уравнение</td><td>x(x+2)=24</td></tr></tbody></table></figure><p>4. Проверка смысла. В этой задаче x=4 подходит: длина 4+2=6 см, площадь 4·6=24 см². Корень −6 не подходит: ширина не может быть отрицательной.</p><p>Главное сегодня — научиться по условию подписывать стороны и составлять уравнение. Полное решение через дискриминант можно разобрать ниже, если нужно вспомнить.</p><div class=\"alg-formula\"><strong>S=a·b. a, b — стороны прямоугольника, S — площадь. Если стороны x и x+2, то x(x+2)=24.</strong></div></div>"
    },
    {
      "id": "ALG-L001-N01",
      "kind": "notebook",
      "phase": "Тетрадь",
      "complex": false,
      "final": false,
      "title": "Запись в тетради",
      "prompt": "Запиши памятку: 1) чтобы получить равную дробь, умножай или дели числитель и знаменатель на одно число; 2) сложение/вычитание: общий знаменатель → новые числители → действие → сокращение; 3) площадь прямоугольника: S=ab, сначала обозначь стороны, затем составь уравнение. Нарисуй полоски 1/2=2/4.",
      "confirmation": "Решение записано в тетради"
    },
    {
      "id": "ALG-L001-P01",
      "kind": "fill",
      "phase": "Практика",
      "complex": false,
      "final": false,
      "prompt": "Дополни равенство: 3/5 = …/15. Впиши пропущенный числитель.",
      "hints": [
        "15 : 5 = сколько?",
        "Умножь 3 на тот же множитель."
      ]
    },
    {
      "id": "ALG-L001-P02",
      "kind": "notebook",
      "phase": "Практика",
      "complex": false,
      "final": false,
      "prompt": "Вычисли в тетради и сократи: 1/4 + 3/8. Запиши общий знаменатель и каждый шаг.",
      "hints": [
        "8 делится на 4.",
        "Преобразуй 1/4 в дробь со знаменателем 8; складывай только числители."
      ],
      "confirmation": "Решение записано в тетради"
    },
    {
      "id": "ALG-L001-P03",
      "kind": "notebook",
      "phase": "Практика",
      "complex": true,
      "final": false,
      "prompt": "Вычисли и сократи в тетради: 3/5 − 7/10. Объясни знак результата.",
      "hints": [
        "Знаменатель 10 подходит обеим дробям.",
        "Сравни новые числители перед вычитанием."
      ],
      "confirmation": "Решение записано в тетради"
    },
    {
      "id": "ALG-L001-P04",
      "kind": "notebook",
      "phase": "Практика",
      "complex": true,
      "final": false,
      "prompt": "Ширина прямоугольника x см, длина на 3 см больше, площадь 28 см². Нарисуй прямоугольник, подпиши стороны, составь уравнение. Решать квадратное уравнение не обязательно. Если знаешь корень, можешь проверить его подстановкой.",
      "hints": [
        "Длина больше ширины на 3, поэтому длину выражаем через x.",
        "Площадь равна произведению двух сторон."
      ],
      "confirmation": "Решение записано в тетради"
    },
    {
      "id": "ALG-L001-F01",
      "kind": "notebook",
      "phase": "Самостоятельная проверка",
      "complex": true,
      "final": true,
      "prompt": "Самостоятельно в тетради: вычисли и сократи 5/6 − 3/4. Запиши общий знаменатель и все шаги.",
      "confirmation": "Решение записано в тетради"
    },
    {
      "id": "ALG-L001-F02",
      "kind": "notebook",
      "phase": "Самостоятельная проверка",
      "complex": true,
      "final": true,
      "prompt": "Самостоятельно: ширина прямоугольника x см, длина на 4 см больше; площадь 45 см². Нарисуй схему, подпиши длину и ширину, составь уравнение. Объясни, почему отрицательный корень не подходит. Решать уравнение не требуется.",
      "confirmation": "Решение записано в тетради"
    }
  ],
  "reflection": [
    "Насколько понятна тема?",
    "Что получилось самостоятельно? Если было трудно, отметь, где именно: найти общий знаменатель; определить множитель; сложить/вычесть или сократить; раскрыть скобки; составить уравнение по рисунку; понять корни. Можно написать своими словами."
  ],
  "hideDuration": true,
  "previousVersions": {
    "2.0.0": {
      "steps": [
        {
          "id": "ALG-L001-W01",
          "kind": "text",
          "phase": "Разминка",
          "complex": false,
          "final": false,
          "prompt": "Вычисли устно: 6·(−2)+15.",
          "hints": [
            "Сначала умножение, потом сложение."
          ]
        },
        {
          "id": "ALG-L001-W02",
          "kind": "choice",
          "phase": "Разминка",
          "complex": false,
          "final": false,
          "prompt": "Шоколадку разделили на 8 равных кусочков и взяли 3. Какая дробь обозначает взятую часть?",
          "options": [
            "8/3",
            "3/8",
            "3/5"
          ],
          "hints": [
            "Снизу — число всех одинаковых частей."
          ]
        },
        {
          "id": "ALG-L001-T01",
          "kind": "theory",
          "phase": "Теория",
          "complex": false,
          "final": false,
          "title": "Одинаковая часть, разные дроби",
          "text": "Представь две одинаковые шоколадки. Одну разделили на 2 части, другую на 4. Половина первой и 2 кусочка второй — одинаковое количество. Числитель показывает, сколько частей взяли, знаменатель — сколько равных частей во всём целом. Если умножить оба числа на одно и то же ненулевое число, значение дроби не изменится. При сокращении делим оба числа на общий делитель. Пример: 2/6 = 1/3 (делим оба числа на 2).",
          "extra": "Знаменатель не может быть нулём: невозможно разделить целое на ноль равных частей.",
          "rich": "<figure class=\"alg-visual\"><figcaption>Доли одного целого</figcaption><table><thead><tr><th scope=\"col\">Дробь</th><th scope=\"col\">Полоска (■ — взято, □ — осталось)</th></tr></thead><tbody><tr><td>1/2</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(2,minmax(0,1fr))\" role=\"img\" aria-label=\"1 из 2 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td></tr><tr><td>2/4</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(4,minmax(0,1fr))\" role=\"img\" aria-label=\"2 из 4 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td></tr><tr><td>4/8</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(8,minmax(0,1fr))\" role=\"img\" aria-label=\"4 из 8 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td></tr></tbody></table></figure><div class=\"alg-formula\"><strong>a/b = (a·k)/(b·k), b≠0, k≠0. a — числитель, b — знаменатель, k — множитель.</strong></div>"
        },
        {
          "id": "ALG-L001-Q01",
          "kind": "choice",
          "phase": "Теория",
          "complex": false,
          "final": false,
          "prompt": "Какая дробь равна 2/3?",
          "options": [
            "2/6",
            "4/6",
            "4/3"
          ],
          "hints": [
            "Умножь числитель и знаменатель на одно число."
          ]
        },
        {
          "id": "ALG-L001-T02",
          "kind": "theory",
          "phase": "Теория",
          "complex": false,
          "final": false,
          "title": "Сложение и вычитание: одинаковые доли",
          "text": "Нельзя сразу складывать половинки и трети: у них разный размер. Сначала делаем доли одинаковыми. Пример: 1/2 + 1/3. Общий знаменатель — 6. 1/2=3/6 (оба числа ×3); 1/3=2/6 (оба ×2). Складываем числители: 3/6+2/6=5/6. При вычитании так же: 5/6−1/3=5/6−2/6=3/6=1/2. Если числитель отрицательный, дробь тоже отрицательная. Например, 1/4−3/4=−2/4=−1/2. Знаменатели после приведения не складываем!",
          "extra": "Если сложно подобрать наименьший общий знаменатель, можно взять произведение знаменателей и сократить ответ позже. Например, 4 и 6: общий знаменатель 24 тоже подходит.",
          "rich": "<figure class=\"alg-visual\"><figcaption>От разных долей к шестым</figcaption><table><thead><tr><th scope=\"col\">Шаг</th><th scope=\"col\">Полоска из шести равных частей</th><th scope=\"col\">Дробь</th></tr></thead><tbody><tr><td>Половина</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(6,minmax(0,1fr))\" role=\"img\" aria-label=\"3 из 6 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td><td>3/6</td></tr><tr><td>Треть</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(6,minmax(0,1fr))\" role=\"img\" aria-label=\"2 из 6 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td><td>2/6</td></tr><tr><td>Сумма</td><td><div class=\"alg-fraction-bar\" style=\"grid-template-columns:repeat(6,minmax(0,1fr))\" role=\"img\" aria-label=\"5 из 6 равных частей\"><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"filled\" aria-hidden=\"true\"></span><span class=\"empty\" aria-hidden=\"true\"></span></div></td><td>5/6</td></tr></tbody></table></figure><div class=\"alg-formula\"><strong>a/m + b/m = (a+b)/m; a/m − b/m = (a−b)/m (m≠0). m — общий знаменатель.</strong></div>"
        },
        {
          "id": "ALG-L001-Q02",
          "kind": "text",
          "phase": "Теория",
          "complex": false,
          "final": false,
          "prompt": "Для дробей 1/4 и 1/2 назови один общий знаменатель.",
          "hints": [
            "Подойдёт число, которое делится и на 4, и на 2."
          ]
        },
        {
          "id": "ALG-L001-T03",
          "kind": "theory",
          "phase": "Теория",
          "complex": false,
          "final": false,
          "title": "Школьная задача: площадь превращается в уравнение",
          "text": "У прямоугольника ширина x см, длина на 2 см больше, площадь 24 см². Длина = x+2. Площадь — произведение сторон: x(x+2)=24. Раскрываем скобки: x²+2x=24 → x²+2x−24=0. В этом примере D=2²−4·1·(−24)=100. x=(−2±10)/2, поэтому x=4 или x=−6. Длина стороны не может быть отрицательной; берём x=4, длина 6 см. Проверка: 4·6=24. Сейчас главное — правильно записать условие в виде уравнения; сложное решение ещё будем тренировать отдельно.",
          "extra": "Корень уравнения — число, при подстановке которого левая и правая части равны. В задаче проверяем ещё и смысл: размеры положительные.",
          "rich": "<figure class=\"alg-visual\"><figcaption>Прямоугольник — подписи и уравнение</figcaption><div class=\"alg-rectangle\" role=\"img\" aria-label=\"Прямоугольник с горизонтальной стороной x+2, вертикальной x и подписью внутри S=24 см².\"><div class=\"alg-side-top\">x+2 см</div><div class=\"alg-side-left\">x см</div><div class=\"alg-rect-box\">S=24 см²</div></div><table><thead><tr><th scope=\"col\">Что известно</th><th scope=\"col\">Запись</th></tr></thead><tbody><tr><td>Ширина</td><td>x см</td></tr><tr><td>Длина</td><td>x+2 см</td></tr><tr><td>Площадь</td><td>24 см²</td></tr><tr><td>Уравнение</td><td>x(x+2)=24</td></tr></tbody></table></figure><div class=\"alg-formula\"><strong>S=ab (S — площадь в см², a,b — длина и ширина в см).</strong></div>"
        },
        {
          "id": "ALG-L001-N01",
          "kind": "notebook",
          "phase": "Тетрадь",
          "complex": false,
          "final": false,
          "title": "Запись в тетради",
          "prompt": "Запиши памятку: 1) чтобы получить равную дробь, умножай или дели числитель и знаменатель на одно число; 2) сложение/вычитание: общий знаменатель → новые числители → действие → сокращение; 3) площадь прямоугольника: S=ab, сначала обозначь стороны, затем составь уравнение. Нарисуй полоски 1/2=2/4.",
          "confirmation": "Решение записано в тетради"
        },
        {
          "id": "ALG-L001-P01",
          "kind": "fill",
          "phase": "Практика",
          "complex": false,
          "final": false,
          "prompt": "Дополни равенство: 3/5 = …/15. Впиши пропущенный числитель.",
          "hints": [
            "15 : 5 = сколько?",
            "Умножь 3 на тот же множитель."
          ]
        },
        {
          "id": "ALG-L001-P02",
          "kind": "notebook",
          "phase": "Практика",
          "complex": false,
          "final": false,
          "prompt": "Вычисли в тетради и сократи: 1/4 + 3/8. Запиши общий знаменатель и каждый шаг.",
          "hints": [
            "8 делится на 4.",
            "Преобразуй 1/4 в дробь со знаменателем 8; складывай только числители."
          ],
          "confirmation": "Решение записано в тетради"
        },
        {
          "id": "ALG-L001-P03",
          "kind": "notebook",
          "phase": "Практика",
          "complex": true,
          "final": false,
          "prompt": "Вычисли и сократи в тетради: 3/5 − 7/10. Объясни знак результата.",
          "hints": [
            "Знаменатель 10 подходит обеим дробям.",
            "Сравни новые числители перед вычитанием."
          ],
          "confirmation": "Решение записано в тетради"
        },
        {
          "id": "ALG-L001-P04",
          "kind": "notebook",
          "phase": "Практика",
          "complex": true,
          "final": false,
          "prompt": "Ширина прямоугольника x см, длина на 3 см больше, площадь 28 см². Нарисуй прямоугольник, подпиши стороны, составь уравнение. Решать квадратное уравнение не обязательно. Если знаешь корень, можешь проверить его подстановкой.",
          "hints": [
            "Длина больше ширины на 3, поэтому длину выражаем через x.",
            "Площадь равна произведению двух сторон."
          ],
          "confirmation": "Решение записано в тетради"
        },
        {
          "id": "ALG-L001-F01",
          "kind": "notebook",
          "phase": "Самостоятельная проверка",
          "complex": true,
          "final": true,
          "prompt": "Самостоятельно в тетради: вычисли и сократи 5/6 − 3/4. Запиши общий знаменатель и все шаги.",
          "confirmation": "Решение записано в тетради"
        },
        {
          "id": "ALG-L001-F02",
          "kind": "notebook",
          "phase": "Самостоятельная проверка",
          "complex": true,
          "final": true,
          "prompt": "Самостоятельно: ширина прямоугольника x см, длина на 4 см больше; площадь 45 см². Нарисуй схему, подпиши длину и ширину, составь уравнение. Объясни, почему отрицательный корень не подходит. Решать уравнение не требуется.",
          "confirmation": "Решение записано в тетради"
        }
      ],
      "reflection": [
        "Насколько понятна тема?",
        "Что теперь получилось самостоятельно? Где ещё нужна помощь: равные дроби, общий знаменатель или составление уравнения?"
      ]
    }
  }
});
C.reference.push(...[
  {
    "subject": "ALG",
    "id": "ALG-L001-REF1",
    "lessonId": "ALG-L001",
    "title": "Равные дроби",
    "text": "Равные дроби: умножь числитель и знаменатель на один ненулевой множитель; сокращение — деление обоих на общий делитель.\n2/8=1/4"
  },
  {
    "subject": "ALG",
    "id": "ALG-L001-REF2",
    "lessonId": "ALG-L001",
    "title": "Общий знаменатель",
    "text": "Общий знаменатель должен делиться на оба исходных знаменателя. Дополнительный множитель = общий знаменатель : исходный. Умножь верх и низ каждой дроби; сложи/вычти числители; сократи.\n1/3+1/6=2/6+1/6=3/6=1/2"
  },
  {
    "subject": "ALG",
    "id": "ALG-L001-REF3",
    "lessonId": "ALG-L001",
    "title": "Модель прямоугольника",
    "text": "Ширина x, длина x+d, площадь S: x(x+d)=S. Скобки: x(x+d)=x²+dx. Размеры сторон положительны.\nx(x+1)=20; стороны 4 и 5."
  }
]);
const diag=C.lessons.find(l=>l.id==="ALG-D01");if(diag)diag.archived=true;
C.confirmedCompleted=[...new Set([...(C.confirmedCompleted||[]),"ALG-D01"])];
})();
