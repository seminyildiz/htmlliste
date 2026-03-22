// app.js - Ana uygulama mantığı

let currentStudent = null;
let currentTaskIndex = 0;
let quizState = { currentQ: 0, score: 0, answers: [] };

// ===================== BAŞLANGIÇ =====================
function startApp() {
  const nameInput = document.getElementById('studentName');
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.classList.add('shake');
    document.getElementById('nameError').style.display = 'block';
    setTimeout(() => {
      nameInput.classList.remove('shake');
      document.getElementById('nameError').style.display = 'none';
    }, 2000);
    return;
  }

  currentStudent = Storage.getOrCreateStudent(name);
  currentTaskIndex = (currentStudent.currentTask || 1) - 1;

  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  document.getElementById('headerStudentName').textContent = name;

  if (currentStudent.completedTasks.length === 15) {
    showCompletion();
  } else {
    loadTask(currentTaskIndex);
  }

  updateHeader();
}

// ===================== GÖREV YÜKLEMESİ =====================
function loadTask(index) {
  const task = TASKS[index];
  if (!task) return;

  currentTaskIndex = index;
  document.getElementById('taskNumber').textContent = `Görev ${task.id}/15`;
  document.getElementById('taskTitle').textContent = task.title;
  document.getElementById('taskDescription').innerHTML = task.description;

  // Zorluk seviyesi ve ödül yıldızı güncelle
  const diffEl = document.getElementById('taskDifficulty');
  const rewardEl = document.getElementById('taskStarsReward');
  if (diffEl && rewardEl) {
    const sv = task.starValue;
    let diffLabel, diffClass;
    if (sv <= 1)      { diffLabel = '🟢 Kolay';     diffClass = 'diff-easy'; }
    else if (sv <= 2) { diffLabel = '🟡 Orta';      diffClass = 'diff-medium'; }
    else if (sv <= 3) { diffLabel = '🟠 Zor';       diffClass = 'diff-hard'; }
    else              { diffLabel = '🔴 Çok Zor';   diffClass = 'diff-expert'; }
    diffEl.textContent = diffLabel;
    diffEl.className = 'task-difficulty ' + diffClass;
    rewardEl.textContent = '⭐'.repeat(sv) + ' (' + sv + ' yıldız)';
  }
  // Hint alanını sıfırla
  hintUsed = false;
  const hintBox = document.getElementById('hintBox');
  hintBox.style.display = 'none';
  hintBox.innerHTML = '';
  document.getElementById('hintBtn').textContent = '💡 İpucunu Göster (-1 ⭐)';
  document.getElementById('feedbackBox').style.display = 'none';

  // Template'i editöre yükle
  const editor = document.getElementById('codeEditor');
  editor.value = task.template;

  updateSidebarTasks();
  updatePreview();
  updateHeader();

  // Editör odağı
  setTimeout(() => editor.focus(), 100);
}

// ===================== ÖNIZLEME =====================
function updatePreview() {
  const code = document.getElementById('codeEditor').value;
  const preview = document.getElementById('previewFrame');
  try {
    const doc = preview.contentDocument || preview.contentWindow.document;
    doc.open();
    doc.write(`<!DOCTYPE html><html><head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Nunito', sans-serif; padding: 12px; font-size: 15px; color: #333; line-height: 1.6; }
        ul, ol { padding-left: 24px; }
        li { margin: 4px 0; }
        h2 { color: #6C3483; margin: 8px 0; }
        h3 { color: #1A5276; margin: 6px 0; }
      </style>
    </head><body>${code}</body></html>`);
    doc.close();
  } catch (e) {}
}

// ===================== KONTROL =====================
function checkAnswer() {
  const task = TASKS[currentTaskIndex];
  const userCode = document.getElementById('codeEditor').value.trim();
  const feedback = document.getElementById('feedbackBox');

  if (currentStudent.completedTasks.includes(task.id)) {
    showFeedback('info', '✅ Bu görevi zaten tamamladınız! Bir sonraki göreve geçin.');
    return;
  }

  const result = validateAnswer(userCode, task);

  if (result.correct) {
    // Başarı
    currentStudent = Storage.completeTask(currentStudent.name, task.id, task.starValue);
    showFeedback('success', `🎉 Harika! ${task.starValue} yıldız kazandın!`);
    triggerStarAnimation(task.starValue);
    updateHeader();
    updateSidebarTasks();

    if (currentStudent.completedTasks.length === 15) {
      setTimeout(() => showCompletion(), 2500);
    } else {
      setTimeout(() => {
        currentTaskIndex = (currentStudent.currentTask || 1) - 1;
        loadTask(currentTaskIndex);
      }, 2200);
    }
  } else {
    showFeedback('error', `❌ ${result.message}`);
  }
}

