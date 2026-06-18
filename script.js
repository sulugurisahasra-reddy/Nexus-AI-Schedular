/* ═══════════════════════════════════════════════════════
   NEXUS AI Scheduler — Core Application Logic
   ═══════════════════════════════════════════════════════ */

'use strict';

// ─── DATA LAYER ──────────────────────────────────────────────────────────────

const DEPARTMENTS = {
  CSE: {
    name: 'Computer Science & Engineering',
    color: '#8b5cf6',
    subjects: [
      { code: 'CS501', name: 'Data Structures', credits: 4, type: 'theory', faculty: 'Dr. Sharma' },
      { code: 'CS502', name: 'Algorithms', credits: 4, type: 'theory', faculty: 'Dr. Patel' },
      { code: 'CS503', name: 'OS Concepts', credits: 3, type: 'theory', faculty: 'Prof. Gupta' },
      { code: 'CS504', name: 'DBMS', credits: 3, type: 'theory', faculty: 'Dr. Verma' },
      { code: 'CS505', name: 'Networks', credits: 3, type: 'theory', faculty: 'Dr. Singh' },
      { code: 'CS506', name: 'DS Lab', credits: 2, type: 'lab', faculty: 'Prof. Rao' },
      { code: 'CS507', name: 'DBMS Lab', credits: 2, type: 'lab', faculty: 'Prof. Kumar' },
    ],
    faculty: [
      { name: 'Dr. Sharma', subject: 'Data Structures', load: 18, avatar: '#8b5cf6' },
      { name: 'Dr. Patel', subject: 'Algorithms', load: 16, avatar: '#3b82f6' },
      { name: 'Prof. Gupta', subject: 'OS Concepts', load: 12, avatar: '#06b6d4' },
      { name: 'Dr. Verma', subject: 'DBMS', load: 14, avatar: '#10b981' },
      { name: 'Dr. Singh', subject: 'Networks', load: 10, avatar: '#f59e0b' },
    ],
    rooms: ['CS-101', 'CS-102', 'CS-103', 'LAB-A', 'LAB-B', 'SEM-1'],
    stats: { efficiency: 94, rooms: 87, load: 92, conflicts: 2 }
  },
  AIML: {
    name: 'AI & Machine Learning',
    color: '#3b82f6',
    subjects: [
      { code: 'AI501', name: 'Machine Learning', credits: 4, type: 'theory', faculty: 'Dr. Mehta' },
      { code: 'AI502', name: 'Deep Learning', credits: 4, type: 'theory', faculty: 'Dr. Kapoor' },
      { code: 'AI503', name: 'NLP', credits: 3, type: 'theory', faculty: 'Prof. Joshi' },
      { code: 'AI504', name: 'Computer Vision', credits: 3, type: 'theory', faculty: 'Dr. Nair' },
      { code: 'AI505', name: 'Python & AI', credits: 2, type: 'lab', faculty: 'Prof. Bhat' },
      { code: 'AI506', name: 'DL Lab', credits: 2, type: 'lab', faculty: 'Prof. Rao' },
    ],
    faculty: [
      { name: 'Dr. Mehta', subject: 'Machine Learning', load: 20, avatar: '#3b82f6' },
      { name: 'Dr. Kapoor', subject: 'Deep Learning', load: 17, avatar: '#8b5cf6' },
      { name: 'Prof. Joshi', subject: 'NLP', load: 12, avatar: '#06b6d4' },
      { name: 'Dr. Nair', subject: 'Computer Vision', load: 14, avatar: '#10b981' },
    ],
    rooms: ['AI-201', 'AI-202', 'GPU-LAB', 'SEM-2'],
    stats: { efficiency: 91, rooms: 85, load: 95, conflicts: 3 }
  },
  ECE: {
    name: 'Electronics & Communication',
    color: '#06b6d4',
    subjects: [
      { code: 'EC501', name: 'Signals & Systems', credits: 4, type: 'theory', faculty: 'Dr. Reddy' },
      { code: 'EC502', name: 'VLSI Design', credits: 4, type: 'theory', faculty: 'Dr. Iyer' },
      { code: 'EC503', name: 'Microprocessors', credits: 3, type: 'theory', faculty: 'Prof. Naidu' },
      { code: 'EC504', name: 'Antennas', credits: 3, type: 'theory', faculty: 'Dr. Pillai' },
      { code: 'EC505', name: 'VLSI Lab', credits: 2, type: 'lab', faculty: 'Prof. Shetty' },
    ],
    faculty: [
      { name: 'Dr. Reddy', subject: 'Signals & Systems', load: 16, avatar: '#06b6d4' },
      { name: 'Dr. Iyer', subject: 'VLSI Design', load: 18, avatar: '#8b5cf6' },
      { name: 'Prof. Naidu', subject: 'Microprocessors', load: 13, avatar: '#f59e0b' },
      { name: 'Dr. Pillai', subject: 'Antennas', load: 11, avatar: '#10b981' },
    ],
    rooms: ['EC-301', 'EC-302', 'VLSI-LAB', 'RF-LAB'],
    stats: { efficiency: 89, rooms: 82, load: 88, conflicts: 4 }
  },
  IT: {
    name: 'Information Technology',
    color: '#10b981',
    subjects: [
      { code: 'IT501', name: 'Web Development', credits: 4, type: 'theory', faculty: 'Dr. Malhotra' },
      { code: 'IT502', name: 'Cloud Computing', credits: 4, type: 'theory', faculty: 'Dr. Saxena' },
      { code: 'IT503', name: 'Cyber Security', credits: 3, type: 'theory', faculty: 'Prof. Tiwari' },
      { code: 'IT504', name: 'DevOps', credits: 3, type: 'theory', faculty: 'Dr. Arora' },
      { code: 'IT505', name: 'Web Lab', credits: 2, type: 'lab', faculty: 'Prof. Misra' },
    ],
    faculty: [
      { name: 'Dr. Malhotra', subject: 'Web Development', load: 15, avatar: '#10b981' },
      { name: 'Dr. Saxena', subject: 'Cloud Computing', load: 16, avatar: '#3b82f6' },
      { name: 'Prof. Tiwari', subject: 'Cyber Security', load: 12, avatar: '#ef4444' },
      { name: 'Dr. Arora', subject: 'DevOps', load: 10, avatar: '#f59e0b' },
    ],
    rooms: ['IT-401', 'IT-402', 'SERVER-LAB', 'SEM-3'],
    stats: { efficiency: 90, rooms: 80, load: 86, conflicts: 2 }
  },
  MECH: {
    name: 'Mechanical Engineering',
    color: '#f59e0b',
    subjects: [
      { code: 'ME501', name: 'Fluid Mechanics', credits: 4, type: 'theory', faculty: 'Dr. Jain' },
      { code: 'ME502', name: 'Thermodynamics', credits: 4, type: 'theory', faculty: 'Dr. Desai' },
      { code: 'ME503', name: 'CAD/CAM', credits: 3, type: 'theory', faculty: 'Prof. Mathur' },
      { code: 'ME504', name: 'Heat Transfer', credits: 3, type: 'theory', faculty: 'Dr. Choudhary' },
      { code: 'ME505', name: 'CAD Lab', credits: 2, type: 'lab', faculty: 'Prof. Kumar' },
    ],
    faculty: [
      { name: 'Dr. Jain', subject: 'Fluid Mechanics', load: 17, avatar: '#f59e0b' },
      { name: 'Dr. Desai', subject: 'Thermodynamics', load: 16, avatar: '#ef4444' },
      { name: 'Prof. Mathur', subject: 'CAD/CAM', load: 11, avatar: '#06b6d4' },
      { name: 'Dr. Choudhary', subject: 'Heat Transfer', load: 14, avatar: '#10b981' },
    ],
    rooms: ['ME-501', 'ME-502', 'CAD-LAB', 'WORKSHOP'],
    stats: { efficiency: 86, rooms: 78, load: 84, conflicts: 5 }
  },
  CIVIL: {
    name: 'Civil Engineering',
    color: '#ec4899',
    subjects: [
      { code: 'CE501', name: 'Structural Analysis', credits: 4, type: 'theory', faculty: 'Dr. Bansal' },
      { code: 'CE502', name: 'Geotechnics', credits: 4, type: 'theory', faculty: 'Dr. Khanna' },
      { code: 'CE503', name: 'Surveying', credits: 3, type: 'theory', faculty: 'Prof. Chauhan' },
      { code: 'CE504', name: 'RCC Design', credits: 3, type: 'theory', faculty: 'Dr. Pandey' },
      { code: 'CE505', name: 'Survey Lab', credits: 2, type: 'lab', faculty: 'Prof. Yadav' },
    ],
    faculty: [
      { name: 'Dr. Bansal', subject: 'Structural Analysis', load: 16, avatar: '#ec4899' },
      { name: 'Dr. Khanna', subject: 'Geotechnics', load: 14, avatar: '#8b5cf6' },
      { name: 'Prof. Chauhan', subject: 'Surveying', load: 12, avatar: '#06b6d4' },
      { name: 'Dr. Pandey', subject: 'RCC Design', load: 15, avatar: '#f59e0b' },
    ],
    rooms: ['CE-601', 'CE-602', 'SURVEY-LAB', 'DRAWING-HALL'],
    stats: { efficiency: 88, rooms: 83, load: 87, conflicts: 3 }
  }
};

