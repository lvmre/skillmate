// Main Application Entry Point for SAGMA x eduSYMS Proposal
// Self-contained — no ES6 imports. All data inlined.

var featuresData = [
  { id:1, icon:'📚', title:'Full LMS Capability', description:'Complete learning management system with course creation, enrollment, and delivery.', details:['Course creation and management','Student enrollment tracking','Content delivery system','Progress monitoring'] },
  { id:2, icon:'📖', title:'Study Material Access', description:'Centralized repository for all learning materials with offline capability.', details:['Digital textbook library','Video content streaming','Downloadable resources','Offline access mode'] },
  { id:3, icon:'📝', title:'Assignments and PQ Submissions', description:'Digital assignment submission with automated grading and feedback.', details:['Online submission portal','Plagiarism detection','Automated grading','Feedback system'] },
  { id:4, icon:'✏️', title:'Tutor Marking', description:'Streamlined marking interface with rubrics and bulk grading options.', details:['Digital marking tools','Rubric-based assessment','Bulk processing','Grade analytics'] },
  { id:5, icon:'📋', title:'Online Assessments', description:'Comprehensive assessment tools with various question types and instant feedback.', details:['Multiple question types','Time-limited tests','Instant scoring','Performance analytics'] },
  { id:6, icon:'🔒', title:'Online Exams', description:'Secure examination environment with proctoring and integrity monitoring.', details:['Secure exam browser','AI proctoring','Identity verification','Real-time monitoring'] },
  { id:7, icon:'🤖', title:'AI Proctoring', description:'Advanced AI-powered monitoring to ensure exam integrity and fairness.', details:['Behavioral analysis','Environment scanning','Suspicious activity detection','Automated reporting'] },
  { id:8, icon:'🛡️', title:'Academic Integrity Engine', description:'Comprehensive plagiarism detection and academic honesty monitoring.', details:['Plagiarism detection','Source verification','Citation analysis','Integrity reporting'] },
  { id:9, icon:'🏆', title:'Qualification Verification', description:'Blockchain-based qualification verification for employers and institutions.', details:['Digital certificates','Blockchain verification','Employer portal','Credential sharing'] },
  { id:10, icon:'📝', title:'Private Notes', description:'Personal note-taking system with organization and search capabilities.', details:['Rich text editor','Tag-based organization','Full-text search','Cloud synchronization'] },
  { id:11, icon:'📓', title:'Logbook and POE Workflow', description:'Portfolio of evidence management with logbook tracking.', details:['Digital logbook','Evidence collection','Progress tracking','Assessment readiness'] },
  { id:12, icon:'📊', title:'Attendance Lists', description:'Digital attendance tracking with automated reporting and analytics.', details:['Digital check-in','Attendance analytics','Automated reporting','Integration with schedules'] },
  { id:13, icon:'📋', title:'CANLIST Automation', description:'Automated compliance and accreditation list management.', details:['Compliance tracking','Accreditation management','Automated reporting','Regulatory updates'] },
  { id:14, icon:'📄', title:'Statement of Results', description:'Automated result generation with official formatting and distribution.', details:['Official transcripts','Digital signatures','Secure distribution','Archive management'] },
  { id:15, icon:'📈', title:'Dashboards', description:'Real-time analytics dashboards for all user types and management levels.', details:['Student performance','Tutor workload','Course completion','Financial metrics'] },
  { id:16, icon:'💬', title:'Communication Tracking', description:'Centralized communication system with message tracking and analytics.', details:['Internal messaging','Announcement system','Communication analytics','Audit trail'] },
  { id:17, icon:'📊', title:'Reporting Engine', description:'Advanced reporting with customizable dashboards and data visualization.', details:['Custom reports','Data visualization','Scheduled reports','Export capabilities'] },
  { id:18, icon:'📱', title:'Mobile/Offline Capability', description:'Full mobile app with offline sync for remote learning scenarios.', details:['Native mobile apps','Offline synchronization','Push notifications','Mobile-optimized UI'] },
  { id:19, icon:'🧠', title:'AI Layer / Chatbot', description:'Intelligent AI assistant for student support and administrative tasks.', details:['24/7 chat support','Intelligent tutoring','Administrative automation','Predictive analytics'] },
  { id:20, icon:'🎯', title:'Learner Progression Intelligence', description:'AI-powered learning analytics with personalized pathway recommendations.', details:['Learning analytics','Progress prediction','Personalized pathways','Intervention alerts'] }
];