function validateAnswer(userCode, task) {
  try {
    const parser = new DOMParser();
    const userDoc = parser.parseFromString(`<div id="root">${userCode}</div>`, 'text/html');
    const solDoc = parser.parseFromString(`<div id="root">${task.solution}</div>`, 'text/html');

    const userRoot = userDoc.getElementById('root');
    const solRoot = solDoc.getElementById('root');

    // Tag sayısını karşılaştır
    const userTags = Array.from(userRoot.querySelectorAll('*')).map(e => e.tagName.toLowerCase()).sort();
    const solTags = Array.from(solRoot.querySelectorAll('*')).map(e => e.tagName.toLowerCase()).sort();

    if (userTags.join(',') !== solTags.join(',')) {
      const missing = solTags.filter(t => !userTags.includes(t));
      const extra = userTags.filter(t => !solTags.includes(t));
      let msg = 'Etiket yapısı yanlış.';
      if (missing.length) msg += ` Eksik: ${[...new Set(missing)].map(t => `<${t}>`).join(', ')}`;
      if (extra.length) msg += ` Fazla: ${[...new Set(extra)].map(t => `<${t}>`).join(', ')}`;
      return { correct: false, message: msg };
    }

    // Attribute kontrolü
    const userEls = Array.from(userRoot.querySelectorAll('*'));
    const solEls = Array.from(solRoot.querySelectorAll('*'));

    for (let i = 0; i < solEls.length; i++) {
      const se = solEls[i];
      const ue = userEls[i];
      if (!ue) continue;

      for (const attr of se.attributes) {
        const userVal = ue.getAttribute(attr.name);
        if (userVal === null) {
          return { correct: false, message: `"${se.tagName.toLowerCase()}" etiketinde "${attr.name}" attribute eksik.` };
        }
        // reversed boolean attr için özel kontrol
        if (attr.name === 'reversed') continue;
        if (userVal.toLowerCase() !== attr.value.toLowerCase()) {
          return { correct: false, message: `"${attr.name}" attribute değeri yanlış. Beklenen: "${attr.value}", Yazdığın: "${userVal}"` };
        }
      }
    }

    // İç içe yapı kontrolü
    const solStructure = getStructure(solRoot);
    const userStructure = getStructure(userRoot);
    if (solStructure !== userStructure) {
      return { correct: false, message: 'Liste yapısı (iç içe etiketler) doğru değil. İpucuna bakabilirsin.' };
    }

    return { correct: true };
  } catch (e) {
    // Fallback: basit string karşılaştırma
    const normalize = s => s.replace(/\s+/g, ' ').trim().toLowerCase();
    if (normalize(userCode) === normalize(task.solution)) {
      return { correct: true };
    }
    return { correct: false, message: 'Kod yapısında hata var. Lütfen tekrar dene.' };
  }
}

function getStructure(el) {
  return Array.from(el.children).map(c =>
    `${c.tagName}(${getStructure(c)})`
  ).join(',');
}

// ===================== GERİ BİLDİRİM =====================
function showFeedback(type, message) {
  const box = document.getElementById('feedbackBox');
  box.className = `feedback-box feedback-${type}`;
  box.innerHTML = message;
  box.style.display = 'block';
}

// ===================== YILDIZ ANİMASYONU =====================
function triggerStarAnimation(count) {
  const container = document.getElementById('starBurst');
  container.innerHTML = '';
  container.style.display = 'flex';

  for (let i = 0; i < Math.min(count * 3, 15); i++) {
    const star = document.createElement('div');
    star.className = 'burst-star';
    star.textContent = '⭐';
    star.style.cssText = `
      position: absolute;
      font-size: ${20 + Math.random() * 20}px;
      left: ${Math.random() * 80 + 10}%;
      top: ${Math.random() * 80 + 10}%;
      animation: starFloat ${0.8 + Math.random() * 0.8}s ease-out forwards;
      animation-delay: ${Math.random() * 0.3}s;
      opacity: 0;
    `;
    container.appendChild(star);
  }

  setTimeout(() => {
    container.innerHTML = '';
    container.style.display = 'none';
  }, 2500);
}