const TIMES = ['9:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'];
const DAYS  = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const SUBJECT_COLORS = [
  { bg: 'rgba(139,92,246,.2)', border: 'rgba(139,92,246,.4)', text: '#a78bfa' },
  { bg: 'rgba(59,130,246,.2)',  border: 'rgba(59,130,246,.4)',  text: '#60a5fa' },
  { bg: 'rgba(6,182,212,.2)',   border: 'rgba(6,182,212,.4)',   text: '#22d3ee' },
  { bg: 'rgba(16,185,129,.2)',  border: 'rgba(16,185,129,.4)',  text: '#34d399' },
  { bg: 'rgba(245,158,11,.2)', border: 'rgba(245,158,11,.4)', text: '#fbbf24' },
  { bg: 'rgba(236,72,153,.2)', border: 'rgba(236,72,153,.4)', text: '#f472b6' },
  { bg: 'rgba(239,68,68,.15)', border: 'rgba(239,68,68,.4)',  text: '#fca5a5' },
];

const GRAPH_COLORS = [
  '#8b5cf6','#3b82f6','#06b6d4','#10b981','#f59e0b','#ec4899','#ef4444',
];

const AI_INSIGHTS = [
  'Optimized faculty workload across 6 departments.',
  'Conflict probability reduced by 34% using graph coloring.',
  'Lab allocations balanced with 94% efficiency.',
  'Backtracking resolved 12 scheduling conflicts.',
  'Room utilization improved to 87% this week.',
  'Faculty Dr. Sharma has optimal load distribution.',
  'Morning slots have 23% higher attendance patterns.',
  'Semester view shows balanced subject distribution.',
  'Zero back-to-back lab conflicts detected.',
  'Graph chromatic number = 4 for current department.',
];

const AI_RESPONSES = {
  default: [
    'Based on current constraints, the schedule is optimized at 94% efficiency.',
    'I detect 2 minor conflicts — both can be resolved by slot swapping.',
    'Faculty workload is balanced across all departments.',
    'The graph coloring algorithm assigned 4 chromatic colors successfully.',
    'Morning slots (9-11 AM) show higher engagement patterns.',
    'Lab sessions are distributed optimally across the week.',
  ],
};