var timelineData = [
  { id:1, phase:'Phase 1', title:'Data Migration and Setup', description:'Comprehensive migration of existing data from Moodle to eduSYMS with system setup and configuration.', duration:'4-6 weeks', deliverables:['Data migration complete','System configuration','User training materials','Technical documentation'] },
  { id:2, phase:'Phase 2', title:'LMS Core and Submissions', description:'Implementation of core LMS functionality including course management and assignment submissions.', duration:'6-8 weeks', deliverables:['Course management system','Assignment submission portal','Basic reporting','User onboarding'] },
  { id:3, phase:'Phase 3', title:'Assessments and Marking', description:'Deployment of assessment tools, grading systems, and tutor marking interfaces.', duration:'4-6 weeks', deliverables:['Online assessment tools','Tutor marking system','Gradebook functionality','Assessment analytics'] },
  { id:4, phase:'Phase 4', title:'Online Exams and Proctoring', description:'Implementation of secure examination environment with AI proctoring capabilities.', duration:'6-8 weeks', deliverables:['Secure exam browser','AI proctoring system','Integrity monitoring','Exam administration'] },
  { id:5, phase:'Phase 5', title:'Reporting and Compliance', description:'Advanced reporting engine, compliance tracking, and administrative dashboards.', duration:'4-6 weeks', deliverables:['Advanced reporting','Compliance tracking','Administrative dashboards','Automated workflows'] },
  { id:6, phase:'Phase 6', title:'AI, Mobile, and uSYMS Learning Intelligence', description:'Final phase with AI features, mobile apps, and adaptive learning intelligence.', duration:'8-10 weeks', deliverables:['AI chatbot assistant','Mobile applications','uSYMS adaptive learning','Advanced analytics'] }
];

var pricingData = []; // Platform subscriptions removed — included in R13,650/month retainer

var demoData = {
  learner: { name:'Sarah Johnson', course:'Business Management', progress:78, upcomingAssignments:[{title:'Marketing Strategy',dueDate:'2024-04-15',status:'pending'},{title:'Financial Analysis',dueDate:'2024-04-18',status:'pending'}], recentGrades:[{assignment:'Business Plan',grade:85,feedback:'Excellent work'},{assignment:'Market Research',grade:92,feedback:'Outstanding analysis'}], notifications:3 },
  admin: { totalStudents:2547, activeCourses:156, completionRate:94.2, averageGrade:81.5, systemHealth:'Excellent', recentActivity:['245 new enrollments this week','18 courses completed','System backup completed','3 support tickets resolved'] },
  mathu: { adaptiveScore:87, weakAreas:['Calculus','Statistics'], strongAreas:['Algebra','Geometry'], recommendedTopics:['Derivatives Practice','Integration Methods','Statistical Analysis'], learningPath:'Advanced Mathematics Track', timeSpent:'42 hours', masteryLevel:'Intermediate' }
};

const overviewData = {
  totalStudents: 2547,
  completionRate: 94.2,
  satisfactionScore: 98,
  systemUptime: 99.8,
  supportResponse: '2 hours',
  costSavings: '75%',
  efficiencyGain: '60%',
  complianceScore: 100
};

var expeditedPhases = [
  { id:1, phase:'Phase 1', title:'Data Migration & Setup', weeks:[1,2,3,4], cost:65000, team:'2 Engineers', color:'#90c23b' },
  { id:2, phase:'Phase 2', title:'LMS Core & Submissions', weeks:[1,2,3,4,5,6], cost:145000, team:'3 Engineers', color:'#7ab32e' },
  { id:3, phase:'Phase 3', title:'Assessments & Marking', weeks:[2,3,4,5,6], cost:95000, team:'2 Engineers', color:'#6aa325' },
  { id:4, phase:'Phase 4', title:'Online Exams & Proctoring', weeks:[3,4,5,6,7,8], cost:175000, team:'3 Engineers + AI Specialist', color:'#5a931c' },
  { id:5, phase:'Phase 5', title:'Reporting & Compliance', weeks:[4,5,6,7,8], cost:115000, team:'2 Engineers + Data Analyst', color:'#4a8313' },
  { id:6, phase:'Phase 6', title:'AI, Mobile & MillMath', weeks:[4,5,6,7,8,9,10], cost:210000, team:'4 Engineers + AI Lead', color:'#3a730a' }
];

