// База заданий для 7 класса (1 полугодие)
// Алгебра: Макарычев | Геометрия: Атанасян

window.MATH_DATA = {
  // Темы и вопросы по Алгебре (для Гонок, Стрелялки, Захвата территории и Перехвата)
  algebra: [
    // --- Тема 1: Выражения и степени ---
    {
      id: 'alg-1',
      topic: 'Выражения и степени',
      difficulty: 'easy',
      question: 'Вычисли: 2³ + 3²',
      options: ['17', '12', '15', '13'],
      correct: 0,
      steps: [
        '2³ = 2 · 2 · 2 = 8',
        '3² = 3 · 3 = 9',
        '8 + 9 = 17'
      ],
      hintTitle: 'Что такое степень?',
      hintText: 'Показатель степени говорит, сколько раз число умножается само на себя (а не на показатель!).',
      visualType: 'power',
      visualParams: { base: 2, exp: 3, res: 8 }
    },
    {
      id: 'alg-2',
      topic: 'Выражения и степени',
      difficulty: 'easy',
      question: 'Упрости: 5x - 3x + 7x',
      options: ['9x', '15x', 'x', '8x'],
      correct: 0,
      steps: [
        'Складываем коэффициенты перед x: 5 - 3 + 7',
        '5 - 3 = 2',
        '2 + 7 = 9 → получаем 9x'
      ],
      hintTitle: 'Приведение подобных слагаемых',
      hintText: 'Складывай и вычитай только числа перед одинаковой буквой, сама буква x не меняется!',
      visualType: 'terms',
      visualParams: { expr: '5x - 3x + 7x = (5 - 3 + 7)x = 9x' }
    },
    {
      id: 'alg-3',
      topic: 'Выражения и степени',
      difficulty: 'medium',
      question: 'Раскрой скобки: 3(2a - 4)',
      options: ['6a - 12', '6a - 4', '5a - 7', '6a + 12'],
      correct: 0,
      steps: [
        'Умножаем 3 на каждое слагаемое в скобках',
        '3 · 2a = 6a',
        '3 · (-4) = -12 → ответ: 6a - 12'
      ],
      hintTitle: 'Распределительный закон',
      hintText: 'Число перед скобкой как «гость» — должно поздороваться (умножиться) с КАЖДЫМ внутри скобки.',
      visualType: 'brackets',
      visualParams: { a: '3', b: '2a', c: '-4', res: '6a - 12' }
    },
    {
      id: 'alg-4',
      topic: 'Выражения и степени',
      difficulty: 'medium',
      question: 'Упрости: x⁴ · x³ : x²',
      options: ['x⁵', 'x⁶', 'x⁹', 'x¹⁰'],
      correct: 0,
      steps: [
        'При умножении степени складываются: 4 + 3 = 7 (получим x⁷)',
        'При делении степени вычитаются: 7 - 2 = 5',
        'Ответ: x⁵'
      ],
      hintTitle: 'Свойства степеней',
      hintText: 'Умножение оснований → показатели «+». Деление оснований → показатели «-».',
      visualType: 'power',
      visualParams: { base: 'x', exp: '4+3-2', res: 'x⁵' }
    },

    // --- Тема 2: Линейные уравнения ---
    {
      id: 'alg-5',
      topic: 'Линейные уравнения',
      difficulty: 'easy',
      question: 'Реши уравнение: 4x - 12 = 0',
      options: ['x = 3', 'x = -3', 'x = 8', 'x = 48'],
      correct: 0,
      steps: [
        'Переносим -12 вправо со знаком «+»: 4x = 12',
        'Делим обе части на 4: x = 12 : 4',
        'x = 3'
      ],
      hintTitle: 'Перенос через «=»',
      hintText: 'Когда число перепрыгивает через знак «=», его знак меняется на противоположный (-12 становится +12).',
      visualType: 'equation',
      visualParams: { left: '4x - 12', right: '0', step2: '4x = +12', res: 'x = 3' }
    },
    {
      id: 'alg-6',
      topic: 'Линейные уравнения',
      difficulty: 'medium',
      question: 'Реши уравнение: 5x - 3 = 2x + 9',
      options: ['x = 4', 'x = 2', 'x = -4', 'x = 6'],
      correct: 0,
      steps: [
        'Все «иксы» влево, числа вправо: 5x - 2x = 9 + 3',
        'Упрощаем: 3x = 12',
        'x = 12 : 3 = 4'
      ],
      hintTitle: 'Сортировка в уравнении',
      hintText: 'Буквы собираем слева от «=», обычные числа — справа. При переносе меняем знак!',
      visualType: 'equation',
      visualParams: { left: '5x - 3', right: '2x + 9', step2: '5x - 2x = 9 + 3', res: 'x = 4' }
    },
    {
      id: 'alg-7',
      topic: 'Линейные уравнения',
      difficulty: 'medium',
      question: 'Найди корень: 2(x + 3) = 16',
      options: ['x = 5', 'x = 8', 'x = 11', 'x = 6.5'],
      correct: 0,
      steps: [
        'Раскрываем скобки: 2x + 6 = 16',
        'Переносим 6 вправо: 2x = 16 - 6 → 2x = 10',
        'x = 10 : 2 = 5'
      ],
      hintTitle: 'Уравнение со скобками',
      hintText: 'Сначала раскрой скобки (умножь 2 на x и на 3), а потом переноси числа вправо.',
      visualType: 'brackets',
      visualParams: { a: '2', b: 'x', c: '+3', res: '2x + 6 = 16' }
    },
    {
      id: 'alg-8',
      topic: 'Линейные уравнения',
      difficulty: 'easy',
      question: 'Реши: -3x = 18',
      options: ['x = -6', 'x = 6', 'x = 15', 'x = -54'],
      correct: 0,
      steps: [
        'Делим 18 на -3',
        'Плюс на минус даёт минус',
        'x = -6'
      ],
      hintTitle: 'Знак при делении',
      hintText: 'Если делишь положительное число на отрицательное — ответ всегда с минусом!',
      visualType: 'equation',
      visualParams: { left: '-3x', right: '18', step2: 'x = 18 : (-3)', res: 'x = -6' }
    },

    // --- Тема 3: Функции (последняя тема!) ---
    {
      id: 'alg-9',
      topic: 'Функции',
      difficulty: 'easy',
      question: 'Функция задана формулой y = 3x - 2. Найди y, если x = 4.',
      options: ['10', '14', '5', '12'],
      correct: 0,
      steps: [
        'Подставляем x = 4 вместо буквы x в формулу',
        'y = 3 · 4 - 2',
        'y = 12 - 2 = 10'
      ],
      hintTitle: 'Как найти значение функции?',
      hintText: 'Просто замени x на данное число и посчитай как обычный пример!',
      visualType: 'func',
      visualParams: { formula: 'y = 3x - 2', x: 4, y: 10 }
    },
    {
      id: 'alg-10',
      topic: 'Функции',
      difficulty: 'medium',
      question: 'Принадлежит ли точка A(2; 7) графику функции y = 2x + 3?',
      options: ['Да, принадлежит', 'Нет, не принадлежит', 'Зависит от графика', 'Только при x = 0'],
      correct: 0,
      steps: [
        'У точки A(2; 7) первая координата x = 2, вторая y = 7',
        'Подставим x = 2 в формулу: y = 2 · 2 + 3 = 7',
        '7 = 7, равенство верное → точка принадлежит графику!'
      ],
      hintTitle: 'Проверка точки (x; y)',
      hintText: 'Первое число в скобках — это всегда x, второе — y. Подставь x и проверь, сойдётся ли y!',
      visualType: 'func',
      visualParams: { formula: 'y = 2x + 3', x: 2, y: 7 }
    },
    {
      id: 'alg-11',
      topic: 'Функции',
      difficulty: 'medium',
      question: 'В какой точке график функции y = 4x - 8 пересекает ось Y?',
      options: ['(0; -8)', '(2; 0)', '(-8; 0)', '(0; 4)'],
      correct: 0,
      steps: [
        'На оси Y координата x всегда равна 0',
        'Подставляем x = 0: y = 4 · 0 - 8 = -8',
        'Точка пересечения: (0; -8)'
      ],
      hintTitle: 'Пересечение с осью Y',
      hintText: 'Запомни лайфхак: чтобы найти пересечение с осью Y, просто обнули x (подставь x = 0). Остаётся свободное число b!',
      visualType: 'graph',
      visualParams: { k: 4, b: -8 }
    },
    {
      id: 'alg-12',
      topic: 'Функции',
      difficulty: 'easy',
      question: 'Как называется график линейной функции y = kx + b?',
      options: ['Прямая линия', 'Парабола', 'Окружность', 'Ломаная'],
      correct: 0,
      steps: [
        'Слово «ЛИНЕЙНАЯ» происходит от слова «линия»',
        'Графиком всегда является прямая, для её построения достаточно 2 точек.'
      ],
      hintTitle: 'График y = kx + b',
      hintText: 'Линейная функция → прямая ЛИНИЯ. Достаточно найти всего 2 точки и приложить линейку!',
      visualType: 'graph',
      visualParams: { k: 1, b: 1 }
    }
  ],

  // Билеты по Геометрии (Атанасян, 7 класс, всё 1-е полугодие: от отрезков до треугольников)
  geometryTickets: [
    {
      ticketNumber: 1,
      title: 'Билет №1: Отрезки, лучи и измерение углов',
      questions: [
        {
          id: 'geo-1-0',
          topic: 'Отрезки (Средний)',
          question: 'Отрезок AB = 28 см. Точка C лежит на нём так, что AC на 6 см длиннее CB. Найди длину AC (в см).',
          inputAnswer: '17',
          unit: 'см',
          options: ['17', '11', '22', '14'],
          correct: 0,
          svgType: 'segment_sum',
          svgParams: { a: 'x+6', b: 'x', total: 28 },
          steps: [
            { left: 'Обозначим CB = x, тогда x + (x + 6) = 28 → 2x =', ans: '28-6', altAns: '-6+28' },
            { left: 'Посчитай: 28 - 6 =', ans: '22' },
            { left: 'CB = 22 : 2 =', ans: '11' },
            { left: 'Тогда AC = 11 + 6 =', ans: '17' }
          ],
          hintTitle: 'Задача на отрезки (7 класс)',
          hintText: 'Меньший отрезок CB — это x, больший AC — это x + 6. Вместе они дают 28 см!'
        },
        {
          id: 'geo-1-0b',
          topic: 'Смежные углы (Средний)',
          question: 'Один из смежных углов в 3 раза больше другого. Найди МЕНЬШИЙ угол (в градусах).',
          inputAnswer: '45',
          unit: '°',
          options: ['45°', '135°', '60°', '30°'],
          correct: 0,
          svgType: 'adjacent_angles',
          svgParams: { angle1: '3x', angle2: 'x' },
          steps: [
            { left: 'Сумма смежных углов: x + 3x = 180 → 4x =', ans: '180' },
            { left: 'Меньший угол x = 180 : 4 =', ans: '45' }
          ],
          hintTitle: 'Смежные углы через x',
          hintText: 'Меньший угол — x, больший — 3x. Вместе смежные углы всегда 180°!'
        },
        {
          id: 'geo-1-1',
          topic: 'Смежные углы',
          question: 'Один из смежных углов равен 65°. Чему равен второй смежный угол (в градусах)?',
          inputAnswer: '115',
          unit: '°',
          options: ['115°', '65°', '25°', '90°'],
          correct: 0,
          svgType: 'adjacent_angles',
          svgParams: { angle1: 65, angle2: '?' },
          hintTitle: 'Теорема о смежных углах',
          hintText: 'Сумма смежных углов ВСЕГДА равна 180° (они вместе образуют прямую линию). Значит: 180 - 65 = 115.'
        },
        {
          id: 'geo-1-2',
          topic: 'Вертикальные углы',
          question: 'При пересечении двух прямых один из углов равен 42°. Чему равен вертикальный ему угол (в градусах)?',
          inputAnswer: '42',
          unit: '°',
          options: ['42°', '138°', '48°', '90°'],
          correct: 0,
          svgType: 'vertical_angles',
          svgParams: { angle1: 42 },
          hintTitle: 'Свойство вертикальных углов',
          hintText: 'Вертикальные углы (смотрят друг на друга как бантик) ВСЕГДА равны! Если один 42°, то и противоположный 42°.'
        },
        {
          id: 'geo-1-3',
          topic: 'Биссектриса угла',
          question: 'Луч OC — биссектриса угла AOB. Угол AOB = 84°. Чему равен угол AOC (в градусах)?',
          inputAnswer: '42',
          unit: '°',
          options: ['42°', '84°', '168°', '21°'],
          correct: 0,
          svgType: 'angle_bisector',
          svgParams: { total: 84 },
          hintTitle: 'Что такое биссектриса?',
          hintText: 'Биссектриса — это луч, который делит угол ровно ПОПОЛАМ: 84 : 2 = 42.'
        },
        {
          id: 'geo-1-4',
          topic: 'Перпендикулярные прямые',
          question: 'Две прямые пересекаются под прямым углом. Сколько градусов составляет каждый угол?',
          inputAnswer: '90',
          unit: '°',
          options: ['90°', '180°', '45°', '60°'],
          correct: 0,
          hintTitle: 'Прямой угол',
          hintText: 'Перпендикулярные прямые образуют четыре прямых угла, каждый по 90°.'
        }
      ]
    },
    {
      ticketNumber: 2,
      title: 'Билет №2: Признаки равенства треугольников',
      questions: [
        {
          id: 'geo-2-1',
          topic: '1-й признак равенства',
          question: 'В треугольниках ABC и DEF: AB = DE, AC = DF, а угол A равен углу D. По какому признаку они равны?',
          options: ['По 1-му признаку (две стороны и угол между ними)', 'По 2-му признаку (сторона и два угла)', 'По 3-му признаку (три стороны)', 'Они не равны'],
          correct: 0,
          svgType: 'tri_sas',
          svgParams: {},
          hintTitle: '1-й признак (СУС)',
          hintText: 'Сторона — Угол между ними — Сторона. Если две стороны и угол МЕЖДУ ними равны, треугольники равны!'
        },
        {
          id: 'geo-2-2',
          topic: '2-й признак равенства',
          question: 'Если сторона и два прилежащих к ней угла одного треугольника равны стороне и двум прилежащим углам другого, то треугольники равны. Это:',
          options: ['2-й признак равенства', '1-й признак равенства', '3-й признак равенства', 'Свойство равнобедренного треугольника'],
          correct: 0,
          hintTitle: '2-й признак (УСУ)',
          hintText: 'Угол — Сторона — Угол (два угла сидят на одной стороне). Это второй признак равенства треугольников.'
        },
        {
          id: 'geo-2-3',
          topic: '3-й признак равенства',
          question: 'У треугольников соответственно равны все три стороны: AB=MK, BC=KP, AC=MP. По какому признаку они равны?',
          options: ['По 3-му признаку (по трём сторонам)', 'По 1-му признаку', 'По 2-му признаку', 'Нельзя определить'],
          correct: 0,
          svgType: 'tri_sss',
          svgParams: {},
          hintTitle: '3-й признак (ССС)',
          hintText: 'Три стороны одного треугольника равны трём сторонам другого — это 3-й признак!'
        },
        {
          id: 'geo-2-4',
          topic: 'Медиана, биссектриса, высота',
          question: 'Отрезок, соединяющий вершину треугольника с СЕРЕДИНОЙ противоположной стороны — это:',
          options: ['Медиана', 'Биссектриса', 'Высота', 'Перпендикуляр'],
          correct: 0,
          hintTitle: 'Медиана = середина',
          hintText: 'Запомни: Медиана делит сторону пополам (идёт к середине). Биссектриса делит угол пополам. Высота падает под углом 90°.'
        }
      ]
    },
    {
      ticketNumber: 3,
      title: 'Билет №3: Равнобедренный и равносторонний треугольники',
      questions: [
        {
          id: 'geo-3-1',
          topic: 'Равнобедренный треугольник',
          question: 'В равнобедренном треугольнике угол при основании равен 50°. Чему равен второй угол при основании (в градусах)?',
          inputAnswer: '50',
          unit: '°',
          options: ['50°', '80°', '130°', '65°'],
          correct: 0,
          svgType: 'isosceles',
          svgParams: { baseAngle: 50 },
          hintTitle: 'Главное свойство равнобедренного треугольника',
          hintText: 'В равнобедренном треугольнике углы при основании ВСЕГДА равны! Поэтому второй угол тоже 50°.'
        },
        {
          id: 'geo-3-2',
          topic: 'Биссектриса к основанию',
          question: 'В равнобедренном треугольнике биссектриса, проведённая к ОСНОВАНИЮ, также является:',
          options: ['Медианой и высотой', 'Только стороной', 'Только смежным углом', 'Ничем больше'],
          correct: 0,
          svgType: 'isosceles_line',
          svgParams: {},
          hintTitle: 'Магия равнобедренного треугольника',
          hintText: 'Линия из вершины к основанию — это «3 в 1»: и биссектриса, и медиана, и высота (падает под 90° и делит основание пополам)!'
        },
        {
          id: 'geo-3-3',
          topic: 'Равносторонний треугольник',
          question: 'Периметр равностороннего треугольника равен 27 см. Чему равна каждая его сторона (в см)?',
          inputAnswer: '9',
          unit: 'см',
          options: ['9 см', '13.5 см', '6 см', '81 см'],
          correct: 0,
          svgType: 'equilateral',
          svgParams: { perimeter: 27 },
          hintTitle: 'Равносторонний треугольник',
          hintText: 'У равностороннего треугольника все 3 стороны равны. Делим периметр на 3: 27 : 3 = 9 см.'
        },
        {
          id: 'geo-3-4',
          topic: 'Равносторонний треугольник',
          question: 'Чему равен каждый угол в равностороннем треугольнике (в градусах)?',
          inputAnswer: '60',
          unit: '°',
          options: ['60°', '90°', '45°', '120°'],
          correct: 0,
          svgType: 'equilateral',
          svgParams: { showAngles: true },
          hintTitle: 'Углы равностороннего треугольника',
          hintText: 'Сумма всех углов треугольника 180°, а в равностороннем все 3 угла равны: 180 : 3 = 60°.'
        },
        {
          id: 'geo-3-5',
          topic: 'Периметр равнобедренного треугольника',
          question: 'Периметр равнобедренного треугольника равен 32 см, а основание — 12 см. Найди боковую сторону (в см).',
          inputAnswer: '10',
          unit: 'см',
          options: ['10 см', '20 см', '16 см', '6 см'],
          correct: 0,
          svgType: 'isosceles',
          svgParams: { baseAngle: '?' },
          steps: [
            { left: 'Вычтем основание из периметра: 2 · бок =', ans: '32-12', altAns: '-12+32' },
            { left: 'Посчитай: 32 - 12 =', ans: '20' },
            { left: 'Одна боковая сторона = 20 : 2 =', ans: '10' }
          ],
          hintTitle: 'Боковая сторона из периметра',
          hintText: 'У равнобедренного треугольника две боковые стороны равны: вычти основание и раздели на 2!'
        }
      ]
    },
    {
      ticketNumber: 4,
      title: 'Билет №4: Сложный уровень (контрольная 7 класса)',
      questions: [
        {
          id: 'geo-4-1',
          topic: 'Вертикальные и смежные углы (Сложный)',
          question: 'Сумма двух вертикальных углов равна 100°. Найди угол, СМЕЖНЫЙ с каждым из них (в градусах).',
          inputAnswer: '130',
          unit: '°',
          options: ['130°', '50°', '80°', '100°'],
          correct: 0,
          svgType: 'vertical_angles',
          svgParams: { angle1: 'x' },
          steps: [
            { left: 'Вертикальные углы равны, значит один угол = 100 : 2 =', ans: '50' },
            { left: 'Смежный с ним угол = 180 - 50 =', ans: '130' }
          ],
          hintTitle: 'Связка вертикальных и смежных',
          hintText: 'Сначала раздели 100° пополам (вертикальные равны!), а потом вычти из 180°!'
        },
        {
          id: 'geo-4-2',
          topic: 'Равнобедренный треугольник (Сложный)',
          question: 'Периметр равнобедренного треугольника 40 см, а боковая сторона в 2 раза больше основания. Найди основание (в см).',
          inputAnswer: '8',
          unit: 'см',
          options: ['8 см', '16 см', '10 см', '20 см'],
          correct: 0,
          svgType: 'isosceles',
          svgParams: { baseAngle: '2x' },
          steps: [
            { left: 'Основание x, боковые по 2x: x + 2x + 2x = 40 → сколько x?', ans: '5x', altAns: '5' },
            { left: 'Основание x = 40 : 5 =', ans: '8' }
          ],
          hintTitle: 'Периметр через x',
          hintText: 'Помни, что боковых сторон ДВЕ! Значит x + 2x + 2x = 5x.'
        },
        {
          id: 'geo-4-3',
          topic: 'Углы (Сложный)',
          question: 'Смежные углы отличаются на 40°. Найди БОЛЬШИЙ из этих углов (в градусах).',
          inputAnswer: '110',
          unit: '°',
          options: ['110°', '70°', '140°', '90°'],
          correct: 0,
          svgType: 'adjacent_angles',
          svgParams: { angle1: 'x+40', angle2: 'x' },
          steps: [
            { left: 'x + (x + 40) = 180 → 2x =', ans: '180-40', altAns: '-40+180' },
            { left: 'Посчитай: 180 - 40 =', ans: '140' },
            { left: 'Меньший угол x = 140 : 2 =', ans: '70' },
            { left: 'Больший угол = 70 + 40 =', ans: '110' }
          ],
          hintTitle: 'Разность смежных углов',
          hintText: 'Меньший угол — x, больший — x + 40. Сумма равна 180°!'
        },
        {
          id: 'geo-4-4',
          topic: 'Медиана и биссектриса (Сложный)',
          question: 'В равнобедренном треугольнике ABC (AB = BC) к основанию AC проведена биссектриса BK. Периметр ABC = 36 см, AK = 5 см. Найди сторону AB (в см).',
          inputAnswer: '13',
          unit: 'см',
          options: ['13 см', '26 см', '15.5 см', '10 см'],
          correct: 0,
          svgType: 'isosceles_line',
          svgParams: {},
          steps: [
            { left: 'BK к основанию — ещё и медиана, значит AC = 5 · 2 =', ans: '10' },
            { left: 'Вычтем основание AC из периметра: 2·AB = 36 - 10 =', ans: '26' },
            { left: 'Боковая сторона AB = 26 : 2 =', ans: '13' }
          ],
          hintTitle: 'Свойство биссектрисы к основанию',
          hintText: 'Биссектриса к основанию делит его пополам! Значит всё основание AC = 5 + 5 = 10 см.'
        }
      ]
    }
  ],

  // Сектора для режима "Уровень 3: Захват Королевства" (задачи на доказательство и рассуждение!)
  kingdomSectors: [
    {
      id: 'sec-1',
      name: 'Долина Смежных Углов',
      subject: 'geometry',
      reward: 60,
      icon: '📐',
      proofTask: {
        topic: 'Доказательство: смежные углы',
        question: 'Докажи: если два смежных угла равны между собой, то оба они прямые (по 90°). Проговори или напиши рассуждение!',
        criteria: [
          { label: 'Сумма смежных углов равна 180°', keywords: ['180', 'сумма'] },
          { label: 'Углы равны между собой', keywords: ['равны', 'одинаков', 'пополам'] },
          { label: '180 : 2 = 90° (прямые)', keywords: ['90', 'прям', 'раздел', 'подел'] }
        ],
        modelAnswer: 'Сумма смежных углов равна 180°. Так как они равны между собой, каждый из них равен 180° : 2 = 90°, значит оба угла прямые.'
      }
    },
    {
      id: 'sec-2',
      name: 'Лес 1-го Признака',
      subject: 'geometry',
      reward: 80,
      icon: '🌲',
      proofTask: {
        topic: 'Доказательство равенства треугольников',
        question: 'В треугольниках ABC и KMN: AB = KM, AC = KN, а ∠A = ∠K. Докажи, что треугольники равны.',
        criteria: [
          { label: 'Указаны две пары равных сторон (AB=KM, AC=KN)', keywords: ['сторон', 'ab', 'km', 'ac', 'kn', 'две'] },
          { label: 'Указан равный угол МЕЖДУ ними (∠A = ∠K)', keywords: ['угол', 'углы', 'между', 'a', 'k'] },
          { label: 'Вывод: по 1-му признаку равенства', keywords: ['перв', '1', 'признак'] }
        ],
        modelAnswer: 'Так как две стороны AB = KM и AC = KN и угол между ними (∠A = ∠K) одного треугольника равны двум сторонам и углу между ними другого, треугольники равны по 1-му признаку.'
      }
    },
    {
      id: 'sec-3',
      name: 'Крепость Уравнений',
      subject: 'algebra',
      reward: 85,
      icon: '🏰',
      proofTask: {
        topic: 'Текстовая задача на уравнение',
        question: 'В первом ящике в 3 раза больше яблок, чем во втором. Всего в двух ящиках 48 кг. Объясни, как составить уравнение и сколько кг во втором ящике.',
        criteria: [
          { label: 'Обозначили меньшее за x (второй ящик)', keywords: ['x', 'икс', 'второй', 'меньш'] },
          { label: 'Первый ящик — 3x, вместе x + 3x = 48 (4x = 48)', keywords: ['3x', '3икс', '4x', '48', 'слож'] },
          { label: 'Ответ: во втором ящике 12 кг', keywords: ['12'] }
        ],
        modelAnswer: 'Пусть во втором ящике x кг, тогда в первом 3x кг. Всего x + 3x = 48, то есть 4x = 48. Отсюда x = 48 : 4 = 12 кг.'
      }
    },
    {
      id: 'sec-4',
      name: 'Цитадель Равнобедренных',
      subject: 'geometry',
      reward: 100,
      icon: '👑',
      proofTask: {
        topic: 'Доказательство: равнобедренный треугольник',
        question: 'В равнобедренном треугольнике ABC (AB = BC) к основанию AC проведена медиана BM. Докажи, что треугольники ABM и CBM равны.',
        criteria: [
          { label: 'AB = BC (боковые стороны равнобедренного)', keywords: ['ab', 'bc', 'бок', 'равнобедр'] },
          { label: 'AM = MC (так как BM — медиана к середине)', keywords: ['медиан', 'пополам', 'середин', 'am', 'mc'] },
          { label: 'BM — общая сторона (равны по 3-му признаку)', keywords: ['общ', 'трет', '3', 'признак', 'трём', 'трем'] }
        ],
        modelAnswer: 'AB = BC как боковые стороны равнобедренного треугольника, AM = MC так как BM медиана, и BM — общая сторона. Значит △ABM = △CBM по 3-му признаку (по трём сторонам).'
      }
    }
  ]
};

