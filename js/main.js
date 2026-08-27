/**
 * ApexEd Coaching Institute - Main Application Script
 */

document.addEventListener('DOMContentLoaded', () => {
  const App = {
    data: window.APEX_DATA,
    theme: localStorage.getItem('apex_theme') || 'dark',

    init() {
      this.initTheme();
      this.initMobileNav();
      this.initScrollSpy();
      this.initStatsCounter();
      this.renderSubjects();
      this.initRoadmapStepper();
      this.initToolsNavigation();
      this.renderCourses();
      this.initCourseFilters();
      this.initBookingModal();
      this.initSubModules();
    },

    // ------------------------------------------------------------------------
    // 1. Theme Switcher (Dark / Light Mode)
    // ------------------------------------------------------------------------
    initTheme() {
      document.documentElement.setAttribute('data-theme', this.theme);
      const themeBtn = document.getElementById('theme-toggle-btn');
      if (themeBtn) {
        this.updateThemeIcon(themeBtn);
        themeBtn.addEventListener('click', () => {
          this.theme = this.theme === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', this.theme);
          localStorage.setItem('apex_theme', this.theme);
          this.updateThemeIcon(themeBtn);
        });
      }
    },

    updateThemeIcon(btn) {
      if (this.theme === 'dark') {
        btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
        btn.setAttribute('title', 'Switch to Light Theme');
      } else {
        btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
        btn.setAttribute('title', 'Switch to Dark Theme');
      }
    },

    // ------------------------------------------------------------------------
    // 2. Navigation & Mobile Menu
    // ------------------------------------------------------------------------
    initMobileNav() {
      const toggle = document.getElementById('mobile-menu-toggle');
      const navLinks = document.getElementById('nav-links-menu');
      if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
          navLinks.classList.toggle('open');
        });
        navLinks.querySelectorAll('a').forEach(link => {
          link.addEventListener('click', () => navLinks.classList.remove('open'));
        });
      }
    },

    initScrollSpy() {
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('.nav-link');

      window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(sec => {
          const secTop = sec.offsetTop - 120;
          if (window.scrollY >= secTop) {
            current = sec.getAttribute('id');
          }
        });

        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
          }
        });
      });
    },

    // ------------------------------------------------------------------------
    // 3. Animated Stats Counter
    // ------------------------------------------------------------------------
    initStatsCounter() {
      const statElements = document.querySelectorAll('.stat-number');
      let counted = false;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !counted) {
            counted = true;
            statElements.forEach(el => {
              const target = el.getAttribute('data-target');
              if (target) {
                this.animateValue(el, target);
              }
            });
          }
        });
      }, { threshold: 0.5 });

      const statsBar = document.querySelector('.stats-bar');
      if (statsBar) observer.observe(statsBar);
    },

    animateValue(el, targetStr) {
      const isPercent = targetStr.includes('%');
      const isRatio = targetStr.includes(':');
      const isPlus = targetStr.includes('+');
      const isMultiplier = targetStr.includes('x');

      if (isRatio) {
        el.textContent = targetStr;
        return;
      }

      const numericVal = parseFloat(targetStr.replace(/[^\d.-]/g, ''));
      let current = 0;
      const step = numericVal / 40;

      const interval = setInterval(() => {
        current += step;
        if (current >= numericVal) {
          current = numericVal;
          clearInterval(interval);
        }
        let formatted = current % 1 === 0 ? current.toFixed(0) : current.toFixed(1);
        if (isPercent) formatted += '%';
        if (isPlus) formatted += '+';
        if (isMultiplier) formatted += 'x';
        el.textContent = formatted;
      }, 35);
    },

    // ------------------------------------------------------------------------
    // 4. Primary Focus Subjects (Maths & Science) Rendering
    // ------------------------------------------------------------------------
    renderSubjects() {
      const container = document.getElementById('subjects-grid');
      const navTabs = document.getElementById('subject-nav-tabs');
      if (!container || !this.data.subjects) return;

      // Render tab buttons
      if (navTabs) {
        navTabs.innerHTML = `
          <button class="subject-tab-btn active" data-sub="all">All Subjects (Maths & Science)</button>
          ${this.data.subjects.map(s => `
            <button class="subject-tab-btn" data-sub="${s.id}">${s.name}</button>
          `).join('')}
        `;

        navTabs.querySelectorAll('.subject-tab-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            navTabs.querySelectorAll('.subject-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const subId = btn.getAttribute('data-sub');
            this.filterSubjects(subId);
          });
        });
      }

      // Render Cards
      this.filterSubjects('all');
    },

    filterSubjects(filterId) {
      const container = document.getElementById('subjects-grid');
      if (!container) return;

      const filtered = filterId === 'all' 
        ? this.data.subjects 
        : this.data.subjects.filter(s => s.id === filterId);

      container.innerHTML = filtered.map(sub => `
        <div class="subject-card" id="card-${sub.id}">
          <div class="subject-card-top">
            <div class="subject-icon-box" style="background: ${sub.accentColor}22; color: ${sub.accentColor};">
              ${sub.icon}
            </div>
            <div class="subject-weight-badge">
              JEE: ${sub.jeeWeightage.split(' ')[0]} | NEET: ${sub.neetWeightage.split(' ')[0]}
            </div>
          </div>
          
          <h3 class="subject-card-title">${sub.name}</h3>
          <p class="subject-card-tagline">${sub.tagline}</p>

          <div class="subject-modules-list">
            ${sub.modules.map(mod => `
              <div class="subject-module-item">
                <div class="module-header">
                  <span>${mod.title}</span>
                  <span class="module-weight">${mod.weight}</span>
                </div>
                <div class="module-topics-pills">
                  ${mod.topics.map(t => `<span class="topic-pill">${t}</span>`).join('')}
                </div>
                <div class="formula-highlight-box">
                  <div class="formula-label">High-Yield Formula / Principle</div>
                  <div class="formula-code">${mod.keyFormula}</div>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="faculty-snippet">
            <div class="faculty-info-text">
              <h5>${sub.faculty.name}</h5>
              <p>${sub.faculty.credentials} • ${sub.faculty.experience}</p>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="ApexApp.openBookingModal('${sub.name} Mastery Consultation')">
              Free Trial Class
            </button>
          </div>
        </div>
      `).join('');
    },

    switchSubjectTab(subjectId) {
      const navTabs = document.getElementById('subject-nav-tabs');
      if (navTabs) {
        const targetBtn = navTabs.querySelector(`[data-sub="${subjectId}"]`);
        if (targetBtn) targetBtn.click();
      }
    },

    // ------------------------------------------------------------------------
    // 5. Strategic Roadmap Stepper (JEE & NEET)
    // ------------------------------------------------------------------------
    initRoadmapStepper() {
      const stepperContainer = document.getElementById('roadmap-stepper');
      const detailContainer = document.getElementById('roadmap-detail-panel');
      if (!stepperContainer || !this.data.roadmaps) return;

      stepperContainer.innerHTML = this.data.roadmaps.map((r, idx) => `
        <div class="roadmap-step-card ${idx === 0 ? 'active' : ''}" data-step-idx="${idx}">
          <div class="step-num-badge">${r.step}</div>
          <div class="step-target-tag">${r.target}</div>
          <h4 class="step-card-title">${r.phase}</h4>
          <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.4;">${r.tagline}</p>
        </div>
      `).join('');

      stepperContainer.querySelectorAll('.roadmap-step-card').forEach(card => {
        card.addEventListener('click', () => {
          stepperContainer.querySelectorAll('.roadmap-step-card').forEach(c => c.classList.remove('active'));
          card.classList.add('active');
          const idx = parseInt(card.getAttribute('data-step-idx'), 10);
          this.renderRoadmapDetail(idx);
        });
      });

      this.renderRoadmapDetail(0);
    },

    renderRoadmapDetail(idx) {
      const container = document.getElementById('roadmap-detail-panel');
      const r = this.data.roadmaps[idx];
      if (!container || !r) return;

      container.innerHTML = `
        <div>
          <div class="section-badge">${r.target} • Stage ${r.step}</div>
          <h3 style="margin-bottom: 0.75rem;">${r.phase}: ${r.tagline}</h3>
          <p style="margin-bottom: 1.5rem; color: var(--text-secondary); font-size: 1rem;">${r.description}</p>
          
          <h4 style="font-size: 1.05rem; margin-bottom: 0.75rem;">Key Milestones & Deliverables:</h4>
          <ul class="detail-milestone-list">
            ${r.milestones.map(m => `
              <li class="detail-milestone-item">
                <svg class="check-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${m}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="roadmap-metric-box">
          <h4 style="font-size: 1.1rem; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.75rem;">Study Protocol & Metrics</h4>
          
          <div class="metric-row">
            <span class="metric-title">Recommended Study Load</span>
            <span class="metric-val" style="color: var(--primary-light);">${r.weeklyHours}</span>
          </div>
          
          <div class="metric-row">
            <span class="metric-title">Core Focus Areas</span>
            <span class="metric-val" style="font-size: 0.85rem; text-align: right; max-width: 60%;">${r.focusAreas}</span>
          </div>

          <div class="metric-row">
            <span class="metric-title">Platform Diagnostic Tool</span>
            <span class="metric-val" style="color: var(--accent-emerald); font-size: 0.85rem;">${r.recommendedTool}</span>
          </div>

          <button class="btn btn-primary btn-sm" style="width: 100%; margin-top: 0.5rem;" onclick="ApexApp.openBookingModal('${r.phase} Roadmap Consultation')">
            Download Stage ${r.step} Study Planner
          </button>
        </div>
      `;
    },

    // ------------------------------------------------------------------------
    // 6. Interactive Tools Navigation (Rank Predictor / Quiz / Calculator)
    // ------------------------------------------------------------------------
    initToolsNavigation() {
      const navButtons = document.querySelectorAll('.tool-nav-btn');
      const panels = document.querySelectorAll('.tool-view-panel');

      navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          const targetTool = btn.getAttribute('data-tool');
          navButtons.forEach(b => b.classList.remove('active'));
          panels.forEach(p => p.classList.remove('active'));

          btn.classList.add('active');
          const activePanel = document.getElementById(`tool-panel-${targetTool}`);
          if (activePanel) activePanel.classList.add('active');
        });
      });
    },

    switchToolTab(toolName) {
      const navBtn = document.querySelector(`.tool-nav-btn[data-tool="${toolName}"]`);
      if (navBtn) navBtn.click();
    },

    // ------------------------------------------------------------------------
    // 7. Course Catalog & Filters
    // ------------------------------------------------------------------------
    renderCourses() {
      const container = document.getElementById('courses-grid');
      if (!container || !this.data.courses) return;

      this.filterCourses('all');
    },

    initCourseFilters() {
      const filterBtns = document.querySelectorAll('.course-filter-btn');
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          filterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const cat = btn.getAttribute('data-filter');
          this.filterCourses(cat);
        });
      });
    },

    filterCourses(category) {
      const container = document.getElementById('courses-grid');
      if (!container) return;

      const filtered = category === 'all'
        ? this.data.courses
        : this.data.courses.filter(c => c.category === category);

      container.innerHTML = filtered.map(c => `
        <div class="course-card">
          <div class="course-target-pill">${c.target}</div>
          <h3 class="course-title">${c.title}</h3>
          
          <div class="course-meta-row">
            <span>⏱️ ${c.duration}</span>
            <span>📍 ${c.mode}</span>
          </div>

          <ul class="course-feature-list">
            ${c.features.map(f => `
              <li class="course-feature-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-light)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${f}</span>
              </li>
            `).join('')}
          </ul>

          <div class="seat-bar-wrap">
            <div class="seat-label">
              <span>Seats Filling Fast: ${c.seatsLeft} left</span>
              <span>Starts: ${c.startDate}</span>
            </div>
            <div class="seat-bar-bg">
              <div class="seat-bar-fill" style="width: ${((c.totalSeats - c.seatsLeft) / c.totalSeats) * 100}%"></div>
            </div>
          </div>

          <div class="course-price-row">
            <div>
              <div class="course-price">${c.priceAnnual}</div>
              <span style="font-size: 0.75rem; color: var(--accent-emerald); font-weight: 700;">${c.scholarshipEligible}</span>
            </div>
            <button class="btn btn-primary btn-sm" onclick="ApexApp.openBookingModal('${c.title}')">
              Enroll Now
            </button>
          </div>
        </div>
      `).join('');
    },

    // ------------------------------------------------------------------------
    // 8. Demo Booking Modal & Toast System
    // ------------------------------------------------------------------------
    initBookingModal() {
      this.modalOverlay = document.getElementById('booking-modal-overlay');
      this.modalCloseBtn = document.getElementById('booking-modal-close');
      this.modalForm = document.getElementById('booking-modal-form');
      this.modalCourseTitle = document.getElementById('modal-course-title');

      if (this.modalCloseBtn && this.modalOverlay) {
        this.modalCloseBtn.addEventListener('click', () => this.closeBookingModal());
        this.modalOverlay.addEventListener('click', (e) => {
          if (e.target === this.modalOverlay) this.closeBookingModal();
        });
      }

      if (this.modalForm) {
        this.modalForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('booking-name').value;
          const phone = document.getElementById('booking-phone').value;
          const targetExam = document.getElementById('booking-exam').value;

          if (!name || !phone) {
            this.showToast('Please fill all required fields', 'error');
            return;
          }

          this.closeBookingModal();
          this.showToast(`🎉 Success! Demo class confirmed for ${name}. Our academic counselor will call you shortly on ${phone}.`, 'success');
          this.modalForm.reset();
        });
      }
    },

    openBookingModal(courseName = "Free Diagnostic Demo Session") {
      if (!this.modalOverlay) return;
      if (this.modalCourseTitle) {
        this.modalCourseTitle.textContent = `Reserve Your Spot: ${courseName}`;
      }
      this.modalOverlay.classList.add('open');
    },

    closeBookingModal() {
      if (this.modalOverlay) this.modalOverlay.classList.remove('open');
    },

    showToast(message, type = 'success') {
      const container = document.getElementById('toast-container') || this.createToastContainer();
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.style.borderColor = type === 'success' ? 'var(--accent-emerald)' : 'var(--accent-rose)';
      toast.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${type === 'success' ? 'var(--accent-emerald)' : 'var(--accent-rose)'}" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="${type === 'success' ? 'm9 12 2 2 4-4' : 'm15 9-6 6M9 9l6 6'}"/></svg>
        <span>${message}</span>
      `;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 4500);
    },

    createToastContainer() {
      const c = document.createElement('div');
      c.id = 'toast-container';
      c.className = 'toast-container';
      document.body.appendChild(c);
      return c;
    },

    // ------------------------------------------------------------------------
    // 9. Instantiate Sub-Modules (Quiz, Predictor, Chatbot)
    // ------------------------------------------------------------------------
    initSubModules() {
      if (window.PredictorAndCalculator) {
        this.calculator = new window.PredictorAndCalculator(this.data);
      }
      if (window.QuizEngine) {
        this.quiz = new window.QuizEngine(this.data.quizQuestions);
        this.quiz.startQuiz();
      }
      if (window.ChatbotSimulator) {
        this.chatbot = new window.ChatbotSimulator(this.data);
      }
    }
  };

  window.ApexApp = App;
  App.init();
});
