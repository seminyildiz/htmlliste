// storage.js - localStorage işlemleri

const Storage = {
  KEY: 'htmlListApp_students',

  // Tüm öğrenci verilerini getir
  getAllStudents() {
    try {
      const data = localStorage.getItem(this.KEY);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  },

  // Öğrenci verisini getir
  getStudent(name) {
    const all = this.getAllStudents();
    return all[name] || null;
  },

  // Öğrenci oluştur veya mevcut getir
  getOrCreateStudent(name) {
    const existing = this.getStudent(name);
    if (existing) return existing;

    const newStudent = {
      name: name,
      currentTask: 1,
      completedTasks: [],
      stars: 0,
      quizScore: null,
      quizCompleted: false,
      startDate: new Date().toLocaleDateString('tr-TR'),
      lastActivity: new Date().toLocaleDateString('tr-TR'),
      completionPercent: 0
    };

    this.saveStudent(name, newStudent);
    return newStudent;
  },

  // Öğrenci verisini kaydet
  saveStudent(name, data) {
    try {
      const all = this.getAllStudents();
      data.lastActivity = new Date().toLocaleDateString('tr-TR');
      all[name] = data;
      localStorage.setItem(this.KEY, JSON.stringify(all));
      return true;
    } catch (e) {
      console.error('Kaydetme hatası:', e);
      return false;
    }
  },

  // Görev tamamla
  completeTask(name, taskId, stars) {
    const student = this.getOrCreateStudent(name);
    if (!student.completedTasks.includes(taskId)) {
      student.completedTasks.push(taskId);
      student.stars += stars;
    }
    student.currentTask = Math.min(taskId + 1, 15);
    student.completionPercent = Math.round((student.completedTasks.length / 15) * 100);
    this.saveStudent(name, student);
    return student;
  },

  // Quiz sonucunu kaydet
  saveQuizScore(name, score, total) {
    const student = this.getOrCreateStudent(name);
    student.quizScore = score;
    student.quizTotal = total;
    student.quizCompleted = true;
    this.saveStudent(name, student);
    return student;
  },

  // Tüm verileri sil (öğretmen için)
  clearAll() {
    localStorage.removeItem(this.KEY);
  },

  // Tek öğrenci sil
  deleteStudent(name) {
    const all = this.getAllStudents();
    delete all[name];
    localStorage.setItem(this.KEY, JSON.stringify(all));
  }
};
