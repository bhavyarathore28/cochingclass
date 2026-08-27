/**
 * ApexEd Diagnostic Quiz & Mock Assessment Simulator
 */

class QuizEngine {
  constructor(questions) {
    this.questions = questions;
    this.currentIndex = 0;
    this.userAnswers = {};
    this.timeRemaining = 300; // 5 minutes in seconds
    this.timerInterval = null;
    this.isCompleted = false;

    this.initDOMElements();
    this.attachEvents();
  }

  initDOMElements() {
    this.container = document.getElementById('quiz-container');
    this.progressBar = document.getElementById('quiz-progress-bar');
    this.progressText = document.getElementById('quiz-progress-text');
    this.timerDisplay = document.getElementById('quiz-timer-display');
    this.questionSubject = document.getElementById('quiz-q-subject');
    this.questionText = document.getElementById('quiz-q-text');
    this.optionsContainer = document.getElementById('quiz-options-container');
    this.prevBtn = document.getElementById('quiz-prev-btn');
    this.nextBtn = document.getElementById('quiz-next-btn');
    this.submitBtn = document.getElementById('quiz-submit-btn');
    this.resultContainer = document.getElementById('quiz-result-container');
    this.quizCard = document.getElementById('quiz-active-card');
  }

  attachEvents() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.navigate(-1));
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.navigate(1));
    }
    if (this.submitBtn) {
      this.submitBtn.addEventListener('click', () => this.submitQuiz());
    }
  }

  startQuiz() {
    this.currentIndex = 0;
    this.userAnswers = {};
    this.timeRemaining = 300;
    this.isCompleted = false;

    if (this.resultContainer) this.resultContainer.style.display = 'none';
    if (this.quizCard) this.quizCard.style.display = 'block';

    this.startTimer();
    this.renderQuestion();
  }

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.updateTimerDisplay();

    this.timerInterval = setInterval(() => {
      this.timeRemaining--;
      this.updateTimerDisplay();

      if (this.timeRemaining <= 0) {
        clearInterval(this.timerInterval);
        this.submitQuiz(true);
      }
    }, 1000);
  }

  updateTimerDisplay() {
    if (!this.timerDisplay) return;
    const minutes = Math.floor(this.timeRemaining / 60);
    const seconds = this.timeRemaining % 60;
    this.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    if (this.timeRemaining < 60) {
      this.timerDisplay.parentElement.style.borderColor = 'rgba(244, 63, 94, 0.8)';
      this.timerDisplay.parentElement.style.background = 'rgba(244, 63, 94, 0.2)';
    }
  }

  renderQuestion() {
    const q = this.questions[this.currentIndex];
    if (!q) return;

    if (this.progressText) {
      this.progressText.textContent = `Question ${this.currentIndex + 1} of ${this.questions.length}`;
    }
    if (this.progressBar) {
      const percentage = ((this.currentIndex + 1) / this.questions.length) * 100;
      this.progressBar.style.width = `${percentage}%`;
    }

    if (this.questionSubject) {
      this.questionSubject.textContent = `${q.subject} • ${q.topic} (Est. ${q.timeRecommended})`;
    }
    if (this.questionText) {
      this.questionText.textContent = q.question;
    }

    // Render Options
    if (this.optionsContainer) {
      this.optionsContainer.innerHTML = '';
      q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = `quiz-option-btn ${this.userAnswers[q.id] === opt.key ? 'selected' : ''}`;
        btn.innerHTML = `
          <span class="quiz-option-key">${opt.key}</span>
          <span class="quiz-option-text">${opt.text}</span>
        `;
        btn.addEventListener('click', () => {
          this.selectOption(q.id, opt.key);
        });
        this.optionsContainer.appendChild(btn);
      });
    }

    // Update Navigation Button States
    if (this.prevBtn) {
      this.prevBtn.style.visibility = this.currentIndex === 0 ? 'hidden' : 'visible';
    }
    if (this.nextBtn && this.submitBtn) {
      if (this.currentIndex === this.questions.length - 1) {
        this.nextBtn.style.display = 'none';
        this.submitBtn.style.display = 'inline-flex';
      } else {
        this.nextBtn.style.display = 'inline-flex';
        this.submitBtn.style.display = 'none';
      }
    }
  }

  selectOption(qId, key) {
    this.userAnswers[qId] = key;
    this.renderQuestion();
  }

  navigate(direction) {
    const nextIdx = this.currentIndex + direction;
    if (nextIdx >= 0 && nextIdx < this.questions.length) {
      this.currentIndex = nextIdx;
      this.renderQuestion();
    }
  }

  submitQuiz(autoSubmit = false) {
    if (this.isCompleted) return;
    this.isCompleted = true;
    clearInterval(this.timerInterval);

    let score = 0;
    let correctCount = 0;
    let attemptedCount = 0;

    const breakdown = this.questions.map(q => {
      const selected = this.userAnswers[q.id];
      const isAttempted = !!selected;
      const isCorrect = selected === q.correct;

      if (isAttempted) attemptedCount++;
      if (isCorrect) {
        score += 4;
        correctCount++;
      } else if (isAttempted) {
        score -= 1; // Standard JEE/NEET -1 negative marking
      }

      return {
        ...q,
        selected,
        isCorrect,
        isAttempted
      };
    });

    const maxScore = this.questions.length * 4;
    const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

    this.renderResults({
      score,
      maxScore,
      correctCount,
      attemptedCount,
      totalQuestions: this.questions.length,
      accuracy,
      timeTaken: 300 - this.timeRemaining,
      breakdown,
      autoSubmit
    });
  }

  renderResults(res) {
    if (this.quizCard) this.quizCard.style.display = 'none';
    if (!this.resultContainer) return;

    this.resultContainer.style.display = 'block';

    let tierMsg = "Promising Talent!";
    let tierColor = "#10b981";
    if (res.score >= 16) {
      tierMsg = "Outstanding! Top 1% Analytical Aptitude";
      tierColor = "#6366f1";
    } else if (res.score >= 10) {
      tierMsg = "Strong Conceptual Grasp - Ready for Advanced Drills";
      tierColor = "#06b6d4";
    } else {
      tierMsg = "Foundation Re-enforcement Recommended";
      tierColor = "#f59e0b";
    }

    this.resultContainer.innerHTML = `
      <div class="quiz-result-view">
        <div class="quiz-score-circle" style="background: radial-gradient(circle, ${tierColor} 0%, #4f46e5 100%);">
          <span class="score-big">${res.score}</span>
          <span class="score-sub">/ ${res.maxScore} Marks</span>
        </div>
        <h3 style="margin-bottom: 0.5rem;">${tierMsg}</h3>
        <p style="margin-bottom: 1.5rem; color: var(--text-secondary);">
          You attempted <strong>${res.attemptedCount}</strong> of <strong>${res.totalQuestions}</strong> questions with <strong>${res.accuracy}%</strong> accuracy. Time taken: <strong>${Math.floor(res.timeTaken / 60)}m ${res.timeTaken % 60}s</strong>.
        </p>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 2rem;">
          <div style="background: var(--bg-secondary); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">CORRECT (+4)</div>
            <div style="font-size: 1.4rem; font-weight: 800; color: var(--accent-emerald);">${res.correctCount}</div>
          </div>
          <div style="background: var(--bg-secondary); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">INCORRECT (-1)</div>
            <div style="font-size: 1.4rem; font-weight: 800; color: var(--accent-rose);">${res.attemptedCount - res.correctCount}</div>
          </div>
          <div style="background: var(--bg-secondary); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">SCHOLARSHIP TIER</div>
            <div style="font-size: 1.4rem; font-weight: 800; color: var(--primary-light);">${res.score >= 12 ? '75% Waiver' : '45% Waiver'}</div>
          </div>
        </div>

        <div style="text-align: left; margin-bottom: 2rem;">
          <h4 style="margin-bottom: 1rem;">Detailed Question & Concept Breakdown</h4>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${res.breakdown.map((item, idx) => `
              <div style="background: var(--bg-secondary); border: 1px solid ${item.isCorrect ? 'rgba(16, 185, 129, 0.3)' : (item.isAttempted ? 'rgba(244, 63, 94, 0.3)' : 'var(--border-subtle)')}; border-radius: var(--radius-md); padding: 1.2rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.4rem;">
                  <span style="font-size: 0.8rem; font-weight: 700; color: var(--secondary);">Q${idx + 1}: ${item.subject} (${item.topic})</span>
                  <span class="status-badge ${item.isCorrect ? 'status-good' : (item.isAttempted ? 'status-bad' : '')}">
                    ${item.isCorrect ? '✓ Correct (+4)' : (item.isAttempted ? '✗ Incorrect (-1)' : '○ Unattempted (0)')}
                  </span>
                </div>
                <p style="font-weight: 600; font-size: 0.95rem; margin-bottom: 0.6rem; color: var(--text-primary);">${item.question}</p>
                <div style="font-size: 0.85rem; color: var(--text-secondary); background: var(--bg-tertiary); padding: 0.8rem; border-radius: var(--radius-sm); margin-top: 0.5rem;">
                  <strong style="color: var(--primary-light);">Explanation:</strong> ${item.explanation}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <button id="quiz-restart-btn" class="btn btn-secondary">Retake Diagnostic Test</button>
          <button class="btn btn-primary" onclick="window.ApexApp.openBookingModal('Diagnostic Consultation')">Claim Scholarship & Book Demo</button>
        </div>
      </div>
    `;

    const restartBtn = document.getElementById('quiz-restart-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => this.startQuiz());
    }
  }
}

// Export or initialize
window.QuizEngine = QuizEngine;