// Генератор уникальных задач по Алгебре 7 класс (чтобы задания не повторялись)
window.generateAlgebraPool = function (count = 8) {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const sup = (n) => String(n).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)] || c).join('');
  const uniqueOpts = (correctStr, candidates) => {
    const set = new Set([correctStr]);
    for (const c of candidates) {
      if (set.size >= 4) break;
      if (c !== correctStr) set.add(c);
    }
    let bump = 1;
    while (set.size < 4) {
      set.add(`${correctStr} (${bump++})`);
    }
    return Array.from(set);
  };

  const makers = [
    // 1. Степени
    () => {
      const a = rand(2, 6);
      const b = rand(2, 5);
      const c = rand(1, a + b - 1);
      const res = a + b - c;
      const ans = `x${sup(res)}`;
      return {
        id: 'gen-pow-' + Math.random(),
        topic: 'Выражения и степени',
        difficulty: 'easy',
        question: `Упрости: x${sup(a)} · x${sup(b)} : x${sup(c)}`,
        options: uniqueOpts(ans, [`x${sup(a + b + c)}`, `x${sup(Math.max(1, res + 2))}`, `x${sup(Math.max(1, a * b - c))}`, `x${sup(res + 1)}`]),
        correct: 0,
        steps: [
          `При умножении степени складываются: ${a} + ${b} = ${a + b}`,
          `При делении степени вычитаются: ${a + b} - ${c} = ${res}`,
          `Ответ: ${ans}`
        ],
        hintTitle: 'Свойства степеней',
        hintText: 'Умножение оснований → показатели «+». Деление оснований → показатели «-».',
        visualType: 'power'
      };
    },
    // 2. Подобные слагаемые
    () => {
      const a = rand(3, 9);
      const b = rand(1, a - 1);
      const c = rand(2, 8);
      const res = a - b + c;
      const ans = `${res}x`;
      return {
        id: 'gen-terms-' + Math.random(),
        topic: 'Выражения и степени',
        difficulty: 'easy',
        question: `Упрости: ${a}x - ${b}x + ${c}x`,
        options: uniqueOpts(ans, [`${a + b + c}x`, `${res + 2}x`, `${Math.max(1, res - 2)}x`, `${res}x²`]),
        correct: 0,
        steps: [
          `Считаем числа перед x: ${a} - ${b} + ${c}`,
          `${a} - ${b} = ${a - b}`,
          `${a - b} + ${c} = ${res} → ${ans}`
        ],
        inputAnswer: ans,
        hintTitle: 'Приведение подобных',
        hintText: 'Складывай и вычитай только числа перед x, сама буква не меняется!',
        visualType: 'terms'
      };
    },
    // 3. Числовые выражения и порядок действий
    () => {
      const a = rand(2, 5);
      const b = rand(2, 4);
      const c = rand(3, 9);
      const val = a * a + b * c;
      return {
        id: 'gen-num-' + Math.random(),
        topic: 'Выражения и степени',
        difficulty: 'easy',
        question: `Вычисли: ${a}² + ${b} · ${c}`,
        options: uniqueOpts(`${val}`, [`${a * 2 + b * c}`, `${val + 4}`, `${val - 3}`, `${(a * a + b) * c}`]),
        correct: 0,
        inputAnswer: `${val}`,
        steps: [
          `Сначала возводим в степень: ${a}² = ${a * a}`,
          `Потом умножение: ${b} · ${c} = ${b * c}`,
          `Складываем: ${a * a} + ${b * c} = ${val}`
        ],
        hintTitle: 'Порядок действий',
        hintText: 'Сначала степень, потом умножение/деление, и только потом сложение/вычитание.',
        visualType: 'power'
      };
    },
    // 4. Линейное уравнение ax - b = c (с пошаговым конструктором!)
    () => {
      const x = rand(2, 9);
      const a = rand(2, 6);
      const b = rand(3, 12);
      const right = a * x - b;
      const ans = `x = ${x}`;
      return {
        id: 'gen-eq1-' + Math.random(),
        topic: 'Линейные уравнения',
        difficulty: 'easy',
        question: `Реши уравнение: ${a}x - ${b} = ${right}`,
        options: uniqueOpts(ans, [`x = ${x + 1}`, `x = ${Math.max(1, x - 2)}`, `x = -${x}`, `x = ${x + 3}`]),
        correct: 0,
        inputAnswer: `${x}`,
        equationSteps: [
          { prompt: `Шаг 1: Перенеси -${b} вправо со сменой знака. Запиши выражение справа: ${a}x = ?`, ans: `${right}+${b}`, altAns: `${b}+${right}`, placeholder: 'a+b' },
          { prompt: `Шаг 2: Посчитай теперь: ${right} + ${b} = ?`, ans: `${a * x}`, placeholder: '?' },
          { prompt: `Шаг 3: Найди x = ${a * x} : ${a} = ?`, ans: `${x}`, placeholder: 'x = ?' }
        ],
        steps: [
          { left: `Перенеси -${b} вправо: ${a}x =`, ans: `${right}+${b}`, altAns: `${b}+${right}` },
          { left: `Посчитай теперь: ${right} + ${b} =`, ans: `${a * x}` },
          { left: `Найди x = ${a * x} : ${a} =`, ans: `${x}` }
        ],
        hintTitle: 'Перенос через «=»',
        hintText: 'Когда число перепрыгивает через «=», его знак меняется на противоположный.',
        visualType: 'equation'
      };
    },
    // 5. Уравнение со скобками k(x + b) = m
    () => {
      const x = rand(2, 7);
      const k = rand(2, 5);
      const b = rand(1, 6);
      const m = k * (x + b);
      return {
        id: 'gen-eq-brk-' + Math.random(),
        topic: 'Линейные уравнения',
        difficulty: 'medium',
        question: `Реши уравнение: ${k}(x + ${b}) = ${m}`,
        options: uniqueOpts(`x = ${x}`, [`x = ${x + b}`, `x = ${x + 2}`, `x = ${m - b}`, `x = ${x + 1}`]),
        correct: 0,
        inputAnswer: `${x}`,
        equationSteps: [
          { prompt: `Шаг 1: Раскрой скобки: ${k}x + ? = ${m}`, ans: `${k * b}`, placeholder: '?' },
          { prompt: `Шаг 2: Перенеси +${k * b} вправо и посчитай: ${k}x = ${m} - ${k * b} = ?`, ans: `${k * x}`, placeholder: '?' },
          { prompt: `Шаг 3: Найди x = ${k * x} : ${k} = ?`, ans: `${x}`, placeholder: 'x = ?' }
        ],
        steps: [
          `Раскрываем скобки: ${k}x + ${k * b} = ${m}`,
          `Переносим +${k * b} вправо со знаком «-»: ${k}x = ${m - k * b}`,
          `x = ${k * x} : ${k} = ${x}`
        ],
        hintTitle: 'Уравнение со скобками',
        hintText: 'Умножь число перед скобкой на x и на число внутри, а затем перенеси известное вправо.',
        visualType: 'brackets'
      };
    },
    // 6. Уравнение с x с обеих сторон
    () => {
      const x = rand(2, 8);
      const c = rand(2, 4);
      const a = c + rand(2, 4);
      const b = rand(1, 9);
      const d = (a - c) * x - b;
      const ans = `x = ${x}`;
      return {
        id: 'gen-eq2-' + Math.random(),
        topic: 'Линейные уравнения',
        difficulty: 'medium',
        question: `Реши уравнение: ${a}x - ${b} = ${c}x + ${d}`,
        options: uniqueOpts(ans, [`x = ${x + 2}`, `x = ${Math.max(1, x - 1)}`, `x = -${x}`, `x = ${x + 4}`]),
        correct: 0,
        inputAnswer: `${x}`,
        equationSteps: [
          { prompt: `Шаг 1: Собери иксы слева (${a}x - ${c}x). Сколько x получится?`, ans: `${a - c}x`, altAns: `${a - c}`, placeholder: '?x' },
          { prompt: `Шаг 2: Перенеси -${b} вправо со знаком «+»: ${d} + ${b} = ?`, ans: `${d + b}`, placeholder: '?' },
          { prompt: `Шаг 3: Найди x = ${d + b} : ${a - c} = ?`, ans: `${x}`, placeholder: 'x = ?' }
        ],
        steps: [
          `Иксы влево, числа вправо: ${a}x - ${c}x = ${d} + ${b}`,
          `${a - c}x = ${d + b}`,
          `x = ${d + b} : ${a - c} = ${x}`
        ],
        hintTitle: 'Сортировка в уравнении',
        hintText: 'Собирай слагаемые с x слева от «=», а обычные числа справа. Знак при переносе меняется!',
        visualType: 'equation'
      };
    },
    // 7. Функции: найти y по x
    () => {
      const k = rand(2, 6);
      const b = rand(1, 9);
      const x = rand(2, 6);
      const y = k * x - b;
      const ans = `${y}`;
      return {
        id: 'gen-fn-' + Math.random(),
        topic: 'Функции',
        difficulty: 'easy',
        question: `Функция y = ${k}x - ${b}. Найди y при x = ${x}.`,
        options: uniqueOpts(ans, [`${y + k}`, `${y - 2}`, `${k * x + b}`, `${y + 3}`]),
        correct: 0,
        inputAnswer: ans,
        steps: [
          `Подставляем x = ${x} в формулу`,
          `y = ${k} · ${x} - ${b} = ${k * x} - ${b}`,
          `y = ${y}`
        ],
        hintTitle: 'Значение функции',
        hintText: 'Просто замени букву x на число и посчитай как обычный пример.',
        visualType: 'func',
        visualParams: { k, b: -b }
      };
    },
    // 8. Функции: найти x по y (обратная задача!)
    () => {
      const k = rand(2, 5);
      const b = rand(1, 8);
      const x = rand(2, 7);
      const y = k * x + b;
      return {
        id: 'gen-fn-x-' + Math.random(),
        topic: 'Функции',
        difficulty: 'medium',
        question: `Функция y = ${k}x + ${b}. При каком x значение y равно ${y}?`,
        options: uniqueOpts(`${x}`, [`${x + 2}`, `${Math.max(1, x - 1)}`, `${y}`, `${x + 4}`]),
        correct: 0,
        inputAnswer: `${x}`,
        steps: [
          `Подставляем y = ${y} в формулу: ${k}x + ${b} = ${y}`,
          `Переносим +${b} вправо: ${k}x = ${y - b}`,
          `x = ${y - b} : ${k} = ${x}`
        ],
        hintTitle: 'Нахождение аргумента x',
        hintText: 'Подставь число вместо y — и у тебя получится обычное линейное уравнение!',
        visualType: 'func',
        visualParams: { k, b }
      };
    },
    // 9. Сложность MEDIUM: уравнение ax + b = c (может быть отрицательный корень!)
    () => {
      const x = -rand(2, 6);
      const a = rand(2, 5);
      const b = rand(4, 15);
      const right = a * x + b;
      return {
        id: 'gen-eq-neg-' + Math.random(),
        topic: 'Линейные уравнения (Средний)',
        difficulty: 'medium',
        question: `Реши уравнение: ${a}x + ${b} = ${right}`,
        options: uniqueOpts(`x = ${x}`, [`x = ${-x}`, `x = ${x - 2}`, `x = ${x + 3}`, `x = ${right - b}`]),
        correct: 0,
        inputAnswer: `${x}`,
        equationSteps: [
          { prompt: `Шаг 1: Перенеси +${b} вправо со сменой знака. Запиши выражение: ${a}x = ?`, ans: `${right}-${b}`, altAns: `-${b}+${right}`, placeholder: 'a-b' },
          { prompt: `Шаг 2: Посчитай теперь: ${right} - ${b} = ?`, ans: `${a * x}`, placeholder: '?' },
          { prompt: `Шаг 3: Найди x = ${a * x} : ${a} = ?`, ans: `${x}`, placeholder: 'x = ?' }
        ],
        steps: [
          { left: `Перенеси +${b} вправо: ${a}x =`, ans: `${right}-${b}`, altAns: `-${b}+${right}` },
          { left: `Посчитай теперь: ${right} - ${b} =`, ans: `${a * x}` },
          { left: `Найди x = ${a * x} : ${a} =`, ans: `${x}` }
        ],
        hintTitle: 'Перенос + числа и отрицательный ответ',
        hintText: 'Плюс при переносе через «=» становится минусом! А если делишь минус на плюс, ответ с минусом.',
        visualType: 'equation'
      };
    },
    // 10. Сложность HARD: линейная функция с отрицательным k
    () => {
      const k = rand(2, 5);
      const b = rand(3, 12);
      const x = rand(2, 6);
      const y = -k * x + b;
      return {
        id: 'gen-fn-hard-' + Math.random(),
        topic: 'Функции (Сложный)',
        difficulty: 'hard',
        question: `Функция y = -${k}x + ${b}. Найди y при x = ${x}.`,
        options: uniqueOpts(`${y}`, [`${k * x + b}`, `${-y}`, `${y - 3}`, `${y + 4}`]),
        correct: 0,
        inputAnswer: `${y}`,
        steps: [
          { left: `Умножь -${k} · ${x} =`, ans: `${-k * x}` },
          { left: `Посчитай теперь: ${-k * x} + ${b} =`, ans: `${y}` }
        ],
        hintTitle: 'Отрицательный коэффициент k',
        hintText: 'Сначала умножь отрицательное число на x, а потом прибавь b!',
        visualType: 'func',
        visualParams: { k: -k, b }
      };
    }
  ];

  const result = [];
  for (let i = 0; i < count; i++) {
    const maker = makers[i % makers.length];
    result.push(maker());
  }
  return result.sort(() => Math.random() - 0.5);
};