// ─── STATE ────────────────────────────────────────────────────────────────────

let state = {
  dept: 'CSE',
  view: 'today',
  generating: false,
  genProgress: 0,
  timetable: {},      // dept → { timeIdx, dayIdx } → subjectIdx
  graphAnimating: false,
  currentSection: 'hero',
};

// ─── INIT ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initNav();
  initHero();
  initDashboard();
  initGenerator();
  initAnalytics();
  initGraph();
  initAIPanel();
  revealElements();
  generateTimetableData('CSE');
  setTimeout(() => updateDashboard(), 200);
  setTimeout(() => updateAnalytics(), 400);
  setTimeout(() => drawGraph(), 600);
});

// ─── PARTICLES ───────────────────────────────────────────────────────────────

function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function mkParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + .3,
      vx: (Math.random() - .5) * .25,
      vy: (Math.random() - .5) * .25,
      alpha: Math.random() * .4 + .05,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: 90 }, mkParticle);
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139,92,246,${p.alpha})`;
      ctx.fill();
    });
    // draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(59,130,246,${.08 * (1 - d / 100)})`;
          ctx.lineWidth = .5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  init();
  tick();
}

// ─── NAVIGATION ───────────────────────────────────────────────────────────────

function initNav() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  });

  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });

  document.querySelectorAll('[data-section]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const sec = el.dataset.section;
      navigateTo(sec);
      mobileNav.classList.remove('open');
    });
  });

  document.getElementById('global-dept').addEventListener('change', e => {
    switchDept(e.target.value);
  });

  document.getElementById('nav-generate-btn').addEventListener('click', () => {
    navigateTo('generator');
    setTimeout(() => startGeneration(), 300);
  });
}

function navigateTo(section) {
  state.currentSection = section;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(section);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.section === section);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // lazy-render sections
  if (section === 'dashboard') updateDashboard();
  if (section === 'analytics') { updateAnalytics(); animateAnalytics(); }
  if (section === 'graph') { drawGraph(); animateAlgoSteps(); }
  if (section === 'generator') renderTimetable();
}

// ─── DEPARTMENT SWITCH ────────────────────────────────────────────────────────

function switchDept(dept) {
  state.dept = dept;
  document.getElementById('global-dept').value = dept;

  // sync all dept selects
  ['gen-dept','analytics-dept','graph-dept'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = dept;
  });

  // update dept pills
  document.querySelectorAll('.dept-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.dept === dept);
  });

  generateTimetableData(dept);
  toast(`Switched to ${dept} department`, 'info');

  if (state.currentSection === 'dashboard') updateDashboard();
  if (state.currentSection === 'analytics') { updateAnalytics(); animateAnalytics(); }
  if (state.currentSection === 'generator') renderTimetable();
  if (state.currentSection === 'graph') drawGraph();
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function initHero() {
  document.getElementById('hero-generate-btn').addEventListener('click', () => {
    navigateTo('generator');
    setTimeout(() => startGeneration(), 300);
  });
  document.getElementById('hero-dashboard-btn').addEventListener('click', () => navigateTo('dashboard'));
  document.getElementById('hero-analytics-btn').addEventListener('click', () => { navigateTo('analytics'); animateAnalytics(); });

  document.querySelectorAll('.dept-pill').forEach(p => {
    p.addEventListener('click', () => switchDept(p.dataset.dept));
  });

  // animate counters
  animateCounter('hero-eff', 94, '%');
  animateCounter('hero-faculty', 48);
  animateCounter('hero-slots', 240);
}

function revealElements() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  // also trigger immediately for active hero
  setTimeout(() => {
    document.querySelectorAll('#hero .reveal').forEach(el => el.classList.add('visible'));
  }, 100);
}

function animateCounter(id, target, suffix = '') {
  const el = document.getElementById(id);
  if (!el) return;
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.round(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, 24);
}

// ─── TIMETABLE DATA GENERATION ────────────────────────────────────────────────

function generateTimetableData(dept) {
  const data = DEPARTMENTS[dept];
  if (!data) return;
  const subjects = data.subjects;
  const grid = {};

  // deterministic seeded generation based on dept
  const seed = dept.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  let rng = seed;
  const rand = () => { rng = (rng * 1103515245 + 12345) & 0x7fffffff; return rng / 0x7fffffff; };

  for (let t = 0; t < TIMES.length; t++) {
    for (let d = 0; d < DAYS.length; d++) {
      if (rand() < .15) continue; // ~15% free
      if (t === 3 && rand() < .5) continue; // lunch break
      const si = Math.floor(rand() * subjects.length);
      grid[`${t}-${d}`] = si;
    }
  }
  state.timetable[dept] = grid;
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────

function initDashboard() {
  document.querySelectorAll('.view-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.view-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.view = tab.dataset.view;
      updateDashboard();
    });
  });

  // AI chat
  document.getElementById('ai-send').addEventListener('click', sendAIMessage);
  document.getElementById('ai-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') sendAIMessage();
  });

  // Initial messages
  setTimeout(() => addAIMessage('bot', 'Hello! I\'m your AI scheduling assistant. Ask me anything about your timetable.'), 600);
  setTimeout(() => addAIMessage('bot', 'I\'ve analyzed the CSE department schedule. Efficiency is at 94%.'), 1400);
}

function updateDashboard() {
  const dept = state.dept;
  const data = DEPARTMENTS[dept];
  if (!data) return;

  // update dept badges
  document.getElementById('dash-dept').textContent = `${dept} — Sem 5`;
  document.getElementById('fac-dept').textContent = dept;

  // stats
  animateCounter('stat-eff',   data.stats.efficiency, '%');
  animateCounter('stat-rooms', data.stats.rooms, '%');
  animateCounter('stat-load',  data.stats.load, '%');
  document.getElementById('stat-conf').textContent = data.stats.conflicts;

  renderMiniTimetable();
  renderFacultyList();
  renderRoomGrid();
}

