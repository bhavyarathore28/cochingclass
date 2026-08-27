/**
 * ApexEd Rank Predictor & Scholarship/Fee Calculator Module
 */

class PredictorAndCalculator {
  constructor(data) {
    this.data = data;
    this.currentExam = 'jee'; // 'jee' | 'neet'
    
    this.initPredictor();
    this.initScholarshipCalc();
  }

  // --------------------------------------------------------------------------
  // 1. JEE / NEET Rank & College Predictor
  // --------------------------------------------------------------------------
  initPredictor() {
    this.jeeToggle = document.getElementById('pred-exam-jee');
    this.neetToggle = document.getElementById('pred-exam-neet');
    this.scoreSlider = document.getElementById('pred-score-slider');
    this.scoreDisplay = document.getElementById('pred-score-display');
    this.scoreMaxLabel = document.getElementById('pred-score-max');
    
    this.percentileDisplay = document.getElementById('pred-percentile-val');
    this.rankDisplay = document.getElementById('pred-rank-val');
    this.tierBadge = document.getElementById('pred-tier-badge');
    this.collegesContainer = document.getElementById('pred-colleges-list');

    if (this.jeeToggle) {
      this.jeeToggle.addEventListener('click', () => this.switchExam('jee'));
    }
    if (this.neetToggle) {
      this.neetToggle.addEventListener('click', () => this.switchExam('neet'));
    }
    if (this.scoreSlider) {
      this.scoreSlider.addEventListener('input', (e) => this.handleScoreChange(e.target.value));
    }

    // Initial calculation
    this.calculatePrediction(215);
  }

  switchExam(exam) {
    this.currentExam = exam;
    if (exam === 'jee') {
      this.jeeToggle.classList.add('active');
      this.neetToggle.classList.remove('active');
      this.scoreSlider.min = 0;
      this.scoreSlider.max = 300;
      this.scoreSlider.value = 215;
      if (this.scoreMaxLabel) this.scoreMaxLabel.textContent = '/ 300';
      this.handleScoreChange(215);
    } else {
      this.neetToggle.classList.add('active');
      this.jeeToggle.classList.remove('active');
      this.scoreSlider.min = 0;
      this.scoreSlider.max = 720;
      this.scoreSlider.value = 640;
      if (this.scoreMaxLabel) this.scoreMaxLabel.textContent = '/ 720';
      this.handleScoreChange(640);
    }
  }

  handleScoreChange(scoreVal) {
    const score = parseInt(scoreVal, 10);
    if (this.scoreDisplay) this.scoreDisplay.textContent = score;
    this.calculatePrediction(score);
  }

  calculatePrediction(score) {
    const benchmarks = this.data.predictorData[this.currentExam];
    const match = benchmarks.find(b => score >= b.minScore && score <= b.maxScore) || benchmarks[benchmarks.length - 1];

    if (this.percentileDisplay) {
      this.percentileDisplay.textContent = match.percentile;
    }
    if (this.rankDisplay) {
      this.rankDisplay.textContent = match.rankRange;
    }
    if (this.tierBadge) {
      this.tierBadge.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/></svg>
        ${match.tier}
      `;
    }
    if (this.collegesContainer) {
      this.collegesContainer.innerHTML = match.colleges.map(c => `
        <div class="college-item-chip">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald)" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          <span>${c}</span>
        </div>
      `).join('');
    }
  }

  // --------------------------------------------------------------------------
  // 2. Apex-SAT Scholarship & Tuition Fee Calculator
  // --------------------------------------------------------------------------
  initScholarshipCalc() {
    this.boardSlider = document.getElementById('calc-board-slider');
    this.boardDisplay = document.getElementById('calc-board-display');
    this.satSlider = document.getElementById('calc-sat-slider');
    this.satDisplay = document.getElementById('calc-sat-display');
    this.courseSelect = document.getElementById('calc-course-select');

    this.waiverPercentDisplay = document.getElementById('calc-waiver-percent');
    this.totalFeeDisplay = document.getElementById('calc-total-fee');
    this.netFeeDisplay = document.getElementById('calc-net-fee');
    this.savingsDisplay = document.getElementById('calc-savings-val');
    this.emiDisplay = document.getElementById('calc-emi-val');

    const updateCalc = () => this.computeScholarship();

    if (this.boardSlider) {
      this.boardSlider.addEventListener('input', (e) => {
        if (this.boardDisplay) this.boardDisplay.textContent = `${e.target.value}%`;
        updateCalc();
      });
    }
    if (this.satSlider) {
      this.satSlider.addEventListener('input', (e) => {
        if (this.satDisplay) this.satDisplay.textContent = `${e.target.value}%`;
        updateCalc();
      });
    }
    if (this.courseSelect) {
      this.courseSelect.addEventListener('change', updateCalc);
    }

    // Initial computation
    this.computeScholarship();
  }

  computeScholarship() {
    const boardPct = this.boardSlider ? parseInt(this.boardSlider.value, 10) : 92;
    const satScore = this.satSlider ? parseInt(this.satSlider.value, 10) : 85;
    const baseFee = this.courseSelect ? parseInt(this.courseSelect.value, 10) : 85000;

    // Calculation algorithm based on academic merit + admission test
    let waiverPct = 15; // baseline

    if (boardPct >= 95) waiverPct += 25;
    else if (boardPct >= 90) waiverPct += 20;
    else if (boardPct >= 80) waiverPct += 10;

    if (satScore >= 95) waiverPct += 45;
    else if (satScore >= 85) waiverPct += 35;
    else if (satScore >= 70) waiverPct += 20;
    else if (satScore >= 50) waiverPct += 10;

    // Cap waiver at 90% (100% reserved for state/national rankers)
    waiverPct = Math.min(waiverPct, 90);

    const savings = Math.round(baseFee * (waiverPct / 100));
    const netFee = baseFee - savings;
    const monthlyEmi = Math.round(netFee / 10); // 10-month zero-cost EMI

    if (this.waiverPercentDisplay) this.waiverPercentDisplay.textContent = `${waiverPct}% Waiver`;
    if (this.totalFeeDisplay) this.totalFeeDisplay.textContent = `₹ ${baseFee.toLocaleString('en-IN')}`;
    if (this.netFeeDisplay) this.netFeeDisplay.textContent = `₹ ${netFee.toLocaleString('en-IN')}`;
    if (this.savingsDisplay) this.savingsDisplay.textContent = `₹ ${savings.toLocaleString('en-IN')}`;
    if (this.emiDisplay) this.emiDisplay.textContent = `₹ ${monthlyEmi.toLocaleString('en-IN')} / mo`;
  }
}

window.PredictorAndCalculator = PredictorAndCalculator;