var pricingTiers = [
  {
    id: 'balanced',
    name: 'Smart Launch',
    tagline: 'Best value — speed meets savings',
    icon: '⚡',
    timeline: '14–16 Weeks',
    approach: 'Staggered parallel — 2-3 phases running at a time',
    retainer: 13650,
    featured: true,
    badge: 'RECOMMENDED',
    phases: [
      { phase:'Phase 1', title:'Data Migration & Setup', cost:35000, team:'2 Engineers' },
      { phase:'Phase 2', title:'LMS Core & Submissions', cost:85000, team:'2 Engineers' },
      { phase:'Phase 3', title:'Assessments & Marking', cost:55000, team:'2 Engineers' },
      { phase:'Phase 4', title:'Online Exams & Proctoring', cost:95000, team:'2 Engineers + AI Specialist' },
      { phase:'Phase 5', title:'Reporting & Compliance', cost:65000, team:'2 Engineers' },
      { phase:'Phase 6', title:'AI, Mobile & MillMath', cost:110000, team:'3 Engineers + AI Lead' }
    ],
    perks: ['Faster time-to-value', 'Optimised team allocation', 'Parallel workstreams', 'Priority SLA (8hr response)', 'Bi-weekly progress demos']
  }
];

var userJourneys = {
  learner: { title:'Learner Experience', description:'Seamless learning journey from enrollment to certification', features:['Easy course discovery and enrollment','Interactive learning materials','Progress tracking and analytics','Mobile learning on any device','Instant feedback and support','Digital certificates and verification'] },
  tutor: { title:'Tutor Experience', description:'Powerful tools for effective teaching and assessment', features:['Course creation and management','Automated grading assistance','Student progress monitoring','Communication tools','Resource sharing','Performance analytics'] },
  trainingOfficer: { title:'Training Officer Experience', description:'Comprehensive oversight and quality assurance', features:['Program management','Quality assurance tools','Compliance tracking','Reporting dashboards','Accreditation support','Stakeholder communication'] },
  hr: { title:'HR & L&D Experience', description:'Strategic workforce development and training', features:['Skills gap analysis','Training program management','Employee development tracking','ROI measurement','Compliance reporting','Budget management'] },
  finance: { title:'Finance Experience', description:'Financial oversight and cost optimization', features:['Budget tracking','Cost analysis','Revenue reporting','Invoice management','Financial forecasting','Audit compliance'] },
  admin: { title:'SAGMA Admin Experience', description:'Complete system control and governance', features:['System configuration','User management','Security oversight','Data governance','Compliance management','Strategic reporting'] }
};

// ---------------------------------------------------------------------------
// Utility helpers
// ---------------------------------------------------------------------------
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function scrollToElement(element, offset) {
  offset = offset || 0;
  var top = element.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top: top, behavior: 'smooth' });
}

function debounce(func, wait) {
  var timeout;
  return function() {
    var ctx = this, args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(function() { func.apply(ctx, args); }, wait);
  };
}

function initThemeToggle() {
  var saved = localStorage.getItem('edusyms-theme');
  if (saved) { document.documentElement.setAttribute('data-theme', saved); }
  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function() {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('edusyms-theme', next);
    });
  }
}
initThemeToggle();

// ---------------------------------------------------------------------------
// Animation controller (inline, no imports)
// ---------------------------------------------------------------------------
var animationController = {
  init: function() {
    this.setupScrollAnimations();
    this.setupNavScroll();
    this.setupCounters();
  },
  setupScrollAnimations: function() {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right, .stagger-children').forEach(function(el) {
      observer.observe(el);
    });
  },
  setupNavScroll: function() {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) { navbar.classList.add('scrolled'); }
      else { navbar.classList.remove('scrolled'); }
    }, { passive: true });
  },
  setupCounters: function() {
    var counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.dataset.counter, 10);
          var duration = 2000, step = target / (duration / 16), current = 0;
          (function tick() {
            current += step;
            if (current < target) { el.textContent = Math.floor(current); requestAnimationFrame(tick); }
            else { el.textContent = target; }
          })();
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function(c) { obs.observe(c); });
  }
};