// Генератор уникальных задач по Геометрии 7 класс (разные сложности: от простых углов до задач с x)
window.generateGeometryPool = function (count = 6) {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const makers = [
    // Лёгкий: смежные углы
    () => {
      const a = rand(25, 145);
      const b = 180 - a;
      return {
        id: 'gen-geo-adj-' + Math.random(),
        topic: 'Смежные углы (Лёгкий)',
        question: `Один из смежных углов равен ${a}°. Найди второй смежный угол (в градусах).`,
        inputAnswer: `${b}`,
        unit: '°',
        svgType: 'adjacent_angles',
        svgParams: { angle1: a },
        steps: [
          { left: 'Сумма смежных = 180°, значит: 180 - ' + a + ' =', ans: `${b}` }
        ],
        hintTitle: 'Смежные углы',
        hintText: 'Сумма смежных углов всегда 180°. Вычти известный угол из 180!'
      };
    },
    // Средний: отрезок с разностью (7 класс)
    () => {
      const cb = rand(5, 14);
      const diff = rand(4, 10);
      const ac = cb + diff;
      const ab = ac + cb;
      return {
        id: 'gen-geo-seg-' + Math.random(),
        topic: 'Отрезки (Средний)',
        question: `Отрезок AB = ${ab} см. Точка C делит его так, что AC на ${diff} см больше CB. Найди AC (в см).`,
        inputAnswer: `${ac}`,
        unit: 'см',
        svgType: 'segment_sum',
        svgParams: { a: `x+${diff}`, b: 'x', total: ab },
        steps: [
          { left: `x + (x + ${diff}) = ${ab} → 2x =`, ans: `${ab}-${diff}`, altAns: `-${diff}+${ab}` },
          { left: `Посчитай: ${ab} - ${diff} =`, ans: `${2 * cb}` },
          { left: `CB = ${2 * cb} : 2 =`, ans: `${cb}` },
          { left: `AC = ${cb} + ${diff} =`, ans: `${ac}` }
        ],
        hintTitle: 'Отрезок через x',
        hintText: `Меньшая часть x, большая x + ${diff}. Вместе они равны ${ab}.`
      };
    },
    // Средний: периметр равнобедренного треугольника
    () => {
      const side = rand(6, 15);
      const base = rand(4, side * 2 - 2);
      const p = side * 2 + base;
      return {
        id: 'gen-geo-iso-' + Math.random(),
        topic: 'Равнобедренный треугольник (Средний)',
        question: `Периметр равнобедренного треугольника ${p} см, а основание ${base} см. Найди боковую сторону (в см).`,
        inputAnswer: `${side}`,
        unit: 'см',
        svgType: 'isosceles',
        svgParams: { baseAngle: '?' },
        steps: [
          { left: `Две боковые стороны = ${p} - ${base} =`, ans: `${p - base}` },
          { left: `Одна боковая сторона = ${p - base} : 2 =`, ans: `${side}` }
        ],
        hintTitle: 'Периметр равнобедренного',
        hintText: 'У равнобедренного треугольника две боковые стороны равны!'
      };
    },
    // Сложный: сумма двух вертикальных и смежный с ними
    () => {
      const v = rand(25, 80);
      const sumV = v * 2;
      const adj = 180 - v;
      return {
        id: 'gen-geo-vert-' + Math.random(),
        topic: 'Вертикальные и смежные углы (Сложный)',
        question: `Сумма двух вертикальных углов равна ${sumV}°. Найди угол, СМЕЖНЫЙ с каждым из них (в градусах).`,
        inputAnswer: `${adj}`,
        unit: '°',
        svgType: 'vertical_angles',
        svgParams: { angle1: 'x' },
        steps: [
          { left: `Один вертикальный угол = ${sumV} : 2 =`, ans: `${v}` },
          { left: `Смежный с ним угол = 180 - ${v} =`, ans: `${adj}` }
        ],
        hintTitle: 'Вертикальные + смежные',
        hintText: 'Вертикальные углы равны (делим сумму на 2), а затем вычитаем из 180°!'
      };
    },
    // Сложный: смежные углы отличаются на K градусов
    () => {
      const small = rand(25, 75);
      const diff = 180 - 2 * small;
      const big = small + diff;
      return {
        id: 'gen-geo-adj-diff-' + Math.random(),
        topic: 'Смежные углы (Сложный)',
        question: `Один из смежных углов на ${diff}° больше другого. Найди БОЛЬШИЙ угол (в градусах).`,
        inputAnswer: `${big}`,
        unit: '°',
        svgType: 'adjacent_angles',
        svgParams: { angle1: `x+${diff}`, angle2: 'x' },
        steps: [
          { left: `2x =`, ans: `180-${diff}`, altAns: `-${diff}+180` },
          { left: `180 - ${diff} =`, ans: `${2 * small}` },
          { left: `Меньший x = ${2 * small} : 2 =`, ans: `${small}` },
          { left: `Больший = ${small} + ${diff} =`, ans: `${big}` }
        ],
        hintTitle: 'Разность смежных углов',
        hintText: `Меньший угол x, больший x + ${diff}. В сумме 180°!`
      };
    }
  ];

  const res = [];
  for (let i = 0; i < count; i++) {
    res.push(makers[i % makers.length]());
  }
  return res.sort(() => Math.random() - 0.5);
};