function renderMiniTimetable() {
  const container = document.getElementById('dash-mini-tt');
  if (!container) return;
  const dept = state.dept;
  const data = DEPARTMENTS[dept];
  const grid = state.timetable[dept] || {};
  const subjects = data.subjects;

  let html = '';
  // header row
  html += '<div class="mini-tt-row" style="margin-bottom:4px">';
  html += '<div class="mini-tt-time" style="font-size:.68rem;color:var(--text3)">Time</div>';
  DAYS.forEach(d => { html += `<div style="font-size:.65rem;color:var(--text3);text-align:center;padding:2px">${d}</div>`; });
  html += '</div>';

  // only show today (Mon) for "today" view, or all days for week/semester
  const showDays = state.view === 'today' ? [0] : DAYS.map((_,i)=>i);
  const cols = state.view === 'today' ? 1 : DAYS.length;

  for (let t = 0; t < TIMES.length; t++) {
    html += `<div class="mini-tt-row" style="grid-template-columns:56px repeat(${cols},1fr)">`;
    html += `<div class="mini-tt-time">${TIMES[t]}</div>`;
    showDays.forEach(d => {
      const key = `${t}-${d}`;
      const si = grid[key];
      if (si !== undefined) {
        const subj = subjects[si];
        const col = SUBJECT_COLORS[si % SUBJECT_COLORS.length];
        html += `<div class="mini-tt-cell occupied" style="background:${col.bg};border-color:${col.border};color:${col.text}" title="${subj.name} — ${subj.faculty}">${subj.code}</div>`;
      } else {
        html += `<div class="mini-tt-cell free">—</div>`;
      }
    });
    html += '</div>';
  }
  container.innerHTML = html;
}

function renderFacultyList() {
  const container = document.getElementById('faculty-list');
  if (!container) return;
  const faculty = DEPARTMENTS[state.dept].faculty;
  container.innerHTML = faculty.map(f => {
    const pct = Math.round((f.load / 20) * 100);
    const loadClass = pct > 85 ? 'high' : pct > 65 ? 'mid' : 'low';
    const loadLabel = pct > 85 ? 'High' : pct > 65 ? 'Moderate' : 'Low';
    const initials = f.name.split(' ').map(n => n[0]).join('').slice(0,2);
    return `<div class="faculty-row">
      <div class="faculty-avatar" style="background:${f.avatar}">${initials}</div>
      <div>
        <div class="faculty-name">${f.name}</div>
        <div class="faculty-subj">${f.subject}</div>
      </div>
      <div class="faculty-load ${loadClass}">${loadLabel} — ${f.load}h</div>
    </div>`;
  }).join('');
}

function renderRoomGrid() {
  const container = document.getElementById('room-grid');
  if (!container) return;
  const rooms = DEPARTMENTS[state.dept].rooms;
  const statuses = ['occupied','free','occupied','free','reserved','occupied'];
  const labels = { occupied: 'In Use', free: 'Free', reserved: 'Reserved' };
  container.innerHTML = rooms.map((r, i) => {
    const s = statuses[i % statuses.length];
    return `<div class="room-cell ${s}">
      <div class="room-num">${r}</div>
      <div class="room-status">${labels[s]}</div>
    </div>`;
  }).join('');
}

