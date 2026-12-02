// Основная логика МатАрены 7
(() => {
  const STORAGE_KEY = 'matarena7_state_v1';
  const DAILY_TARGET_SEC = 20 * 60; // 20 минут в день на Алгебру и Геометрию
  const DAILY_PROB_SEC = 10 * 60;   // 10 минут в день на Вероятность

  const todayStr = () => new Date().toISOString().slice(0, 10);

  function loadState() {
    const fallback = {
      date: todayStr(),
      coins: 0,
      algSec: 0,
      geoSec: 0,
      probSec: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      passedTickets: [],
      capturedSectors: [],
      weakTopics: {},
      maxToken: '',
      maxChatId: '',
      soundOn: true,
      ownedSkins: ['🏎️', '🛸'],
      selectedCar: '🏎️',
      selectedShip: '🛸',
      streak: 0
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (parsed.date !== todayStr()) {
        // Новый день — сбрасываем дневные таймеры, но сохраняем монеты и прогресс
        parsed.date = todayStr();
        parsed.algSec = 0;
        parsed.geoSec = 0;
        parsed.probSec = 0;
      }
      return { ...fallback, ...parsed };
    } catch {
      return fallback;
    }
  }

  let state = loadState();
  let activeSubject = null; // 'algebra' | 'geometry' | null

  // Синтезатор звуков без внешних файлов
  let audioCtx = null;
  function playSound(type) {
    if (!state.soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      const now = audioCtx.currentTime;
      if (type === 'ok') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (type === 'laser') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(750, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.17);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.22);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.24);
      }
    } catch {
      // игнорируем, если браузер заблокировал звук
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateTopUI();
    if (window.AndroidBridge && window.AndroidBridge.updateDailyProgress) {
      window.AndroidBridge.updateDailyProgress(state.algSec, state.geoSec, state.probSec || 0);
    }
  }

  // Таймер честного времени: тикает ТОЛЬКО когда вкладка открыта и Иван реально решает (было действие < 25 сек назад)
  let lastActivityAt = Date.now();
  const markActive = () => {
    lastActivityAt = Date.now();
  };
  ['pointerdown', 'keydown', 'input'].forEach((evt) => {
    document.addEventListener(evt, markActive, { passive: true });
  });

  setInterval(() => {
    if (document.hidden) return;
    if (Date.now() - lastActivityAt > 25000) return;
    if (activeSubject === 'algebra') {
      state.algSec += 1;
      saveState();
    } else if (activeSubject === 'geometry') {
      state.geoSec += 1;
      saveState();
    } else if (activeSubject === 'probability') {
      state.probSec = (state.probSec || 0) + 1;
      saveState();
    }
  }, 1000);

  function updateTopUI() {
    document.getElementById('coin-count').textContent = state.coins;
    const algMin = Math.floor(state.algSec / 60);
    const geoMin = Math.floor(state.geoSec / 60);
    const probMin = Math.floor((state.probSec || 0) / 60);

    document.getElementById('alg-time-label').textContent = `${algMin} / 20 мин`;
    document.getElementById('geo-time-label').textContent = `${geoMin} / 20 мин`;
    document.getElementById('prob-time-label').textContent = `${probMin} / 10 мин`;

    document.getElementById('alg-progress-fill').style.width =
      `${Math.min(100, (state.algSec / DAILY_TARGET_SEC) * 100)}%`;
    document.getElementById('geo-progress-fill').style.width =
      `${Math.min(100, (state.geoSec / DAILY_TARGET_SEC) * 100)}%`;
    document.getElementById('prob-progress-fill').style.width =
      `${Math.min(100, ((state.probSec || 0) / DAILY_PROB_SEC) * 100)}%`;

    const badge = document.getElementById('intercept-freq-badge');
    if (state.algSec >= DAILY_TARGET_SEC && state.geoSec >= DAILY_TARGET_SEC && (state.probSec || 0) >= DAILY_PROB_SEC) {
      badge.textContent = 'Норма выполнена ✓';
      badge.className = 'badge badge-ok';
    } else {
      badge.textContent = 'Перехват: часто';
      badge.className = 'badge badge-warn';
    }

    document.getElementById('sectors-badge').textContent =
      `${state.capturedSectors.length} / ${window.MATH_DATA.kingdomSectors.length}`;
  }

  function showScreen(id, subject = null) {
    activeSubject = subject;
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  function recordAnswer(topic, isCorrect) {
    state.totalAnswered += 1;
    if (isCorrect) {
      state.totalCorrect += 1;
      state.streak = (state.streak || 0) + 1;
      if (state.streak > 0 && state.streak % 3 === 0) {
        state.coins += 15; // бонус за серию 3 подряд!
      }
      playSound('ok');
    } else {
      state.streak = 0;
      state.weakTopics[topic] = (state.weakTopics[topic] || 0) + 1;
      playSound('err');
    }
    saveState();
  }

  // Генератор наглядных SVG-чертежей для Геометрии
  function renderGeoSVG(type, params = {}) {
    const baseStyle = `class="svg-diagram" viewBox="0 0 300 150"`;
    switch (type) {
      case 'segment_sum':
        return `
          <svg ${baseStyle}>
            <line x1="35" y1="75" x2="265" y2="75" stroke="#748ffc" stroke-width="4" />
            <circle cx="35" cy="75" r="5" fill="#00d2a0" />
            <circle cx="145" cy="75" r="5" fill="#ffb020" class="svg-pulse" />
            <circle cx="265" cy="75" r="5" fill="#00d2a0" />
            <text x="30" y="60" fill="#fff" font-size="14" font-weight="bold">A</text>
            <text x="140" y="60" fill="#ffb020" font-size="14" font-weight="bold">${params.total ? 'M' : 'C'}</text>
            <text x="260" y="60" fill="#fff" font-size="14" font-weight="bold">B</text>
            <text x="80" y="102" fill="#00d2a0" font-size="13" font-weight="bold">${params.a}</text>
            <text x="195" y="102" fill="#00d2a0" font-size="13" font-weight="bold">${params.b}</text>
            ${params.total ? `<text x="125" y="128" fill="#98a2c9" font-size="13">Весь AB = ${params.total}</text>` : ''}
          </svg>`;
      case 'adjacent_angles':
        return `
          <svg ${baseStyle}>
            <line x1="20" y1="120" x2="280" y2="120" stroke="#748ffc" stroke-width="3" />
            <line x1="150" y1="120" x2="225" y2="35" stroke="#00d2a0" stroke-width="3" />
            <path d="M 185 120 A 35 35 0 0 0 173 94" fill="none" stroke="#ffb020" class="svg-pulse" />
            <path d="M 115 120 A 35 35 0 0 1 173 94" fill="none" stroke="#ff4d6d" stroke-width="2.5" stroke-dasharray="4" />
            <text x="192" y="108" fill="#ffb020" font-size="14" font-weight="bold">${params.angle1 || 65}°</text>
            <text x="108" y="88" fill="#ff4d6d" font-size="14" font-weight="bold">?</text>
            <text x="145" y="138" fill="#98a2c9" font-size="11">Сумма = 180°</text>
          </svg>`;
      case 'vertical_angles':
        return `
          <svg ${baseStyle}>
            <line x1="40" y1="25" x2="260" y2="125" stroke="#748ffc" stroke-width="3" />
            <line x1="40" y1="125" x2="260" y2="25" stroke="#748ffc" stroke-width="3" />
            <path d="M 110 57 A 42 42 0 0 0 110 93" fill="none" stroke="#00d2a0" class="svg-pulse" />
            <path d="M 190 57 A 42 42 0 0 1 190 93" fill="none" stroke="#00d2a0" class="svg-pulse" />
            <text x="72" y="80" fill="#00d2a0" font-size="14" font-weight="bold">${params.angle1 || 42}°</text>
            <text x="202" y="80" fill="#00d2a0" font-size="14" font-weight="bold">?</text>
          </svg>`;
      case 'angle_bisector':
        return `
          <svg ${baseStyle}>
            <line x1="50" y1="120" x2="250" y2="120" stroke="#748ffc" stroke-width="3" />
            <line x1="50" y1="120" x2="210" y2="25" stroke="#748ffc" stroke-width="3" />
            <line x1="50" y1="120" x2="240" y2="68" stroke="#ffb020" stroke-width="3" class="svg-pulse" />
            <text x="35" y="128" fill="#fff" font-size="13">O</text>
            <text x="255" y="124" fill="#fff" font-size="13">B</text>
            <text x="215" y="25" fill="#fff" font-size="13">A</text>
            <text x="245" y="72" fill="#ffb020" font-size="13" font-weight="bold">C (бисс.)</text>
          </svg>`;
      case 'isosceles':
      case 'isosceles_line':
        return `
          <svg ${baseStyle}>
            <polygon points="150,20 75,125 225,125" fill="rgba(91,124,250,0.12)" stroke="#748ffc" stroke-width="3" />
            <line x1="106" y1="70" x2="119" y2="76" stroke="#00d2a0" stroke-width="3" />
            <line x1="194" y1="70" x2="181" y2="76" stroke="#00d2a0" stroke-width="3" />
            ${type === 'isosceles_line'
              ? '<line x1="150" y1="20" x2="150" y2="125" stroke="#ffb020" stroke-width="2.5" class="svg-pulse" /><rect x="150" y="113" width="12" height="12" fill="none" stroke="#ffb020" stroke-width="2"/>'
              : `<text x="90" y="118" fill="#ffb020" font-size="13" font-weight="bold">${params.baseAngle || 50}°</text><text x="190" y="118" fill="#ffb020" font-size="13" font-weight="bold">?</text>`}
          </svg>`;
      case 'equilateral':
        return `
          <svg ${baseStyle}>
            <polygon points="150,22 85,125 215,125" fill="rgba(0,210,160,0.12)" stroke="#00d2a0" stroke-width="3" class="svg-pulse" />
            <text x="115" y="143" fill="#98a2c9" font-size="12">Все стороны и углы равны</text>
          </svg>`;
      case 'tri_sas':
      case 'tri_asa':
      case 'tri_sss':
        return `
          <svg ${baseStyle}>
            <polygon points="40,120 95,30 140,120" fill="rgba(91,124,250,0.15)" stroke="#748ffc" stroke-width="3" />
            <polygon points="165,120 220,30 265,120" fill="rgba(0,210,160,0.15)" stroke="#00d2a0" stroke-width="3" class="svg-pulse" />
            <text x="80" y="140" fill="#98a2c9" font-size="12">△ABC</text>
            <text x="205" y="140" fill="#98a2c9" font-size="12">△DEF</text>
          </svg>`;
      default:
        return '';
    }
  }

  // Крупная встроенная мат-клавиатура + пошаговый конструктор уравнений
  function mountManualInput(container, q, mentorEl, useStepsBuilder, onSuccess, onFail) {
    const normalize = (s) => String(s || '').replace(/\s+/g, '').replace(',', '.').toLowerCase();
    const keys = ['1', '2', '3', '+', '4', '5', '6', '-', '7', '8', '9', 'x', '0', '.', '²', '⌫'];
    const mapSup = (val) => val.replace('²', '²').replace('^2', '²');

    if (useStepsBuilder && Array.isArray(q.equationSteps) && q.equationSteps.length > 0) {
      let stepIdx = 0;
      let val = '';

      function renderEqStep() {
        const st = q.equationSteps[stepIdx];
        container.innerHTML = `
          <div class="eq-step-card">${st.prompt}</div>
          <div class="math-input-display" id="kp-display">
            ${val || `<span class="math-input-placeholder">${st.placeholder || 'Введи ответ'}</span>`}
          </div>
          <div class="math-keypad">
            ${keys
              .map((k) => {
                const cls = k === '⌫' ? 'kp-btn kp-btn-del' : ['+', '-', 'x', '²'].includes(k) ? 'kp-btn kp-btn-op' : 'kp-btn';
                return `<button type="button" class="${cls}" data-k="${k}">${k}</button>`;
              })
              .join('')}
            <button type="button" class="kp-btn-ok" id="kp-submit">Проверить шаг (${stepIdx + 1}/${q.equationSteps.length}) ✓</button>
          </div>
        `;

        container.querySelectorAll('.kp-btn').forEach((b) => {
          b.onclick = () => {
            const k = b.dataset.k;
            if (k === '⌫') val = val.slice(0, -1);
            else if (val.length < 10) val += k;
            const disp = container.querySelector('#kp-display');
            disp.innerHTML = val || `<span class="math-input-placeholder">${st.placeholder || 'Введи ответ'}</span>`;
          };
        });

        container.querySelector('#kp-submit').onclick = () => {
          if (!val.trim()) return;
          const user = normalize(mapSup(val));
          const ok = user === normalize(st.ans) || (st.altAns && user === normalize(st.altAns));
          if (ok) {
            playSound('ok');
            stepIdx += 1;
            val = '';
            if (stepIdx >= q.equationSteps.length) {
              recordAnswer(q.topic, true);
              onSuccess();
            } else {
              mentorEl.innerHTML = '';
              renderEqStep();
            }
          } else {
            playSound('err');
            recordAnswer(q.topic, false);
            mentorEl.innerHTML = `<div class="mentor-banner"><div class="mentor-title">⚠️ Стоп! Проверь этот шаг</div><div class="mentor-text">${q.hintText}</div></div>`;
          }
        };
      }
      renderEqStep();
      return;
    }

    // Обычный ручной ввод ответа с мат-клавиатуры
    let val = '';
    const unitLabel = q.unit ? ` ${q.unit}` : '';
    container.innerHTML = `
      <div class="math-input-display" id="kp-display">
        <span class="math-input-placeholder">Впиши ответ${unitLabel}</span>
      </div>
      <div class="math-keypad">
        ${keys
          .map((k) => {
            const cls = k === '⌫' ? 'kp-btn kp-btn-del' : ['+', '-', 'x', '²'].includes(k) ? 'kp-btn kp-btn-op' : 'kp-btn';
            return `<button type="button" class="${cls}" data-k="${k}">${k}</button>`;
          })
          .join('')}
        <button type="button" class="kp-btn-ok" id="kp-submit">Проверить ✓</button>
      </div>
    `;

    container.querySelectorAll('.kp-btn').forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.k;
        if (k === '⌫') val = val.slice(0, -1);
        else if (val.length < 12) val += k;
        container.querySelector('#kp-display').innerHTML =
          val ? `${val}${unitLabel}` : `<span class="math-input-placeholder">Впиши ответ${unitLabel}</span>`;
      };
    });

    container.querySelector('#kp-submit').onclick = () => {
      if (!val.trim()) return;
      const user = normalize(val);
      const expected = normalize(q.inputAnswer);
      const ok = user === expected;
      recordAnswer(q.topic, ok);
      if (ok) {
        container.querySelector('#kp-display').style.borderColor = '#12b886';
        onSuccess();
      } else {
        container.querySelector('#kp-display').style.borderColor = '#fa5252';
        container.querySelectorAll('button').forEach((b) => (b.disabled = true));
        onFail();
      }
    };
  }

  function mountInteractiveMentor(container, item, showSteps = true, nextBtnHtml = '', onNext = null) {
    let interactiveHtml = '';

    // Интерактив для геометрии (ползунки углов и кнопки проверки свойств)
    if (item.svgType === 'adjacent_angles') {
      const a1 = (item.svgParams && item.svgParams.angle1) || 65;
      interactiveHtml = `
        <div class="hint-interactive">
          <div class="hint-slider-row">
            <span>Покрути угол:</span>
            <input type="range" min="20" max="160" value="${a1}" id="hint-adj-slider" />
          </div>
          <div class="hint-demo-pill" id="hint-adj-out">${a1}° + ${180 - a1}° = 180° (прямая линия)</div>
        </div>`;
    } else if (item.svgType === 'angle_bisector') {
      const tot = (item.svgParams && item.svgParams.total) || 84;
      interactiveHtml = `
        <div class="hint-interactive">
          <div class="hint-slider-row">
            <span>Угол AOB:</span>
            <input type="range" min="20" max="160" step="2" value="${tot}" id="hint-bis-slider" />
          </div>
          <div class="hint-demo-pill" id="hint-bis-out">${tot}° : 2 = ${tot / 2}° и ${tot / 2}°</div>
        </div>`;
    } else if (item.svgType === 'isosceles' || item.svgType === 'isosceles_line') {
      interactiveHtml = `
        <div class="hint-interactive">
          <button class="btn-hint-action" id="hint-iso-btn">✨ Показать правило треугольника</button>
          <div class="hint-demo-pill hidden" id="hint-iso-out">Боковые стороны равны • Углы при основании равны • Линия к основанию = 3 в 1 (биссектриса, медиана, высота)</div>
        </div>`;
    } else if (item.svgType === 'equilateral') {
      interactiveHtml = `
        <div class="hint-interactive">
          <button class="btn-hint-action" id="hint-eq-btn">✨ Проверить углы (180° : 3)</button>
          <div class="hint-demo-pill hidden" id="hint-eq-out">Все 3 стороны равны • Каждый угол = 180° : 3 = 60°</div>
        </div>`;
    } else if (item.svgType) {
      interactiveHtml = `
        <div class="hint-interactive">
          <button class="btn-hint-action" id="hint-geo-btn">🔍 Проверить главное свойство</button>
          <div class="hint-demo-pill hidden" id="hint-geo-out">${item.hintTitle}: смотри на выделенные элементы на чертеже!</div>
        </div>`;
    } else if (item.visualType === 'func' || item.visualType === 'graph') {
      interactiveHtml = `
        <div class="hint-interactive">
          <div class="hint-slider-row">
            <span>Подставь x:</span>
            <input type="range" min="-3" max="5" value="2" id="hint-fn-slider" />
          </div>
          <div class="hint-demo-pill" id="hint-fn-out">Если x = 2 → подставь вместо x число 2 и посчитай y!</div>
        </div>`;
    }

    // Пошаговый интерактивный разбор с вводом ответа и 3 попытками (сгорают монеты при 3 ошибках!)
    const hasSteps = showSteps && Array.isArray(item.steps) && item.steps.length > 0;
    const stepsInteractiveHtml = hasSteps
      ? `<div class="hint-interactive" id="hint-steps-wrap">
           <div class="attempts-pill" id="hint-attempts-pill">Попытки: ❤️❤️❤️ (3 ошибки = сгорают все 🪙)</div>
           <div id="hint-steps-list"></div>
           <div id="hint-step-active"></div>
         </div>`
      : '';

    container.innerHTML = `
      <div class="mentor-banner">
        <div class="mentor-title">💡 Наставник: ${item.hintTitle || item.topic}</div>
        <div class="mentor-text">${item.hintText}</div>
        ${interactiveHtml}
        ${stepsInteractiveHtml}
      </div>
      ${nextBtnHtml}
    `;

    // Навешиваем обработчики интерактива
    const adjSlider = container.querySelector('#hint-adj-slider');
    if (adjSlider) {
      adjSlider.oninput = () => {
        const v = Number(adjSlider.value);
        container.querySelector('#hint-adj-out').textContent = `${v}° + ${180 - v}° = 180° (прямая линия)`;
      };
    }

    const bisSlider = container.querySelector('#hint-bis-slider');
    if (bisSlider) {
      bisSlider.oninput = () => {
        const v = Number(bisSlider.value);
        container.querySelector('#hint-bis-out').textContent = `${v}° : 2 = ${v / 2}° и ${v / 2}°`;
      };
    }

    const fnSlider = container.querySelector('#hint-fn-slider');
    if (fnSlider) {
      const k = (item.visualParams && item.visualParams.k) || 3;
      const b = (item.visualParams && item.visualParams.b) !== undefined ? item.visualParams.b : -2;
      const updateFn = () => {
        const x = Number(fnSlider.value);
        const y = k * x + b;
        container.querySelector('#hint-fn-out').textContent = `При x = ${x}: y = ${k}·(${x}) + (${b}) = ${y}`;
      };
      fnSlider.oninput = updateFn;
      updateFn();
    }

    const toggleReveal = (btnId, outId) => {
      const b = container.querySelector(btnId);
      const o = container.querySelector(outId);
      if (b && o) b.onclick = () => o.classList.toggle('hidden');
    };
    toggleReveal('#hint-iso-btn', '#hint-iso-out');
    toggleReveal('#hint-eq-btn', '#hint-eq-out');
    toggleReveal('#hint-geo-btn', '#hint-geo-out');

    if (hasSteps) {
      let stepIdx = 0;
      let attempts = 3;
      const listEl = container.querySelector('#hint-steps-list');
      const activeEl = container.querySelector('#hint-step-active');
      const attemptsEl = container.querySelector('#hint-attempts-pill');

      const parseStep = (itemStep) => {
        if (itemStep && typeof itemStep === 'object') {
          return itemStep;
        }
        const text = String(itemStep);
        const eqIdx = text.lastIndexOf('=');
        if (eqIdx === -1) return null;
        const left = text.slice(0, eqIdx + 1).trim();
        const rightFull = text.slice(eqIdx + 1).trim();
        const arrowIdx = rightFull.indexOf('→');
        const ans = (arrowIdx !== -1 ? rightFull.slice(0, arrowIdx) : rightFull).trim();
        const suffix = arrowIdx !== -1 ? rightFull.slice(arrowIdx).trim() : '';
        if (!ans || ans.length > 12) return null;
        return { left, ans, suffix };
      };

      const renderCurrentStep = () => {
        if (stepIdx >= item.steps.length) {
          activeEl.innerHTML = `<div class="hint-demo-pill">✓ Все шаги решены верно!</div>`;
          return;
        }
        const raw = item.steps[stepIdx];
        const parsed = parseStep(raw);
        const rawDisplay = typeof raw === 'object' ? `${raw.left} ${raw.ans}${raw.suffix ? ' ' + raw.suffix : ''}` : raw;
        if (!parsed) {
          const chip = document.createElement('div');
          chip.className = 'hint-step-chip ok';
          chip.textContent = `${stepIdx + 1}. ${rawDisplay}`;
          listEl.appendChild(chip);
          stepIdx += 1;
          renderCurrentStep();
          return;
        }

        activeEl.innerHTML = `
          <div class="step-inline-row">
            <span>${stepIdx + 1}. ${parsed.left}</span>
            <input type="text" class="step-inline-input" id="step-inp" placeholder="?" autocomplete="off" />
            ${parsed.suffix ? `<span>${parsed.suffix}</span>` : ''}
            <button type="button" class="btn-hint-action" id="step-check-btn">ОК</button>
          </div>
        `;
        const inp = activeEl.querySelector('#step-inp');
        const checkBtn = activeEl.querySelector('#step-check-btn');
        inp.focus();

        const check = () => {
          const userVal = inp.value.trim().replace(/\s+/g, '').replace(',', '.').toLowerCase();
          if (!userVal) return;
          const norm = (s) => String(s || '').replace(/\s+/g, '').replace(',', '.').toLowerCase();
          const ok =
            userVal === norm(parsed.ans) ||
            (parsed.altAns && userVal === norm(parsed.altAns)) ||
            (Array.isArray(parsed.alts) && parsed.alts.some((a) => userVal === norm(a)));
          if (ok) {
            playSound('ok');
            const chip = document.createElement('div');
            chip.className = 'hint-step-chip ok';
            chip.textContent = `${stepIdx + 1}. ${rawDisplay} ✓`;
            listEl.appendChild(chip);
            stepIdx += 1;
            renderCurrentStep();
          } else {
            playSound('err');
            inp.classList.add('err');
            attempts -= 1;
            if (attempts <= 0) {
              state.coins = 0;
              saveState();
              attemptsEl.textContent = '💥 3 ошибки! Все монеты сгорели (0 🪙)';
              activeEl.innerHTML = `<div class="mentor-text" style="color:#c92a2a;font-weight:800;">Попытки закончились — монеты списаны. Решение: ${rawDisplay}</div>`;
            } else {
              attemptsEl.textContent = `Попытки: ${'❤️'.repeat(attempts)}${'🖤'.repeat(3 - attempts)} (осталось ${attempts})`;
            }
          }
        };

        checkBtn.onclick = check;
        inp.onkeydown = (e) => {
          if (e.key === 'Enter') check();
        };
      };

      renderCurrentStep();
    }

    if (onNext) {
      const nextBtn = container.querySelector('[data-next-btn]');
      if (nextBtn) nextBtn.onclick = onNext;
    }
  }

  // ==================== 1. ТУРБО-ГОНКИ (АЛГЕБРА) ====================
  let raceState = null;

  function startRace() {
    const pool = window.generateAlgebraPool(8);
    raceState = { pool, idx: 0, playerPos: 5, botPos: 5, score: 0 };
    showScreen('screen-race', 'algebra');
    renderRaceQuestion();
  }

  function renderRaceQuestion() {
    document.getElementById('car-player').style.left = `${raceState.playerPos}%`;
    document.getElementById('car-bot').style.left = `${raceState.botPos}%`;
    document.getElementById('race-score').textContent = `Счёт: ${raceState.score} / ${raceState.pool.length}`;

    const area = document.getElementById('race-question-area');
    if (raceState.idx >= raceState.pool.length) {
      const won = raceState.playerPos >= raceState.botPos;
      const bonus = won ? 40 : 15;
      state.coins += bonus;
      saveState();
      area.innerHTML = `
        <div class="q-text">${won ? '🏆 Победа в гонке!' : '🏁 Финиш! Почти догнал!'}</div>
        <p class="muted-text">Заработано монет: +${bonus} 🪙</p>
        <button class="btn btn-primary" id="btn-race-again">Ещё заезд</button>
      `;
      document.getElementById('btn-race-again').onclick = startRace;
      return;
    }

    const q = raceState.pool[raceState.idx];
    if (q.inputAnswer) {
      area.innerHTML = `
        <div class="q-topic">${q.topic}</div>
        <div class="q-text">${q.question}</div>
        <div id="race-input-area"></div>
        <div id="race-mentor"></div>
      `;
      mountManualInput(
        document.getElementById('race-input-area'),
        q,
        document.getElementById('race-mentor'),
        false,
        () => {
          raceState.score += 1;
          raceState.playerPos = Math.min(85, raceState.playerPos + 10);
          raceState.botPos = Math.min(82, raceState.botPos + 7);
          setTimeout(() => {
            raceState.idx += 1;
            renderRaceQuestion();
          }, 550);
        },
        () => {
          raceState.botPos = Math.min(84, raceState.botPos + 18);
          const mentorBox = document.getElementById('race-mentor');
          if (Array.isArray(q.equationSteps) && q.equationSteps.length > 0) {
            mentorBox.innerHTML = `
              <div class="mentor-banner">
                <div class="mentor-title">💡 Ошибка! Давай разберём по шагам</div>
                <div class="mentor-text">${q.hintText}</div>
                <button class="btn-hint-action" id="btn-launch-steps">🛠️ Решить по шагам с Наставником</button>
              </div>
              <button class="btn btn-secondary" style="margin-top:8px" id="btn-skip-err">Пропустить и ехать дальше →</button>
            `;
            mentorBox.querySelector('#btn-skip-err').onclick = () => {
              raceState.idx += 1;
              renderRaceQuestion();
            };
            mentorBox.querySelector('#btn-launch-steps').onclick = () => {
              mentorBox.innerHTML = '';
              mountManualInput(
                document.getElementById('race-input-area'),
                q,
                mentorBox,
                true,
                () => {
                  setTimeout(() => {
                    raceState.idx += 1;
                    renderRaceQuestion();
                  }, 550);
                },
                () => {}
              );
            };
          } else {
            mountInteractiveMentor(
              mentorBox,
              q,
              true,
              `<button class="btn btn-primary" style="margin-top:8px" data-next-btn>Понял, дальше →</button>`,
              () => {
                raceState.idx += 1;
                renderRaceQuestion();
              }
            );
          }
        }
      );
      return;
    }

    const shuffled = q.options.map((opt, i) => ({ opt, isCorrect: i === q.correct }))
      .sort(() => Math.random() - 0.5);

    area.innerHTML = `
      <div class="q-topic">${q.topic}</div>
      <div class="q-text">${q.question}</div>
      <div class="options-list">
        ${shuffled.map((o, idx) => `<button class="opt-btn" data-idx="${idx}">${o.opt}</button>`).join('')}
      </div>
      <div id="race-mentor"></div>
    `;

    area.querySelectorAll('.opt-btn').forEach((btn, idx) => {
      btn.onclick = () => {
        area.querySelectorAll('.opt-btn').forEach((b) => (b.disabled = true));
        const ok = shuffled[idx].isCorrect;
        recordAnswer(q.topic, ok);
        if (ok) {
          btn.classList.add('correct');
          raceState.score += 1;
          raceState.playerPos = Math.min(84, raceState.playerPos + 17);
          raceState.botPos = Math.min(82, raceState.botPos + 10);
          setTimeout(() => {
            raceState.idx += 1;
            renderRaceQuestion();
          }, 650);
        } else {
          btn.classList.add('wrong');
          raceState.botPos = Math.min(84, raceState.botPos + 18);
          mountInteractiveMentor(
            document.getElementById('race-mentor'),
            q,
            true,
            `<button class="btn btn-primary" style="margin-top:8px" data-next-btn>Понял, дальше →</button>`,
            () => {
              raceState.idx += 1;
              renderRaceQuestion();
            }
          );
        }
      };
    });
  }

  // ==================== 2. УРОВЕНЬ 2: КОСМО-СТРЕЛЯЛКА НА ВРЕМЯ ====================
  let shooterState = null;
  let shooterTimerId = null;

  function clearShooterTimer() {
    if (shooterTimerId) {
      clearInterval(shooterTimerId);
      shooterTimerId = null;
    }
  }

  function startShooter() {
    clearShooterTimer();
    shooterState = {
      pool: window.generateAlgebraPool(12),
      idx: 0,
      lives: 3,
      hits: 0
    };
    showScreen('screen-shooter', 'algebra');
    renderShooterRound();
  }

  function renderShooterRound() {
    clearShooterTimer();
    let timeLeft = 30;
    const hudEl = document.getElementById('shooter-hud');
    const updateHud = () => {
      hudEl.textContent = `❤️ ${shooterState.lives} • 🎯 ${shooterState.hits} • ⏱️ ${timeLeft}с`;
    };
    updateHud();
    const fb = document.getElementById('shooter-feedback');
    fb.classList.add('hidden');
    fb.innerHTML = '';

    const promptEl = document.getElementById('shooter-prompt');
    const targetsEl = document.getElementById('shooter-targets');

    if (shooterState.lives <= 0 || shooterState.idx >= shooterState.pool.length) {
      const reward = shooterState.hits * 8;
      state.coins += reward;
      saveState();
      hudEl.textContent = `❤️ ${shooterState.lives} • 🎯 ${shooterState.hits}`;
      promptEl.textContent = shooterState.lives > 0 ? '🛸 База спасена!' : '💥 Щиты пробиты!';
      targetsEl.innerHTML = `
        <button class="btn btn-primary" style="grid-column: span 2" id="btn-shooter-retry">
          Играть снова (+${reward} 🪙 начислено)
        </button>`;
      document.getElementById('btn-shooter-retry').onclick = startShooter;
      return;
    }

    const q = shooterState.pool[shooterState.idx];
    promptEl.textContent = q.question;
    const shuffled = q.options.map((opt, i) => ({ opt, isCorrect: i === q.correct }))
      .sort(() => Math.random() - 0.5);

    targetsEl.innerHTML = shuffled
      .map((o, idx) => `<button class="asteroid-btn" data-idx="${idx}">☄️ ${o.opt}</button>`)
      .join('');

    const triggerFail = () => {
      clearShooterTimer();
      targetsEl.querySelectorAll('.asteroid-btn').forEach((b) => (b.disabled = true));
      shooterState.lives -= 1;
      updateHud();
      fb.classList.remove('hidden');
      mountInteractiveMentor(
        fb,
        q,
        true,
        `<button class="btn btn-primary" data-next-btn>Продолжить бой →</button>`,
        () => {
          shooterState.idx += 1;
          renderShooterRound();
        }
      );
    };

    shooterTimerId = setInterval(() => {
      if (!document.getElementById('screen-shooter').classList.contains('active')) {
        clearShooterTimer();
        return;
      }
      timeLeft -= 1;
      updateHud();
      if (timeLeft <= 0) {
        recordAnswer(q.topic, false);
        triggerFail();
      }
    }, 1000);

    targetsEl.querySelectorAll('.asteroid-btn').forEach((btn, idx) => {
      btn.onclick = () => {
        clearShooterTimer();
        targetsEl.querySelectorAll('.asteroid-btn').forEach((b) => (b.disabled = true));
        const ok = shuffled[idx].isCorrect;
        recordAnswer(q.topic, ok);
        if (ok) {
          playSound('laser');
          const arena = document.querySelector('.space-arena');
          const laser = document.createElement('div');
          laser.className = 'laser-flash';
          arena.appendChild(laser);
          setTimeout(() => laser.remove(), 260);

          btn.style.borderColor = '#12b886';
          btn.style.background = '#d3f9d8';
          btn.textContent = '💥 Взорван!';
          shooterState.hits += 1;
          setTimeout(() => {
            shooterState.idx += 1;
            renderShooterRound();
          }, 500);
        } else {
          btn.style.borderColor = '#ff4d6d';
          triggerFail();
        }
      };
    });
  }

  // ==================== 3. БИЛЕТЫ ПДД (ГЕОМЕТРИЯ) ====================
  let pddState = null;

  function openPddList() {
    showScreen('screen-pdd-list', null);
    const box = document.getElementById('pdd-tickets-container');
    const infiniteBtn = `
      <button class="ticket-card" id="btn-geo-infinite" style="border-color:#4c6ef5;background:#f2f5ff;">
        <div>
          <div class="game-name">🎲 Тренажёр задач (7 класс)</div>
          <div class="game-desc">Новые задачи каждый раз • от лёгких до контрольной</div>
        </div>
        <span class="badge badge-ok">Старт</span>
      </button>`;
    box.innerHTML =
      infiniteBtn +
      window.MATH_DATA.geometryTickets
        .map((t) => {
          const passed = state.passedTickets.includes(t.ticketNumber);
          return `
            <button class="ticket-card" data-ticket="${t.ticketNumber}">
              <div>
                <div class="game-name">${t.title}</div>
                <div class="game-desc">${t.questions.length} вопроса</div>
              </div>
              <span class="badge ${passed ? 'badge-ok' : 'badge-warn'}">${passed ? 'Сдан ✓' : 'Открыть'}</span>
            </button>`;
        })
        .join('');

    box.querySelector('#btn-geo-infinite').onclick = () => {
      pddState = {
        ticket: { ticketNumber: 0, title: 'Тренажёр задач', questions: window.generateGeometryPool(10) },
        idx: 0,
        errors: 0,
        isInfinite: true
      };
      showScreen('screen-pdd-play', 'geometry');
      renderPddQuestion();
    };

    box.querySelectorAll('.ticket-card[data-ticket]').forEach((c) => {
      c.onclick = () => startPddTicket(Number(c.dataset.ticket));
    });
  }

  function startPddTicket(ticketNum) {
    const ticket = window.MATH_DATA.geometryTickets.find((t) => t.ticketNumber === ticketNum);
    pddState = { ticket, idx: 0, errors: 0 };
    showScreen('screen-pdd-play', 'geometry');
    renderPddQuestion();
  }

  function renderPddQuestion() {
    const { ticket, idx, errors } = pddState;
    const card = document.getElementById('pdd-question-card');
    document.getElementById('pdd-progress-pill').textContent =
      `${pddState.isInfinite ? 'Тренировка' : `Билет №${ticket.ticketNumber}`} • ${Math.min(idx + 1, ticket.questions.length)} / ${ticket.questions.length}`;

    if (idx >= ticket.questions.length) {
      const passed = errors <= 1;
      if (passed && !pddState.isInfinite && !state.passedTickets.includes(ticket.ticketNumber)) {
        state.passedTickets.push(ticket.ticketNumber);
      }
      const coins = passed ? 50 : 10;
      state.coins += coins;
      saveState();
      card.innerHTML = `
        <div class="q-text">${passed ? '🎉 Билет сдан!' : '❌ Есть ошибки, нужно пересдать'}</div>
        <p class="muted-text">Ошибок: ${errors}. Начислено: +${coins} 🪙</p>
        <button class="btn btn-primary" id="btn-pdd-done">К списку билетов</button>
      `;
      document.getElementById('btn-pdd-done').onclick = openPddList;
      return;
    }

    const q = ticket.questions[idx];
    if (q.inputAnswer) {
      card.innerHTML = `
        <div class="q-topic">${q.topic}</div>
        ${renderGeoSVG(q.svgType, q.svgParams)}
        <div class="q-text">${q.question}</div>
        <div id="pdd-input-area"></div>
        <div id="pdd-mentor"></div>
      `;
      mountManualInput(
        document.getElementById('pdd-input-area'),
        q,
        document.getElementById('pdd-mentor'),
        false,
        () => {
          setTimeout(() => {
            pddState.idx += 1;
            renderPddQuestion();
          }, 550);
        },
        () => {
          pddState.errors += 1;
          mountInteractiveMentor(
            document.getElementById('pdd-mentor'),
            q,
            true,
            `<button class="btn btn-primary" style="margin-top:8px" data-next-btn>Запомнил, дальше →</button>`,
            () => {
              pddState.idx += 1;
              renderPddQuestion();
            }
          );
        }
      );
      return;
    }

    const shuffled = q.options.map((opt, i) => ({ opt, isCorrect: i === q.correct }))
      .sort(() => Math.random() - 0.5);

    card.innerHTML = `
      <div class="q-topic">${q.topic}</div>
      ${renderGeoSVG(q.svgType, q.svgParams)}
      <div class="q-text">${q.question}</div>
      <div class="options-list">
        ${shuffled.map((o, i) => `<button class="opt-btn" data-idx="${i}">${o.opt}</button>`).join('')}
      </div>
      <div id="pdd-mentor"></div>
    `;

    card.querySelectorAll('.opt-btn').forEach((btn, i) => {
      btn.onclick = () => {
        card.querySelectorAll('.opt-btn').forEach((b) => (b.disabled = true));
        const ok = shuffled[i].isCorrect;
        recordAnswer(q.topic, ok);
        if (ok) {
          btn.classList.add('correct');
          setTimeout(() => {
            pddState.idx += 1;
            renderPddQuestion();
          }, 600);
        } else {
          btn.classList.add('wrong');
          pddState.errors += 1;
          mountInteractiveMentor(
            document.getElementById('pdd-mentor'),
            q,
            true,
            `<button class="btn btn-primary" style="margin-top:8px" data-next-btn>Запомнил, дальше →</button>`,
            () => {
              pddState.idx += 1;
              renderPddQuestion();
            }
          );
        }
      };
    });
  }

  // ==================== 4. ЗАХВАТ КОРОЛЕВСТВА ====================
  function openKingdom() {
    showScreen('screen-kingdom', null);
    document.getElementById('kingdom-battle-box').classList.add('hidden');
    const grid = document.getElementById('kingdom-grid');
    grid.classList.remove('hidden');

    grid.innerHTML = window.MATH_DATA.kingdomSectors
      .map((s) => {
        const cap = state.capturedSectors.includes(s.id);
        return `
          <button class="sector-card ${cap ? 'captured' : ''}" data-id="${s.id}">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:28px">${s.icon}</span>
              <div>
                <div class="game-name">${s.name}</div>
                <div class="game-desc">${s.subject === 'algebra' ? 'Алгебра' : s.subject === 'probability' ? 'Вероятность' : 'Геометрия'} • ${s.tasks.length} задач • Награда ${s.reward} <span class="coin-r coin-r-sm">Р</span></div>
              </div>
            </div>
            <span class="badge ${cap ? 'badge-ok' : 'badge-warn'}">${cap ? 'Захвачено ✓' : 'Атаковать'}</span>
          </button>`;
      })
      .join('');

    grid.querySelectorAll('.sector-card').forEach((card) => {
      card.onclick = () => startSectorBattle(card.dataset.id);
    });
  }

  function startSectorBattle(sectorId) {
    const sector = window.MATH_DATA.kingdomSectors.find((s) => s.id === sectorId);
    activeSubject = sector.subject;
    document.getElementById('kingdom-grid').classList.add('hidden');
    const box = document.getElementById('kingdom-battle-box');
    box.classList.remove('hidden');

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    let taskIdx = 0;

    function renderKingdomTask() {
      if (taskIdx >= sector.tasks.length) {
        if (!state.capturedSectors.includes(sector.id)) {
          state.capturedSectors.push(sector.id);
          state.coins += sector.reward;
          saveState();
        }
        box.innerHTML = `
          <div class="q-text">🚩 Государство «${sector.name}» захвачено!</div>
          <p class="muted-text">Все ${sector.tasks.length} задач решены и доказаны! Награда: +${sector.reward} <span class="coin-r coin-r-sm">Р</span></p>
          <button class="btn btn-primary" id="btn-k-finish">На карту Королевства</button>
        `;
        box.querySelector('#btn-k-finish').onclick = openKingdom;
        return;
      }

      const task = sector.tasks[taskIdx];
      box.innerHTML = `
        <div class="q-topic">${sector.name} • Задача ${taskIdx + 1} из ${sector.tasks.length} • ${task.topic}</div>
        <div class="q-text">${task.question}</div>
        <button type="button" class="voice-btn" id="btn-voice-rec">🎙️ Записать ответ голосом</button>
        <div class="muted-text" id="voice-status">${SpeechRec ? 'Нажми на кнопку и объясни решение вслух (или напиши ниже)' : 'Нажми на поле ниже и надиктуй ответ через микрофон клавиатуры'}</div>
        <textarea class="proof-textarea" id="proof-input" placeholder="Здесь появится твоё рассуждение..."></textarea>
        <button type="button" class="btn btn-primary" id="btn-check-proof">Проверить рассуждение ✓</button>
        <div id="kingdom-mentor"></div>
      `;

      const voiceBtn = box.querySelector('#btn-voice-rec');
      const voiceStatus = box.querySelector('#voice-status');
      const proofInput = box.querySelector('#proof-input');
      let recognition = null;
      let isRecording = false;

      if (!SpeechRec) {
        voiceBtn.style.display = 'none';
      } else {
        voiceBtn.onclick = () => {
          if (isRecording && recognition) {
            recognition.stop();
            return;
          }
          recognition = new SpeechRec();
          recognition.lang = 'ru-RU';
          recognition.interimResults = true;
          recognition.continuous = false;

          recognition.onstart = () => {
            isRecording = true;
            voiceBtn.classList.add('recording');
            voiceBtn.textContent = '⏹️ Слушаю... Нажми, чтобы остановить';
            voiceStatus.textContent = 'Говори чётко: какие стороны/углы равны и почему...';
          };
          recognition.onresult = (event) => {
            let transcript = '';
            for (let i = 0; i < event.results.length; i++) {
              transcript += event.results[i][0].transcript + ' ';
            }
            proofInput.value = transcript.trim();
          };
          recognition.onerror = () => {
            isRecording = false;
            voiceBtn.classList.remove('recording');
            voiceBtn.textContent = '🎙️ Записать ответ голосом';
            voiceStatus.textContent = 'Микрофон недоступен — можно надиктовать через микрофон клавиатуры или написать текстом.';
          };
          recognition.onend = () => {
            isRecording = false;
            voiceBtn.classList.remove('recording');
            voiceBtn.textContent = '🎙️ Записать ещё / исправить голосом';
          };
          recognition.start();
        };
      }

      box.querySelector('#btn-check-proof').onclick = () => {
        const text = proofInput.value.trim().toLowerCase();
        if (text.length < 4) {
          voiceStatus.textContent = 'Сначала проговори или напиши своё рассуждение!';
          return;
        }

        const results = task.criteria.map((c) => {
          const matched = c.keywords.some((kw) => text.includes(kw.toLowerCase()));
          return { label: c.label, matched };
        });
        const passedCount = results.filter((r) => r.matched).length;
        const isWin = passedCount === task.criteria.length;

        recordAnswer(task.topic, isWin);
        const mentor = box.querySelector('#kingdom-mentor');

        const criteriaHtml = `
          <div class="criteria-list">
            ${results
              .map(
                (r) =>
                  `<div class="crit-item ${r.matched ? 'crit-ok' : 'crit-miss'}">${r.matched ? '✓' : '✗'} ${r.label}</div>`
              )
              .join('')}
          </div>`;

        if (isWin) {
          mentor.innerHTML = `
            <div class="mentor-banner" style="background:#e6fcf5;border-color:#12b886;">
              <div class="mentor-title" style="color:#087f5b;">✅ Верно доказано! (${taskIdx + 1} / ${sector.tasks.length})</div>
              ${criteriaHtml}
              <button class="btn btn-primary" style="margin-top:6px" id="btn-k-next">${taskIdx + 1 < sector.tasks.length ? 'Следующая задача →' : 'Завершить захват 🚩'}</button>
            </div>`;
          mentor.querySelector('#btn-k-next').onclick = () => {
            taskIdx += 1;
            renderKingdomTask();
          };
        } else {
          mentor.innerHTML = `
            <div class="mentor-banner">
              <div class="mentor-title">💡 Разбор Наставника: пока не всё учтено (${passedCount} из ${task.criteria.length})</div>
              ${criteriaHtml}
              <div class="mentor-text" style="margin-top:4px;"><strong>Как звучит верное рассуждение:</strong> ${task.modelAnswer}</div>
              <div class="mentor-text">Дополни своё объяснение выше и нажми «Проверить» снова!</div>
            </div>`;
        }
      };
    }

    renderKingdomTask();
  }

  // ==================== 5. НЕЗАКРЫВАЕМЫЙ ПЕРЕХВАТ ПОВЕРХ ИГР ====================
  function openInterceptModal() {
    const modal = document.getElementById('intercept-modal');
    modal.classList.remove('hidden');
    const body = document.getElementById('intercept-body');

    function showQuickQuestion(forceNew = false) {
      const allQuick = [
        ...window.generateAlgebraPool(5),
        ...window.generateProbabilityPool(3),
        ...window.MATH_DATA.geometryTickets.flatMap((t) => t.questions)
      ];
      const q = allQuick[Math.floor(Math.random() * allQuick.length)];
      if (q.inputAnswer) {
        body.innerHTML = `
          <div class="q-topic">${q.topic} ${forceNew ? '• Похожая задача' : ''}</div>
          ${q.svgType ? renderGeoSVG(q.svgType, q.svgParams) : ''}
          <div class="q-text">${q.question}</div>
          <div id="intercept-input-area"></div>
          <div id="intercept-mentor"></div>
        `;
        mountManualInput(
          document.getElementById('intercept-input-area'),
          q,
          document.getElementById('intercept-mentor'),
          false,
          () => {
            state.coins += 10;
            saveState();
            setTimeout(() => {
              modal.classList.add('hidden');
              if (window.AndroidBridge && window.AndroidBridge.onTaskSolved) {
                window.AndroidBridge.onTaskSolved();
              }
            }, 550);
          },
          () => {
            mountInteractiveMentor(
              document.getElementById('intercept-mentor'),
              q,
              false,
              `<button class="btn btn-primary" style="margin-top:8px" data-next-btn>Понял, дать похожую задачу →</button>`,
              () => showQuickQuestion(true)
            );
          }
        );
        return;
      }

      const shuffled = q.options.map((opt, i) => ({ opt, isCorrect: i === q.correct }))
        .sort(() => Math.random() - 0.5);

      body.innerHTML = `
        <div class="q-topic">${q.topic} ${forceNew ? '• Похожая задача' : ''}</div>
        ${q.svgType ? renderGeoSVG(q.svgType, q.svgParams) : ''}
        <div class="q-text">${q.question}</div>
        <div class="options-list">
          ${shuffled.map((o, i) => `<button class="opt-btn" data-idx="${i}">${o.opt}</button>`).join('')}
        </div>
        <div id="intercept-mentor"></div>
      `;

      body.querySelectorAll('.opt-btn').forEach((btn, i) => {
        btn.onclick = () => {
          const ok = shuffled[i].isCorrect;
          recordAnswer(q.topic, ok);
          if (ok) {
            btn.classList.add('correct');
            state.coins += 10;
            saveState();
            setTimeout(() => {
              modal.classList.add('hidden');
              if (window.AndroidBridge && window.AndroidBridge.onTaskSolved) {
                window.AndroidBridge.onTaskSolved();
              }
            }, 550);
          } else {
            btn.classList.add('wrong');
            body.querySelectorAll('.opt-btn').forEach((b) => (b.disabled = true));
            mountInteractiveMentor(
              document.getElementById('intercept-mentor'),
              q,
              false,
              `<button class="btn btn-primary" style="margin-top:8px" data-next-btn>Понял, дать похожую задачу →</button>`,
              () => showQuickQuestion(true)
            );
          }
        };
      });
    }

    showQuickQuestion(false);
  }

  // ==================== 6. СТРАНИЧКА ДЛЯ МАМЫ + ОТЧЁТ В MAX ====================
  function openParentScreen() {
    showScreen('screen-parent', null);
    document.getElementById('parent-alg-min').textContent = `${Math.floor(state.algSec / 60)} мин`;
    document.getElementById('parent-geo-min').textContent = `${Math.floor(state.geoSec / 60)} мин`;
    document.getElementById('parent-prob-min').textContent = `${Math.floor((state.probSec || 0) / 60)} мин`;
    const acc = state.totalAnswered ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    document.getElementById('parent-accuracy').textContent = `${acc}%`;
    document.getElementById('parent-tickets').textContent =
      `${state.passedTickets.length} / ${window.MATH_DATA.geometryTickets.length}`;

    const weakEntries = Object.entries(state.weakTopics).sort((a, b) => b[1] - a[1]);
    document.getElementById('parent-weak-topics').innerHTML = weakEntries.length
      ? weakEntries.map(([t, cnt]) => `<div>• ${t} (ошибок: ${cnt})</div>`).join('')
      : 'Ошибок пока нет — всё отлично!';

    document.getElementById('max-token').value = state.maxToken;
    document.getElementById('max-chat-id').value = state.maxChatId;
  }

  function buildReportText() {
    const algM = Math.floor(state.algSec / 60);
    const geoM = Math.floor(state.geoSec / 60);
    const probM = Math.floor((state.probSec || 0) / 60);
    const acc = state.totalAnswered ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    const weak = Object.entries(state.weakTopics)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([t, c]) => `${t} (${c})`)
      .join(', ') || 'нет';

    return `📊 Отчёт Ивана за ${state.date}:\n📘 Алгебра: ${algM}/20 мин\n📐 Геометрия: ${geoM}/20 мин\n🎲 Вероятность: ${probM}/10 мин\n🎯 Точность: ${acc}%\n🎫 Сдано билетов по геометрии: ${state.passedTickets.length}/${window.MATH_DATA.geometryTickets.length}\n⚠️ Ошибки в темах: ${weak}`;
  }

  // ==================== ГАРАЖ И СКИНЫ ====================
  const SHOP_ITEMS = [
    { icon: '🏎️', name: 'Болид Старт', type: 'car', price: 0 },
    { icon: '🚓', name: 'Полиция Турбо', type: 'car', price: 50 },
    { icon: '🐉', name: 'Огненный Дракон', type: 'car', price: 120 },
    { icon: '🛸', name: 'Тарелка Базовая', type: 'ship', price: 0 },
    { icon: '🚀', name: 'Звёздный Истребитель', type: 'ship', price: 60 },
    { icon: '⚡', name: 'Молния-9000', type: 'ship', price: 150 }
  ];

  function openShop() {
    showScreen('screen-shop', null);
    const grid = document.getElementById('shop-grid');
    grid.innerHTML = SHOP_ITEMS.map((item) => {
      const owned = state.ownedSkins.includes(item.icon);
      const equipped =
        (item.type === 'car' && state.selectedCar === item.icon) ||
        (item.type === 'ship' && state.selectedShip === item.icon);
      const actionText = equipped ? 'Выбрано ✓' : owned ? 'Выбрать' : `Купить за ${item.price} <span class="coin-r coin-r-sm">Р</span>`;
      return `
        <button class="shop-card" data-icon="${item.icon}">
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="font-size:32px">${item.icon}</span>
            <div>
              <div class="game-name">${item.name}</div>
              <div class="game-desc">${item.type === 'car' ? 'Для Гонок' : 'Для Космо-Стрелялки'}</div>
            </div>
          </div>
          <span class="badge ${equipped ? 'badge-ok' : 'badge-warn'}">${actionText}</span>
        </button>`;
    }).join('');

    grid.querySelectorAll('.shop-card').forEach((card) => {
      card.onclick = () => {
        const icon = card.dataset.icon;
        const item = SHOP_ITEMS.find((x) => x.icon === icon);
        if (!state.ownedSkins.includes(icon)) {
          if (state.coins < item.price) {
            playSound('err');
            alert(`Не хватает монет! Нужно ${item.price} Р`);
            return;
          }
          state.coins -= item.price;
          state.ownedSkins.push(icon);
        }
        if (item.type === 'car') state.selectedCar = icon;
        if (item.type === 'ship') state.selectedShip = icon;
        playSound('ok');
        saveState();
        openShop();
      };
    });
  }

  // Навигация и события
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'go-home') showScreen('screen-home', null);
    if (action === 'start-race') {
      document.getElementById('car-player').textContent = state.selectedCar || '🏎️';
      startRace();
    }
    if (action === 'start-shooter') {
      document.querySelector('.spaceship').textContent = state.selectedShip || '🛸';
      startShooter();
    }
    if (action === 'open-pdd') openPddList();
    if (action === 'start-prob') startProb();
    if (action === 'open-kingdom') openKingdom();
    if (action === 'open-shop') openShop();
  });

  // ==================== ВЕРОЯТНОСТЬ И СТАТИСТИКА ====================
  let probState = null;

  function startProb() {
    probState = {
      pool: window.generateProbabilityPool(8),
      idx: 0,
      correct: 0
    };
    showScreen('screen-prob', 'probability');
    renderProbQuestion();
  }

  function renderProbQuestion() {
    const card = document.getElementById('prob-question-card');
    document.getElementById('prob-progress-pill').textContent =
      `Задача ${Math.min(probState.idx + 1, probState.pool.length)} / ${probState.pool.length}`;

    if (probState.idx >= probState.pool.length) {
      const coins = probState.correct * 10;
      state.coins += coins;
      saveState();
      card.innerHTML = `
        <div class="q-text">🎲 Тренировка завершена!</div>
        <p class="muted-text">Верно решено: ${probState.correct} из ${probState.pool.length}. Начислено: +${coins} <span class="coin-r coin-r-sm">Р</span></p>
        <button class="btn btn-primary" id="btn-prob-again">Решать ещё</button>
      `;
      card.querySelector('#btn-prob-again').onclick = startProb;
      return;
    }

    const q = probState.pool[probState.idx];
    card.innerHTML = `
      <div class="q-topic">${q.topic}</div>
      <div class="q-text">${q.question}</div>
      <div id="prob-input-area"></div>
      <div id="prob-mentor"></div>
    `;
    mountManualInput(
      document.getElementById('prob-input-area'),
      q,
      document.getElementById('prob-mentor'),
      false,
      () => {
        probState.correct += 1;
        setTimeout(() => {
          probState.idx += 1;
          renderProbQuestion();
        }, 550);
      },
      () => {
        mountInteractiveMentor(
          document.getElementById('prob-mentor'),
          q,
          true,
          `<button class="btn btn-primary" style="margin-top:8px" data-next-btn>Понял, дальше →</button>`,
          () => {
            probState.idx += 1;
            renderProbQuestion();
          }
        );
      }
    );
  }

  const soundBtn = document.getElementById('btn-sound');
  soundBtn.textContent = state.soundOn ? '🔊' : '🔇';
  soundBtn.onclick = () => {
    state.soundOn = !state.soundOn;
    soundBtn.textContent = state.soundOn ? '🔊' : '🔇';
    saveState();
  };

  document.getElementById('btn-test-intercept').onclick = openInterceptModal;

  // Надёжный пароль мамы (хранится в виде хэша, без пароля по умолчанию)
  async function hashPass(str) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
      }
    } catch {
      // fallback для file://
    }
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'h_' + (h >>> 0).toString(16);
  }

  document.getElementById('btn-parent').onclick = () => {
    const inp = document.getElementById('pin-input');
    const conf = document.getElementById('pin-input-confirm');
    const title = document.getElementById('pin-modal-title');
    const desc = document.getElementById('pin-modal-desc');
    const okBtn = document.getElementById('btn-pin-ok');
    inp.value = '';
    conf.value = '';
    document.getElementById('pin-error').textContent = '';

    if (!state.parentPassHash) {
      title.textContent = 'Создание пароля мамы';
      desc.textContent = 'Придумайте надёжный пароль (минимум 6 символов)';
      conf.classList.remove('hidden');
      okBtn.textContent = 'Сохранить и войти';
    } else {
      title.textContent = 'Вход для мамы';
      desc.textContent = 'Введите ваш пароль';
      conf.classList.add('hidden');
      okBtn.textContent = 'Войти';
    }
    document.getElementById('pin-modal').classList.remove('hidden');
  };

  document.getElementById('btn-pin-cancel').onclick = () => {
    document.getElementById('pin-modal').classList.add('hidden');
  };

  document.getElementById('btn-pin-ok').onclick = async () => {
    const val = document.getElementById('pin-input').value;
    const confVal = document.getElementById('pin-input-confirm').value;
    const errEl = document.getElementById('pin-error');

    if (!state.parentPassHash) {
      if (val.length < 6) {
        errEl.textContent = 'Пароль должен быть не короче 6 символов';
        return;
      }
      if (val !== confVal) {
        errEl.textContent = 'Пароли не совпадают';
        return;
      }
      state.parentPassHash = await hashPass(val);
      saveState();
      document.getElementById('pin-modal').classList.add('hidden');
      openParentScreen();
      return;
    }

    const hashed = await hashPass(val);
    if (hashed === state.parentPassHash) {
      document.getElementById('pin-modal').classList.add('hidden');
      openParentScreen();
    } else {
      errEl.textContent = 'Неверный пароль';
    }
  };

  document.getElementById('btn-copy-report').onclick = async () => {
    const text = buildReportText();
    await navigator.clipboard.writeText(text);
    document.getElementById('max-status').textContent = 'Отчёт скопирован! Вставьте его в чат MAX.';
  };

  document.getElementById('btn-send-max').onclick = async () => {
    const token = document.getElementById('max-token').value.trim();
    const chatId = document.getElementById('max-chat-id').value.trim();
    state.maxToken = token;
    state.maxChatId = chatId;
    saveState();

    const statusEl = document.getElementById('max-status');
    if (!token || !chatId) {
      statusEl.textContent = 'Укажите Access Token и Chat ID бота MAX (с сайта dev.max.ru).';
      return;
    }
    statusEl.textContent = 'Отправка в MAX...';
    try {
      const resp = await fetch('https://platform-api.max.ru/messages', {
        method: 'POST',
        headers: {
          Authorization: token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ chat_id: chatId, text: buildReportText() })
      });
      statusEl.textContent = resp.ok
        ? '✅ Отчёт отправлен в MAX!'
        : `⚠️ Ошибка MAX API (${resp.status}). Проверьте токен/CORS или используйте кнопку «Скопировать».`;
    } catch {
      statusEl.textContent = '⚠️ Браузер заблокировал прямой запрос (CORS) или нет сети. Используйте «Скопировать» или отправку через Android-оболочку.';
    }
  };

  updateTopUI();
  if (new URLSearchParams(window.location.search).get('intercept') === '1') {
    openInterceptModal();
  }
})();
