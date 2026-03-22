// teacher.js - Öğretmen paneli

// XOR obfuscation - şifre düz metin olarak görünmez
const _k = [0x4f, 0x1a, 0x3c, 0x7f, 0x2b, 0x55, 0x38, 0x61];
const _p = [0x7c, 0x2d, 0x04, 0x4e, 0x12, 0x61, 0x0a, 0x57];
function _check(input) {
  const enc = input.split('').map((c, i) => c.charCodeAt(0) ^ _k[i % _k.length]);
  return enc.length === _p.length && enc.every((v, i) => v === _p[i]);
}

const Teacher = {
  isAuthenticated: false,

  authenticate(inputPassword) {
    if (_check(inputPassword)) {
      this.isAuthenticated = true;
      return true;
    }
    return false;
  },

  logout() {
    this.isAuthenticated = false;
    document.getElementById('teacherPanel').classList.add('hidden');
    document.getElementById('teacherOverlay').classList.add('hidden');
  },

  show() {
    if (!this.isAuthenticated) return;
    const students = Storage.getAllStudents();
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '';

    const list = Object.values(students);
    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:20px;color:#888;">Henüz kayıtlı öğrenci yok.</td></tr>';
    } else {
      list.forEach((s, idx) => {
        const quizText = s.quizCompleted ? `${s.quizScore}/${s.quizTotal || 8}` : '—';
        const tr = document.createElement('tr');
        tr.className = idx % 2 === 0 ? 'row-even' : 'row-odd';
        tr.innerHTML = `
          <td>${s.name}</td>
          <td>
            <div class="progress-cell">
              <div class="progress-bar-small">
                <div class="progress-fill-small" style="width:${s.completionPercent || 0}%"></div>
              </div>
              <span>%${s.completionPercent || 0}</span>
            </div>
          </td>
          <td>${quizText}</td>
          <td>⭐ ${s.stars || 0}</td>
          <td>${s.startDate || '—'}</td>
          <td>
            <button class="btn-delete-student" onclick="Teacher.deleteStudentConfirm('${s.name}')">🗑️</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    document.getElementById('teacherOverlay').classList.remove('hidden');
    document.getElementById('teacherPanel').classList.remove('hidden');
  },

  deleteStudentConfirm(name) {
    if (confirm(`"${name}" adlı öğrenciyi silmek istediğinizden emin misiniz?`)) {
      Storage.deleteStudent(name);
      this.show();
    }
  },

  clearAllConfirm() {
    if (confirm('Tüm öğrenci verilerini silmek istediğinizden emin misiniz? Bu işlem geri alınamaz!')) {
      Storage.clearAll();
      this.show();
    }
  },

  promptPassword() {
    const overlay = document.getElementById('teacherAuthOverlay');
    const input = document.getElementById('teacherPasswordInput');
    overlay.classList.remove('hidden');
    input.value = '';
    setTimeout(() => input.focus(), 100);
  },

  submitPassword() {
    const input = document.getElementById('teacherPasswordInput');
    const errEl = document.getElementById('teacherAuthError');
    if (this.authenticate(input.value)) {
      document.getElementById('teacherAuthOverlay').classList.add('hidden');
      this.show();
    } else {
      errEl.textContent = '❌ Yanlış şifre!';
      errEl.style.display = 'block';
      input.value = '';
      setTimeout(() => { errEl.style.display = 'none'; }, 2000);
    }
  }
};