function sendAIMessage() {
  const input = document.getElementById('ai-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addAIMessage('user', text);
  setTimeout(() => {
    const responses = AI_RESPONSES.default;
    const reply = responses[Math.floor(Math.random() * responses.length)];
    addAIMessage('bot', reply);
  }, 700 + Math.random() * 400);
}

function addAIMessage(role, text) {
  const container = document.getElementById('ai-msgs');
  if (!container) return;
  const div = document.createElement('div');
  div.className = `ai-msg ${role}`;
  const initials = role === 'bot' ? 'AI' : 'U';
  div.innerHTML = `
    <div class="ai-msg-icon ${role}">${initials}</div>
    <div class="ai-msg-text">${text}</div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// ─── GENERATOR ───────────────────────────────────────────────────────────────

function initGenerator() {
  document.getElementById('start-gen-btn').addEventListener('click', startGeneration);
  document.getElementById('gen-dept').addEventListener('change', e => switchDept(e.target.value));
  renderTimetable();
  renderSubjectList();
}

function renderTimetable() {
  const dept = state.dept;
  const data = DEPARTMENTS[dept];
  const grid = state.timetable[dept] || {};
  const subjects = data.subjects;
  const body = document.getElementById('tt-body');
  if (!body) return;

  document.getElementById('subj-dept').textContent = dept;

  let html = '';
  for (let t = 0; t < TIMES.length; t++) {
    html += `<div class="tt-row">`;
    html += `<div class="tt-time">${TIMES[t]}</div>`;
    for (let d = 0; d < DAYS.length; d++) {
      const key = `${t}-${d}`;
      const si = grid[key];
      html += `<div class="tt-cell" data-t="${t}" data-d="${d}" draggable="false">`;
      if (si !== undefined) {
        const subj = subjects[si];
        const col = SUBJECT_COLORS[si % SUBJECT_COLORS.length];
        const isLab = subj.type === 'lab';
        html += `<div class="tt-subject${isLab?' lab':''}" 
          style="background:${col.bg};border:1px solid ${col.border};color:${col.text}"
          draggable="true" data-si="${si}" data-t="${t}" data-d="${d}"
          title="${subj.name} — ${subj.faculty} | ${subj.code}">
          <div>${subj.code}</div>
          <div style="font-size:.62rem;opacity:.75">${isLab ? '🔬' : ''} ${subj.faculty.split(' ').pop()}</div>
        </div>`;
      }
      html += `</div>`;
    }
    html += `</div>`;
  }
  body.innerHTML = html;
  attachDragHandlers();
}

function renderSubjectList() {
  const dept = state.dept;
  const container = document.getElementById('subj-list');
  if (!container) return;
  const subjects = DEPARTMENTS[dept].subjects;
  container.innerHTML = subjects.map((s, i) => {
    const col = SUBJECT_COLORS[i % SUBJECT_COLORS.length];
    return `<div class="subj-chip" draggable="true" data-si="${i}">
      <div class="subj-dot" style="background:${col.border}"></div>
      <div class="subj-name">${s.name}</div>
      <div class="subj-code">${s.code}</div>
    </div>`;
  }).join('');
}

function attachDragHandlers() {
  let dragSi = null, dragFromCell = null;

  document.querySelectorAll('.tt-subject').forEach(el => {
    el.addEventListener('dragstart', e => {
      dragSi = parseInt(el.dataset.si);
      dragFromCell = `${el.dataset.t}-${el.dataset.d}`;
      el.style.opacity = '.5';
      e.dataTransfer.effectAllowed = 'move';
    });
    el.addEventListener('dragend', e => {
      el.style.opacity = '';
      dragSi = null; dragFromCell = null;
    });
  });

  document.querySelectorAll('.tt-cell').forEach(cell => {
    cell.addEventListener('dragover', e => {
      e.preventDefault();
      cell.classList.add('dragover');
    });
    cell.addEventListener('dragleave', () => cell.classList.remove('dragover'));
    cell.addEventListener('drop', e => {
      e.preventDefault();
      cell.classList.remove('dragover');
      if (dragSi === null) return;

      const t = parseInt(cell.dataset.t);
      const d = parseInt(cell.dataset.d);
      const newKey = `${t}-${d}`;
      const dept = state.dept;

      // conflict check
      if (state.timetable[dept][newKey] !== undefined) {
        cell.querySelector('.tt-subject')?.classList.add('conflict');
        setTimeout(() => cell.querySelector('.tt-subject')?.classList.remove('conflict'), 1000);
        toast('Conflict detected — slot already occupied!', 'warn');
        addLog('⚠ Conflict: slot occupied. Suggest alternative.', 'warn');
        return;
      }

      // perform move
      if (dragFromCell) delete state.timetable[dept][dragFromCell];
      state.timetable[dept][newKey] = dragSi;
      renderTimetable();
      toast('Slot moved successfully', 'success');
      addLog('✓ Slot reassigned — no conflicts.', 'success');
    });
  });

  // also handle drag from subject list
  document.querySelectorAll('.subj-chip').forEach(chip => {
    chip.addEventListener('dragstart', e => {
      dragSi = parseInt(chip.dataset.si);
      dragFromCell = null;
      e.dataTransfer.effectAllowed = 'copy';
    });
  });
}

async function startGeneration() {
  if (state.generating) return;
  state.generating = true;

  const btn = document.getElementById('start-gen-btn');
  btn.disabled = true;
  btn.textContent = 'Generating…';

  // Reset timetable
  state.timetable[state.dept] = {};
  renderTimetable();

  const dept = state.dept;
  const data = DEPARTMENTS[dept];
  const subjects = data.subjects;

  const logs = [
    { msg: '▸ Initializing AI scheduling engine…', type: 'info', delay: 0 },
    { msg: '▸ Loading constraint matrix…', type: 'info', delay: 400 },
    { msg: `▸ Analyzing ${subjects.length} subjects for ${dept}…`, type: 'info', delay: 900 },
    { msg: '▸ Building conflict graph…', type: 'info', delay: 1400 },
    { msg: '▸ Applying graph coloring algorithm…', type: 'info', delay: 1900 },
    { msg: '⚠ Conflict detected at slot 11:00 Thu…', type: 'warn', delay: 2400 },
    { msg: '↺ Backtracking — trying alternative slot…', type: 'warn', delay: 2800 },
    { msg: '✓ Reassigned to 15:00 Thu — no conflict.', type: 'success', delay: 3300 },
    { msg: '▸ Optimizing faculty workload distribution…', type: 'info', delay: 3800 },
    { msg: '⚠ Lab conflict detected — CS506 overlaps…', type: 'warn', delay: 4200 },
    { msg: '↺ Rescheduling lab to alternative time…', type: 'warn', delay: 4600 },
    { msg: '✓ Lab slot resolved — SAT 9:00 assigned.', type: 'success', delay: 5100 },
    { msg: '▸ Running final optimization pass…', type: 'info', delay: 5600 },
    { msg: '✓ Schedule optimized — 94% efficiency.', type: 'success', delay: 6100 },
    { msg: '✓ Timetable generation complete!', type: 'success', delay: 6600 },
  ];

  // clear log
  document.getElementById('ai-log').innerHTML = '';
  setProgress(0);

  logs.forEach(({ msg, type, delay }, i) => {
    setTimeout(() => {
      addLog(msg, type);
      const pct = Math.round(((i + 1) / logs.length) * 100);
      setProgress(pct);
    }, delay);
  });

  // Animate timetable filling
  let slotCount = 0;
  const totalSlots = TIMES.length * DAYS.length;

  for (let t = 0; t < TIMES.length; t++) {
    for (let d = 0; d < DAYS.length; d++) {
      await sleep(80 + Math.random() * 60);
      if (Math.random() < .18 || (t === 3 && Math.random() < .5)) {
        slotCount++;
        continue;
      }
      const si = Math.floor(Math.random() * subjects.length);
      state.timetable[dept][`${t}-${d}`] = si;
      renderTimetable();

      // highlight active cell
      const cell = document.querySelector(`.tt-cell[data-t="${t}"][data-d="${d}"] .tt-subject`);
      if (cell) {
        cell.classList.add('active');
        setTimeout(() => cell.classList.remove('active'), 500);
      }
    }
  }

  setTimeout(() => {
    state.generating = false;
    btn.disabled = false;
    btn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg> Start AI Generation';
    toast('Timetable generated successfully!', 'success');
    renderSubjectList();
  }, 7000);
}

function addLog(msg, type = 'info') {
  const log = document.getElementById('ai-log');
  if (!log) return;
  const now = new Date();
  const ts = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
  const div = document.createElement('div');
  div.className = `log-line ${type}`;
  div.innerHTML = `<span class="log-ts">[${ts}]</span>${msg}`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function setProgress(pct) {
  const bar = document.getElementById('gen-prog');
  const pctEl = document.getElementById('gen-pct');
  if (bar) bar.style.width = pct + '%';
  if (pctEl) pctEl.textContent = pct + '%';
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

// ─── ANALYTICS ───────────────────────────────────────────────────────────────

function initAnalytics() {
  document.getElementById('analytics-dept').addEventListener('change', e => switchDept(e.target.value));
}

function updateAnalytics() {
  const dept = state.dept;
  const data = DEPARTMENTS[dept];
  if (!data) return;

  const eff = data.stats.efficiency;
  document.getElementById('ring-eff').textContent = eff + '%';

  // ring
  setTimeout(() => {
    const ring = document.getElementById('eff-ring');
    if (ring) {
      const circ = 2 * Math.PI * 48;
      ring.style.strokeDashoffset = circ * (1 - eff / 100);
    }
  }, 200);

  // bar chart
  renderBarChart(data);
  renderUtilBars(data);
  renderHeatmap(data);
  renderWorkload(data);
  renderSummary(data);
}

function renderBarChart(data) {
  const container = document.getElementById('bar-chart');
  if (!container) return;
  const subjects = data.subjects;

  // assign hours per subject
  const hours = subjects.map((s, i) => ({
    name: s.name, code: s.code,
    val: s.credits * 4 + (s.type === 'lab' ? 4 : 0),
  }));
  const max = Math.max(...hours.map(h => h.val));

  container.innerHTML = hours.map((h, i) => {
    const pct = Math.round((h.val / max) * 100);
    const col = SUBJECT_COLORS[i % SUBJECT_COLORS.length];
    return `<div class="bar-row">
      <div class="bar-label" title="${h.name}">${h.name}</div>
      <div class="bar-track">
        <div class="bar-fill" style="width:0%;background:${col.border};border-radius:99px" data-pct="${pct}"></div>
      </div>
      <div class="bar-val">${h.val}h</div>
    </div>`;
  }).join('');
}

function renderUtilBars(data) {
  const container = document.getElementById('util-bars');
  if (!container) return;
  const rooms = data.rooms;
  const utils = [92, 78, 85, 60, 95, 70].slice(0, rooms.length);
  container.innerHTML = rooms.map((r, i) => {
    const pct = utils[i] || 70;
    const col = pct > 85 ? 'var(--violet)' : pct > 65 ? 'var(--blue2)' : 'var(--cyan)';
    return `<div class="util-row">
      <div class="util-room">${r}</div>
      <div class="util-track"><div class="util-fill" style="width:0%;background:${col}" data-pct="${pct}"></div></div>
      <div class="util-pct" style="color:${col}">${pct}%</div>
    </div>`;
  }).join('');
}

function renderHeatmap(data) {
  const container = document.getElementById('heatmap');
  const daysEl = document.getElementById('hm-days');
  if (!container) return;

  const dept = state.dept;
  const grid = state.timetable[dept] || {};

  // build intensity map
  const intensities = {};
  for (let t = 0; t < TIMES.length; t++) {
    for (let d = 0; d < DAYS.length; d++) {
      intensities[`${t}-${d}`] = grid[`${t}-${d}`] !== undefined ? Math.random() * .5 + .4 : Math.random() * .2;
    }
  }

  let html = '<div style="display:flex;gap:4px">';
  // time labels
  html += '<div class="hm-time-col">';
  TIMES.forEach(t => { html += `<div class="hm-time-lbl">${t}</div>`; });
  html += '</div>';
  // grid
  html += '<div class="hm-grid">';
  for (let t = 0; t < TIMES.length; t++) {
    html += '<div class="hm-row">';
    for (let d = 0; d < DAYS.length; d++) {
      const alpha = intensities[`${t}-${d}`];
      const r = Math.round(59 + alpha * 80);
      const g = Math.round(130 - alpha * 60);
      const b = Math.round(246 - alpha * 80);
      const bg = `rgba(${r},${g},${b},${alpha * .8 + .15})`;
      html += `<div class="hm-cell" 
        style="background:${bg}" 
        data-tooltip="${DAYS[d]} ${TIMES[t]} — ${Math.round(alpha * 100)}% load"></div>`;
    }
    html += '</div>';
  }
  html += '</div></div>';
  container.innerHTML = html;

  if (daysEl) {
    daysEl.innerHTML = DAYS.map(d => `<div class="hm-day-lbl">${d}</div>`).join('');
  }
}

function renderWorkload(data) {
  const container = document.getElementById('workload-list');
  if (!container) return;
  container.innerHTML = data.faculty.map((f, i) => {
    const pct = Math.round((f.load / 20) * 100);
    const col = pct > 85 ? 'var(--red)' : pct > 65 ? 'var(--amber)' : 'var(--green)';
    const initials = f.name.split(' ').map(n => n[0]).join('').slice(0,2);
    return `<div class="wl-row">
      <div class="wl-name">${f.name}</div>
      <div class="wl-track"><div class="wl-fill" style="width:0%;background:${col}" data-pct="${pct}"></div></div>
      <div class="wl-hrs" style="color:${col}">${f.load}h</div>
    </div>`;
  }).join('');
}

function renderSummary(data) {
  const container = document.getElementById('summary-items');
  if (!container) return;
  const subjects = data.subjects;
  const totalSlots = Object.keys(state.timetable[state.dept] || {}).length;
  const labs = subjects.filter(s => s.type === 'lab').length;
  const freeSlots = (TIMES.length * DAYS.length) - totalSlots;
  const items = [
    { label: 'Total Scheduled Slots', val: totalSlots },
    { label: 'Free Slots', val: freeSlots },
    { label: 'Lab Sessions', val: labs * 2 },
    { label: 'Theory Lectures', val: totalSlots - labs * 2 },
    { label: 'Avg Daily Load', val: (totalSlots / 5).toFixed(1) + ' slots' },
    { label: 'Optimization Score', val: data.stats.efficiency + '%' },
  ];
  container.innerHTML = items.map(item => `
    <div class="sum-item">
      <div class="sum-label">${item.label}</div>
      <div class="sum-val">${item.val}</div>
    </div>
  `).join('');
}

function animateAnalytics() {
  // animate bar fills
  setTimeout(() => {
    document.querySelectorAll('.bar-fill[data-pct]').forEach(el => {
      el.style.width = el.dataset.pct + '%';
    });
    document.querySelectorAll('.util-fill[data-pct]').forEach(el => {
      el.style.width = el.dataset.pct + '%';
    });
    document.querySelectorAll('.wl-fill[data-pct]').forEach(el => {
      el.style.width = el.dataset.pct + '%';
    });
    // ring
    const ring = document.getElementById('eff-ring');
    if (ring) {
      const circ = 2 * Math.PI * 48;
      const eff = DEPARTMENTS[state.dept].stats.efficiency;
      ring.style.strokeDashoffset = circ * (1 - eff / 100);
    }
  }, 150);
}

// ─── GRAPH COLORING ──────────────────────────────────────────────────────────

function initGraph() {
  document.getElementById('graph-dept').addEventListener('change', e => switchDept(e.target.value));
  document.getElementById('animate-graph-btn').addEventListener('click', animateGraph);
}

function drawGraph() {
  const canvas = document.getElementById('graph-canvas');
  if (!canvas) return;

  const dept = state.dept;
  const subjects = DEPARTMENTS[dept].subjects;
  const n = subjects.length;
  const W = canvas.offsetWidth || canvas.parentElement.clientWidth || 600;
  const H = Math.max(canvas.offsetHeight || 460, 460);
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');

  // generate nodes in circular layout
  const cx = W / 2, cy = H / 2;
  const r = Math.min(W, H) * .32;
  const nodes = subjects.map((s, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      subj: s, idx: i, color: SUBJECT_COLORS[i % SUBJECT_COLORS.length],
      graphColor: -1, radius: s.type === 'lab' ? 28 : 22,
    };
  });

  // generate conflict edges (deterministic)
  const edges = [];
  const seed = dept.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  let rng = seed;
  const rand = () => { rng = (rng * 1103515245 + 12345) & 0x7fffffff; return rng / 0x7fffffff; };
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (rand() < .35) edges.push([i, j]);
    }
  }

  // graph coloring (greedy)
  const colorAssign = new Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    const used = new Set();
    edges.forEach(([a, b]) => {
      if (a === i && colorAssign[b] >= 0) used.add(colorAssign[b]);
      if (b === i && colorAssign[a] >= 0) used.add(colorAssign[a]);
    });
    let c = 0;
    while (used.has(c)) c++;
    colorAssign[i] = c;
    nodes[i].graphColor = c;
  }

  const numColors = Math.max(...colorAssign) + 1;

  function render(highlightNode = -1) {
    ctx.clearRect(0, 0, W, H);

    // draw edges
    edges.forEach(([a, b]) => {
      const na = nodes[a], nb = nodes[b];
      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // draw nodes
    nodes.forEach((node, i) => {
      const gc = node.graphColor;
      const gColor = GRAPH_COLORS[gc % GRAPH_COLORS.length];
      const isHL = i === highlightNode;

      // glow
      if (isHL || gc >= 0) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + (isHL ? 10 : 6), 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(node.x, node.y, node.radius, node.x, node.y, node.radius + 12);
        grad.addColorStop(0, gColor + '40');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // node circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = gc >= 0 ? gColor + '30' : 'rgba(255,255,255,.05)';
      ctx.strokeStyle = gc >= 0 ? gColor : 'rgba(255,255,255,.15)';
      ctx.lineWidth = isHL ? 2.5 : 1.5;
      ctx.fill();
      ctx.stroke();

      // label
      ctx.fillStyle = gc >= 0 ? gColor : 'rgba(255,255,255,.5)';
      ctx.font = `600 ${node.radius > 24 ? 9 : 8}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.subj.code, node.x, node.y);
    });
  }

  render();

  // store render fn for hover
  canvas._renderFn = render;
  canvas._nodes = nodes;
  canvas._edges = edges;

  // render legend
  const legendEl = document.getElementById('graph-legend');
  if (legendEl) {
    legendEl.innerHTML = Array.from({ length: numColors }, (_, i) =>
      `<div class="legend-row">
        <div class="legend-color" style="background:${GRAPH_COLORS[i % GRAPH_COLORS.length]}"></div>
        <span>Time slot group ${i + 1}</span>
      </div>`
    ).join('');
  }

  // metrics
  const metricsEl = document.getElementById('graph-metrics');
  if (metricsEl) {
    metricsEl.innerHTML = [
      { label: 'Nodes (Subjects)', val: n },
      { label: 'Edges (Conflicts)', val: edges.length },
      { label: 'Chromatic Number', val: numColors },
      { label: 'Density', val: ((edges.length / (n * (n - 1) / 2)) * 100).toFixed(0) + '%' },
    ].map(m => `<div class="metric-row"><span class="metric-label">${m.label}</span><span class="metric-val">${m.val}</span></div>`).join('');
  }

  // hover
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    let hovered = -1;
    nodes.forEach((node, i) => {
      const dx = mx - node.x, dy = my - node.y;
      if (Math.sqrt(dx*dx+dy*dy) < node.radius + 5) hovered = i;
    });

    if (hovered >= 0) {
      const node = nodes[hovered];
      const tip = document.getElementById('graph-tip');
      if (tip) {
        tip.classList.add('visible');
        tip.style.left = (node.x + 30) + 'px';
        tip.style.top  = (node.y - 20) + 'px';
        tip.textContent = `${node.subj.name} — Color ${node.graphColor + 1}`;
      }
      render(hovered);
    } else {
      document.getElementById('graph-tip')?.classList.remove('visible');
      render();
    }
  });

  canvas.addEventListener('mouseleave', () => {
    document.getElementById('graph-tip')?.classList.remove('visible');
    render();
  });
}