// ---------------------------------------------------------------------------
// ProposalApp class
// ---------------------------------------------------------------------------
class ProposalApp {
  constructor() {
    this.currentSection = 'overview';
    this.isLoading = true;
    this.modalOpen = false;
    this.activeUserJourney = 'learner';
    this.init();
  }

  async init() {
    try {
      await this.showLoadingScreen();
      this.setupEventListeners();
      this.initializeNavigation();
      this.loadDynamicContent();
      animationController.init();
      this.setupModals();
      this.setupForms();
      this.hideLoadingScreen();
      console.log('SAGMA x eduSYMS Proposal initialized successfully');
    } catch (error) {
      console.error('Failed to initialize application:', error);
      this.hideLoadingScreen();
    }
  }

  async showLoadingScreen() {
    var el = $('#loading-screen');
    if (el) { el.classList.remove('hidden'); await new Promise(function(r){setTimeout(r,1500);}); }
  }

  hideLoadingScreen() {
    var el = $('#loading-screen');
    if (el) el.classList.add('hidden');
    this.isLoading = false;
  }

  // --- Event listeners ---
  setupEventListeners() {
    var self = this;
    var navToggle = $('#nav-toggle');
    var navMenu = $('#nav-menu');

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
      });
    }

    $$('.nav-link').forEach(function(link) {
      link.addEventListener('click', function() {
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          if (navToggle) navToggle.classList.remove('active');
        }
      });
    });

    this.setupTabGroup('.tab-btn', '.tab-content', 'tab', '');
    this.setupTabGroup('.journey-tab', '.journey-panel', 'user', '-journey');
    this.setupTabGroup('.demo-tab', '.demo-panel', 'demo', '-demo');

    window.addEventListener('scroll', debounce(function() { self.handleScroll(); }, 100));
    window.addEventListener('resize', debounce(function() { self.handleResize(); }, 250));
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && self.modalOpen) self.closeModal();
    });
  }

  setupTabGroup(btnSel, panelSel, dataAttr, panelSuffix) {
    var buttons = $$(btnSel);
    var panels = $$(panelSel);
    buttons.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var target = btn.dataset[dataAttr];
        buttons.forEach(function(b) { b.classList.remove('active'); });
        panels.forEach(function(p) { p.classList.remove('active'); });
        btn.classList.add('active');
        var panel = document.getElementById(target + panelSuffix);
        if (panel) panel.classList.add('active');
      });
    });
  }

  // --- Navigation ---
  initializeNavigation() {
    var self = this;
    this.updateActiveNavLink();
    $$('a[href^="#"]').forEach(function(link) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        var id = link.getAttribute('href').substring(1);
        var el = document.getElementById(id);
        if (el) scrollToElement(el, 80);
      });
    });
  }

  // --- Dynamic content ---
  loadDynamicContent() {
    this.loadFeatures();
    this.loadTimeline();
    this.loadPricing();
    this.loadOverviewStats();
    this.loadKanban();
    this.loadCosts();
  }

  loadFeatures() {
    var grid = $('#features-grid');
    if (!grid) return;
    grid.innerHTML = featuresData.map(function(f) {
      return '<div class="feature-card animate-on-scroll card-hover">' +
        '<div class="feature-header"><div class="feature-icon">' + f.icon + '</div><h3 class="feature-title">' + f.title + '</h3></div>' +
        '<p class="feature-description">' + f.description + '</p>' +
        '<div class="feature-details">' + f.details.map(function(d){ return '<div class="feature-detail">' + d + '</div>'; }).join('') + '</div></div>';
    }).join('');
  }

  loadTimeline() {
    var container = $('#timeline-container');
    if (!container) return;
    container.innerHTML = '<div class="timeline-line"></div><div class="timeline-phases">' +
      timelineData.map(function(p) {
        return '<div class="timeline-phase animate-on-scroll"><div class="phase-content">' +
          '<div class="phase-number">' + p.id + '</div>' +
          '<h3 class="phase-title">' + p.phase + ': ' + p.title + '</h3>' +
          '<p class="phase-description">' + p.description + '</p>' +
          '<div class="phase-duration">' + p.duration + '</div>' +
          '<div class="phase-deliverables">' + p.deliverables.map(function(d){ return '<div class="feature-detail">' + d + '</div>'; }).join('') + '</div>' +
          '</div></div>';
      }).join('') + '</div>';
  }

  loadPricing() {
    var cards = $('#pricing-cards');
    if (!cards) return;
    cards.innerHTML = pricingData.map(function(t) {
      var cls = 'pricing-card animate-on-scroll' + (t.featured ? ' featured' : '') + (t.isAddon ? ' addon' : '');
      return '<div class="' + cls + '">' +
        '<h3 class="pricing-tier">' + t.tier + '</h3>' +
        '<div class="pricing-price">' + t.price + '</div>' +
        '<div class="pricing-period">' + t.period + '</div>' +
        '<ul class="pricing-features">' + t.features.map(function(f){ return '<li>' + f + '</li>'; }).join('') + '</ul>' +
        '<button class="btn-primary btn-shine" onclick="app.selectPricingTier(\'' + t.tier.replace(/'/g,"\\'") + '\')">' + (t.isAddon ? 'Add to Package' : 'Get Started') + '</button></div>';
    }).join('');
  }

  loadOverviewStats() {
    var cards = $$('.floating-card .card-value');
    if (cards.length > 0) {
      if (cards[0]) cards[0].setAttribute('data-counter', overviewData.completionRate || 98);
      if (cards[1]) cards[1].setAttribute('data-counter', Math.floor((overviewData.totalStudents || 2547) / 1000));
      if (cards[2]) cards[2].textContent = '150+';
    }
  }

  loadKanban() {
    var lanes = document.getElementById('kanban-lanes');
    if (!lanes) return;
    var totalWeeks = 10;
    lanes.innerHTML = expeditedPhases.map(function(p) {
      var startWeek = Math.min.apply(null, p.weeks);
      var endWeek = Math.max.apply(null, p.weeks);
      var leftPct = ((startWeek - 1) / totalWeeks * 100);
      var widthPct = ((endWeek - startWeek + 1) / totalWeeks * 100);
      return '<div class="kanban-lane">' +
        '<div class="kanban-label"><strong>' + p.phase + '</strong><span>' + p.title + '</span></div>' +
        '<div class="kanban-track">' +
          '<div class="kanban-bar" style="left:' + leftPct + '%;width:' + widthPct + '%;background:' + p.color + ';">' +
            '<span class="kanban-bar-text">' + p.team + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  loadCosts() {
    var grid = document.getElementById('costs-grid');
    var totalEl = document.getElementById('costs-total');
    if (!grid) return;

    grid.innerHTML = pricingTiers.map(function(tier) {
      var total = 0;
      tier.phases.forEach(function(p) { total += p.cost; });

      var phaseRows = tier.phases.map(function(p) {
        return '<div class="tier-phase-row">' +
          '<span class="tier-phase-name">' + p.phase + '</span>' +
          '<span class="tier-phase-cost">R' + p.cost.toLocaleString() + '</span>' +
        '</div>';
      }).join('');

      var perkItems = tier.perks.map(function(pk) {
        return '<li><span class="tier-check">✓</span> ' + pk + '</li>';
      }).join('');

      return '<div class="tier-card animate-on-scroll' + (tier.featured ? ' tier-featured' : '') + '">' +
        (tier.badge ? '<div class="tier-badge">' + tier.badge + '</div>' : '') +
        '<div class="tier-header">' +
          '<div class="tier-icon">' + tier.icon + '</div>' +
          '<h4 class="tier-name">' + tier.name + '</h4>' +
          '<p class="tier-tagline">' + tier.tagline + '</p>' +
        '</div>' +
        '<div class="tier-timeline-bar">' +
          '<span class="tier-timeline-label">Timeline</span>' +
          '<span class="tier-timeline-value">' + tier.timeline + '</span>' +
        '</div>' +
        '<div class="tier-approach">' + tier.approach + '</div>' +
        '<div class="tier-total-price">R' + total.toLocaleString() + '</div>' +
        '<div class="tier-total-label">Total Development</div>' +
        '<div class="tier-phases">' + phaseRows + '</div>' +
        '<div class="tier-retainer">' +
          '<span>Monthly Retainer</span>' +
          '<span class="tier-retainer-price">R' + tier.retainer.toLocaleString() + '/mo</span>' +
        '</div>' +
        '<ul class="tier-perks">' + perkItems + '</ul>' +
        '<button class="tier-cta' + (tier.featured ? ' tier-cta-primary' : '') + '" onclick="openApprovalModal()">' +
          'Select ' + tier.name + ' →' +
        '</button>' +
      '</div>';
    }).join('');

    if (totalEl) { totalEl.innerHTML = ''; }
  }

  // --- Scroll handlers ---
  handleScroll() {
    this.updateActiveNavLink();
    this.updateScrollProgress();
  }

  handleResize() {
    if (window.innerWidth > 768) {
      var m = $('#nav-menu'), t = $('#nav-toggle');
      if (m && m.classList.contains('active')) { m.classList.remove('active'); if(t) t.classList.remove('active'); }
    }
  }

  updateActiveNavLink() {
    var current = '';
    $$('section[id]').forEach(function(sec) {
      var r = sec.getBoundingClientRect();
      if (r.top <= 100 && r.bottom >= 100) current = sec.id;
    });
    $$('.nav-link').forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
    this.currentSection = current;
  }

  updateScrollProgress() {
    var scrolled = window.pageYOffset;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    var bar = $('.scroll-indicator');
    if (bar && height > 0) bar.style.transform = 'scaleX(' + (scrolled / height) + ')';
  }

  // --- Modals ---
  setupModals() {
    var self = this;
    var overlay = $('#modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) {
        if (e.target === overlay) self.closeModal();
      });
    }
  }

  openModal(content) {
    var overlay = $('#modal-overlay'), mc = $('#modal-content');
    if (overlay && mc) {
      mc.innerHTML = content;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      this.modalOpen = true;
    }
  }

  closeModal() {
    var overlay = $('#modal-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      this.modalOpen = false;
    }
  }

  // --- Forms ---
  setupForms() {
    var self = this;
    $$('.contact-form, .booking-form, .approval-form, .workshop-form, .planning-form').forEach(function(form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        self.showSuccess('Thank you! We will be in touch within 24 hours.');
        form.reset();
        setTimeout(function(){ self.closeModal(); }, 2000);
      });
    });
  }

  // --- Pricing selection ---
  selectPricingTier(tier) {
    this.openModal(
      '<div class="modal-header"><h2>Selected: ' + tier + '</h2><button class="modal-close" onclick="app.closeModal()">&times;</button></div>' +
      '<div class="modal-body"><p>Thank you for your interest in the <strong>' + tier + '</strong> package.</p>' +
      '<p>Our team will contact you within 24 hours to discuss your requirements and next steps.</p>' +
      '<div class="modal-actions"><button class="btn-primary" onclick="app.closeModal()">Got it</button></div></div>'
    );
  }

  // --- Notifications ---
  showSuccess(message) { this.showNotification(message, 'success'); }
  showError(message) { this.showNotification(message, 'error'); }

  showNotification(message, type) {
    var n = document.createElement('div');
    n.className = 'notification notification-' + (type || 'info');
    n.textContent = message;
    document.body.appendChild(n);
    setTimeout(function(){ n.classList.add('show'); }, 10);
    setTimeout(function(){ n.classList.remove('show'); setTimeout(function(){ n.remove(); }, 300); }, 5000);
  }
}

