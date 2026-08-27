/**
 * ApexEd Intelligent EdTech Assistant Chatbot Simulator
 */

class ChatbotSimulator {
  constructor(appData) {
    this.data = appData;
    this.isOpen = false;
    this.messages = [];

    this.initDOMElements();
    this.attachEvents();
    this.sendInitialGreeting();
  }

  initDOMElements() {
    this.triggerBtn = document.getElementById('chatbot-trigger-btn');
    this.window = document.getElementById('chatbot-window');
    this.closeBtn = document.getElementById('chatbot-close-btn');
    this.messagesContainer = document.getElementById('chatbot-messages');
    this.inputField = document.getElementById('chatbot-input-field');
    this.sendBtn = document.getElementById('chatbot-send-btn');
    this.quickRepliesWrap = document.getElementById('chatbot-quick-replies');
  }

  attachEvents() {
    if (this.triggerBtn) {
      this.triggerBtn.addEventListener('click', () => this.toggleChat());
    }
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.toggleChat(false));
    }
    if (this.sendBtn) {
      this.sendBtn.addEventListener('click', () => this.handleSendMessage());
    }
    if (this.inputField) {
      this.inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.handleSendMessage();
      });
    }

    if (this.quickRepliesWrap) {
      this.quickRepliesWrap.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-reply-chip')) {
          const query = e.target.getAttribute('data-query');
          this.processUserMessage(query);
        }
      });
    }
  }

  toggleChat(forceState = null) {
    this.isOpen = forceState !== null ? forceState : !this.isOpen;
    if (this.window) {
      if (this.isOpen) {
        this.window.classList.add('open');
        if (this.inputField) this.inputField.focus();
      } else {
        this.window.classList.remove('open');
      }
    }
  }

  sendInitialGreeting() {
    setTimeout(() => {
      this.addMessage(
        "bot",
        "👋 Welcome to <strong>ApexEd Academy</strong>! I'm your Academic Advisory Assistant. How can I help you excel in Mathematics, Science, JEE, or NEET today?"
      );
    }, 400);
  }

  addMessage(sender, text) {
    if (!this.messagesContainer) return;

    const msgEl = document.createElement('div');
    msgEl.className = `chat-bubble ${sender}`;
    msgEl.innerHTML = text;
    this.messagesContainer.appendChild(msgEl);
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
  }

  handleSendMessage() {
    if (!this.inputField) return;
    const text = this.inputField.value.trim();
    if (!text) return;

    this.inputField.value = '';
    this.processUserMessage(text);
  }

  processUserMessage(userText) {
    this.addMessage("user", userText);

    // Typing simulation indicator
    const typingId = 'typing-' + Date.now();
    const typingEl = document.createElement('div');
    typingEl.className = 'chat-bubble bot';
    typingEl.id = typingId;
    typingEl.innerHTML = '<em>Thinking & analyzing curriculum...</em>';
    this.messagesContainer.appendChild(typingEl);
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;

    setTimeout(() => {
      const el = document.getElementById(typingId);
      if (el) el.remove();

      const reply = this.generateBotResponse(userText.toLowerCase());
      this.addMessage("bot", reply);
    }, 600);
  }

  generateBotResponse(query) {
    if (query.includes('math') || query.includes('calculus') || query.includes('algebra')) {
      return "📐 <strong>Mathematics Focus:</strong> Our program covers Differential & Integral Calculus (32% JEE weightage), Algebra & Probability (26%), and 2D/3D Coordinate Geometry. Led by Er. Arvind Verma (IIT Bombay AIR 142). <br><br><a href='#subjects' onclick='ApexApp.switchSubjectTab(\"maths\")' style='color: var(--primary-light); font-weight:700;'>Explore Maths Curriculum →</a>";
    }

    if (query.includes('science') || query.includes('physics') || query.includes('chem') || query.includes('bio')) {
      return "🔬 <strong>Science Program:</strong> We provide in-depth conceptual tracks for <strong>Physics</strong> (Classical Mechanics & Electrodynamics), <strong>Chemistry</strong> (Organic Mechanisms & Physical Equilibrium), and <strong>Biology</strong> (100% NCERT decoded for 360/360 in NEET).";
    }

    if (query.includes('step') || query.includes('roadmap') || query.includes('jee') || query.includes('neet')) {
      return "🚀 <strong>Strategic 4-Stage Roadmap:</strong><br>1. Foundation (Class 8-10): Olympiads & NCERT Mastery<br>2. Core Ascent (Class 11): 30 DPPs/day + Error Log<br>3. Dual-Front Sync (Class 12): Boards + Entrance Sync<br>4. Rank Booster Sprint: 60+ CBT Mocks & AIR Accelerator.<br><br><a href='#roadmap' style='color: var(--primary-light); font-weight:700;'>View Interactive Roadmap →</a>";
    }

    if (query.includes('scholarship') || query.includes('fee') || query.includes('cost') || query.includes('price') || query.includes('discount')) {
      return "🎓 <strong>Scholarship & Fees:</strong> You can avail up to <strong>90% tuition fee waiver</strong> through our <strong>Apex-SAT (Admission & Talent Test)</strong>! We also offer 10-month zero-cost EMI. <br><br><a href='#tools' onclick='ApexApp.switchToolTab(\"calculator\")' style='color: var(--primary-light); font-weight:700;'>Open Scholarship Calculator →</a>";
    }

    if (query.includes('demo') || query.includes('admission') || query.includes('book') || query.includes('trial') || query.includes('contact')) {
      return "✨ <strong>Book a Free 1-on-1 Demo Session:</strong> Attend a live class with our IIT/AIIMS faculty and receive a free personalized diagnostic report. <br><br><button class='btn btn-primary btn-sm' onclick='ApexApp.openBookingModal(\"Live Demo Class\")' style='margin-top:0.4rem;'>Book Demo Class Now</button>";
    }

    if (query.includes('faculty') || query.includes('teacher') || query.includes('mentor')) {
      return "👨‍🏫 <strong>Our Elite Faculty:</strong> Over 85% of our mentors are IIT Bombay/Delhi and AIIMS Delhi graduates with 10+ years experience in JEE Advanced & NEET coaching.";
    }

    // Default Fallback
    return "Thank you for reaching out! We specialize in <strong>Maths, Science, JEE & NEET coaching</strong> with personalized AI mistake-tracking and top faculty mentorship. Would you like to check your estimated rank or book a free trial class?";
  }
}

window.ChatbotSimulator = ChatbotSimulator;