// ===================== İPUCU =====================
let hintUsed = false;

function showHint() {
  const task = TASKS[currentTaskIndex];
  const hintBox = document.getElementById('hintBox');
  const btn = document.getElementById('hintBtn');

  if (hintBox.style.display === 'block') {
    hintBox.style.display = 'none';
    btn.textContent = '💡 İpucunu Göster (-1 ⭐)';
    return;
  }

  // İlk kez açılıyorsa 1 yıldız düş
  if (!hintUsed && currentStudent) {
    hintUsed = true;
    if (currentStudent.stars > 0) {
      currentStudent.stars = Math.max(0, currentStudent.stars - 1);
      Storage.saveStudent(currentStudent.name, currentStudent);
      updateHeader();
      showFeedback('info', '💡 İpucu açıldı! 1 yıldız düşüldü.');
    } else {
      showFeedback('info', '💡 İpucu açıldı!');
    }
    btn.textContent = '🙈 İpucunu Gizle';
  } else if (hintUsed) {
    btn.textContent = '🙈 İpucunu Gizle';
  }

  // Tam çözümü göster
  const escapedSolution = task.solution
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  hintBox.innerHTML =
    '<div class="hint-tip"><strong>💡 İpucu:</strong> ' + task.hint + '</div>' +
    '<div class="hint-solution-label">✅ Tam Çözüm:</div>' +
    '<pre class="hint-solution-code">' + escapedSolution + '</pre>';
  hintBox.style.display = 'block';
}

// ===================== HEADER GÜNCELLEME =====================
function updateHeader() {
  if (!currentStudent) return;
  const completed = currentStudent.completedTasks.length;
  const pct = Math.round((completed / 15) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = `${completed}/15`;
  document.getElementById('starCount').textContent = currentStudent.stars || 0;
}

// ===================== SIDEBAR GÖREVLER =====================
function updateSidebarTasks() {
  const list = document.getElementById('taskSidebarList');
  list.innerHTML = '';
  TASKS.forEach((task, idx) => {
    const li = document.createElement('li');
    const isDone = currentStudent && currentStudent.completedTasks.includes(task.id);
    const isCurrent = idx === currentTaskIndex;
    const isLocked = !isDone && !isCurrent;

    li.className = 'sidebar-task' + (isDone ? ' done' : '') + (isCurrent ? ' active' : '') + (isLocked ? ' locked' : '');
    li.innerHTML =
      '<span class="task-icon">' + (isDone ? '✅' : isLocked ? '🔒' : isCurrent ? '📝' : '⭕') + '</span>' +
      '<span>' + task.id + '. ' + task.title + '</span>';

    li.style.cursor = isCurrent ? 'default' : 'not-allowed';
    li.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      if (isCurrent) return;
      if (isDone) {
        showFeedback('info', '⚠️ Tamamlanmış göreve dönemezsin. Sırayla ilerlemelisin!');
      } else {
        showFeedback('info', '🔒 Bu görev kilitli! Önce mevcut görevi tamamla.');
      }
    });
    list.appendChild(li);
  });
}

// ===================== TEST BAŞLAT =====================
function startQuiz() {
  if (!currentStudent || currentStudent.completedTasks.length < 15) {
    showFeedback('error', '⚠️ Testi başlatmak için önce tüm 15 görevi tamamlamalısın!');
    return;
  }
  quizState = { currentQ: 0, score: 0, answers: [] };
  document.getElementById('mainContent').classList.add('hidden');
  document.getElementById('quizSection').classList.remove('hidden');
  loadQuestion();
}