// ---------------------------------------------------------------------------
// Global functions for inline onclick handlers (OUTSIDE the class)
// ---------------------------------------------------------------------------
window.scrollToSection = function(sectionId) {
  var el = document.getElementById(sectionId);
  if (el) scrollToElement(el, 80);
};

window.openBookingModal = function() {
  if (!window.app) return;
  window.app.openModal(
    '<div class="modal-header"><h2>Book Strategy Session</h2><button class="modal-close" onclick="app.closeModal()">&times;</button></div>' +
    '<div class="modal-body"><form class="booking-form">' +
    '<div class="form-group"><label for="bk-name">Full Name</label><input type="text" id="bk-name" name="name" required></div>' +
    '<div class="form-group"><label for="bk-email">Email</label><input type="email" id="bk-email" name="email" required></div>' +
    '<div class="form-group"><label for="bk-company">Company</label><input type="text" id="bk-company" name="company" required></div>' +
    '<div class="form-group"><label for="bk-date">Preferred Date</label><input type="date" id="bk-date" name="date" required></div>' +
    '<div class="form-group"><label for="bk-msg">Message (Optional)</label><textarea id="bk-msg" name="message" rows="4"></textarea></div>' +
    '<div class="modal-actions"><button type="submit" class="btn-primary">Book Session</button><button type="button" class="btn-secondary" onclick="app.closeModal()">Cancel</button></div>' +
    '</form></div>'
  );
};