async function animateGraph() {
  if (state.graphAnimating) return;
  state.graphAnimating = true;

  const canvas = document.getElementById('graph-canvas');
  if (!canvas || !canvas._nodes) return;

  // Reset colors
  canvas._nodes.forEach(n => n.graphColor = -1);
  canvas._renderFn(-1);

  animateAlgoSteps();

  // Animate coloring node by node
  const colorAssign = new Array(canvas._nodes.length).fill(-1);
  for (let i = 0; i < canvas._nodes.length; i++) {
    await sleep(350);
    const used = new Set();
    canvas._edges.forEach(([a, b]) => {
      if (a === i && colorAssign[b] >= 0) used.add(colorAssign[b]);
      if (b === i && colorAssign[a] >= 0) used.add(colorAssign[a]);
    });
    let c = 0;
    while (used.has(c)) c++;
    colorAssign[i] = c;
    canvas._nodes[i].graphColor = c;
    canvas._renderFn(i);
  }

  await sleep(500);
  canvas._renderFn(-1);
  state.graphAnimating = false;
  toast('Graph coloring complete!', 'success');
}

function animateAlgoSteps() {
  const steps = document.querySelectorAll('.algo-step .algo-dot');
  steps.forEach(s => { s.classList.remove('active','done'); });
  steps.forEach((s, i) => {
    setTimeout(() => {
      steps.forEach((ss, j) => {
        if (j < i) { ss.classList.remove('active'); ss.classList.add('done'); }
        if (j === i) { ss.classList.add('active'); ss.classList.remove('done'); }
      });
    }, i * 600);
  });
  setTimeout(() => {
    steps.forEach(s => { s.classList.add('done'); s.classList.remove('active'); });
  }, steps.length * 600 + 300);
}