function loadQuestion() {
  const q = QUIZ_QUESTIONS[quizState.currentQ];
  document.getElementById('quizQuestionNum').textContent = `Soru ${quizState.currentQ + 1}/${QUIZ_QUESTIONS.length}`;
  document.getElementById('quizQuestionText').innerHTML = q.question.replace(/\n/g, '<br>');
  const opts = document.getElementById('quizOptions');
  opts.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `<span class="opt-letter">${String.fromCharCode(65 + i)}</span> ${opt}`;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    opts.appendChild(btn);
  });
  document.getElementById('quizFeedback').style.display = 'none';
  document.getElementById('quizNextBtn').style.display = 'none';
}

function selectAnswer(index, btn) {
  const q = QUIZ_QUESTIONS[quizState.currentQ];
  const opts = document.querySelectorAll('.quiz-option');
  opts.forEach(b => b.disabled = true);

  if (index === q.correct) {
    btn.classList.add('correct');
    quizState.score++;
  } else {
    btn.classList.add('wrong');
    opts[q.correct].classList.add('correct');
  }

  const fb = document.getElementById('quizFeedback');
  fb.innerHTML = `💡 <strong>Açıklama:</strong> ${q.explanation}`;
  fb.style.display = 'block';
  document.getElementById('quizNextBtn').style.display = 'block';
}

function nextQuestion() {
  quizState.currentQ++;
  if (quizState.currentQ >= QUIZ_QUESTIONS.length) {
    showQuizResult();
  } else {
    loadQuestion();
  }
}

function showQuizResult() {
  currentStudent = Storage.saveQuizScore(currentStudent.name, quizState.score, QUIZ_QUESTIONS.length);
  const pct = Math.round((quizState.score / QUIZ_QUESTIONS.length) * 100);
  document.getElementById('quizSection').classList.add('hidden');
  document.getElementById('quizResult').classList.remove('hidden');
  document.getElementById('quizResultScore').textContent = `${quizState.score}/${QUIZ_QUESTIONS.length}`;
  document.getElementById('quizResultPercent').textContent = `%${pct}`;
  let msg = pct >= 80 ? '🏆 Mükemmel!' : pct >= 60 ? '👍 İyi iş!' : '📚 Biraz daha çalış!';
  document.getElementById('quizResultMsg').textContent = msg;
}

function backToMain() {
  document.getElementById('quizSection').classList.add('hidden');
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('mainContent').classList.remove('hidden');
}

// ===================== TAMAMLAMA =====================
function showCompletion() {
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('completionScreen').classList.remove('hidden');
  document.getElementById('completionName').textContent = currentStudent.name;
  document.getElementById('completionStars').textContent = currentStudent.stars;
  triggerConfetti();
}

function triggerConfetti() {
  const container = document.getElementById('confettiContainer');
  const colors = ['#FF6B6B','#FFE66D','#4ECDC4','#45B7D1','#96CEB4','#DDA0DD','#FF8C69'];
  for (let i = 0; i < 120; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-delay: ${Math.random() * 3}s;
      animation-duration: ${2 + Math.random() * 3}s;
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
    `;
    container.appendChild(piece);
  }
}

// ===================== ÖĞRETMEN PANELİ =====================
let teacherTapCount = 0;
let teacherTapTimer = null;
function teacherTap() {
  teacherTapCount++;
  clearTimeout(teacherTapTimer);
  teacherTapTimer = setTimeout(() => teacherTapCount = 0, 2000);
  if (teacherTapCount >= 5) {
    teacherTapCount = 0;
    Teacher.promptPassword();
  }
}

// ===================== EVENT LISTENERS =====================
document.addEventListener('DOMContentLoaded', () => {
  // Enter tuşu ile giriş
  const nameInput = document.getElementById('studentName');
  if (nameInput) {
    nameInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') startApp();
    });
  }

  // Editör değişince önizleme güncelle
  const editor = document.getElementById('codeEditor');
  if (editor) {
    editor.addEventListener('input', updatePreview);
    // Tab tuşu desteği
    editor.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.value = editor.value.substring(0, start) + '  ' + editor.value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 2;
        updatePreview();
      }
    });
  }

  // Öğretmen şifre girişinde Enter
  const pwInput = document.getElementById('teacherPasswordInput');
  if (pwInput) {
    pwInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') Teacher.submitPassword();
      if (e.key === 'Escape') {
        document.getElementById('teacherAuthOverlay').classList.add('hidden');
      }
    });
  }
});