window.openApprovalModal = function() {
  if (!window.app) return;
  window.app.openModal(
    '<div class="modal-header"><h2>Approve Proposal</h2><button class="modal-close" onclick="app.closeModal()">&times;</button></div>' +
    '<div class="modal-body"><p>Ready to transform SAGMA\'s digital learning future?</p>' +
    '<form class="approval-form">' +
    '<div class="form-group"><label for="ap-name">Your Name</label><input type="text" id="ap-name" name="approver_name" required></div>' +
    '<div class="form-group"><label for="ap-email">Email</label><input type="email" id="ap-email" name="approver_email" required></div>' +
    '<div class="form-group"><label for="ap-role">Role</label><select id="ap-role" name="approver_role" required><option value="">Select your role</option><option value="executive">Executive</option><option value="director">Director</option><option value="manager">Manager</option><option value="stakeholder">Stakeholder</option></select></div>' +
    '<div class="form-group"><label for="ap-comments">Comments</label><textarea id="ap-comments" name="comments" rows="4" placeholder="Any specific requirements or questions..."></textarea></div>' +
    '<div class="modal-actions"><button type="submit" class="btn-primary">Submit Approval</button><button type="button" class="btn-secondary" onclick="app.closeModal()">Cancel</button></div>' +
    '</form></div>'
  );
};