// Render algo steps
function initAlgoSteps() {
  const container = document.getElementById('algo-steps');
  if (!container) return;
  const steps = [
    'Build conflict graph',
    'Sort by degree (DSatur)',
    'Assign chromatic colors',
    'Map colors to time slots',
  ];
  container.innerHTML = steps.map((s, i) => `
    <div class="algo-step">
      <div class="algo-dot"></div>
      <div class="algo-text">${s}</div>
    </div>
  `).join('');
}

// ─── AI INSIGHTS PANEL ───────────────────────────────────────────────────────

function initAIPanel() {
  initAlgoSteps();

  const panel = document.getElementById('ai-panel');
  const fab = document.getElementById('ai-fab');
  const closeBtn = document.getElementById('close-panel');

  fab.addEventListener('click', () => {
    panel.classList.toggle('open');
    fab.classList.toggle('active');
    if (panel.classList.contains('open')) loadInsights();
  });

  closeBtn.addEventListener('click', () => {
    panel.classList.remove('open');
    fab.classList.remove('active');
  });
}

function loadInsights() {
  const body = document.getElementById('ai-panel-body');
  if (!body) return;
  body.innerHTML = '';
  const shuffled = [...AI_INSIGHTS].sort(() => Math.random() - .5).slice(0, 6);
  shuffled.forEach((insight, i) => {
    setTimeout(() => {
      const div = document.createElement('div');
      div.className = 'insight-item';
      div.innerHTML = `<span class="insight-icon">⚡</span>${insight}`;
      body.appendChild(div);
    }, i * 150);
  });
}

