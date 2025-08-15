
        let currentSection = 'learn';
        let currentTestQuestion = 0;
        let testScore = 0;
        let testAnswers = [];

        const testQuestions = [
            {
                question: "Что такое алгоритм k ближайших соседей?",
                options: [
                    "Алгоритм сортировки массивов",
                    "Алгоритм классификации и регрессии на основе ближайших соседей",
                    "Алгоритм поиска в графах",
                    "Алгоритм шифрования данных"
                ],
                correct: 1,
                explanation: "Алгоритм k ближайших соседей используется для классификации (распределение по категориям) и регрессии (прогнозирование чисел) на основе анализа k ближайших соседей."
            },
            {
                question: "Как вычисляется расстояние между двумя точками в алгоритме k ближайших соседей?",
                options: [
                    "По формуле Пифагора (евклидово расстояние)",
                    "Простым вычитанием координат",
                    "По формуле косинусного сходства",
                    "Через логарифмическую функцию"
                ],
                correct: 0,
                explanation: "Расстояние вычисляется по формуле Пифагора: √((x₁-x₂)² + (y₁-y₂)² + ... + (n₁-n₂)²). Это работает для любого количества признаков."
            },
            {
                question: "В чем разница между классификацией и регрессией?",
                options: [
                    "Нет разницы, это одно и то же",
                    "Классификация - распределение по категориям, регрессия - прогнозирование чисел",
                    "Классификация работает с числами, регрессия - с категориями",
                    "Регрессия используется только для текстов"
                ],
                correct: 1,
                explanation: "Классификация определяет категорию объекта (апельсин или грейпфрут), а регрессия прогнозирует числовое значение (количество буханок хлеба)."
            },
            {
                question: "Что происходит в процессе извлечения признаков?",
                options: [
                    "Удаление лишних данных из базы",
                    "Преобразование объектов в числовые векторы для сравнения",
                    "Создание графиков и диаграмм",
                    "Сжатие файлов данных"
                ],
                correct: 1,
                explanation: "Извлечение признаков - это преобразование объектов (фруктов, пользователей) в массивы чисел, которые можно сравнивать математически."
            },
            {
                question: "Какое значение k лучше выбрать для алгоритма k ближайших соседей?",
                options: [
                    "Всегда k=1 для максимальной точности",
                    "k должно быть равно количеству всех данных",
                    "Оптимальное k зависит от задачи и объема данных",
                    "k всегда должно быть четным числом"
                ],
                correct: 2,
                explanation: "Выбор k зависит от конкретной задачи. Слишком малое k чувствительно к шуму, слишком большое теряет локальность. Обычно выбирают нечетное число от 3 до 20."
            },
            {
                question: "В каких областях применяется алгоритм k ближайших соседей?",
                options: [
                    "Только в рекомендательных системах",
                    "OCR, спам-фильтры, рекомендации, медицина, распознавание изображений",
                    "Только для работы с текстами",
                    "Исключительно для финансовых прогнозов"
                ],
                correct: 1,
                explanation: "Алгоритм k ближайших соседей широко применяется: в OCR для распознавания текста, в спам-фильтрах, рекомендательных системах Netflix, медицинской диагностике, распознавании лиц и многих других областях."
            }
        ];

        // Данные для примера с пекарней
        const bakeryData = [
            { weather: 5, holiday: 1, sports: 0, bread: 300 },
            { weather: 3, holiday: 1, sports: 1, bread: 225 },
            { weather: 4, holiday: 0, sports: 1, bread: 200 },
            { weather: 4, holiday: 0, sports: 0, bread: 150 },
            { weather: 1, holiday: 1, sports: 0, bread: 75 },
            { weather: 2, holiday: 0, sports: 0, bread: 50 }
        ];

        function showSection(section) {
            // Убираем активные классы
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            document.querySelectorAll('.section').forEach(sec => {
                sec.classList.remove('active');
            });

            // Добавляем активные классы
            document.querySelector(`.nav-btn.${section}`).classList.add('active');
            document.getElementById(section).classList.add('active');

            currentSection = section;

            if (section === 'test') {
                startTest();
            } else if (section === 'learn') {
                initializeFruitGrid();
                initializeUserChart();
                initializeRegressionChart();
            }
        }

        // Grid-based fruit demo initialization
        function initializeFruitGrid() {
            const grid = document.getElementById('fruitGrid');
            if (!grid) return;
            grid.innerHTML = '';
            
            // Создаем сетку 8x10 (80 ячеек)
            for (let i = 0; i < 80; i++) {
                const cell = document.createElement('div');
                cell.className = 'fruit-cell';
                grid.appendChild(cell);
            }
            
            // Апельсины (оранжевые квадраты с грушами)
            const orangePositions = [12, 13, 21, 22, 23, 31, 32, 33, 34];
            orangePositions.forEach(pos => {
                if (grid.children[pos]) {
                    grid.children[pos].textContent = '🍐';
                    grid.children[pos].classList.add('orange');
                }
            });
            
            // Грейпфруты (красновато-розовые квадраты)
            const grapefruitPositions = [45, 54, 55, 56, 65, 66, 67, 68];
            grapefruitPositions.forEach(pos => {
                if (grid.children[pos]) {
                    grid.children[pos].textContent = '🟥';
                    grid.children[pos].classList.add('grapefruit');
                }
            });
            
            // Неизвестный фрукт (желтый квадрат с вопросом)
            if (grid.children[34]) {
                grid.children[34].textContent = '❓';
                grid.children[34].classList.add('mystery');
            }
        }

        // Grid-based classification
        function classifyFruitGrid() {
            const result = document.getElementById('fruitResult');
            result.style.display = 'block';
            result.innerHTML = `
                <h4>Результат классификации:</h4>
                <p><strong>Анализ 3 ближайших соседей:</strong></p>
                <ul>
                    <li>Сосед 1: 🍊 Апельсин (расстояние ≈ 1.4)</li>
                    <li>Сосед 2: 🍊 Апельсин (расстояние ≈ 2.0)</li>
                    <li>Сосед 3: 🟥Грейпфрут (расстояние ≈ 2.0)</li>
                </ul>
                <p><strong>Вывод:</strong> Среди 3 ближайших соседей два являются апельсинами, один грейпфрут, поэтому неизвестный фрукт классифицируется как <strong>🍊 АПЕЛЬСИН</strong>!</p>
            `;
        }

        function initializeFruitChart() {
            const chart = document.getElementById('fruitGrid');

            // Очищаем предыдущие точки
            const existingPoints = chart.querySelectorAll('.fruit-cell');
            existingPoints.forEach(point => point.remove());

            // Функция для преобразования координат в пиксели
            function toPixels(x, y) {
                return {
                    left: 50 + (x - 1) * 100,
                    bottom: 50 + (y - 1) * 100
                };
            }

            // Размещаем апельсины (9 точек)
            const oranges = [
                { x: 1, y: 3 }, { x: 1, y: 4 }, { x: 1, y: 5 },
                { x: 2, y: 3 }, { x: 2, y: 4 }, { x: 2, y: 5 },
                { x: 3, y: 3 }, { x: 3, y: 4 }, { x: 3, y: 5 }
            ];
            oranges.forEach(pos => {
                const point = document.createElement('div');
                point.className = 'fruit-cell orange';
                point.textContent = '🍊';
                const pixels = toPixels(pos.x, pos.y);
                point.style.left = pixels.left + 'px';
                point.style.bottom = pixels.bottom + 'px';
                chart.appendChild(point);
            });
            // Размещаем грейпфруты (8 точек)
            const grapefruits = [
                { x: 4, y: 1 }, { x: 4, y: 2 }, { x: 4, y: 3 }, { x: 4, y: 4 },
                { x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 }
            ];
            grapefruits.forEach(pos => {
                const point = document.createElement('div');
                point.className = 'fruit-cell grapefruit';
                point.textContent = '🍋';
                const pixels = toPixels(pos.x, pos.y);
                point.style.left = pixels.left + 'px';
                point.style.bottom = pixels.bottom + 'px';
                chart.appendChild(point);
            });
            // Размещаем неизвестный фрукт
            const mystery = { x: 3, y: 2 };
            const mysteryPoint = document.createElement('div');
            mysteryPoint.className = 'fruit-cell mystery';
            mysteryPoint.textContent = '❓';
            const mysteryPixels = toPixels(mystery.x, mystery.y);
            mysteryPoint.style.left = mysteryPixels.left + 'px';
            mysteryPoint.style.bottom = mysteryPixels.bottom + 'px';
            chart.appendChild(mysteryPoint);
        }

        function initializeUserChart() {
            const chart = document.getElementById('userChart');
            if (!chart) return;
            // Очищаем предыдущие элементы
            const existing = chart.querySelectorAll('.user-point, .distance-line');
            existing.forEach(el => el.remove());

            // Пользователи с их координатами (комедия, драма)
            const users = [
                { name: 'Приянка', comedy: 5, drama: 4, color: '#ff6b6b' },
                { name: 'Джастин', comedy: 4, drama: 5, color: '#4ecdc4' },
                { name: 'Джей-Си', comedy: 4, drama: 4, color: '#45b7d1' },
                { name: 'Джозеф', comedy: 5, drama: 3, color: '#96ceb4' },
                { name: 'Ланс', comedy: 3, drama: 5, color: '#feca57' },
                { name: 'Крис', comedy: 4, drama: 4, color: '#ff9ff3' },
                { name: 'Анна', comedy: 2, drama: 2, color: '#54a0ff' }
            ];

            users.forEach(user => {
                const point = document.createElement('div');
                point.className = 'user-point';
                point.textContent = user.name;
                point.style.backgroundColor = user.color;
                point.style.left = (40 + user.comedy * 80) + 'px';
                point.style.bottom = (40 + user.drama * 80) + 'px';
                chart.appendChild(point);
            });
        }

        function initializeRegressionChart() {
            const chart = document.getElementById('regressionChart');

            // Очищаем предыдущие точки
            const existing = chart.querySelectorAll('.data-point, .prediction-point');
            existing.forEach(el => el.remove());

            // Исторические данные (погода vs продажи)
            bakeryData.forEach(data => {
                const point = document.createElement('div');
                point.className = 'data-point';
                point.style.left = (30 + data.weather * 50) + 'px';
                point.style.bottom = (20 + data.bread * 0.7) + 'px';
                point.title = `Погода: ${data.weather}, Продажи: ${data.bread}`;
                chart.appendChild(point);
            });
        }

        function calculateUserDistance() {
            const priyanka = [
                parseInt(document.getElementById('priyanka_comedy').value),
                parseInt(document.getElementById('priyanka_drama').value),
                parseInt(document.getElementById('priyanka_action').value),
                parseInt(document.getElementById('priyanka_horror').value),
                parseInt(document.getElementById('priyanka_romance').value)
            ];

            const justin = [
                parseInt(document.getElementById('justin_comedy').value),
                parseInt(document.getElementById('justin_drama').value),
                parseInt(document.getElementById('justin_action').value),
                parseInt(document.getElementById('justin_horror').value),
                parseInt(document.getElementById('justin_romance').value)
            ];

            // Вычисляем евклидово расстояние
            let sum = 0;
            for (let i = 0; i < priyanka.length; i++) {
                sum += Math.pow(priyanka[i] - justin[i], 2);
            }
            const distance = Math.sqrt(sum);

            const result = document.getElementById('userDistanceResult');
            result.style.display = 'block';
            result.innerHTML = `
                <h4>📏 Результат вычисления расстояния:</h4>
                <p><strong>Приянка:</strong> [${priyanka.join(', ')}] (Комедия, Драма, Боевик, Ужасы, Мелодрама)</p>
                <p><strong>Джастин:</strong> [${justin.join(', ')}] (Комедия, Драма, Боевик, Ужасы, Мелодрама)</p>
                <p><strong>🧮 Формула Пифагора:</strong></p>
                <p>d = √[(${priyanka[0]}-${justin[0]})² + (${priyanka[1]}-${justin[1]})² + (${priyanka[2]}-${justin[2]})² + (${priyanka[3]}-${justin[3]})² + (${priyanka[4]}-${justin[4]})²]</p>
                <p>d = √[${Math.pow(priyanka[0] - justin[0], 2)} + ${Math.pow(priyanka[1] - justin[1], 2)} + ${Math.pow(priyanka[2] - justin[2], 2)} + ${Math.pow(priyanka[3] - justin[3], 2)} + ${Math.pow(priyanka[4] - justin[4], 2)}] = √${sum} = ${distance.toFixed(2)}</p>
                <p><strong>📊 Интерпретация:</strong> ${distance < 1 ? 'Очень похожие вкусы! 🎯' : distance < 2 ? 'Довольно похожи 👍' : distance < 3 ? 'Умеренное сходство 🤔' : 'Разные предпочтения 🤷‍♀️'}</p>
                <p><strong>💡 Вывод:</strong> ${distance < 2 ? 'Netflix порекомендует Приянке фильмы, которые нравятся Джастину!' : 'Нужно найти пользователей с меньшим расстоянием для лучших рекомендаций.'}</p>
            `;
        }

        function predictBread() {
            const todayWeather = parseInt(document.getElementById('weather').value);
            const todayHoliday = parseInt(document.getElementById('holiday').value);
            const todaySports = parseInt(document.getElementById('sports').value);

            const today = [todayWeather, todayHoliday, todaySports];

            // Вычисляем расстояния до всех исторических дней
            const distances = bakeryData.map((day, index) => {
                const dayVector = [day.weather, day.holiday, day.sports];
                let sum = 0;
                for (let i = 0; i < today.length; i++) {
                    sum += Math.pow(today[i] - dayVector[i], 2);
                }
                return {
                    distance: Math.sqrt(sum),
                    bread: day.bread,
                    data: day,
                    day: index + 1
                };
            });

            // Сортируем по расстоянию и берем 4 ближайших (k=4)
            distances.sort((a, b) => a.distance - b.distance);
            const nearest4 = distances.slice(0, 4);

            // Вычисляем среднее
            const avgBread = nearest4.reduce((sum, item) => sum + item.bread, 0) / 4;

            const result = document.getElementById('breadResult');
            result.style.display = 'block';
            result.innerHTML = `
                <h4>🔮 Результат прогнозирования (Регрессия):</h4>
                <p><strong>Сегодняшние условия:</strong> Погода=${todayWeather}, Праздник=${todayHoliday}, Спорт=${todaySports}</p>
                <p><strong>🧮 Вычисление расстояний:</strong></p>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr style="background: #f8f9fa;"><th style="border: 1px solid #ddd; padding: 5px;">День</th><th style="border: 1px solid #ddd; padding: 5px;">Условия</th><th style="border: 1px solid #ddd; padding: 5px;">Продажи</th><th style="border: 1px solid #ddd; padding: 5px;">Расстояние</th></tr>
                    ${distances.map(item =>
                `<tr><td style="border: 1px solid #ddd; padding: 5px;">День ${item.day}</td>
                        <td style="border: 1px solid #ddd; padding: 5px;">(${item.data.weather},${item.data.holiday},${item.data.sports})</td>
                        <td style="border: 1px solid #ddd; padding: 5px;">${item.bread}</td>
                        <td style="border: 1px solid #ddd; padding: 5px;">${item.distance.toFixed(2)}</td></tr>`
            ).join('')}
                </table>
                <p><strong>🥉 4 ближайших дня:</strong></p>
                <ul>
                    ${nearest4.map((item, index) =>
                `<li>День ${item.day}: ${item.bread} буханок (расстояние ${item.distance.toFixed(2)})</li>`
            ).join('')}
                </ul>
                <p><strong>📈 Прогноз:</strong> ≈${avgBread.toFixed(2)} буханок (k=4)</p>
            `;
        }

        function checkAnswer(button, isCorrect, questionId) {
            const question = testQuestions[currentTestQuestion];
            if (question.correct === question.options.indexOf(button.textContent)) {
                button.classList.add('correct');
                testScore++;
                testAnswers.push({ questionId: questionId, answer: button.textContent, correct: true });
            } else {
                button.classList.add('incorrect');
                testAnswers.push({ questionId: questionId, answer: button.textContent, correct: false });
            }
            currentTestQuestion++;
            updateProgressBar();
            if (currentTestQuestion < testQuestions.length) {
                showNextQuestion();
            } else {
                endTest();
            }
        }

        function updateProgressBar() {
            const progressBar = document.getElementById('progressBar');
            progressBar.style.width = `${(currentTestQuestion / testQuestions.length) * 100}%`;
        }

        function showNextQuestion() {
            const testContainer = document.getElementById('testContainer');
            const question = testQuestions[currentTestQuestion];
            testContainer.innerHTML = `
                <h3>Вопрос ${currentTestQuestion + 1}: ${question.question}</h3>
                <div class="question-options">
                    ${question.options.map((option, index) => `
                        <button class="option-btn" onclick="checkAnswer(this, ${index === question.correct}, '${currentTestQuestion}')">${option}</button>
                    `).join('')}
                </div>
                <div class="explanation" style="display: none;">
                    <h4>Объяснение:</h4>
                    <p>${question.explanation}</p>
                </div>
            `;
        }

        function startTest() {
            currentTestQuestion = 0;
            testScore = 0;
            testAnswers = [];
            updateProgressBar();
            showNextQuestion();
        }

        function endTest() {
            const testContainer = document.getElementById('testContainer');
            const resultCard = document.createElement('div');
            resultCard.className = 'result-card';
            resultCard.innerHTML = `
                <h3>Тест завершен!</h3>
                <p>Ваш результат: ${testScore} из ${testQuestions.length} правильных ответов.</p>
                <p>Посмотрите объяснения к некоторым вопросам, если хотите улучшить свои знания.</p>
                <button class="btn" onclick="showSection('practice')">Перейти к практике</button>
            `;
            testContainer.innerHTML = ''; // Очищаем текущий контейнер
            testContainer.appendChild(resultCard);
        }

        function findNearestUsers() {
            const users = [
                { name: 'Приянка', comedy: 5, drama: 4, color: '#ff6b6b' },
                { name: 'Джастин', comedy: 4, drama: 5, color: '#4ecdc4' },
                { name: 'Джей-Си', comedy: 4, drama: 4, color: '#45b7d1' },
                { name: 'Джозеф', comedy: 5, drama: 3, color: '#96ceb4' },
                { name: 'Ланс', comedy: 3, drama: 5, color: '#feca57' },
                { name: 'Крис', comedy: 4, drama: 4, color: '#ff9ff3' },
                { name: 'Анна', comedy: 2, drama: 2, color: '#54a0ff' }
            ];
            const priy = users.find(u => u.name === 'Приянка');
            const priyX = 40 + priy.comedy * 80;
            const priyY = 40 + priy.drama * 80;
            const distances = users.filter(u => u.name !== 'Приянка').map(u => {
                const dx = (priy.comedy - u.comedy) * 80;
                const dy = (priy.drama - u.drama) * 80;
                return {
                    name: u.name,
                    distance: Math.sqrt(dx * dx + dy * dy),
                    x: 40 + u.comedy * 80,
                    y: 40 + u.drama * 80,
                    color: u.color
                };
            }).sort((a, b) => a.distance - b.distance);
            const nearest5 = distances.slice(0, 5);
            const svg = document.getElementById('userLines');
            svg.innerHTML = '';
            nearest5.forEach(n => {
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', priyX);
                line.setAttribute('y1', priyY);
                line.setAttribute('x2', n.x);
                line.setAttribute('y2', n.y);
                line.setAttribute('stroke', n.color);
                line.setAttribute('stroke-width', '2');
                svg.appendChild(line);
            });
            const result = document.getElementById('neighborsResult');
            result.style.display = 'block';
            result.innerHTML = `<h4>👥 5 ближайших соседей Приянки:</h4><ol>${nearest5.map(n => `<li>${n.name} (расстояние ${(n.distance / 80).toFixed(2)})</li>`).join('')}</ol>`;
        }

        // Функция для отображения объяснения при наведении на кнопку
        document.querySelectorAll('.option-btn').forEach(button => {
            button.addEventListener('mouseover', () => {
                const explanation = button.nextElementSibling;
                if (explanation && explanation.classList.contains('explanation')) {
                    explanation.style.display = 'block';
                }
            });
            button.addEventListener('mouseout', () => {
                const explanation = button.nextElementSibling;
                if (explanation && explanation.classList.contains('explanation')) {
                    explanation.style.display = 'none';
                }
            });
        });

        // Вставляю реализацию switchTab из knn_practice_improved.html
        function switchTab(tabName) {
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
            document.getElementById(tabName).classList.add('active');
            event.target.classList.add('active');
        }
    