window.openWorkshopModal = function() {
  if (!window.app) return;
  window.app.openModal(
    '<div class="modal-header"><h2>Schedule Joint Workshop</h2><button class="modal-close" onclick="app.closeModal()">&times;</button></div>' +
    '<div class="modal-body"><p>Let\'s schedule a workshop to discuss the migration plan.</p>' +
    '<form class="workshop-form">' +
    '<div class="form-group"><label for="ws-name">Your Name</label><input type="text" id="ws-name" name="name" required></div>' +
    '<div class="form-group"><label for="ws-email">Email</label><input type="email" id="ws-email" name="email" required></div>' +
    '<div class="form-group"><label for="ws-parts">Number of Participants</label><select id="ws-parts" name="participants" required><option value="">Select number</option><option value="1-5">1-5</option><option value="6-10">6-10</option><option value="11-20">11-20</option><option value="20+">20+</option></select></div>' +
    '<div class="form-group"><label for="ws-date">Preferred Date</label><input type="date" id="ws-date" name="date" required></div>' +
    '<div class="modal-actions"><button type="submit" class="btn-primary">Schedule Workshop</button><button type="button" class="btn-secondary" onclick="app.closeModal()">Cancel</button></div>' +
    '</form></div>'
  );
};

window.openPlanningModal = function() {
  if (!window.app) return;
  window.app.openModal(
    '<div class="modal-header"><h2>Start Migration Planning</h2><button class="modal-close" onclick="app.closeModal()">&times;</button></div>' +
    '<div class="modal-body"><p>Begin the migration planning process with our expert team.</p>' +
    '<form class="planning-form">' +
    '<div class="form-group"><label for="pl-name">Your Name</label><input type="text" id="pl-name" name="name" required></div>' +
    '<div class="form-group"><label for="pl-email">Email</label><input type="email" id="pl-email" name="email" required></div>' +
    '<div class="form-group"><label for="pl-org">Organization</label><input type="text" id="pl-org" name="organization" required></div>' +
    '<div class="form-group"><label for="pl-sys">Current System Details</label><textarea id="pl-sys" name="current_system" rows="3" placeholder="Tell us about your current Moodle setup..."></textarea></div>' +
    '<div class="form-group"><label for="pl-tl">Preferred Timeline</label><select id="pl-tl" name="timeline_preference" required><option value="">Select timeline</option><option value="immediate">Immediate (within 1 month)</option><option value="quick">Quick (1-3 months)</option><option value="standard">Standard (3-6 months)</option><option value="extended">Extended (6+ months)</option></select></div>' +
    '<div class="modal-actions"><button type="submit" class="btn-primary">Start Planning</button><button type="button" class="btn-secondary" onclick="app.closeModal()">Cancel</button></div>' +
    '</form></div>'
  );
};