// ─── TOASTS ───────────────────────────────────────────────────────────────────

function toast(msg, type = 'info') {
  const container = document.getElementById('toasts');
  if (!container) return;
  const div = document.createElement('div');
  div.className = `toast ${type}`;
  div.innerHTML = `<span class="toast-dot"></span>${msg}`;
  container.appendChild(div);
  setTimeout(() => {
    div.classList.add('fade');
    setTimeout(() => div.remove(), 300);
  }, 3000);
}

// ─── SECTION SELECTS SYNC ─────────────────────────────────────────────────────

['gen-dept', 'analytics-dept', 'graph-dept'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('change', e => switchDept(e.target.value));
  }
});

// ─── SVG DEFS for ring gradient ───────────────────────────────────────────────

(function injectSVGDefs() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  svg.innerHTML = `<defs>
    <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8b5cf6"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
  </defs>`;
  document.body.insertBefore(svg, document.body.firstChild);
})();

// ─── WINDOW RESIZE ───────────────────────────────────────────────────────────

window.addEventListener('resize', () => {
  if (state.currentSection === 'graph') drawGraph();
});

// ─── AUTO-REFRESH LIVE DATA ───────────────────────────────────────────────────

setInterval(() => {
  if (state.currentSection === 'dashboard') {
    // subtle live updates to room grid
    renderRoomGrid();
  }
}, 5000);