window.openContractModal = function() {
  // Open contract in new window with authentication
  const contractUrl = '/contract.html';
  window.open(contractUrl, '_blank', 'width=1200,height=800,scrollbars=yes,resizable=yes');
};

window.downloadContractPDF = function() {
  // Direct download of contract PDF
  window.open('/contract.html?_print=s3cur3', '_blank');
};

// ---------------------------------------------------------------------------
// PDF Download
// ---------------------------------------------------------------------------
window.downloadProposalPDF = function() {
  // Show PDF options modal
  var overlay = document.getElementById('modal-overlay');
  var modalContent = document.getElementById('modal-content');
  if (overlay && modalContent) {
    var session = {};
    try { session = JSON.parse(sessionStorage.getItem('sagma_otp_verified') || '{}'); } catch(e) {}
    var phone = session.phone || '';
    var masked = phone ? ('+27 ' + phone.slice(0,3) + '****' + phone.slice(-2)) : '';

    modalContent.innerHTML =
      '<div class="pdf-modal">' +
        '<button class="modal-close" onclick="closePDFModal()" aria-label="Close">&times;</button>' +
        '<div class="pdf-modal-icon">📄</div>' +
        '<h3>Get Proposal PDF</h3>' +
        '<p class="pdf-modal-sub">Choose how you\'d like to receive the document</p>' +
        '<div class="pdf-modal-options">' +
          '<button class="pdf-option" onclick="closePDFModal();startPrintPDF();">' +
            '<span class="pdf-opt-icon">🖨️</span>' +
            '<span class="pdf-opt-label">Download / Print</span>' +
            '<span class="pdf-opt-desc">Open print-friendly version in browser</span>' +
          '</button>' +
          (phone ?
          '<button class="pdf-option pdf-option-wa" onclick="sendPDFViaWhatsApp()">' +
            '<span class="pdf-opt-icon">💬</span>' +
            '<span class="pdf-opt-label">Send to WhatsApp</span>' +
            '<span class="pdf-opt-desc">Deliver PDF to ' + masked + '</span>' +
          '</button>' : '') +
        '</div>' +
        '<div id="pdf-send-status" class="pdf-send-status"></div>' +
      '</div>';
    overlay.classList.add('active');
    return;
  }
  startPrintPDF();
};

window.closePDFModal = function() {
  var overlay = document.getElementById('modal-overlay');
  if (overlay) overlay.classList.remove('active');
};

window.sendPDFViaWhatsApp = function() {
  var status = document.getElementById('pdf-send-status');
  if (status) {
    status.textContent = 'Sending PDF to WhatsApp...';
    status.className = 'pdf-send-status pdf-sending';
  }
  window.sendProposalPDF(null, function(success, message) {
    if (status) {
      if (success) {
        status.textContent = '✓ PDF sent to your WhatsApp!';
        status.className = 'pdf-send-status pdf-success';
        setTimeout(function() { closePDFModal(); }, 2500);
      } else {
        status.textContent = 'Failed: ' + message;
        status.className = 'pdf-send-status pdf-error';
      }
    }
  });
};

window.startPrintPDF = function() {
  var printWin = window.open('/proposal-report.html', '_blank');
  if (!printWin) { alert('Please allow pop-ups to print the proposal.'); return; }
  printWin.addEventListener('load', function() {
    setTimeout(function() { printWin.print(); }, 1500);
  });
};

// ---------------------------------------------------------------------------
// Initialize
// ---------------------------------------------------------------------------
var app = new ProposalApp();
window.app = app;
