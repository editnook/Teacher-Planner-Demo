/* === DEMO VOLATILE SESSION (AUTO-WIPES ON BROWSER CLOSE / SYSTEM RESTART) === */
(function() {
  try {
    if (!sessionStorage.getItem('editnook_demo_live_session')) {
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i);
        if (k && k.indexOf('editnook') === 0) {
          localStorage.removeItem(k);
        }
      }
      sessionStorage.setItem('editnook_demo_live_session', String(Date.now()));
    }
  } catch (e) {}
})();

/* === LAZY MODULE INIT SCHEDULER (KEEPS MOBILE 60FPS ON BOOT) === */
(function() {
  var origDocAdd = document.addEventListener.bind(document);
  var queue = [];
  window.__flushDemoModules = function() {
    while (queue.length) {
      var fn = queue.shift();
      try { fn(); } catch (err) { console.error('Module init error:', err); }
    }
  };
  function stepQueue() {
    if (!queue.length) return;
    var fn = queue.shift();
    try { fn(); } catch (err) { console.error('Module init error:', err); }
    if (queue.length) setTimeout(stepQueue, 20);
  }
  window.__enableLazyModuleQueue = function() {
    document.addEventListener = function(type, fn, opts) {
      if (type === 'DOMContentLoaded' && typeof fn === 'function') {
        queue.push(fn);
        return;
      }
      return origDocAdd(type, fn, opts);
    };
  };
  window.__restoreLazyModuleQueue = function() {
    document.addEventListener = origDocAdd;
  };
  origDocAdd('DOMContentLoaded', function() {
    setTimeout(stepQueue, 50);
  });
  origDocAdd('click', function(e) {
    if (queue.length && e.target && e.target.closest && e.target.closest('.nav-item, .nav-sub-item, .nav-group-header, [data-nav], button, a')) {
      window.__flushDemoModules();
    }
  }, true);
  origDocAdd('focusin', function(e) {
    if (queue.length && e.target && e.target.id === 'globalSearchInput') {
      window.__flushDemoModules();
    }
  }, true);
})();

/* === FILE: data.js === */
/**
 * EditNook Teacher OS - Initial Data Store
 * Provides data persistence via localStorage
 */

const DEFAULT_DATA = {
  stats: {
    totalStudents: 60,
    studentsTrend: "+2",
    classes: 6,
    classesTrend: "+0",
    assignments: 12,
    assignmentsTrend: "+1",
    attendanceRate: 92,
    attendanceTrend: "+1%"
  },
  weeklyOverview: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    attendance: [85, 70, 80, 84, 90],
    grades: [82, 69, 74, 78, 83]
  },
  upcomingTasks: [
    {
      id: "task-1",
      title: "Math Test – Grade 6",
      due: "Today, 10:00 AM",
      priority: "High",
      icon: "fa-regular fa-calendar-days",
      iconColor: "#EF4444",
      iconBg: "#FEE2E2",
      completed: false
    },
    {
      id: "task-2",
      title: "Update Lesson Plan",
      due: "Today, 2:00 PM",
      priority: "Medium",
      icon: "fa-solid fa-book-open",
      iconColor: "#0EA5E9",
      iconBg: "#E0F2FE",
      completed: false
    },
    {
      id: "task-3",
      title: "Parent Meeting",
      due: "Tomorrow, 9:00 AM",
      priority: "Low",
      icon: "fa-solid fa-users",
      iconColor: "#F59E0B",
      iconBg: "#FEF3C7",
      completed: false
    },
    {
      id: "task-4",
      title: "Send Progress Reports",
      due: "Apr 30, 2025",
      priority: "Medium",
      icon: "fa-solid fa-bell",
      iconColor: "#8B5CF6",
      iconBg: "#EDE9FE",
      completed: false
    }
  ],
  todaySchedule: [
    { time: "8:00 AM", title: "Math – Grade 5", dotColor: "#14B8A6", isLunch: false },
    { time: "9:00 AM", title: "English – Grade 6", dotColor: "#1E3A8A", isLunch: false },
    { time: "10:30 AM", title: "Science – Grade 7", dotColor: "#14B8A6", isLunch: false },
    { time: "12:00 PM", title: "Lunch Break", dotColor: "#F59E0B", isLunch: true, icon: "fa-solid fa-utensils" },
    { time: "1:00 PM", title: "Art – Grade 5", dotColor: "#F59E0B", isLunch: false },
    { time: "2:30 PM", title: "PE – All Classes", dotColor: "#22C55E", isLunch: false }
  ],
  myClasses: [
    { name: "Grade 5 – Maple", progress: 95, color: "#E11D48", gradient: "linear-gradient(90deg, #14B8A6, #06B6D4)" },
    { name: "Grade 5 – Cedar", progress: 92, color: "#F59E0B", gradient: "linear-gradient(90deg, #06B6D4, #3B82F6)" },
    { name: "Grade 6 – Orion", progress: 94, color: "#8B5CF6", gradient: "linear-gradient(90deg, #8B5CF6, #EC4899)" },
    { name: "Grade 6 – Atlas", progress: 91, color: "#3B82F6", gradient: "linear-gradient(90deg, #3B82F6, #6366F1)" },
    { name: "Grade 7 – Aurora", progress: 96, color: "#DC2626", gradient: "linear-gradient(90deg, #0EA5E9, #14B8A6)" },
    { name: "Grade 7 – Summit", progress: 93, color: "#7C3AED", gradient: "linear-gradient(90deg, #6366F1, #F59E0B)" }
  ],
  notifications: [
    {
      id: "notif-1",
      title: "3 assignments are overdue",
      actionText: "Check now",
      actionLink: "#assessment-grading",
      icon: "fa-solid fa-bell",
      iconColor: "#F59E0B",
      iconBg: "#FEF3C7",
      isRead: false
    },
    {
      id: "notif-2",
      title: "Parent meeting tomorrow",
      actionText: "View details",
      actionLink: "#communication",
      icon: "fa-solid fa-info",
      iconColor: "#0284C7",
      iconBg: "#E0F2FE",
      isRead: false
    },
    {
      id: "notif-3",
      title: "Backup completed successfully",
      timestamp: "2h ago",
      icon: "fa-solid fa-check",
      iconColor: "#16A34A",
      iconBg: "#DCFCE7",
      isRead: false
    },
    {
      id: "notif-4",
      title: "New feature: Rubric Builder",
      actionText: "Learn more",
      actionLink: "#classroom-tools",
      icon: "fa-solid fa-star",
      iconColor: "#8B5CF6",
      iconBg: "#EDE9FE",
      isRead: false
    }
  ]
};

// Data Store Manager
window.TeacherOSData = {
  STORAGE_KEY: 'editnook_teacher_os_data',

  get() {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (!raw) {
      this.save(DEFAULT_DATA);
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error('Error parsing stored data:', e);
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  },

  save(data) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  },

  reset() {
    this.save(DEFAULT_DATA);
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  },

  addStudent(student) {
    const data = this.get();
    data.stats.totalStudents += 1;
    data.stats.studentsTrend = "+3";
    this.save(data);
    return data;
  },

  addAssignment(assignment) {
    const data = this.get();
    data.stats.assignments += 1;
    data.stats.assignmentsTrend = "+2";

    // Also add to upcoming tasks if date is given
    data.upcomingTasks.unshift({
      id: "task-" + Date.now(),
      title: `${assignment.title} – ${assignment.className}`,
      due: assignment.dueDate || "Next Week",
      priority: assignment.priority || "Medium",
      icon: "fa-solid fa-book-open",
      iconColor: "#0EA5E9",
      iconBg: "#E0F2FE",
      completed: false
    });

    this.save(data);
    return data;
  },

  toggleTask(taskId) {
    const data = this.get();
    const task = data.upcomingTasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      this.save(data);
    }
    return data;
  },

  dismissNotification(notifId) {
    const data = this.get();
    data.notifications = data.notifications.filter(n => n.id !== notifId);
    this.save(data);
    return data;
  }
};



/* === FILE: app.js === */
/**
 * EditNook Teacher OS - Complete Application Interactive Logic
 */

let weeklyChart = null;

document.addEventListener('DOMContentLoaded', () => {
  // Automatic migration: Refresh old demo data to authentic USA students & contacts
  try {
    const rawStu = localStorage.getItem('editnook_teacher_os_students');
    const rawProf = localStorage.getItem('editnook_teacher_os_school_profile');
    const rawSet = localStorage.getItem('editnook_settings');
    if (rawSet && (rawSet.indexOf('Raval') !== -1 || rawSet.indexOf('Beacon') !== -1)) {
      try {
        const sObj = JSON.parse(rawSet);
        sObj.schoolName = 'Oakridge Elementary School';
        sObj.dateStandard = 'MM/DD/YYYY';
        localStorage.setItem('editnook_settings', JSON.stringify(sObj));
      } catch (e) {
        localStorage.removeItem('editnook_settings');
      }
    }
    if ((rawStu && (rawStu.indexOf('+92') !== -1 || rawStu.indexOf('Amina Farooq') !== -1 || rawStu.indexOf('Fatima Zahra') !== -1)) ||
        (rawProf && (rawProf.indexOf('Beacon Heights') !== -1 || rawProf.indexOf('Sarah Khan') !== -1 || rawProf.indexOf('Raval') !== -1))) {
      localStorage.removeItem('editnook_teacher_os_students');
      localStorage.removeItem('editnook_teacher_os_roster');
      localStorage.removeItem('editnook_teacher_os_gradebook');
      localStorage.removeItem('editnook_teacher_os_support_goals');
      localStorage.removeItem('editnook_teacher_os_medical_alerts');
      localStorage.removeItem('editnook_teacher_os_comm_logs');
      localStorage.removeItem('editnook_teacher_os_comm_conferences');
      localStorage.removeItem('editnook_teacher_os_behavior');
      localStorage.removeItem('editnook_teacher_os_tardy');
      localStorage.removeItem('editnook_teacher_os_interventions');
      localStorage.removeItem('editnook_house_rosters');
      localStorage.removeItem('editnook_teacher_os_tools_jobs');
      localStorage.removeItem('editnook_teacher_os_school_profile');
      localStorage.removeItem('editnook_teacher_os_holidays');
      localStorage.removeItem('editnook_teacher_os_portfolio_artifacts');
      console.log('Migrated old demo data to authentic USA dataset.');
    }
  } catch (e) {}
  initTheme();
  initTeacherProfile();
  initHeroDateTime();
  initMobileSidebar();
  renderDashboard();
  initRouting();
  initModals();
  initCommandPalette();
  initNotificationDropdown();
  initPwaSupport();

  // Check for live demo mode via query param (?demo=1) or demo hostname
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('demo') === '1' || window.location.hostname.indexOf('demo') !== -1 || window.location.hostname.indexOf('netlify') !== -1) {
      const banner = document.getElementById('demoModeBanner');
      if (banner) banner.style.display = 'block';
    }
  } catch (e) {}
});

/**
 * Theme Toggle & Persistence
 */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeThumbIcon = document.getElementById('themeThumbIcon');
  
  const currentTheme = localStorage.getItem('editnook_theme') || 'light';
  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = activeTheme === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem('editnook_theme', newTheme);
      try {
        const raw = localStorage.getItem('editnook_settings');
        if (raw) {
          const s = JSON.parse(raw);
          s.theme = newTheme;
          localStorage.setItem('editnook_settings', JSON.stringify(s));
        }
      } catch (e) {}
      document.querySelectorAll('.theme-choice-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-theme') === newTheme);
      });
      renderChart();
      const weekSelEl = document.getElementById('overviewWeekSelect');
      if (weekSelEl && !weekSelEl.dataset.bound) {
        weekSelEl.dataset.bound = '1';
        weekSelEl.addEventListener('change', () => renderChart());
      } // re-render chart with updated grid/tick colors
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeThumbIcon) {
      themeThumbIcon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }
  }
}

function getSavedTeacherSettings() {
  const defaults = {
    teacherTitle: 'Mrs.',
    teacherFirst: 'Sarah',
    teacherLast: 'Jenkins',
    teacherRole: '5th Grade Lead Teacher',
    teacherEmail: 'sarah.jenkins@oakridge.edu',
    teacherSubjects: 'Math, Science',
    teacherGrades: 'Grade 5',
    teacherBio: 'Dedicated educator creating engaging classroom experiences.',
    schoolName: 'Oakridge Elementary School',
    avatarDataUrl: ''
  };
  try {
    const saved = Object.assign({}, defaults, JSON.parse(localStorage.getItem('editnook_settings')) || {});
    if (saved.avatarDataUrl && saved.avatarDataUrl.indexOf('unsplash.com') !== -1) {
      saved.avatarDataUrl = '';
    }
    return saved;
  } catch (e) {
    return defaults;
  }
}

function buildTeacherDisplayName(s) {
  const parts = [s.teacherTitle, s.teacherFirst, s.teacherLast]
    .map(v => (v || '').trim())
    .filter(Boolean);
  return parts.join(' ') || 'Teacher';
}

function buildInitialsAvatar(firstName, lastName, bgColor) {
  const f = (firstName || 'T').trim().charAt(0).toUpperCase();
  const l = (lastName || '').trim().charAt(0).toUpperCase();
  const initials = (f + l) || 'T';
  const fill = bgColor || '#14B8A6';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" rx="80" fill="${fill}"/><text x="80" y="96" text-anchor="middle" fill="#ffffff" font-family="Inter,Arial,sans-serif" font-size="60" font-weight="700">${initials}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function resizeImageToDataUrl(file, callback) {
  const reader = new FileReader();
  reader.onload = function (ev) {
    const img = new Image();
    img.onload = function () {
      const maxDim = 256;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      callback(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = function () { callback(ev.target.result); };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function syncTeacherProfileEverywhere() {
  const s = getSavedTeacherSettings();
  const fullName = buildTeacherDisplayName(s);
  const avatarSrc = s.avatarDataUrl || buildInitialsAvatar(s.teacherFirst, s.teacherLast, '#14B8A6');

  const hImg = document.getElementById('headerAvatarImg');
  const hName = document.getElementById('headerTeacherName');
  const hRole = document.getElementById('headerTeacherRole');
  if (hImg) { hImg.src = avatarSrc; hImg.alt = fullName; }
  if (hName) hName.textContent = fullName;
  if (hRole) hRole.textContent = (s.teacherRole || 'Teacher').trim() || 'Teacher';

  initHeroDateTime();

  const fieldMap = {
    setTeacherTitle: s.teacherTitle,
    setTeacherFirst: s.teacherFirst,
    setTeacherLast: s.teacherLast,
    setTeacherRole: s.teacherRole,
    setTeacherEmail: s.teacherEmail,
    setTeacherSubjects: s.teacherSubjects,
    setTeacherGrades: s.teacherGrades,
    setTeacherBio: s.teacherBio,
    setSchoolName: s.schoolName,
    hlpTicketName: fullName
  };
  const modalFieldMap = {
    tpTitle: s.teacherTitle,
    tpFirstName: s.teacherFirst,
    tpLastName: s.teacherLast,
    tpRole: s.teacherRole || 'Teacher',
    tpSchool: s.schoolName,
    tpSubjects: s.teacherSubjects,
    tpGrades: s.teacherGrades,
    tpEmail: s.teacherEmail,
    tpBio: s.teacherBio
  };
  Object.keys(modalFieldMap).forEach(id => {
    const el = document.getElementById(id);
    if (el && modalFieldMap[id] !== undefined) el.value = modalFieldMap[id];
  });
  Object.keys(fieldMap).forEach(id => {
    const el = document.getElementById(id);
    if (el && fieldMap[id] !== undefined) el.value = fieldMap[id];
  });
  const setAvatarPrev = document.getElementById('teacherAvatarPreview');
  if (setAvatarPrev) setAvatarPrev.src = avatarSrc;
  const setTeacherAvatar = document.getElementById('setTeacherAvatarPreview');
  if (setTeacherAvatar) setTeacherAvatar.src = avatarSrc;
  const setTeacherDisp = document.getElementById('setTeacherDisplayPreview');
  if (setTeacherDisp) setTeacherDisp.textContent = fullName;
  const setTeacherRolePrev = document.getElementById('setTeacherRolePreview');
  if (setTeacherRolePrev) setTeacherRolePrev.textContent = `${(s.teacherRole || 'Teacher')} • ${s.schoolName || ''}`;

  try {
    const spKey = 'editnook_teacher_os_school_profile';
    const sp = JSON.parse(localStorage.getItem(spKey)) || {};
    sp.teacherName = fullName;
    if (s.schoolName) sp.schoolName = s.schoolName;
    localStorage.setItem(spKey, JSON.stringify(sp));
    const titleEl = document.querySelector('.school-profile-title');
    if (titleEl && s.schoolName) titleEl.textContent = s.schoolName;
    const metaSpans = document.querySelectorAll('.school-profile-meta span');
    if (metaSpans.length >= 1) {
      metaSpans[0].innerHTML = `<i class="fa-solid fa-user-tie" style="color:var(--color-teal);"></i> Teacher: ${fullName}`;
    }

    // Synchronize school name to all official documents, transcripts, and passes
    if (s.schoolName) {
      const schUpper = s.schoolName.toUpperCase();
      const prSch = document.getElementById('prSchoolNameDisplay');
      if (prSch) prSch.textContent = schUpper;
      const tsSch = document.getElementById('tsSchoolNameDisplay');
      if (tsSch) tsSch.textContent = schUpper;
      const tsSeal = document.getElementById('tsSealSchoolName');
      if (tsSeal) tsSeal.textContent = schUpper;
      const tardySch = document.getElementById('tardySlipSchoolNameDisplay');
      if (tardySch) tardySch.textContent = schUpper;
      const cicoSch = document.getElementById('cicoSchoolNameDisplay');
      if (cicoSch) cicoSch.textContent = schUpper;
      const certSch = document.getElementById('certSchoolNameDisplay');
      if (certSch) certSch.textContent = schUpper;
      const commSnapSch = document.getElementById('commSnapSchoolName');
      if (commSnapSch) commSnapSch.textContent = schUpper;
      const commNewsSch = document.getElementById('commNewsletterSchoolMeta');
      if (commNewsSch) commNewsSch.textContent = `${s.schoolName} • ${fullName} • Fall Term • Nov 2025`;
      const ftSlipSch = document.getElementById('ftSlipSchoolName');
      if (ftSlipSch) ftSlipSch.textContent = schUpper;
    }
  } catch (e) {}
}

function initTeacherProfile() {
  const modal = document.getElementById('teacherProfileModal');
  const profileBtn = document.getElementById('userProfileBtn');
  const closeBtn = document.getElementById('tpCloseBtn');
  const skipBtn = document.getElementById('tpSkipBtn');
  const form = document.getElementById('teacherProfileForm');
  const uploadBtn = document.getElementById('tpUploadPhotoBtn');
  const fileInput = document.getElementById('tpAvatarInput');
  const initialsBtn = document.getElementById('tpUseInitialsBtn');
  const previewImg = document.getElementById('tpAvatarPreview');

  let draftAvatarUrl = '';

  function openModal(isFirstRun) {
    if (!modal) return;
    const s = getSavedTeacherSettings();
    draftAvatarUrl = s.avatarDataUrl || '';

    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
    setVal('tpTitle', s.teacherTitle);
    setVal('tpFirstName', s.teacherFirst);
    setVal('tpLastName', s.teacherLast);
    setVal('tpRole', s.teacherRole || 'Teacher');
    setVal('tpSchool', s.schoolName);
    setVal('tpSubjects', s.teacherSubjects);
    setVal('tpGrades', s.teacherGrades);
    setVal('tpEmail', s.teacherEmail);
    setVal('tpBio', s.teacherBio);

    if (previewImg) {
      previewImg.src = draftAvatarUrl || buildInitialsAvatar(s.teacherFirst, s.teacherLast, '#14B8A6');
    }
    const heading = document.getElementById('tpModalHeading');
    if (heading) {
      heading.innerHTML = isFirstRun
        ? '<i class="fa-solid fa-hand-sparkles" style="color:var(--color-teal);margin-right:8px;"></i>Welcome! Set Up Your Teacher Profile'
        : '<i class="fa-solid fa-id-card-clip" style="color:var(--color-teal);margin-right:8px;"></i>Edit Teacher Profile &amp; Photo';
    }
    modal.classList.add('active');
  }

  function closeModal(markDismissed) {
    if (modal) modal.classList.remove('active');
    if (markDismissed) {
      try { localStorage.setItem('editnook_teacher_profile_saved', '1'); } catch (e) {}
    }
  }

  if (profileBtn) {
    profileBtn.addEventListener('click', () => openModal(false));
    profileBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(false);
      }
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', () => closeModal(true));
  if (skipBtn) skipBtn.addEventListener('click', () => closeModal(true));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(true);
    });
  }

  if (uploadBtn && fileInput) {
    uploadBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', function () {
      const f = this.files && this.files[0];
      if (!f) return;
      resizeImageToDataUrl(f, (dataUrl) => {
        draftAvatarUrl = dataUrl;
        if (previewImg) previewImg.src = dataUrl;
      });
    });
  }

  if (initialsBtn) {
    initialsBtn.addEventListener('click', () => {
      const fn = document.getElementById('tpFirstName')?.value || 'T';
      const ln = document.getElementById('tpLastName')?.value || '';
      draftAvatarUrl = buildInitialsAvatar(fn, ln, '#14B8A6');
      if (previewImg) previewImg.src = draftAvatarUrl;
    });
  }

  document.querySelectorAll('.tp-color-dot[data-bg]').forEach(dot => {
    dot.addEventListener('click', () => {
      const fn = document.getElementById('tpFirstName')?.value || 'T';
      const ln = document.getElementById('tpLastName')?.value || '';
      draftAvatarUrl = buildInitialsAvatar(fn, ln, dot.getAttribute('data-bg'));
      if (previewImg) previewImg.src = draftAvatarUrl;
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const s = getSavedTeacherSettings();
      const g = id => document.getElementById(id)?.value?.trim() || '';
      s.teacherTitle = g('tpTitle');
      s.teacherFirst = g('tpFirstName') || 'Teacher';
      s.teacherLast = g('tpLastName');
      s.teacherRole = g('tpRole') || 'Teacher';
      s.schoolName = g('tpSchool') || s.schoolName;
      s.teacherSubjects = g('tpSubjects');
      s.teacherGrades = g('tpGrades');
      s.teacherEmail = g('tpEmail');
      s.teacherBio = g('tpBio');
      if (draftAvatarUrl) s.avatarDataUrl = draftAvatarUrl;

      localStorage.setItem('editnook_settings', JSON.stringify(s));
      localStorage.setItem('editnook_teacher_profile_saved', '1');
      syncTeacherProfileEverywhere();
      closeModal(true);
      showToast('Profile updated for ' + buildTeacherDisplayName(s) + '!');
    });
  }

  window.syncTeacherProfileEverywhere = syncTeacherProfileEverywhere;
  window.openTeacherProfileModal = () => openModal(false);
  window.resizeEditNookImage = resizeImageToDataUrl;

  syncTeacherProfileEverywhere();

  const isDemoHost = window.location.hostname.indexOf('github.io') !== -1 || window.location.search.indexOf('demo=1') !== -1;
  const isMobileScreen = window.innerWidth <= 768;
  if (!isDemoHost && !isMobileScreen && !localStorage.getItem('editnook_teacher_profile_saved') && window.location.search.indexOf('nopopup=1') === -1) {
    openModal(true);
  }
}

/**
 * Dynamic Greeting & Date for Hero Banner
 */
function initHeroDateTime() {
  const greetingEl = document.getElementById('heroGreeting');
  const dateEl = document.getElementById('heroCurrentDate');

  const now = new Date();
  const hours = now.getHours();

  let greetingText = 'Good Morning';
  let emoji = '🌸';

  if (hours >= 12 && hours < 17) {
    greetingText = 'Good Afternoon';
    emoji = '☀️';
  } else if (hours >= 17 || hours < 5) {
    greetingText = 'Good Evening';
    emoji = '✨';
  }

  if (greetingEl) {
    const s = getSavedTeacherSettings();
    const shortName = [s.teacherTitle, s.teacherFirst].filter(Boolean).join(' ') || 'Teacher';
    greetingEl.innerHTML = `${greetingText}, ${shortName}! ${emoji}`;
  }

  if (dateEl) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateEl.textContent = now.toLocaleDateString('en-US', options);
  }
}
/**
 * Mobile Sidebar Drawer Handling
 */
function initMobileSidebar() {
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const sidebar = document.getElementById('appSidebar');
  const backdrop = document.getElementById('sidebarBackdrop');

  if (mobileToggle && sidebar && backdrop) {
    const toggle = (e) => {
      if (e && e.type === 'touchend') e.preventDefault();
      sidebar.classList.toggle('sidebar-open');
      backdrop.classList.toggle('active');
    };

    mobileToggle.addEventListener('click', toggle);
    backdrop.addEventListener('click', toggle);

    // ONLY close sidebar when clicking a terminal link (NOT an accordion group header!)
    const navLinks = sidebar.querySelectorAll('.nav-sub-item, a.nav-item');
    navLinks.forEach(item => {
      item.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
          sidebar.classList.remove('sidebar-open');
          backdrop.classList.remove('active');
        }
      });
    });
  }
}

/**
 * Render Entire Dashboard From Data Store
 */
function renderDashboard() {
  const data = window.TeacherOSData.get();

  renderStats(data.stats);
  renderChart();
  const weekSelEl = document.getElementById('overviewWeekSelect');
  if (weekSelEl && !weekSelEl.dataset.bound) {
    weekSelEl.dataset.bound = '1';
    weekSelEl.addEventListener('change', () => renderChart());
  }
  renderUpcomingTasks(data.upcomingTasks);
  renderTodaySchedule(data.todaySchedule);
  renderMyClasses(data.myClasses);
  renderNotifications(data.notifications);
}

/**
 * Stat Cards & Animated Counters
 */
function renderStats(stats) {
  const elStudents = document.getElementById('statStudents');
  const elClasses = document.getElementById('statClasses');
  const elAssignments = document.getElementById('statAssignments');
  const elAttendance = document.getElementById('statAttendance');

  if (elStudents) {
    animateCount(elStudents, stats.totalStudents);
    document.getElementById('statStudentsTrend').textContent = `↑ ${stats.studentsTrend}`;
  }
  if (elClasses) {
    animateCount(elClasses, stats.classes);
    document.getElementById('statClassesTrend').textContent = `↑ ${stats.classesTrend}`;
  }
  if (elAssignments) {
    animateCount(elAssignments, stats.assignments);
    document.getElementById('statAssignmentsTrend').textContent = `↑ ${stats.assignmentsTrend}`;
  }
  if (elAttendance) {
    animateCount(elAttendance, stats.attendanceRate, '%');
    document.getElementById('statAttendanceTrend').textContent = `↑ ${stats.attendanceTrend}`;
  }

  // Bind clickable shortcuts on Dashboard Stat Cards to their corresponding modules
  const cardStudents = elStudents ? elStudents.closest('.stat-card') : null;
  if (cardStudents && !cardStudents.dataset.navBound) {
    cardStudents.dataset.navBound = '1';
    cardStudents.style.cursor = 'pointer';
    cardStudents.setAttribute('title', 'View Classes & Student Rosters');
    cardStudents.addEventListener('click', () => { window.location.hash = '#classes-students'; });
  }
  const cardClasses = elClasses ? elClasses.closest('.stat-card') : null;
  if (cardClasses && !cardClasses.dataset.navBound) {
    cardClasses.dataset.navBound = '1';
    cardClasses.style.cursor = 'pointer';
    cardClasses.setAttribute('title', 'View Classes & Rosters');
    cardClasses.addEventListener('click', () => { window.location.hash = '#classes-students'; });
  }
  const cardAssignments = elAssignments ? elAssignments.closest('.stat-card') : null;
  if (cardAssignments && !cardAssignments.dataset.navBound) {
    cardAssignments.dataset.navBound = '1';
    cardAssignments.style.cursor = 'pointer';
    cardAssignments.setAttribute('title', 'View Assessment & Gradebook');
    cardAssignments.addEventListener('click', () => { window.location.hash = '#assessment-grading'; });
  }
  const cardAttendance = elAttendance ? elAttendance.closest('.stat-card') : null;
  if (cardAttendance && !cardAttendance.dataset.navBound) {
    cardAttendance.dataset.navBound = '1';
    cardAttendance.style.cursor = 'pointer';
    cardAttendance.setAttribute('title', 'View Attendance & Behavior Roll Call');
    cardAttendance.addEventListener('click', () => { window.location.hash = '#attendance-behavior'; });
  }
}

function animateCount(element, target, suffix = '') {
  if (window.innerWidth <= 768) {
    element.textContent = `${target}${suffix}`;
    return;
  }
  const duration = 600;
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Smooth easeOutQuad
    const eased = 1 - (1 - progress) * (1 - progress);
    const value = Math.round(start + (target - start) * eased);
    element.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = `${target}${suffix}`;
    }
  }

  requestAnimationFrame(update);
}

/**
 * Chart.js Weekly Overview Grouped Bar Chart
 */
function renderChart() {
  const canvas = document.getElementById('weeklyOverviewChart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (weeklyChart) {
    weeklyChart.destroy();
  }

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.05)';
  const textColor = isDark ? '#94A3B8' : '#64748B';

  const weekSel = document.getElementById('overviewWeekSelect');
  const weekMode = weekSel ? weekSel.value : 'this-week';
  const baseOverview = window.TeacherOSData.get().weeklyOverview;
  const data = weekMode === 'last-week'
    ? {
        labels: baseOverview.labels,
        attendance: [82, 76, 78, 81, 86],
        grades: [79, 72, 75, 76, 80]
      }
    : baseOverview;

  weeklyChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.labels,
      datasets: [
        {
          label: 'Attendance',
          data: data.attendance,
          backgroundColor: '#14B8A6',
          borderRadius: 6,
          barPercentage: 0.65,
          categoryPercentage: 0.55
        },
        {
          label: 'Average Grade',
          data: data.grades,
          backgroundColor: '#8B5CF6',
          borderRadius: 6,
          barPercentage: 0.65,
          categoryPercentage: 0.55
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: (window.innerWidth <= 768 ? 0 : 500)
      },
      plugins: {
        legend: {
          display: false // Custom legend used in card header
        },
        tooltip: {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          titleColor: isDark ? '#F8FAFC' : '#1E293B',
          bodyColor: isDark ? '#CBD5E1' : '#475569',
          borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
          borderWidth: 1,
          padding: 10,
          boxPadding: 4,
          usePointStyle: true,
          callbacks: {
            label: (context) => ` ${context.dataset.label}: ${context.parsed.y}%`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: textColor,
            font: { family: 'Inter', size: 12, weight: 500 }
          }
        },
        y: {
          min: 0,
          max: 100,
          ticks: {
            stepSize: 25,
            color: textColor,
            font: { family: 'Inter', size: 11 }
          },
          grid: {
            color: gridColor,
            drawBorder: false
          }
        }
      }
    }
  });
}

/**
 * Render Upcoming Tasks
 */
function renderUpcomingTasks(tasks) {
  const container = document.getElementById('taskListContainer');
  if (!container) return;

  container.innerHTML = tasks.map(task => {
    const badgeClass = task.priority.toLowerCase() === 'high' 
      ? 'badge-high' 
      : task.priority.toLowerCase() === 'medium' 
        ? 'badge-medium' 
        : 'badge-low';

    return `
      <div class="task-item ${task.completed ? 'completed' : ''}" data-task-id="${task.id}" onclick="toggleTaskCompletion('${task.id}')" style="cursor: pointer;">
        <div class="task-left">
          <div class="task-icon" style="background-color: ${task.iconBg}; color: ${task.iconColor};">
            <i class="${task.icon}"></i>
          </div>
          <div class="task-info">
            <span class="task-title" title="${task.title}">${task.title}</span>
            <span class="task-time">${task.due}</span>
          </div>
        </div>
        <span class="badge ${badgeClass} task-badge" title="Click to toggle status">${task.priority}</span>
      </div>
    `;
  }).join('');
}

window.toggleTaskCompletion = function(taskId) {
  const updatedData = window.TeacherOSData.toggleTask(taskId);
  renderUpcomingTasks(updatedData.upcomingTasks);
};

/**
 * Render Today's Schedule Timeline
 */
function renderTodaySchedule(schedule) {
  const container = document.getElementById('scheduleListContainer');
  if (!container) return;

  container.innerHTML = schedule.map(item => {
    if (item.isLunch) {
      return `
        <div class="timeline-item">
          <span class="timeline-time">${item.time}</span>
          <div class="timeline-marker lunch">
            <i class="${item.icon}"></i>
          </div>
          <span class="timeline-label">${item.title}</span>
        </div>
      `;
    }

    return `
      <div class="timeline-item">
        <span class="timeline-time">${item.time}</span>
        <div class="timeline-marker" style="background-color: ${item.dotColor};"></div>
        <span class="timeline-label">${item.title}</span>
      </div>
    `;
  }).join('');
}

/**
 * Render My Classes
 */
function renderMyClasses(classes) {
  const container = document.getElementById('classListContainer');
  if (!container) return;

  container.innerHTML = classes.map(cls => `
    <div class="class-row">
      <div class="class-name-col">
        <span class="class-dot" style="background-color: ${cls.color};"></span>
        <span>${cls.name}</span>
      </div>
      <div class="progress-track">
        <div class="progress-bar-fill" style="width: ${cls.progress}%; background: ${cls.gradient};"></div>
      </div>
      <div class="class-percent">${cls.progress}%</div>
    </div>
  `).join('');
}

/**
 * Render Notifications
 */
function renderNotifications(notifications) {
  const container = document.getElementById('notificationListContainer');
  const dropdownList = document.getElementById('dropdownNotificationList');
  const badge = document.getElementById('notificationBadge');

  if (badge) {
    badge.textContent = notifications.length;
    badge.style.display = notifications.length > 0 ? 'flex' : 'none';
  }

  if (container) {
    if (notifications.length === 0) {
      container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 20px 12px; font-size: 0.84rem;"><i class="fa-regular fa-bell-slash" style="font-size:1.35rem;color:var(--color-teal);display:block;margin-bottom:8px;"></i>All caught up! No pending notifications.</div>`;
    } else {
      container.innerHTML = notifications.map(notif => `
        <div class="notification-row" data-notif-id="${notif.id}">
          <div class="notif-left">
            <div class="notif-icon" style="background-color: ${notif.iconBg}; color: ${notif.iconColor};">
              <i class="${notif.icon}"></i>
            </div>
            <span class="notif-title" title="${notif.title}">${notif.title}</span>
          </div>
          <div>
            ${notif.actionText 
              ? `<a href="${notif.actionLink || '#'}" class="notif-action-btn">${notif.actionText}</a>`
              : `<span class="notif-timestamp">${notif.timestamp}</span>`
            }
          </div>
        </div>
      `).join('');
    }
  }

  if (dropdownList) {
    if (notifications.length === 0) {
      dropdownList.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 16px; font-size: 0.82rem;">No pending alerts</div>`;
    } else {
      dropdownList.innerHTML = notifications.map(notif => `
        <div style="display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-bottom: 1px solid var(--border-light); font-size: 0.8rem;">
          <div style="width: 28px; height: 28px; border-radius: 50%; background: ${notif.iconBg}; color: ${notif.iconColor}; display: flex; align-items: center; justify-content: center; font-size: 0.75rem;">
            <i class="${notif.icon}"></i>
          </div>
          <div style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            ${notif.title}
          </div>
          <button onclick="dismissSingleNotification('${notif.id}')" style="color: var(--text-subtle); padding: 2px 6px;">&times;</button>
        </div>
      `).join('');
    }
  }
}

window.dismissSingleNotification = function(notifId) {
  const updated = window.TeacherOSData.dismissNotification(notifId);
  renderNotifications(updated.notifications);
};

/**
 * Notification Dropdown Menu
 */
function initNotificationDropdown() {
  const notifBtn = document.getElementById('notificationBtn');
  const dropdown = document.getElementById('notificationDropdown');
  const clearBtn = document.getElementById('markAllReadBtn');

  if (notifBtn && dropdown) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && !notifBtn.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      const data = window.TeacherOSData.get();
      data.notifications = [];
      window.TeacherOSData.save(data);
      renderNotifications([]);
      if (dropdown) dropdown.classList.remove('active');
    });
  }
}

/**
 * Hash-Based Routing
 */
function initRouting() {
  const pagesMeta = {
    'dashboard': { title: 'Dashboard', icon: 'fa-house' },
    'school-setup': { title: 'School Setup', icon: 'fa-school', desc: 'Configure school terms, academic years, grade scales, and campus details.' },
    'classes-students': { title: 'Classes & Students', icon: 'fa-users', desc: 'Manage your student rosters, homeroom sections, and guardian contact details.' },
    'planning': { title: 'Planning & Curriculum', icon: 'fa-calendar-days', desc: 'Design unit plans, daily agendas, curriculum mapping, and learning objectives.' },
    'assessment-grading': { title: 'Assessment & Grading', icon: 'fa-clipboard-check', desc: 'Input grades, create custom weighting rubrics, and generate report cards.' },
    'attendance-behavior': { title: 'Attendance & Behavior', icon: 'fa-user-check', desc: 'Track daily presence, hall passes, positive merits, and behavior logs.' },
    'communication': { title: 'Communication Hub', icon: 'fa-comments', desc: 'Parent messaging, email digests, announcements, and conference scheduling.' },
    'classroom-tools': { title: 'Classroom Tools', icon: 'fa-screwdriver-wrench', desc: 'Random student picker, sound meter, interactive seating charts, and group maker.' },
    'resources-admin': { title: 'Resources & Admin', icon: 'fa-box-archive', desc: 'Digital resource library, lesson worksheets, curriculum standards, and archives.' },
    'professional-wellbeing': { title: 'Professional & Wellbeing', icon: 'fa-heart-pulse', desc: 'Teacher reflection journal, CPD credit logs, work-life balance reminders.' },
    'settings': { title: 'System Settings', icon: 'fa-gear', desc: 'Theme preferences, keyboard shortcuts, account security, and notification settings.' },
    'backup-restore': { title: 'Backup & Restore', icon: 'fa-rotate', desc: 'Export offline JSON backups, sync with cloud storage, or restore previous data.' },
    'help-support': { title: 'Help & Support', icon: 'fa-circle-question', desc: 'Teacher OS documentation, video tutorials, keyboard cheat-sheets, and live chat.' }
  };

  function handleRoute() {
    let hash = window.location.hash.replace('#', '') || 'dashboard';
    if (!pagesMeta[hash]) hash = 'dashboard';

    // Update active nav item
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
      const itemPage = item.getAttribute('data-page');
      if (itemPage === hash) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    const dashboardView = document.getElementById('dashboardView');
    const heroBanner = document.querySelector('.hero-banner');
    if (heroBanner) {
      heroBanner.style.display = (hash === 'dashboard') ? '' : 'none';
    }
    const placeholderPage = document.getElementById('placeholderPage');
    const planningView = document.getElementById('planningView');
    const assessView = document.getElementById('assessmentGradingView');
    const attView = document.getElementById('attendanceBehaviorView');
    const commView = document.getElementById('communicationView');
    const toolsView = document.getElementById('classroomToolsView');
    const resView = document.getElementById('resourcesAdminView');
    const proView = document.getElementById('professionalWellbeingView');
    const setView = document.getElementById('settingsView');
    const bkView = document.getElementById('backupRestoreView');
    const hlpView = document.getElementById('helpSupportView');

    if (hash === 'dashboard') {
      if (dashboardView) dashboardView.style.display = 'block';
      if (placeholderPage) {
        placeholderPage.classList.remove('active');
        placeholderPage.style.setProperty('display', 'none', 'important');
      }
      if (planningView) planningView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (proView) proView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (bkView) bkView.style.display = 'none';
      if (hlpView) hlpView.style.display = 'none';
    } else if (hash === 'school-setup' || hash === 'classes-students' || hash === 'planning' || hash === 'assessment-grading' || hash === 'attendance-behavior' || hash === 'communication' || hash === 'classroom-tools' || hash === 'resources-admin' || hash === 'professional-wellbeing' || hash === 'settings' || hash === 'backup-restore' || hash === 'help-support') {
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) {
        placeholderPage.classList.remove('active');
        placeholderPage.style.setProperty('display', 'none', 'important');
      }
      if (hash === 'planning' && planningView) {
        planningView.style.display = 'block';
      } else if (planningView) {
        planningView.style.display = 'none';
      }
      if (hash === 'assessment-grading' && assessView) {
        assessView.style.display = 'block';
      } else if (assessView) {
        assessView.style.display = 'none';
      }
      if (hash === 'attendance-behavior' && attView) {
        attView.style.display = 'block';
      } else if (attView) {
        attView.style.display = 'none';
      }
      if (hash === 'communication' && commView) {
        commView.style.display = 'block';
      } else if (commView) {
        commView.style.display = 'none';
      }
      if (hash === 'classroom-tools' && toolsView) {
        toolsView.style.display = 'block';
      } else if (toolsView) {
        toolsView.style.display = 'none';
      }
      if (hash === 'resources-admin' && resView) {
        resView.style.display = 'block';
      } else if (resView) {
        resView.style.display = 'none';
      }
      if (hash === 'professional-wellbeing' && proView) {
        proView.style.display = 'block';
      } else if (proView) {
        proView.style.display = 'none';
      }
      if (hash === 'settings' && setView) {
        setView.style.display = 'block';
      } else if (setView) {
        setView.style.display = 'none';
      }
      if (hash === 'backup-restore' && bkView) {
        bkView.style.display = 'block';
      } else if (bkView) {
        bkView.style.display = 'none';
      }
      if (hash === 'help-support' && hlpView) {
        hlpView.style.display = 'block';
      } else if (hlpView) {
        hlpView.style.display = 'none';
      }
    } else {
      if (dashboardView) dashboardView.style.display = 'none';
      if (planningView) planningView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (proView) proView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (bkView) bkView.style.display = 'none';
      if (hlpView) hlpView.style.display = 'none';
      if (placeholderPage) {
        placeholderPage.style.display = '';
        placeholderPage.classList.add('active');
        const meta = pagesMeta[hash];
        if (meta) {
          document.getElementById('placeholderTitle').textContent = meta.title;
          document.getElementById('placeholderDesc').textContent = meta.desc;
          document.getElementById('placeholderIcon').innerHTML = `<i class="fa-solid ${meta.icon}"></i>`;
        }
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

/**
 * Modals Handling (Add Student, New Assignment)
 */
function initModals() {
  const btnAddStudent = document.getElementById('btnQuickAddStudent');
  const btnNewAssignment = document.getElementById('btnQuickNewAssignment');
  const btnQuickTimer = document.getElementById('btnQuickTimer');

  const addStudentModal = document.getElementById('addStudentModal');
  const newAssignmentModal = document.getElementById('newAssignmentModal');

  if (btnAddStudent && addStudentModal) {
    btnAddStudent.addEventListener('click', () => openModal(addStudentModal));
  }

  if (btnNewAssignment && newAssignmentModal) {
    btnNewAssignment.addEventListener('click', () => openModal(newAssignmentModal));
  }

  if (btnQuickTimer) {
    btnQuickTimer.addEventListener('click', () => {
      window.location.hash = '#classroom-tools';
      if (window.switchToolsTab) window.switchToolsTab('tabToolsTimer');
      showToast('Classroom Timer opened!');
    });
  }

  // Close modals on backdrop click or close buttons
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-close-modal');
      const modal = document.getElementById(modalId);
      if (modal) closeModal(modal);
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // Add Student Form Submit
  const addStudentForm = document.getElementById('addStudentForm');
  if (addStudentForm) {
    addStudentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('studentName')?.value.trim();
      const classGrade = (document.getElementById('studentClassGrade')?.value || '').trim();
      const section = (document.getElementById('studentSection')?.value || '').trim();
      const className = (classGrade && section) ? `${classGrade} – ${section}` : (classGrade || section || 'General');
      const roll = document.getElementById('studentRoll')?.value.trim() || document.getElementById('studentId')?.value.trim() || '';

      if (name && window.TeacherOSData && typeof window.TeacherOSData.addStudent === 'function') {
        window.TeacherOSData.addStudent({ name, className, roll });
        if (typeof renderStats === 'function') renderStats(window.TeacherOSData.get().stats);
      }
    });
  }

  // New Assignment Form Submit
  const newAssignmentForm = document.getElementById('newAssignmentForm');
  if (newAssignmentForm) {
    newAssignmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('assignmentTitle').value.trim();
      const className = document.getElementById('assignmentClass').value;
      const dueDate = document.getElementById('assignmentDueDate').value.trim();
      const priority = document.getElementById('assignmentPriority').value;

      if (title) {
        const updated = window.TeacherOSData.addAssignment({ title, className, dueDate, priority });
        renderStats(updated.stats);
        renderUpcomingTasks(updated.upcomingTasks);
        newAssignmentForm.reset();
        closeModal(newAssignmentModal);
        showToast(`Assignment "${title}" posted for ${className}!`);
      }
    });
  }

  function openModal(modal) {
    modal.classList.add('active');
    const firstInput = modal.querySelector('input');
    if (firstInput) setTimeout(() => firstInput.focus(), 100);
  }

  function closeModal(modal) {
    modal.classList.remove('active');
  }
}

/**
 * Toast Notification Feedback
 */
function showToast(message) {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #1E293B;
      color: #FFFFFF;
      padding: 12px 20px;
      border-radius: 12px;
      font-size: 0.85rem;
      font-weight: 600;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      z-index: 2000;
      transition: opacity 0.3s ease, transform 0.3s ease;
      opacity: 0;
      transform: translateY(12px);
      display: flex;
      align-items: center;
      gap: 10px;
    `;
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #22C55E;"></i> ${message}`;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
  }, 3200);
}

/**
 * Enhanced Global Search & Deep Navigation System (GPS Navigator)
 * Fast keyword search with synonyms, instant deep-jump to any module, sub-tab, or card.
 */
function initCommandPalette() {
  const searchBar = document.getElementById('searchTrigger');
  const searchInput = document.getElementById('globalSearchInput');
  const clearBtn = document.getElementById('globalSearchClearBtn');
  const dropdown = document.getElementById('globalSearchDropdown');
  const legacyModal = document.getElementById('commandPaletteModal');
  if (!searchInput || !dropdown) return;

  let activeIndex = -1;
  let currentMatches = [];

  const deepFeatures = [
    // Assessment & Grading
    { title: 'Gradebook Matrix', sub: 'Assessment & Grading • Full spreadsheet matrix', icon: 'fa-table-cells', category: 'Tool', keywords: 'grades marks score percentage gpa matrix gradebook scoring results', route: 'assessment-grading', tab: 'tabAssessGradebook', targetId: 'panelAssessGradebook' },
    { title: 'Missing & Late Work Center', sub: 'Assessment & Grading • Overdue assignments & parent slips', icon: 'fa-triangle-exclamation', category: 'Tool', keywords: 'missing late overdue unsubmitted absent homework pending work', route: 'assessment-grading', tab: 'tabAssessAssignments', targetId: 'missingWorkSection' },
    { title: 'Rubric Builder & Test Planner', sub: 'Assessment & Grading • Rubrics & exam blueprint', icon: 'fa-shapes', category: 'Tool', keywords: 'rubric rubrics criteria scoring blueprint exam test criteria', route: 'assessment-grading', tab: 'tabAssessTestPlanner', targetId: 'rubricsSection' },
    { title: 'Standards-Based Grading (SBG)', sub: 'Assessment & Grading • Mastery heat map & standards', icon: 'fa-award', category: 'Tool', keywords: 'standards sbg mastery proficiency benchmarks heat map criteria', route: 'assessment-grading', tab: 'tabAssessStandards', targetId: 'panelAssessStandards' },
    { title: 'Report Cards & Transcripts', sub: 'Assessment & Grading • Official student report cards', icon: 'fa-file-invoice', category: 'Tool', keywords: 'report card progress report transcript slip official print terms', route: 'assessment-grading', tab: 'tabAssessReports', targetId: 'reportCardsSection' },

    // Classes & Students
    { title: 'Interactive Seating Chart', sub: 'Classes & Students • Drag & drop classroom desk grid', icon: 'fa-chair', category: 'Tool', keywords: 'seating seats desks arrangement classroom layout shuffle desks', route: 'classes-students', tab: 'tabSeating', targetId: 'panelSeating' },
    { title: 'Student Directory & Roster', sub: 'Classes & Students • 60 student profiles & records', icon: 'fa-users', category: 'Tool', keywords: 'students roster class list directory profiles roll call enroll', route: 'classes-students', tab: 'tabProfiles', targetId: 'panelProfiles' },
    { title: 'Student Support Plans & Goals', sub: 'Classes & Students • IEP, MTSS, ELL accommodations', icon: 'fa-bullseye', category: 'Tool', keywords: 'iep goals accommodations mtss ell support plans targets', route: 'classes-students', tab: 'tabGoals', targetId: 'panelGoals' },
    { title: 'Class Groups & Portfolios', sub: 'Classes & Students • Student work & group distribution', icon: 'fa-folder-closed', category: 'Tool', keywords: 'groups portfolios student work class distribution', route: 'classes-students', tab: 'tabGroups', targetId: 'panelGroups' },

    // Planning & Curriculum
    { title: 'Daily Run Sheet & Weekly Timetable', sub: 'Planning & Curriculum • Live timetable grid', icon: 'fa-calendar-week', category: 'Tool', keywords: 'timetable schedule weekly timetable daily run sheet periods slots', route: 'planning', tab: 'tabPlanDaily', targetId: 'panelPlanDaily' },
    { title: 'Academic Calendar & Pacing Guide', sub: 'Planning & Curriculum • 2025–2026 term pacing', icon: 'fa-calendar-days', category: 'Tool', keywords: 'calendar monthly calendar academic year pacing guide scope sequence terms', route: 'planning', tab: 'tabPlanCalendar', targetId: 'panelPlanCalendar' },
    { title: 'Lesson Planner & Template Library', sub: 'Planning & Curriculum • 4-model pedagogy builder', icon: 'fa-book-bookmark', category: 'Tool', keywords: 'lesson plan lesson planner curriculum units templates 5e workshop', route: 'planning', tab: 'tabPlanLesson', targetId: 'panelPlanLesson' },
    { title: 'Emergency Substitute Folder', sub: 'Planning & Curriculum • Sub binder & sick day plans', icon: 'fa-folder-open', category: 'Tool', keywords: 'substitute sub folder emergency sick leave binder pack guest teacher', route: 'planning', tab: 'tabPlanSubstitute', targetId: 'panelPlanSubstitute' },

    // Attendance & Behavior
    { title: 'Daily Attendance Roll Call', sub: 'Attendance & Behavior • 1-click present/absent/tardy', icon: 'fa-user-check', category: 'Tool', keywords: 'attendance roll call present absent attendance register morning check', route: 'attendance-behavior', tab: 'tabDailyAtt', targetId: 'panelDailyAtt' },
    { title: 'Tardy & Late Arrival Log', sub: 'Attendance & Behavior • Minutes late & excuse notes', icon: 'fa-clock', category: 'Tool', keywords: 'tardy late arrivals tardy log minutes late excuse', route: 'attendance-behavior', tab: 'tabTardy', targetId: 'panelTardy' },
    { title: 'Behavior & Merit Points Tracker', sub: 'Attendance & Behavior • House points & positive rewards', icon: 'fa-star', category: 'Tool', keywords: 'merits rewards behavior points house points stars praise badges', route: 'attendance-behavior', tab: 'tabBehavior', targetId: 'panelBehavior' },

    // Classroom Tools
    { title: 'Classroom Timers & Countdown', sub: 'Classroom Tools • Preset & transition visual timers', icon: 'fa-stopwatch', category: 'Tool', keywords: 'timer countdown stopwatch transition timer clock bell', route: 'classroom-tools', tab: 'tabTimers', targetId: 'panelTimers' },
    { title: 'Random Student Picker', sub: 'Classroom Tools • Fair volunteer picker & spin wheel', icon: 'fa-shuffle', category: 'Tool', keywords: 'random picker wheel name picker lucky draw volunteer selection', route: 'classroom-tools', tab: 'tabPicker', targetId: 'panelPicker' },
    { title: 'Group Generator & Classroom Jobs', sub: 'Classroom Tools • Split teams & assign helpers', icon: 'fa-user-group', category: 'Tool', keywords: 'groups teams group maker classroom jobs helpers chores duties', route: 'classroom-tools', tab: 'tabGroups', targetId: 'panelGroups' },

    // Resources & Admin
    { title: 'Supplies Inventory & Wishlist', sub: 'Resources & Admin • Classroom stock & low stationery alerts', icon: 'fa-boxes-stacked', category: 'Tool', keywords: 'supplies stationery inventory wishlist stock pencils markers glue paper', route: 'resources-admin', tab: 'tabResSupplies', targetId: 'panelResSupplies' },
    { title: 'Classroom Budget & Expense Tracker', sub: 'Resources & Admin • Class fund balance & receipts', icon: 'fa-wallet', category: 'Tool', keywords: 'budget money funds expenses receipts classroom budget finance petty cash', route: 'resources-admin', tab: 'tabResBudget', targetId: 'panelResBudget' },
    { title: 'Reading Log & Class Library', sub: 'Resources & Admin • Student reading levels & book checkout', icon: 'fa-book-open-reader', category: 'Tool', keywords: 'reading log books library lexile guided reading reading levels', route: 'resources-admin', tab: 'tabResReading', targetId: 'panelResReading' },
    { title: 'Field Trips & School Events', sub: 'Resources & Admin • Trip itinerary, bus list & permissions', icon: 'fa-bus', category: 'Tool', keywords: 'field trip trips bus events school trip permission slips excursion', route: 'resources-admin', tab: 'tabResTrips', targetId: 'panelResTrips' },
    { title: 'Meetings & Notebook Scratchpad', sub: 'Resources & Admin • Meeting minutes & quick scratchpad', icon: 'fa-note-sticky', category: 'Tool', keywords: 'notes notebook meeting minutes scratchpad checklists memo', route: 'resources-admin', tab: 'tabResMeetings', targetId: 'panelResMeetings' },

    // Professional & Wellbeing
    { title: 'Professional Development (PD Log)', sub: 'Wellbeing • State license clock hours & CEU certificates', icon: 'fa-graduation-cap', category: 'Tool', keywords: 'pd log clock hours professional development ceu workshops certificate training', route: 'professional-wellbeing', tab: 'tabProPDLog', targetId: 'panelProPDLog' },
    { title: 'Weekly Teaching Reflections', sub: 'Wellbeing • Pedagogy reflections & mood tracker', icon: 'fa-heart-pulse', category: 'Tool', keywords: 'reflections journal teaching reflection weekly reflection mood check self care', route: 'professional-wellbeing', tab: 'tabProReflections', targetId: 'panelProReflections' },
    { title: 'Teacher Workload & Burnout Balance', sub: 'Wellbeing • Mon–Fri weekly workload balance board', icon: 'fa-calendar-check', category: 'Tool', keywords: 'workload burnout wellbeing teacher goals balance self care schedule', route: 'professional-wellbeing', tab: 'tabProGoals', targetId: 'panelProGoals' },

    // Communication
    { title: 'Parent Message Templates & Logs', sub: 'Communication • 1-click WhatsApp & email drafts', icon: 'fa-envelope-open-text', category: 'Tool', keywords: 'parent message email template whatsapp call log communication parent reach', route: 'communication', tab: 'tabCommLogs', targetId: 'panelCommLogs' },
    { title: 'Parent Conference (PTC) Scheduler', sub: 'Communication • PTC appointment booking & slots', icon: 'fa-calendar-check', category: 'Tool', keywords: 'conference ptc parent teacher conference scheduler appointments slots', route: 'communication', tab: 'tabCommScheduler', targetId: 'panelCommScheduler' },

    // School Setup
    { title: 'Academic Terms & Holidays', sub: 'School Setup • Term dates, breaks & holidays', icon: 'fa-calendar-plus', category: 'Tool', keywords: 'terms holidays breaks academic calendar vacation semesters quarters', route: 'school-setup', tab: 'tabCalendar', targetId: 'panelCalendar' },
    { title: 'Bell Schedule & Period Matrix', sub: 'School Setup • Timings, passing periods & Week A/B', icon: 'fa-bell', category: 'Tool', keywords: 'bell schedule period timings period matrix week a week b periods', route: 'school-setup', tab: 'tabBell', targetId: 'panelBell' },
    { title: 'Grading Scale & Grade Bands', sub: 'School Setup • Letter grade percentages & weights', icon: 'fa-scale-balanced', category: 'Tool', keywords: 'grading scale grade bands percentages weights letter grades scale', route: 'school-setup', tab: 'tabGrading', targetId: 'panelGrading' },

    // System & Support
    { title: 'Backup & Restore Center', sub: 'Backup • Export JSON backup & CSV spreadsheet', icon: 'fa-rotate', category: 'Action', keywords: 'backup restore download backup export excel csv save offline reset', route: 'backup-restore', tab: 'tabBackupCenter', targetId: 'panelBackupCenter' },
    { title: 'Getting Started Checklist', sub: 'Help • 6-step term onboarding guide', icon: 'fa-rocket', category: 'Help', keywords: 'getting started onboarding how to use checklist start first time', route: 'help-support', tab: 'tabHelpStart', targetId: 'panelHelpStart' },
    { title: 'Video & Module Tutorials', sub: 'Help • Step-by-step walkthroughs & sessions', icon: 'fa-circle-play', category: 'Help', keywords: 'tutorials video walkthrough guide video tutorials storyboard', route: 'help-support', tab: 'tabHelpTutorials', targetId: 'panelHelpTutorials' },
    { title: 'FAQs & System Diagnostic', sub: 'Help • Common questions & 1-click self-check', icon: 'fa-circle-question', category: 'Help', keywords: 'faq frequently asked questions troubleshoot diagnostic help support etsy', route: 'help-support', tab: 'tabHelpFAQ', targetId: 'panelHelpFAQ' }
  ];

  const quickActions = [
    { title: '+ Add New Student', sub: 'Quickly enroll a student into a class', action: 'addStudent', icon: 'fa-user-plus', category: 'Action', keywords: 'add student enroll new student new pupil' },
    { title: '+ New Assignment', sub: 'Create a homework, quiz or project', action: 'newAssignment', icon: 'fa-clipboard-list', category: 'Action', keywords: 'new assignment add homework add quiz test' },
    { title: 'Create Full Backup (.json)', sub: 'Download offline safety backup file', action: 'createBackup', icon: 'fa-cloud-arrow-down', category: 'Action', keywords: 'backup download backup save offline json' },
    { title: 'Edit Teacher Profile', sub: 'Update teacher name, photo, school & subjects', action: 'editProfile', icon: 'fa-id-card-clip', category: 'Action', keywords: 'profile teacher name photo school avatar subjects' },
    { title: 'Toggle Dark / Light Theme', sub: 'Switch workspace appearance instantly', action: 'toggleTheme', icon: 'fa-circle-half-stroke', category: 'Action', keywords: 'theme dark mode light mode appearance colors' }
  ];

  function buildSearchIndex() {
    const items = [];
    quickActions.forEach(a => items.push(a));
    deepFeatures.forEach(f => items.push(f));

    // Dynamic students from localStorage
    try {
      const students = JSON.parse(localStorage.getItem('editnook_teacher_os_students') || '[]');
      if (Array.isArray(students)) {
        students.forEach(stu => {
          items.push({
            title: stu.name || 'Student',
            sub: `${stu.class || ''} • Roll: ${stu.rollNo || ''} • Grade: ${stu.grade || ''}`,
            icon: 'fa-user-graduate',
            category: 'Student',
            keywords: `${(stu.name || '').toLowerCase()} ${(stu.class || '').toLowerCase()} ${(stu.rollNo || '').toLowerCase()} student pupil`,
            studentName: stu.name
          });
        });
      }
    } catch (e) {}

    return items;
  }

  function deepJump(route, tabId, targetId) {
    if (route) {
      window.location.hash = '#' + route;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }

    setTimeout(() => {
      if (route === 'school-setup' && typeof window.switchSchoolTab === 'function') window.switchSchoolTab(tabId);
      else if (route === 'classes-students' && typeof window.switchWorkspaceTab === 'function') window.switchWorkspaceTab(tabId);
      else if (route === 'planning' && typeof window.switchPlanningTab === 'function') window.switchPlanningTab(tabId);
      else if (route === 'assessment-grading' && typeof window.switchAssessTab === 'function') window.switchAssessTab(tabId, targetId);
      else if (route === 'attendance-behavior' && typeof window.switchAttTab === 'function') window.switchAttTab(tabId);
      else if (route === 'classroom-tools' && typeof window.switchToolsTab === 'function') window.switchToolsTab(tabId);
      else if (route === 'resources-admin' && typeof window.switchResTab === 'function') window.switchResTab(tabId);
      else if (route === 'professional-wellbeing' && typeof window.switchProTab === 'function') window.switchProTab(tabId);
      else if (route === 'backup-restore' && typeof window.switchBackupTab === 'function') window.switchBackupTab(tabId);
      else if (route === 'help-support' && typeof window.switchHelpTab === 'function') window.switchHelpTab(tabId);

      if (targetId) {
        setTimeout(() => {
          const el = document.getElementById(targetId) || document.querySelector('#' + targetId) || document.querySelector('.' + targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('search-target-glow');
            setTimeout(() => el.classList.remove('search-target-glow'), 2200);
          }
        }, 150);
      }
    }, 80);
  }

  function executeResult(item) {
    closeDropdown();
    searchInput.blur();

    if (item.action === 'editProfile') {
      if (typeof window.openTeacherProfileModal === 'function') window.openTeacherProfileModal();
    } else if (item.action === 'createBackup') {
      if (typeof window.triggerEditNookFullBackup === 'function') window.triggerEditNookFullBackup();
      else deepJump('backup-restore', 'tabBackupCenter');
    } else if (item.action === 'addStudent') {
      const m = document.getElementById('addStudentModal');
      if (m) m.classList.add('active');
    } else if (item.action === 'newAssignment') {
      const m = document.getElementById('newAssignmentModal');
      if (m) m.classList.add('active');
    } else if (item.action === 'toggleTheme') {
      const btn = document.getElementById('themeToggleBtn');
      if (btn) btn.click();
    } else if (item.studentName) {
      window.location.hash = '#classes-students';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      setTimeout(() => {
        if (typeof window.switchWorkspaceTab === 'function') window.switchWorkspaceTab('tabProfiles');
        const stuSearch = document.getElementById('studentSearchInput');
        if (stuSearch) {
          stuSearch.value = item.studentName;
          stuSearch.dispatchEvent(new Event('input', { bubbles: true }));
        }
        setTimeout(() => {
          const firstCard = document.querySelector('.student-profile-card');
          if (firstCard) {
            firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstCard.classList.add('search-target-glow');
            setTimeout(() => firstCard.classList.remove('search-target-glow'), 2200);
          }
        }, 180);
      }, 80);
    } else if (item.route) {
      deepJump(item.route, item.tab, item.targetId);
    } else if (item.hash) {
      window.location.hash = item.hash;
    }
  }

  function renderResults(query) {
    const q = (query || '').toLowerCase().trim();
    const index = buildSearchIndex();

    if (!q) {
      // Default: Top Quick Actions + Popular Tools
      currentMatches = [
        ...quickActions.slice(0, 3),
        deepFeatures.find(f => f.title === 'Daily Attendance Roll Call'),
        deepFeatures.find(f => f.title === 'Gradebook Matrix'),
        deepFeatures.find(f => f.title === 'Interactive Seating Chart'),
        deepFeatures.find(f => f.title === 'Classroom Timers & Countdown')
      ].filter(Boolean);
    } else {
      currentMatches = index.filter(item => {
        const titleMatch = item.title && item.title.toLowerCase().includes(q);
        const subMatch = item.sub && item.sub.toLowerCase().includes(q);
        const catMatch = item.category && item.category.toLowerCase().includes(q);
        const keyMatch = item.keywords && item.keywords.toLowerCase().includes(q);
        return titleMatch || subMatch || catMatch || keyMatch;
      }).slice(0, 12);
    }

    activeIndex = currentMatches.length > 0 ? 0 : -1;

    if (currentMatches.length === 0) {
      dropdown.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.84rem;">No results found for "<strong>${query}</strong>"</div>`;
      dropdown.classList.add('active');
      return;
    }

    const badgeColors = {
      'Student': 'background:rgba(99,102,241,0.12);color:#6366f1;',
      'Tool': 'background:rgba(20,184,166,0.12);color:#0d9488;',
      'Action': 'background:rgba(245,158,11,0.12);color:#d97706;',
      'Help': 'background:rgba(236,72,153,0.12);color:#ec4899;'
    };

    dropdown.innerHTML = `<div class="gsd-group-label" style="display:flex;justify-content:space-between;align-items:center;">
        <span>${q ? `Results (${currentMatches.length})` : 'Popular Quick Shortcuts'}</span>
        <span style="font-size:0.64rem;color:var(--text-subtle);text-transform:none;letter-spacing:normal;">Click or press Enter to jump</span>
      </div>` +
      currentMatches.map((item, idx) => `
        <div class="gsd-item${idx === 0 ? ' focused' : ''}" data-gsd-idx="${idx}">
          <div class="gsd-icon"><i class="fa-solid ${item.icon}"></i></div>
          <div class="gsd-main">
            <div class="gsd-title">${item.title}</div>
            ${item.sub ? `<div class="gsd-sub">${item.sub}</div>` : ''}
          </div>
          <span class="gsd-badge" style="${badgeColors[item.category] || ''}">${item.category}</span>
        </div>
      `).join('');

    dropdown.querySelectorAll('.gsd-item').forEach(el => {
      el.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const i = parseInt(el.getAttribute('data-gsd-idx'), 10);
        if (currentMatches[i]) executeResult(currentMatches[i]);
      });
    });

    dropdown.classList.add('active');
  }

  function closeDropdown() {
    dropdown.classList.remove('active');
    activeIndex = -1;
  }

  function moveFocus(delta) {
    if (!currentMatches.length) return;
    activeIndex = (activeIndex + delta + currentMatches.length) % currentMatches.length;
    dropdown.querySelectorAll('.gsd-item').forEach((el, i) => {
      el.classList.toggle('focused', i === activeIndex);
      if (i === activeIndex) el.scrollIntoView({ block: 'nearest' });
    });
  }

  searchInput.addEventListener('focus', () => {
    renderResults(searchInput.value);
  });

  searchInput.addEventListener('input', () => {
    if (clearBtn) clearBtn.style.display = searchInput.value ? 'inline-flex' : 'none';
    renderResults(searchInput.value);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveFocus(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveFocus(-1);
    } else if (e.key === 'Enter' && activeIndex >= 0 && currentMatches[activeIndex]) {
      e.preventDefault();
      executeResult(currentMatches[activeIndex]);
    } else if (e.key === 'Escape') {
      closeDropdown();
      searchInput.blur();
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearBtn.style.display = 'none';
      searchInput.focus();
      renderResults('');
    });
  }

  document.addEventListener('click', (e) => {
    if (searchBar && !searchBar.contains(e.target)) {
      closeDropdown();
    }
  });

  // Global Ctrl + K shortcut still focuses the search bar if pressed
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (legacyModal) legacyModal.classList.remove('active');
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    }
  });
}

/**
 * Progressive Web App (PWA) Controller & 1-Click Install Engine
 */
function initPwaSupport() {
  // 1. Register Service Worker on HTTPS / localhost
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('EditNook PWA Service Worker Registered:', reg.scope))
        .catch(err => console.log('PWA Service Worker Registration skipped:', err));
    });
  }

  // 2. Install Prompt Handler
  let deferredPrompt = null;
  const installBtn = document.getElementById('btnPwaInstall');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) installBtn.style.display = 'inline-flex';
  });

  if (installBtn) {
    // Show button on desktop and supported browsers
    installBtn.style.display = 'inline-flex';

    installBtn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try {
          const choice = await deferredPrompt.userChoice;
          if (choice.outcome === 'accepted') {
            installBtn.style.display = 'none';
          }
        } catch(err) {}
        deferredPrompt = null;
      } else {
        const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
        if (isIos) {
          alert("To install EditNook on iPhone / iPad:\n1. Tap the Share button at the bottom of Safari (square with arrow up).\n2. Scroll down and tap 'Add to Home Screen'!\n\nIt will become a standalone app on your home screen!");
        } else {
          alert("To install EditNook App:\n\n1. In Chrome/Edge: Click the install icon in the address bar (or menu ⋮ -> 'Install EditNook' / 'Add to Home screen').\n\nIt will create a standalone app icon on your phone/PC!");
        }
      }
    });
  }

  window.addEventListener('appinstalled', () => {
    if (installBtn) installBtn.style.display = 'none';
    console.log('EditNook Teacher OS installed successfully!');
  });
}

window.__enableLazyModuleQueue();

/* === FILE: classes-students.js === */
/**
 * EditNook Teacher OS - Classes & Students Module
 * Handles student data, directory table, search, filters, pagination, and modals
 */

(function () {
  const STORAGE_KEY = 'editnook_teacher_os_students';

  // Realistic mock roster for the 6 active classes
  const DEFAULT_STUDENTS = [
    // Grade 5 – Maple (10 students)
    { id: "stu-1", rollNo: "STU-2025-001", name: "Emma Johnson", class: "Grade 5 – Maple", gender: "Female", attendance: 98, grade: "A+ (97%)", status: "Top Performer", parent: "Jennifer Johnson", phone: "(312) 555-0142" },
    { id: "stu-2", rollNo: "STU-2025-002", name: "Liam Smith", class: "Grade 5 – Maple", gender: "Male", attendance: 94, grade: "A (91%)", status: "Active", parent: "Robert Smith", phone: "(312) 555-0143" },
    { id: "stu-3", rollNo: "STU-2025-003", name: "Olivia Davis", class: "Grade 5 – Maple", gender: "Female", attendance: 96, grade: "A+ (95%)", status: "Top Performer", parent: "Michael Davis", phone: "(312) 555-0144" },
    { id: "stu-4", rollNo: "STU-2025-004", name: "Noah Williams", class: "Grade 5 – Maple", gender: "Male", attendance: 88, grade: "B+ (84%)", status: "Active", parent: "Sarah Williams", phone: "(312) 555-0145" },
    { id: "stu-5", rollNo: "STU-2025-005", name: "Sophia Martinez", class: "Grade 5 – Maple", gender: "Female", attendance: 82, grade: "C+ (72%)", status: "Needs Support", parent: "Carlos Martinez", phone: "(312) 555-0146" },
    { id: "stu-6", rollNo: "STU-2025-006", name: "Lucas Brown", class: "Grade 5 – Maple", gender: "Male", attendance: 95, grade: "A (90%)", status: "Active", parent: "David Brown", phone: "(312) 555-0147" },
    { id: "stu-7", rollNo: "STU-2025-007", name: "Ava Wilson", class: "Grade 5 – Maple", gender: "Female", attendance: 99, grade: "A+ (99%)", status: "Top Performer", parent: "Amanda Wilson", phone: "(312) 555-0148" },
    { id: "stu-8", rollNo: "STU-2025-008", name: "Mason Taylor", class: "Grade 5 – Maple", gender: "Male", attendance: 89, grade: "B (81%)", status: "Active", parent: "Christopher Taylor", phone: "(312) 555-0149" },
    { id: "stu-9", rollNo: "STU-2025-009", name: "Isabella Anderson", class: "Grade 5 – Maple", gender: "Female", attendance: 92, grade: "A- (88%)", status: "Active", parent: "Jessica Anderson", phone: "(312) 555-0150" },
    { id: "stu-10", rollNo: "STU-2025-010", name: "Ethan Thomas", class: "Grade 5 – Maple", gender: "Male", attendance: 78, grade: "C (68%)", status: "Needs Support", parent: "Brian Thomas", phone: "(312) 555-0151" },

    // Grade 5 – Cedar (10 students)
    { id: "stu-11", rollNo: "STU-2025-011", name: "Harper Jackson", class: "Grade 5 – Cedar", gender: "Female", attendance: 95, grade: "A (93%)", status: "Active", parent: "Daniel Jackson", phone: "(415) 555-0171" },
    { id: "stu-12", rollNo: "STU-2025-012", name: "Alexander White", class: "Grade 5 – Cedar", gender: "Male", attendance: 91, grade: "B+ (86%)", status: "Active", parent: "Rachel White", phone: "(415) 555-0172" },
    { id: "stu-13", rollNo: "STU-2025-013", name: "Charlotte Harris", class: "Grade 5 – Cedar", gender: "Female", attendance: 97, grade: "A+ (96%)", status: "Top Performer", parent: "Matthew Harris", phone: "(415) 555-0173" },
    { id: "stu-14", rollNo: "STU-2025-014", name: "James Martin", class: "Grade 5 – Cedar", gender: "Male", attendance: 85, grade: "B (80%)", status: "Active", parent: "Laura Martin", phone: "(415) 555-0174" },
    { id: "stu-15", rollNo: "STU-2025-015", name: "Mia Thompson", class: "Grade 5 – Cedar", gender: "Female", attendance: 93, grade: "A (90%)", status: "Active", parent: "Kevin Thompson", phone: "(415) 555-0175" },
    { id: "stu-16", rollNo: "STU-2025-016", name: "Benjamin Clark", class: "Grade 5 – Cedar", gender: "Male", attendance: 76, grade: "C (65%)", status: "Needs Support", parent: "Stephanie Clark", phone: "(415) 555-0176" },
    { id: "stu-17", rollNo: "STU-2025-017", name: "Amelia Lewis", class: "Grade 5 – Cedar", gender: "Female", attendance: 96, grade: "A+ (94%)", status: "Top Performer", parent: "Jeffrey Lewis", phone: "(415) 555-0177" },
    { id: "stu-18", rollNo: "STU-2025-018", name: "Lucas Walker", class: "Grade 5 – Cedar", gender: "Male", attendance: 90, grade: "B+ (87%)", status: "Active", parent: "Nicole Walker", phone: "(415) 555-0178" },
    { id: "stu-19", rollNo: "STU-2025-019", name: "Evelyn Robinson", class: "Grade 5 – Cedar", gender: "Female", attendance: 88, grade: "B (82%)", status: "Active", parent: "Patrick Robinson", phone: "(415) 555-0179" },
    { id: "stu-20", rollNo: "STU-2025-020", name: "Henry Young", class: "Grade 5 – Cedar", gender: "Male", attendance: 94, grade: "A (91%)", status: "Active", parent: "Megan Young", phone: "(415) 555-0180" },

    // Grade 6 – Orion (10 students)
    { id: "stu-21", rollNo: "STU-2025-021", name: "Oliver Hall", class: "Grade 6 – Orion", gender: "Male", attendance: 98, grade: "A+ (98%)", status: "Top Performer", parent: "Kimberly Hall", phone: "(512) 555-0201" },
    { id: "stu-22", rollNo: "STU-2025-022", name: "Abigail Allen", class: "Grade 6 – Orion", gender: "Female", attendance: 92, grade: "A (92%)", status: "Active", parent: "Gregory Allen", phone: "(512) 555-0202" },
    { id: "stu-23", rollNo: "STU-2025-023", name: "Elijah King", class: "Grade 6 – Orion", gender: "Male", attendance: 90, grade: "B+ (88%)", status: "Active", parent: "Melissa King", phone: "(512) 555-0203" },
    { id: "stu-24", rollNo: "STU-2025-024", name: "Emily Wright", class: "Grade 6 – Orion", gender: "Female", attendance: 96, grade: "A+ (95%)", status: "Top Performer", parent: "Steven Wright", phone: "(512) 555-0204" },
    { id: "stu-25", rollNo: "STU-2025-025", name: "William Scott", class: "Grade 6 – Orion", gender: "Male", attendance: 84, grade: "B (79%)", status: "Active", parent: "Rebecca Scott", phone: "(512) 555-0205" },
    { id: "stu-26", rollNo: "STU-2025-026", name: "Elizabeth Green", class: "Grade 6 – Orion", gender: "Female", attendance: 94, grade: "A (93%)", status: "Active", parent: "Jason Green", phone: "(512) 555-0206" },
    { id: "stu-27", rollNo: "STU-2025-027", name: "Jackson Adams", class: "Grade 6 – Orion", gender: "Male", attendance: 81, grade: "C+ (74%)", status: "Needs Support", parent: "Angela Adams", phone: "(512) 555-0207" },
    { id: "stu-28", rollNo: "STU-2025-028", name: "Avery Baker", class: "Grade 6 – Orion", gender: "Female", attendance: 95, grade: "A (91%)", status: "Active", parent: "Timothy Baker", phone: "(512) 555-0208" },
    { id: "stu-29", rollNo: "STU-2025-029", name: "Samuel Nelson", class: "Grade 6 – Orion", gender: "Male", attendance: 91, grade: "B+ (85%)", status: "Active", parent: "Heather Nelson", phone: "(512) 555-0209" },
    { id: "stu-30", rollNo: "STU-2025-030", name: "Ella Carter", class: "Grade 6 – Orion", gender: "Female", attendance: 97, grade: "A+ (96%)", status: "Top Performer", parent: "Brandon Carter", phone: "(512) 555-0210" },

    // Grade 6 – Atlas (10 students)
    { id: "stu-31", rollNo: "STU-2025-031", name: "Scarlett Mitchell", class: "Grade 6 – Atlas", gender: "Female", attendance: 95, grade: "A (92%)", status: "Active", parent: "Eric Mitchell", phone: "(206) 555-0231" },
    { id: "stu-32", rollNo: "STU-2025-032", name: "Jack Perez", class: "Grade 6 – Atlas", gender: "Male", attendance: 88, grade: "B (83%)", status: "Active", parent: "Maria Perez", phone: "(206) 555-0232" },
    { id: "stu-33", rollNo: "STU-2025-033", name: "Grace Roberts", class: "Grade 6 – Atlas", gender: "Female", attendance: 98, grade: "A+ (97%)", status: "Top Performer", parent: "Wayne Roberts", phone: "(206) 555-0233" },
    { id: "stu-34", rollNo: "STU-2025-034", name: "Aiden Turner", class: "Grade 6 – Atlas", gender: "Male", attendance: 86, grade: "B (81%)", status: "Active", parent: "Kelly Turner", phone: "(206) 555-0234" },
    { id: "stu-35", rollNo: "STU-2025-035", name: "Chloe Phillips", class: "Grade 6 – Atlas", gender: "Female", attendance: 92, grade: "A- (89%)", status: "Active", parent: "Scott Phillips", phone: "(206) 555-0235" },
    { id: "stu-36", rollNo: "STU-2025-036", name: "Caleb Campbell", class: "Grade 6 – Atlas", gender: "Male", attendance: 75, grade: "C (64%)", status: "Needs Support", parent: "Lisa Campbell", phone: "(206) 555-0236" },
    { id: "stu-37", rollNo: "STU-2025-037", name: "Victoria Parker", class: "Grade 6 – Atlas", gender: "Female", attendance: 96, grade: "A (94%)", status: "Active", parent: "Ryan Parker", phone: "(206) 555-0237" },
    { id: "stu-38", rollNo: "STU-2025-038", name: "Owen Evans", class: "Grade 6 – Atlas", gender: "Male", attendance: 93, grade: "A (90%)", status: "Active", parent: "Christina Evans", phone: "(206) 555-0238" },
    { id: "stu-39", rollNo: "STU-2025-039", name: "Penelope Edwards", class: "Grade 6 – Atlas", gender: "Female", attendance: 90, grade: "B+ (87%)", status: "Active", parent: "Marcus Edwards", phone: "(206) 555-0239" },
    { id: "stu-40", rollNo: "STU-2025-040", name: "Wyatt Collins", class: "Grade 6 – Atlas", gender: "Male", attendance: 94, grade: "A (91%)", status: "Active", parent: "Danielle Collins", phone: "(206) 555-0240" },

    // Grade 7 – Aurora (10 students)
    { id: "stu-41", rollNo: "STU-2025-041", name: "Riley Stewart", class: "Grade 7 – Aurora", gender: "Female", attendance: 99, grade: "A+ (99%)", status: "Top Performer", parent: "Sean Stewart", phone: "(617) 555-0261" },
    { id: "stu-42", rollNo: "STU-2025-042", name: "Gabriel Sanchez", class: "Grade 7 – Aurora", gender: "Male", attendance: 94, grade: "A (93%)", status: "Active", parent: "Elena Sanchez", phone: "(617) 555-0262" },
    { id: "stu-43", rollNo: "STU-2025-043", name: "Zoey Morris", class: "Grade 7 – Aurora", gender: "Female", attendance: 97, grade: "A+ (96%)", status: "Top Performer", parent: "Craig Morris", phone: "(617) 555-0263" },
    { id: "stu-44", rollNo: "STU-2025-044", name: "Julian Rogers", class: "Grade 7 – Aurora", gender: "Male", attendance: 91, grade: "B+ (88%)", status: "Active", parent: "Allison Rogers", phone: "(617) 555-0264" },
    { id: "stu-45", rollNo: "STU-2025-045", name: "Hannah Reed", class: "Grade 7 – Aurora", gender: "Female", attendance: 89, grade: "B+ (86%)", status: "Active", parent: "Bradley Reed", phone: "(617) 555-0265" },
    { id: "stu-46", rollNo: "STU-2025-046", name: "Levi Cook", class: "Grade 7 – Aurora", gender: "Male", attendance: 83, grade: "C+ (75%)", status: "Needs Support", parent: "Cynthia Cook", phone: "(617) 555-0266" },
    { id: "stu-47", rollNo: "STU-2025-047", name: "Lillian Morgan", class: "Grade 7 – Aurora", gender: "Female", attendance: 96, grade: "A (94%)", status: "Active", parent: "Keith Morgan", phone: "(617) 555-0267" },
    { id: "stu-48", rollNo: "STU-2025-048", name: "Luke Bell", class: "Grade 7 – Aurora", gender: "Male", attendance: 92, grade: "A- (89%)", status: "Active", parent: "Teresa Bell", phone: "(617) 555-0268" },
    { id: "stu-49", rollNo: "STU-2025-049", name: "Addison Murphy", class: "Grade 7 – Aurora", gender: "Female", attendance: 98, grade: "A+ (97%)", status: "Top Performer", parent: "Douglas Murphy", phone: "(617) 555-0269" },
    { id: "stu-50", rollNo: "STU-2025-050", name: "Isaac Bailey", class: "Grade 7 – Aurora", gender: "Male", attendance: 90, grade: "B+ (87%)", status: "Active", parent: "Shannon Bailey", phone: "(617) 555-0270" },

    // Grade 7 – Summit (10 students)
    { id: "stu-51", rollNo: "STU-2025-051", name: "Nora Rivera", class: "Grade 7 – Summit", gender: "Female", attendance: 97, grade: "A+ (95%)", status: "Top Performer", parent: "Carlos Rivera", phone: "(720) 555-0291" },
    { id: "stu-52", rollNo: "STU-2025-052", name: "Jayden Cooper", class: "Grade 7 – Summit", gender: "Male", attendance: 91, grade: "B+ (87%)", status: "Active", parent: "Andrea Cooper", phone: "(720) 555-0292" },
    { id: "stu-53", rollNo: "STU-2025-053", name: "Hazel Richardson", class: "Grade 7 – Summit", gender: "Female", attendance: 93, grade: "A (91%)", status: "Active", parent: "Todd Richardson", phone: "(720) 555-0293" },
    { id: "stu-54", rollNo: "STU-2025-054", name: "Isaiah Cox", class: "Grade 7 – Summit", gender: "Male", attendance: 88, grade: "B (82%)", status: "Active", parent: "Brenda Cox", phone: "(720) 555-0294" },
    { id: "stu-55", rollNo: "STU-2025-055", name: "Audrey Howard", class: "Grade 7 – Summit", gender: "Female", attendance: 80, grade: "C+ (73%)", status: "Needs Support", parent: "Gregory Howard", phone: "(720) 555-0295" },
    { id: "stu-56", rollNo: "STU-2025-056", name: "Christian Ward", class: "Grade 7 – Summit", gender: "Male", attendance: 95, grade: "A (92%)", status: "Active", parent: "Pamela Ward", phone: "(720) 555-0296" },
    { id: "stu-57", rollNo: "STU-2025-057", name: "Stella Torres", class: "Grade 7 – Summit", gender: "Female", attendance: 96, grade: "A+ (94%)", status: "Top Performer", parent: "Hector Torres", phone: "(720) 555-0297" },
    { id: "stu-58", rollNo: "STU-2025-058", name: "Nathan Peterson", class: "Grade 7 – Summit", gender: "Male", attendance: 92, grade: "A- (89%)", status: "Active", parent: "Valerie Peterson", phone: "(720) 555-0298" },
    { id: "stu-59", rollNo: "STU-2025-059", name: "Leah Gray", class: "Grade 7 – Summit", gender: "Female", attendance: 94, grade: "A (90%)", status: "Active", parent: "Russell Gray", phone: "(720) 555-0299" },
    { id: "stu-60", rollNo: "STU-2025-060", name: "Hunter Ramirez", class: "Grade 7 – Summit", gender: "Male", attendance: 98, grade: "A+ (98%)", status: "Top Performer", parent: "Rosa Ramirez", phone: "(720) 555-0300" }
  ];

  // Helper functions for state
  function getStudents() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STUDENTS));
      return DEFAULT_STUDENTS;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return DEFAULT_STUDENTS;
    }
  }

  function saveStudents(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  // ==========================================
  // CENTRAL CLASSES DATABASE (MODULE 17)
  // ==========================================
  const CLASSES_STORAGE_KEY = 'editnook_teacher_os_classes';

  const DEFAULT_CLASSES = [
    { id: "cls-1", name: "Grade 5 – Maple", subject: "Homeroom / All Subjects", room: "Room 101", color: "#14B8A6" },
    { id: "cls-2", name: "Grade 5 – Cedar", subject: "Homeroom / All Subjects", room: "Room 102", color: "#3B82F6" },
    { id: "cls-3", name: "Grade 6 – Orion", subject: "Math & Science", room: "Room 201", color: "#8B5CF6" },
    { id: "cls-4", name: "Grade 6 – Atlas", subject: "English & Social Studies", room: "Room 202", color: "#F59E0B" },
    { id: "cls-5", name: "Grade 7 – Aurora", subject: "Biology & Chemistry", room: "Room 301", color: "#EC4899" },
    { id: "cls-6", name: "Grade 7 – Summit", subject: "History & Geography", room: "Room 302", color: "#EF4444" }
  ];

  function getClasses() {
    const raw = localStorage.getItem(CLASSES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(CLASSES_STORAGE_KEY, JSON.stringify(DEFAULT_CLASSES));
      return DEFAULT_CLASSES;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return DEFAULT_CLASSES;
    }
  }

  function saveClasses(list) {
    localStorage.setItem(CLASSES_STORAGE_KEY, JSON.stringify(list));
  }

  // Central sync: updates every dropdown, pill, and counter in the entire app
  function syncAllClassDropdowns() {
    const classes = getClasses();
    const students = getStudents();

    // 1. Update Sub-Tabs Badges
    const badgeClasses = document.getElementById('tabBadgeClasses');
    if (badgeClasses) badgeClasses.textContent = `${classes.length} Classes`;

    const badgeRoster = document.getElementById('tabBadgeRoster');
    if (badgeRoster) badgeRoster.textContent = `${students.length} Students`;

    // 2. Sync Add Student Modal Class Dropdown (#studentClass)
    const studentClassSelect = document.getElementById('studentClass');
    if (studentClassSelect) {
      studentClassSelect.innerHTML = classes.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
    }

    // 3. Sync Roster Filter Dropdown (#filterClassSelect)
    const filterClassSelect = document.getElementById('filterClassSelect');
    if (filterClassSelect) {
      const currentVal = filterClassSelect.value;
      filterClassSelect.innerHTML = `<option value="all">All Classes</option>` + classes.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
      if (classes.some(c => c.name === currentVal)) filterClassSelect.value = currentVal;
    }

    // 4. Sync Seating Chart Dropdown (#seatingClassSelect)
    const seatingClassSelect = document.getElementById('seatingClassSelect');
    if (seatingClassSelect) {
      const currentVal = seatingClassSelect.value;
      seatingClassSelect.innerHTML = classes.map(c => `<option value="${c.name}">${c.name} (${c.room || 'Room TBA'})</option>`).join('');
      if (classes.some(c => c.name === currentVal)) seatingClassSelect.value = currentVal;
    }

    // 5. Sync Groups & Teams Dropdown (#groupsClassSelect)
    const groupsClassSelect = document.getElementById('groupsClassSelect');
    if (groupsClassSelect) {
      const currentVal = groupsClassSelect.value;
      groupsClassSelect.innerHTML = classes.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
      if (classes.some(c => c.name === currentVal)) groupsClassSelect.value = currentVal;
    }

    // 6. Sync Class Pills Horizontal Scroll (#classFilterPills)
    const pillsContainer = document.getElementById('classFilterPills');
    if (pillsContainer) {
      let pillsHtml = `
        <button class="class-pill-card ${currentClassFilter === 'all' ? 'active' : ''}" data-class="all">
          <span class="pill-title">All Classes</span>
          <span class="pill-count" id="pillCountAll">${students.length}</span>
        </button>
      `;
      classes.forEach(c => {
        const count = students.filter(s => s.class === c.name).length;
        const isActive = currentClassFilter === c.name ? 'active' : '';
        pillsHtml += `
          <button class="class-pill-card ${isActive}" data-class="${c.name}">
            <span class="pill-title">${c.name}</span>
            <span class="pill-count">${count}</span>
          </button>
        `;
      });
      pillsContainer.innerHTML = pillsHtml;

      // Rebind click events to pills
      pillsContainer.querySelectorAll('.class-pill-card').forEach(pill => {
        pill.addEventListener('click', function () {
          pillsContainer.querySelectorAll('.class-pill-card').forEach(p => p.classList.remove('active'));
          this.classList.add('active');
          currentClassFilter = this.getAttribute('data-class');
          if (filterClassSelect) filterClassSelect.value = currentClassFilter;
          currentPage = 1;
          renderTable();
        });
      });
    }

    // 7. Update Dashboard Stats Classes Count (#statClasses)
    const statClasses = document.getElementById('statClasses');
    if (statClasses) statClasses.textContent = classes.length;
  }

  // Render Classes Manager (Module 17) Grid Cards
  function renderClassesManager() {
    const grid = document.getElementById('classesManagerGrid');
    if (!grid) return;

    const classes = getClasses();
    const students = getStudents();

    if (classes.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);"><i class="fa-solid fa-school" style="font-size: 2rem; margin-bottom: 10px; display: block; opacity: 0.5;"></i>No classes created yet. Click "+ Add New Class" above to set up your first class.</div>`;
      return;
    }

    const html = classes.map(c => {
      const classStudents = students.filter(s => s.class === c.name);
      const studentCount = classStudents.length;
      const avgAttendance = studentCount > 0 ? Math.round(classStudents.reduce((acc, s) => acc + (s.attendance || 90), 0) / studentCount) : 0;

      return `
        <div class="class-mgmt-card" style="border-top: 4px solid ${c.color || 'var(--color-teal)'};">
          <div>
            <div class="class-mgmt-top">
              <span class="class-mgmt-badge" style="background: rgba(0,0,0,0.06); color: var(--text-main);"><i class="fa-solid fa-door-open" style="margin-right: 4px;"></i> ${c.room || 'Room TBA'}</span>
              <button class="action-icon-btn danger btn-delete-class" data-id="${c.id}" title="Delete Class">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
            <h4 class="class-mgmt-title">${c.name}</h4>
            <div class="class-mgmt-sub">
              <i class="fa-solid fa-book-bookmark" style="color: ${c.color || 'var(--color-teal)'};"></i> ${c.subject || 'General Studies'}
            </div>
          </div>

          <div class="class-mgmt-stats">
            <div class="class-mgmt-stat-item">
              <span class="class-mgmt-stat-val">${studentCount}</span>
              <span class="class-mgmt-stat-lbl">Students</span>
            </div>
            <div class="class-mgmt-stat-item">
              <span class="class-mgmt-stat-val" style="color: var(--color-teal);">${avgAttendance > 0 ? avgAttendance + '%' : 'N/A'}</span>
              <span class="class-mgmt-stat-lbl">Avg Attend.</span>
            </div>
          </div>

          <div class="class-mgmt-actions">
            <button class="btn-secondary btn-view-class-roster" data-class="${c.name}" style="padding: 7px 14px; font-size: 0.8rem; width: 100%; justify-content: center;">
              <i class="fa-solid fa-users" style="margin-right: 6px;"></i> View Class Roster &rarr;
            </button>
          </div>
        </div>
      `;
    }).join('');

    grid.innerHTML = html;

    // Attach Delete Action
    grid.querySelectorAll('.btn-delete-class').forEach(btn => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        deleteClass(id);
      });
    });

    // Attach View Roster Action
    grid.querySelectorAll('.btn-view-class-roster').forEach(btn => {
      btn.addEventListener('click', function () {
        const className = this.getAttribute('data-class');
        currentClassFilter = className;
        switchWorkspaceTab('tabRoster');
        syncAllClassDropdowns();
        renderTable();
      });
    });
  }

  function deleteClass(classId) {
    const classes = getClasses();
    const target = classes.find(c => c.id === classId);
    if (!target) return;

    if (confirm(`Are you sure you want to remove "${target.name}"? Existing students will remain in the database.`)) {
      const updated = classes.filter(c => c.id !== classId);
      saveClasses(updated);
      syncAllClassDropdowns();
      renderClassesManager();
      showToast(`Class "${target.name}" removed.`, 'danger');
    }
  }

  // Toast notifications
  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // State
  let currentPage = 1;
  const itemsPerPage = 10;
  let currentClassFilter = 'all';
  let currentStatusFilter = 'all';
  let currentSearchQuery = '';

  // Filter logic
  function getFilteredStudents() {
    const students = getStudents();
    return students.filter(student => {
      // Class filter
      if (currentClassFilter !== 'all' && student.class !== currentClassFilter) {
        return false;
      }
      // Status filter
      if (currentStatusFilter !== 'all' && student.status !== currentStatusFilter) {
        return false;
      }
      // Search query
      if (currentSearchQuery.trim() !== '') {
        const query = currentSearchQuery.toLowerCase();
        const matchName = student.name.toLowerCase().includes(query);
        const matchRoll = student.rollNo.toLowerCase().includes(query);
        const matchClass = student.class.toLowerCase().includes(query);
        const matchParent = student.parent && student.parent.toLowerCase().includes(query);
        if (!matchName && !matchRoll && !matchClass && !matchParent) {
          return false;
        }
      }
      return true;
    });
  }

  // Render Table
  function renderTable() {
    const tableBody = document.getElementById('studentsTableBody');
    if (!tableBody) return;

    const filtered = getFilteredStudents();
    const totalRecords = filtered.length;
    const totalPages = Math.ceil(totalRecords / itemsPerPage) || 1;

    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalRecords);
    const pageRecords = filtered.slice(startIndex, endIndex);

    // Update record count text
    const recordInfo = document.getElementById('tableRecordInfo');
    if (recordInfo) {
      if (totalRecords === 0) {
        recordInfo.textContent = "No students match the criteria";
      } else {
        recordInfo.textContent = `Showing ${startIndex + 1} to ${endIndex} of ${totalRecords} students`;
      }
    }

    // Update pagination controls
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    const pageIndicator = document.getElementById('currentPageIndicator');

    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
    if (pageIndicator) pageIndicator.textContent = currentPage;

    // Build rows
    if (pageRecords.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 40px; color: var(--text-muted);">
            <i class="fa-solid fa-user-slash" style="font-size: 2rem; margin-bottom: 12px; display: block; opacity: 0.5;"></i>
            No students found matching your search.
          </td>
        </tr>
      `;
      return;
    }

    const rowsHtml = pageRecords.map(s => {
      // Initials for avatar
      const initials = s.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

      // Status badge class
      let statusBadgeClass = 'badge-success';
      if (s.status === 'Needs Support') statusBadgeClass = 'badge-danger';
      else if (s.status === 'Top Performer') statusBadgeClass = 'badge-purple';
      else statusBadgeClass = 'badge-teal';

      // Attendance bar color
      let barColor = 'var(--color-teal)';
      if (s.attendance < 80) barColor = 'var(--color-red)';
      else if (s.attendance < 90) barColor = 'var(--color-orange)';

      return `
        <tr data-student-id="${s.id}">
          <td><input type="checkbox" class="student-select-cb" value="${s.id}"></td>
          <td><strong style="color: var(--color-teal);">${s.rollNo}</strong></td>
          <td>
            <div class="student-profile-cell">
              <div class="student-avatar" style="cursor:pointer;" title="Click to view full dossier">${initials}</div>
              <div>
                <div class="student-meta-name" style="cursor:pointer;" title="Click to view full dossier">${s.name}</div>
                <div class="student-meta-sub">${s.gender} • Parent: ${s.parent || 'N/A'}</div>
              </div>
            </div>
          </td>
          <td><span class="badge-pill" style="background: var(--bg-card-subtle); border: 1px solid var(--border-light);">${s.class}</span></td>
          <td>
            <div class="attendance-cell">
              <span style="font-weight: 600; min-width: 32px;">${s.attendance}%</span>
              <div class="attendance-bar-bg">
                <div class="attendance-bar-fill" style="width: ${s.attendance}%; background: ${barColor};"></div>
              </div>
            </div>
          </td>
          <td><strong>${s.grade}</strong></td>
          <td><span class="badge-pill ${statusBadgeClass}">${s.status}</span></td>
          <td style="text-align: right;">
            <button class="action-icon-btn btn-view-student" title="View Profile" data-id="${s.id}">
              <i class="fa-solid fa-eye"></i>
            </button>
            <button class="action-icon-btn btn-edit-student" title="Edit Student" data-id="${s.id}">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button class="action-icon-btn danger btn-delete-student" title="Remove" data-id="${s.id}">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    tableBody.innerHTML = rowsHtml;

    // Attach actions to buttons in table
    tableBody.querySelectorAll('.btn-delete-student').forEach(btn => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        deleteStudent(id);
      });
    });

    tableBody.querySelectorAll('.btn-view-student, .student-meta-name, .student-avatar').forEach(btn => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id') || this.closest('tr')?.getAttribute('data-student-id');
        if (id) viewStudentModal(id);
      });
    });

    tableBody.querySelectorAll('.btn-edit-student').forEach(btn => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        editStudentModal(id);
      });
    });
  }

  // Delete student
  function deleteStudent(id) {
    const students = getStudents();
    const target = students.find(s => s.id === id);
    if (!target) return;

    if (confirm(`Are you sure you want to remove ${target.name} from the roster?`)) {
      const updated = students.filter(s => s.id !== id);
      saveStudents(updated);
      renderTable();
      updatePillCounts();
      syncAllClassDropdowns();
      renderClassesManager();
      showToast(`${target.name} has been removed.`, 'danger');
    }
  }

  // View Student Modal (Student 360° Profile Dossier)
  function viewStudentModal(id) {
    const students = getStudents();
    const s = students.find(item => item.id === id);
    if (!s) return;

    const modal = document.getElementById('studentProfileModal');
    if (!modal) return;

    // 1. Name & Header Badges
    const initials = s.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const avatarEl = document.getElementById('spModalAvatar');
    const nameEl = document.getElementById('spModalName');
    const classBadge = document.getElementById('spModalClassBadge');
    const rollEl = document.getElementById('spModalRoll');
    const idEl = document.getElementById('spModalId');
    const enrolledEl = document.getElementById('spModalEnrolledDate');

    if (avatarEl) avatarEl.textContent = initials;
    if (nameEl) nameEl.textContent = s.name;
    if (classBadge) classBadge.textContent = s.class || 'General';
    if (rollEl) rollEl.textContent = s.rollNumberOnly || s.rollNo.replace(/^STU-\d+-/, '') || '01';
    if (idEl) idEl.textContent = s.rollNo || s.id;
    if (enrolledEl) enrolledEl.textContent = s.enrolledDate || 'Aug 15, 2025';

    // 2. Attendance Stats (Live Multi-Day Journal)
    const attRateEl = document.getElementById('spModalAttRate');
    const attDaysEl = document.getElementById('spModalAttDays');
    let attRate = parseInt(s.attendance, 10) || 95;
    let presDays = 24;
    let absDays = 1;

    if (typeof window.getStudentAttendanceStats === 'function') {
      const liveStats = window.getStudentAttendanceStats(s.id || s.name);
      if (liveStats && liveStats.totalDays > 0) {
        attRate = liveStats.rate;
        presDays = liveStats.present;
        absDays = liveStats.absent;
      }
    }

    if (attRateEl) attRateEl.textContent = `${attRate}%`;
    if (attDaysEl) attDaysEl.textContent = `${presDays} Present • ${absDays} Absent`;

    // 3. Academic Grade
    const gradeAvgEl = document.getElementById('spModalGradeAvg');
    const gradeLetterEl = document.getElementById('spModalGradeLetter');
    const gradeNum = parseInt(s.grade?.match(/\d+/)?.[0] || '88', 10);
    const gradePct = `${gradeNum}%`;
    let gradeLabel = `${s.grade || 'A'} (Gradebook)`;
    if (typeof window.getGradeForScore === 'function') {
      const gInfo = window.getGradeForScore(gradeNum);
      gradeLabel = `${gInfo.grade} (${gInfo.isPassing ? 'Pass' : 'Retake'})`;
    }
    if (gradeAvgEl) gradeAvgEl.textContent = gradePct;
    if (gradeLetterEl) gradeLetterEl.textContent = gradeLabel;

    // 4. Behavior Points
    const behaviorPtsEl = document.getElementById('spModalBehaviorPts');
    const badgeEl = document.getElementById('spModalRecentBadge');
    let pts = 25;
    let badge = 'Active Participant';
    try {
      const bhList = JSON.parse(localStorage.getItem('editnook_teacher_os_behavior_points') || '[]');
      const match = bhList.find(b => b.name === s.name || b.rollNo === s.rollNo);
      if (match) {
        pts = match.points;
        badge = match.recentBadge || badge;
      } else {
        pts = Math.max(10, Math.round((attRate / 100) * 30));
        if (pts >= 28) badge = 'Peer Tutor Star';
        else if (pts >= 22) badge = 'Active Participant';
        else badge = 'Focus Improver';
      }
    } catch (e) {}

    if (behaviorPtsEl) behaviorPtsEl.textContent = (pts >= 0 ? `+${pts}` : pts);
    if (badgeEl) badgeEl.textContent = badge;

    // 5. Test & Marks History
    const tbody = document.getElementById('spModalTestsTbody');
    const testCount = document.getElementById('spModalTestCount');
    if (tbody) {
      const pctNum = parseInt(gradePct, 10) || 90;
      const hwScore = Math.round(20 * (pctNum / 100));
      const quizScore = Math.round(50 * (pctNum / 100));
      const labScore = Math.round(100 * (pctNum / 100));
      const unitScore = Math.round(100 * (Math.min(100, pctNum + 2) / 100));

      const tests = [
        { title: 'Homework 1: Equations & Proofs', date: 'Nov 04, 2025', score: `${hwScore} / 20`, pct: Math.round((hwScore / 20) * 100), status: 'Graded' },
        { title: 'Quiz 1: Algebraic Operations', date: 'Nov 07, 2025', score: `${quizScore} / 50`, pct: Math.round((quizScore / 50) * 100), status: 'Graded' },
        { title: 'Lab Report 1: Mitosis Microscopy', date: 'Nov 12, 2025', score: `${labScore} / 100`, pct: labScore, status: 'Graded' },
        { title: 'Unit 2 Summative Assessment', date: 'Nov 14, 2025', score: `${unitScore} / 100`, pct: unitScore, status: 'Graded' }
      ];

      tbody.innerHTML = tests.map(t => {
        let badgeStyle = 'badge-success';
        if (t.pct < 75) badgeStyle = 'badge-danger';
        else if (t.pct < 85) badgeStyle = 'badge-warning';

        return `
          <tr>
            <td><strong>${t.title}</strong></td>
            <td style="color:var(--text-muted);">${t.date}</td>
            <td><strong style="color:var(--color-teal);">${t.score}</strong></td>
            <td><span class="badge-pill ${badgeStyle}">${t.pct}%</span></td>
            <td><span style="font-size:0.72rem; color:var(--text-muted);"><i class="fa-solid fa-check"></i> ${t.status}</span></td>
          </tr>
        `;
      }).join('');

      if (testCount) testCount.textContent = `${tests.length} Recorded`;
    }

    // 6. Guardian Contact
    const parentEl = document.getElementById('spModalParent');
    const phoneEl = document.getElementById('spModalPhone');
    const statusEl = document.getElementById('spModalStatus');
    if (parentEl) parentEl.textContent = s.parent || 'Guardian';
    if (phoneEl) phoneEl.textContent = s.phone || '(555) 000-0000';
    if (statusEl) statusEl.textContent = s.status || 'Active';

    // 7. Wire Print Button
    const printBtn = document.getElementById('spModalPrintBtn');
    if (printBtn) {
      printBtn.onclick = () => window.print();
    }

    // 8. Open Modal
    modal.classList.add('active');
  }

  // Edit Student Modal (Quick prompt)
  function editStudentModal(id) {
    const students = getStudents();
    const s = students.find(item => item.id === id);
    if (!s) return;

    const newName = prompt("Edit Student Name:", s.name);
    if (newName && newName.trim()) {
      s.name = newName.trim();
      saveStudents(students);
      renderTable();
      showToast(`Updated student information.`, 'success');
    }
  }

  // Update Pill Card Counts
  function updatePillCounts() {
    const students = getStudents();
    const pillAll = document.getElementById('pillCountAll');
    if (pillAll) pillAll.textContent = students.length;

    // Update each class count
    document.querySelectorAll('#classFilterPills .class-pill-card').forEach(pill => {
      const className = pill.getAttribute('data-class');
      if (className !== 'all') {
        const count = students.filter(s => s.class === className).length;
        const countSpan = pill.querySelector('.pill-count');
        if (countSpan) countSpan.textContent = count;
      }
    });

    // Also update dashboard total students stat counter if available
    const statStudents = document.getElementById('statStudents');
    if (statStudents) statStudents.textContent = students.length;

    // Update tab badge
    const tabBadgeRoster = document.getElementById('tabBadgeRoster');
    if (tabBadgeRoster) tabBadgeRoster.textContent = students.length;
  }

  // ==========================================
  // MODULE 21: SEATING CHART LOGIC
  // ==========================================
  let currentSeatingClass = 'Grade 5 – Maple';
  let seatingLayoutCache = {};
  const SEATING_LAYOUT_STORAGE_KEY = 'editnook_teacher_os_seating_layout';
  const SEATING_CAPACITY_KEY = 'editnook_teacher_os_desk_capacity';

  function getDeskCapacity() {
    const cap = parseInt(localStorage.getItem(SEATING_CAPACITY_KEY), 10);
    return (cap && [15, 20, 25, 30].includes(cap)) ? cap : 20;
  }

  function getSavedSeatingMap() {
    try {
      const raw = localStorage.getItem(SEATING_LAYOUT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveSeatingMap(map) {
    try {
      localStorage.setItem(SEATING_LAYOUT_STORAGE_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function openAddStudentForClass(className) {
    const modal = document.getElementById('addStudentModal');
    if (!modal) return;
    const targetClass = className || currentSeatingClass || 'Grade 5 – Maple';
    const gradeInput = document.getElementById('studentClassGrade');
    const secInput = document.getElementById('studentSection');
    if (gradeInput || secInput) {
      const parts = targetClass.split(' – ');
      if (parts.length >= 2) {
        if (gradeInput) gradeInput.value = parts[0].trim();
        if (secInput) secInput.value = parts[1].trim();
      } else {
        if (gradeInput) gradeInput.value = targetClass;
      }
    }
    modal.classList.add('active');
    setTimeout(() => {
      const nameInput = document.getElementById('studentName');
      if (nameInput) nameInput.focus();
    }, 150);
  }

  function renderSeatingChart(shuffle = false) {
    const grid = document.getElementById('seatingGrid');
    if (!grid) return;

    const totalDesks = getDeskCapacity();
    const capSelect = document.getElementById('seatingCapacitySelect');
    if (capSelect && capSelect.value !== totalDesks.toString()) {
      capSelect.value = totalDesks.toString();
    }

    const students = getStudents().filter(s => s.class === currentSeatingClass);
    let assignedList = new Array(totalDesks).fill(null);

    if (shuffle) {
      const shuffled = [...students];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      for (let i = 0; i < totalDesks; i++) {
        assignedList[i] = shuffled[i] || null;
      }
      seatingLayoutCache[currentSeatingClass] = assignedList;
      const map = getSavedSeatingMap();
      map[currentSeatingClass] = assignedList.map(s => s ? s.id : null);
      saveSeatingMap(map);
      showToast(`Seats shuffled for ${currentSeatingClass}!`, 'success');
    } else if (seatingLayoutCache[currentSeatingClass]) {
      assignedList = seatingLayoutCache[currentSeatingClass];
      if (assignedList.length < totalDesks) {
        assignedList = assignedList.concat(new Array(totalDesks - assignedList.length).fill(null));
      } else if (assignedList.length > totalDesks) {
        assignedList = assignedList.slice(0, totalDesks);
      }
    } else {
      const map = getSavedSeatingMap();
      const savedIds = map[currentSeatingClass];
      if (Array.isArray(savedIds) && savedIds.length > 0) {
        savedIds.forEach((id, idx) => {
          if (idx < totalDesks && id) {
            const found = students.find(s => s.id === id);
            if (found) assignedList[idx] = found;
          }
        });
        students.forEach(st => {
          if (!assignedList.some(s => s && s.id === st.id)) {
            const emptyIdx = assignedList.findIndex(s => s === null);
            if (emptyIdx !== -1) assignedList[emptyIdx] = st;
          }
        });
      } else {
        for (let i = 0; i < totalDesks; i++) {
          assignedList[i] = students[i] || null;
        }
      }
      seatingLayoutCache[currentSeatingClass] = assignedList;
    }

    const filledCount = assignedList.filter(Boolean).length;
    const occBadge = document.getElementById('seatingOccupancyBadge');
    if (occBadge) {
      occBadge.innerHTML = `<i class="fa-solid fa-user-check"></i> ${filledCount} / ${totalDesks} Desks Filled`;
    }

    let html = '';
    for (let i = 1; i <= totalDesks; i++) {
      const student = assignedList[i - 1];
      if (student) {
        const initials = student.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        html += `
          <div class="desk-box occupied" draggable="true" data-desk-idx="${i - 1}" title="Drag to swap seat • ${student.name} (${student.rollNo})" style="cursor: grab;">
            <span class="desk-number">Desk #${i}</span>
            <div class="desk-avatar">${initials}</div>
            <div class="desk-student-name">${student.name}</div>
            <div class="desk-meta">${student.rollNo}</div>
          </div>
        `;
      } else {
        html += `
          <div class="desk-box desk-box-empty" data-desk-idx="${i - 1}" title="Empty seat • Click to add student" style="cursor: pointer; border-style: dashed; transition: all 0.2s ease;">
            <span class="desk-number">Desk #${i}</span>
            <span class="desk-empty-label"><i class="fa-regular fa-circle-dashed"></i> Empty Desk<br><small style="color:var(--color-teal); font-weight:600; font-size:0.72rem; margin-top:4px; display:inline-block;"><i class="fa-solid fa-plus"></i> Add Student</small></span>
          </div>
        `;
      }
    }

    grid.innerHTML = html;

    // Attach Drag and Drop handlers to swap seats
    let draggedDeskIdx = null;
    grid.querySelectorAll('.desk-box').forEach(desk => {
      desk.addEventListener('dragstart', function (e) {
        draggedDeskIdx = parseInt(this.getAttribute('data-desk-idx'), 10);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', draggedDeskIdx);
        this.style.opacity = '0.5';
      });
      desk.addEventListener('dragend', function () {
        this.style.opacity = '1';
      });
      desk.addEventListener('dragover', function (e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
      });
      desk.addEventListener('drop', function (e) {
        e.preventDefault();
        const targetIdx = parseInt(this.getAttribute('data-desk-idx'), 10);
        if (draggedDeskIdx !== null && targetIdx !== null && draggedDeskIdx !== targetIdx) {
          const temp = assignedList[draggedDeskIdx];
          assignedList[draggedDeskIdx] = assignedList[targetIdx];
          assignedList[targetIdx] = temp;
          seatingLayoutCache[currentSeatingClass] = assignedList;
          const map = getSavedSeatingMap();
          map[currentSeatingClass] = assignedList.map(s => s ? s.id : null);
          saveSeatingMap(map);
          renderSeatingChart();
          showToast('Desk position swapped!', 'info');
        }
      });
    });

    // Click on empty desk to add student
    grid.querySelectorAll('.desk-box-empty').forEach(desk => {
      desk.addEventListener('click', function () {
        openAddStudentForClass(currentSeatingClass);
      });
    });
  }

  // ==========================================
  // MODULE 20: GROUPS & TEAMS LOGIC
  // ==========================================
  const TEAM_COLORS = [
    { name: "Alpha", bg: "linear-gradient(135deg, #0EA5E9, #0284C7)" },
    { name: "Beta", bg: "linear-gradient(135deg, #10B981, #059669)" },
    { name: "Gamma", bg: "linear-gradient(135deg, #8B5CF6, #6D28D9)" },
    { name: "Delta", bg: "linear-gradient(135deg, #F59E0B, #D97706)" },
    { name: "Epsilon", bg: "linear-gradient(135deg, #EC4899, #DB2777)" },
    { name: "Zeta", bg: "linear-gradient(135deg, #14B8A6, #0D9488)" }
  ];

  function renderGroupsAndTeams() {
    const teamsGrid = document.getElementById('teamsGrid');
    if (!teamsGrid) return;

    const classSelect = document.getElementById('groupsClassSelect');
    const sizeSelect = document.getElementById('groupSizeSelect');

    const selectedClass = classSelect ? classSelect.value : 'Grade 5 – Maple';
    const groupSize = sizeSelect ? parseInt(sizeSelect.value, 10) : 4;

    const students = getStudents().filter(s => s.class === selectedClass);
    // Shuffle students
    const shuffled = [...students].sort(() => 0.5 - Math.random());

    // Chunk into teams
    const teams = [];
    for (let i = 0; i < shuffled.length; i += groupSize) {
      teams.push(shuffled.slice(i, i + groupSize));
    }

    const countBadge = document.getElementById('teamsCountBadge');
    if (countBadge) {
      countBadge.innerHTML = `<i class="fa-solid fa-users"></i> ${students.length} Students • ${teams.length} Teams`;
    }

    if (teams.length === 0) {
      teamsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No students found in ${selectedClass}.</div>`;
      return;
    }

    const html = teams.map((teamMembers, idx) => {
      const colorScheme = TEAM_COLORS[idx % TEAM_COLORS.length];
      const memberRows = teamMembers.map(m => {
        const initials = m.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        return `
          <div class="team-member-pill">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="width: 22px; height: 22px; border-radius: 50%; background: var(--color-teal); color: #fff; font-size: 0.68rem; display: flex; align-items: center; justify-content: center; font-weight: 700;">${initials}</span>
              <strong>${m.name}</strong>
            </div>
            <span style="font-size: 0.72rem; color: var(--text-muted);">${m.rollNo}</span>
          </div>
        `;
      }).join('');

      return `
        <div class="team-card">
          <div class="team-header" style="background: ${colorScheme.bg};">
            <span><i class="fa-solid fa-users" style="margin-right: 6px;"></i> Team ${colorScheme.name}</span>
            <span class="team-count-badge">${teamMembers.length} Students</span>
          </div>
          <div class="team-members-list">
            ${memberRows}
          </div>
        </div>
      `;
    }).join('');

    teamsGrid.innerHTML = html;
  }

  // ==========================================
  // WORKSPACE SUB-TAB SWITCHER & DATA MODULES
  // ==========================================
  const tabPanelMap = {
    'tabClasses': 'tabPanelClasses',
    'tabProfiles': 'tabPanelRoster',
    'tabRoster': 'tabPanelRoster',
    'tabImportExport': 'tabPanelImportExport',
    'tabGroups': 'tabPanelGroups',
    'tabSeating': 'tabPanelSeating',
    'tabGoals': 'tabPanelGoals',
    'tabPortfolio': 'tabPanelPortfolio',
    'tabAlerts': 'tabPanelAlerts'
  };

  const GOALS_KEY = 'editnook_teacher_os_goals';
  let currentGoalFilter = 'all';

  const DEFAULT_SUPPORT_PLANS = [
    {
      id: "goal-1",
      name: "Oliver Hall",
      avatar: "OH",
      rollNo: "STU-2025-021",
      class: "Grade 6 – Orion",
      type: "IEP",
      typeLabel: "IEP - Accommodated",
      typeBadge: "badge-purple",
      goal: "Improve reading fluency & text comprehension to 95 wpm by Term 2 evaluation.",
      progress: 75,
      accommodations: ["Extended testing time (1.5x)", "Audio text-to-speech reader", "Front row preferential seating"],
      reviewDate: "Feb 15, 2026",
      counselor: "Mrs. Jenkins (Special Ed)"
    },
    {
      id: "goal-2",
      name: "Emma Johnson",
      avatar: "EJ",
      rollNo: "STU-2025-001",
      class: "Grade 5 – Maple",
      type: "Academic",
      typeLabel: "Academic Growth",
      typeBadge: "badge-teal",
      goal: "Master two-step algebraic equations and maintain Grade A+ in STEM benchmarks.",
      progress: 88,
      accommodations: ["Weekly STEM peer tutoring", "Math visual manipulative kits"],
      reviewDate: "Jan 28, 2026",
      counselor: "Mrs. Sarah Jenkins (Math Lead)"
    },
    {
      id: "goal-3",
      name: "Gabriel Sanchez",
      avatar: "GS",
      rollNo: "STU-2025-042",
      class: "Grade 7 – Aurora",
      type: "ELL",
      typeLabel: "ELL / ESL Support",
      typeBadge: "badge-golden",
      goal: "Expand academic English vocabulary and discourse skills in Science & Civics.",
      progress: 62,
      accommodations: ["Bilingual terminology glossary", "Visual cue diagrams", "Partner reading"],
      reviewDate: "Mar 10, 2026",
      counselor: "Mr. Diaz (ESL Specialist)"
    },
    {
      id: "goal-4",
      name: "Scarlett Mitchell",
      avatar: "SM",
      rollNo: "STU-2025-031",
      class: "Grade 6 – Atlas",
      type: "Behavior",
      typeLabel: "Behavior Contract",
      typeBadge: "badge-blue",
      goal: "Maintain on-task focus during collaborative group work and complete 100% assignments.",
      progress: 80,
      accommodations: ["Daily self-regulation tracker", "Positive merit points system", "10-min movement breaks"],
      reviewDate: "Feb 02, 2026",
      counselor: "Mr. Thompson (School Counselor)"
    },
    {
      id: "goal-5",
      name: "Caleb Campbell",
      avatar: "CC",
      rollNo: "STU-2025-036",
      class: "Grade 6 – Atlas",
      type: "IEP",
      typeLabel: "504 Health & Academic",
      typeBadge: "badge-purple",
      goal: "Maintain steady blood glucose monitoring and complete missed lab assessments smoothly.",
      progress: 90,
      accommodations: ["Medical snack pass anytime", "Restroom pass without delay", "Nurse Clara check-in"],
      reviewDate: "Mar 01, 2026",
      counselor: "Nurse Clara / Special Ed"
    },
    {
      id: "goal-6",
      name: "Audrey Howard",
      avatar: "AH",
      rollNo: "STU-2025-055",
      class: "Grade 7 – Summit",
      type: "Academic",
      typeLabel: "Math Intervention",
      typeBadge: "badge-teal",
      goal: "Close fraction/percentage gap and advance to on-grade level benchmarks.",
      progress: 70,
      accommodations: ["Small group intervention 2x/week", "Step-by-step formula cards"],
      reviewDate: "Jan 30, 2026",
      counselor: "Mrs. Collins (Interventionist)"
    }
  ];

  function getGoals() {
    const raw = localStorage.getItem(GOALS_KEY);
    if (!raw) {
      localStorage.setItem(GOALS_KEY, JSON.stringify(DEFAULT_SUPPORT_PLANS));
      return DEFAULT_SUPPORT_PLANS;
    }
    try { return JSON.parse(raw); } catch (e) { return DEFAULT_SUPPORT_PLANS; }
  }

  function saveGoals(goals) {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function populatePlanStudentDatalist() {
    const dl = document.getElementById('planStudentsDatalist');
    if (!dl) return;
    const students = getStudents();
    dl.innerHTML = students.map(s => `<option value="${s.name}">`).join('');
  }

  function openAddSupportPlanModal(planId = null) {
    const modal = document.getElementById('addSupportPlanModal');
    if (!modal) return;
    populatePlanStudentDatalist();

    const titleEl = document.getElementById('supportPlanModalTitle');
    const editIdInput = document.getElementById('supportPlanEditId');
    const nameInput = document.getElementById('planStudentName');
    const classInput = document.getElementById('planClass');
    const catSelect = document.getElementById('planCategory');
    const goalText = document.getElementById('planTargetGoal');
    const progInput = document.getElementById('planProgress');
    const progBar = document.getElementById('planProgressBar');
    const reviewInput = document.getElementById('planReviewDate');
    const customAccInput = document.getElementById('planCustomAcc');

    // Uncheck all accommodation checkboxes
    modal.querySelectorAll('.plan-acc-check').forEach(cb => cb.checked = false);

    if (planId) {
      // Edit Mode
      const goals = getGoals();
      const plan = goals.find(g => g.id === planId);
      if (!plan) return;

      if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-pen-to-square" style="color:var(--color-teal); margin-right:8px;"></i> Update Support Plan — ${escapeHtml(plan.name)}`;
      if (editIdInput) editIdInput.value = plan.id;
      if (nameInput) nameInput.value = plan.name;
      if (classInput) classInput.value = plan.class;
      if (catSelect) catSelect.value = plan.type;
      if (goalText) goalText.value = plan.goal;
      if (progInput) progInput.value = plan.progress;
      if (progBar) progBar.style.width = plan.progress + '%';

      if (reviewInput) {
        try {
          const d = new Date(plan.reviewDate);
          if (!isNaN(d.getTime())) {
            reviewInput.value = d.toISOString().split('T')[0];
          } else {
            reviewInput.value = new Date().toISOString().split('T')[0];
          }
        } catch (e) {
          reviewInput.value = new Date().toISOString().split('T')[0];
        }
      }

      // Check accommodations
      modal.querySelectorAll('.plan-acc-check').forEach(cb => {
        if (plan.accommodations && plan.accommodations.some(a => a.toLowerCase().includes(cb.value.substring(0, 15).toLowerCase()))) {
          cb.checked = true;
        }
      });

      // Leftover accommodations into custom field
      if (plan.accommodations && customAccInput) {
        const customItems = plan.accommodations.filter(a => !modal.querySelector(`.plan-acc-check[value="${a}"]`));
        customAccInput.value = customItems.join(', ');
      }
    } else {
      // Create Mode
      if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-bullseye" style="color:var(--color-teal); margin-right:8px;"></i> Create Support Plan (IEP / ELL)`;
      if (editIdInput) editIdInput.value = '';
      if (nameInput) nameInput.value = '';
      if (classInput) classInput.value = currentSeatingClass || 'Grade 5 – Maple';
      if (catSelect) catSelect.value = 'IEP';
      if (goalText) goalText.value = '';
      if (progInput) progInput.value = '50';
      if (progBar) progBar.style.width = '50%';
      if (reviewInput) {
        const d = new Date();
        d.setDate(d.getDate() + 45); // 45 days review target
        reviewInput.value = d.toISOString().split('T')[0];
      }
      if (customAccInput) customAccInput.value = '';

      const cbs = modal.querySelectorAll('.plan-acc-check');
      if (cbs[0]) cbs[0].checked = true;
      if (cbs[1]) cbs[1].checked = true;
    }

    modal.classList.add('active');
    setTimeout(() => { if (nameInput) nameInput.focus(); }, 150);
  }

  function deleteSupportPlan(id) {
    if (confirm("Are you sure you want to remove this support plan?")) {
      let goals = getGoals();
      goals = goals.filter(g => g.id !== id);
      saveGoals(goals);
      renderGoalsAndSupport();
      showToast("Support plan removed successfully.", "info");
    }
  }

  function renderGoalsAndSupport() {
    const container = document.getElementById('supportPlansContainer');
    if (!container) return;

    const allGoals = getGoals();

    // 1. Update Metrics
    const activeIep = allGoals.filter(g => g.type === 'IEP' || g.type === 'Health').length;
    const academicInt = allGoals.filter(g => g.type === 'Academic').length;
    const ellCount = allGoals.filter(g => g.type === 'ELL').length;
    const avgMastery = allGoals.length > 0 ? Math.round(allGoals.reduce((sum, g) => sum + (parseInt(g.progress, 10) || 0), 0) / allGoals.length) : 0;

    const mIep = document.getElementById('metricActiveIepPlans');
    if (mIep) mIep.textContent = `${activeIep} Students`;
    const mAcad = document.getElementById('metricAcademicInterventions');
    if (mAcad) mAcad.textContent = `${academicInt} Students`;
    const mEll = document.getElementById('metricEllSupport');
    if (mEll) mEll.textContent = `${ellCount} Students`;
    const mTarget = document.getElementById('metricGoalsOnTarget');
    if (mTarget) mTarget.textContent = `${avgMastery}% Met`;

    // 2. Update Filter Pills
    const pAll = document.getElementById('pillGoalAll');
    if (pAll) pAll.textContent = `All Plans (${allGoals.length})`;
    const pIep = document.getElementById('pillGoalIep');
    if (pIep) pIep.textContent = `IEP Accommodations (${activeIep})`;
    const pAcad = document.getElementById('pillGoalAcademic');
    if (pAcad) pAcad.textContent = `Academic Growth (${academicInt})`;
    const pEll = document.getElementById('pillGoalEll');
    if (pEll) pEll.textContent = `ELL Language Support (${ellCount})`;
    const pBeh = document.getElementById('pillGoalBehavior');
    if (pBeh) pBeh.textContent = `Behavior Contracts (${allGoals.filter(g => g.type === 'Behavior').length})`;

    const filtered = currentGoalFilter === 'all'
      ? allGoals
      : allGoals.filter(g => g.type.toLowerCase() === currentGoalFilter.toLowerCase());

    if (filtered.length === 0) {
      container.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:30px; color:var(--text-muted);">No support plans found for filter: ${currentGoalFilter}</div>`;
      return;
    }

    container.innerHTML = filtered.map(p => `
      <div class="support-plan-card">
        <div>
          <div class="support-student-header">
            <div class="support-avatar">${p.avatar}</div>
            <div style="flex:1;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <h4 style="font-size:0.96rem; font-weight:700; color:var(--text-main); margin:0;">${p.name}</h4>
                <div style="display:flex; align-items:center; gap:6px;">
                  <span class="badge-pill ${p.typeBadge}" style="font-size:0.72rem;">${p.typeLabel}</span>
                  <button type="button" class="action-icon-btn danger btn-delete-support-plan" data-goal-id="${p.id}" title="Remove Support Plan" style="padding:2px 4px; font-size:0.72rem;"><i class="fa-solid fa-trash-can"></i></button>
                </div>
              </div>
              <div style="font-size:0.78rem; color:var(--text-muted);">${p.class} • ${p.rollNo}</div>
            </div>
          </div>

          <div style="margin:10px 0;">
            <div style="font-size:0.83rem; font-weight:600; color:var(--text-main); margin-bottom:4px;">
              <i class="fa-solid fa-bullseye" style="color:var(--color-teal); margin-right:4px;"></i> Target Goal:
            </div>
            <p style="font-size:0.8rem; color:var(--text-muted); margin:0; line-height:1.4;">${escapeHtml(p.goal)}</p>
          </div>

          <!-- Progress Bar -->
          <div style="margin: 12px 0;">
            <div style="display:flex; justify-content:space-between; font-size:0.75rem; font-weight:700; margin-bottom:4px;">
              <span>Goal Mastery</span>
              <span style="color:var(--color-teal);">${p.progress}%</span>
            </div>
            <div style="height:6px; background:var(--bg-card-subtle); border-radius:3px; overflow:hidden;">
              <div style="width:${p.progress}%; height:100%; background:linear-gradient(90deg, var(--color-teal), #10B981); border-radius:3px;"></div>
            </div>
          </div>

          <!-- Accommodations -->
          <div style="font-size:0.76rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-top:8px;">Accommodations:</div>
          <div class="accommodation-tags-list">
            ${(p.accommodations || []).map(a => `<span class="accommodation-tag"><i class="fa-solid fa-check" style="color:var(--color-green); margin-right:3px;"></i>${escapeHtml(a)}</span>`).join('')}
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-subtle); padding-top:10px; margin-top:12px; font-size:0.75rem; color:var(--text-muted);">
          <span><i class="fa-regular fa-calendar-check" style="margin-right:4px;"></i>Review: ${p.reviewDate}</span>
          <button class="btn-secondary btn-edit-support-plan" data-goal-id="${p.id}" style="font-size:0.72rem; padding:4px 10px;"><i class="fa-solid fa-pen-to-square"></i> Update Log</button>
        </div>
      </div>
    `).join('');

    // Attach click listeners to Edit / Update Log
    container.querySelectorAll('.btn-edit-support-plan').forEach(btn => {
      btn.onclick = function() {
        const id = this.getAttribute('data-goal-id');
        openAddSupportPlanModal(id);
      };
    });

    // Attach click listeners to Delete
    container.querySelectorAll('.btn-delete-support-plan').forEach(btn => {
      btn.onclick = function(e) {
        e.stopPropagation();
        const id = this.getAttribute('data-goal-id');
        deleteSupportPlan(id);
      };
    });

    // Filter pill click listeners
    document.querySelectorAll('#goalFilterPills .class-pill-card').forEach(pill => {
      pill.onclick = function() {
        document.querySelectorAll('#goalFilterPills .class-pill-card').forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        currentGoalFilter = this.getAttribute('data-goal-type');
        renderGoalsAndSupport();
      };
    });

    const btnAddGoal = document.getElementById('btnOpenAddGoalModal');
    if (btnAddGoal) {
      btnAddGoal.onclick = () => {
        openAddSupportPlanModal();
      };
    }
  }

  // ==========================================
  // STUDENT PORTFOLIO & TIMELINE MODULE
  // ==========================================
  const PORTFOLIO_MILESTONES_KEY = 'editnook_teacher_os_portfolio_milestones';
  const PORTFOLIO_ARTIFACTS_KEY = 'editnook_teacher_os_portfolio_artifacts';

  const DEFAULT_MILESTONES = [
    { id: "m-1", date: "Nov 12, 2025", title: "1st Place – STEM Robotics Exhibition", desc: "Awarded recognition for autonomous obstacle-navigating rover build.", badge: "STEM", icon: "fa-trophy", color: "#F59E0B" },
    { id: "m-2", date: "Oct 28, 2025", title: "Complete Unit 3 Mastery Portfolio", desc: "Submitted comprehensive calculus portfolio with 100% rubrics score.", badge: "Math", icon: "fa-shapes", color: "#14B8A6" },
    { id: "m-3", date: "Oct 15, 2025", title: "Honor Roll Assessment Performance", desc: "Scored in top 5% percentiles across homeroom science evaluations.", badge: "Academic", icon: "fa-star", color: "#8B5CF6" },
    { id: "m-4", date: "Sep 20, 2025", title: "Demonstrated Leadership as Lab Coordinator", desc: "Facilitated peer equipment checks and lab protocol safety.", badge: "Leadership", icon: "fa-award", color: "#3B82F6" },
    { id: "m-5", date: "Sep 01, 2025", title: "Academic Term Onboarding Complete", desc: "Enrolled in active scholar tracking and completed learning inventory.", badge: "Milestone", icon: "fa-circle-check", color: "#10B981" }
  ];

  const STUDENT_DEFAULT_ARTIFACTS = {
    "Emma Johnson": [
      { id: "af-1", title: "Ecosystem Food Web & Energy Flow", type: "Image / CAD", size: "1.8 MB", grade: "Grade: A+", icon: "fa-file-image", color: "#14B8A6", notes: "Hand-drawn and digitalized food web showing trophic levels and ecosystem dependencies.", uploadDate: "Nov 12, 2025" },
      { id: "af-2", title: "Fractions & Decimals Math Mastery", type: "PDF Document", size: "2.1 MB", grade: "Grade: A", icon: "fa-file-pdf", color: "#EF4444", notes: "10-problem solved set with visual fraction bars and step-by-step decimal division.", uploadDate: "Oct 28, 2025" },
      { id: "af-3", title: "Early American Colonies Book Report", type: "Word Doc", size: "890 KB", grade: "Grade: A+", icon: "fa-file-word", color: "#3B82F6", notes: "Structured essay analyzing Jamestown colonial struggles and trade routes.", uploadDate: "Oct 15, 2025" }
    ],
    "Liam Smith": [
      { id: "zm-1", title: "Solar System Scale Model Calculations", type: "PDF Document", size: "3.2 MB", grade: "Grade: A+", icon: "fa-file-pdf", color: "#EF4444", notes: "Accurate planetary radius ratios and astronomical unit scale calculations.", uploadDate: "Nov 08, 2025" },
      { id: "zm-2", title: "Creative Narrative: Deep Space Odyssey", type: "Word Doc", size: "1.2 MB", grade: "Grade: A", icon: "fa-file-word", color: "#3B82F6", notes: "Descriptive science fiction short story with rich vocabulary and narrative arc.", uploadDate: "Oct 20, 2025" }
    ],
    "Olivia Davis": [
      { id: "fn-1", title: "Plant Photosynthesis Lab Experiment", type: "PDF Document", size: "2.6 MB", grade: "Grade: A+", icon: "fa-file-pdf", color: "#EF4444", notes: "Controlled variable experiment measuring oxygen bubble rate under varying light spectrums.", uploadDate: "Nov 04, 2025" },
      { id: "fn-2", title: "Geometry Angles & Polygons Portfolio", type: "Image / CAD", size: "2.4 MB", grade: "Grade: A", icon: "fa-file-image", color: "#14B8A6", notes: "Protractor angle measurements and geometric proof classifications.", uploadDate: "Oct 18, 2025" }
    ],
    "Lucas Brown": [
      { id: "ht-1", title: "Ancient Rome Architecture & Aqueducts", type: "Slide Deck", size: "4.8 MB", grade: "Grade: A", icon: "fa-file-powerpoint", color: "#F59E0B", notes: "18-slide architectural presentation analyzing Roman arch engineering and water distribution.", uploadDate: "Nov 10, 2025" },
      { id: "ht-2", title: "Earthquake Seismology Data Analysis", type: "PDF Document", size: "3.1 MB", grade: "Grade: A+", icon: "fa-file-pdf", color: "#EF4444", notes: "P-wave and S-wave arrival interval charts and Richter magnitude calculations.", uploadDate: "Oct 25, 2025" }
    ],
    "Oliver Hall": [
      { id: "as-1", title: "Autonomous Rover Research Report", type: "PDF Document", size: "2.4 MB", grade: "Grade: A+", icon: "fa-file-pdf", color: "#EF4444", notes: "Autonomous rover obstacle-avoidance design and ultrasonic sensor testing report. Scored top tier on research rubric criteria.", uploadDate: "Nov 12, 2025" },
      { id: "as-2", title: "Comparative Literature Essay", type: "Word Doc", size: "1.1 MB", grade: "Grade: A", icon: "fa-file-word", color: "#3B82F6", notes: "In-depth literary analysis exploring thematic parallels across historical texts. Strong critical reasoning and citations.", uploadDate: "Oct 28, 2025" },
      { id: "as-3", title: "Cell Biology Digital 3D Diagram", type: "Image / CAD", size: "4.8 MB", grade: "Grade: A+", icon: "fa-file-image", color: "#14B8A6", notes: "High resolution digital 3D model detailing cellular organelles and mitosis phases. Outstanding visual synthesis and precision.", uploadDate: "Oct 15, 2025" },
      { id: "as-4", title: "World History Presentation Deck", type: "Slide Deck", size: "5.6 MB", grade: "Grade: A", icon: "fa-file-powerpoint", color: "#F59E0B", notes: "Comprehensive 24-slide visual breakdown of ancient trade routes and cultural exchanges. Presented with clarity and confidence.", uploadDate: "Sep 20, 2025" }
    ],
    "Scarlett Mitchell": [
      { id: "sb-1", title: "Autonomous Rover Research Report", type: "PDF Document", size: "2.4 MB", grade: "Grade: A+", icon: "fa-file-pdf", color: "#EF4444", notes: "Autonomous rover obstacle-avoidance design and ultrasonic sensor testing report. Scored top tier on research rubric criteria.", uploadDate: "Nov 12, 2025" },
      { id: "sb-2", title: "Comparative Literature Essay", type: "Word Doc", size: "1.1 MB", grade: "Grade: A", icon: "fa-file-word", color: "#3B82F6", notes: "In-depth literary analysis exploring thematic parallels across historical texts. Strong critical reasoning and citations.", uploadDate: "Oct 28, 2025" },
      { id: "sb-3", title: "Cell Biology Digital 3D Diagram", type: "Image / CAD", size: "4.8 MB", grade: "Grade: A+", icon: "fa-file-image", color: "#14B8A6", notes: "High resolution digital 3D model detailing cellular organelles and mitosis phases. Outstanding visual synthesis and precision.", uploadDate: "Oct 15, 2025" }
    ]
  };

  const GENERIC_DEFAULT_ARTIFACTS = [
    { id: "gen-1", title: "Curriculum Unit Inquiry Report", type: "PDF Document", size: "2.2 MB", grade: "Grade: A+", icon: "fa-file-pdf", color: "#EF4444", notes: "Comprehensive unit inquiry report demonstrating thorough analysis and scientific method.", uploadDate: "Nov 10, 2025" },
    { id: "gen-2", title: "Core Competency Literary Review", type: "Word Doc", size: "1.3 MB", grade: "Grade: A", icon: "fa-file-word", color: "#3B82F6", notes: "Analytical essay covering thematic evaluation and textual citations.", uploadDate: "Oct 24, 2025" },
    { id: "gen-3", title: "Interactive Concept Mindmap", type: "Image / CAD", size: "3.6 MB", grade: "Grade: A+", icon: "fa-file-image", color: "#14B8A6", notes: "Visual breakdown of core learning standards and interconnected unit themes.", uploadDate: "Oct 12, 2025" }
  ];

  let currentViewingArtifact = null;

  function getAllMilestonesMap() {
    try {
      const raw = localStorage.getItem(PORTFOLIO_MILESTONES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveAllMilestonesMap(map) {
    try {
      localStorage.setItem(PORTFOLIO_MILESTONES_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function getStudentMilestones(studentName) {
    const map = getAllMilestonesMap();
    if (!map[studentName]) {
      map[studentName] = JSON.parse(JSON.stringify(DEFAULT_MILESTONES));
      saveAllMilestonesMap(map);
    }
    return map[studentName];
  }

  function saveStudentMilestones(studentName, list) {
    const map = getAllMilestonesMap();
    map[studentName] = list;
    saveAllMilestonesMap(map);
  }

  function getAllArtifactsMap() {
    try {
      const raw = localStorage.getItem(PORTFOLIO_ARTIFACTS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveAllArtifactsMap(map) {
    try {
      localStorage.setItem(PORTFOLIO_ARTIFACTS_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function getStudentArtifacts(studentName) {
    const map = getAllArtifactsMap();
    if (!map[studentName]) {
      const normName = (studentName || '').toLowerCase().trim();
      let defaultList = null;
      for (const [key, val] of Object.entries(STUDENT_DEFAULT_ARTIFACTS)) {
        if (key.toLowerCase().trim() === normName) {
          defaultList = val;
          break;
        }
      }
      map[studentName] = JSON.parse(JSON.stringify(defaultList || GENERIC_DEFAULT_ARTIFACTS));
      saveAllArtifactsMap(map);
    }
    return map[studentName];
  }

  function saveStudentArtifacts(studentName, list) {
    const map = getAllArtifactsMap();
    map[studentName] = list;
    saveAllArtifactsMap(map);
  }

  function openAddMilestoneModal() {
    const modal = document.getElementById('addMilestoneModal');
    if (!modal) return;
    const studentSelect = document.getElementById('portfolioStudentSelect');
    const studentName = studentSelect ? studentSelect.value : (getStudents()[0]?.name || 'Student');

    document.getElementById('milestoneStudent').value = studentName;
    document.getElementById('milestoneDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('milestoneTitle').value = '';
    document.getElementById('milestoneDesc').value = '';
    document.getElementById('milestoneCategory').value = 'Academic';

    modal.classList.add('active');
    setTimeout(() => document.getElementById('milestoneTitle')?.focus(), 150);
  }

  function openUploadArtifactModal() {
    const modal = document.getElementById('addArtifactModal');
    if (!modal) return;
    const studentSelect = document.getElementById('portfolioStudentSelect');
    const studentName = studentSelect ? studentSelect.value : (getStudents()[0]?.name || 'Student');

    const studentInput = document.getElementById('artifactStudent');
    if (studentInput) studentInput.value = studentName;

    const titleInput = document.getElementById('artifactTitle');
    if (titleInput) titleInput.value = '';

    const typeSelect = document.getElementById('artifactType');
    if (typeSelect) typeSelect.value = 'PDF Document';

    const gradeInput = document.getElementById('artifactGrade');
    if (gradeInput) gradeInput.value = '';

    const calcSizeInput = document.getElementById('artifactCalculatedSize');
    if (calcSizeInput) calcSizeInput.value = '';

    const previewDataInput = document.getElementById('artifactFilePreviewData');
    if (previewDataInput) previewDataInput.value = '';

    const fileNameInput = document.getElementById('artifactFileName');
    if (fileNameInput) fileNameInput.value = '';

    const fileMimeInput = document.getElementById('artifactFileMime');
    if (fileMimeInput) fileMimeInput.value = '';

    const fileInput = document.getElementById('artifactFileInput');
    if (fileInput) fileInput.value = '';

    const fileInfo = document.getElementById('artifactFileSelectedInfo');
    if (fileInfo) fileInfo.style.display = 'none';

    const notesInput = document.getElementById('artifactNotes');
    if (notesInput) notesInput.value = '';

    modal.classList.add('active');
    setTimeout(() => document.getElementById('artifactTitle')?.focus(), 150);
  }

  function handleArtifactFileSelect(file) {
    if (!file) return;

    // Calculate exact human readable file size
    let formattedSize = '';
    if (file.size >= 1048576) {
      formattedSize = (file.size / 1048576).toFixed(1) + ' MB';
    } else if (file.size >= 1024) {
      formattedSize = Math.max(1, Math.round(file.size / 1024)) + ' KB';
    } else {
      formattedSize = file.size + ' B';
    }

    // Auto-detect format type by file extension
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    let detectedType = 'PDF Document';
    if (['doc', 'docx', 'rtf', 'odt'].includes(ext)) {
      detectedType = 'Word Doc';
    } else if (['ppt', 'pptx', 'key', 'odp'].includes(ext)) {
      detectedType = 'Slide Deck';
    } else if (['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'cad', 'dwg', 'bmp'].includes(ext)) {
      detectedType = 'Image / CAD';
    } else if (['mp4', 'mov', 'avi', 'mp3', 'wav', 'm4a'].includes(ext)) {
      detectedType = 'Video / Audio';
    } else if (ext === 'pdf') {
      detectedType = 'PDF Document';
    }

    // Set format type
    const typeSelect = document.getElementById('artifactType');
    if (typeSelect) typeSelect.value = detectedType;

    // Auto-populate title if empty
    const titleInput = document.getElementById('artifactTitle');
    if (titleInput && (!titleInput.value || titleInput.value.trim() === '')) {
      const cleanName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      titleInput.value = cleanName
        .replace(/[_-]+/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());
    }

    // Update hidden inputs
    const calcSizeInput = document.getElementById('artifactCalculatedSize');
    if (calcSizeInput) calcSizeInput.value = formattedSize;

    const fileNameInput = document.getElementById('artifactFileName');
    if (fileNameInput) fileNameInput.value = file.name;

    const fileMimeInput = document.getElementById('artifactFileMime');
    if (fileMimeInput) fileMimeInput.value = file.type || '';

    // Update visible info strip
    const fileInfo = document.getElementById('artifactFileSelectedInfo');
    const fileNameSpan = document.querySelector('#artifactSelectedFileName span');
    const fileSizeSpan = document.getElementById('artifactSelectedFileSize');
    if (fileNameSpan) fileNameSpan.textContent = file.name;
    if (fileSizeSpan) fileSizeSpan.textContent = formattedSize;
    if (fileInfo) fileInfo.style.display = 'flex';

    // READ FULL FILE AS DATA URL (WORKS FOR ALL TYPES: PDF, DOCX, PPTX, PNG, etc.)
    const previewDataInput = document.getElementById('artifactFilePreviewData');
    if (previewDataInput) previewDataInput.value = '';

    if (file && (file instanceof Blob || typeof file.slice === 'function')) {
      const reader = new FileReader();
      reader.onload = function(e) {
        if (previewDataInput) previewDataInput.value = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  function openViewArtifactModal(studentName, artifactId) {
    const modal = document.getElementById('viewArtifactModal');
    if (!modal) return;

    const artifacts = getStudentArtifacts(studentName);
    const artifact = artifacts.find(a => a.id === artifactId);
    if (!artifact) {
      showToast("Artifact details could not be found.", "warning");
      return;
    }

    currentViewingArtifact = { ...artifact, studentName };

    const students = getStudents();
    const student = students.find(s => s.name === studentName) || { name: studentName, class: 'Enrolled Class' };

    // Set Modal Fields
    const titleEl = document.getElementById('viewArtifactDocTitle');
    if (titleEl) titleEl.textContent = artifact.title;

    const typeBadge = document.getElementById('viewArtifactTypeBadge');
    if (typeBadge) typeBadge.textContent = artifact.type;

    const sizeBadge = document.getElementById('viewArtifactSizeBadge');
    if (sizeBadge) sizeBadge.textContent = artifact.size || 'Auto Calculated';

    const gradeBadge = document.getElementById('viewArtifactGradeBadge');
    if (gradeBadge) gradeBadge.textContent = artifact.grade;

    const studentInfo = document.getElementById('viewArtifactStudentInfo');
    if (studentInfo) studentInfo.textContent = `${student.name} (${student.class})`;

    const defaultFeedback = {
      'PDF Document': "Exemplary research documentation with clear structure, data citations, and comprehensive findings.",
      'Word Doc': "Well-articulated analytical writing demonstrating strong thesis development and critical reasoning.",
      'Slide Deck': "Engaging and structured visual presentation covering all unit core learning benchmarks.",
      'Image / CAD': "High quality technical diagram with precise labeling and accurate spatial relationships."
    };

    const feedbackEl = document.getElementById('viewArtifactFeedback');
    if (feedbackEl) {
      feedbackEl.textContent = artifact.notes || defaultFeedback[artifact.type] || "Demonstrated exceptional mastery of key unit standards and critical reasoning benchmarks.";
    }

    // Set Document Excerpt & Page Badge
    const excerptEl = document.getElementById('viewArtifactExcerpt');
    if (excerptEl) {
      excerptEl.textContent = `Official ${artifact.type} submission: "${artifact.title}". Student demonstrated independent inquiry, rigorous methodology, and comprehensive alignment with curriculum standards.`;
    }

    const pagesBadge = document.getElementById('viewArtifactDocPagesBadge');
    if (pagesBadge) {
      if (artifact.type.includes('PDF')) pagesBadge.textContent = "PDF Document • 6 Pages";
      else if (artifact.type.includes('Word')) pagesBadge.textContent = "Word Document • 1,240 Words";
      else if (artifact.type.includes('Slide')) pagesBadge.textContent = "Slide Deck • 18 Slides";
      else if (artifact.type.includes('Image')) pagesBadge.textContent = "Digital 3D CAD • Vector Render";
      else pagesBadge.textContent = "Verified Submission";
    }

    // Update Download Button Label
    const dlBtnText = document.getElementById('btnDownloadCurrentArtifactText');
    if (dlBtnText) {
      if (artifact.type.includes('PDF')) dlBtnText.textContent = "Download PDF Document (.pdf)";
      else if (artifact.type.includes('Word')) dlBtnText.textContent = "Download Word Document (.doc)";
      else if (artifact.type.includes('Slide')) dlBtnText.textContent = "Download Slide Handout (.doc)";
      else if (artifact.type.includes('Image')) dlBtnText.textContent = "Download Image / CAD (.png)";
      else dlBtnText.textContent = "Download / Export Sample";
    }

    // Handle Visual Preview
    const imgBox = document.getElementById('viewArtifactImageContainer');
    const imgEl = document.getElementById('viewArtifactImg');
    const iconBox = document.getElementById('viewArtifactIconBox');

    if (artifact.fileData && (artifact.type.includes('Image') || artifact.fileData.startsWith('data:image'))) {
      if (imgEl) imgEl.src = artifact.fileData;
      if (imgBox) imgBox.style.display = 'block';
      if (iconBox) iconBox.style.display = 'none';
    } else {
      if (imgBox) imgBox.style.display = 'none';
      if (iconBox) {
        iconBox.style.display = 'block';
        iconBox.innerHTML = `<i class="fa-solid ${artifact.icon || 'fa-file-lines'}" style="color:${artifact.color || 'var(--color-teal)'}; font-size:3.5rem;"></i>`;
      }
    }

    modal.classList.add('active');
  }

  function downloadGeneratedPdf(art) {
    const sanitize = s => String(s || '').replace(/[\r\n\t]/g, ' ').replace(/[\\()]/g, '');
    const title = sanitize(art.title);
    const student = sanitize(art.studentName || 'Student');
    const grade = sanitize(art.grade || 'Grade: A+');
    const notes = sanitize(art.notes || 'Mastery achieved across unit criteria.');
    const dateStr = art.uploadDate || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

    const stream = 
`BT
/F1 18 Tf
50 740 Td
(EDITNOOK TEACHER OS - STUDENT WORK SAMPLE) Tj
0 -28 Td
/F1 15 Tf
(Project: ${title.substring(0, 50)}) Tj
0 -22 Td
/F2 11 Tf
(Student: ${student}  |  Class: Academic Roster  |  Date: ${dateStr}) Tj
0 -18 Td
(Format: PDF Document (${art.size || '2.4 MB'})  |  Awarded Grade: ${grade}) Tj
0 -28 Td
/F1 12 Tf
(TEACHER EVALUATION & RUBRIC SUMMARY:) Tj
0 -18 Td
/F2 10 Tf
(${notes.substring(0, 85)}) Tj
0 -16 Td
(${notes.substring(85, 170)}) Tj
0 -28 Td
/F1 11 Tf
(RUBRIC PERFORMANCE BREAKDOWN:) Tj
0 -18 Td
/F2 10 Tf
(- Research Rigor & Methodology: 25 / 25  (Exceeds Standard)) Tj
0 -16 Td
(- Subject Competency & Analysis: 24 / 25  (Advanced Mastery)) Tj
0 -16 Td
(- Visual Documentation & Citations: 25 / 25  (Exemplary)) Tj
0 -28 Td
/F2 9 Tf
(Verified & Recorded officially in EditNook Academic Portfolio System.) Tj
ET`;

    const streamLen = stream.length;
    const body = 
`%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>
endobj
6 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
4 0 obj
<< /Length ${streamLen} >>
stream
${stream}
endstream
endobj
xref
0 7
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000330 00000 n 
0000000230 00000 n 
0000000280 00000 n 
trailer
<< /Size 7 /Root 1 0 R >>
startxref
${420 + streamLen}
%%EOF`;

    const blob = new Blob([body], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`PDF document downloaded: "${title}.pdf"`, 'success');
  }

  function downloadGeneratedWord(art) {
    const title = art.title || 'Student Project';
    const student = art.studentName || 'Student';
    const grade = art.grade || 'Grade: A';
    const notes = art.notes || 'Mastery achieved across unit criteria.';
    const dateStr = art.uploadDate || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

    const html = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>${title}</title>
      <style>
        body { font-family: 'Calibri', 'Arial', sans-serif; margin: 40px; color: #1E293B; line-height: 1.6; }
        h1 { color: #0D9488; font-size: 24pt; margin-bottom: 4px; border-bottom: 2px solid #0D9488; padding-bottom: 8px; }
        .meta-table { width: 100%; border-collapse: collapse; margin: 24px 0; }
        .meta-table td { padding: 10px 14px; border: 1px solid #CBD5E1; font-size: 11pt; }
        .label { background: #F8FAFC; font-weight: bold; width: 28%; color: #475569; }
        .rubric-box { background: #F0FDFA; border-left: 4px solid #0D9488; padding: 16px; margin: 20px 0; font-size: 11pt; }
        .score-pill { background: #10B981; color: white; padding: 3px 10px; border-radius: 12px; font-weight: bold; font-size: 10pt; }
      </style>
      </head>
      <body>
        <h1>${title}</h1>
        <p style="font-size:11pt; color:#64748B;">Student Work Sample &amp; Academic Evaluation &bull; EditNook Teacher OS</p>
        <table class="meta-table">
          <tr><td class="label">Student Name</td><td>${student}</td></tr>
          <tr><td class="label">Document Format</td><td>${art.type} (${art.size || '1.1 MB'})</td></tr>
          <tr><td class="label">Awarded Grade</td><td><span class="score-pill">${grade}</span></td></tr>
          <tr><td class="label">Submission Date</td><td>${dateStr}</td></tr>
          <tr><td class="label">Verification Status</td><td><span style="color:#10B981; font-weight:bold;">&#10003; Evaluated &amp; Verified</span></td></tr>
        </table>
        <h3 style="color:#0F172A;">Teacher Evaluation &amp; Rubric Feedback</h3>
        <div class="rubric-box">
          <p>${notes}</p>
        </div>
        <h3 style="color:#0F172A;">Student Submission Overview</h3>
        <p>This comprehensive document presents analytical evidence, detailed methodology, and critical evaluations aligned with state curriculum benchmarks. Student demonstrated rigorous engagement and self-directed academic inquiry.</p>
        <p style="margin-top:40px; font-size:9pt; color:#94A3B8; border-top:1px solid #E2E8F0; padding-top:12px;">Generated officially by EditNook Teacher OS &bull; Student Learning Portfolio System.</p>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff' + html], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^a-zA-Z0-9_-]/g, '_')}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Word document downloaded: "${title}.doc"`, 'success');
  }

  function downloadGeneratedImage(art) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 1200, 800);
    grad.addColorStop(0, '#0F172A');
    grad.addColorStop(1, '#1E293B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 800);

    ctx.fillStyle = '#14B8A6';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText(art.title || 'Digital 3D CAD Diagram', 60, 80);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '20px Arial, sans-serif';
    ctx.fillText(`Student: ${art.studentName || 'Student'}  |  Grade: ${art.grade || 'Grade: A+'}  |  Technical CAD Sample`, 60, 120);

    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = 60; x < 1140; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 150); ctx.lineTo(x, 700); ctx.stroke();
    }
    for (let y = 150; y < 700; y += 40) {
      ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(1140, y); ctx.stroke();
    }

    ctx.strokeStyle = '#06B6D4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(600, 420, 180, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#F59E0B';
    ctx.beginPath();
    ctx.ellipse(600, 420, 180, 80, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#10B981';
    ctx.beginPath();
    ctx.ellipse(600, 420, 80, 180, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#8B5CF6';
    ctx.beginPath();
    ctx.arc(600, 420, 40, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.fillText('Digital 3D Cellular Synthesis & Organelle Architecture', 410, 680);

    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${art.title.replace(/[^a-zA-Z0-9_-]/g, '_')}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Image file downloaded: "${art.title}.png"`, 'success');
    }, 'image/png');
  }

  function downloadActiveArtifact() {
    if (!currentViewingArtifact) {
      showToast("No active artifact selected to download.", "warning");
      return;
    }

    const art = currentViewingArtifact;

    // CASE 1: User uploaded their own real file -> Download exact file byte-for-byte!
    if (art.fileData && art.fileData.startsWith('data:')) {
      const a = document.createElement('a');
      a.href = art.fileData;
      let downloadName = art.fileName;
      if (!downloadName) {
        let ext = '.pdf';
        if (art.type.includes('Word')) ext = '.docx';
        else if (art.type.includes('Slide')) ext = '.pptx';
        else if (art.type.includes('Image')) ext = '.png';
        downloadName = art.title.replace(/[^a-zA-Z0-9_-]/g, '_') + ext;
      }
      a.download = downloadName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast(`Downloading uploaded file "${downloadName}"...`, 'success');
      return;
    }

    // CASE 2: Preset / Sample PDF Document -> Real PDF Download!
    if (art.type === 'PDF Document' || art.type.includes('PDF')) {
      downloadGeneratedPdf(art);
      return;
    }

    // CASE 3: Preset / Sample Word Document -> Real .doc / .docx Download!
    if (art.type === 'Word Doc' || art.type.includes('Word')) {
      downloadGeneratedWord(art);
      return;
    }

    // CASE 4: Preset / Sample Slide Deck -> Presentation Handout .doc Download!
    if (art.type === 'Slide Deck' || art.type.includes('Slide')) {
      downloadGeneratedWord(art);
      return;
    }

    // CASE 5: Preset / Sample Image / CAD -> Real PNG image via Canvas!
    if (art.type.includes('Image') || art.type.includes('CAD')) {
      downloadGeneratedImage(art);
      return;
    }

    // Fallback for custom generic files
    downloadGeneratedWord(art);
  }

  function deleteMilestone(studentName, milestoneId) {
    if (confirm("Remove this milestone from student timeline?")) {
      let list = getStudentMilestones(studentName);
      list = list.filter(m => m.id !== milestoneId);
      saveStudentMilestones(studentName, list);
      renderPortfolio();
      showToast("Milestone removed from timeline.", "info");
    }
  }

  function deleteArtifact(studentName, artifactId) {
    if (confirm("Remove this artifact from student portfolio?")) {
      let list = getStudentArtifacts(studentName);
      list = list.filter(a => a.id !== artifactId);
      saveStudentArtifacts(studentName, list);
      renderPortfolio();
      showToast("Artifact removed from portfolio.", "info");
    }
  }

  // ==========================================
  // MEDICAL & SAFETY CRITICAL ALERTS MODULE
  // ==========================================
  const MEDICAL_ALERTS_KEY = 'editnook_teacher_os_medical_alerts';

  const DEFAULT_MEDICAL_ALERTS = [
    {
      id: "med-1",
      studentName: "Emma Johnson",
      rollNo: "STU-2025-001",
      className: "Grade 5 – Maple",
      condition: "Severe Peanut Allergy",
      severity: "Urgent",
      icon: "fa-skull-crossbones",
      protocol: "Requires EpiPen immediately in nurse office (Box #4).",
      contactName: "Jennifer Johnson (Mother)",
      contactPhone: "(312) 555-0142"
    },
    {
      id: "med-2",
      studentName: "Ethan Thomas",
      rollNo: "STU-2025-010",
      className: "Grade 5 – Maple",
      condition: "Chronic Asthma",
      severity: "Moderate",
      icon: "fa-lungs",
      protocol: "Inhaler in backpack side pocket. Use before PE activities.",
      contactName: "Brian Thomas (Father)",
      contactPhone: "(312) 555-0151"
    },
    {
      id: "med-3",
      studentName: "Benjamin Clark",
      rollNo: "STU-2025-016",
      className: "Grade 5 – Cedar",
      condition: "Celiac Disease",
      severity: "Urgent",
      icon: "fa-wheat-awn",
      protocol: "Strict Gluten-free diet. No cafeteria wheat flour snacks.",
      contactName: "Stephanie Clark (Mother)",
      contactPhone: "(415) 555-0176"
    },
    {
      id: "med-4",
      studentName: "Jackson Adams",
      rollNo: "STU-2025-027",
      className: "Grade 6 – Orion",
      condition: "Visual Impairment",
      severity: "Moderate",
      icon: "fa-eye",
      protocol: "Must sit in Front Row (Desk #1 or #2). Large font materials.",
      contactName: "Angela Adams (Mother)",
      contactPhone: "(512) 555-0207"
    },
    {
      id: "med-5",
      studentName: "Caleb Campbell",
      rollNo: "STU-2025-036",
      className: "Grade 6 – Atlas",
      condition: "Type 1 Diabetes",
      severity: "Urgent",
      icon: "fa-heart-pulse",
      protocol: "Continuous glucose monitor. Fast-acting juice box in teacher drawer.",
      contactName: "Lisa Campbell (Mother)",
      contactPhone: "(206) 555-0236"
    }
  ];

  function getMedicalAlerts() {
    try {
      const raw = localStorage.getItem(MEDICAL_ALERTS_KEY);
      if (!raw) {
        localStorage.setItem(MEDICAL_ALERTS_KEY, JSON.stringify(DEFAULT_MEDICAL_ALERTS));
        return JSON.parse(JSON.stringify(DEFAULT_MEDICAL_ALERTS));
      }
      return JSON.parse(raw);
    } catch (e) {
      return DEFAULT_MEDICAL_ALERTS;
    }
  }

  function saveMedicalAlerts(list) {
    try {
      localStorage.setItem(MEDICAL_ALERTS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function deleteMedicalAlert(alertId) {
    if (confirm("Remove this medical & safety alert from active records?")) {
      let list = getMedicalAlerts();
      list = list.filter(a => a.id !== alertId);
      saveMedicalAlerts(list);
      renderMedicalAlerts();
      showToast("Medical alert removed from records.", "info");
    }
  }

  function renderMedicalAlerts() {
    const list = getMedicalAlerts();

    // Update Tab Badge Count
    const badgeEl = document.getElementById('badgeMedicalAlertsCount');
    if (badgeEl) {
      badgeEl.textContent = `${list.length} Alerts`;
    }

    const tbody = document.getElementById('medicalAlertsTableBody');
    if (!tbody) return;

    if (list.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding:32px; color:var(--text-muted); font-size:0.86rem;">
            <i class="fa-solid fa-notes-medical" style="font-size:2rem; color:var(--text-muted); margin-bottom:8px; display:block;"></i>
            No critical medical alerts recorded. Click <b>"+ Add Medical Alert"</b> above to record allergy, medication, or safety protocols.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = list.map(alert => {
      let pillClass = 'alert-pill-urgent';
      if (alert.severity === 'Moderate') pillClass = 'alert-pill-moderate';
      else if (alert.severity === 'Low') pillClass = 'alert-pill-low';

      return `
        <tr>
          <td>
            <strong>${escapeHtml(alert.studentName)}</strong><br>
            <small style="color:var(--text-muted); font-size:0.75rem;">${escapeHtml(alert.rollNo || 'STU-2025')}</small>
          </td>
          <td style="font-size:0.85rem; color:var(--text-main); font-weight:600;">
            ${escapeHtml(alert.className)}
          </td>
          <td>
            <span class="${pillClass}">
              <i class="fa-solid ${alert.icon || 'fa-triangle-exclamation'}"></i> ${escapeHtml(alert.condition)}
            </span>
          </td>
          <td style="font-size:0.84rem; color:var(--text-main); line-height:1.4; max-width:260px;">
            ${escapeHtml(alert.protocol)}
          </td>
          <td>
            <span style="font-size:0.82rem; color:var(--text-main);">${escapeHtml(alert.contactName)}</span><br>
            <strong style="font-size:0.82rem; color:var(--text-muted);"><i class="fa-solid fa-phone" style="font-size:0.72rem; margin-right:3px;"></i> ${escapeHtml(alert.contactPhone)}</strong>
          </td>
          <td style="text-align: right; white-space: nowrap;">
            <button type="button" class="btn-secondary" style="padding: 4px 10px; font-size: 0.78rem;" onclick="alert('Calling ${escapeHtml(alert.contactName)} at ${escapeHtml(alert.contactPhone)}...')"><i class="fa-solid fa-phone"></i> Call</button>
            <button type="button" class="action-icon-btn danger btn-delete-med-alert" data-alert-id="${alert.id}" title="Remove Alert" style="margin-left: 6px; padding: 4px 6px; font-size: 0.75rem;"><i class="fa-solid fa-trash-can"></i></button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.btn-delete-med-alert').forEach(btn => {
      btn.onclick = function() {
        const aId = this.getAttribute('data-alert-id');
        deleteMedicalAlert(aId);
      };
    });
  }

  function openAddMedicalAlertModal() {
    const modal = document.getElementById('addMedicalAlertModal');
    if (!modal) return;

    const studentSelect = document.getElementById('medAlertStudentSelect');
    const students = getStudents();
    if (studentSelect) {
      studentSelect.innerHTML = students.map((s, idx) => `
        <option value="${s.name}" ${idx === 0 ? 'selected' : ''}>${s.name} (${s.class})</option>
      `).join('');

      const firstStudent = students[0];
      const classInput = document.getElementById('medAlertClass');
      if (classInput) classInput.value = firstStudent ? firstStudent.class : 'Enrolled Class';
    }

    const conditionInput = document.getElementById('medAlertCondition');
    if (conditionInput) conditionInput.value = '';

    const sevSelect = document.getElementById('medAlertSeverity');
    if (sevSelect) sevSelect.value = 'Urgent';

    const protocolInput = document.getElementById('medAlertProtocol');
    if (protocolInput) protocolInput.value = '';

    const firstStudent = students[0];
    const contactNameInput = document.getElementById('medAlertContactName');
    if (contactNameInput) contactNameInput.value = (firstStudent && firstStudent.parent) ? `${firstStudent.parent} (Parent)` : 'Parent / Guardian';

    const contactPhoneInput = document.getElementById('medAlertContactPhone');
    if (contactPhoneInput) contactPhoneInput.value = (firstStudent && firstStudent.phone) ? firstStudent.phone : '(312) 555-0142';

    modal.classList.add('active');
    setTimeout(() => document.getElementById('medAlertCondition')?.focus(), 150);
  }

  function renderPortfolio() {
    const studentSelect = document.getElementById('portfolioStudentSelect');
    if (!studentSelect) return;

    const students = getStudents();
    const currentVal = studentSelect.value;
    studentSelect.innerHTML = students.map(s => `
      <option value="${s.name}" ${s.name === currentVal ? 'selected' : ''}>${s.name} (${s.class})</option>
    `).join('');

    const selectedName = studentSelect.value || students[0]?.name || "Emma Johnson";
    const student = students.find(s => s.name === selectedName) || students[0];
    if (!student) return;

    const milestones = getStudentMilestones(student.name);
    const artifacts = getStudentArtifacts(student.name);

    // Update Hero Banner
    const heroName = document.getElementById('portfolioHeroName');
    const heroMeta = document.getElementById('portfolioHeroMeta');
    const heroAvatar = document.getElementById('portfolioHeroAvatar');
    const statGPA = document.getElementById('portfolioStatGPA');
    const statAtt = document.getElementById('portfolioStatAttendance');
    const statArt = document.getElementById('portfolioStatArtifacts');
    const statMerits = document.getElementById('portfolioStatMerits');

    if (heroName) heroName.textContent = student.name;
    if (heroMeta) heroMeta.textContent = `${student.class} • Roll ${student.rollNo} • Status: ${student.status}`;
    if (heroAvatar) {
      heroAvatar.textContent = student.name.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase();
    }
    if (statAtt) statAtt.textContent = `${student.attendance}%`;
    if (statGPA) statGPA.textContent = (student.attendance > 92 ? "3.95" : (student.attendance > 85 ? "3.60" : "3.10"));
    if (statArt) statArt.textContent = `${artifacts.length} Items`;
    if (statMerits) statMerits.textContent = `${milestones.length * 4}`;

    // Render Timeline
    const timelineContainer = document.getElementById('portfolioTimelineContainer');
    if (timelineContainer) {
      if (milestones.length === 0) {
        timelineContainer.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-muted); font-size:0.85rem;">No milestones logged yet. Click "+ Add Milestone" above to record achievements.</div>`;
      } else {
        timelineContainer.innerHTML = milestones.map(m => `
          <div class="timeline-stream-item" style="position:relative;">
            <div class="timeline-stream-dot" style="background:${m.color};"></div>
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); margin-bottom:2px;">
                <i class="fa-regular fa-calendar"></i> ${m.date} <span class="badge-pill" style="font-size:0.68rem; margin-left:6px; background:${m.color}20; color:${m.color};">${m.badge || 'Milestone'}</span>
              </div>
              <button type="button" class="action-icon-btn danger btn-delete-milestone" data-milestone-id="${m.id}" title="Remove Milestone" style="padding:1px 4px; font-size:0.72rem;"><i class="fa-solid fa-trash-can"></i></button>
            </div>
            <div style="font-size:0.88rem; font-weight:700; color:var(--text-main); margin-bottom:4px;">
              <i class="fa-solid ${m.icon}" style="color:${m.color}; margin-right:6px;"></i> ${escapeHtml(m.title)}
            </div>
            <p style="font-size:0.8rem; color:var(--text-muted); margin:0; line-height:1.4;">${escapeHtml(m.desc)}</p>
          </div>
        `).join('');

        timelineContainer.querySelectorAll('.btn-delete-milestone').forEach(btn => {
          btn.onclick = function() {
            const mId = this.getAttribute('data-milestone-id');
            deleteMilestone(student.name, mId);
          };
        });
      }
    }

    // Render Artifacts Grid
    const artifactsContainer = document.getElementById('portfolioArtifactsContainer');
    if (artifactsContainer) {
      if (artifacts.length === 0) {
        artifactsContainer.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:24px; color:var(--text-muted); font-size:0.85rem;">No work samples uploaded yet. Click "Upload" to attach assignments.</div>`;
      } else {
        artifactsContainer.innerHTML = artifacts.map(a => `
          <div class="artifact-card-item">
            <div style="display:flex; align-items:flex-start; gap:10px; margin-bottom:8px;">
              <i class="fa-solid ${a.icon}" style="color:${a.color}; font-size:1.4rem;"></i>
              <div style="flex:1;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                  <h5 style="font-size:0.84rem; font-weight:700; color:var(--text-main); margin:0 0 2px;">${escapeHtml(a.title)}</h5>
                  <button type="button" class="action-icon-btn danger btn-delete-artifact" data-artifact-id="${a.id}" title="Remove Artifact" style="padding:1px 3px; font-size:0.7rem;"><i class="fa-solid fa-trash-can"></i></button>
                </div>
                <span style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(a.type)} • ${escapeHtml(a.size)}</span>
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-subtle); padding-top:8px;">
              <span class="badge-pill badge-success" style="font-size:0.72rem;">${escapeHtml(a.grade)}</span>
              <button type="button" class="btn-secondary btn-view-artifact" data-artifact-id="${a.id}" style="font-size:0.72rem; padding:3px 8px;"><i class="fa-solid fa-eye"></i> View</button>
            </div>
          </div>
        `).join('');

        artifactsContainer.querySelectorAll('.btn-delete-artifact').forEach(btn => {
          btn.onclick = function() {
            const aId = this.getAttribute('data-artifact-id');
            deleteArtifact(student.name, aId);
          };
        });

        artifactsContainer.querySelectorAll('.btn-view-artifact').forEach(btn => {
          btn.onclick = function() {
            const aId = this.getAttribute('data-artifact-id');
            openViewArtifactModal(student.name, aId);
          };
        });
      }
    }

    studentSelect.onchange = renderPortfolio;

    const btnAddMilestone = document.getElementById('btnAddMilestone');
    if (btnAddMilestone) {
      btnAddMilestone.onclick = openAddMilestoneModal;
    }

    const btnUploadArt = document.getElementById('btnOpenUploadArtifactModal');
    if (btnUploadArt) {
      btnUploadArt.onclick = openUploadArtifactModal;
    }
  }

  // ==========================================
  // ROSTER IMPORT & EXPORT CENTER
  // ==========================================
  let selectedExportFormat = 'csv';

  function initImportExport() {
    // Download Template
    const btnDownloadTemplate = document.getElementById('btnDownloadTemplate');
    if (btnDownloadTemplate) {
      btnDownloadTemplate.onclick = () => {
        const template = "Roll ID,Student Name,Gender,Class,Guardian Name,Phone,Status\nSTU-2025-101,John Doe,Male,Grade 5 – Maple,Jane Doe,(312) 555-0142,Active\nSTU-2025-102,Sara Smith,Female,Grade 5 – Maple,David Smith,(312) 555-0143,Active\n";
        const blob = new Blob([template], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "editnook_student_roster_template.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast("Official CSV template downloaded!", "success");
      };
    }

    // Export Format Selector
    document.querySelectorAll('.export-format-card').forEach(card => {
      card.onclick = function() {
        document.querySelectorAll('.export-format-card').forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        selectedExportFormat = this.getAttribute('data-format') || 'csv';
      };
    });

    // Execute Export Button
    const btnExport = document.getElementById('btnExecuteExport');
    if (btnExport) {
      btnExport.onclick = () => {
        const scope = document.getElementById('exportClassScope')?.value || 'all';
        const allStudents = getStudents();
        const exportList = scope === 'all' ? allStudents : allStudents.filter(s => s.class === scope);

        if (exportList.length === 0) {
          alert("No students to export for the selected class.");
          return;
        }

        const incAtt = document.getElementById('chkExpAttendance')?.checked;
        const incGrades = document.getElementById('chkExpGrades')?.checked;
        const incContacts = document.getElementById('chkExpContacts')?.checked;
        const incAlerts = document.getElementById('chkExpAlerts')?.checked;
        const incStatus = document.getElementById('chkExpStatus')?.checked;

        let headers = ["Roll ID", "Student Name", "Class"];
        if (incAtt) headers.push("Attendance");
        if (incGrades) headers.push("Grade");
        if (incContacts) headers.push("Guardian", "Phone");
        if (incAlerts) headers.push("Medical Note");
        if (incStatus) headers.push("Status");

        let content = headers.join(",") + "\n";
        exportList.forEach(s => {
          let row = [`"${s.rollNo}"`, `"${s.name}"`, `"${s.class}"`];
          if (incAtt) row.push(`"${s.attendance}%"`);
          if (incGrades) row.push(`"${s.grade}"`);
          if (incContacts) row.push(`"${s.parent || ''}"`, `"${s.phone || ''}"`);
          if (incAlerts) row.push(`"${s.medical || 'None'}"`);
          if (incStatus) row.push(`"${s.status}"`);
          content += row.join(",") + "\n";
        });

        const extension = selectedExportFormat === 'excel' ? 'xlsx' : (selectedExportFormat === 'pdf' ? 'pdf' : 'csv');
        const mime = selectedExportFormat === 'pdf' ? 'application/pdf' : 'text/csv;charset=utf-8;';

        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `editnook_roster_${scope.replace(/\s+/g, '_')}.${extension === 'pdf' ? 'csv' : extension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showToast(`ðŸŽ‰ Exported ${exportList.length} students to ${selectedExportFormat.toUpperCase()}!`, "success");
      };
    }

    // Process Import Button
    const btnProcessImport = document.getElementById('btnProcessImport');
    if (btnProcessImport) {
      btnProcessImport.onclick = () => {
        const targetClass = document.getElementById('importTargetClass')?.value || 'Grade 5 – Maple';
        const demoImports = [
          { name: "Lucas Mitchell", gender: "Male", parent: "Eric Mitchell", phone: "(312) 555-0811" },
          { name: "Chloe Bennett", gender: "Female", parent: "Sarah Bennett", phone: "(312) 555-0822" },
          { name: "Mason Edwards", gender: "Male", parent: "David Edwards", phone: "(312) 555-0833" }
        ];

        const existing = getStudents();
        demoImports.forEach((demo, idx) => {
          existing.unshift({
            id: "stu-imp-" + (Date.now() + idx),
            rollNo: `STU-2025-${Math.floor(200 + Math.random() * 800)}`,
            name: demo.name,
            class: targetClass,
            gender: demo.gender,
            attendance: 96,
            grade: "A (91%)",
            status: "Active",
            parent: demo.parent,
            phone: demo.phone
          });
        });

        saveStudents(existing);
        syncAllClassDropdowns();
        updatePillCounts();
        renderTable();

        showToast(`✨ Successfully imported 3 student records into ${targetClass}!`, "success");
        setTimeout(() => {
          switchWorkspaceTab('tabProfiles');
        }, 600);
      };
    }
  }

  function switchWorkspaceTab(tabId) {
    if (!tabId) return;

    // Normalizing aliases
    const aliasMap = {
      'tabProfiles': 'tabClasses',
      'tabRoster': 'tabClasses',
      'tabImportExport': 'tabClasses',
      'tabGroups': 'tabSeating',
      'tabPortfolio': 'tabGoals'
    };
    const resolvedTab = aliasMap[tabId] || tabId;

    // 1. Update Sub-Tab Buttons in Top Bar
    document.querySelectorAll('#classesSubTabsBar .ws-tab').forEach(btn => {
      const bTab = btn.getAttribute('data-tab');
      if (bTab === resolvedTab) {
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Update Sidebar Sub-items
    document.querySelectorAll('.nav-group[data-group="classes-students"] .nav-sub-item').forEach(item => {
      const iTab = item.getAttribute('data-target-tab');
      if (iTab === resolvedTab) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Show Target Content Panel
    document.querySelectorAll('.tab-content-panel').forEach(panel => {
      panel.classList.remove('active');
    });
    const panelId = tabPanelMap[resolvedTab] || resolvedTab;
    const target = document.getElementById(panelId);
    if (target) {
      target.classList.add('active');
    }

    // 4. Trigger Specific Panel Renders
    if (resolvedTab === 'tabClasses') {
      renderClassesManager();
      renderTable();
      updatePillCounts();
      initImportExport();
      if (tabId === 'tabProfiles' || tabId === 'tabRoster') {
        const rosterEl = document.getElementById('classFilterPills');
        if (rosterEl) rosterEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tabId === 'tabImportExport') {
        const impEl = document.getElementById('importExportSection');
        if (impEl) impEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (resolvedTab === 'tabSeating') {
      renderSeatingChart();
      renderGroupsAndTeams();
      if (tabId === 'tabGroups') {
        const grpEl = document.getElementById('groupsSection');
        if (grpEl) grpEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (resolvedTab === 'tabGoals') {
      renderGoalsAndSupport();
      renderPortfolio();
      if (tabId === 'tabPortfolio') {
        const portEl = document.getElementById('portfolioSection');
        if (portEl) portEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (resolvedTab === 'tabAlerts') {
      renderMedicalAlerts();
    }
  }

  // Export CSV
  function exportCSV() {
    const students = getFilteredStudents();
    if (students.length === 0) {
      alert("No student records to export.");
      return;
    }

    let csv = "Roll No,Name,Class,Gender,Attendance,Grade,Status,Parent,Phone\n";
    students.forEach(s => {
      csv += `"${s.rollNo}","${s.name}","${s.class}","${s.gender}","${s.attendance}%","${s.grade}","${s.status}","${s.parent || ''}","${s.phone || ''}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `editnook_students_${currentClassFilter.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Student roster exported to CSV!", "success");
  }

  // SPA Route Switcher
  function handleRoute() {
    const rawHash = window.location.hash || '#dashboard';
    const cleanHash = rawHash.replace('#', '').split('/')[0];
    const dashboardView = document.getElementById('dashboardView');
    const classesView = document.getElementById('classesStudentsView');
    const schoolView = document.getElementById('schoolSetupView');
    const placeholderPage = document.getElementById('placeholderPage');

    if (!classesView) return;

    const planView = document.getElementById('planningView');
    const assessView = document.getElementById('assessmentGradingView');
    const attView = document.getElementById('attendanceBehaviorView');
    const commView = document.getElementById('communicationView');
    const toolsView = document.getElementById('classroomToolsView');
    const resView = document.getElementById('resourcesAdminView');
    const proView = document.getElementById('professionalWellbeingView');
    const setView = document.getElementById('settingsView');
    const bkView = document.getElementById('backupRestoreView');
    const hlpView = document.getElementById('helpSupportView');

    const hideSystemViews = () => {
      if (resView) resView.style.display = 'none';
      if (proView) proView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (bkView) bkView.style.display = 'none';
      if (hlpView) hlpView.style.display = 'none';
    };

    if (cleanHash === 'dashboard' || cleanHash === '') {
      classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      hideSystemViews();
      if (dashboardView) dashboardView.style.display = 'block';
      if (placeholderPage) placeholderPage.style.display = 'none';

      document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
        if (item.getAttribute('href') === '#dashboard') item.classList.add('active');
        else item.classList.remove('active');
      });
    } else if (cleanHash === 'classes-students') {
      if (dashboardView) dashboardView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      hideSystemViews();
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
      classesView.style.display = 'block';

      // Open classes-students accordion
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'classes-students') g.classList.add('open');
        else g.classList.remove('open');
      });

      renderClassesManager();
      syncAllClassDropdowns();
      renderTable();
      updatePillCounts();

      // Ensure active tab is switched and rendered
      const activeBtn = document.querySelector('#classesSubTabsBar .ws-tab.active');
      const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabClasses';
      switchWorkspaceTab(activeTabId);
    } else if (cleanHash === 'school-setup') {
      classesView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      hideSystemViews();
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
      if (schoolView) schoolView.style.display = 'block';

      // Open school-setup accordion
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'school-setup') g.classList.add('open');
        else g.classList.remove('open');
      });

      if (window.switchSchoolTab) {
        const activeBtn = document.querySelector('#schoolSubTabsBar .ws-tab.active');
        const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabSchoolWizard';
        window.switchSchoolTab(activeTabId);
      }
    } else if (cleanHash === 'planning') {
      classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      hideSystemViews();
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
      if (planView) planView.style.display = 'block';

      // Open planning accordion
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'planning') g.classList.add('open');
        else g.classList.remove('open');
      });

      if (window.switchPlanningTab) {
        const activeBtn = document.querySelector('#planningSubTabsBar .ws-tab.active');
        const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabPlanDaily';
        window.switchPlanningTab(activeTabId);
      }
    } else if (cleanHash === 'assessment-grading') {
      classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      hideSystemViews();
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
      if (assessView) assessView.style.display = 'block';

      // Open assessment accordion
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'assessment-grading') g.classList.add('open');
        else g.classList.remove('open');
      });

      if (window.switchAssessTab) {
        const activeBtn = document.querySelector('#assessmentSubTabsBar .ws-tab.active');
        const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabAssessAssignments';
        window.switchAssessTab(activeTabId);
      }
    } else if (cleanHash === 'attendance-behavior') {
      classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      hideSystemViews();
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
      if (attView) attView.style.display = 'block';

      // Open attendance accordion
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'attendance-behavior') g.classList.add('open');
        else g.classList.remove('open');
      });

      if (window.switchAttTab) {
        const activeBtn = document.querySelector('#attSubTabsBar .ws-tab.active');
        const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabAttDaily';
        window.switchAttTab(activeTabId);
      }
    } else if (cleanHash === 'communication') {
      classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      hideSystemViews();
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
      if (commView) commView.style.display = 'block';

      // Open communication accordion
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'communication') g.classList.add('open');
        else g.classList.remove('open');
      });

      if (window.switchCommTab) {
        const activeBtn = document.querySelector('#commSubTabsBar .ws-tab.active');
        const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabCommLog';
        window.switchCommTab(activeTabId);
      }
    } else if (cleanHash === 'classroom-tools') {
      classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      hideSystemViews();
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
      if (toolsView) toolsView.style.display = 'block';

      // Open classroom-tools accordion
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'classroom-tools') g.classList.add('open');
        else g.classList.remove('open');
      });

      if (window.switchToolsTab) {
        const activeBtn = document.querySelector('#toolsSubTabsBar .ws-tab.active');
        const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabToolsTimer';
        window.switchToolsTab(activeTabId);
      }
    } else if (cleanHash === 'resources-admin' || cleanHash === 'professional-wellbeing' || cleanHash === 'settings' || cleanHash === 'backup-restore' || cleanHash === 'help-support') {
      classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
    } else {
      classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      hideSystemViews();
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.display = 'flex';

      // Open matching group
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === cleanHash) g.classList.add('open');
        else g.classList.remove('open');
      });

      const groupHeader = document.querySelector(`.nav-group[data-group="${cleanHash}"] .nav-group-header span`);
      const placeholderTitle = document.getElementById('placeholderTitle');
      const placeholderDesc = document.getElementById('placeholderDesc');
      if (groupHeader && placeholderTitle) {
        placeholderTitle.textContent = groupHeader.textContent;
        if (placeholderDesc) placeholderDesc.textContent = `The ${groupHeader.textContent} workspace is configured and ready for your classroom workflow.`;
      }
    }
  }

  // Initialize event listeners
  function init() {
    // Sync all dropdowns and classes initially
    syncAllClassDropdowns();
    renderClassesManager();
    renderMedicalAlerts();

    // Route changes
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Add Class Modal Trigger
    const btnOpenAddClass = document.getElementById('btnOpenAddClassModal');
    if (btnOpenAddClass) {
      btnOpenAddClass.addEventListener('click', () => {
        const modal = document.getElementById('addClassModal');
        if (modal) modal.classList.add('active');
      });
    }

    // Modal Close Buttons (Handles any button with data-close-modal)
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', function () {
        const modalId = this.getAttribute('data-close-modal');
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('active');
      });
    });

    // Add Class Form Submission (Module 17)
    const addClassForm = document.getElementById('addClassForm');
    if (addClassForm) {
      addClassForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const nameInput = document.getElementById('newClassName');
        const subjectInput = document.getElementById('newClassSubject');
        const roomInput = document.getElementById('newClassRoom');
        const colorInput = document.getElementById('newClassColor');

        if (!nameInput || !nameInput.value.trim()) return;

        const newClass = {
          id: "cls-" + Date.now(),
          name: nameInput.value.trim(),
          subject: subjectInput ? subjectInput.value.trim() : "General Studies",
          room: roomInput ? roomInput.value.trim() : "Room TBA",
          color: colorInput ? colorInput.value : "#14B8A6"
        };

        const classes = getClasses();
        classes.push(newClass);
        saveClasses(classes);

        addClassForm.reset();
        const modal = document.getElementById('addClassModal');
        if (modal) modal.classList.remove('active');

        syncAllClassDropdowns();
        renderClassesManager();
        showToast(`Class "${newClass.name}" created and synced across the planner!`, 'success');
      });
    }

    // Sidebar Accordion Click Toggles (Strict Accordion: Ek waqt mein ek hi category open rahegi)
    document.querySelectorAll('.nav-group-header').forEach(header => {
      header.addEventListener('click', function (e) {
        e.preventDefault();
        const group = this.closest('.nav-group');
        if (!group) return;

        const isAlreadyOpen = group.classList.contains('open');

        // Close all categories first
        document.querySelectorAll('.nav-group').forEach(g => g.classList.remove('open'));

        // Toggle: Agar pehle se open nahi tha, toh open karein
        if (!isAlreadyOpen) {
          group.classList.add('open');
          const page = this.getAttribute('data-page');
          if (page) {
            window.location.hash = '#' + page;
          }
        }
      });
    });

    // Dashboard click closes accordions
    const dashboardLink = document.querySelector('a[href="#dashboard"]');
    if (dashboardLink) {
      dashboardLink.addEventListener('click', function () {
        document.querySelectorAll('.nav-group').forEach(g => g.classList.remove('open'));
        document.querySelectorAll('.nav-sub-item').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => item.classList.remove('active'));
        this.classList.add('active');
      });
    }

    // Sub-Items Click Handler (Highlight active sub-module and switch workspace)
    document.querySelectorAll('.nav-sub-item').forEach(subItem => {
      subItem.addEventListener('click', function (e) {
        // Highlight active sub-item
        document.querySelectorAll('.nav-sub-item').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => item.classList.remove('active'));
        this.classList.add('active');

        // Highlight parent group header
        const parentHeader = this.closest('.nav-group')?.querySelector('.nav-group-header');
        if (parentHeader) parentHeader.classList.add('active');

        const targetTab = this.getAttribute('data-target-tab');
        const targetSchoolTab = this.getAttribute('data-target-school-tab');
        const targetPlanTab = this.getAttribute('data-target-plan-tab');
        const targetAssessTab = this.getAttribute('data-target-assess-tab');
        const targetAttTab = this.getAttribute('data-target-att-tab');
        const targetCommTab = this.getAttribute('data-target-comm-tab');
        const targetToolsTab = this.getAttribute('data-target-tools-tab');
        const targetResTab = this.getAttribute('data-target-res-tab');
        const targetProTab = this.getAttribute('data-target-pro-tab');
        const targetSetTab = this.getAttribute('data-target-set-tab');
        const targetBackupTab = this.getAttribute('data-target-backup-tab');
        const targetBackupItem = this.getAttribute('data-backup-item');
        const targetHelpTab = this.getAttribute('data-target-help-tab');
        const targetHelpItem = this.getAttribute('data-help-item');
        const hideExtraSystemViews = () => {
          ['resourcesAdminView','professionalWellbeingView','settingsView','backupRestoreView','helpSupportView'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = 'none';
          });
        };
        if (targetTab) {
          hideExtraSystemViews();
          window.location.hash = '#classes-students';
          const schoolView = document.getElementById('schoolSetupView');
          const classesView = document.getElementById('classesStudentsView');
          const planView = document.getElementById('planningView');
          const assessView = document.getElementById('assessmentGradingView');
          const attView = document.getElementById('attendanceBehaviorView');
          const commView = document.getElementById('communicationView');
          const toolsView = document.getElementById('classroomToolsView');
          const dashboardView = document.getElementById('dashboardView');
          const placeholderPage = document.getElementById('placeholderPage');
          if (classesView) classesView.style.display = 'block';
          if (schoolView) schoolView.style.display = 'none';
          if (planView) planView.style.display = 'none';
          if (assessView) assessView.style.display = 'none';
          if (attView) attView.style.display = 'none';
          if (commView) commView.style.display = 'none';
          if (toolsView) toolsView.style.display = 'none';
          if (dashboardView) dashboardView.style.display = 'none';
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          switchWorkspaceTab(targetTab);
        } else if (targetSchoolTab) {
          hideExtraSystemViews();
          window.location.hash = '#school-setup';
          const schoolView = document.getElementById('schoolSetupView');
          const classesView = document.getElementById('classesStudentsView');
          const planView = document.getElementById('planningView');
          const assessView = document.getElementById('assessmentGradingView');
          const attView = document.getElementById('attendanceBehaviorView');
          const commView = document.getElementById('communicationView');
          const toolsView = document.getElementById('classroomToolsView');
          const dashboardView = document.getElementById('dashboardView');
          const placeholderPage = document.getElementById('placeholderPage');
          if (schoolView) schoolView.style.display = 'block';
          if (classesView) classesView.style.display = 'none';
          if (planView) planView.style.display = 'none';
          if (assessView) assessView.style.display = 'none';
          if (attView) attView.style.display = 'none';
          if (commView) commView.style.display = 'none';
          if (toolsView) toolsView.style.display = 'none';
          if (dashboardView) dashboardView.style.display = 'none';
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchSchoolTab) {
            window.switchSchoolTab(targetSchoolTab);
          }
        } else if (targetPlanTab) {
          hideExtraSystemViews();
          window.location.hash = '#planning';
          const schoolView = document.getElementById('schoolSetupView');
          const classesView = document.getElementById('classesStudentsView');
          const planView = document.getElementById('planningView');
          const assessView = document.getElementById('assessmentGradingView');
          const attView = document.getElementById('attendanceBehaviorView');
          const commView = document.getElementById('communicationView');
          const toolsView = document.getElementById('classroomToolsView');
          const dashboardView = document.getElementById('dashboardView');
          const placeholderPage = document.getElementById('placeholderPage');
          if (planView) planView.style.display = 'block';
          if (classesView) classesView.style.display = 'none';
          if (schoolView) schoolView.style.display = 'none';
          if (assessView) assessView.style.display = 'none';
          if (attView) attView.style.display = 'none';
          if (commView) commView.style.display = 'none';
          if (toolsView) toolsView.style.display = 'none';
          if (dashboardView) dashboardView.style.display = 'none';
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchPlanningTab) {
            window.switchPlanningTab(targetPlanTab);
          }
        } else if (targetAssessTab) {
          hideExtraSystemViews();
          window.location.hash = '#assessment-grading';
          const schoolView = document.getElementById('schoolSetupView');
          const classesView = document.getElementById('classesStudentsView');
          const planView = document.getElementById('planningView');
          const assessView = document.getElementById('assessmentGradingView');
          const attView = document.getElementById('attendanceBehaviorView');
          const commView = document.getElementById('communicationView');
          const toolsView = document.getElementById('classroomToolsView');
          const dashboardView = document.getElementById('dashboardView');
          const placeholderPage = document.getElementById('placeholderPage');
          if (assessView) assessView.style.display = 'block';
          if (planView) planView.style.display = 'none';
          if (classesView) classesView.style.display = 'none';
          if (schoolView) schoolView.style.display = 'none';
          if (attView) attView.style.display = 'none';
          if (commView) commView.style.display = 'none';
          if (toolsView) toolsView.style.display = 'none';
          if (dashboardView) dashboardView.style.display = 'none';
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchAssessTab) {
            window.switchAssessTab(targetAssessTab);
          }
        } else if (targetAttTab) {
          hideExtraSystemViews();
          window.location.hash = '#attendance-behavior';
          const schoolView = document.getElementById('schoolSetupView');
          const classesView = document.getElementById('classesStudentsView');
          const planView = document.getElementById('planningView');
          const assessView = document.getElementById('assessmentGradingView');
          const attView = document.getElementById('attendanceBehaviorView');
          const commView = document.getElementById('communicationView');
          const toolsView = document.getElementById('classroomToolsView');
          const dashboardView = document.getElementById('dashboardView');
          const placeholderPage = document.getElementById('placeholderPage');
          if (attView) attView.style.display = 'block';
          if (assessView) assessView.style.display = 'none';
          if (planView) planView.style.display = 'none';
          if (classesView) classesView.style.display = 'none';
          if (schoolView) schoolView.style.display = 'none';
          if (commView) commView.style.display = 'none';
          if (toolsView) toolsView.style.display = 'none';
          if (dashboardView) dashboardView.style.display = 'none';
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchAttTab) {
            window.switchAttTab(targetAttTab);
          }
        } else if (targetCommTab) {
          hideExtraSystemViews();
          window.location.hash = '#communication';
          const schoolView = document.getElementById('schoolSetupView');
          const classesView = document.getElementById('classesStudentsView');
          const planView = document.getElementById('planningView');
          const assessView = document.getElementById('assessmentGradingView');
          const attView = document.getElementById('attendanceBehaviorView');
          const commView = document.getElementById('communicationView');
          const toolsView = document.getElementById('classroomToolsView');
          const dashboardView = document.getElementById('dashboardView');
          const placeholderPage = document.getElementById('placeholderPage');
          if (commView) commView.style.display = 'block';
          if (attView) attView.style.display = 'none';
          if (assessView) assessView.style.display = 'none';
          if (planView) planView.style.display = 'none';
          if (classesView) classesView.style.display = 'none';
          if (schoolView) schoolView.style.display = 'none';
          if (toolsView) toolsView.style.display = 'none';
          if (dashboardView) dashboardView.style.display = 'none';
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchCommTab) {
            window.switchCommTab(targetCommTab);
          }
        } else if (targetToolsTab) {
          hideExtraSystemViews();
          window.location.hash = '#classroom-tools';
          const schoolView = document.getElementById('schoolSetupView');
          const classesView = document.getElementById('classesStudentsView');
          const planView = document.getElementById('planningView');
          const assessView = document.getElementById('assessmentGradingView');
          const attView = document.getElementById('attendanceBehaviorView');
          const commView = document.getElementById('communicationView');
          const toolsView = document.getElementById('classroomToolsView');
          const dashboardView = document.getElementById('dashboardView');
          const placeholderPage = document.getElementById('placeholderPage');
          if (toolsView) toolsView.style.display = 'block';
          if (commView) commView.style.display = 'none';
          if (attView) attView.style.display = 'none';
          if (assessView) assessView.style.display = 'none';
          if (planView) planView.style.display = 'none';
          if (classesView) classesView.style.display = 'none';
          if (schoolView) schoolView.style.display = 'none';
          if (dashboardView) dashboardView.style.display = 'none';
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchToolsTab) {
            window.switchToolsTab(targetToolsTab);
          }
        } else if (targetResTab) {
          window.location.hash = '#resources-admin';
          const allViews = ['schoolSetupView','classesStudentsView','planningView','assessmentGradingView','attendanceBehaviorView','communicationView','classroomToolsView','dashboardView','professionalWellbeingView','settingsView','backupRestoreView','helpSupportView'];
          allViews.forEach(v => { const el = document.getElementById(v); if (el) el.style.display = 'none'; });
          const resView = document.getElementById('resourcesAdminView');
          if (resView) resView.style.display = 'block';
          const placeholderPage = document.getElementById('placeholderPage');
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchResTab) window.switchResTab(targetResTab);
        } else if (targetProTab) {
          window.location.hash = '#professional-wellbeing';
          const allViews = ['schoolSetupView','classesStudentsView','planningView','assessmentGradingView','attendanceBehaviorView','communicationView','classroomToolsView','dashboardView','resourcesAdminView','settingsView','backupRestoreView','helpSupportView'];
          allViews.forEach(v => { const el = document.getElementById(v); if (el) el.style.display = 'none'; });
          const proView = document.getElementById('professionalWellbeingView');
          if (proView) proView.style.display = 'block';
          const placeholderPage = document.getElementById('placeholderPage');
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchProTab) window.switchProTab(targetProTab);
        } else if (targetSetTab) {
          window.location.hash = '#settings';
          const allViews = ['schoolSetupView','classesStudentsView','planningView','assessmentGradingView','attendanceBehaviorView','communicationView','classroomToolsView','dashboardView','resourcesAdminView','professionalWellbeingView','backupRestoreView','helpSupportView'];
          allViews.forEach(v => { const el = document.getElementById(v); if (el) el.style.display = 'none'; });
          const setView = document.getElementById('settingsView');
          if (setView) setView.style.display = 'block';
          const placeholderPage = document.getElementById('placeholderPage');
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchSetTab) window.switchSetTab(targetSetTab);
        } else if (targetBackupTab) {
          e.preventDefault();
          window.location.hash = '#backup-restore';
          const allViews = ['schoolSetupView','classesStudentsView','planningView','assessmentGradingView','attendanceBehaviorView','communicationView','classroomToolsView','dashboardView','resourcesAdminView','professionalWellbeingView','settingsView','helpSupportView'];
          allViews.forEach(v => { const el = document.getElementById(v); if (el) el.style.display = 'none'; });
          const bkView = document.getElementById('backupRestoreView');
          if (bkView) bkView.style.display = 'block';
          const placeholderPage = document.getElementById('placeholderPage');
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchBackupTab) window.switchBackupTab(targetBackupTab, targetBackupItem);
        } else if (targetHelpTab) {
          e.preventDefault();
          window.location.hash = '#help-support';
          const allViews = ['schoolSetupView','classesStudentsView','planningView','assessmentGradingView','attendanceBehaviorView','communicationView','classroomToolsView','dashboardView','resourcesAdminView','professionalWellbeingView','settingsView','backupRestoreView'];
          allViews.forEach(v => { const el = document.getElementById(v); if (el) el.style.display = 'none'; });
          const hlpView = document.getElementById('helpSupportView');
          if (hlpView) hlpView.style.display = 'block';
          const placeholderPage = document.getElementById('placeholderPage');
          if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');
          if (window.switchHelpTab) window.switchHelpTab(targetHelpTab, targetHelpItem);
        } else {
          // Dynamic title update for non-classes workspaces
          const title = this.querySelector('span:last-child') ? this.querySelector('span:last-child').textContent.trim() : this.textContent.trim();
          const placeholderTitle = document.getElementById('placeholderTitle');
          const placeholderDesc = document.getElementById('placeholderDesc');
          if (placeholderTitle) placeholderTitle.textContent = title;
          if (placeholderDesc) placeholderDesc.textContent = `The ${title} module workspace is configured and ready for your classroom workflow.`;
        }
      });
    });

    // Workspace Sub-Tabs Bar
    document.querySelectorAll('#classesSubTabsBar .ws-tab').forEach(btn => {
      btn.addEventListener('click', function () {
        const tabId = this.getAttribute('data-tab');
        switchWorkspaceTab(tabId);
      });
    });

    // Seating Chart Controls (Module 21)
    const seatingSelect = document.getElementById('seatingClassSelect');
    if (seatingSelect) {
      seatingSelect.addEventListener('change', function () {
        currentSeatingClass = this.value;
        renderSeatingChart();
      });
    }

    const seatingCapSel = document.getElementById('seatingCapacitySelect');
    if (seatingCapSel) {
      seatingCapSel.addEventListener('change', function () {
        localStorage.setItem(SEATING_CAPACITY_KEY, this.value);
        renderSeatingChart();
        showToast(`Room layout set to ${this.value} desks!`, 'info');
      });
    }

    const btnOpenAddSeating = document.getElementById('btnOpenAddStudentFromSeating');
    if (btnOpenAddSeating) {
      btnOpenAddSeating.addEventListener('click', () => {
        openAddStudentForClass(currentSeatingClass);
      });
    }

    const btnShuffle = document.getElementById('btnShuffleSeats');
    if (btnShuffle) {
      btnShuffle.addEventListener('click', () => renderSeatingChart(true));
    }

    const btnSaveSeating = document.getElementById('btnSaveSeating');
    if (btnSaveSeating) {
      btnSaveSeating.addEventListener('click', () => {
        const map = getSavedSeatingMap();
        map[currentSeatingClass] = (seatingLayoutCache[currentSeatingClass] || []).map(s => s ? s.id : null);
        saveSeatingMap(map);
        showToast(`Seating layout saved for ${currentSeatingClass}!`, 'success');
      });
    }

    const btnPrintSeating = document.getElementById('btnPrintSeating');
    if (btnPrintSeating) {
      btnPrintSeating.addEventListener('click', () => {
        window.print();
      });
    }

    // Groups & Teams Controls (Module 20)
    const btnOpenAddTeams = document.getElementById('btnOpenAddStudentFromTeams');
    if (btnOpenAddTeams) {
      btnOpenAddTeams.addEventListener('click', () => {
        const classSel = document.getElementById('groupsClassSelect');
        openAddStudentForClass(classSel ? classSel.value : currentSeatingClass);
      });
    }

    const btnGenTeams = document.getElementById('btnGenerateTeams');
    if (btnGenTeams) {
      btnGenTeams.addEventListener('click', () => {
        renderGroupsAndTeams();
        showToast('Randomized student teams generated!', 'success');
      });
    }

    const groupsClassSel = document.getElementById('groupsClassSelect');
    if (groupsClassSel) {
      groupsClassSel.addEventListener('change', renderGroupsAndTeams);
    }

    const groupSizeSel = document.getElementById('groupSizeSelect');
    if (groupSizeSel) {
      groupSizeSel.addEventListener('change', renderGroupsAndTeams);
    }

    // Search input
    const searchInput = document.getElementById('studentSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        currentSearchQuery = e.target.value;
        currentPage = 1;
        renderTable();
      });
    }

    // Class Select Dropdown
    const classSelect = document.getElementById('filterClassSelect');
    if (classSelect) {
      classSelect.addEventListener('change', function (e) {
        currentClassFilter = e.target.value;
        currentPage = 1;
        // Also sync pill cards
        document.querySelectorAll('#classFilterPills .class-pill-card').forEach(pill => {
          if (pill.getAttribute('data-class') === currentClassFilter) pill.classList.add('active');
          else pill.classList.remove('active');
        });
        renderTable();
      });
    }

    // Status Select Dropdown
    const statusSelect = document.getElementById('filterStatusSelect');
    if (statusSelect) {
      statusSelect.addEventListener('change', function (e) {
        currentStatusFilter = e.target.value;
        currentPage = 1;
        renderTable();
      });
    }

    // Class Filter Pills
    document.querySelectorAll('#classFilterPills .class-pill-card').forEach(pill => {
      pill.addEventListener('click', function () {
        document.querySelectorAll('#classFilterPills .class-pill-card').forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        currentClassFilter = this.getAttribute('data-class');
        if (classSelect) classSelect.value = currentClassFilter;
        currentPage = 1;
        renderTable();
      });
    });

    // Pagination
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
          currentPage--;
          renderTable();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentPage++;
        renderTable();
      });
    }

    // Export CSV Button
    const exportBtn = document.getElementById('btnExportStudents');
    if (exportBtn) {
      exportBtn.addEventListener('click', exportCSV);
    }

    // Add Student Button inside page header
    const addStudentBtn = document.getElementById('btnOpenAddStudentFromPage');
    if (addStudentBtn) {
      addStudentBtn.addEventListener('click', () => {
        const modal = document.getElementById('addStudentModal');
        if (modal) modal.classList.add('active');
      });
    }

    // Select All Checkbox
    const selectAllCb = document.getElementById('selectAllStudents');
    if (selectAllCb) {
      selectAllCb.addEventListener('change', function () {
        const cbs = document.querySelectorAll('.student-select-cb');
        cbs.forEach(cb => cb.checked = selectAllCb.checked);
      });
    }

    // Hook into existing Add Student form
    const addStudentForm = document.getElementById('addStudentForm');
    if (addStudentForm) {
      addStudentForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const nameInput = document.getElementById('studentName');
        const classGradeInput = document.getElementById('studentClassGrade');
        const sectionInput = document.getElementById('studentSection');
        const rollInput = document.getElementById('studentRoll');
        const idInput = document.getElementById('studentId');
        const enrolledDateInput = document.getElementById('studentEnrolledDate');

        if (!nameInput || !nameInput.value.trim()) return;

        const students = getStudents();
        const name = nameInput.value.trim();
        const classGrade = (classGradeInput ? classGradeInput.value.trim() : '');
        const section = (sectionInput ? sectionInput.value.trim() : '');
        const fullClassName = (classGrade && section) ? `${classGrade} – ${section}` : (classGrade || section || 'General');

        // Automatically add class to central classes list if new!
        const existingClasses = getClasses();
        if (fullClassName && !existingClasses.some(c => c.name.toLowerCase() === fullClassName.toLowerCase())) {
          existingClasses.push({
            id: "cls-" + Date.now(),
            name: fullClassName,
            subject: "Homeroom / General",
            room: "Room " + (100 + existingClasses.length + 1),
            color: "#14B8A6"
          });
          saveClasses(existingClasses);
        }

        const rollVal = rollInput && rollInput.value.trim() ? rollInput.value.trim() : (students.length + 1).toString().padStart(2, '0');
        const idVal = idInput && idInput.value.trim() ? idInput.value.trim() : `STU-2025-${(students.length + 1).toString().padStart(3, '0')}`;
        const enrolledVal = enrolledDateInput && enrolledDateInput.value ? enrolledDateInput.value : new Date().toISOString().split('T')[0];

        const newStudent = {
          id: "stu-" + Date.now(),
          rollNo: idVal,
          rollNumberOnly: rollVal,
          name: name,
          class: fullClassName,
          gender: "Student",
          attendance: 100,
          grade: "A (95%)",
          status: "Active",
          parent: "Guardian",
          phone: "(555) 000-0000",
          enrolledDate: enrolledVal
        };

        students.unshift(newStudent);
        saveStudents(students);

        // Reset and close modal
        addStudentForm.reset();
        const modal = document.getElementById('addStudentModal');
        if (modal) modal.classList.remove('active');

        // Update UI
        syncAllClassDropdowns();
        renderClassesManager();
        updatePillCounts();
        renderTable();
        renderSeatingChart();
        renderGroupsAndTeams();
        showToast(`${newStudent.name} added to ${fullClassName} successfully!`, 'success');
      });
    }

    // Auto-generate ID button listener
    const btnAutoId = document.getElementById('btnAutoGenerateId');
    if (btnAutoId) {
      btnAutoId.addEventListener('click', function () {
        const students = getStudents();
        const nextNum = (students.length + 1).toString().padStart(3, '0');
        const idInput = document.getElementById('studentId');
        if (idInput) {
          idInput.value = `STU-2025-${nextNum}`;
          idInput.focus();
        }
      });
    }

    // Auto set enrollment date on open
    const enrolledDateInput = document.getElementById('studentEnrolledDate');
    if (enrolledDateInput && !enrolledDateInput.value) {
      enrolledDateInput.value = new Date().toISOString().split('T')[0];
    }

    // Support Plan Form (IEP / ELL)
    const addPlanForm = document.getElementById('addSupportPlanForm');
    if (addPlanForm) {
      addPlanForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const editId = document.getElementById('supportPlanEditId').value;
        const name = document.getElementById('planStudentName').value.trim();
        const className = document.getElementById('planClass').value.trim();
        const type = document.getElementById('planCategory').value;
        const goal = document.getElementById('planTargetGoal').value.trim();
        const progress = Math.min(100, Math.max(0, parseInt(document.getElementById('planProgress').value, 10) || 0));
        const reviewDateRaw = document.getElementById('planReviewDate').value;

        let reviewDate = reviewDateRaw;
        if (reviewDateRaw) {
          const d = new Date(reviewDateRaw + 'T00:00:00');
          if (!isNaN(d.getTime())) {
            reviewDate = d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
          }
        }

        const accs = [];
        document.querySelectorAll('#addSupportPlanModal .plan-acc-check:checked').forEach(cb => {
          accs.push(cb.value);
        });

        const customAcc = document.getElementById('planCustomAcc').value.trim();
        if (customAcc) {
          customAcc.split(',').map(s => s.trim()).filter(Boolean).forEach(a => {
            if (!accs.includes(a)) accs.push(a);
          });
        }

        let typeLabel = "Individual Support Plan";
        let typeBadge = "badge-teal";
        if (type === 'IEP') { typeLabel = "IEP - Accommodated"; typeBadge = "badge-purple"; }
        else if (type === 'Academic') { typeLabel = "Academic Growth"; typeBadge = "badge-teal"; }
        else if (type === 'ELL') { typeLabel = "ELL / ESL Support"; typeBadge = "badge-golden"; }
        else if (type === 'Behavior') { typeLabel = "Behavior Contract"; typeBadge = "badge-warning"; }
        else if (type === 'Health') { typeLabel = "Health & Academic IEP"; typeBadge = "badge-purple"; }

        const matchedStudent = getStudents().find(s => s.name.toLowerCase() === name.toLowerCase());
        const rollNo = matchedStudent ? matchedStudent.rollNo : `STU-2025-${Math.floor(100 + Math.random() * 900)}`;
        const avatar = name.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase() || 'ST';

        let goals = getGoals();
        if (editId) {
          const idx = goals.findIndex(g => g.id === editId);
          if (idx !== -1) {
            goals[idx] = {
              ...goals[idx],
              name,
              avatar,
              class: className,
              type,
              typeLabel,
              typeBadge,
              goal,
              progress,
              accommodations: accs,
              reviewDate
            };
            showToast(`Support plan for ${name} updated successfully!`, 'success');
          }
        } else {
          goals.unshift({
            id: "goal-" + Date.now(),
            name,
            avatar,
            rollNo,
            class: className,
            type,
            typeLabel,
            typeBadge,
            goal,
            progress,
            accommodations: accs,
            reviewDate,
            counselor: "Homeroom Teacher"
          });
          showToast(`New support plan created for ${name}!`, 'success');
        }

        saveGoals(goals);
        addPlanForm.reset();
        document.getElementById('addSupportPlanModal')?.classList.remove('active');
        renderGoalsAndSupport();
      });
    }

    const planProgInp = document.getElementById('planProgress');
    const planProgBar = document.getElementById('planProgressBar');
    if (planProgInp && planProgBar) {
      planProgInp.addEventListener('input', function () {
        const val = Math.min(100, Math.max(0, parseInt(this.value, 10) || 0));
        planProgBar.style.width = val + '%';
      });
    }

    const planNameInp = document.getElementById('planStudentName');
    if (planNameInp) {
      planNameInp.addEventListener('change', function () {
        const val = this.value.trim().toLowerCase();
        const match = getStudents().find(s => s.name.toLowerCase() === val);
        if (match) {
          const classInp = document.getElementById('planClass');
          if (classInp && !classInp.value) classInp.value = match.class;
        }
      });
    }

    // Add Milestone Form
    const addMilestoneForm = document.getElementById('addMilestoneForm');
    if (addMilestoneForm) {
      addMilestoneForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const studentName = document.getElementById('milestoneStudent').value.trim();
        const dateRaw = document.getElementById('milestoneDate').value;
        const category = document.getElementById('milestoneCategory').value;
        const title = document.getElementById('milestoneTitle').value.trim();
        const desc = document.getElementById('milestoneDesc').value.trim();

        let dateStr = dateRaw;
        if (dateRaw) {
          const d = new Date(dateRaw + 'T00:00:00');
          if (!isNaN(d.getTime())) {
            dateStr = d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
          }
        }

        let icon = "fa-trophy";
        let color = "#F59E0B";
        let badge = category;

        if (category === 'Academic') { icon = "fa-star"; color = "#8B5CF6"; }
        else if (category === 'STEM') { icon = "fa-trophy"; color = "#F59E0B"; }
        else if (category === 'Leadership') { icon = "fa-award"; color = "#3B82F6"; }
        else if (category === 'Arts') { icon = "fa-palette"; color = "#EC4899"; }
        else if (category === 'Sports') { icon = "fa-medal"; color = "#10B981"; }
        else if (category === 'Milestone') { icon = "fa-circle-check"; color = "#14B8A6"; }

        const newMilestone = {
          id: "m-" + Date.now(),
          date: dateStr,
          title,
          desc,
          badge,
          icon,
          color
        };

        const list = getStudentMilestones(studentName);
        list.unshift(newMilestone);
        saveStudentMilestones(studentName, list);

        addMilestoneForm.reset();
        document.getElementById('addMilestoneModal')?.classList.remove('active');
        renderPortfolio();
        showToast(`Milestone "${title}" logged for ${studentName}!`, 'success');
      });
    }

    // Artifact Drag & Drop Zone and File Picker
    const dropZone = document.getElementById('artifactDropZone');
    const fileInput = document.getElementById('artifactFileInput');

    if (dropZone && fileInput) {
      dropZone.addEventListener('click', () => {
        fileInput.click();
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
          handleArtifactFileSelect(e.target.files[0]);
        }
      });

      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--color-teal-dark, #0d7a66)';
        dropZone.style.background = 'rgba(30,150,130,0.1)';
      });

      dropZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--color-teal)';
        dropZone.style.background = 'rgba(30,150,130,0.03)';
      });

      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--color-teal)';
        dropZone.style.background = 'rgba(30,150,130,0.03)';
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          fileInput.files = e.dataTransfer.files;
          handleArtifactFileSelect(e.dataTransfer.files[0]);
        }
      });
    }

    // Clear Selected File Button
    const btnClearFile = document.getElementById('btnClearSelectedArtifactFile');
    if (btnClearFile) {
      btnClearFile.addEventListener('click', (e) => {
        e.stopPropagation();
        const fileInput = document.getElementById('artifactFileInput');
        if (fileInput) fileInput.value = '';
        const calcSize = document.getElementById('artifactCalculatedSize');
        if (calcSize) calcSize.value = '';
        const prev = document.getElementById('artifactFilePreviewData');
        if (prev) prev.value = '';
        const fName = document.getElementById('artifactFileName');
        if (fName) fName.value = '';
        const fMime = document.getElementById('artifactFileMime');
        if (fMime) fMime.value = '';
        const fileInfo = document.getElementById('artifactFileSelectedInfo');
        if (fileInfo) fileInfo.style.display = 'none';
      });
    }

    // Download button in viewer modal
    const btnDownloadArtifact = document.getElementById('btnDownloadCurrentArtifact');
    if (btnDownloadArtifact) {
      btnDownloadArtifact.addEventListener('click', () => {
        downloadActiveArtifact();
      });
    }

    // Add Artifact Form
    const addArtifactForm = document.getElementById('addArtifactForm');
    if (addArtifactForm) {
      addArtifactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const studentName = document.getElementById('artifactStudent').value.trim();
        const title = document.getElementById('artifactTitle').value.trim();
        if (!title) {
          showToast("Please enter an artifact title or select a file.", "warning");
          return;
        }

        const type = document.getElementById('artifactType').value;
        const grade = document.getElementById('artifactGrade').value.trim() || 'Grade: A+';
        const notes = document.getElementById('artifactNotes')?.value.trim() || '';
        const size = document.getElementById('artifactCalculatedSize')?.value.trim() || '1.8 MB';
        const fileData = document.getElementById('artifactFilePreviewData')?.value || '';
        const fileName = document.getElementById('artifactFileName')?.value || '';
        const fileMime = document.getElementById('artifactFileMime')?.value || '';

        let icon = "fa-file-pdf";
        let color = "#EF4444";

        if (type.includes('Word')) { icon = "fa-file-word"; color = "#3B82F6"; }
        else if (type.includes('Slide')) { icon = "fa-file-powerpoint"; color = "#F59E0B"; }
        else if (type.includes('Image')) { icon = "fa-file-image"; color = "#14B8A6"; }
        else if (type.includes('Video') || type.includes('Audio')) { icon = "fa-file-video"; color = "#8B5CF6"; }

        const newArtifact = {
          id: "art-" + Date.now(),
          title,
          type,
          size,
          grade,
          icon,
          color,
          notes,
          fileData,
          fileName,
          fileMime,
          uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
        };

        const list = getStudentArtifacts(studentName);
        list.unshift(newArtifact);
        saveStudentArtifacts(studentName, list);

        addArtifactForm.reset();
        document.getElementById('addArtifactModal')?.classList.remove('active');
        renderPortfolio();
        showToast(`Work sample "${title}" (${size}) added to portfolio!`, 'success');
      });
    }

    // Medical Alerts Triggers
    const btnOpenAddMed = document.getElementById('btnOpenAddMedicalAlertModal');
    if (btnOpenAddMed) {
      btnOpenAddMed.addEventListener('click', () => {
        openAddMedicalAlertModal();
      });
    }

    const medStudentSelect = document.getElementById('medAlertStudentSelect');
    if (medStudentSelect) {
      medStudentSelect.addEventListener('change', () => {
        const studentName = medStudentSelect.value;
        const students = getStudents();
        const found = students.find(s => s.name === studentName);
        const classInput = document.getElementById('medAlertClass');
        if (classInput) classInput.value = found ? found.class : 'Enrolled Class';
        const contactNameInput = document.getElementById('medAlertContactName');
        if (contactNameInput && found && found.parent) {
          contactNameInput.value = `${found.parent} (Parent)`;
        }
        const contactPhoneInput = document.getElementById('medAlertContactPhone');
        if (contactPhoneInput && found && found.phone) {
          contactPhoneInput.value = found.phone;
        }
      });
    }

    const addMedicalAlertForm = document.getElementById('addMedicalAlertForm');
    if (addMedicalAlertForm) {
      addMedicalAlertForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const studentSelect = document.getElementById('medAlertStudentSelect');
        const studentName = studentSelect ? studentSelect.value : '';
        const className = document.getElementById('medAlertClass')?.value || 'Enrolled Class';
        const condition = document.getElementById('medAlertCondition')?.value.trim() || '';
        const severity = document.getElementById('medAlertSeverity')?.value || 'Urgent';
        const protocol = document.getElementById('medAlertProtocol')?.value.trim() || '';
        const contactName = document.getElementById('medAlertContactName')?.value.trim() || '';
        const contactPhone = document.getElementById('medAlertContactPhone')?.value.trim() || '';

        const students = getStudents();
        const found = students.find(s => s.name === studentName);
        const rollNo = found ? found.rollNo : 'STU-2025-' + Math.floor(100 + Math.random() * 900);

        let icon = "fa-notes-medical";
        const cLower = condition.toLowerCase();
        if (cLower.includes('allergy') || cLower.includes('peanut')) icon = "fa-skull-crossbones";
        else if (cLower.includes('asthma') || cLower.includes('breath')) icon = "fa-lungs";
        else if (cLower.includes('diabetes') || cLower.includes('glucose') || cLower.includes('blood')) icon = "fa-heart-pulse";
        else if (cLower.includes('celiac') || cLower.includes('gluten')) icon = "fa-wheat-awn";
        else if (cLower.includes('visual') || cLower.includes('eye')) icon = "fa-eye";
        else if (cLower.includes('skin') || cLower.includes('eczema')) icon = "fa-hand-dots";
        else if (cLower.includes('ear') || cLower.includes('hearing')) icon = "fa-ear-deaf";
        else if (cLower.includes('seizure') || cLower.includes('epilepsy')) icon = "fa-brain";

        const newAlert = {
          id: "med-" + Date.now(),
          studentName,
          rollNo,
          className,
          condition,
          severity,
          icon,
          protocol,
          contactName,
          contactPhone,
          dateAdded: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
        };

        const list = getMedicalAlerts();
        list.unshift(newAlert);
        saveMedicalAlerts(list);

        addMedicalAlertForm.reset();
        document.getElementById('addMedicalAlertModal')?.classList.remove('active');
        renderMedicalAlerts();
        showToast(`Medical alert recorded for ${studentName}!`, 'success');
      });
    }
  }

  // Expose global methods
  window.switchWorkspaceTab = switchWorkspaceTab;
  window.viewStudentModal = viewStudentModal;
  window.renderGoalsAndSupport = renderGoalsAndSupport;
  window.renderPortfolio = renderPortfolio;
  window.renderMedicalAlerts = renderMedicalAlerts;
  window.openAddMedicalAlertModal = openAddMedicalAlertModal;
  window.openViewArtifactModal = openViewArtifactModal;
  window.downloadActiveArtifact = downloadActiveArtifact;
  window.handleArtifactFileSelect = handleArtifactFileSelect;
  window.initImportExport = initImportExport;

  // Load once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* === FILE: school-setup.js === */
/**
 * EditNook Teacher OS - School Setup & Schedule Module
 * Handles Setup Wizard, Academic Terms, Bell Schedules, Grading Scales, Holidays, Week A/B, and Exceptions
 */

(function () {
  const PROFILE_KEY = 'editnook_teacher_os_school_profile';
  const TERMS_KEY = 'editnook_teacher_os_terms';
  const BELL_KEY = 'editnook_teacher_os_bell';
  const GRADING_KEY = 'editnook_teacher_os_grading';
  const HOLIDAYS_KEY = 'editnook_teacher_os_holidays';
  const PRESET_KEY = 'editnook_teacher_os_grading_preset';
  const CUTOFF_KEY = 'editnook_teacher_os_passing_cutoff';

  // Default School & Teacher Profile
  const DEFAULT_PROFILE = {
    schoolName: "Oakridge Elementary School",
    teacherName: "Mrs. Sarah Jenkins",
    academicYear: "2025-2026",
    department: "5th Grade & STEM Academy",
    campus: "West Campus - Room 101",
    scheduleMode: "traditional",
    termSystem: "3",
    activeTerm: "Winter Term (Term 2)",
    weeks: 13,
    startTime: "08:00",
    endTime: "14:45",
    periodDuration: 50,
    recessDuration: 20,
    lunchDuration: 50,
    gradingModel: "us_40",
    passingCutoff: "60"
  };

  // Default Academic Terms
  const DEFAULT_TERMS = [
    { id: "term-1", name: "Fall Term (Term 1)", start: "Aug 15, 2025", end: "Nov 20, 2025", weeks: 14, status: "Completed", badgeClass: "badge-success" },
    { id: "term-2", name: "Winter Term (Term 2)", start: "Nov 25, 2025", end: "Feb 28, 2026", weeks: 13, status: "Active Now", badgeClass: "badge-teal" },
    { id: "term-3", name: "Spring Term (Term 3)", start: "Mar 05, 2026", end: "Jun 10, 2026", weeks: 14, status: "Upcoming", badgeClass: "badge-purple" }
  ];

  // Default Bell Schedule
  const DEFAULT_BELL = [
    { id: "p-1", period: "Period 1", time: "08:00 AM - 08:50 AM", duration: "50 mins", subject: "Homeroom & Math", room: "Room 101", isBreak: false },
    { id: "p-2", period: "Period 2", time: "08:55 AM - 09:45 AM", duration: "50 mins", subject: "English Literature", room: "Room 202", isBreak: false },
    { id: "p-3", period: "Period 3", time: "09:50 AM - 10:40 AM", duration: "50 mins", subject: "General Science", room: "Lab 301", isBreak: false },
    { id: "p-b1", period: "Recess", time: "10:40 AM - 11:00 AM", duration: "20 mins", subject: "Morning Break / Snacks", room: "Courtyard", isBreak: true },
    { id: "p-4", period: "Period 4", time: "11:05 AM - 11:55 AM", duration: "50 mins", subject: "History & Civics", room: "Room 104", isBreak: false },
    { id: "p-b2", period: "Lunch", time: "12:00 PM - 12:50 PM", duration: "50 mins", subject: "Lunch Break", room: "Cafeteria", isBreak: true },
    { id: "p-5", period: "Period 5", time: "01:00 PM - 01:50 PM", duration: "50 mins", subject: "Visual Arts / Electives", room: "Art Studio", isBreak: false },
    { id: "p-6", period: "Period 6", time: "01:55 PM - 02:45 PM", duration: "50 mins", subject: "Physical Education", room: "Gymnasium", isBreak: false }
  ];

  // Universal Country-Adaptive Grading Presets
  const COUNTRY_GRADING_PRESETS = {
    us_40: {
      id: "us_40",
      title: "🇺🇸 United States Standard 4.0 GPA Scale",
      country: "United States",
      defaultCutoff: 60,
      bands: [
        { grade: "A+", min: 95, max: 100, gpa: "4.0", desc: "Outstanding Mastery", color: "#16A34A", badgeClass: "badge-success" },
        { grade: "A",  min: 90, max: 94,  gpa: "3.8", desc: "High Achievement", color: "#14B8A6", badgeClass: "badge-teal" },
        { grade: "B+", min: 85, max: 89,  gpa: "3.3", desc: "Commendable", color: "#3B82F6", badgeClass: "badge-teal" },
        { grade: "B",  min: 80, max: 84,  gpa: "3.0", desc: "Proficient", color: "#8B5CF6", badgeClass: "badge-purple" },
        { grade: "C+", min: 75, max: 79,  gpa: "2.5", desc: "Basic Competence", color: "#F59E0B", badgeClass: "badge-golden" },
        { grade: "C",  min: 70, max: 74,  gpa: "2.0", desc: "Developing", color: "#D97706", badgeClass: "badge-warning" },
        { grade: "D",  min: 60, max: 69,  gpa: "1.0", desc: "Passing Minimum", color: "#EA580C", badgeClass: "badge-warning" },
        { grade: "F",  min: 0,  max: 59,  gpa: "0.0", desc: "Needs Support / Fail", color: "#EF4444", badgeClass: "badge-danger" }
      ]
    },
    uk_gcse: {
      id: "uk_gcse",
      title: "🇬🇧 United Kingdom — British Curriculum (GCSE / A*–U)",
      country: "United Kingdom",
      defaultCutoff: 40,
      bands: [
        { grade: "A*", min: 90, max: 100, gpa: "Grade 9 / 8", desc: "Exceptional / Distinction", color: "#16A34A", badgeClass: "badge-success" },
        { grade: "A",  min: 80, max: 89,  gpa: "Grade 7",     desc: "Advanced Performance",   color: "#14B8A6", badgeClass: "badge-teal" },
        { grade: "B",  min: 70, max: 79,  gpa: "Grade 6",     desc: "Strong Pass",            color: "#3B82F6", badgeClass: "badge-teal" },
        { grade: "C",  min: 60, max: 69,  gpa: "Grade 5 / 4", desc: "Standard Pass",          color: "#8B5CF6", badgeClass: "badge-purple" },
        { grade: "D",  min: 50, max: 59,  gpa: "Grade 3",     desc: "Below Average",          color: "#F59E0B", badgeClass: "badge-golden" },
        { grade: "E",  min: 40, max: 49,  gpa: "Grade 2",     desc: "Minimum Passing",        color: "#D97706", badgeClass: "badge-warning" },
        { grade: "U",  min: 0,  max: 39,  gpa: "Ungraded",    desc: "Ungraded / Fail",        color: "#EF4444", badgeClass: "badge-danger" }
      ]
    },
    ca_au: {
      id: "ca_au",
      title: "🇨🇦 🇦🇺 Canada & Australia — Standard 50% Pass Scale",
      country: "Canada / Australia",
      defaultCutoff: 50,
      bands: [
        { grade: "A+", min: 90, max: 100, gpa: "4.0 / High Dist.", desc: "Exemplary",     color: "#16A34A", badgeClass: "badge-success" },
        { grade: "A",  min: 80, max: 89,  gpa: "3.7 / Dist.",      desc: "Excellent",     color: "#14B8A6", badgeClass: "badge-teal" },
        { grade: "B+", min: 75, max: 79,  gpa: "3.3 / Credit",     desc: "Very Good",     color: "#3B82F6", badgeClass: "badge-teal" },
        { grade: "B",  min: 70, max: 74,  gpa: "3.0 / Credit",     desc: "Good",          color: "#8B5CF6", badgeClass: "badge-purple" },
        { grade: "C",  min: 60, max: 69,  gpa: "2.0 / Pass",       desc: "Satisfactory",  color: "#F59E0B", badgeClass: "badge-golden" },
        { grade: "D",  min: 50, max: 59,  gpa: "1.0 / Marginal",   desc: "Marginal Pass", color: "#D97706", badgeClass: "badge-warning" },
        { grade: "F",  min: 0,  max: 49,  gpa: "0.0 / Fail",       desc: "Unsatisfactory",color: "#EF4444", badgeClass: "badge-danger" }
      ]
    },
    sa_cbse: {
      id: "sa_cbse",
      title: "🇵🇰 🇮🇳 South Asia — CBSE / Matric / Board Scale (33% Cut-off)",
      country: "South Asia",
      defaultCutoff: 33,
      bands: [
        { grade: "A-1", min: 80, max: 100, gpa: "10.0 / Outstanding", desc: "Exceptional / 1st Div",   color: "#16A34A", badgeClass: "badge-success" },
        { grade: "A",   min: 70, max: 79,  gpa: "8.5 / Excellent",    desc: "Excellent Mastery",       color: "#14B8A6", badgeClass: "badge-teal" },
        { grade: "B",   min: 60, max: 69,  gpa: "7.0 / Very Good",    desc: "Very Good Performance",    color: "#3B82F6", badgeClass: "badge-teal" },
        { grade: "C",   min: 50, max: 59,  gpa: "6.0 / Good",         desc: "Fair / 2nd Div",          color: "#8B5CF6", badgeClass: "badge-purple" },
        { grade: "D",   min: 40, max: 49,  gpa: "5.0 / Average",      desc: "Pass / 3rd Div",          color: "#F59E0B", badgeClass: "badge-golden" },
        { grade: "E",   min: 33, max: 39,  gpa: "4.0 / Marginal",     desc: "Minimum Passing Cut-off", color: "#D97706", badgeClass: "badge-warning" },
        { grade: "F",   min: 0,  max: 32,  gpa: "0.0 / Fail",         desc: "Needs Remediation",       color: "#EF4444", badgeClass: "badge-danger" }
      ]
    },
    ib_mastery: {
      id: "ib_mastery",
      title: "🌐 International Baccalaureate (IB 1–7 Mastery Framework)",
      country: "International",
      defaultCutoff: 50,
      bands: [
        { grade: "Level 7", min: 88, max: 100, gpa: "IB 7", desc: "Excellent Mastery",            color: "#16A34A", badgeClass: "badge-success" },
        { grade: "Level 6", min: 76, max: 87,  gpa: "IB 6", desc: "Very Good Competence",         color: "#14B8A6", badgeClass: "badge-teal" },
        { grade: "Level 5", min: 64, max: 75,  gpa: "IB 5", desc: "Good Understanding",           color: "#3B82F6", badgeClass: "badge-teal" },
        { grade: "Level 4", min: 50, max: 63,  gpa: "IB 4", desc: "Satisfactory (Official Pass)", color: "#8B5CF6", badgeClass: "badge-purple" },
        { grade: "Level 3", min: 38, max: 49,  gpa: "IB 3", desc: "Mediocre / Incomplete",        color: "#F59E0B", badgeClass: "badge-golden" },
        { grade: "Level 2", min: 24, max: 37,  gpa: "IB 2", desc: "Poor / Significant Support",    color: "#D97706", badgeClass: "badge-warning" },
        { grade: "Level 1", min: 0,  max: 23,  gpa: "IB 1", desc: "Very Poor / No Credit",        color: "#EF4444", badgeClass: "badge-danger" }
      ]
    },
    pure_pct: {
      id: "pure_pct",
      title: "📊 Pure Percentage & Mastery Scale (0–100%)",
      country: "Universal",
      defaultCutoff: 50,
      bands: [
        { grade: "90–100%", min: 90, max: 100, gpa: "High Honors",    desc: "Mastery Level",       color: "#16A34A", badgeClass: "badge-success" },
        { grade: "80–89%",  min: 80, max: 89,  gpa: "Honors",         desc: "Above Average",       color: "#14B8A6", badgeClass: "badge-teal" },
        { grade: "70–79%",  min: 70, max: 79,  gpa: "Proficient",     desc: "Average Level",       color: "#3B82F6", badgeClass: "badge-teal" },
        { grade: "60–69%",  min: 60, max: 69,  gpa: "Competent",      desc: "Passing Level",       color: "#8B5CF6", badgeClass: "badge-purple" },
        { grade: "50–59%",  min: 50, max: 59,  gpa: "Basic",          desc: "Conditional Pass",    color: "#F59E0B", badgeClass: "badge-warning" },
        { grade: "<50%",    min: 0,  max: 49,  gpa: "Unsatisfactory", desc: "Needs Remediation",   color: "#EF4444", badgeClass: "badge-danger" }
      ]
    }
  };

  // Backward-compatible alias
  const DEFAULT_GRADING = COUNTRY_GRADING_PRESETS.us_40.bands;

  // Default Holidays
  const DEFAULT_HOLIDAYS = [
    { id: "h-1", name: "Labor Day", date: "Sep 01, 2025", month: "SEP", day: "01", daysOff: "1 day", type: "Federal Holiday" },
    { id: "h-2", name: "Fall Break / Indigenous Peoples' Day", date: "Oct 13 - Oct 17, 2025", month: "OCT", day: "13", daysOff: "5 days", type: "School Break" },
    { id: "h-3", name: "Thanksgiving Recess", date: "Nov 26 - Nov 28, 2025", month: "NOV", day: "26", daysOff: "3 days", type: "National Holiday" },
    { id: "h-4", name: "Winter Holiday Recess", date: "Dec 22, 2025 - Jan 05, 2026", month: "DEC", day: "22", daysOff: "15 days", type: "Winter Break" },
    { id: "h-5", name: "Martin Luther King Jr. Day", date: "Jan 19, 2026", month: "JAN", day: "19", daysOff: "1 day", type: "Federal Holiday" },
    { id: "h-6", name: "Presidents' Day & Mid-Winter Recess", date: "Feb 16 - Feb 20, 2026", month: "FEB", day: "16", daysOff: "5 days", type: "School Break" },
    { id: "h-7", name: "Spring Recess", date: "Mar 23 - Mar 27, 2026", month: "MAR", day: "23", daysOff: "5 days", type: "School Break" },
    { id: "h-8", name: "Memorial Day", date: "May 25, 2026", month: "MAY", day: "25", daysOff: "1 day", type: "Federal Holiday" }
  ];

  const EXCEPTION_KEY = 'editnook_teacher_os_active_exception';
  const CUSTOM_EXCEPTIONS_KEY = 'editnook_teacher_os_custom_exceptions';
  const SCHEDULE_EXCEPTIONS = [
    { id: "exc-assembly", badge: "Shortened Periods", badgeClass: "badge-warning", accent: "var(--color-golden)", date: "Special Event", title: "Pep Rally & Student Assembly", desc: "Periods 1 to 6 run for 35 minutes each for assemblies and pep rallies.", hours: "08:00 AM - 02:45 PM" },
    { id: "exc-conferences", badge: "Early Dismissal", badgeClass: "badge-teal", accent: "var(--color-teal)", date: "Half-Day", title: "Parent-Teacher Conferences", desc: "Morning instructional block with 12:00 PM dismissal for afternoon conferences.", hours: "08:00 AM - 12:00 PM" },
    { id: "exc-exams", badge: "Block Testing", badgeClass: "badge-purple", accent: "var(--color-purple)", date: "Exam Week", title: "Mid-Term Assessment Blocks", desc: "Two 90-minute testing blocks per day with a 45-minute study interval.", hours: "08:30 AM - 01:30 PM" }
  ];

  function getAllExceptions() {
    const custom = getData(CUSTOM_EXCEPTIONS_KEY, []);
    return [...SCHEDULE_EXCEPTIONS, ...custom];
  }

  function cleanDisplayText(str) {
    return String(str || '').replace(/â€“|â€”|–|—/g, '-').replace(/â€¢/g, '•');
  }

  let currentWizardStep = 1;
  let isWeekBActive = false;

  // Storage getters & setters
  function getData(key, def) {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(def));
      return def;
    }
    try { return JSON.parse(raw); } catch (e) { return def; }
  }

  function saveData(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-circle-info'}"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // Synchronize Hero Profile Banner
  function normalizeYearString(val) {
    return String(val || '2025-2026').replace(/â€“|–|—/g, '-').trim();
  }

  function syncProfileBanner() {
    const profile = getData(PROFILE_KEY, DEFAULT_PROFILE);
    const cleanYear = normalizeYearString(profile.academicYear || DEFAULT_PROFILE.academicYear);
    const cleanCampus = String(profile.campus || DEFAULT_PROFILE.campus).replace(/â€”/g, '-');
    const titleEl = document.querySelector('.school-profile-title');
    if (titleEl) titleEl.textContent = profile.schoolName || DEFAULT_PROFILE.schoolName;

    const metaSpans = document.querySelectorAll('.school-profile-meta span');
    if (metaSpans.length >= 3) {
      metaSpans[0].innerHTML = `<i class="fa-solid fa-user-tie" style="color:var(--color-teal);"></i> Teacher: ${profile.teacherName || 'Mrs. Sarah Jenkins'}`;
      metaSpans[1].innerHTML = `<i class="fa-solid fa-calendar-check" style="color:var(--color-golden);"></i> Academic Year: ${cleanYear}`;
      metaSpans[2].innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--color-green);"></i> Active: ${profile.activeTerm || 'Winter Term (Term 2)'}`;
    }

    // Prepopulate inputs if wizard is present
    const inSchool = document.getElementById('wzSchoolName');
    const inTeacher = document.getElementById('wzTeacherName');
    const inYear = document.getElementById('wzAcademicYear');
    const inDept = document.getElementById('wzDepartment');
    const inCampus = document.getElementById('wzCampus');
    const inActiveTerm = document.getElementById('wzActiveTerm');

    if (inSchool && profile.schoolName) inSchool.value = profile.schoolName;
    if (inTeacher && profile.teacherName) inTeacher.value = profile.teacherName;
    if (inYear) {
      const hasOption = Array.from(inYear.options).some(opt => opt.value === cleanYear);
      if (!hasOption && cleanYear) {
        const opt = document.createElement('option');
        opt.value = cleanYear;
        opt.textContent = cleanYear;
        inYear.appendChild(opt);
      }
      inYear.value = cleanYear || '2025-2026';
    }
    if (inDept && profile.department) inDept.value = profile.department;
    if (inCampus) inCampus.value = cleanCampus;
    if (inActiveTerm && profile.activeTerm) inActiveTerm.value = profile.activeTerm;

    const inGrading = document.getElementById('wzGradingSystem');
    const inCutoff = document.getElementById('wzPassingCutoff');
    const curPresetKey = getActiveGradingPresetKey();
    const curCutoff = getActivePassingCutoff();
    if (inGrading) inGrading.value = curPresetKey;
    if (inCutoff) inCutoff.value = String(curCutoff);
  }

  // Setup Wizard Stepper Logic
  function goToWizardStep(stepNum) {
    if (stepNum < 1) stepNum = 1;
    if (stepNum > 4) stepNum = 4;
    currentWizardStep = stepNum;

    // Update Step Panels
    for (let i = 1; i <= 4; i++) {
      const panel = document.getElementById(`wizardStep${i}`);
      if (panel) {
        if (i === stepNum) {
          panel.style.display = 'block';
          panel.classList.add('active');
        } else {
          panel.style.display = 'none';
          panel.classList.remove('active');
        }
      }
    }

    // Update Stepper Nodes
    document.querySelectorAll('.wizard-step-node').forEach(node => {
      const s = parseInt(node.getAttribute('data-step'), 10);
      node.classList.remove('active', 'completed');
      if (s === stepNum) {
        node.classList.add('active');
      } else if (s < stepNum) {
        node.classList.add('completed');
      }
    });

    // Update Badge
    const badge = document.getElementById('wizardStepBadge');
    if (badge) badge.textContent = `Step ${stepNum} of 4`;

    // Update Buttons
    const btnPrev = document.getElementById('btnWizardPrev');
    const btnNext = document.getElementById('btnWizardNext');
    const btnFinish = document.getElementById('btnWizardFinish');

    if (btnPrev) {
      btnPrev.style.visibility = stepNum === 1 ? 'hidden' : 'visible';
    }

    if (stepNum === 4) {
      if (btnNext) btnNext.style.display = 'none';
      if (btnFinish) btnFinish.style.display = 'inline-flex';
    } else {
      if (btnNext) btnNext.style.display = 'inline-flex';
      if (btnFinish) btnFinish.style.display = 'none';
    }
  }

  function initWizardUI() {
    goToWizardStep(currentWizardStep);
    syncProfileBanner();

    // Mode Choice Cards in Step 1
    document.querySelectorAll('.wizard-choice-card').forEach(card => {
      card.addEventListener('click', function () {
        document.querySelectorAll('.wizard-choice-card').forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        const radio = this.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
      });
    });

    // Stepper Node direct click
    document.querySelectorAll('.wizard-step-node').forEach(node => {
      node.addEventListener('click', function () {
        const s = parseInt(this.getAttribute('data-step'), 10);
        if (s) goToWizardStep(s);
      });
    });

    // Next Button
    const btnNext = document.getElementById('btnWizardNext');
    if (btnNext) {
      btnNext.onclick = () => {
        if (currentWizardStep < 4) goToWizardStep(currentWizardStep + 1);
      };
    }

    // Prev Button
    const btnPrev = document.getElementById('btnWizardPrev');
    if (btnPrev) {
      btnPrev.onclick = () => {
        if (currentWizardStep > 1) goToWizardStep(currentWizardStep - 1);
      };
    }

    // Reset Button
    const btnReset = document.getElementById('btnWizardReset');
    if (btnReset) {
      btnReset.onclick = () => {
        if (confirm("Reset setup wizard fields to defaults?")) {
          saveData(PROFILE_KEY, DEFAULT_PROFILE);
          syncProfileBanner();
          goToWizardStep(1);
          showToast("Setup defaults restored.", "info");
        }
      };
    }

    // Finish Button
    const btnFinish = document.getElementById('btnWizardFinish');
    if (btnFinish) {
      btnFinish.onclick = () => {
        const profile = {
          schoolName: document.getElementById('wzSchoolName')?.value.trim() || DEFAULT_PROFILE.schoolName,
          teacherName: document.getElementById('wzTeacherName')?.value.trim() || DEFAULT_PROFILE.teacherName,
          academicYear: document.getElementById('wzAcademicYear')?.value || DEFAULT_PROFILE.academicYear,
          department: document.getElementById('wzDepartment')?.value.trim() || DEFAULT_PROFILE.department,
          campus: document.getElementById('wzCampus')?.value.trim() || DEFAULT_PROFILE.campus,
          scheduleMode: document.querySelector('input[name="wzScheduleMode"]:checked')?.value || 'traditional',
          termSystem: document.getElementById('wzTermSystem')?.value || '3',
          activeTerm: document.getElementById('wzActiveTerm')?.value || 'Winter Term (Term 2)',
          weeks: parseInt(document.getElementById('wzDefaultWeeks')?.value, 10) || 13,
          startTime: document.getElementById('wzStartTime')?.value || '08:00',
          endTime: document.getElementById('wzEndTime')?.value || '14:45',
          periodDuration: parseInt(document.getElementById('wzPeriodMinutes')?.value, 10) || 50,
          recessDuration: parseInt(document.getElementById('wzRecessMinutes')?.value, 10) || 20,
          lunchDuration: parseInt(document.getElementById('wzLunchMinutes')?.value, 10) || 50,
          gradingModel: document.getElementById('wzGradingSystem')?.value || 'us_40',
          passingCutoff: document.getElementById('wzPassingCutoff')?.value || '60'
        };

        saveData(PROFILE_KEY, profile);
        saveData(PRESET_KEY, profile.gradingModel);
        saveData(CUTOFF_KEY, profile.passingCutoff);
        syncProfileBanner();
        renderGrading();

        // Also update teacher name in top hero greeting if element exists
        const heroName = document.querySelector('.hero-title span');
        if (heroName) heroName.textContent = profile.teacherName;

        showToast("School setup saved successfully! Welcome to Teacher OS.", "success");
        setTimeout(() => {
          switchSchoolTab('tabSchoolTerms');
        }, 600);
      };
    }
  }

  // Render Terms
  function renderTerms() {
    const container = document.getElementById('termsGridContainer');
    if (!container) return;

    const terms = getData(TERMS_KEY, DEFAULT_TERMS);
    container.innerHTML = terms.map(t => `
      <div class="term-card ${t.status === 'Active Now' ? 'active-term' : ''}">
        <div class="term-top">
          <span class="badge-pill ${t.badgeClass}">${t.status}</span>
          ${t.status === 'Active Now' ? '<span style="font-size:0.75rem; color:var(--color-teal); font-weight:700;"><i class="fa-solid fa-circle-dot fa-fade"></i> Current Term</span>' : ''}
        </div>
        <h4 class="term-name">${t.name}</h4>
        <div class="term-dates">
          <i class="fa-regular fa-calendar" style="color:var(--color-teal);"></i>
          <span>${cleanDisplayText(t.start)} - ${cleanDisplayText(t.end)}</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-subtle); padding-top:12px; margin-top:12px;">
          <span class="term-weeks-badge">${t.weeks} Instructional Weeks</span>
          <button class="action-icon-btn danger btn-delete-term" data-id="${t.id}" title="Remove Term"><i class="fa-solid fa-trash-can"></i></button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.btn-delete-term').forEach(btn => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        deleteTerm(id);
      });
    });
  }

  function deleteTerm(id) {
    let terms = getData(TERMS_KEY, DEFAULT_TERMS);
    if (terms.length <= 1) {
      alert("At least one academic term must remain active.");
      return;
    }
    if (confirm("Are you sure you want to delete this term?")) {
      terms = terms.filter(t => t.id !== id);
      saveData(TERMS_KEY, terms);
      renderTerms();
      showToast("Academic term removed.", "danger");
    }
  }

  // Render Bell Schedule
  function renderBell() {
    const list = document.getElementById('periodsListContainer');
    if (!list) return;

    const bell = getData(BELL_KEY, DEFAULT_BELL);
    list.innerHTML = bell.map(p => `
      <div class="period-row-item ${p.isBreak ? 'break-period' : ''}">
        <div class="period-time-badge">
          <i class="fa-regular ${p.isBreak ? 'fa-coffee' : 'fa-clock'}" style="color:${p.isBreak ? '#F59E0B' : 'var(--color-teal)'};"></i>
          <span>${p.period}</span>
        </div>
        <div>
          <span style="font-weight:700; color:var(--text-main);">${cleanDisplayText(p.time)}</span>
          <div style="font-size:0.75rem; color:var(--text-muted);">${p.duration}</div>
        </div>
        <div>
          <span class="period-title">${p.subject}</span>
          <div class="period-meta"><i class="fa-solid fa-location-dot"></i> ${p.room}</div>
        </div>
        <div>
          <span class="badge-pill ${p.isBreak ? 'bell-break-badge' : 'bell-period-badge'}">
            ${p.isBreak ? 'Recess / Break' : 'Class Period'}
          </span>
        </div>
        <div style="text-align:right;">
          <button class="action-icon-btn danger btn-delete-period" data-id="${p.id}" title="Delete Period"><i class="fa-solid fa-trash-can"></i></button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.btn-delete-period').forEach(btn => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        deletePeriod(id);
      });
    });
  }

  function deletePeriod(id) {
    let bell = getData(BELL_KEY, DEFAULT_BELL);
    if (confirm("Remove this period from the daily schedule?")) {
      bell = bell.filter(p => p.id !== id);
      saveData(BELL_KEY, bell);
      renderBell();
      showToast("Bell period removed.", "danger");
    }
  }

  // Country-Adaptive Grading Helpers
  function getActiveGradingPresetKey() {
    return localStorage.getItem(PRESET_KEY) || 'us_40';
  }

  function getActivePassingCutoff() {
    const raw = localStorage.getItem(CUTOFF_KEY);
    if (raw && !isNaN(parseInt(raw, 10))) {
      return parseInt(raw, 10);
    }
    const preset = COUNTRY_GRADING_PRESETS[getActiveGradingPresetKey()] || COUNTRY_GRADING_PRESETS.us_40;
    return preset.defaultCutoff;
  }

  function getActiveGradingConfig() {
    const key = getActiveGradingPresetKey();
    return COUNTRY_GRADING_PRESETS[key] || COUNTRY_GRADING_PRESETS.us_40;
  }

  function getGradeForScore(scorePct) {
    const num = Math.round(Number(scorePct) || 0);
    const config = getActiveGradingConfig();
    const cutoff = getActivePassingCutoff();
    const bands = config.bands;

    let matched = bands.find(b => num >= b.min && num <= b.max);
    if (!matched) {
      if (num >= 100) matched = bands[0];
      else matched = bands[bands.length - 1];
    }

    const isPassing = num >= cutoff;
    return {
      grade: matched.grade,
      gpa: matched.gpa,
      desc: matched.desc,
      color: matched.color,
      badgeClass: isPassing ? matched.badgeClass : 'badge-danger',
      isPassing: isPassing,
      cutoff: cutoff,
      presetId: config.id,
      presetTitle: config.title
    };
  }

  // Render Grading Scale (Table & Visual Spectrum Bar)
  function renderGrading() {
    const tbody = document.getElementById('gradingTableBody');
    const spectrumBar = document.getElementById('gradingSpectrumBar');
    const titleDisplay = document.getElementById('gradingScaleTitleDisplay');
    const presetSelect = document.getElementById('scalePresetSelect');
    const cutoffSelect = document.getElementById('scaleCutoffSelect');
    const wzGradingSelect = document.getElementById('wzGradingSystem');
    const wzCutoffSelect = document.getElementById('wzPassingCutoff');
    const wzGradingSummaryText = document.getElementById('wzGradingSummaryText');

    const config = getActiveGradingConfig();
    const cutoff = getActivePassingCutoff();

    // Sync dropdown values
    if (presetSelect && presetSelect.value !== config.id) presetSelect.value = config.id;
    if (cutoffSelect && cutoffSelect.value !== String(cutoff)) cutoffSelect.value = String(cutoff);
    if (wzGradingSelect && wzGradingSelect.value !== config.id) wzGradingSelect.value = config.id;
    if (wzCutoffSelect && wzCutoffSelect.value !== String(cutoff)) wzCutoffSelect.value = String(cutoff);

    // Update Header Display
    if (titleDisplay) {
      titleDisplay.textContent = `${config.title} (Passing: ${cutoff}%)`;
    }

    // Update Step 4 summary text
    if (wzGradingSummaryText) {
      wzGradingSummaryText.textContent = `${config.country} Scale (${cutoff}% Cut-off) Set`;
    }

    // Render Visual Spectrum Preview Bar
    if (spectrumBar) {
      spectrumBar.innerHTML = config.bands.map(b => {
        const span = Math.max(4, b.max - b.min + 1);
        return `<div class="grade-segment" style="flex: ${span}; background: ${b.color}; cursor: pointer; transition: transform 0.15s ease;" title="${b.grade}: ${b.min}% - ${b.max}% (${b.desc})">${b.grade}</div>`;
      }).join('');
    }

    // Render Grading Matrix Table
    if (tbody) {
      tbody.innerHTML = config.bands.map(g => {
        const isPass = g.min >= cutoff;
        return `
          <tr>
            <td>
              <span class="badge-pill" style="background:${g.color}20; color:${g.color}; font-weight:800; font-size:0.88rem; min-width:52px; text-align:center; display:inline-block;">
                ${g.grade}
              </span>
            </td>
            <td><strong>${g.min}% – ${g.max}%</strong></td>
            <td><strong style="color:var(--text-main);">${g.gpa}</strong></td>
            <td><span style="color:var(--text-muted);">${g.desc}</span></td>
            <td>
              <span class="badge-pill ${isPass ? 'badge-success' : 'badge-danger'}" style="font-size:0.78rem;">
                <i class="fa-solid ${isPass ? 'fa-circle-check' : 'fa-triangle-exclamation'}" style="margin-right:4px;"></i>
                ${isPass ? 'Pass' : 'Retake Required'}
              </span>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  // Bind Preset & Cutoff Controls
  let gradingControlsBound = false;
  function initGradingControls() {
    if (gradingControlsBound) return;
    gradingControlsBound = true;

    const presetSelect = document.getElementById('scalePresetSelect');
    const cutoffSelect = document.getElementById('scaleCutoffSelect');
    const wzGradingSelect = document.getElementById('wzGradingSystem');
    const wzCutoffSelect = document.getElementById('wzPassingCutoff');

    function applyPresetChange(newKey, notify = true) {
      const preset = COUNTRY_GRADING_PRESETS[newKey] || COUNTRY_GRADING_PRESETS.us_40;
      localStorage.setItem(PRESET_KEY, preset.id);
      localStorage.setItem(CUTOFF_KEY, String(preset.defaultCutoff));

      renderGrading();

      if (window.renderGradebook) {
        try { window.renderGradebook(); } catch (e) {}
      }

      if (notify) {
        showToast(`Grading scale changed to ${preset.country} (Passing: ${preset.defaultCutoff}%).`, 'success');
      }
    }

    function applyCutoffChange(newCutoff, notify = true) {
      localStorage.setItem(CUTOFF_KEY, String(newCutoff));
      renderGrading();

      if (window.renderGradebook) {
        try { window.renderGradebook(); } catch (e) {}
      }

      if (notify) {
        showToast(`Minimum passing cut-off updated to ${newCutoff}%.`, 'info');
      }
    }

    if (presetSelect) {
      presetSelect.addEventListener('change', function () {
        applyPresetChange(this.value, true);
      });
    }

    if (cutoffSelect) {
      cutoffSelect.addEventListener('change', function () {
        applyCutoffChange(this.value, true);
      });
    }

    if (wzGradingSelect) {
      wzGradingSelect.addEventListener('change', function () {
        applyPresetChange(this.value, false);
      });
    }

    if (wzCutoffSelect) {
      wzCutoffSelect.addEventListener('change', function () {
        applyCutoffChange(this.value, false);
      });
    }
  }

  // Render Holidays
  function renderHolidays() {
    const grid = document.getElementById('holidaysGridContainer');
    if (!grid) return;

    const holidays = getData(HOLIDAYS_KEY, DEFAULT_HOLIDAYS);
    grid.innerHTML = holidays.map(h => `
      <div class="holiday-card">
        <div class="holiday-cal-box">
          <span class="holiday-month">${h.month}</span>
          <span class="holiday-day">${h.day}</span>
        </div>
        <div style="flex:1;">
          <h5 class="holiday-info-title">${h.name}</h5>
          <div class="holiday-info-sub">${cleanDisplayText(h.date)}</div>
          <span class="badge-pill" style="font-size:0.7rem; background:rgba(0,0,0,0.05); margin-top:4px;">${h.daysOff} • ${h.type}</span>
        </div>
        <button class="action-icon-btn danger btn-delete-holiday" data-id="${h.id}" title="Remove"><i class="fa-solid fa-trash-can"></i></button>
      </div>
    `).join('');

    grid.querySelectorAll('.btn-delete-holiday').forEach(btn => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        deleteHoliday(id);
      });
    });
  }

  function deleteHoliday(id) {
    let holidays = getData(HOLIDAYS_KEY, DEFAULT_HOLIDAYS);
    if (confirm("Delete this holiday from the school calendar?")) {
      holidays = holidays.filter(h => h.id !== id);
      saveData(HOLIDAYS_KEY, holidays);
      renderHolidays();
      showToast("Holiday removed from calendar.", "danger");
    }
  }

  const WEEK_AB_KEY = 'editnook_teacher_os_week_ab';

  const DEFAULT_WEEK_AB = {
    weekA: {
      Monday: [
        { id: "wA-m1", period: "Period 1 (8:00 AM)", title: "Algebra & Geometry", room: "Room 101" },
        { id: "wA-m3", period: "Period 3 (9:50 AM)", title: "Biology Lab", room: "Science Lab A" },
        { id: "wA-m5", period: "Period 5 (1:00 PM)", title: "Computer Programming", room: "Tech Lab 2" }
      ],
      Tuesday: [
        { id: "wA-t1", period: "Period 1 (8:00 AM)", title: "Algebra & Geometry", room: "Room 101" },
        { id: "wA-t3", period: "Period 3 (9:50 AM)", title: "Biology Lab", room: "Science Lab A" },
        { id: "wA-t5", period: "Period 5 (1:00 PM)", title: "Computer Programming", room: "Tech Lab 2" }
      ],
      Wednesday: [
        { id: "wA-w1", period: "Period 1 (8:00 AM)", title: "Algebra & Geometry", room: "Room 101" },
        { id: "wA-w3", period: "Period 3 (9:50 AM)", title: "Biology Lab", room: "Science Lab A" },
        { id: "wA-w5", period: "Period 5 (1:00 PM)", title: "Computer Programming", room: "Tech Lab 2" }
      ],
      Thursday: [
        { id: "wA-th1", period: "Period 1 (8:00 AM)", title: "Algebra & Geometry", room: "Room 101" },
        { id: "wA-th3", period: "Period 3 (9:50 AM)", title: "Biology Lab", room: "Science Lab A" },
        { id: "wA-th5", period: "Period 5 (1:00 PM)", title: "Computer Programming", room: "Tech Lab 2" }
      ],
      Friday: [
        { id: "wA-f1", period: "Period 1 (8:00 AM)", title: "Algebra & Geometry", room: "Room 101" },
        { id: "wA-f3", period: "Period 3 (9:50 AM)", title: "Biology Lab", room: "Science Lab A" },
        { id: "wA-f5", period: "Period 5 (1:00 PM)", title: "Computer Programming", room: "Tech Lab 2" }
      ]
    },
    weekB: {
      Monday: [
        { id: "wB-m2", period: "Period 2 (8:55 AM)", title: "AP Chemistry", room: "Chemistry Lab B" },
        { id: "wB-m4", period: "Period 4 (11:05 AM)", title: "World History", room: "Room 204" },
        { id: "wB-m6", period: "Period 6 (1:55 PM)", title: "Physical Education", room: "Gymnasium" }
      ],
      Tuesday: [
        { id: "wB-t2", period: "Period 2 (8:55 AM)", title: "AP Chemistry", room: "Chemistry Lab B" },
        { id: "wB-t4", period: "Period 4 (11:05 AM)", title: "World History", room: "Room 204" },
        { id: "wB-t6", period: "Period 6 (1:55 PM)", title: "Physical Education", room: "Gymnasium" }
      ],
      Wednesday: [
        { id: "wB-w2", period: "Period 2 (8:55 AM)", title: "AP Chemistry", room: "Chemistry Lab B" },
        { id: "wB-w4", period: "Period 4 (11:05 AM)", title: "World History", room: "Room 204" },
        { id: "wB-w6", period: "Period 6 (1:55 PM)", title: "Physical Education", room: "Gymnasium" }
      ],
      Thursday: [
        { id: "wB-th2", period: "Period 2 (8:55 AM)", title: "AP Chemistry", room: "Chemistry Lab B" },
        { id: "wB-th4", period: "Period 4 (11:05 AM)", title: "World History", room: "Room 204" },
        { id: "wB-th6", period: "Period 6 (1:55 PM)", title: "Physical Education", room: "Gymnasium" }
      ],
      Friday: [
        { id: "wB-f2", period: "Period 2 (8:55 AM)", title: "AP Chemistry", room: "Chemistry Lab B" },
        { id: "wB-f4", period: "Period 4 (11:05 AM)", title: "World History", room: "Room 204" },
        { id: "wB-f6", period: "Period 6 (1:55 PM)", title: "Physical Education", room: "Gymnasium" }
      ]
    }
  };

  function getWeekABData() {
    return getData(WEEK_AB_KEY, DEFAULT_WEEK_AB);
  }

  function saveWeekABData(data) {
    saveData(WEEK_AB_KEY, data);
    if (typeof window.renderDailyPlanner === 'function') {
      window.renderDailyPlanner();
    }
  }

  function openAddSlotModal(defaultDay = 'Monday', defaultWeek = (isWeekBActive ? 'weekB' : 'weekA')) {
    const modal = document.getElementById('addWeekSlotModal');
    if (!modal) return;
    const form = document.getElementById('addWeekSlotForm');
    if (form) form.reset();

    const titleEl = document.getElementById('weekSlotModalTitle');
    const editIdEl = document.getElementById('slotEditId');
    const weekEl = document.getElementById('slotTargetWeek');
    const dayEl = document.getElementById('slotTargetDay');

    if (titleEl) titleEl.textContent = 'Add Class to Timetable';
    if (editIdEl) editIdEl.value = '';
    if (weekEl) weekEl.value = defaultWeek;
    if (dayEl) dayEl.value = defaultDay;

    modal.classList.add('active');
  }

  function openEditSlotModal(slotId, day, weekKey) {
    const modal = document.getElementById('addWeekSlotModal');
    if (!modal) return;

    const data = getWeekABData();
    const daySlots = data[weekKey]?.[day] || [];
    const slot = daySlots.find(s => s.id === slotId);
    if (!slot) return;

    const titleEl = document.getElementById('weekSlotModalTitle');
    const editIdEl = document.getElementById('slotEditId');
    const weekEl = document.getElementById('slotTargetWeek');
    const dayEl = document.getElementById('slotTargetDay');
    const periodEl = document.getElementById('slotPeriodTime');
    const subjEl = document.getElementById('slotSubjectTitle');
    const roomEl = document.getElementById('slotRoomLocation');

    if (titleEl) titleEl.textContent = 'Edit Class Slot';
    if (editIdEl) editIdEl.value = slotId;
    if (weekEl) weekEl.value = weekKey;
    if (dayEl) dayEl.value = day;
    if (periodEl) periodEl.value = slot.period;
    if (subjEl) subjEl.value = slot.title;
    if (roomEl) roomEl.value = slot.room || '';

    modal.classList.add('active');
  }

  function deleteWeekSlot(slotId, day, weekKey) {
    if (confirm("Remove this class from the schedule?")) {
      const data = getWeekABData();
      if (data[weekKey] && data[weekKey][day]) {
        data[weekKey][day] = data[weekKey][day].filter(s => s.id !== slotId);
        saveWeekABData(data);
        renderWeekAB();
        showToast("Class slot removed from schedule.", "danger");
      }
    }
  }

  // Render Week A/B Matrix
  function renderWeekAB() {
    const container = document.getElementById('weekABGridContainer');
    if (!container) return;

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const weekData = getWeekABData();
    const activeWeekKey = isWeekBActive ? 'weekB' : 'weekA';
    const activeSchedule = weekData[activeWeekKey] || DEFAULT_WEEK_AB[activeWeekKey];
    const badgeColor = isWeekBActive ? 'badge-golden' : 'badge-teal';

    container.innerHTML = days.map(day => {
      const slots = activeSchedule[day] || [];
      return `
        <div class="matrix-day-column" data-day="${day}">
          <div class="matrix-day-header">${day}</div>
          <div class="matrix-day-slots">
            ${slots.length === 0 ? '<div style="text-align:center; padding:12px 6px; font-size:0.75rem; color:var(--text-muted); font-style:italic;">No classes scheduled</div>' : ''}
            ${slots.map(s => `
              <div class="matrix-slot-item ${isWeekBActive ? 'alt-week' : ''}" data-slot-id="${s.id}">
                <div class="matrix-slot-header">
                  <span class="matrix-slot-period">${s.period}</span>
                  <div class="matrix-slot-actions">
                    <button type="button" class="matrix-btn-action btn-edit-slot" data-slot-id="${s.id}" data-day="${day}" title="Edit Class">
                      <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button type="button" class="matrix-btn-action danger btn-delete-slot" data-slot-id="${s.id}" data-day="${day}" title="Remove Class">
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                </div>
                <div class="matrix-slot-title">${s.title}</div>
                <div class="matrix-slot-room"><i class="fa-solid fa-location-dot"></i> ${s.room || 'Room TBA'}</div>
              </div>
            `).join('')}
          </div>
          <button type="button" class="matrix-add-slot-btn btn-add-day-slot" data-day="${day}">
            <i class="fa-solid fa-plus"></i> Add Class
          </button>
        </div>
      `;
    }).join('');

    // Toggle button and indicator
    const btnToggle = document.getElementById('btnToggleWeekAB');
    const badgeIndicator = document.getElementById('badgeActiveWeekIndicator');
    const title = document.getElementById('matrixWeekTitle');

    if (badgeIndicator) {
      badgeIndicator.className = `badge-pill ${badgeColor}`;
      badgeIndicator.innerHTML = `<i class="fa-solid fa-flag"></i> ${isWeekBActive ? 'Week B Active' : 'Week A Active'}`;
    }
    if (title) {
      title.textContent = `${isWeekBActive ? 'Week B' : 'Week A'} Schedule Matrix`;
    }
    if (btnToggle) {
      btnToggle.innerHTML = `<i class="fa-solid fa-repeat"></i> Switch to ${isWeekBActive ? 'Week A' : 'Week B'}`;
      btnToggle.onclick = () => {
        isWeekBActive = !isWeekBActive;
        renderWeekAB();
        showToast(`Switched active schedule to ${isWeekBActive ? 'Week B' : 'Week A'}!`, 'info');
      };
    }

    // Attach Edit & Delete Listeners
    container.querySelectorAll('.btn-edit-slot').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const id = this.getAttribute('data-slot-id');
        const day = this.getAttribute('data-day');
        openEditSlotModal(id, day, activeWeekKey);
      });
    });

    container.querySelectorAll('.btn-delete-slot').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const id = this.getAttribute('data-slot-id');
        const day = this.getAttribute('data-day');
        deleteWeekSlot(id, day, activeWeekKey);
      });
    });

    container.querySelectorAll('.btn-add-day-slot').forEach(btn => {
      btn.addEventListener('click', function () {
        const day = this.getAttribute('data-day');
        openAddSlotModal(day, activeWeekKey);
      });
    });
  }

  // Update Global Override Banners (Dashboard & Bell Schedule)
  function updateGlobalOverrideBanners() {
    const activeExcId = localStorage.getItem(EXCEPTION_KEY) || '';
    const dashBanner = document.getElementById('dashboardOverrideBanner');
    const bellNotice = document.getElementById('bellScheduleOverrideNotice');

    if (!activeExcId) {
      if (dashBanner) dashBanner.style.display = 'none';
      if (bellNotice) bellNotice.style.display = 'none';
      return;
    }

    const all = getAllExceptions();
    const item = all.find(e => e.id === activeExcId) || all[0];
    if (!item) {
      if (dashBanner) dashBanner.style.display = 'none';
      if (bellNotice) bellNotice.style.display = 'none';
      return;
    }

    const bannerHtml = `
      <div class="override-alert-left">
        <div class="override-alert-icon" style="background:${item.accent}25; color:${item.accent};">
          <i class="fa-solid fa-bell-concierge"></i>
        </div>
        <div>
          <div class="override-alert-title-row">
            <span class="badge-pill ${item.badgeClass}" style="font-size:0.72rem;">Special Schedule In Effect</span>
            <span class="override-alert-title">${item.title}</span>
          </div>
          <p class="override-alert-desc">
            <i class="fa-regular fa-clock" style="margin-right:4px; color:${item.accent};"></i> <strong>${item.hours}</strong> • ${cleanDisplayText(item.desc)}
          </p>
        </div>
      </div>
      <button type="button" class="btn-secondary btn-revert-override" style="font-size:0.78rem; padding:6px 14px; white-space:nowrap;">
        <i class="fa-solid fa-rotate-left"></i> Revert to Regular Schedule
      </button>
    `;

    if (dashBanner) {
      dashBanner.innerHTML = bannerHtml;
      dashBanner.style.display = 'flex';
      dashBanner.querySelector('.btn-revert-override')?.addEventListener('click', revertScheduleOverride);
    }

    if (bellNotice) {
      bellNotice.innerHTML = bannerHtml;
      bellNotice.style.display = 'flex';
      bellNotice.querySelector('.btn-revert-override')?.addEventListener('click', revertScheduleOverride);
    }
  }

  function revertScheduleOverride() {
    localStorage.removeItem(EXCEPTION_KEY);
    updateGlobalOverrideBanners();
    renderScheduleExceptions();
    showToast('Returned to regular daily bell schedule.', 'info');
  }

  function renderScheduleExceptions() {
    const grid = document.getElementById('scheduleExceptionsGrid');
    updateGlobalOverrideBanners();
    if (!grid) return;

    const activeExc = localStorage.getItem(EXCEPTION_KEY) || '';
    const all = getAllExceptions();

    const cardsHtml = all.map(exc => {
      const isActive = activeExc === exc.id;
      const isCustom = exc.id && exc.id.startsWith('exc-custom-');
      return `
        <div class="class-mgmt-card" style="border-top:4px solid ${exc.accent}; ${isActive ? 'box-shadow:0 0 0 2px var(--color-teal);' : ''}; position:relative;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
            <span class="badge-pill ${exc.badgeClass}">${exc.badge}</span>
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="font-size:0.75rem; color:var(--text-muted);">${isActive ? 'Active Override' : exc.date}</span>
              ${isCustom ? `<button type="button" class="action-icon-btn danger btn-delete-custom-exception" data-exc-id="${exc.id}" title="Remove Event" style="padding:2px 4px; font-size:0.75rem;"><i class="fa-solid fa-trash-can"></i></button>` : ''}
            </div>
          </div>
          <h4 class="class-mgmt-title" style="margin-top:8px;">${exc.title}</h4>
          <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:12px;">${cleanDisplayText(exc.desc)}</p>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span style="font-size:0.78rem; font-weight:700; color:var(--text-main);"><i class="fa-regular fa-clock" style="color:${exc.accent};"></i> ${exc.hours}</span>
            <button class="${isActive ? 'btn-primary' : 'btn-secondary'} btn-toggle-exception" data-exc-id="${exc.id}" style="font-size:0.78rem; padding:5px 14px;">
              ${isActive ? '<i class="fa-solid fa-check"></i> Active' : 'Apply'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    grid.innerHTML = cardsHtml;

    grid.querySelectorAll('.btn-toggle-exception').forEach(btn => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-exc-id');
        const current = localStorage.getItem(EXCEPTION_KEY) || '';
        if (current === id) {
          revertScheduleOverride();
        } else {
          localStorage.setItem(EXCEPTION_KEY, id);
          const allList = getAllExceptions();
          const item = allList.find(e => e.id === id);
          showToast(`${item ? item.title : 'Schedule override'} activated!`, 'success');
          updateGlobalOverrideBanners();
          renderScheduleExceptions();
        }
      });
    });

    grid.querySelectorAll('.btn-delete-custom-exception').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const id = this.getAttribute('data-exc-id');
        deleteCustomException(id);
      });
    });
  }

  function deleteCustomException(id) {
    if (confirm("Remove this custom schedule override?")) {
      let custom = getData(CUSTOM_EXCEPTIONS_KEY, []);
      custom = custom.filter(e => e.id !== id);
      saveData(CUSTOM_EXCEPTIONS_KEY, custom);
      if (localStorage.getItem(EXCEPTION_KEY) === id) {
        localStorage.removeItem(EXCEPTION_KEY);
      }
      renderScheduleExceptions();
      showToast("Special event removed.", "danger");
    }
  }

  // Master Sub-Tab Switcher
  function switchSchoolTab(tabId) {
    if (!tabId) return;
    const aliasMap = {
      tabSchoolHolidays: 'tabSchoolTerms',
      tabSchoolCycles: 'tabSchoolBell',
      tabSchoolWeekAB: 'tabSchoolBell',
      tabSchoolExceptions: 'tabSchoolBell'
    };
    if (aliasMap[tabId]) tabId = aliasMap[tabId];

    // 1. Sub-Tabs Bar buttons
    document.querySelectorAll('#schoolSubTabsBar .ws-tab').forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Sidebar sub-items highlight
    document.querySelectorAll('.nav-group[data-group="school-setup"] .nav-sub-item').forEach(item => {
      if (item.getAttribute('data-target-school-tab') === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Tab panels visibility
    document.querySelectorAll('.school-tab-panel').forEach(panel => {
      panel.classList.remove('active');
    });
    const target = document.getElementById(tabId);
    if (target) {
      target.classList.add('active');
    }

    // 4. Trigger merged tab data renders
    if (tabId === 'tabSchoolWizard') {
      initWizardUI();
    } else if (tabId === 'tabSchoolTerms') {
      renderTerms();
      renderHolidays();
    } else if (tabId === 'tabSchoolBell') {
      renderBell();
      renderWeekAB();
      renderScheduleExceptions();
    } else if (tabId === 'tabSchoolGrading') {
      renderGrading();
    }
  }

  // Route Handler for School Setup
  function handleRoute() {
    const rawHash = window.location.hash || '#dashboard';
    const cleanHash = rawHash.replace('#', '').split('/')[0];
    const schoolView = document.getElementById('schoolSetupView');
    const classesView = document.getElementById('classesStudentsView');
    const planView = document.getElementById('planningView');
    const assessView = document.getElementById('assessmentGradingView');
    const attView = document.getElementById('attendanceBehaviorView');
    const commView = document.getElementById('communicationView');
    const toolsView = document.getElementById('classroomToolsView');
    const dashboardView = document.getElementById('dashboardView');
    const placeholderPage = document.getElementById('placeholderPage');

    if (!schoolView) return;

    const resView = document.getElementById('resourcesAdminView');
    const proView = document.getElementById('professionalWellbeingView');
    const setView = document.getElementById('settingsView');
    const bkView = document.getElementById('backupRestoreView');
    const hlpView = document.getElementById('helpSupportView');
    if (cleanHash === 'school-setup') {
      schoolView.style.display = 'block';
      if (classesView) classesView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (proView) proView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (bkView) bkView.style.display = 'none';
      if (hlpView) hlpView.style.display = 'none';
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');

      syncProfileBanner();

      // Find active tab or default to tabSchoolWizard
      const activeBtn = document.querySelector('#schoolSubTabsBar .ws-tab.active');
      const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabSchoolWizard';
      switchSchoolTab(activeTabId);
    } else {
      schoolView.style.display = 'none';
    }
  }

  // Initialize
  function init() {
    initGradingControls();
    renderGrading();
    updateGlobalOverrideBanners();

    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Tab buttons in School Sub-Tabs Bar
    document.querySelectorAll('#schoolSubTabsBar .ws-tab').forEach(btn => {
      btn.addEventListener('click', function () {
        const tabId = this.getAttribute('data-tab');
        switchSchoolTab(tabId);
      });
    });

    // Sidebar linking to specific school setup tabs
    document.querySelectorAll('.nav-sub-item[data-target-school-tab]').forEach(item => {
      item.addEventListener('click', function (e) {
        window.location.hash = '#school-setup';
        const targetTab = this.getAttribute('data-target-school-tab');
        if (targetTab) {
          switchSchoolTab(targetTab);
        }
      });
    });

    // Add Term Modal triggers
    const openAddTerm = () => {
      const m = document.getElementById('addTermModal');
      if (m) m.classList.add('active');
    };
    const btnOpenAddTerm = document.getElementById('btnOpenAddTermModal');
    if (btnOpenAddTerm) btnOpenAddTerm.addEventListener('click', openAddTerm);
    const btnOpenAddTermInline = document.getElementById('btnOpenAddTermInline');
    if (btnOpenAddTermInline) btnOpenAddTermInline.addEventListener('click', openAddTerm);

    const btnResetExc = document.getElementById('btnResetScheduleException');
    if (btnResetExc) {
      btnResetExc.addEventListener('click', () => {
        revertScheduleOverride();
      });
    }

    // Add Override Modal triggers
    const btnOpenAddOverride = document.getElementById('btnOpenAddOverrideModal');
    if (btnOpenAddOverride) {
      btnOpenAddOverride.addEventListener('click', () => {
        const m = document.getElementById('addOverrideModal');
        if (m) m.classList.add('active');
      });
    }

    const addOverrideForm = document.getElementById('addOverrideForm');
    if (addOverrideForm) {
      addOverrideForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const title = document.getElementById('newOverrideTitle').value.trim();
        const badge = document.getElementById('newOverrideType').value;
        const hours = document.getElementById('newOverrideHours').value.trim();
        const desc = document.getElementById('newOverrideDesc').value.trim();
        const accent = document.getElementById('newOverrideColor').value;

        let badgeClass = 'badge-teal';
        if (badge === 'Half-Day') badgeClass = 'badge-teal';
        else if (badge === 'Shortened Periods') badgeClass = 'badge-warning';
        else if (badge === 'Block Testing') badgeClass = 'badge-purple';
        else if (badge === 'Field Trip') badgeClass = 'badge-success';

        const newExc = {
          id: 'exc-custom-' + Date.now(),
          badge,
          badgeClass,
          accent,
          date: 'Custom Event',
          title,
          desc,
          hours
        };

        const custom = getData(CUSTOM_EXCEPTIONS_KEY, []);
        custom.push(newExc);
        saveData(CUSTOM_EXCEPTIONS_KEY, custom);

        addOverrideForm.reset();
        document.getElementById('addOverrideModal')?.classList.remove('active');
        renderScheduleExceptions();
        showToast(`Special event "${newExc.title}" added to schedule overrides!`, 'success');
      });
    }

    const addTermForm = document.getElementById('addTermForm');
    if (addTermForm) {
      addTermForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('newTermName').value.trim();
        const start = document.getElementById('newTermStart').value.trim();
        const end = document.getElementById('newTermEnd').value.trim();
        const weeks = parseInt(document.getElementById('newTermWeeks').value, 10) || 12;

        const newTerm = {
          id: "term-" + Date.now(),
          name,
          start,
          end,
          weeks,
          status: "Upcoming",
          badgeClass: "badge-purple"
        };

        const terms = getData(TERMS_KEY, DEFAULT_TERMS);
        terms.push(newTerm);
        saveData(TERMS_KEY, terms);

        addTermForm.reset();
        document.getElementById('addTermModal')?.classList.remove('active');
        switchSchoolTab('tabSchoolTerms');
        showToast(`Term "${newTerm.name}" added to calendar!`, 'success');
      });
    }

    // Add Period Modal triggers
    const btnOpenAddPeriod = document.getElementById('btnOpenAddPeriodModal');
    if (btnOpenAddPeriod) {
      btnOpenAddPeriod.addEventListener('click', () => {
        const m = document.getElementById('addPeriodModal');
        if (m) m.classList.add('active');
      });
    }

    const addPeriodForm = document.getElementById('addPeriodForm');
    if (addPeriodForm) {
      addPeriodForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const period = document.getElementById('newPeriodNumber').value.trim();
        const time = document.getElementById('newPeriodTime').value.trim();
        const subject = document.getElementById('newPeriodSubject').value.trim();
        const room = document.getElementById('newPeriodRoom').value.trim() || 'Room TBA';
        const isBreak = document.getElementById('newPeriodIsBreak').checked;

        const newP = {
          id: "p-" + Date.now(),
          period,
          time,
          duration: "50 mins",
          subject,
          room,
          isBreak
        };

        const bell = getData(BELL_KEY, DEFAULT_BELL);
        bell.push(newP);
        saveData(BELL_KEY, bell);

        addPeriodForm.reset();
        document.getElementById('addPeriodModal')?.classList.remove('active');
        renderBell();
        showToast(`Period "${newP.period}" added to schedule!`, 'success');
      });
    }

    // Add Holiday Modal triggers
    const btnOpenAddHoliday = document.getElementById('btnOpenAddHolidayModal');
    if (btnOpenAddHoliday) {
      btnOpenAddHoliday.addEventListener('click', () => {
        const m = document.getElementById('addHolidayModal');
        if (m) m.classList.add('active');
      });
    }

    const addHolidayForm = document.getElementById('addHolidayForm');
    if (addHolidayForm) {
      addHolidayForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('newHolidayName').value.trim();
        const date = document.getElementById('newHolidayDate').value.trim();
        const days = document.getElementById('newHolidayDays').value.trim() || '1 day';
        const type = document.getElementById('newHolidayType').value;

        const newH = {
          id: "h-" + Date.now(),
          name,
          date,
          month: date.substring(0, 3).toUpperCase() || 'HOL',
          day: "15",
          daysOff: days,
          type
        };

        const holidays = getData(HOLIDAYS_KEY, DEFAULT_HOLIDAYS);
        holidays.push(newH);
        saveData(HOLIDAYS_KEY, holidays);

        addHolidayForm.reset();
        document.getElementById('addHolidayModal')?.classList.remove('active');
        renderHolidays();
        showToast(`Holiday "${newH.name}" scheduled!`, 'success');
      });
    }

    // Week A/B Timetable Slot Triggers
    const btnOpenAddSlot = document.getElementById('btnOpenAddSlotModal');
    if (btnOpenAddSlot) {
      btnOpenAddSlot.addEventListener('click', () => {
        openAddSlotModal('Monday', isWeekBActive ? 'weekB' : 'weekA');
      });
    }

    const addWeekSlotForm = document.getElementById('addWeekSlotForm');
    if (addWeekSlotForm) {
      addWeekSlotForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const editId = document.getElementById('slotEditId')?.value;
        const weekKey = document.getElementById('slotTargetWeek')?.value || (isWeekBActive ? 'weekB' : 'weekA');
        const day = document.getElementById('slotTargetDay')?.value || 'Monday';
        const period = document.getElementById('slotPeriodTime')?.value.trim();
        const title = document.getElementById('slotSubjectTitle')?.value.trim();
        const room = document.getElementById('slotRoomLocation')?.value.trim() || 'Room TBA';

        const data = getWeekABData();
        if (!data[weekKey]) data[weekKey] = {};
        if (!data[weekKey][day]) data[weekKey][day] = [];

        if (editId) {
          ['weekA', 'weekB'].forEach(w => {
            if (data[w]) {
              Object.keys(data[w]).forEach(d => {
                data[w][d] = data[w][d].filter(s => s.id !== editId);
              });
            }
          });
          data[weekKey][day].push({ id: editId, period, title, room });
          showToast(`Class "${title}" updated successfully!`, 'success');
        } else {
          const newSlot = {
            id: 'slot-' + Date.now(),
            period,
            title,
            room
          };
          data[weekKey][day].push(newSlot);
          showToast(`Class "${title}" added to ${day}!`, 'success');
        }

        saveWeekABData(data);
        document.getElementById('addWeekSlotModal')?.classList.remove('active');
        renderWeekAB();
      });
    }
  }

  // Expose global methods
  window.switchSchoolTab = switchSchoolTab;
  window.initWizardUI = initWizardUI;
  window.renderTerms = renderTerms;
  window.renderBell = renderBell;
  window.renderGrading = renderGrading;
  window.renderHolidays = renderHolidays;
  window.renderWeekAB = renderWeekAB;
  window.renderScheduleExceptions = renderScheduleExceptions;
  window.updateGlobalOverrideBanners = updateGlobalOverrideBanners;
  window.revertScheduleOverride = revertScheduleOverride;
  window.openAddSlotModal = openAddSlotModal;
  window.getWeekABData = getWeekABData;
  window.saveWeekABData = saveWeekABData;
  window.COUNTRY_GRADING_PRESETS = COUNTRY_GRADING_PRESETS;
  window.getGradeForScore = getGradeForScore;
  window.getActiveGradingPresetKey = getActiveGradingPresetKey;
  window.getActivePassingCutoff = getActivePassingCutoff;
  window.getIsWeekBActive = () => isWeekBActive;

  // Run init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();



/* === FILE: planning.js === */
/**
 * EditNook Teacher OS - Planning & Curriculum Module
 * Handles Daily, Weekly, Monthly, Units, Templates, Pacing, Substitute Pack, Reflections & Rescheduling
 */

(function () {
  const PLAN_STORAGE_KEY = 'editnook_teacher_os_planning';
  const LESSONS_KEY = 'editnook_teacher_os_lessons';
  const REFLECTIONS_KEY = 'editnook_teacher_os_reflections';

  let currentPlanDate = new Date(2025, 10, 11); // Tuesday, Nov 11, 2025
  let currentCalendarMonth = 10; // November (0-indexed: 10)
  let currentCalendarYear = 2025;

  // Default Daily Schedule Data
  const DEFAULT_DAILY_PERIODS = [
    {
      id: "dp-1",
      period: "Period 1",
      time: "08:00 AM – 08:50 AM",
      subject: "Mathematics",
      class: "Grade 5 – Maple",
      room: "Room 101",
      topic: "Solving Two-Step Linear Equations",
      objective: "Students will be able to isolate variables using inverse operations with 85% mastery.",
      materials: "Algebra tiles, student dry-erase boards, workbook p. 42.",
      homework: "Workbook p. 42 #1–15 (Due Thursday)",
      status: "Completed",
      statusClass: "badge-success",
      isBreak: false
    },
    {
      id: "dp-2",
      period: "Period 2",
      time: "08:55 AM – 09:45 AM",
      subject: "General Science",
      class: "Grade 6 – Orion",
      room: "Lab 301",
      topic: "Cellular Mitosis & Microscopic Cell Division",
      objective: "Identify and diagram the 4 primary stages of mitosis under a compound microscope.",
      materials: "Prepared onion root tip slides, compound microscopes, lab observation journals.",
      homework: "Mitosis diagram coloring sheet & questions",
      status: "In Progress",
      statusClass: "badge-teal",
      isBreak: false
    },
    {
      id: "dp-3",
      period: "Period 3",
      time: "09:50 AM – 10:40 AM",
      subject: "STEM & Robotics",
      class: "Grade 7 – Aurora",
      room: "Tech Lab 2",
      topic: "Ultrasonic Distance Sensor Calibration",
      objective: "Calibrate HC-SR04 sonar sensors using Arduino C++ and plot real-time distance metrics.",
      materials: "Arduino Uno kits, USB cables, obstacle boards.",
      homework: "Sensor code debugging worksheet",
      status: "Upcoming",
      statusClass: "badge-purple",
      isBreak: false
    },
    {
      id: "dp-recess",
      period: "Recess",
      time: "10:40 AM – 11:00 AM",
      subject: "Morning Recess / Courtyard Supervision",
      class: "All Grades",
      room: "Main Courtyard",
      topic: "Student Wellness & Playground Supervision",
      objective: "Ensure playground safety and student transition supervision.",
      materials: "Duty whistle & first-aid kit.",
      homework: "",
      status: "Duty Assigned",
      statusClass: "badge-warning",
      isBreak: true
    },
    {
      id: "dp-4",
      period: "Period 4",
      time: "11:05 AM – 11:55 AM",
      subject: "Algebra II",
      class: "Grade 5 – Cedar",
      room: "Room 102",
      topic: "Fractions & Decimal Rational Conversions",
      objective: "Convert repeating decimals into simplified fractional forms using algebraic proofs.",
      materials: "Graphing calculators, conversion chart handouts.",
      homework: "Chapter 3 Review Set B",
      status: "Upcoming",
      statusClass: "badge-purple",
      isBreak: false
    },
    {
      id: "dp-lunch",
      period: "Lunch",
      time: "12:00 PM – 12:50 PM",
      subject: "Teacher Lunch & Team Department Check-in",
      class: "Staff",
      room: "Faculty Lounge",
      topic: "Department Alignment & Mid-day Break",
      objective: "Review STEM science fair judging rubric with department chairs.",
      materials: "",
      homework: "",
      status: "Scheduled",
      statusClass: "badge-default",
      isBreak: true
    },
    {
      id: "dp-5",
      period: "Period 5",
      time: "01:00 PM – 01:50 PM",
      subject: "Planning & Prep",
      class: "Teacher Office",
      room: "Room 101",
      topic: "Instructional Planning & Grading Conference",
      objective: "Grade Unit 2 science quizzes, finalize lab handouts for tomorrow, check IEP logs.",
      materials: "Teacher OS Gradebook, quiz papers.",
      homework: "",
      status: "Prep Block",
      statusClass: "badge-teal",
      isBreak: false
    }
  ];

  // Default Lesson Plan Templates
  const LESSON_TEMPLATES = [
    {
      id: "tmpl-5e",
      name: "5E Inquiry Model",
      category: "STEM & Science",
      desc: "Engage, Explore, Explain, Elaborate, and Evaluate. Best for hands-on student-led discovery.",
      badge: "Inquiry Based",
      badgeClass: "badge-teal",
      phases: ["1. Engage (Hook)", "2. Explore (Experiment)", "3. Explain (Direct Teaching)", "4. Elaborate (Apply)", "5. Evaluate (Exit Check)"]
    },
    {
      id: "tmpl-direct",
      name: "Explicit Direct Instruction",
      category: "Math & Foundational Skills",
      desc: "Structured 'I Do, We Do, You Do' gradual release of responsibility model with quick checks for understanding.",
      badge: "Gradual Release",
      badgeClass: "badge-purple",
      phases: ["1. Hook & Prior Knowledge", "2. I Do (Modeling)", "3. We Do (Guided Practice)", "4. You Do (Independent)", "5. Formative Closure"]
    },
    {
      id: "tmpl-workshop",
      name: "Workshop Framework",
      category: "Humanities & Writing",
      desc: "Brief 10-minute mini-lesson followed by extended student independent work time and partner share.",
      badge: "Student Centered",
      badgeClass: "badge-golden",
      phases: ["1. Mini-Lesson (10m)", "2. Active Engagement", "3. Independent Work Time (25m)", "4. Teacher Conferencing", "5. Debrief & Share"]
    },
    {
      id: "tmpl-pbl",
      name: "Project-Based Learning (PBL)",
      category: "Interdisciplinary",
      desc: "Real-world driving question driving inquiry, collaborative prototyping, and public presentation.",
      badge: "Project Based",
      badgeClass: "badge-success",
      phases: ["1. Driving Question", "2. Sustained Inquiry", "3. Prototype / Draft", "4. Critique & Revision", "5. Public Showcase"]
    }
  ];

  // Default Units
  const DEFAULT_UNITS = [
    {
      id: "unit-1",
      title: "Unit 1: Linear Systems & Graphical Modeling",
      subject: "Grade 5 & 6 Mathematics",
      duration: "4 Weeks (16 Lessons)",
      progress: 100,
      status: "Completed",
      badgeClass: "badge-success",
      standards: "CCSS.MATH.8.EE.7 • 8.EE.8",
      bigIdea: "How can mathematical relationships predict real-world intersections and economic trends?",
      assessment: "Culminating Linear Systems Portfolio & City Planning Model"
    },
    {
      id: "unit-2",
      title: "Unit 2: Cellular Architecture & Mitotic Division",
      subject: "Grade 6 General Science",
      duration: "5 Weeks (20 Lessons)",
      progress: 75,
      status: "Active Unit",
      badgeClass: "badge-teal",
      standards: "NGSS.MS-LS1-1 • MS-LS1-2",
      bigIdea: "How do microscopic cellular processes sustain macroscopic life and growth?",
      assessment: "3D Organelle Micro-Model & Onion Root Tip Lab Examination"
    },
    {
      id: "unit-3",
      title: "Unit 3: Kinematics, Velocity & Newton's Laws",
      subject: "Grade 7 STEM Physics",
      duration: "6 Weeks (24 Lessons)",
      progress: 30,
      status: "Upcoming",
      badgeClass: "badge-purple",
      standards: "NGSS.MS-PS2-1 • MS-PS2-2",
      bigIdea: "Why do objects move, accelerate, or remain at rest in balanced friction environments?",
      assessment: "Egg-Drop Kinetic Energy Absorber Prototype & Technical Report"
    },
    {
      id: "unit-4",
      title: "Unit 4: Biodiversity & Ecological Equilibria",
      subject: "Grade 6 & 7 Environmental Science",
      duration: "4 Weeks (16 Lessons)",
      progress: 0,
      status: "Planned",
      badgeClass: "badge-default",
      standards: "NGSS.MS-LS2-1 • MS-LS2-4",
      bigIdea: "How does human activity disturb native food webs and habitat resilience?",
      assessment: "Watershed Ecosystem Impact Proposal & Public Policy Letter"
    }
  ];

  // Helper storage functions
  function getData(key, def) {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(def));
      return def;
    }
    try { return JSON.parse(raw); } catch (e) { return def; }
  }

  function saveData(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-circle-info'}"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // View Switcher for Daily vs Weekly inside Tab 1
  window.switchPlanDailyWeekly = function (mode) {
    const dailySec = document.getElementById('dailyRunSheetSection');
    const weeklySec = document.getElementById('weeklyMatrixSection');
    const btnDaily = document.getElementById('btnToggleDailyView');
    const btnWeekly = document.getElementById('btnToggleWeeklyView');

    if (mode === 'weekly') {
      if (dailySec) dailySec.style.display = 'none';
      if (weeklySec) weeklySec.style.display = 'block';
      if (btnDaily) {
        btnDaily.classList.remove('active');
        btnDaily.style.background = 'transparent';
        btnDaily.style.color = 'var(--text-muted)';
        btnDaily.style.boxShadow = 'none';
      }
      if (btnWeekly) {
        btnWeekly.classList.add('active');
        btnWeekly.style.background = 'var(--bg-card)';
        btnWeekly.style.color = 'var(--text-main)';
        btnWeekly.style.boxShadow = 'var(--shadow-xs)';
      }
    } else {
      if (dailySec) dailySec.style.display = 'block';
      if (weeklySec) weeklySec.style.display = 'none';
      if (btnDaily) {
        btnDaily.classList.add('active');
        btnDaily.style.background = 'var(--bg-card)';
        btnDaily.style.color = 'var(--text-main)';
        btnDaily.style.boxShadow = 'var(--shadow-xs)';
      }
      if (btnWeekly) {
        btnWeekly.classList.remove('active');
        btnWeekly.style.background = 'transparent';
        btnWeekly.style.color = 'var(--text-muted)';
        btnWeekly.style.boxShadow = 'none';
      }
      renderDailyPlanner();
    }
  };

  // Master Planning Tab Switcher (Consolidated 4 Single-Row Tabs)
  function switchPlanningTab(tabId) {
    if (!tabId) return;

    // Alias map for 12 legacy tabs to 4 consolidated tabs
    const aliasMap = {
      'tabPlanDaily': 'tabPlanDaily',
      'tabPlanWeekly': 'tabPlanDaily',
      'tabPlanCalendar': 'tabPlanCalendar',
      'tabPlanMonthly': 'tabPlanCalendar',
      'tabPlanYear': 'tabPlanCalendar',
      'tabPlanYearly': 'tabPlanCalendar',
      'tabPlanPacing': 'tabPlanCalendar',
      'tabPlanLesson': 'tabPlanLesson',
      'tabPlanTemplates': 'tabPlanLesson',
      'tabPlanUnit': 'tabPlanLesson',
      'tabPlanSubstitute': 'tabPlanSubstitute',
      'tabPlanReflection': 'tabPlanSubstitute',
      'tabPlanReschedule': 'tabPlanSubstitute'
    };

    const resolvedTab = aliasMap[tabId] || tabId;

    // 1. Update Sub-Tabs Bar buttons
    document.querySelectorAll('#planningSubTabsBar .ws-tab').forEach(btn => {
      if (btn.getAttribute('data-tab') === resolvedTab) {
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Update Sidebar sub-items
    document.querySelectorAll('.nav-group[data-group="planning"] .nav-sub-item').forEach(item => {
      if (item.getAttribute('data-target-plan-tab') === resolvedTab) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Update Panels visibility
    document.querySelectorAll('.planning-tab-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    const panelMap = {
      'tabPlanDaily': 'panelPlanDaily',
      'tabPlanCalendar': 'panelPlanCalendar',
      'tabPlanLesson': 'panelPlanLesson',
      'tabPlanSubstitute': 'panelPlanSubstitute'
    };

    const targetPanelId = panelMap[resolvedTab] || resolvedTab;
    const target = document.getElementById(targetPanelId);
    if (target) {
      target.classList.add('active');
    }

    // 4. Trigger panel specific renders & sub-section auto-scroll
    if (resolvedTab === 'tabPlanDaily') {
      if (tabId === 'tabPlanWeekly') {
        window.switchPlanDailyWeekly('weekly');
      } else {
        window.switchPlanDailyWeekly('daily');
      }
      renderDailyPlanner();
    } else if (resolvedTab === 'tabPlanCalendar') {
      renderMonthlyCalendar(currentCalendarMonth, currentCalendarYear);
      renderYearArchitecture();
      renderScopeRoadmap();
      renderPacingStandards();
      if (tabId === 'tabPlanYear' || tabId === 'tabPlanYearly') {
        const yearSec = document.getElementById('yearScopeSection');
        if (yearSec) yearSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tabId === 'tabPlanPacing') {
        const paceSec = document.getElementById('pacingStandardsSection');
        if (paceSec) paceSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (resolvedTab === 'tabPlanLesson') {
      renderTemplateLibrary();
      renderSavedLessonsArchive();
      renderUnitPlanner();
      if (tabId === 'tabPlanTemplates') {
        const tmplSec = document.getElementById('templatesLibrarySection');
        if (tmplSec) tmplSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tabId === 'tabPlanUnit') {
        const unitSec = document.getElementById('unitPlannerSection');
        if (unitSec) unitSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (resolvedTab === 'tabPlanSubstitute') {
      renderLessonReflection();
      if (tabId === 'tabPlanReflection') {
        const reflSec = document.getElementById('reflectionSection');
        if (reflSec) reflSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tabId === 'tabPlanReschedule') {
        const reschedSec = document.getElementById('reschedulingSection');
        if (reschedSec) reschedSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }


  // Helper: jump to next school day (advances Sunday to Monday, etc.)
  window.jumpToNextSchoolDay = function () {
    const day = currentPlanDate.getDay();
    if (day === 0) { // Sunday -> advance 1 day to Monday
      currentPlanDate.setDate(currentPlanDate.getDate() + 1);
    } else if (day === 6) { // Saturday -> advance 2 days to Monday
      currentPlanDate.setDate(currentPlanDate.getDate() + 2);
    } else {
      currentPlanDate.setDate(currentPlanDate.getDate() + 1);
    }
    renderDailyPlanner();
  };

  // Helper: jump to timetable setup in School Setup tab
  window.navigateToTimetableSetup = function (dayName) {
    window.location.hash = '#school-setup';
    setTimeout(() => {
      if (typeof window.switchSchoolTab === 'function') {
        window.switchSchoolTab('tabBell');
      }
    }, 120);
  };

  // Curated Pedagogical Knowledge base for timetable class enrichment
  const SUBJECT_PEDAGOGY_MAP = {
    "math 1": {
      subject: "Mathematics 1",
      topic: "Linear Equations & Fundamentals",
      targetClass: "Grade 5 – Maple",
      objective: "Students will be able to isolate variables using inverse operations with 85% mastery.",
      materials: "Algebra tiles, student dry-erase boards, workbook p. 42.",
      homework: "Workbook p. 42 #1–15 (Due Thursday)"
    },
    "algebra & geometry": {
      subject: "Algebra & Geometry",
      topic: "Solving Two-Step Linear Equations & Angle Proofs",
      targetClass: "Grade 5 – Maple",
      objective: "Students will be able to isolate variables using inverse operations with 85% mastery.",
      materials: "Algebra tiles, student dry-erase boards, workbook p. 42.",
      homework: "Workbook p. 42 #1–15 (Due Thursday)"
    },
    "algebra": {
      subject: "Algebra II",
      topic: "Fractions & Decimal Rational Conversions",
      targetClass: "Grade 5 – Cedar",
      objective: "Convert repeating decimals into simplified fractional forms using algebraic proofs.",
      materials: "Graphing calculators, conversion chart handouts.",
      homework: "Chapter 3 Review Set B"
    },
    "math": {
      subject: "Mathematics",
      topic: "Solving Linear Equations & Word Problems",
      targetClass: "Grade 5 – Maple",
      objective: "Students will be able to isolate variables using inverse operations with 85% mastery.",
      materials: "Algebra tiles, student dry-erase boards, workbook p. 42.",
      homework: "Workbook p. 42 #1–15 (Due Thursday)"
    },
    "biology lab": {
      subject: "General Science: Biology",
      topic: "Cellular Mitosis & Microscopic Cell Division",
      targetClass: "Grade 6 – Orion",
      objective: "Identify and diagram the 4 primary stages of mitosis under a compound microscope.",
      materials: "Prepared onion root tip slides, compound microscopes, lab observation journals.",
      homework: "Mitosis diagram coloring sheet & questions"
    },
    "biology": {
      subject: "General Science: Biology",
      topic: "Cellular Mitosis & Microscopic Cell Division",
      targetClass: "Grade 6 – Orion",
      objective: "Identify and diagram the 4 primary stages of mitosis under a compound microscope.",
      materials: "Prepared onion root tip slides, compound microscopes, lab observation journals.",
      homework: "Mitosis diagram coloring sheet & questions"
    },
    "science": {
      subject: "General Science",
      topic: "Scientific Method & Empirical Observation",
      targetClass: "Grade 6 – Orion",
      objective: "Formulate testable hypotheses and record quantitative data with lab precision.",
      materials: "Observation journals, specimen trays, safety glasses.",
      homework: "Observation analysis sheet"
    },
    "computer programming": {
      subject: "STEM & Robotics",
      topic: "Ultrasonic Distance Sensor Calibration & C++ Logic",
      targetClass: "Grade 7 – Aurora",
      objective: "Calibrate HC-SR04 sonar sensors using Arduino C++ and plot real-time distance metrics.",
      materials: "Arduino Uno kits, USB cables, obstacle boards.",
      homework: "Sensor code debugging worksheet"
    },
    "ap chemistry": {
      subject: "AP Chemistry",
      topic: "Stoichiometry & Chemical Equilibrium Rates",
      targetClass: "Grade 7 – Orion",
      objective: "Calculate molar ratios and predict yield percentages for acid-base reactions.",
      materials: "Titration flasks, pH indicator strips, safety goggles.",
      homework: "Practice Problem Set #3"
    },
    "chemistry": {
      subject: "Chemistry",
      topic: "Periodic Trends & Molecular Bonding",
      targetClass: "Grade 7 – Orion",
      objective: "Explain valence electron configurations and draw Lewis dot structures.",
      materials: "Molecular model kits, periodic tables.",
      homework: "Lewis structure problem set"
    },
    "world history": {
      subject: "World History",
      topic: "Ancient Civilizations & Trade Networks",
      targetClass: "Grade 6 – Atlas",
      objective: "Analyze the economic impact of the Silk Road on cultural exchange.",
      materials: "Historical atlases, primary source excerpts.",
      homework: "Source Analysis Worksheet"
    },
    "history": {
      subject: "World History",
      topic: "Historical Analysis & Primary Document Proofs",
      targetClass: "Grade 6 – Atlas",
      objective: "Evaluate historical sources for bias and historical context.",
      materials: "Primary document handouts, highlighter pens.",
      homework: "Document analysis reflection"
    },
    "physical education": {
      subject: "Physical Education",
      topic: "Cardiorespiratory Endurance & Circuit Training",
      targetClass: "All Grades",
      objective: "Participate in 40 minutes of moderate-to-vigorous physical activity and record target heart rate.",
      materials: "Cones, stopwatches, fitness logs.",
      homework: "Active minutes log signature"
    }
  };

  // Bell standard timings lookup
  const BELL_PERIOD_TIMES = {
    1: "08:00 AM – 08:50 AM",
    2: "08:55 AM – 09:45 AM",
    3: "09:50 AM – 10:40 AM",
    4: "11:05 AM – 11:55 AM",
    5: "01:00 PM – 01:50 PM",
    6: "01:55 PM – 02:45 PM"
  };

  function enrichTimetableSlot(slot, index, totalSlots) {
    const rawPeriod = slot.period || `Period ${index + 1}`;
    const matchNum = rawPeriod.match(/Period\s*(\d+)/i);
    const pNum = matchNum ? parseInt(matchNum[1], 10) : (index + 1);
    const periodLabel = `Period ${pNum}`;

    let timeStr = BELL_PERIOD_TIMES[pNum];
    if (!timeStr) {
      const parenMatch = rawPeriod.match(/\(([^)]+)\)/);
      timeStr = parenMatch ? `${parenMatch[1]} – In Session` : "08:00 AM – 08:50 AM";
    }

    const titleLower = (slot.title || '').toLowerCase().trim();

    // 1. Check if user has a saved lesson plan matching this slot title or subject
    const savedLessons = (typeof getSavedLessons === 'function') ? getSavedLessons() : [];
    const matchedLesson = savedLessons.find(l => {
      const lTitle = (l.title || '').toLowerCase();
      const lSubj = (l.subject || '').toLowerCase();
      return lTitle.includes(titleLower) || titleLower.includes(lTitle) || lSubj.includes(titleLower);
    });

    let subject = slot.title || 'Instructional Block';
    let topic = 'Core Skills & Guided Mastery';
    let targetClass = 'Grade 5 – Maple';
    let objective = 'Students will be able to master foundational objectives with 85% accuracy on the formative check.';
    let materials = 'Course workbook, interactive notebooks, dry-erase boards.';
    let homework = 'Review practice exercises & lesson notes.';

    if (matchedLesson) {
      subject = matchedLesson.subject || slot.title;
      topic = matchedLesson.title || topic;
      targetClass = matchedLesson.targetClass || targetClass;
      objective = matchedLesson.objective || objective;
      if (matchedLesson.phase1) materials = 'Manipulatives, guided notes, student practice sheets.';
      if (matchedLesson.exitTicket) homework = 'Exit ticket follow-up & homework sheet.';
    } else {
      // 2. Check pedagogy knowledge base
      const matchedKey = Object.keys(SUBJECT_PEDAGOGY_MAP).find(k => titleLower.includes(k));
      if (matchedKey) {
        const p = SUBJECT_PEDAGOGY_MAP[matchedKey];
        subject = p.subject;
        topic = p.topic;
        targetClass = p.targetClass;
        objective = p.objective;
        materials = p.materials;
        homework = p.homework;
      } else {
        topic = `${slot.title} Curriculum Unit`;
      }
    }

    // Status assignment based on sequence
    let status = 'Upcoming';
    let statusClass = 'badge-purple';
    if (index === 0) {
      status = 'Completed';
      statusClass = 'badge-success';
    } else if (index === 1) {
      status = 'In Progress';
      statusClass = 'badge-teal';
    }

    return {
      id: slot.id || `slot-${index}`,
      pNum: pNum,
      period: periodLabel,
      time: timeStr,
      subject: subject,
      topic: topic,
      class: targetClass,
      room: slot.room || 'Room 101',
      objective: objective,
      materials: materials,
      homework: homework,
      status: status,
      statusClass: statusClass,
      isBreak: false
    };
  }

  // 1. Render Daily Planner (Dynamic Day-of-Week & Timetable Synced)
  function renderDailyPlanner() {
    const list = document.getElementById('dailyTimelineContainer');
    if (!list) return;

    // Date picker navigation
    const dateLabel = document.getElementById('dailyDateIndicator');
    if (dateLabel) {
      const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
      dateLabel.textContent = currentPlanDate.toLocaleDateString('en-US', options);
    }

    const dayOfWeek = currentPlanDate.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDayName = dayNames[dayOfWeek];
    const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);

    const cycleBadge = document.getElementById('dailyCycleDayBadge');
    const blocksBadge = document.getElementById('dailyTeachingBlocksBadge');
    const dutyBadge = document.getElementById('dailyDutyBadge');

    // =========================================================================
    // CASE A: SUNDAY & SATURDAY (WEEKEND BREAK - RESTFUL & NON-INSTRUCTIONAL)
    // =========================================================================
    if (isWeekend) {
      if (cycleBadge) {
        cycleBadge.className = 'badge-pill';
        cycleBadge.style.background = 'rgba(100, 116, 139, 0.12)';
        cycleBadge.style.color = 'var(--text-muted)';
        cycleBadge.innerHTML = '<i class="fa-solid fa-mug-hot"></i> Weekend Break';
      }
      if (blocksBadge) {
        blocksBadge.className = 'badge-pill';
        blocksBadge.style.background = 'rgba(100, 116, 139, 0.12)';
        blocksBadge.style.color = 'var(--text-muted)';
        blocksBadge.innerHTML = '<i class="fa-solid fa-calendar-xmark"></i> 0 Teaching Blocks';
      }
      if (dutyBadge) {
        dutyBadge.className = 'badge-pill';
        dutyBadge.style.background = 'rgba(100, 116, 139, 0.12)';
        dutyBadge.style.color = 'var(--text-muted)';
        dutyBadge.innerHTML = '<i class="fa-solid fa-shield-halved"></i> No Duties';
      }

      list.innerHTML = `
        <div class="card" style="padding:48px 24px; text-align:center; border:2px dashed var(--border-subtle); border-radius:16px; background:linear-gradient(180deg, var(--bg-card) 0%, var(--bg-card-subtle) 100%);">
          <div style="width:72px; height:72px; border-radius:50%; background:rgba(16, 185, 129, 0.12); color:var(--color-teal); display:inline-flex; align-items:center; justify-content:center; font-size:2rem; margin-bottom:16px; box-shadow:var(--shadow-sm);">
            <i class="fa-solid fa-mug-saucer"></i>
          </div>
          <h3 style="font-size:1.35rem; font-weight:800; color:var(--text-main); margin:0 0 8px 0;">Weekend Non-Instructional Day</h3>
          <p style="font-size:0.92rem; color:var(--text-muted); max-width:480px; margin:0 auto 22px auto; line-height:1.6;">
            There are no instructional teaching blocks or supervision duties scheduled for <strong>${currentDayName}</strong>. Enjoy your rest day, recharge, or review next week's curriculum pacing!
          </p>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <button class="btn-primary" onclick="window.jumpToNextSchoolDay()" style="padding:10px 20px; font-weight:700; font-size:0.88rem;">
              <i class="fa-solid fa-calendar-arrow-down" style="margin-right:8px;"></i> Jump to Monday Schedule
            </button>
            <button class="btn-secondary" onclick="window.switchPlanningTab('tabPlanLesson')" style="padding:10px 20px; font-weight:600; font-size:0.88rem;">
              <i class="fa-solid fa-book-sparkles" style="margin-right:8px;"></i> Open Lesson Plan Builder
            </button>
          </div>
        </div>
      `;

      renderDailyChecklist();
      renderDailyAccommodations();
      return;
    }

    // =========================================================================
    // CASE B: WEEKDAY (MONDAY - FRIDAY) SYNCED WITH BELL & TIMETABLE MATRIX
    // =========================================================================
    if (cycleBadge) {
      cycleBadge.className = 'badge-pill badge-teal';
      cycleBadge.style.background = '';
      cycleBadge.style.color = '';
      cycleBadge.innerHTML = `<i class="fa-solid fa-repeat"></i> Cycle Day ${dayOfWeek}`;
    }

    // Fetch live timetable data from School Setup
    const isWeekB = (typeof window.getIsWeekBActive === 'function') ? window.getIsWeekBActive() : false;
    const activeWeekKey = isWeekB ? 'weekB' : 'weekA';
    let weekData = null;
    if (typeof window.getWeekABData === 'function') {
      weekData = window.getWeekABData();
    } else {
      try {
        const raw = localStorage.getItem('editnook_teacher_os_week_ab');
        if (raw) weekData = JSON.parse(raw);
      } catch (e) {}
    }

    const rawDaySlots = (weekData && weekData[activeWeekKey] && Array.isArray(weekData[activeWeekKey][currentDayName]))
      ? weekData[activeWeekKey][currentDayName]
      : [];

    // If day has 0 slots configured in Timetable
    if (rawDaySlots.length === 0) {
      if (blocksBadge) {
        blocksBadge.className = 'badge-pill';
        blocksBadge.style.background = 'rgba(100, 116, 139, 0.12)';
        blocksBadge.style.color = 'var(--text-muted)';
        blocksBadge.innerHTML = '<i class="fa-solid fa-calendar-xmark"></i> 0 Teaching Blocks';
      }
      if (dutyBadge) {
        dutyBadge.className = 'badge-pill badge-warning';
        dutyBadge.style.background = '';
        dutyBadge.style.color = '';
        dutyBadge.innerHTML = '<i class="fa-solid fa-shield-halved"></i> 1 Yard Duty';
      }

      list.innerHTML = `
        <div class="card" style="padding:38px 20px; text-align:center; border:2px dashed var(--border-subtle); border-radius:14px; background:var(--bg-card);">
          <div style="font-size:2.2rem; color:var(--text-muted); margin-bottom:12px;"><i class="fa-solid fa-calendar-plus"></i></div>
          <h4 style="font-size:1.1rem; font-weight:700; color:var(--text-main); margin:0 0 6px 0;">No Classes Scheduled for ${currentDayName}</h4>
          <p style="font-size:0.86rem; color:var(--text-muted); max-width:440px; margin:0 auto 18px auto; line-height:1.5;">
            Your Bell & Timetable matrix currently has no class periods assigned to ${currentDayName} (${activeWeekKey === 'weekB' ? 'Week B' : 'Week A'}).
          </p>
          <button class="btn-primary" onclick="window.navigateToTimetableSetup('${currentDayName}')" style="padding:8px 18px; font-size:0.85rem; font-weight:700;">
            <i class="fa-solid fa-plus" style="margin-right:6px;"></i> Configure ${currentDayName} Classes in Timetable
          </button>
        </div>
      `;

      renderDailyChecklist();
      renderDailyAccommodations();
      return;
    }

    // Day has slots
    const teachingCount = rawDaySlots.length;
    if (blocksBadge) {
      blocksBadge.className = 'badge-pill badge-purple';
      blocksBadge.style.background = '';
      blocksBadge.style.color = '';
      blocksBadge.innerHTML = `<i class="fa-solid fa-chalkboard-user"></i> ${teachingCount} Teaching Block${teachingCount === 1 ? '' : 's'}`;
    }
    if (dutyBadge) {
      dutyBadge.className = 'badge-pill badge-warning';
      dutyBadge.style.background = '';
      dutyBadge.style.color = '';
      dutyBadge.innerHTML = '<i class="fa-solid fa-shield-halved"></i> 1 Yard Duty';
    }

    // Enrich timetable slots
    const enrichedSlots = rawDaySlots.map((s, idx) => enrichTimetableSlot(s, idx, teachingCount));

    // Combine with Recess & Lunch breaks if teaching blocks span
    const timelineItems = [];
    const hasMorning = enrichedSlots.some(s => s.pNum <= 3);

    let recessInserted = false;
    let lunchInserted = false;

    enrichedSlots.forEach((slot) => {
      // If we are reaching or passing period 4 and morning periods exist, insert Recess before period 4
      if (hasMorning && slot.pNum >= 4 && !recessInserted) {
        timelineItems.push({
          id: "dp-recess",
          period: "Recess",
          time: "10:40 AM – 11:00 AM",
          subject: "Morning Recess / Courtyard Supervision",
          class: "All Grades",
          room: "Main Courtyard",
          topic: "Student Wellness & Playground Supervision",
          objective: "Ensure playground safety and student transition supervision.",
          materials: "Duty whistle & first-aid kit.",
          homework: "",
          status: "Duty Assigned",
          statusClass: "badge-warning",
          isBreak: true
        });
        recessInserted = true;
      }

      // If we are reaching period 5 and period 4 exists, insert Lunch before period 5
      if (slot.pNum >= 5 && !lunchInserted) {
        if (!recessInserted && hasMorning) {
          timelineItems.push({
            id: "dp-recess",
            period: "Recess",
            time: "10:40 AM – 11:00 AM",
            subject: "Morning Recess / Courtyard Supervision",
            class: "All Grades",
            room: "Main Courtyard",
            topic: "Student Wellness & Playground Supervision",
            objective: "Ensure playground safety and student transition supervision.",
            materials: "Duty whistle & first-aid kit.",
            homework: "",
            status: "Duty Assigned",
            statusClass: "badge-warning",
            isBreak: true
          });
          recessInserted = true;
        }
        timelineItems.push({
          id: "dp-lunch",
          period: "Lunch",
          time: "12:00 PM – 12:50 PM",
          subject: "Teacher Lunch & Team Department Check-in",
          class: "Staff",
          room: "Faculty Lounge",
          topic: "Department Alignment & Mid-day Break",
          objective: "Review STEM science fair judging rubric with department chairs.",
          materials: "",
          homework: "",
          status: "Scheduled",
          statusClass: "badge-default",
          isBreak: true
        });
        lunchInserted = true;
      }

      timelineItems.push(slot);
    });

    list.innerHTML = timelineItems.map(p => `
      <div class="daily-period-card ${p.isBreak ? 'break-card' : ''} ${p.status === 'Completed' ? 'completed' : ''}">
        <div class="daily-period-header">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="daily-period-time"><i class="fa-regular fa-clock" style="color:var(--color-teal); margin-right:4px;"></i>${p.time}</span>
            <span class="badge-pill" style="font-size:0.75rem; background:rgba(0,0,0,0.06);">${p.period}</span>
          </div>
          <div class="daily-period-meta-badge">
            <span class="badge-pill ${p.statusClass}">${p.status}</span>
            <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);"><i class="fa-solid fa-location-dot"></i> ${p.room}</span>
          </div>
        </div>

        <div class="daily-period-title">${p.subject}: ${p.topic}</div>
        <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:6px;">Target Class: <strong>${p.class}</strong></div>

        ${p.objective ? `
          <div class="daily-objective-box">
            <strong style="color:var(--color-teal);"><i class="fa-solid fa-bullseye"></i> Learning Objective (SWBAT):</strong> ${p.objective}
          </div>
        ` : ''}

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:10px; font-size:0.8rem;">
          <div>
            ${p.materials ? `<span><i class="fa-solid fa-toolbox" style="color:var(--color-purple); margin-right:4px;"></i><strong>Materials:</strong> ${p.materials}</span>` : ''}
          </div>
          <div>
            ${p.homework ? `<span class="badge-pill badge-warning" style="font-size:0.75rem;"><i class="fa-solid fa-book-open"></i> HW: ${p.homework}</span>` : ''}
          </div>
        </div>
      </div>
    `).join('');

    renderDailyChecklist();
    renderDailyAccommodations();
  }

  // ==========================================================================
  // DAILY TEACHER CHECKLIST ENGINE (INTERACTIVE & PERSISTENT)
  // ==========================================================================
  const CHECKLIST_STORAGE_KEY = 'editnook_teacher_os_daily_checklist';
  const DEFAULT_CHECKLIST = [
    { id: 'chk-1', text: 'Calibrate lab microscopes for Period 2', done: true },
    { id: 'chk-2', text: 'Print Unit 2 Algebra tiles worksheets', done: true },
    { id: 'chk-3', text: 'Supervise morning playground duty (Recess)', done: true },
    { id: 'chk-4', text: "Call Lucas Miller's guardian regarding science fair kit", done: false },
    { id: 'chk-5', text: 'Finalize Grade 6 midterm grading conference sheets', done: false }
  ];

  function getDailyChecklist() {
    return getData(CHECKLIST_STORAGE_KEY, DEFAULT_CHECKLIST);
  }

  function saveDailyChecklist(list) {
    saveData(CHECKLIST_STORAGE_KEY, list);
  }

  function renderDailyChecklist() {
    const container = document.getElementById('dailyChecklistContainer');
    if (!container) return;

    const list = getDailyChecklist();
    const doneCount = list.filter(i => i.done).length;

    const badge = document.getElementById('badgeChecklistProgress');
    if (badge) {
      badge.textContent = `${doneCount} of ${list.length} Done`;
      badge.className = doneCount === list.length ? 'badge-pill badge-success' : 'badge-pill badge-teal';
    }

    if (list.length === 0) {
      container.innerHTML = `<div style="font-size:0.8rem; color:var(--text-muted); font-style:italic; padding:6px 0;">No tasks for today. Add one below!</div>`;
      return;
    }

    container.innerHTML = list.map(item => `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:3px 0;" class="checklist-item-row" id="row-${item.id}">
        <label style="display:flex; align-items:center; gap:8px; cursor:pointer; flex:1; margin:0;">
          <input type="checkbox" ${item.done ? 'checked' : ''} onchange="window.toggleChecklistItem('${item.id}')" style="accent-color:var(--color-teal); width:16px; height:16px; cursor:pointer;">
          <span style="${item.done ? 'text-decoration:line-through; color:var(--text-muted); opacity:0.75;' : 'font-weight:600; color:var(--text-main);'} transition:all 0.2s ease;">
            ${item.text}
          </span>
        </label>
        <button type="button" onclick="window.deleteChecklistItem('${item.id}')" style="background:none; border:none; color:var(--text-subtle); cursor:pointer; padding:2px 6px; font-size:0.75rem;" title="Delete task">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `).join('');
  }

  window.toggleChecklistItem = function (id) {
    const list = getDailyChecklist();
    const item = list.find(i => i.id === id);
    if (item) {
      item.done = !item.done;
      saveDailyChecklist(list);
      renderDailyChecklist();
    }
  };

  window.addDailyChecklistItem = function () {
    const input = document.getElementById('inputNewChecklistItem');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    const list = getDailyChecklist();
    list.push({
      id: 'chk-' + Date.now(),
      text: text,
      done: false
    });
    saveDailyChecklist(list);
    input.value = '';
    renderDailyChecklist();
    showToast(`Task added: "${text}"`, 'success');
  };

  window.deleteChecklistItem = function (id) {
    let list = getDailyChecklist();
    list = list.filter(i => i.id !== id);
    saveDailyChecklist(list);
    renderDailyChecklist();
    showToast('Task removed from checklist.', 'info');
  };

  // ==========================================================================
  // TODAY'S KEY ACCOMMODATIONS ENGINE (EDITABLE & PERSISTENT)
  // ==========================================================================
  const ACCOMMODATIONS_STORAGE_KEY = 'editnook_teacher_os_daily_accommodations';
  const DEFAULT_DAILY_ACCOMMODATIONS = "Mason Miller (Diabetes): Check blood sugar if requested before Recess. Lucas Davis (Eczema): Latex-free gloves prepared in Lab 301.";

  function getDailyAccommodations() {
    return getData(ACCOMMODATIONS_STORAGE_KEY, DEFAULT_DAILY_ACCOMMODATIONS);
  }

  function renderDailyAccommodations() {
    const display = document.getElementById('displayDailyAccommodations');
    if (!display) return;
    const note = getDailyAccommodations();
    display.textContent = note;
  }

  window.toggleEditDailyAccommodations = function () {
    const display = document.getElementById('displayDailyAccommodations');
    const editContainer = document.getElementById('editDailyAccommodationsContainer');
    const textarea = document.getElementById('textareaDailyAccommodations');
    const editBtn = document.getElementById('btnEditDailyAccommodations');

    if (!display || !editContainer || !textarea) return;

    if (editContainer.style.display === 'none' || editContainer.style.display === '') {
      textarea.value = getDailyAccommodations();
      display.style.display = 'none';
      editContainer.style.display = 'block';
      if (editBtn) editBtn.style.display = 'none';
      textarea.focus();
    }
  };

  window.cancelEditDailyAccommodations = function () {
    const display = document.getElementById('displayDailyAccommodations');
    const editContainer = document.getElementById('editDailyAccommodationsContainer');
    const editBtn = document.getElementById('btnEditDailyAccommodations');

    if (display) display.style.display = 'block';
    if (editContainer) editContainer.style.display = 'none';
    if (editBtn) editBtn.style.display = 'inline-block';
  };

  window.saveDailyAccommodations = function () {
    const textarea = document.getElementById('textareaDailyAccommodations');
    if (!textarea) return;
    const newText = textarea.value.trim();
    if (!newText) {
      showToast('Accommodation note cannot be empty.', 'error');
      return;
    }
    saveData(ACCOMMODATIONS_STORAGE_KEY, newText);
    renderDailyAccommodations();
    window.cancelEditDailyAccommodations();
    showToast("Today's Key Accommodations note updated!", "success");
  };

  // 2. Render Weekly Planner
  function renderWeeklyPlanner() {
    // Handled in HTML table with dynamic controls
  }

  // ==========================================================================
  // 3. INTERACTIVE & PERSISTENT MONTHLY CALENDAR ENGINE
  // ==========================================================================
  const CALENDAR_EVENTS_KEY = 'editnook_teacher_os_calendar_events';
  const DEFAULT_CALENDAR_EVENTS = {
    "2025-11-05": [
      { id: "cal-1", title: "Algebra Quiz", category: "Quizzes", badgeClass: "badge-teal", note: "Ch 4 Linear Systems" }
    ],
    "2025-11-11": [
      { id: "cal-2", title: "STEM Fair", category: "STEM Events", badgeClass: "badge-golden", note: "Main Auditorium Robotics" }
    ],
    "2025-11-14": [
      { id: "cal-3", title: "PTC Half-Day", category: "School Events", badgeClass: "badge-purple", note: "Parent-Teacher Conferences" }
    ],
    "2025-11-20": [
      { id: "cal-4", title: "Unit 2 Exam", category: "Exams", badgeClass: "badge-danger", note: "Midterm Evaluation" }
    ],
    "2025-11-25": [
      { id: "cal-5", title: "Term 2 Starts", category: "School Events", badgeClass: "badge-teal", note: "Second Quarter Kickoff" }
    ],
    "2025-11-27": [
      { id: "cal-6", title: "Thanksgiving", category: "Holidays", badgeClass: "badge-warning", note: "School Holiday" }
    ],
    "2025-11-28": [
      { id: "cal-7", title: "School Closed", category: "Holidays", badgeClass: "badge-warning", note: "Thanksgiving Break" }
    ],
    "2025-12-15": [
      { id: "cal-8", title: "Winter Unit Review", category: "Quizzes", badgeClass: "badge-teal", note: "End of Term Review" }
    ],
    "2025-12-19": [
      { id: "cal-9", title: "Holiday Assembly", category: "STEM Events", badgeClass: "badge-golden", note: "Auditorium Performance" }
    ],
    "2025-12-22": [
      { id: "cal-10", title: "Winter Break Starts", category: "Holidays", badgeClass: "badge-warning", note: "School Closed" }
    ]
  };

  function getCalendarEvents() {
    const raw = localStorage.getItem(CALENDAR_EVENTS_KEY);
    if (!raw) {
      localStorage.setItem(CALENDAR_EVENTS_KEY, JSON.stringify(DEFAULT_CALENDAR_EVENTS));
      return DEFAULT_CALENDAR_EVENTS;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return DEFAULT_CALENDAR_EVENTS;
    }
  }

  function saveCalendarEvents(data) {
    localStorage.setItem(CALENDAR_EVENTS_KEY, JSON.stringify(data));
    renderMonthlyCalendar(currentCalendarMonth, currentCalendarYear);
  }

  function formatCalendarDateKey(year, monthIndex, day) {
    const m = String(monthIndex + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  }

  // Render Monthly Calendar (Dynamic, Month-Aware & Persisted)
  function renderMonthlyCalendar(month, year) {
    const grid = document.getElementById('calendarDaysGrid');
    const title = document.getElementById('calendarMonthTitle');
    if (!grid) return;

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    if (title) title.textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay(); // Day of week (0-6)
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const allEvents = getCalendarEvents();

    let cellsHtml = '';

    // Previous month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      cellsHtml += `
        <div class="calendar-day-cell inactive-month">
          <span class="calendar-date-num">${daysInPrevMonth - i}</span>
        </div>
      `;
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = (day === 11 && month === 10 && year === 2025);
      const dateKey = formatCalendarDateKey(year, month, day);
      const dayEvents = Array.isArray(allEvents[dateKey]) ? allEvents[dateKey] : [];

      cellsHtml += `
        <div class="calendar-day-cell ${isToday ? 'today-cell' : ''}" 
             onclick="window.openCalendarDayModal(${day}, ${month}, ${year})" 
             style="cursor:pointer;" 
             title="Click to view, add, or edit events for ${monthNames[month]} ${day}, ${year}">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="calendar-date-num">${day}</span>
            <div style="display:flex; align-items:center; gap:4px;">
              ${isToday ? '<span class="badge-pill badge-teal" style="font-size:0.62rem; padding:1px 5px; font-weight:700;">Today</span>' : ''}
              <button type="button" class="cal-cell-add-btn" style="background:none; border:none; color:var(--text-subtle); cursor:pointer; padding:0 3px; font-size:0.8rem; font-weight:700; border-radius:4px;" title="Add event to this date" onclick="event.stopPropagation(); window.openCalendarDayModal(${day}, ${month}, ${year})">+</button>
            </div>
          </div>
          <div class="calendar-cell-events" style="display:flex; flex-direction:column; gap:2px; margin-top:4px;">
            ${dayEvents.map(e => `
              <div class="calendar-event-pill ${e.badgeClass || e.class || 'badge-teal'}" 
                   title="${e.title || e.text}${e.note ? ' - ' + e.note : ''}">
                ${e.title || e.text}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Remaining days to fill grid (35 or 42 cells)
    const totalCells = firstDay + daysInMonth;
    const remaining = totalCells <= 35 ? (35 - totalCells) : (42 - totalCells);
    for (let day = 1; day <= remaining; day++) {
      cellsHtml += `
        <div class="calendar-day-cell inactive-month">
          <span class="calendar-date-num">${day}</span>
        </div>
      `;
    }

    grid.innerHTML = cellsHtml;
  }

  // Open Modal directly from Top Button
  function openCalendarEventModal() {
    openCalendarDayModal(11, currentCalendarMonth, currentCalendarYear);
  }

  // Open Modal for a specific date
  function openCalendarDayModal(day, month, year) {
    const modal = document.getElementById('calendarEventModal');
    if (!modal) return;

    const dateKey = formatCalendarDateKey(year, month, day);
    const d = new Date(year, month, day);

    const activeDateKeyInput = document.getElementById('calActiveDateKey');
    const targetDateInput = document.getElementById('calInputTargetDate');
    const editEventIdInput = document.getElementById('calEditEventId');
    const modalTitle = document.getElementById('calModalTitle');
    const dateSubtitle = document.getElementById('calModalDateSubtitle');
    const dateDisplay = document.getElementById('calModalDateDisplay');
    const existingList = document.getElementById('calExistingEventsList');

    if (activeDateKeyInput) activeDateKeyInput.value = dateKey;
    if (targetDateInput) targetDateInput.value = dateKey;
    if (editEventIdInput) editEventIdInput.value = '';

    const dateStrFormatted = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const shortDateFormatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    if (modalTitle) modalTitle.textContent = `Calendar Management • ${shortDateFormatted}`;
    if (dateSubtitle) dateSubtitle.textContent = dateStrFormatted;
    if (dateDisplay) dateDisplay.textContent = shortDateFormatted;

    // Populate existing events list
    const allEvents = getCalendarEvents();
    const dayEvents = Array.isArray(allEvents[dateKey]) ? allEvents[dateKey] : [];

    if (existingList) {
      if (dayEvents.length === 0) {
        existingList.innerHTML = `<div style="font-size:0.82rem; color:var(--text-muted); font-style:italic; padding:6px 0;">No events scheduled for this date. Add one below!</div>`;
      } else {
        existingList.innerHTML = dayEvents.map(e => `
          <div style="display:flex; align-items:center; justify-content:space-between; padding:8px 12px; background:var(--bg-card); border-radius:8px; border:1px solid var(--border-light); gap:8px;">
            <div style="display:flex; align-items:center; gap:8px; flex:1; min-width:0;">
              <span class="badge-pill ${e.badgeClass || 'badge-teal'}" style="font-size:0.72rem; white-space:nowrap;">${e.category || 'Event'}</span>
              <span style="font-weight:700; color:var(--text-main); font-size:0.85rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${e.title || e.text}</span>
              ${e.note ? `<span style="font-size:0.75rem; color:var(--text-muted); white-space:nowrap;">(${e.note})</span>` : ''}
            </div>
            <div style="display:flex; gap:6px; flex-shrink:0;">
              <button type="button" class="btn-secondary" style="padding:4px 8px; font-size:0.75rem; cursor:pointer;" onclick="window.editCalendarEvent('${e.id}')" title="Edit this event"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="btn-secondary" style="padding:4px 8px; font-size:0.75rem; color:#ef4444; cursor:pointer;" onclick="window.deleteCalendarEvent('${e.id}')" title="Delete this event"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
        `).join('');
      }
    }

    // Reset Form to Add Mode
    resetCalendarForm();

    modal.classList.add('active');
  }

  // Handle Date Change inside Modal Datepicker
  function handleCalendarModalDateChange(newDateVal) {
    if (!newDateVal) return;
    const parts = newDateVal.split('-');
    if (parts.length === 3) {
      const yr = parseInt(parts[0], 10);
      const mo = parseInt(parts[1], 10) - 1; // 0-indexed
      const dy = parseInt(parts[2], 10);
      openCalendarDayModal(dy, mo, yr);
    }
  }

  // Handle Category Change -> Auto-select color
  function handleCalendarCategoryChange(cat) {
    const colorSelect = document.getElementById('calSelectBadgeColor');
    if (!colorSelect) return;
    const map = {
      'Quizzes': 'badge-teal',
      'Exams': 'badge-danger',
      'STEM Events': 'badge-golden',
      'Holidays': 'badge-warning',
      'School Events': 'badge-purple',
      'General Note': 'badge-default'
    };
    if (map[cat]) colorSelect.value = map[cat];
  }

  // Edit an event
  function editCalendarEvent(eventId) {
    const dateKey = document.getElementById('calActiveDateKey')?.value;
    if (!dateKey) return;

    const allEvents = getCalendarEvents();
    const dayEvents = Array.isArray(allEvents[dateKey]) ? allEvents[dateKey] : [];
    const target = dayEvents.find(e => e.id === eventId);
    if (!target) return;

    const editIdInput = document.getElementById('calEditEventId');
    const titleInput = document.getElementById('calInputEventTitle');
    const catSelect = document.getElementById('calSelectCategory');
    const colorSelect = document.getElementById('calSelectBadgeColor');
    const noteInput = document.getElementById('calInputEventNote');
    const header = document.getElementById('calFormHeader');
    const modeBadge = document.getElementById('calFormModeBadge');
    const saveBtn = document.getElementById('calBtnSaveEvent');
    const cancelBtn = document.getElementById('calBtnCancelEdit');

    if (editIdInput) editIdInput.value = target.id;
    if (titleInput) titleInput.value = target.title || target.text || '';
    if (catSelect) catSelect.value = target.category || 'Quizzes';
    if (colorSelect) colorSelect.value = target.badgeClass || 'badge-teal';
    if (noteInput) noteInput.value = target.note || '';

    if (header) header.innerHTML = `<i class="fa-solid fa-pen" style="color:var(--color-teal);"></i> Edit Event`;
    if (modeBadge) {
      modeBadge.textContent = 'Editing Mode';
      modeBadge.className = 'badge-pill badge-warning';
    }
    if (saveBtn) saveBtn.innerHTML = '<i class="fa-solid fa-check" style="margin-right:4px;"></i> Update Event';
    if (cancelBtn) cancelBtn.style.display = 'inline-block';

    if (titleInput) titleInput.focus();
  }

  // Cancel edit
  function cancelCalendarEdit() {
    resetCalendarForm();
  }

  function resetCalendarForm() {
    const editIdInput = document.getElementById('calEditEventId');
    const titleInput = document.getElementById('calInputEventTitle');
    const catSelect = document.getElementById('calSelectCategory');
    const colorSelect = document.getElementById('calSelectBadgeColor');
    const noteInput = document.getElementById('calInputEventNote');
    const header = document.getElementById('calFormHeader');
    const modeBadge = document.getElementById('calFormModeBadge');
    const saveBtn = document.getElementById('calBtnSaveEvent');
    const cancelBtn = document.getElementById('calBtnCancelEdit');

    if (editIdInput) editIdInput.value = '';
    if (titleInput) titleInput.value = '';
    if (catSelect) catSelect.value = 'Quizzes';
    if (colorSelect) colorSelect.value = 'badge-teal';
    if (noteInput) noteInput.value = '';

    if (header) header.innerHTML = `<i class="fa-solid fa-plus-circle" style="color:var(--color-teal);"></i> Add New Event`;
    if (modeBadge) {
      modeBadge.textContent = 'New Event';
      modeBadge.className = 'badge-pill badge-teal';
    }
    if (saveBtn) saveBtn.innerHTML = '<i class="fa-solid fa-floppy-disk" style="margin-right:4px;"></i> Save Event';
    if (cancelBtn) cancelBtn.style.display = 'none';
  }

  // Save Event from Modal
  function saveCalendarEventFromModal() {
    const dateKey = document.getElementById('calActiveDateKey')?.value;
    const title = document.getElementById('calInputEventTitle')?.value?.trim();
    const category = document.getElementById('calSelectCategory')?.value || 'Quizzes';
    const badgeClass = document.getElementById('calSelectBadgeColor')?.value || 'badge-teal';
    const note = document.getElementById('calInputEventNote')?.value?.trim() || '';
    const editId = document.getElementById('calEditEventId')?.value;

    if (!dateKey) {
      showToast("No active date selected.", "danger");
      return;
    }
    if (!title) {
      showToast("Please enter an event title.", "warning");
      document.getElementById('calInputEventTitle')?.focus();
      return;
    }

    const allEvents = getCalendarEvents();
    if (!Array.isArray(allEvents[dateKey])) {
      allEvents[dateKey] = [];
    }

    if (editId) {
      // Update
      const target = allEvents[dateKey].find(e => e.id === editId);
      if (target) {
        target.title = title;
        target.text = title;
        target.category = category;
        target.badgeClass = badgeClass;
        target.note = note;
        showToast(`Event "${title}" updated successfully!`, "success");
      }
    } else {
      // Create new
      allEvents[dateKey].push({
        id: 'cal-' + Date.now(),
        title: title,
        text: title,
        category: category,
        badgeClass: badgeClass,
        note: note
      });
      showToast(`Event "${title}" added to calendar!`, "success");
    }

    saveCalendarEvents(allEvents);

    // Refresh Modal view for this date
    const parts = dateKey.split('-');
    if (parts.length === 3) {
      openCalendarDayModal(parseInt(parts[2], 10), parseInt(parts[1], 10) - 1, parseInt(parts[0], 10));
    }
  }

  // Delete Event
  function deleteCalendarEvent(eventId) {
    const dateKey = document.getElementById('calActiveDateKey')?.value;
    if (!dateKey) return;

    const allEvents = getCalendarEvents();
    if (!Array.isArray(allEvents[dateKey])) return;

    allEvents[dateKey] = allEvents[dateKey].filter(e => e.id !== eventId);
    if (allEvents[dateKey].length === 0) {
      delete allEvents[dateKey];
    }

    saveCalendarEvents(allEvents);
    showToast("Event removed from calendar.", "info");

    const parts = dateKey.split('-');
    if (parts.length === 3) {
      openCalendarDayModal(parseInt(parts[2], 10), parseInt(parts[1], 10) - 1, parseInt(parts[0], 10));
    }
  }

  // ==========================================================================
  // ACADEMIC YEAR ARCHITECTURE & ROADMAP ENGINE (INTERACTIVE & PERSISTENT)
  // ==========================================================================
  const CURRICULUM_TERMS_KEY = 'editnook_teacher_os_curriculum_terms';
  const CURRICULUM_METRICS_KEY = 'editnook_teacher_os_curriculum_metrics';
  const SCOPE_ROADMAP_KEY = 'editnook_teacher_os_scope_roadmap';

  const DEFAULT_CURRICULUM_TERMS = [
    {
      id: "term-arc-1",
      name: "Term 1: Foundations & Systems",
      weeks: "10 Weeks",
      start: "Aug 15, 2025",
      end: "Oct 24, 2025",
      status: "Completed",
      badgeClass: "badge-success",
      focus: "Covered Linear equations basics, scientific method, and introductory coding variables.",
      progress: 100
    },
    {
      id: "term-arc-2",
      name: "Term 2: Cellular Life & Multi-Step Modeling",
      weeks: "10 Weeks",
      start: "Nov 03, 2025",
      end: "Jan 23, 2026",
      status: "Current Term",
      badgeClass: "badge-teal",
      focus: "Active focus: Mitosis microscopy, linear equations with fractions, ultrasonic Arduino robotics.",
      progress: 45
    },
    {
      id: "term-arc-3",
      name: "Term 3: Kinematics, Energy & Fractions",
      weeks: "9 Weeks",
      start: "Feb 02, 2026",
      end: "Apr 10, 2026",
      status: "Upcoming",
      badgeClass: "badge-purple",
      focus: "Planned focus: Newton's 3 Laws of motion, physics egg-drop design, and rational algebraic graphs.",
      progress: 0
    },
    {
      id: "term-arc-4",
      name: "Term 4: Ecology, Capstone & Finals",
      weeks: "9 Weeks",
      start: "Apr 20, 2026",
      end: "Jun 19, 2026",
      status: "Planned",
      badgeClass: "badge-default",
      focus: "Planned focus: Watershed ecosystems, end-of-year science symposium, and state standards review.",
      progress: 0
    }
  ];

  const DEFAULT_CURRICULUM_METRICS = {
    totalDays: 180,
    daysElapsed: 52,
    termStructure: "4 Quarters"
  };

  const DEFAULT_SCOPE_ROADMAP = [
    {
      id: "rm-1",
      month: "August",
      icon: "fa-regular fa-calendar",
      title: "Classroom Norms, Diagnostic Assessments & Pre-Algebra Review",
      desc: "Lab safety protocols, group work culture, baseline benchmark testing.",
      status: "Completed",
      badgeClass: "badge-success",
      isCurrent: false
    },
    {
      id: "rm-2",
      month: "September",
      icon: "fa-regular fa-calendar",
      title: "Linear Modeling, Ratios & Single-Cell Microbiology",
      desc: "Introductory slope-intercept form, microscope operations, cell membrane osmosis.",
      status: "Completed",
      badgeClass: "badge-success",
      isCurrent: false
    },
    {
      id: "rm-3",
      month: "October",
      icon: "fa-regular fa-calendar",
      title: "Two-Step Equations & Photosynthesis Energy Cycles",
      desc: "Algebra tiles modeling, plant chlorophyll chromatography, Q1 Term exams.",
      status: "Completed",
      badgeClass: "badge-success",
      isCurrent: false
    },
    {
      id: "rm-4",
      month: "November",
      icon: "fa-regular fa-calendar-check",
      title: "Cellular Mitosis Division & Arduino Sensor Robotics",
      desc: "Active month: Onion root tip microscopy, sonar distance code, STEM Fair kickoff.",
      status: "Current Month",
      badgeClass: "badge-teal",
      isCurrent: true
    },
    {
      id: "rm-5",
      month: "December",
      icon: "fa-regular fa-calendar",
      title: "Linear Systems Applications & Winter Science Exhibition",
      desc: "Real-world financial graphs, robotics maze showcase, Winter break prep.",
      status: "Planned",
      badgeClass: "badge-default",
      isCurrent: false
    },
    {
      id: "rm-6",
      month: "Jan – June",
      icon: "fa-regular fa-calendar",
      title: "Kinematics, Newton's Laws, Ecosystems & Final Standards Review",
      desc: "Spring physics capstone, ecology watershed field study, state testing prep.",
      status: "Planned",
      badgeClass: "badge-default",
      isCurrent: false
    }
  ];

  function getCurriculumTerms() {
    const raw = localStorage.getItem(CURRICULUM_TERMS_KEY);
    if (!raw) {
      localStorage.setItem(CURRICULUM_TERMS_KEY, JSON.stringify(DEFAULT_CURRICULUM_TERMS));
      return DEFAULT_CURRICULUM_TERMS;
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_CURRICULUM_TERMS;
    } catch (e) {
      return DEFAULT_CURRICULUM_TERMS;
    }
  }

  function saveCurriculumTerms(terms) {
    localStorage.setItem(CURRICULUM_TERMS_KEY, JSON.stringify(terms));
    renderYearArchitecture();
  }

  function getCurriculumMetrics() {
    const raw = localStorage.getItem(CURRICULUM_METRICS_KEY);
    if (!raw) {
      localStorage.setItem(CURRICULUM_METRICS_KEY, JSON.stringify(DEFAULT_CURRICULUM_METRICS));
      return DEFAULT_CURRICULUM_METRICS;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return DEFAULT_CURRICULUM_METRICS;
    }
  }

  function saveCurriculumMetrics(metrics) {
    localStorage.setItem(CURRICULUM_METRICS_KEY, JSON.stringify(metrics));
    renderYearArchitecture();
  }

  function getScopeRoadmap() {
    const raw = localStorage.getItem(SCOPE_ROADMAP_KEY);
    if (!raw) {
      localStorage.setItem(SCOPE_ROADMAP_KEY, JSON.stringify(DEFAULT_SCOPE_ROADMAP));
      return DEFAULT_SCOPE_ROADMAP;
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_SCOPE_ROADMAP;
    } catch (e) {
      return DEFAULT_SCOPE_ROADMAP;
    }
  }

  function saveScopeRoadmap(items) {
    localStorage.setItem(SCOPE_ROADMAP_KEY, JSON.stringify(items));
    renderScopeRoadmap();
  }

  // Render Architecture Metrics & Terms
  function renderYearArchitecture() {
    const termsContainer = document.getElementById('planningTermsGridContainer');
    const totalDaysEl = document.getElementById('statTotalSchoolDays');
    const elapsedEl = document.getElementById('statDaysElapsed');
    const remainingEl = document.getElementById('statDaysRemaining');
    const structureEl = document.getElementById('statTermStructure');
    const badgeEl = document.getElementById('badgeYearArchitecture');

    const metrics = getCurriculumMetrics();
    const terms = getCurriculumTerms();

    const total = parseInt(metrics.totalDays, 10) || 180;
    const elapsed = parseInt(metrics.daysElapsed, 10) || 52;
    const remaining = Math.max(0, total - elapsed);
    const structure = metrics.termStructure || `${terms.length} Quarters`;

    if (totalDaysEl) totalDaysEl.textContent = total;
    if (elapsedEl) elapsedEl.textContent = elapsed;
    if (remainingEl) remainingEl.textContent = remaining;
    if (structureEl) structureEl.textContent = structure;
    if (badgeEl) badgeEl.textContent = `${structure} • ${total} Days`;

    if (!termsContainer) return;

    termsContainer.innerHTML = terms.map(t => {
      const isCurrent = (t.status === 'Current Term' || t.status === 'Active Now');
      const prog = typeof t.progress === 'number' ? t.progress : (isCurrent ? 45 : (t.status === 'Completed' ? 100 : 0));
      return `
        <div class="term-card ${isCurrent ? 'active-term' : ''}" id="term-card-${t.id}">
          <div class="term-top">
            <span class="badge-pill ${t.badgeClass || (isCurrent ? 'badge-teal' : (t.status === 'Completed' ? 'badge-success' : (t.status === 'Upcoming' ? 'badge-purple' : 'badge-default')))}">
              ${isCurrent ? '<i class="fa-solid fa-spinner fa-spin"></i> ' : (t.status === 'Completed' ? '<i class="fa-solid fa-check"></i> ' : '')}${t.status}
            </span>
            <span class="term-weeks-badge">${t.weeks || '10 Weeks'}</span>
          </div>
          <div class="term-name" style="font-weight:700; font-size:1rem; margin:8px 0 4px 0; color:var(--text-main);">${t.name}</div>
          <div class="term-dates" style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;">
            <i class="fa-regular fa-calendar" style="color:var(--color-teal); margin-right:4px;"></i> ${t.start} – ${t.end}
          </div>
          <p style="font-size:0.82rem; color:var(--text-muted); line-height:1.45; margin-bottom:12px; min-height:36px;">
            ${t.focus || 'Pacing and curriculum milestones scheduled.'}
          </p>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; font-size:0.75rem; font-weight:700; color:var(--text-muted);">
            <span>Term Pacing Progress</span>
            <span style="color:${isCurrent ? 'var(--color-teal)' : 'var(--text-main)'};">${prog}%</span>
          </div>
          <div class="progress-track" style="margin-bottom:14px;">
            <div class="progress-fill-teal" style="width:${prog}%; ${t.status === 'Completed' ? 'background:#10B981;' : ''}"></div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; padding-top:10px; border-top:1px solid var(--border-light); gap:6px;">
            ${!isCurrent ? `
              <button type="button" class="btn-secondary" style="font-size:0.72rem; padding:3px 8px; cursor:pointer;" onclick="window.setCurrentTerm('${t.id}')" title="Set as Current Term">
                <i class="fa-solid fa-play" style="color:var(--color-teal);"></i> Set Current
              </button>
            ` : '<span style="font-size:0.72rem; font-weight:700; color:var(--color-teal);"><i class="fa-solid fa-circle-check"></i> Current Term</span>'}
            <div style="display:flex; gap:4px;">
              <button type="button" class="btn-secondary" style="font-size:0.75rem; padding:3px 8px; cursor:pointer;" onclick="window.openEditTermModal('${t.id}')" title="Edit Term Details">
                <i class="fa-solid fa-pen"></i> Edit
              </button>
              <button type="button" class="btn-secondary" style="font-size:0.75rem; padding:3px 8px; color:#ef4444; cursor:pointer;" onclick="window.deleteCurriculumTerm('${t.id}')" title="Delete Term">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Render Monthly Progression Roadmap
  function renderScopeRoadmap() {
    const container = document.getElementById('scopeRoadmapContainer');
    if (!container) return;

    const items = getScopeRoadmap();
    container.innerHTML = items.map(rm => `
      <div class="card" style="padding:16px; border-radius:12px; display:grid; grid-template-columns: 140px 1fr auto; align-items:center; gap:16px; ${rm.isCurrent ? 'border:2px solid var(--color-teal);' : ''}">
        <div style="font-weight:700; color:${rm.isCurrent ? 'var(--color-teal)' : 'var(--text-main)'}; font-size:1rem;">
          <i class="${rm.icon || 'fa-regular fa-calendar'}" style="margin-right:6px; color:var(--color-teal);"></i> ${rm.month}
        </div>
        <div>
          <h4 style="margin:0 0 4px 0; font-size:0.92rem; color:var(--text-main); font-weight:700;">${rm.title}</h4>
          <div style="font-size:0.8rem; color:var(--text-muted); line-height:1.4;">${rm.desc}</div>
        </div>
        <div style="display:flex; align-items:center; gap:10px; justify-self:end;">
          <span class="badge-pill ${rm.badgeClass || (rm.isCurrent ? 'badge-teal' : (rm.status === 'Completed' ? 'badge-success' : 'badge-default'))}">${rm.status}</span>
          <button type="button" class="btn-secondary" style="padding:4px 8px; font-size:0.75rem; cursor:pointer;" onclick="window.openEditRoadmapModal('${rm.id}')" title="Edit Month Roadmap">
            <i class="fa-solid fa-pen"></i>
          </button>
        </div>
      </div>
    `).join('');
  }

  // Modal Handlers for Terms
  function openAddTermModal() {
    const modal = document.getElementById('termArchitectureModal');
    if (!modal) return;
    document.getElementById('termModalTitle').textContent = 'Add Academic Term';
    document.getElementById('termEditId').value = '';
    document.getElementById('inputTermName').value = '';
    document.getElementById('inputTermStart').value = '';
    document.getElementById('inputTermEnd').value = '';
    document.getElementById('inputTermWeeks').value = '10 Weeks';
    document.getElementById('selectTermStatus').value = 'Upcoming';
    document.getElementById('inputTermProgress').value = 0;
    document.getElementById('displayTermProgressVal').textContent = '0%';
    document.getElementById('textareaTermFocus').value = '';
    modal.classList.add('active');
  }

  function openEditTermModal(termId) {
    const modal = document.getElementById('termArchitectureModal');
    if (!modal) return;
    const terms = getCurriculumTerms();
    const target = terms.find(t => t.id === termId);
    if (!target) return;

    document.getElementById('termModalTitle').textContent = `Edit ${target.name}`;
    document.getElementById('termEditId').value = target.id;
    document.getElementById('inputTermName').value = target.name || '';
    document.getElementById('inputTermStart').value = target.start || '';
    document.getElementById('inputTermEnd').value = target.end || '';
    document.getElementById('inputTermWeeks').value = target.weeks || '10 Weeks';
    document.getElementById('selectTermStatus').value = target.status || 'Current Term';
    const prog = typeof target.progress === 'number' ? target.progress : 45;
    document.getElementById('inputTermProgress').value = prog;
    document.getElementById('displayTermProgressVal').textContent = prog + '%';
    document.getElementById('textareaTermFocus').value = target.focus || '';
    modal.classList.add('active');
  }

  function saveCurriculumTermFromModal() {
    const name = document.getElementById('inputTermName')?.value?.trim();
    if (!name) {
      showToast('Please enter a term name.', 'warning');
      document.getElementById('inputTermName')?.focus();
      return;
    }

    const editId = document.getElementById('termEditId')?.value;
    const start = document.getElementById('inputTermStart')?.value?.trim() || 'TBD';
    const end = document.getElementById('inputTermEnd')?.value?.trim() || 'TBD';
    const weeks = document.getElementById('inputTermWeeks')?.value?.trim() || '10 Weeks';
    const status = document.getElementById('selectTermStatus')?.value || 'Upcoming';
    const progress = parseInt(document.getElementById('inputTermProgress')?.value, 10) || 0;
    const focus = document.getElementById('textareaTermFocus')?.value?.trim() || 'Curriculum units and pacing scheduled.';

    const statusBadgeMap = {
      'Current Term': 'badge-teal',
      'Completed': 'badge-success',
      'Upcoming': 'badge-purple',
      'Planned': 'badge-default'
    };
    const badgeClass = statusBadgeMap[status] || 'badge-default';

    const terms = getCurriculumTerms();

    if (editId) {
      const target = terms.find(t => t.id === editId);
      if (target) {
        target.name = name;
        target.start = start;
        target.end = end;
        target.weeks = weeks;
        target.status = status;
        target.badgeClass = badgeClass;
        target.progress = progress;
        target.focus = focus;
        showToast(`Term "${name}" updated successfully!`, 'success');
      }
    } else {
      terms.push({
        id: 'term-arc-' + Date.now(),
        name,
        start,
        end,
        weeks,
        status,
        badgeClass,
        progress,
        focus
      });
      showToast(`Term "${name}" added to architecture!`, 'success');
    }

    saveCurriculumTerms(terms);
    document.getElementById('termArchitectureModal')?.classList.remove('active');
  }

  function deleteCurriculumTerm(termId) {
    let terms = getCurriculumTerms();
    if (terms.length <= 1) {
      showToast('Cannot delete the only remaining term.', 'warning');
      return;
    }
    if (confirm('Are you sure you want to remove this academic term?')) {
      terms = terms.filter(t => t.id !== termId);
      saveCurriculumTerms(terms);
      showToast('Term removed from architecture.', 'info');
    }
  }

  function setCurrentTerm(termId) {
    const terms = getCurriculumTerms();
    terms.forEach(t => {
      if (t.id === termId) {
        t.status = 'Current Term';
        t.badgeClass = 'badge-teal';
        if (t.progress === 0) t.progress = 25;
      } else if (t.status === 'Current Term') {
        t.status = 'Upcoming';
        t.badgeClass = 'badge-purple';
      }
    });
    saveCurriculumTerms(terms);
    showToast('Updated active academic term!', 'success');
  }

  // Adjust Days Modal Handlers
  function openAdjustDaysModal() {
    const modal = document.getElementById('academicDaysModal');
    if (!modal) return;
    const metrics = getCurriculumMetrics();
    document.getElementById('inputTotalSchoolDays').value = metrics.totalDays || 180;
    document.getElementById('inputDaysElapsed').value = metrics.daysElapsed || 52;
    calcAcademicRemainingDays();
    document.getElementById('inputTermStructure').value = metrics.termStructure || '4 Quarters';
    modal.classList.add('active');
  }

  function calcAcademicRemainingDays() {
    const total = parseInt(document.getElementById('inputTotalSchoolDays')?.value, 10) || 180;
    const elapsed = parseInt(document.getElementById('inputDaysElapsed')?.value, 10) || 0;
    const remainingEl = document.getElementById('inputDaysRemaining');
    if (remainingEl) remainingEl.value = Math.max(0, total - elapsed);
  }

  function saveAcademicDaysFromModal() {
    const totalDays = parseInt(document.getElementById('inputTotalSchoolDays')?.value, 10) || 180;
    const daysElapsed = parseInt(document.getElementById('inputDaysElapsed')?.value, 10) || 0;
    const termStructure = document.getElementById('inputTermStructure')?.value?.trim() || '4 Quarters';

    saveCurriculumMetrics({
      totalDays,
      daysElapsed,
      termStructure
    });

    document.getElementById('academicDaysModal')?.classList.remove('active');
    showToast('Academic year metrics updated!', 'success');
  }

  // Scope Roadmap Handlers
  function openAddRoadmapModal() {
    const modal = document.getElementById('roadmapEditModal');
    if (!modal) return;
    document.getElementById('roadmapModalHeading').textContent = 'Add Progression Milestone';
    document.getElementById('roadmapEditId').value = '';
    document.getElementById('inputRoadmapMonth').value = '';
    document.getElementById('inputRoadmapTitle').value = '';
    document.getElementById('textareaRoadmapDesc').value = '';
    document.getElementById('selectRoadmapStatus').value = 'Planned';
    modal.classList.add('active');
  }

  function openEditRoadmapModal(roadmapId) {
    const modal = document.getElementById('roadmapEditModal');
    if (!modal) return;
    const items = getScopeRoadmap();
    const target = items.find(r => r.id === roadmapId);
    if (!target) return;

    document.getElementById('roadmapModalHeading').textContent = `Edit ${target.month} Milestone`;
    document.getElementById('roadmapEditId').value = target.id;
    document.getElementById('inputRoadmapMonth').value = target.month || '';
    document.getElementById('inputRoadmapTitle').value = target.title || '';
    document.getElementById('textareaRoadmapDesc').value = target.desc || '';
    document.getElementById('selectRoadmapStatus').value = target.status || 'Current Month';
    modal.classList.add('active');
  }

  function saveRoadmapFromModal() {
    const month = document.getElementById('inputRoadmapMonth')?.value?.trim();
    const title = document.getElementById('inputRoadmapTitle')?.value?.trim();
    if (!month || !title) {
      showToast('Please enter month and unit title.', 'warning');
      return;
    }

    const editId = document.getElementById('roadmapEditId')?.value;
    const desc = document.getElementById('textareaRoadmapDesc')?.value?.trim() || '';
    const status = document.getElementById('selectRoadmapStatus')?.value || 'Planned';
    const isCurrent = (status === 'Current Month');
    const badgeMap = {
      'Current Month': 'badge-teal',
      'Completed': 'badge-success',
      'Planned': 'badge-default'
    };
    const badgeClass = badgeMap[status] || 'badge-default';

    const items = getScopeRoadmap();
    if (editId) {
      const target = items.find(r => r.id === editId);
      if (target) {
        target.month = month;
        target.title = title;
        target.desc = desc;
        target.status = status;
        target.badgeClass = badgeClass;
        target.isCurrent = isCurrent;
        showToast(`Milestone for "${month}" updated!`, 'success');
      }
    } else {
      items.push({
        id: 'rm-' + Date.now(),
        month,
        icon: isCurrent ? 'fa-regular fa-calendar-check' : 'fa-regular fa-calendar',
        title,
        desc,
        status,
        badgeClass,
        isCurrent
      });
      showToast(`New milestone for "${month}" added!`, 'success');
    }

    saveScopeRoadmap(items);
    document.getElementById('roadmapEditModal')?.classList.remove('active');
  }

  // =========================================================================
  // CURRICULUM PACING GUIDE & STANDARDS COVERAGE MATRIX ENGINE
  // =========================================================================
  const PACING_STANDARDS_KEY = 'editnook_teacher_os_pacing_standards';

  const DEFAULT_PACING_STANDARDS = [
    {
      id: "std-1",
      code: "CCSS.MATH.8.EE.7",
      domain: "Mathematics",
      domainBadge: "badge-teal",
      description: "Solve linear equations in one variable with rational number coefficients.",
      targetTerm: "Term 1 & 2",
      status: "Mastered",
      progress: 100
    },
    {
      id: "std-2",
      code: "CCSS.MATH.8.EE.8",
      domain: "Mathematics",
      domainBadge: "badge-teal",
      description: "Analyze and solve pairs of simultaneous linear equations graphically.",
      targetTerm: "Term 2",
      status: "In Progress",
      progress: 75
    },
    {
      id: "std-3",
      code: "NGSS.MS-LS1-1",
      domain: "Science",
      domainBadge: "badge-purple",
      description: "Conduct an investigation to provide evidence that living things are made of cells.",
      targetTerm: "Term 2",
      status: "In Progress",
      progress: 80
    },
    {
      id: "std-4",
      code: "NGSS.MS-PS2-1",
      domain: "Science",
      domainBadge: "badge-purple",
      description: "Apply Newton's Third Law to design a solution to a problem involving motion.",
      targetTerm: "Term 3",
      status: "Scheduled",
      progress: 0
    },
    {
      id: "std-5",
      code: "NGSS.MS-LS2-1",
      domain: "Science",
      domainBadge: "badge-purple",
      description: "Analyze data to provide evidence for resource effects on organisms in an ecosystem.",
      targetTerm: "Term 4",
      status: "Scheduled",
      progress: 0
    }
  ];

  function getPacingStandards() {
    try {
      const raw = localStorage.getItem(PACING_STANDARDS_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_PACING_STANDARDS;
    } catch (e) {
      return DEFAULT_PACING_STANDARDS;
    }
  }

  function savePacingStandards(standards) {
    try {
      localStorage.setItem(PACING_STANDARDS_KEY, JSON.stringify(standards));
    } catch (e) {
      console.warn(e);
    }
  }

  function renderPacingStandards() {
    const tbody = document.getElementById('pacingStandardsTableBody');
    if (!tbody) return;

    const standards = getPacingStandards();

    let totalProgress = 0;
    let masteredCount = 0;
    standards.forEach(s => {
      totalProgress += (s.progress || 0);
      if (s.status === 'Mastered' || s.progress >= 95) masteredCount++;
    });

    const avgProgress = standards.length ? Math.round(totalProgress / standards.length) : 0;
    const masteredPct = standards.length ? Math.round((masteredCount / standards.length) * 100) : 0;

    const badgeMastered = document.getElementById('badgePacingMastered');
    if (badgeMastered) badgeMastered.textContent = `${masteredPct}% Mastered`;

    const statPercent = document.getElementById('statPacingPercent');
    if (statPercent) statPercent.textContent = `${avgProgress}% on track`;

    const progressFill = document.getElementById('progressPacingFill');
    if (progressFill) progressFill.style.width = `${avgProgress}%`;

    tbody.innerHTML = standards.map(s => {
      let statusBadge = '';
      if (s.status === 'Mastered' || s.progress === 100) {
        statusBadge = `<span class="badge-pill badge-success"><i class="fa-solid fa-check"></i> Mastered 100%</span>`;
      } else if (s.status === 'In Progress' || (s.progress > 0 && s.progress < 100)) {
        statusBadge = `<span class="badge-pill badge-teal"><i class="fa-solid fa-spinner fa-spin"></i> In Progress (${s.progress}%)</span>`;
      } else {
        statusBadge = `<span class="badge-pill badge-default">Scheduled (${s.targetTerm})</span>`;
      }

      return `
        <tr>
          <td><strong>${s.code}</strong></td>
          <td><span class="badge-pill ${s.domainBadge || 'badge-teal'}">${s.domain}</span></td>
          <td style="line-height:1.45; font-size:0.84rem;">${s.description}</td>
          <td style="font-size:0.84rem; font-weight:600; color:var(--text-muted);">${s.targetTerm}</td>
          <td>${statusBadge}</td>
          <td style="text-align:center;">
            <div style="display:inline-flex; gap:4px;">
              <button type="button" class="btn-secondary" style="font-size:0.72rem; padding:3px 7px;" onclick="window.openEditStandardModal('${s.id}')" title="Edit Standard">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button type="button" class="btn-secondary" style="font-size:0.72rem; padding:3px 6px; color:#ef4444;" onclick="window.deletePacingStandard('${s.id}')" title="Delete Standard">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function handlePacingStatusChange(statusVal) {
    const progInput = document.getElementById('inputPacingProgress');
    const progVal = document.getElementById('pacingProgressVal');
    if (!progInput || !progVal) return;
    if (statusVal === 'Mastered') {
      progInput.value = 100;
      progVal.textContent = '100%';
    } else if (statusVal === 'Scheduled') {
      progInput.value = 0;
      progVal.textContent = '0%';
    } else if (statusVal === 'In Progress') {
      if (parseInt(progInput.value, 10) === 0 || parseInt(progInput.value, 10) === 100) {
        progInput.value = 75;
        progVal.textContent = '75%';
      }
    }
  }

  function openAddStandardModal() {
    const modal = document.getElementById('pacingStandardModal');
    if (!modal) return;
    document.getElementById('pacingModalHeading').textContent = 'Add Curriculum Standard';
    document.getElementById('pacingStandardEditId').value = '';
    document.getElementById('inputPacingCode').value = '';
    document.getElementById('selectPacingDomain').value = 'Mathematics';
    document.getElementById('textareaPacingDesc').value = '';
    document.getElementById('selectPacingTerm').value = 'Term 2';
    document.getElementById('selectPacingStatus').value = 'In Progress';
    document.getElementById('inputPacingProgress').value = 75;
    document.getElementById('pacingProgressVal').textContent = '75%';
    modal.classList.add('active');
  }

  function openEditStandardModal(stdId) {
    const modal = document.getElementById('pacingStandardModal');
    if (!modal) return;
    const standards = getPacingStandards();
    const s = standards.find(item => item.id === stdId);
    if (!s) return;
    document.getElementById('pacingModalHeading').textContent = `Edit Standard: ${s.code}`;
    document.getElementById('pacingStandardEditId').value = s.id;
    document.getElementById('inputPacingCode').value = s.code || '';
    document.getElementById('selectPacingDomain').value = s.domain || 'Mathematics';
    document.getElementById('textareaPacingDesc').value = s.description || '';
    document.getElementById('selectPacingTerm').value = s.targetTerm || 'Term 2';
    document.getElementById('selectPacingStatus').value = s.status || 'In Progress';
    const prog = s.progress !== undefined ? s.progress : 75;
    document.getElementById('inputPacingProgress').value = prog;
    document.getElementById('pacingProgressVal').textContent = prog + '%';
    modal.classList.add('active');
  }

  function savePacingStandardFromModal() {
    const code = document.getElementById('inputPacingCode')?.value.trim();
    const desc = document.getElementById('textareaPacingDesc')?.value.trim();
    if (!code || !desc) {
      showToast('Please enter standard code and description.', 'error');
      return;
    }

    const editId = document.getElementById('pacingStandardEditId')?.value.trim();
    const domain = document.getElementById('selectPacingDomain')?.value || 'Mathematics';
    const targetTerm = document.getElementById('selectPacingTerm')?.value || 'Term 2';
    const status = document.getElementById('selectPacingStatus')?.value || 'In Progress';
    const progress = parseInt(document.getElementById('inputPacingProgress')?.value, 10) || 0;

    let domainBadge = 'badge-teal';
    if (domain === 'Science') domainBadge = 'badge-purple';
    else if (domain === 'English / ELA') domainBadge = 'badge-golden';
    else if (domain === 'Social Studies') domainBadge = 'badge-blue';
    else if (domain === 'STEM & Robotics') domainBadge = 'badge-teal';

    const standards = getPacingStandards();
    if (editId) {
      const idx = standards.findIndex(item => item.id === editId);
      if (idx !== -1) {
        standards[idx] = {
          ...standards[idx],
          code,
          domain,
          domainBadge,
          description: desc,
          targetTerm,
          status,
          progress
        };
        showToast(`Standard "${code}" updated successfully!`, 'success');
      }
    } else {
      standards.push({
        id: 'std-' + Date.now(),
        code,
        domain,
        domainBadge,
        description: desc,
        targetTerm,
        status,
        progress
      });
      showToast(`Standard "${code}" added to pacing matrix!`, 'success');
    }

    savePacingStandards(standards);
    document.getElementById('pacingStandardModal')?.classList.remove('active');
    renderPacingStandards();
  }

  function deletePacingStandard(stdId) {
    if (!confirm('Are you sure you want to delete this standard from the pacing guide?')) return;
    let standards = getPacingStandards();
    standards = standards.filter(s => s.id !== stdId);
    savePacingStandards(standards);
    renderPacingStandards();
    showToast('Standard removed from pacing guide.', 'info');
  }

  function syncPacingStandards() {
    const lessons = getSavedLessons();
    const standards = getPacingStandards();
    let syncedCount = 0;

    standards.forEach(std => {
      const taught = lessons.some(l => (l.standards && l.standards.includes(std.code)));
      if (taught) {
        if (std.status === 'Scheduled') {
          std.status = 'In Progress';
          std.progress = 85;
          syncedCount++;
        } else if (std.status === 'In Progress') {
          std.status = 'Mastered';
          std.progress = 100;
          syncedCount++;
        }
      }
    });

    savePacingStandards(standards);
    renderPacingStandards();
    showToast(`Pacing Matrix synchronized! ${syncedCount} standard(s) updated from archived lesson plans.`, 'success');
  }

  // 4. Render Template Library & Custom Templates
  const CUSTOM_TEMPLATES_KEY = 'editnook_teacher_os_custom_templates';

  function getCustomTemplates() {
    try {
      const raw = localStorage.getItem(CUSTOM_TEMPLATES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomTemplates(tmpls) {
    try {
      localStorage.setItem(CUSTOM_TEMPLATES_KEY, JSON.stringify(tmpls));
    } catch (e) {
      console.warn(e);
    }
  }

  function getAllTemplates() {
    return [...LESSON_TEMPLATES, ...getCustomTemplates()];
  }

  function openCreateTemplateModal() {
    const modal = document.getElementById('customTemplateModal');
    if (!modal) return;
    document.getElementById('inputCustomTmplName').value = '';
    document.getElementById('textareaCustomTmplDesc').value = '';
    document.getElementById('inputCustomTmplBadge').value = 'Custom Framework';
    document.getElementById('inputCustomTmplP1').value = '1. Hook & Framing Question (10m)';
    document.getElementById('inputCustomTmplP2').value = '2. Guided Exploration & Analysis (15m)';
    document.getElementById('inputCustomTmplP3').value = '3. Collaborative Application (20m)';
    document.getElementById('inputCustomTmplP4').value = '4. Formative Exit Reflection (5m)';
    modal.classList.add('active');
  }

  function saveCustomTemplateFromModal() {
    const name = document.getElementById('inputCustomTmplName')?.value.trim();
    if (!name) {
      showToast('Please enter a template name.', 'error');
      return;
    }
    const category = document.getElementById('selectCustomTmplCategory')?.value || 'STEM & Science';
    const badge = document.getElementById('inputCustomTmplBadge')?.value.trim() || 'Custom Framework';
    const desc = document.getElementById('textareaCustomTmplDesc')?.value.trim() || 'Custom user-defined pedagogical instructional framework.';
    const p1 = document.getElementById('inputCustomTmplP1')?.value.trim();
    const p2 = document.getElementById('inputCustomTmplP2')?.value.trim();
    const p3 = document.getElementById('inputCustomTmplP3')?.value.trim();
    const p4 = document.getElementById('inputCustomTmplP4')?.value.trim();

    const phases = [p1, p2, p3, p4].filter(Boolean);

    const newTmpl = {
      id: 'tmpl-custom-' + Date.now(),
      name,
      category,
      desc,
      badge,
      badgeClass: 'badge-purple',
      phases,
      isCustom: true
    };

    const customs = getCustomTemplates();
    customs.push(newTmpl);
    saveCustomTemplates(customs);

    document.getElementById('customTemplateModal')?.classList.remove('active');
    renderTemplateLibrary();
    showToast(`Custom template "${name}" added to library!`, 'success');
  }

  function deleteCustomTemplate(id) {
    if (!confirm('Are you sure you want to delete this custom template?')) return;
    let customs = getCustomTemplates();
    customs = customs.filter(t => t.id !== id);
    saveCustomTemplates(customs);
    renderTemplateLibrary();
    showToast('Custom template removed from library.', 'info');
  }

  function renderTemplateLibrary() {
    const container = document.getElementById('templatesCardsContainer');
    if (!container) return;

    const all = getAllTemplates();
    const countBadge = document.querySelector('#templatesLibrarySection .badge-purple');
    if (countBadge) {
      countBadge.textContent = `${all.length} Models Ready`;
    }

    container.innerHTML = all.map(t => `
      <div class="template-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span class="badge-pill ${t.badgeClass || 'badge-teal'}" style="font-size:0.75rem;">${t.badge || 'Framework'}</span>
            <span style="font-size:0.75rem; color:var(--text-muted);">${t.category}</span>
          </div>
          <h4 style="font-size:1.1rem; font-weight:700; color:var(--text-main); margin-bottom:8px;">${t.name}</h4>
          <p style="font-size:0.82rem; color:var(--text-muted); line-height:1.45; margin-bottom:14px;">${t.desc}</p>
          
          <div style="font-size:0.76rem; font-weight:700; color:var(--text-main); margin-bottom:6px;">Core Instructional Phases:</div>
          <div style="display:flex; flex-direction:column; gap:4px; margin-bottom:16px;">
            ${(t.phases || []).map(p => `
              <div style="font-size:0.78rem; color:var(--text-muted); background:var(--bg-card-subtle); padding:4px 8px; border-radius:6px; border:1px solid var(--border-subtle);">
                <i class="fa-solid fa-arrow-right" style="color:var(--color-teal); font-size:0.7rem; margin-right:4px;"></i>${p}
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display:flex; gap:8px; margin-top:8px;">
          <button class="btn-primary" style="flex:1; justify-content:center;" onclick="useTemplate('${t.id}')">
            <i class="fa-solid fa-pen-to-square"></i> Use This Template
          </button>
          ${t.isCustom ? `<button class="btn-secondary" style="color:#ef4444; padding:0 12px;" onclick="window.deleteCustomTemplate('${t.id}')" title="Delete custom template"><i class="fa-solid fa-trash"></i></button>` : ''}
        </div>
      </div>
    `).join('');
  }

  // 5. Template Presets & Helper
  const TEMPLATE_PRESETS = {
    'tmpl-5e': {
      title: '5E Inquiry: Cell Membrane Osmosis Lab Investigation',
      subject: 'Science: Unit 2 (Cell Biology)',
      objective: 'Students will be able to construct an evidence-based scientific explanation describing how hypertonic and hypotonic environments affect plant cell osmosis with 90% accuracy.',
      standards: 'NGSS.MS-LS1-2 • CCSS.ELA-LITERACY.RST.6-8.3',
      phase1: 'Engage & Explore: Hook students with time-lapse wilted vs crisp celery demonstration. Introduce inquiry question: Why did freshwater revive the cell structure?',
      phase2: 'Explain & Elaborate: Collaborative lab station investigation. Pairs place red onion epidermis into 10% saline vs distilled water, sketch cell wall plasmolysis at 400x.',
      phase3: 'Evaluate: Autonomous synthesis write-up. Students graph solute concentration vs vacuole volume and complete claim-evidence-reasoning (CER) conclusion.',
      accommodations: 'Pre-cut slides for motor-support learners. Graphic organizer with bilingual osmosis vocabulary bank. Audio lab instructions.',
      exitTicket: 'Draw and label a plant cell placed in saltwater: indicate direction of water molecule movement and predict vacuole state.'
    },
    'tmpl-direct': {
      title: 'Solving Two-Step Linear Equations using Algebra Tiles',
      subject: 'Mathematics: Unit 1 (Linear Systems)',
      objective: 'Students will be able to isolate variables and solve two-step linear equations using inverse operations and algebraic tiles with at least 85% accuracy on the exit check.',
      standards: 'CCSS.MATH.8.EE.7 • 8.EE.7.B',
      phase1: 'Demonstrate 2x + 4 = 12 on document camera using physical tiles. Model zero-pairs by removing 4 positives from both sides.',
      phase2: 'Pairs solve 3x - 5 = 10 on whiteboards. Circulate to check for sign inverse errors. High-five check before partner release.',
      phase3: 'Workbook p. 42 #1–10. Teacher pulls small tier-2 intervention group (Hamza, Ayesha) at the crescent table.',
      accommodations: 'Visual cue-card with step-by-step inverse arrows provided for ELL students. Extra 5 minutes allotted on exit check.',
      exitTicket: '2-question slip: Solve 4y + 3 = 19 and explain why the 3 is subtracted first before dividing by 4.'
    },
    'tmpl-workshop': {
      title: 'Writing Workshop: Crafting Persuasive Evidence & Claims',
      subject: 'English: Unit 4 (Argumentative Writing)',
      objective: 'Students will be able to integrate and cite at least two pieces of textual evidence supporting a central argumentative claim with proper in-text attribution.',
      standards: 'CCSS.ELA-LITERACY.W.7.1 • W.7.1.B',
      phase1: 'Mini-Lesson (10m): Mentor text analysis. Teacher models highlighting author claim in yellow and empirical statistical evidence in green.',
      phase2: 'Active Engagement (15m): Turn-and-talk critique. Partners review a sample peer paragraph, diagnose weak claims, and rephrase using transitional evidence stems.',
      phase3: 'Independent Workshop (20m): Drafting working argument essays. Teacher conducts 3-minute individual writing conferences at desk.',
      accommodations: 'Sentence starter sentence frames. Speech-to-text dictation enabled for IEP typing support. High-contrast mentor text.',
      exitTicket: 'Highlight your strongest claim sentence and star two cited source facts in today’s draft.'
    },
    'tmpl-pbl': {
      title: 'PBL Challenge: Mars Autonomous Rover Obstacle Course',
      subject: 'STEM: Unit 3 (Robotics & Coding)',
      objective: 'Students will be able to design, program, and iterate an autonomous ultrasonic sensor loop in Python/Blockly navigating a mock Martian terrain with 0 collisions.',
      standards: 'CSTA.2-AP-13 • NGSS.MS-ETS1-4',
      phase1: 'Launch & Challenge Brief: Mission control video hook. Teacher models ultrasonic echo ping calibration and distance threshold loop logic.',
      phase2: 'Team Prototyping: Student engineering duos write conditional distance loops (if distance < 15cm turn 90 deg) and test on physical maze.',
      phase3: 'Design Iteration & Testing: Autonomous run scoring on official timing track. Engineering notebook documentation of sensor latency.',
      accommodations: 'Visual block-coding interface alongside raw code. Peer driver/navigator role rotation. Tactile maze wall guides.',
      exitTicket: 'Log the final distance threshold value that prevented bumper collision and explain why 10cm vs 20cm was selected.'
    }
  };

  window.useTemplate = function (tmplId) {
    const tmpl = getAllTemplates().find(t => t.id === tmplId);
    if (!tmpl) return;

    switchPlanningTab('tabPlanLesson');

    const preset = TEMPLATE_PRESETS[tmplId] || {
      title: `${tmpl.name} — Unit Focus`,
      subject: 'Mathematics: Unit 1 (Linear Systems)',
      objective: `Students will be able to apply ${tmpl.name} instructional frameworks to master core curricular standards.`,
      standards: 'CCSS / State Standards Aligned',
      phase1: (tmpl.phases && tmpl.phases[0]) ? tmpl.phases[0] : '1. Direct Modeling & Concept Framing',
      phase2: (tmpl.phases && tmpl.phases[1]) ? tmpl.phases[1] : '2. Guided Practice & Collaborative Work',
      phase3: (tmpl.phases && tmpl.phases[2]) ? tmpl.phases[2] : '3. Independent Autonomous Application',
      accommodations: 'Visual cue-cards and tiered scaffolds for differentiated support.',
      exitTicket: (tmpl.phases && tmpl.phases[3]) ? tmpl.phases[3] : 'Formative exit ticket check for understanding.'
    };

    const titleInput = document.getElementById('lessonPlanTitle');
    if (titleInput) titleInput.value = preset.title;
    const subSelect = document.getElementById('lessonPlanSubject');
    if (subSelect && preset.subject) subSelect.value = preset.subject;
    const objArea = document.getElementById('lessonPlanObjective');
    if (objArea) objArea.value = preset.objective;
    const stdInput = document.getElementById('lessonPlanStandards');
    if (stdInput) stdInput.value = preset.standards;
    const p1 = document.getElementById('lessonPhase1');
    if (p1) p1.value = preset.phase1;
    const p2 = document.getElementById('lessonPhase2');
    if (p2) p2.value = preset.phase2;
    const p3 = document.getElementById('lessonPhase3');
    if (p3) p3.value = preset.phase3;
    const acc = document.getElementById('lessonAccommodations');
    if (acc) acc.value = preset.accommodations;
    const exit = document.getElementById('lessonExitTicket');
    if (exit) exit.value = preset.exitTicket;

    const builder = document.getElementById('lessonBuilderSection');
    if (builder) builder.scrollIntoView({ behavior: 'smooth' });

    showToast(`Template "${tmpl.name}" successfully loaded into Lesson Builder!`, 'success');
  };

  // Quick Strategy Chip Inserter
  window.insertLessonChip = function (targetId, chipText) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const cur = el.value.trim();
    const cleanChip = chipText.trim();

    if (!cur) {
      el.value = cleanChip;
    } else if (cur.endsWith('.') || cur.endsWith('!') || cur.endsWith('?')) {
      el.value = cur + '\n• ' + cleanChip;
    } else {
      el.value = cur + ' • ' + cleanChip;
    }
    el.focus();
    showToast(`Strategy added!`, 'success');
  };

  // Add Custom Strategy Prompt
  window.promptAddCustomStrategy = function (targetId) {
    const customText = prompt('Enter custom instructional strategy, accommodation, or formative check:');
    if (!customText || !customText.trim()) return;
    window.insertLessonChip(targetId, customText.trim());
  };

  // Prompt Add Standard
  window.promptAddStandard = function () {
    const std = prompt('Enter State or Common Core Standard code (e.g. CCSS.MATH.8.EE.8):');
    if (!std || !std.trim()) return;
    const cleanStd = std.trim().toUpperCase();
    const tagsContainer = document.querySelector('.plb-standards-tags');
    if (tagsContainer) {
      const chip = document.createElement('span');
      chip.className = 'plb-std-chip';
      chip.innerHTML = `${cleanStd} <i class="fa-solid fa-xmark" onclick="this.parentElement.remove()" title="Remove"></i>`;
      tagsContainer.insertBefore(chip, tagsContainer.lastElementChild);
    }
    const stdInput = document.getElementById('lessonPlanStandards');
    if (stdInput) {
      stdInput.value = stdInput.value ? stdInput.value + ' • ' + cleanStd : cleanStd;
    }
    showToast(`Standard "${cleanStd}" added to lesson pacing!`, 'success');
  };

  // Default Saved Lessons
  const DEFAULT_SAVED_LESSONS = [
    {
      id: "lesson-001",
      title: "Solving Two-Step Linear Equations using Algebra Tiles",
      targetClass: "Grade 5 – Maple",
      subject: "Mathematics: Unit 1 (Linear Systems)",
      objective: "Students will be able to isolate variables and solve two-step linear equations using inverse operations and algebraic tiles with at least 85% accuracy on the exit check.",
      standards: "CCSS.MATH.8.EE.7 • 8.EE.7.B",
      phase1: "Demonstrate 2x + 4 = 12 on document camera using physical tiles. Model zero-pairs by removing 4 positives from both sides.",
      phase2: "Pairs solve 3x - 5 = 10 on whiteboards. Circulate to check for sign inverse errors. High-five check before partner release.",
      phase3: "Workbook p. 42 #1–10. Teacher pulls small tier-2 intervention group (Hamza, Ayesha) at the crescent table.",
      accommodations: "Visual cue-card with step-by-step inverse arrows provided for ELL students. Extra 5 minutes allotted on exit check.",
      exitTicket: "2-question slip: Solve 4y + 3 = 19 and explain why the 3 is subtracted first before dividing by 4.",
      savedAt: "Nov 12, 09:15 AM",
      badgeClass: "badge-teal"
    },
    {
      id: "lesson-002",
      title: "5E Inquiry: Cell Membrane Osmosis Lab Investigation",
      targetClass: "Grade 6 – Orion",
      subject: "Science: Unit 2 (Cell Biology)",
      objective: "Students will be able to construct an evidence-based scientific explanation describing how hypertonic and hypotonic environments affect plant cell osmosis with 90% accuracy.",
      standards: "NGSS.MS-LS1-2 • CCSS.ELA-LITERACY.RST.6-8.3",
      phase1: "Engage & Explore: Hook students with time-lapse wilted vs crisp celery demonstration. Introduce inquiry question: Why did freshwater revive the cell structure?",
      phase2: "Explain & Elaborate: Collaborative lab station investigation. Pairs place red onion epidermis into 10% saline vs distilled water, sketch cell wall plasmolysis at 400x.",
      phase3: "Evaluate: Autonomous synthesis write-up. Students graph solute concentration vs vacuole volume and complete claim-evidence-reasoning (CER) conclusion.",
      accommodations: "Pre-cut slides for motor-support learners. Graphic organizer with bilingual osmosis vocabulary bank. Audio lab instructions.",
      exitTicket: "Draw and label a plant cell placed in saltwater: indicate direction of water molecule movement and predict vacuole state.",
      savedAt: "Nov 10, 02:40 PM",
      badgeClass: "badge-purple"
    },
    {
      id: "lesson-003",
      title: "Writing Workshop: Crafting Persuasive Evidence & Claims",
      targetClass: "Grade 7 – Aurora",
      subject: "English: Unit 4 (Argumentative Writing)",
      objective: "Students will be able to integrate and cite at least two pieces of textual evidence supporting a central argumentative claim with proper in-text attribution.",
      standards: "CCSS.ELA-LITERACY.W.7.1 • W.7.1.B",
      phase1: "Mini-Lesson (10m): Mentor text analysis. Teacher models highlighting author claim in yellow and empirical statistical evidence in green.",
      phase2: "Active Engagement (15m): Turn-and-talk critique. Partners review a sample peer paragraph, diagnose weak claims, and rephrase using transitional evidence stems.",
      phase3: "Independent Workshop (20m): Drafting working argument essays. Teacher conducts 3-minute individual writing conferences at desk.",
      accommodations: "Sentence starter sentence frames. Speech-to-text dictation enabled for IEP typing support. High-contrast mentor text.",
      exitTicket: "Highlight your strongest claim sentence and star two cited source facts in today’s draft.",
      savedAt: "Nov 08, 11:20 AM",
      badgeClass: "badge-golden"
    }
  ];

  let currentEditingLessonId = 'lesson-001';

  function getSavedLessons() {
    return getData(LESSONS_KEY, DEFAULT_SAVED_LESSONS);
  }

  function saveSavedLessons(list) {
    saveData(LESSONS_KEY, list);
  }

  // Render Saved Lessons Archive
  function renderSavedLessonsArchive(filterClass = 'all', searchQuery = '') {
    const container = document.getElementById('savedLessonsGridContainer');
    if (!container) return;

    let lessons = getSavedLessons();
    const totalCount = lessons.length;

    // Filter by class
    if (filterClass && filterClass !== 'all') {
      lessons = lessons.filter(l => l.targetClass === filterClass);
    }

    // Filter by search
    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      lessons = lessons.filter(l => 
        (l.title && l.title.toLowerCase().includes(q)) ||
        (l.standards && l.standards.toLowerCase().includes(q)) ||
        (l.subject && l.subject.toLowerCase().includes(q))
      );
    }

    // Update Badges
    const badgeCount = document.getElementById('badgeSavedLessonsCount');
    if (badgeCount) {
      badgeCount.textContent = `${totalCount} Plan${totalCount === 1 ? '' : 's'} Archived`;
    }
    const tabBadge = document.getElementById('badgePlanLessonCount');
    if (tabBadge) {
      tabBadge.textContent = `${totalCount} Plans`;
    }

    if (lessons.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; background: var(--bg-card); padding: 40px 20px; text-align: center; border-radius: 14px; border: 1.5px dashed var(--border-light);">
          <div style="font-size: 2.2rem; color: var(--color-teal); margin-bottom: 10px;"><i class="fa-solid fa-box-open"></i></div>
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 6px;">No Saved Lessons Found</h4>
          <p style="font-size: 0.84rem; color: var(--text-muted); margin-bottom: 16px;">No archived lesson plans match your filter. Start drafting a new plan above!</p>
          <button type="button" class="btn-primary" onclick="window.createNewLessonDraft()"><i class="fa-solid fa-plus"></i> Create New Lesson Plan</button>
        </div>
      `;
      return;
    }

    container.innerHTML = lessons.map(lesson => {
      const isCurrentlyEditing = currentEditingLessonId === lesson.id;
      return `
        <div class="saved-lesson-card ${isCurrentlyEditing ? 'highlight-save' : ''}" id="card-lesson-${lesson.id}">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; gap:8px;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="badge-pill ${lesson.badgeClass || 'badge-teal'}">${lesson.targetClass || 'Grade 5'}</span>
                <span style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">${lesson.subject ? lesson.subject.split(':')[0] : 'Curriculum'}</span>
              </div>
              <span class="badge-pill badge-purple" style="font-size:0.72rem; padding:3px 8px;"><i class="fa-regular fa-clock"></i> 50m</span>
            </div>

            <h4 style="font-size:1rem; font-weight:700; color:var(--text-main); margin:0 0 8px 0; line-height:1.4;">
              ${lesson.title || 'Untitled Lesson Plan'}
            </h4>

            <p style="font-size:0.8rem; color:var(--text-muted); line-height:1.45; margin-bottom:12px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
              ${lesson.objective || 'No objective provided.'}
            </p>

            <div style="font-size:0.76rem; color:var(--color-teal); font-weight:600; background:var(--bg-card-subtle); padding:6px 10px; border-radius:8px; border:1px solid var(--border-subtle); margin-bottom:14px;">
              <i class="fa-solid fa-certificate" style="color:var(--color-golden); margin-right:5px;"></i> ${lesson.standards || 'CCSS Aligned'}
            </div>
          </div>

          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.73rem; color:var(--text-muted); padding-top:10px; border-top:1px solid var(--border-light); margin-bottom:12px;">
              <span><i class="fa-solid fa-cloud-arrow-up" style="color:var(--color-teal); margin-right:4px;"></i> ${lesson.savedAt || 'Recently saved'}</span>
              ${isCurrentlyEditing ? '<span style="color:var(--color-teal); font-weight:700;">● Active in Builder</span>' : ''}
            </div>

            <div style="display:flex; gap:8px;">
              <button type="button" class="btn-primary" style="flex:1; justify-content:center; font-size:0.8rem; padding:7px 10px;" onclick="window.openLessonInBuilder('${lesson.id}')">
                <i class="fa-solid fa-pen-to-square"></i> Open in Builder
              </button>
              <button type="button" class="btn-secondary" style="padding:7px 11px; font-size:0.8rem;" title="Print Binder Sheet" onclick="window.printSingleLesson('${lesson.id}')">
                <i class="fa-solid fa-print"></i>
              </button>
              <button type="button" class="btn-secondary" style="padding:7px 11px; font-size:0.8rem; color:var(--color-red);" title="Delete Lesson Plan" onclick="window.deleteSavedLesson('${lesson.id}')">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Filter Saved Lessons
  window.filterSavedLessons = function () {
    const classFilter = document.getElementById('selectFilterLessonClass')?.value || 'all';
    const searchVal = document.getElementById('inputSearchSavedLessons')?.value || '';
    renderSavedLessonsArchive(classFilter, searchVal);
  };

  // Open Lesson in Builder
  window.openLessonInBuilder = function (lessonId) {
    const lessons = getSavedLessons();
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    currentEditingLessonId = lesson.id;

    if (document.getElementById('lessonPlanTitle')) document.getElementById('lessonPlanTitle').value = lesson.title || '';
    if (document.getElementById('lessonPlanClass')) document.getElementById('lessonPlanClass').value = lesson.targetClass || 'Grade 5 – Maple';
    if (document.getElementById('lessonPlanSubject')) document.getElementById('lessonPlanSubject').value = lesson.subject || 'Mathematics: Unit 1 (Linear Systems)';
    if (document.getElementById('lessonPlanObjective')) document.getElementById('lessonPlanObjective').value = lesson.objective || '';
    if (document.getElementById('lessonPlanStandards')) document.getElementById('lessonPlanStandards').value = lesson.standards || '';
    if (document.getElementById('lessonPhase1')) document.getElementById('lessonPhase1').value = lesson.phase1 || '';
    if (document.getElementById('lessonPhase2')) document.getElementById('lessonPhase2').value = lesson.phase2 || '';
    if (document.getElementById('lessonPhase3')) document.getElementById('lessonPhase3').value = lesson.phase3 || '';
    if (document.getElementById('lessonAccommodations')) document.getElementById('lessonAccommodations').value = lesson.accommodations || '';
    if (document.getElementById('lessonExitTicket')) document.getElementById('lessonExitTicket').value = lesson.exitTicket || '';

    const badge = document.getElementById('plbActivePlanBadge');
    if (badge) {
      badge.innerHTML = `<i class="fa-solid fa-pen-nib" style="margin-right:4px;"></i> Editing: ${lesson.title.substring(0, 24)}...`;
    }

    const statusEl = document.getElementById('plbStatusSaved');
    if (statusEl) {
      statusEl.textContent = `Loaded from Archive: ${lesson.title} • Last saved: ${lesson.savedAt || 'Earlier'}`;
    }

    const builder = document.getElementById('lessonBuilderSection');
    if (builder) builder.scrollIntoView({ behavior: 'smooth' });

    renderSavedLessonsArchive();
    showToast(`Loaded "${lesson.title}" into Lesson Builder for editing!`, 'info');
  };

  // Create New Blank Lesson Draft
  window.createNewLessonDraft = function () {
    switchPlanningTab('tabPlanLesson');

    currentEditingLessonId = null;

    if (document.getElementById('lessonPlanTitle')) {
      document.getElementById('lessonPlanTitle').value = '';
      document.getElementById('lessonPlanTitle').placeholder = 'Enter new lesson title (e.g. Photosynthesis & Cellular Respiration)...';
    }
    if (document.getElementById('lessonPlanObjective')) {
      document.getElementById('lessonPlanObjective').value = '';
      document.getElementById('lessonPlanObjective').placeholder = 'Students will be able to...';
    }
    if (document.getElementById('lessonPlanStandards')) {
      document.getElementById('lessonPlanStandards').value = '';
      document.getElementById('lessonPlanStandards').placeholder = 'e.g. NGSS.MS-LS1-2';
    }
    if (document.getElementById('lessonPhase1')) {
      document.getElementById('lessonPhase1').value = '';
      document.getElementById('lessonPhase1').placeholder = 'Phase 1 ("I Do"): Teacher modeling, direct explanation & demonstration...';
    }
    if (document.getElementById('lessonPhase2')) {
      document.getElementById('lessonPhase2').value = '';
      document.getElementById('lessonPhase2').placeholder = 'Phase 2 ("We Do"): Guided practice, partner work & collaborative problem-solving...';
    }
    if (document.getElementById('lessonPhase3')) {
      document.getElementById('lessonPhase3').value = '';
      document.getElementById('lessonPhase3').placeholder = 'Phase 3 ("You Do"): Independent practice, tiered small-group pulls...';
    }
    if (document.getElementById('lessonAccommodations')) {
      document.getElementById('lessonAccommodations').value = '';
      document.getElementById('lessonAccommodations').placeholder = 'IEP, 504 and ELL support accommodations...';
    }
    if (document.getElementById('lessonExitTicket')) {
      document.getElementById('lessonExitTicket').value = '';
      document.getElementById('lessonExitTicket').placeholder = '5-minute exit ticket or formative understanding check...';
    }

    const badge = document.getElementById('plbActivePlanBadge');
    if (badge) {
      badge.innerHTML = `<i class="fa-solid fa-sparkles" style="margin-right:4px;"></i> New Blank Plan Draft`;
    }

    const statusEl = document.getElementById('plbStatusSaved');
    if (statusEl) {
      statusEl.textContent = `Drafting New Plan • Not Yet Saved to Archive`;
    }

    const builder = document.getElementById('lessonBuilderSection');
    if (builder) builder.scrollIntoView({ behavior: 'smooth' });

    setTimeout(() => {
      document.getElementById('lessonPlanTitle')?.focus();
    }, 300);

    renderSavedLessonsArchive();
    showToast('New blank lesson draft ready. Enter your title and lesson plan!', 'success');
  };

  // Delete Saved Lesson
  window.deleteSavedLesson = function (lessonId) {
    const lessons = getSavedLessons();
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    if (!confirm(`Are you sure you want to delete lesson plan "${lesson.title}" from your Curriculum Archive?`)) return;

    const updated = lessons.filter(l => l.id !== lessonId);
    saveSavedLessons(updated);

    if (currentEditingLessonId === lessonId) {
      currentEditingLessonId = null;
    }

    renderSavedLessonsArchive();
    showToast(`Lesson plan "${lesson.title}" deleted from archive.`, 'info');
  };

  // Print Single Lesson
  window.printSingleLesson = function (lessonId) {
    window.openLessonInBuilder(lessonId);
    setTimeout(() => {
      window.print();
    }, 500);
  };

  // Save Active Lesson Plan to Archive and LocalStorage
  window.saveActiveLessonPlan = function () {
    const title = document.getElementById('lessonPlanTitle')?.value?.trim() || '';
    if (!title) {
      showToast('Please enter a Lesson Title before saving!', 'error');
      document.getElementById('lessonPlanTitle')?.focus();
      return;
    }

    const targetClass = document.getElementById('lessonPlanClass')?.value || 'Grade 5 – Maple';
    const subject = document.getElementById('lessonPlanSubject')?.value || 'Mathematics: Unit 1 (Linear Systems)';
    const objective = document.getElementById('lessonPlanObjective')?.value || '';
    const standards = document.getElementById('lessonPlanStandards')?.value || '';
    const phase1 = document.getElementById('lessonPhase1')?.value || '';
    const phase2 = document.getElementById('lessonPhase2')?.value || '';
    const phase3 = document.getElementById('lessonPhase3')?.value || '';
    const accommodations = document.getElementById('lessonAccommodations')?.value || '';
    const exitTicket = document.getElementById('lessonExitTicket')?.value || '';
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let lessons = getSavedLessons();
    let savedLessonId = currentEditingLessonId;

    // Check if we are updating existing or adding new
    const existingIndex = lessons.findIndex(l => (savedLessonId && l.id === savedLessonId) || (l.title && l.title.toLowerCase() === title.toLowerCase()));

    const planData = {
      id: existingIndex >= 0 ? lessons[existingIndex].id : ('lesson-' + Date.now()),
      title: title,
      targetClass: targetClass,
      subject: subject,
      objective: objective,
      standards: standards,
      phase1: phase1,
      phase2: phase2,
      phase3: phase3,
      accommodations: accommodations,
      exitTicket: exitTicket,
      savedAt: `Today, ${nowStr}`,
      badgeClass: targetClass.includes('5') ? 'badge-teal' : (targetClass.includes('6') ? 'badge-purple' : 'badge-golden')
    };

    if (existingIndex >= 0) {
      lessons[existingIndex] = planData;
      savedLessonId = planData.id;
    } else {
      lessons.unshift(planData);
      savedLessonId = planData.id;
    }

    currentEditingLessonId = savedLessonId;

    // Save to storage
    saveSavedLessons(lessons);
    try {
      localStorage.setItem('editnook_teacher_os_active_lesson_plan', JSON.stringify(planData));
    } catch (e) {}

    // Update status text
    const statusEl = document.getElementById('plbStatusSaved');
    if (statusEl) {
      statusEl.textContent = `Saved at ${nowStr} • 50 Mins Lesson Total • Curriculum Archive Synchronized`;
    }

    const badge = document.getElementById('plbActivePlanBadge');
    if (badge) {
      badge.innerHTML = `<i class="fa-solid fa-circle-check" style="margin-right:4px;"></i> Saved Plan: ${title.substring(0, 24)}...`;
    }

    // Render archive and scroll to it
    renderSavedLessonsArchive();

    const targetCard = document.getElementById('card-lesson-' + savedLessonId);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      targetCard.classList.add('highlight-save');
      setTimeout(() => targetCard.classList.remove('highlight-save'), 2500);
    }

    showToast(`Lesson plan "${title}" successfully saved to Curriculum Archive!`, 'success');
  };

  // Load Saved Lesson Plan from LocalStorage
  window.loadSavedLessonPlan = function () {
    try {
      const raw = localStorage.getItem('editnook_teacher_os_active_lesson_plan');
      if (!raw) return;
      const plan = JSON.parse(raw);
      if (plan.title && document.getElementById('lessonPlanTitle')) document.getElementById('lessonPlanTitle').value = plan.title;
      if (plan.targetClass && document.getElementById('lessonPlanClass')) document.getElementById('lessonPlanClass').value = plan.targetClass;
      if (plan.subject && document.getElementById('lessonPlanSubject')) document.getElementById('lessonPlanSubject').value = plan.subject;
      if (plan.objective && document.getElementById('lessonPlanObjective')) document.getElementById('lessonPlanObjective').value = plan.objective;
      if (plan.standards && document.getElementById('lessonPlanStandards')) document.getElementById('lessonPlanStandards').value = plan.standards;
      if (plan.phase1 && document.getElementById('lessonPhase1')) document.getElementById('lessonPhase1').value = plan.phase1;
      if (plan.phase2 && document.getElementById('lessonPhase2')) document.getElementById('lessonPhase2').value = plan.phase2;
      if (plan.phase3 && document.getElementById('lessonPhase3')) document.getElementById('lessonPhase3').value = plan.phase3;
      if (plan.accommodations && document.getElementById('lessonAccommodations')) document.getElementById('lessonAccommodations').value = plan.accommodations;
      if (plan.exitTicket && document.getElementById('lessonExitTicket')) document.getElementById('lessonExitTicket').value = plan.exitTicket;
      if (plan.savedAt && document.getElementById('plbStatusSaved')) {
        document.getElementById('plbStatusSaved').textContent = `Saved at ${plan.savedAt} • 50 Mins Lesson Total • Curriculum Archive Synchronized`;
      }
    } catch (e) {
      console.warn(e);
    }
  };

  // Reset Lesson Plan Defaults
  window.resetLessonPlanDefaults = function () {
    if (!confirm('Reset lesson plan form to standard Grade 5 Linear Equations demo?')) return;
    localStorage.removeItem('editnook_teacher_os_active_lesson_plan');
    window.useTemplate('tmpl-direct');
    showToast('Lesson plan restored to default demonstration layout.', 'info');
  };

  // Print Lesson Plan
  window.printLessonPlan = function () {
    window.print();
  };

  // 6. Render Unit Planner & CRUD Engine
  function getCurriculumUnits() {
    return getData(PLAN_STORAGE_KEY + '_units', DEFAULT_UNITS);
  }

  function saveCurriculumUnits(units) {
    saveData(PLAN_STORAGE_KEY + '_units', units);
  }

  function openAddUnitModal() {
    const modal = document.getElementById('curriculumUnitModal');
    if (!modal) return;
    document.getElementById('unitModalHeading').textContent = 'Add Curriculum Unit Roadmap';
    document.getElementById('unitEditId').value = '';
    document.getElementById('inputUnitTitle').value = '';
    document.getElementById('inputUnitSubject').value = '';
    document.getElementById('inputUnitDuration').value = '4 Weeks (16 Lessons)';
    document.getElementById('selectUnitStatus').value = 'Active Unit';
    document.getElementById('inputUnitProgress').value = 50;
    document.getElementById('unitProgressVal').textContent = '50%';
    document.getElementById('textareaUnitBigIdea').value = '';
    document.getElementById('inputUnitStandards').value = '';
    document.getElementById('inputUnitAssessment').value = '';
    modal.classList.add('active');
  }

  function openEditUnitModal(unitId) {
    const modal = document.getElementById('curriculumUnitModal');
    if (!modal) return;
    const units = getCurriculumUnits();
    const u = units.find(item => item.id === unitId);
    if (!u) return;
    document.getElementById('unitModalHeading').textContent = `Edit Unit: ${u.title}`;
    document.getElementById('unitEditId').value = u.id;
    document.getElementById('inputUnitTitle').value = u.title || '';
    document.getElementById('inputUnitSubject').value = u.subject || '';
    document.getElementById('inputUnitDuration').value = u.duration || '4 Weeks (16 Lessons)';
    document.getElementById('selectUnitStatus').value = u.status || 'Active Unit';
    const prog = u.progress !== undefined ? u.progress : 50;
    document.getElementById('inputUnitProgress').value = prog;
    document.getElementById('unitProgressVal').textContent = prog + '%';
    document.getElementById('textareaUnitBigIdea').value = u.bigIdea || '';
    document.getElementById('inputUnitStandards').value = u.standards || '';
    document.getElementById('inputUnitAssessment').value = u.assessment || '';
    modal.classList.add('active');
  }

  function saveCurriculumUnitFromModal() {
    const title = document.getElementById('inputUnitTitle')?.value.trim();
    const subject = document.getElementById('inputUnitSubject')?.value.trim();
    if (!title || !subject) {
      showToast('Please enter both unit title and subject.', 'error');
      return;
    }
    const editId = document.getElementById('unitEditId')?.value.trim();
    const duration = document.getElementById('inputUnitDuration')?.value.trim() || '4 Weeks (16 Lessons)';
    const status = document.getElementById('selectUnitStatus')?.value || 'Active Unit';
    const progress = parseInt(document.getElementById('inputUnitProgress')?.value, 10) || 0;
    const bigIdea = document.getElementById('textareaUnitBigIdea')?.value.trim() || '';
    const standards = document.getElementById('inputUnitStandards')?.value.trim() || '';
    const assessment = document.getElementById('inputUnitAssessment')?.value.trim() || '';

    let badgeClass = 'badge-teal';
    if (status === 'Completed') badgeClass = 'badge-success';
    else if (status === 'Upcoming') badgeClass = 'badge-purple';
    else if (status === 'Planned') badgeClass = 'badge-golden';

    const units = getCurriculumUnits();
    if (editId) {
      const idx = units.findIndex(u => u.id === editId);
      if (idx !== -1) {
        units[idx] = {
          ...units[idx],
          title,
          subject,
          duration,
          status,
          badgeClass,
          progress,
          bigIdea,
          standards,
          assessment
        };
        showToast(`Unit "${title}" updated successfully!`, 'success');
      }
    } else {
      units.push({
        id: 'unit-' + Date.now(),
        title,
        subject,
        duration,
        status,
        badgeClass,
        progress,
        bigIdea,
        standards,
        assessment
      });
      showToast(`New unit "${title}" added to roadmap!`, 'success');
    }

    saveCurriculumUnits(units);
    document.getElementById('curriculumUnitModal')?.classList.remove('active');
    renderUnitPlanner();
  }

  function deleteCurriculumUnit(unitId) {
    if (!confirm('Are you sure you want to delete this curriculum unit?')) return;
    let units = getCurriculumUnits();
    units = units.filter(u => u.id !== unitId);
    saveCurriculumUnits(units);
    renderUnitPlanner();
    showToast('Curriculum unit removed.', 'info');
  }

  function renderUnitPlanner() {
    const container = document.getElementById('unitsGridContainer');
    if (!container) return;

    const units = getCurriculumUnits();
    container.innerHTML = units.map(u => `
      <div class="unit-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span class="badge-pill ${u.badgeClass}">${u.status}</span>
            <span style="font-size:0.78rem; font-weight:700; color:var(--text-muted);">${u.duration}</span>
          </div>

          <h4 style="font-size:1.05rem; font-weight:700; color:var(--text-main); margin-bottom:6px;">${u.title}</h4>
          <div style="font-size:0.8rem; color:var(--color-teal); font-weight:600; margin-bottom:10px;">${u.subject}</div>

          <div style="font-size:0.8rem; color:var(--text-main); margin-bottom:10px; line-height:1.4;">
            <strong>Big Idea:</strong> ${u.bigIdea}
          </div>

          <div style="font-size:0.78rem; color:var(--text-muted); background:var(--bg-card-subtle); padding:6px 10px; border-radius:8px; border:1px solid var(--border-subtle); margin-bottom:12px;">
            <i class="fa-solid fa-certificate" style="color:var(--color-golden); margin-right:4px;"></i> Standards: ${(u.standards || '').replace(/â€¢/g, '•').replace(/â\x80\xa2/g, '•')}
          </div>

          <!-- Progress -->
          <div style="margin-bottom:14px;">
            <div style="display:flex; justify-content:space-between; font-size:0.75rem; font-weight:700; margin-bottom:4px;">
              <span>Unit Completion</span>
              <span style="color:var(--color-teal);">${u.progress}%</span>
            </div>
            <div style="height:6px; background:var(--bg-card-subtle); border-radius:3px; overflow:hidden;">
              <div style="width:${u.progress}%; height:100%; background:linear-gradient(90deg, var(--color-teal), #10B981); border-radius:3px;"></div>
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-subtle); padding-top:12px; gap:8px;">
          <span style="font-size:0.75rem; color:var(--text-muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:180px;"><i class="fa-solid fa-list-check"></i> ${u.assessment || 'Formative & Summative'}</span>
          <div style="display:flex; gap:6px;">
            <button class="btn-secondary" style="font-size:0.75rem; padding:4px 10px;" onclick="window.openEditUnitModal('${u.id}')"><i class="fa-solid fa-pen-to-square"></i> Edit</button>
            <button class="btn-secondary" style="font-size:0.75rem; padding:4px 8px; color:#ef4444;" onclick="window.deleteCurriculumUnit('${u.id}')" title="Delete Unit"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // 7. Reflective Teaching Journal & Daily Notes
  const REFLECTIONS_STORAGE_KEY = 'editnook_teacher_os_reflections';
  const DEFAULT_REFLECTIONS = [
    {
      id: "refl-1",
      date: "Nov 10, 2025",
      lesson: "Grade 6 Science: Mitosis Onion Root Microscopy",
      class: "Grade 6 – Orion",
      stars: 5,
      whatWorked: "Onion root tip slides were remarkably clear. Pairs collaborated exceptionally well during microscope focusing.",
      whatNext: "Need 10 more minutes for guided sketch labeling next time."
    },
    {
      id: "refl-2",
      date: "Nov 07, 2025",
      lesson: "Grade 5 Math: Two-Step Equations with Tiles",
      class: "Grade 5 – Maple",
      stars: 4,
      whatWorked: "Algebra tiles eliminated the sign error confusion with negative coefficients.",
      whatNext: "Re-check Liam Smith's understanding of isolated fractions on Thursday."
    }
  ];

  function getReflections() {
    const raw = localStorage.getItem(REFLECTIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(REFLECTIONS_STORAGE_KEY, JSON.stringify(DEFAULT_REFLECTIONS));
      return DEFAULT_REFLECTIONS;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return DEFAULT_REFLECTIONS;
    }
  }

  function saveReflections(list) {
    localStorage.setItem(REFLECTIONS_STORAGE_KEY, JSON.stringify(list));
  }

  function renderLessonReflection() {
    const list = document.getElementById('reflectionLogsContainer');
    if (!list) return;

    const reflections = getReflections();

    if (!reflections || reflections.length === 0) {
      list.innerHTML = `
        <div style="text-align:center; padding:32px 16px; color:var(--text-muted); background:var(--bg-light); border-radius:12px; border:1px dashed var(--border-light);">
          <i class="fa-solid fa-book-open" style="font-size:24px; color:var(--text-muted); margin-bottom:8px; display:block;"></i>
          <p style="margin:0; font-size:0.88rem;">No reflections logged yet. Fill out the form on the left to log your first reflection entry!</p>
        </div>
      `;
      return;
    }

    list.innerHTML = reflections.map(r => `
      <div class="card" style="padding:16px; border-radius:12px; margin-bottom:12px; border:1px solid var(--border-light); position:relative;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
          <div style="padding-right:24px;">
            <h5 style="font-size:0.92rem; font-weight:700; color:var(--text-main); margin:0;">${r.lesson}</h5>
            <div style="font-size:0.78rem; color:var(--text-muted); margin-top:2px;">${r.class || 'General Class'} • ${r.date}</div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="stars" style="color:var(--color-golden); font-size:0.85rem; letter-spacing:1px;">
              ${'★'.repeat(r.stars || 5)}${'☆'.repeat(5 - (r.stars || 5))}
            </div>
            <button class="btn-icon" style="color:var(--color-danger, #ef4444); background:none; border:none; cursor:pointer; font-size:0.85rem; padding:4px;" onclick="window.deleteReflectionEntry('${r.id}')" title="Delete reflection entry">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
        <p style="font-size:0.82rem; color:var(--text-main); margin:6px 0;"><strong>What Worked:</strong> ${r.whatWorked}</p>
        <p style="font-size:0.82rem; color:var(--text-muted); margin:0;"><strong>Action for Tomorrow:</strong> ${r.whatNext}</p>
      </div>
    `).join('');
  }

  function focusReflectionForm() {
    const reflSec = document.getElementById('reflectionSection');
    if (reflSec) reflSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const workedInput = document.getElementById('reflectionWorkedInput');
    if (workedInput) workedInput.focus();
    showToast("Ready to log today's lesson reflection!", "info");
  }

  function saveReflectionEntry() {
    const lessonEl = document.getElementById('reflectionLessonSelect');
    const ratingEl = document.getElementById('reflectionRatingSelect');
    const workedEl = document.getElementById('reflectionWorkedInput');
    const actionEl = document.getElementById('reflectionActionInput');

    const lessonText = lessonEl ? lessonEl.value : 'Daily Lesson';
    const ratingVal = ratingEl ? parseInt(ratingEl.value, 10) : 5;
    const workedText = workedEl ? workedEl.value.trim() : '';
    const actionText = actionEl ? actionEl.value.trim() : '';

    if (!workedText) {
      showToast("Please enter what worked well or an observation for today's reflection.", "warning");
      if (workedEl) workedEl.focus();
      return;
    }

    let classPart = "Grade 5/6";
    if (lessonText.includes(':')) {
      classPart = lessonText.split(':')[0].trim();
    }

    const todayDate = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

    const newEntry = {
      id: 'refl-' + Date.now(),
      date: todayDate,
      lesson: lessonText,
      class: classPart,
      stars: ratingVal || 5,
      whatWorked: workedText,
      whatNext: actionText || 'Continue planned progression and monitor independent practice.'
    };

    const currentList = getReflections();
    currentList.unshift(newEntry);
    saveReflections(currentList);
    renderLessonReflection();

    if (workedEl) workedEl.value = '';
    if (actionEl) actionEl.value = '';

    showToast("Reflection successfully saved to your teaching journal!", "success");
  }

  function deleteReflectionEntry(id) {
    if (!id) return;
    const currentList = getReflections().filter(r => r.id !== id);
    saveReflections(currentList);
    renderLessonReflection();
    showToast("Reflection entry removed.", "info");
  }

  // Emergency Snow Day Rebalancer & Rescheduling
  const BUMP_BACKUP_KEY = 'editnook_teacher_os_calendar_events_prebump';

  function advanceOneSchoolDay(dateStr) {
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    const d = parseInt(parts[2], 10);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + 1);

    // Skip weekend: Saturday (6) -> Monday (+2 days), Sunday (0) -> Monday (+1 day)
    if (dt.getDay() === 6) {
      dt.setDate(dt.getDate() + 2);
    } else if (dt.getDay() === 0) {
      dt.setDate(dt.getDate() + 1);
    }

    const ny = dt.getFullYear();
    const nm = String(dt.getMonth() + 1).padStart(2, '0');
    const nd = String(dt.getDate()).padStart(2, '0');
    return `${ny}-${nm}-${nd}`;
  }

  function bumpScheduleOneDay() {
    const allEvents = getCalendarEvents();

    // Backup original state before bumping
    localStorage.setItem(BUMP_BACKUP_KEY, JSON.stringify(allEvents));

    // Shift all non-holiday events on or after Nov 11, 2025 forward by 1 instructional day
    const updatedEvents = {};
    const eventsToShift = [];

    Object.keys(allEvents).forEach(dateKey => {
      const dayList = allEvents[dateKey];
      if (!Array.isArray(dayList)) return;

      dayList.forEach(evt => {
        // Keep holidays fixed on their calendar date
        if (evt.category === 'Holidays' || (evt.badgeClass && evt.badgeClass.includes('warning'))) {
          if (!updatedEvents[dateKey]) updatedEvents[dateKey] = [];
          updatedEvents[dateKey].push(evt);
        } else {
          // If date is >= 2025-11-11, shift forward by 1 school day
          if (dateKey >= '2025-11-11') {
            const newDate = advanceOneSchoolDay(dateKey);
            eventsToShift.push({ targetDate: newDate, evt: evt });
          } else {
            if (!updatedEvents[dateKey]) updatedEvents[dateKey] = [];
            updatedEvents[dateKey].push(evt);
          }
        }
      });
    });

    eventsToShift.forEach(item => {
      let tDate = item.targetDate;
      // If targetDate already has a Holiday, advance it to the next school day
      if (updatedEvents[tDate] && updatedEvents[tDate].some(e => e.category === 'Holidays')) {
        tDate = advanceOneSchoolDay(tDate);
      }
      if (!updatedEvents[tDate]) updatedEvents[tDate] = [];
      updatedEvents[tDate].push(item.evt);
    });

    saveCalendarEvents(updatedEvents);
    renderMonthlyCalendar(currentCalendarMonth, currentCalendarYear);

    // Update status badge in header
    const badge = document.getElementById('reschedulingStatusBadge');
    if (badge) {
      badge.className = 'badge-pill badge-teal';
      badge.style.background = '#ccfbf1';
      badge.style.color = '#0f766e';
      badge.style.fontWeight = '700';
      badge.innerHTML = `<i class="fa-solid fa-check"></i> Shifted +1 Day (${new Date().toLocaleDateString('en-US', {month:'short', day:'numeric'})})`;
    }

    // Render active notice banner with Undo button
    const noticeContainer = document.getElementById('bumpRebalanceNoticeContainer');
    if (noticeContainer) {
      noticeContainer.innerHTML = `
        <div id="bumpStatusNotice" style="margin-top:14px; padding:12px 16px; background:#f0fdf4; border:1px solid #86efac; border-radius:10px; color:#166534; font-size:0.86rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <i class="fa-solid fa-circle-check" style="color:#16a34a; margin-right:8px;"></i>
            <strong>Emergency Snow Day Rebalanced (+1 Day):</strong> All upcoming classes, homework assignments, and quizzes were shifted forward by 1 instructional day. Monthly calendar synchronized!
          </div>
          <button class="btn-secondary" style="font-size:0.75rem; padding:4px 10px; border-color:#86efac; color:#166534;" onclick="window.undoBumpSchedule()">
            <i class="fa-solid fa-rotate-left"></i> Undo Bump
          </button>
        </div>
      `;
    }

    showToast("Emergency Snow Day Rebalanced! +1 Instructional day shift applied to your calendar.", "success");
  }

  function undoBumpSchedule() {
    const rawBackup = localStorage.getItem(BUMP_BACKUP_KEY);
    if (rawBackup) {
      try {
        const restored = JSON.parse(rawBackup);
        saveCalendarEvents(restored);
      } catch (e) {
        localStorage.removeItem(CALENDAR_EVENTS_KEY);
      }
    } else {
      localStorage.removeItem(CALENDAR_EVENTS_KEY);
    }

    renderMonthlyCalendar(currentCalendarMonth, currentCalendarYear);

    const badge = document.getElementById('reschedulingStatusBadge');
    if (badge) {
      badge.className = 'badge-pill badge-warning';
      badge.style.background = '';
      badge.style.color = '';
      badge.textContent = 'Pacing Safe';
    }

    const noticeContainer = document.getElementById('bumpRebalanceNoticeContainer');
    if (noticeContainer) noticeContainer.innerHTML = '';

    showToast("Schedule rebalance undone. Calendar restored to original dates.", "info");
  }

  function executeCloneLesson() {
    const srcEl = document.getElementById('cloneSourceLesson');
    const tgtEl = document.getElementById('cloneTargetSection');
    const src = srcEl ? srcEl.value : 'Selected Lesson';
    const tgt = tgtEl ? tgtEl.value : 'Target Section';
    showToast(`Lesson successfully cloned to ${tgt}!`, "success");
  }

  function executeSwapPeriods() {
    const p1El = document.getElementById('swapPeriod1');
    const p2El = document.getElementById('swapPeriod2');
    const p1 = p1El ? p1El.value.split('(')[0].trim() : 'Period 1';
    const p2 = p2El ? p2El.value.split('(')[0].trim() : 'Period 2';
    showToast(`Period ${p1} and Period ${p2} schedules swapped successfully!`, "success");
  }

  // SPA Route Switcher
  function handleRoute() {
    const rawHash = window.location.hash || '#dashboard';
    const cleanHash = rawHash.replace('#', '').split('/')[0];
    const planView = document.getElementById('planningView');
    const classesView = document.getElementById('classesStudentsView');
    const schoolView = document.getElementById('schoolSetupView');
    const assessView = document.getElementById('assessmentGradingView');
    const attView = document.getElementById('attendanceBehaviorView');
    const commView = document.getElementById('communicationView');
    const toolsView = document.getElementById('classroomToolsView');
    const resView = document.getElementById('resourcesAdminView');
    const proView = document.getElementById('professionalWellbeingView');
    const setView = document.getElementById('settingsView');
    const bkView = document.getElementById('backupRestoreView');
    const hlpView = document.getElementById('helpSupportView');
    const dashboardView = document.getElementById('dashboardView');
    const placeholderPage = document.getElementById('placeholderPage');

    if (!planView) return;

    if (cleanHash === 'planning') {
      planView.style.display = 'block';
      if (classesView) classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (proView) proView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (bkView) bkView.style.display = 'none';
      if (hlpView) hlpView.style.display = 'none';
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');

      // Expand Planning accordion in sidebar
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'planning') g.classList.add('open');
        else g.classList.remove('open');
      });

      // Find active tab or default to tabPlanDaily
      const activeBtn = document.querySelector('#planningSubTabsBar .ws-tab.active');
      const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabPlanDaily';
      switchPlanningTab(activeTabId);
    } else {
      planView.style.display = 'none';
    }
  }

  // Initialize
  function init() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Planning sub-tabs bar
    document.querySelectorAll('#planningSubTabsBar .ws-tab').forEach(btn => {
      btn.addEventListener('click', function () {
        const tabId = this.getAttribute('data-tab');
        switchPlanningTab(tabId);
      });
    });

    // Sidebar linking to specific planning tabs
    document.querySelectorAll('.nav-sub-item[data-target-plan-tab]').forEach(item => {
      item.addEventListener('click', function (e) {
        window.location.hash = '#planning';
        const targetTab = this.getAttribute('data-target-plan-tab');
        if (targetTab) {
          switchPlanningTab(targetTab);
        }
      });
    });

    // Date nav for daily planner
    const btnPrevDay = document.getElementById('btnPrevDay');
    const btnNextDay = document.getElementById('btnNextDay');
    const btnToday = document.getElementById('btnJumpToday');

    if (btnPrevDay) {
      btnPrevDay.onclick = () => {
        currentPlanDate.setDate(currentPlanDate.getDate() - 1);
        renderDailyPlanner();
      };
    }
    if (btnNextDay) {
      btnNextDay.onclick = () => {
        currentPlanDate.setDate(currentPlanDate.getDate() + 1);
        renderDailyPlanner();
      };
    }
    if (btnToday) {
      btnToday.onclick = () => {
        currentPlanDate = new Date(2025, 10, 11);
        renderDailyPlanner();
      };
    }

    // Calendar month switcher
    const btnPrevMonth = document.getElementById('btnPrevMonth');
    const btnNextMonth = document.getElementById('btnNextMonth');
    if (btnPrevMonth) {
      btnPrevMonth.onclick = () => {
        if (currentCalendarMonth > 0) currentCalendarMonth--;
        else { currentCalendarMonth = 11; currentCalendarYear--; }
        renderMonthlyCalendar(currentCalendarMonth, currentCalendarYear);
      };
    }
    if (btnNextMonth) {
      btnNextMonth.onclick = () => {
        if (currentCalendarMonth < 11) currentCalendarMonth++;
        else { currentCalendarMonth = 0; currentCalendarYear++; }
        renderMonthlyCalendar(currentCalendarMonth, currentCalendarYear);
      };
    }

    // Bump Schedule button in Reschedule center
    const btnBumpSchedule = document.getElementById('btnBumpSchedule');
    if (btnBumpSchedule) {
      btnBumpSchedule.onclick = () => {
        showToast("All upcoming lessons shifted forward by +1 School Day! Calendar updated.", "success");
      };
    }

    // Save Lesson Plan Buttons (Top & Bottom)
    const btnSaveLesson = document.getElementById('btnSaveLessonPlan');
    if (btnSaveLesson) {
      btnSaveLesson.onclick = () => {
        window.saveActiveLessonPlan();
      };
    }
    const btnSaveLessonBottom = document.getElementById('btnSaveLessonPlanBottom');
    if (btnSaveLessonBottom) {
      btnSaveLessonBottom.onclick = () => {
        window.saveActiveLessonPlan();
      };
    }

    // Initial render of saved lessons archive
    renderSavedLessonsArchive();

    // Initial render of daily checklist & accommodations
    renderDailyChecklist();
    renderDailyAccommodations();

    // Initial render of year architecture, scope roadmap & reflection
    renderYearArchitecture();
    renderScopeRoadmap();
    renderPacingStandards();
    renderLessonReflection();

    // Restore saved lesson plan state from localStorage if available
    window.loadSavedLessonPlan();
  }

  // Global methods
  window.switchPlanningTab = switchPlanningTab;
  window.renderDailyPlanner = renderDailyPlanner;
  window.renderMonthlyCalendar = renderMonthlyCalendar;
  window.renderTemplateLibrary = renderTemplateLibrary;
  window.renderUnitPlanner = renderUnitPlanner;
  window.renderLessonReflection = renderLessonReflection;
  window.focusReflectionForm = focusReflectionForm;
  window.saveReflectionEntry = saveReflectionEntry;
  window.deleteReflectionEntry = deleteReflectionEntry;
  window.getReflections = getReflections;
  window.saveReflections = saveReflections;
  window.bumpScheduleOneDay = bumpScheduleOneDay;
  window.undoBumpSchedule = undoBumpSchedule;
  window.executeCloneLesson = executeCloneLesson;
  window.executeSwapPeriods = executeSwapPeriods;
  window.renderSavedLessonsArchive = renderSavedLessonsArchive;
  window.createNewLessonDraft = window.createNewLessonDraft;
  window.openLessonInBuilder = window.openLessonInBuilder;
  window.deleteSavedLesson = window.deleteSavedLesson;
  window.filterSavedLessons = window.filterSavedLessons;
  window.printSingleLesson = window.printSingleLesson;
  window.saveActiveLessonPlan = window.saveActiveLessonPlan;
  window.loadSavedLessonPlan = window.loadSavedLessonPlan;
  window.resetLessonPlanDefaults = window.resetLessonPlanDefaults;
  window.printLessonPlan = window.printLessonPlan;
  window.insertLessonChip = window.insertLessonChip;
  window.promptAddStandard = window.promptAddStandard;
  window.toggleChecklistItem = window.toggleChecklistItem;
  window.addDailyChecklistItem = window.addDailyChecklistItem;
  window.deleteChecklistItem = window.deleteChecklistItem;
  window.toggleEditDailyAccommodations = window.toggleEditDailyAccommodations;
  window.cancelEditDailyAccommodations = window.cancelEditDailyAccommodations;
  window.saveDailyAccommodations = window.saveDailyAccommodations;
  window.jumpToNextSchoolDay = window.jumpToNextSchoolDay;
  window.navigateToTimetableSetup = window.navigateToTimetableSetup;
  window.openCalendarEventModal = openCalendarEventModal;
  window.openCalendarDayModal = openCalendarDayModal;
  window.handleCalendarModalDateChange = handleCalendarModalDateChange;
  window.handleCalendarCategoryChange = handleCalendarCategoryChange;
  window.editCalendarEvent = editCalendarEvent;
  window.cancelCalendarEdit = cancelCalendarEdit;
  window.saveCalendarEventFromModal = saveCalendarEventFromModal;
  window.deleteCalendarEvent = deleteCalendarEvent;
  window.getCalendarEvents = getCalendarEvents;
  window.saveCalendarEvents = saveCalendarEvents;
  window.renderYearArchitecture = renderYearArchitecture;
  window.renderScopeRoadmap = renderScopeRoadmap;
  window.openAddTermModal = openAddTermModal;
  window.openEditTermModal = openEditTermModal;
  window.saveCurriculumTermFromModal = saveCurriculumTermFromModal;
  window.deleteCurriculumTerm = deleteCurriculumTerm;
  window.setCurrentTerm = setCurrentTerm;
  window.openAdjustDaysModal = openAdjustDaysModal;
  window.calcAcademicRemainingDays = calcAcademicRemainingDays;
  window.saveAcademicDaysFromModal = saveAcademicDaysFromModal;
  window.openAddRoadmapModal = openAddRoadmapModal;
  window.openEditRoadmapModal = openEditRoadmapModal;
  window.saveRoadmapFromModal = saveRoadmapFromModal;
  window.getCurriculumTerms = getCurriculumTerms;
  window.saveCurriculumTerms = saveCurriculumTerms;
  window.getCurriculumMetrics = getCurriculumMetrics;
  window.saveCurriculumMetrics = saveCurriculumMetrics;
  window.getScopeRoadmap = getScopeRoadmap;
  window.saveScopeRoadmap = saveScopeRoadmap;

  window.openCreateTemplateModal = openCreateTemplateModal;
  window.saveCustomTemplateFromModal = saveCustomTemplateFromModal;
  window.deleteCustomTemplate = deleteCustomTemplate;
  window.openAddUnitModal = openAddUnitModal;
  window.openEditUnitModal = openEditUnitModal;
  window.saveCurriculumUnitFromModal = saveCurriculumUnitFromModal;
  window.deleteCurriculumUnit = deleteCurriculumUnit;
  window.promptAddCustomStrategy = promptAddCustomStrategy;

  window.renderPacingStandards = renderPacingStandards;
  window.openAddStandardModal = openAddStandardModal;
  window.openEditStandardModal = openEditStandardModal;
  window.handlePacingStatusChange = handlePacingStatusChange;
  window.savePacingStandardFromModal = savePacingStandardFromModal;
  window.deletePacingStandard = deletePacingStandard;
  window.syncPacingStandards = syncPacingStandards;
  window.getPacingStandards = getPacingStandards;
  window.savePacingStandards = savePacingStandards;

  // Run init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();



/* === FILE: assessment-grading.js === */
/**
 * EditNook Teacher OS - Assessment & Grading Module
 * Handles Assignments Manager, Gradebook Matrix, Term Grades, Test Planner,
 * Rubrics Builder, Standards-Based Grading, Missing Work, What-If Analytics,
 * Progress Reports & Report Card Transcripts
 */

(function () {
  const ASSIGNMENTS_KEY = 'editnook_teacher_os_assignments';
  const GRADEBOOK_KEY = 'editnook_teacher_os_gradebook';
  const MISSING_WORK_KEY = 'editnook_teacher_os_missing_work';

  // Default Assignments Data
  const DEFAULT_ASSIGNMENTS = [
    {
      id: "asg-1",
      title: "Homework 1: One-Step Equation Proofs",
      class: "Grade 5 – Maple",
      category: "Homework",
      badgeClass: "badge-teal",
      dueDate: "Nov 04, 2025",
      points: 20,
      weight: "10%",
      submitted: 28,
      total: 28,
      status: "Graded",
      statusClass: "badge-success"
    },
    {
      id: "asg-2",
      title: "Quiz 1: Algebraic Inverse Operations",
      class: "Grade 5 – Maple",
      category: "Quiz",
      badgeClass: "badge-purple",
      dueDate: "Nov 07, 2025",
      points: 50,
      weight: "20%",
      submitted: 27,
      total: 28,
      status: "Graded",
      statusClass: "badge-success"
    },
    {
      id: "asg-3",
      title: "Lab Report 1: Onion Root Mitosis Microscopy",
      class: "Grade 6 – Orion",
      category: "Lab Practical",
      badgeClass: "badge-golden",
      dueDate: "Nov 12, 2025",
      points: 100,
      weight: "25%",
      submitted: 26,
      total: 28,
      status: "Needs Grading",
      statusClass: "badge-warning"
    },
    {
      id: "asg-4",
      title: "Unit 2 Summative: Two-Step Equations with Tiles",
      class: "Grade 5 – Maple",
      category: "Unit Test",
      badgeClass: "badge-danger",
      dueDate: "Nov 14, 2025",
      points: 100,
      weight: "30%",
      submitted: 28,
      total: 28,
      status: "Upcoming",
      statusClass: "badge-default"
    },
    {
      id: "asg-5",
      title: "STEM Project: HC-SR04 Sonar Arduino Calibration",
      class: "Grade 7 – Aurora",
      category: "Project",
      badgeClass: "badge-teal",
      dueDate: "Nov 18, 2025",
      points: 100,
      weight: "25%",
      submitted: 25,
      total: 26,
      status: "Needs Grading",
      statusClass: "badge-warning"
    },
    {
      id: "asg-6",
      title: "Homework 2: Repeating Decimals to Fractions",
      class: "Grade 5 – Cedar",
      category: "Homework",
      badgeClass: "badge-teal",
      dueDate: "Nov 10, 2025",
      points: 20,
      weight: "10%",
      submitted: 27,
      total: 27,
      status: "Graded",
      statusClass: "badge-success"
    }
  ];

  // Default Gradebook Students & Scores (All 6 Classes across Terms)
  const DEFAULT_STUDENTS_GRADES = [
    { id: "stu-1", name: "Emma Johnson", rollNo: "STU-2025-001", class: "Grade 5 – Maple", hw1: 20, quiz1: 48, lab1: 96, test1: 98, midterm: 95, terms: { "Term 2": { hw1: 20, quiz1: 48, lab1: 96, test1: 98, midterm: 95 }, "Term 1": { hw1: 19, quiz1: 46, lab1: 94, test1: 95, midterm: 93 }, "Full Year": { hw1: 20, quiz1: 47, lab1: 95, test1: 97, midterm: 94 } } },
    { id: "stu-2", name: "Liam Smith", rollNo: "STU-2025-002", class: "Grade 5 – Maple", hw1: 17, quiz1: 41, lab1: 82, test1: 85, midterm: 84, terms: { "Term 2": { hw1: 17, quiz1: 41, lab1: 82, test1: 85, midterm: 84 }, "Term 1": { hw1: 16, quiz1: 39, lab1: 78, test1: 80, midterm: 81 }, "Full Year": { hw1: 17, quiz1: 40, lab1: 80, test1: 83, midterm: 83 } } },
    { id: "stu-3", name: "Olivia Davis", rollNo: "STU-2025-003", class: "Grade 5 – Maple", hw1: 19, quiz1: 45, lab1: 90, test1: 92, midterm: 89, terms: { "Term 2": { hw1: 19, quiz1: 45, lab1: 90, test1: 92, midterm: 89 }, "Term 1": { hw1: 18, quiz1: 44, lab1: 88, test1: 90, midterm: 87 }, "Full Year": { hw1: 19, quiz1: 45, lab1: 89, test1: 91, midterm: 88 } } },
    { id: "stu-4", name: "Noah Williams", rollNo: "STU-2025-004", class: "Grade 5 – Maple", hw1: 18, quiz1: 44, lab1: 88, test1: 86, midterm: 88, terms: { "Term 2": { hw1: 18, quiz1: 44, lab1: 88, test1: 86, midterm: 88 }, "Term 1": { hw1: 18, quiz1: 42, lab1: 85, test1: 84, midterm: 86 }, "Full Year": { hw1: 18, quiz1: 43, lab1: 87, test1: 85, midterm: 87 } } },
    { id: "stu-5", name: "Sophia Martinez", rollNo: "STU-2025-005", class: "Grade 5 – Maple", hw1: 14, quiz1: 35, lab1: 72, test1: 74, midterm: 70, terms: { "Term 2": { hw1: 14, quiz1: 35, lab1: 72, test1: 74, midterm: 70 }, "Term 1": { hw1: 13, quiz1: 33, lab1: 68, test1: 70, midterm: 68 }, "Full Year": { hw1: 14, quiz1: 34, lab1: 70, test1: 72, midterm: 69 } } },
    { id: "stu-6", name: "Lucas Brown", rollNo: "STU-2025-006", class: "Grade 5 – Maple", hw1: 20, quiz1: 49, lab1: 98, test1: 96, midterm: 97, terms: { "Term 2": { hw1: 20, quiz1: 49, lab1: 98, test1: 96, midterm: 97 }, "Term 1": { hw1: 20, quiz1: 48, lab1: 96, test1: 95, midterm: 95 }, "Full Year": { hw1: 20, quiz1: 49, lab1: 97, test1: 96, midterm: 96 } } },
    { id: "stu-7", name: "Ava Wilson", rollNo: "STU-2025-007", class: "Grade 5 – Maple", hw1: 19, quiz1: 46, lab1: 92, test1: 90, midterm: 93, terms: { "Term 2": { hw1: 19, quiz1: 46, lab1: 92, test1: 90, midterm: 93 }, "Term 1": { hw1: 18, quiz1: 45, lab1: 90, test1: 88, midterm: 90 }, "Full Year": { hw1: 19, quiz1: 46, lab1: 91, test1: 89, midterm: 92 } } },
    { id: "stu-8", name: "Mason Taylor", rollNo: "STU-2025-008", class: "Grade 5 – Maple", hw1: 16, quiz1: 40, lab1: 80, test1: 78, midterm: 82, terms: { "Term 2": { hw1: 16, quiz1: 40, lab1: 80, test1: 78, midterm: 82 }, "Term 1": { hw1: 15, quiz1: 38, lab1: 76, test1: 75, midterm: 79 }, "Full Year": { hw1: 16, quiz1: 39, lab1: 78, test1: 77, midterm: 81 } } },
    { id: "stu-9", name: "Isabella Anderson", rollNo: "STU-2025-009", class: "Grade 5 – Maple", hw1: 20, quiz1: 50, lab1: 95, test1: 94, midterm: 96, terms: { "Term 2": { hw1: 20, quiz1: 50, lab1: 95, test1: 94, midterm: 96 }, "Term 1": { hw1: 19, quiz1: 49, lab1: 93, test1: 92, midterm: 94 }, "Full Year": { hw1: 20, quiz1: 50, lab1: 94, test1: 93, midterm: 95 } } },
    { id: "stu-10", name: "Ethan Thomas", rollNo: "STU-2025-010", class: "Grade 5 – Maple", hw1: 15, quiz1: 38, lab1: 75, test1: 79, midterm: 76, terms: { "Term 2": { hw1: 15, quiz1: 38, lab1: 75, test1: 79, midterm: 76 }, "Term 1": { hw1: 14, quiz1: 36, lab1: 72, test1: 75, midterm: 73 }, "Full Year": { hw1: 15, quiz1: 37, lab1: 74, test1: 77, midterm: 75 } } },
    { id: "stu-11", name: "Harper Jackson", rollNo: "STU-2025-011", class: "Grade 5 – Cedar", hw1: 19, quiz1: 46, lab1: 93, test1: 94, midterm: 92, terms: { "Term 2": { hw1: 19, quiz1: 46, lab1: 93, test1: 94, midterm: 92 }, "Term 1": { hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90 }, "Full Year": { hw1: 19, quiz1: 46, lab1: 92, test1: 93, midterm: 91 } } },
    { id: "stu-12", name: "Alexander White", rollNo: "STU-2025-012", class: "Grade 5 – Cedar", hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85, terms: { "Term 2": { hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85 }, "Term 1": { hw1: 16, quiz1: 40, lab1: 83, test1: 84, midterm: 82 }, "Full Year": { hw1: 17, quiz1: 41, lab1: 85, test1: 86, midterm: 84 } } },
    { id: "stu-13", name: "Charlotte Harris", rollNo: "STU-2025-013", class: "Grade 5 – Cedar", hw1: 20, quiz1: 48, lab1: 96, test1: 97, midterm: 95, terms: { "Term 2": { hw1: 20, quiz1: 48, lab1: 96, test1: 97, midterm: 95 }, "Term 1": { hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93 }, "Full Year": { hw1: 20, quiz1: 48, lab1: 95, test1: 96, midterm: 94 } } },
    { id: "stu-14", name: "James Martin", rollNo: "STU-2025-014", class: "Grade 5 – Cedar", hw1: 16, quiz1: 39, lab1: 80, test1: 81, midterm: 79, terms: { "Term 2": { hw1: 16, quiz1: 39, lab1: 80, test1: 81, midterm: 79 }, "Term 1": { hw1: 15, quiz1: 38, lab1: 77, test1: 78, midterm: 77 }, "Full Year": { hw1: 16, quiz1: 39, lab1: 79, test1: 80, midterm: 78 } } },
    { id: "stu-15", name: "Mia Thompson", rollNo: "STU-2025-015", class: "Grade 5 – Cedar", hw1: 18, quiz1: 45, lab1: 90, test1: 91, midterm: 89, terms: { "Term 2": { hw1: 18, quiz1: 45, lab1: 90, test1: 91, midterm: 89 }, "Term 1": { hw1: 18, quiz1: 43, lab1: 88, test1: 89, midterm: 87 }, "Full Year": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88 } } },
    { id: "stu-16", name: "Benjamin Clark", rollNo: "STU-2025-016", class: "Grade 5 – Cedar", hw1: 13, quiz1: 32, lab1: 65, test1: 67, midterm: 64, terms: { "Term 2": { hw1: 13, quiz1: 32, lab1: 65, test1: 67, midterm: 64 }, "Term 1": { hw1: 12, quiz1: 30, lab1: 62, test1: 63, midterm: 61 }, "Full Year": { hw1: 13, quiz1: 31, lab1: 64, test1: 65, midterm: 63 } } },
    { id: "stu-17", name: "Amelia Lewis", rollNo: "STU-2025-017", class: "Grade 5 – Cedar", hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93, terms: { "Term 2": { hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93 }, "Term 1": { hw1: 18, quiz1: 45, lab1: 92, test1: 93, midterm: 91 }, "Full Year": { hw1: 19, quiz1: 46, lab1: 93, test1: 94, midterm: 92 } } },
    { id: "stu-18", name: "Lucas Walker", rollNo: "STU-2025-018", class: "Grade 5 – Cedar", hw1: 17, quiz1: 43, lab1: 87, test1: 88, midterm: 86, terms: { "Term 2": { hw1: 17, quiz1: 43, lab1: 87, test1: 88, midterm: 86 }, "Term 1": { hw1: 17, quiz1: 41, lab1: 84, test1: 85, midterm: 83 }, "Full Year": { hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85 } } },
    { id: "stu-19", name: "Evelyn Robinson", rollNo: "STU-2025-019", class: "Grade 5 – Cedar", hw1: 16, quiz1: 40, lab1: 82, test1: 83, midterm: 81, terms: { "Term 2": { hw1: 16, quiz1: 40, lab1: 82, test1: 83, midterm: 81 }, "Term 1": { hw1: 15, quiz1: 39, lab1: 79, test1: 80, midterm: 78 }, "Full Year": { hw1: 16, quiz1: 40, lab1: 81, test1: 82, midterm: 80 } } },
    { id: "stu-20", name: "Henry Young", rollNo: "STU-2025-020", class: "Grade 5 – Cedar", hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90, terms: { "Term 2": { hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90 }, "Term 1": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88 }, "Full Year": { hw1: 18, quiz1: 45, lab1: 90, test1: 91, midterm: 89 } } },
    { id: "stu-21", name: "Oliver Hall", rollNo: "STU-2025-021", class: "Grade 6 – Orion", hw1: 20, quiz1: 49, lab1: 98, test1: 97, midterm: 98, terms: { "Term 2": { hw1: 20, quiz1: 49, lab1: 98, test1: 97, midterm: 98 }, "Term 1": { hw1: 20, quiz1: 48, lab1: 96, test1: 95, midterm: 96 }, "Full Year": { hw1: 20, quiz1: 49, lab1: 97, test1: 96, midterm: 97 } } },
    { id: "stu-22", name: "Abigail Allen", rollNo: "STU-2025-022", class: "Grade 6 – Orion", hw1: 19, quiz1: 46, lab1: 92, test1: 93, midterm: 91, terms: { "Term 2": { hw1: 19, quiz1: 46, lab1: 92, test1: 93, midterm: 91 }, "Term 1": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 89 }, "Full Year": { hw1: 19, quiz1: 45, lab1: 91, test1: 92, midterm: 90 } } },
    { id: "stu-23", name: "Elijah King", rollNo: "STU-2025-023", class: "Grade 6 – Orion", hw1: 18, quiz1: 44, lab1: 88, test1: 89, midterm: 87, terms: { "Term 2": { hw1: 18, quiz1: 44, lab1: 88, test1: 89, midterm: 87 }, "Term 1": { hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85 }, "Full Year": { hw1: 18, quiz1: 43, lab1: 87, test1: 88, midterm: 86 } } },
    { id: "stu-24", name: "Emily Wright", rollNo: "STU-2025-024", class: "Grade 6 – Orion", hw1: 20, quiz1: 48, lab1: 95, test1: 96, midterm: 94, terms: { "Term 2": { hw1: 20, quiz1: 48, lab1: 95, test1: 96, midterm: 94 }, "Term 1": { hw1: 19, quiz1: 47, lab1: 93, test1: 94, midterm: 92 }, "Full Year": { hw1: 20, quiz1: 48, lab1: 94, test1: 95, midterm: 93 } } },
    { id: "stu-25", name: "William Scott", rollNo: "STU-2025-025", class: "Grade 6 – Orion", hw1: 16, quiz1: 39, lab1: 79, test1: 80, midterm: 78, terms: { "Term 2": { hw1: 16, quiz1: 39, lab1: 79, test1: 80, midterm: 78 }, "Term 1": { hw1: 15, quiz1: 37, lab1: 76, test1: 77, midterm: 75 }, "Full Year": { hw1: 16, quiz1: 38, lab1: 78, test1: 79, midterm: 77 } } },
    { id: "stu-26", name: "Elizabeth Green", rollNo: "STU-2025-026", class: "Grade 6 – Orion", hw1: 19, quiz1: 47, lab1: 93, test1: 94, midterm: 92, terms: { "Term 2": { hw1: 19, quiz1: 47, lab1: 93, test1: 94, midterm: 92 }, "Term 1": { hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90 }, "Full Year": { hw1: 19, quiz1: 46, lab1: 92, test1: 93, midterm: 91 } } },
    { id: "stu-27", name: "Jackson Adams", rollNo: "STU-2025-027", class: "Grade 6 – Orion", hw1: 15, quiz1: 37, lab1: 74, test1: 75, midterm: 73, terms: { "Term 2": { hw1: 15, quiz1: 37, lab1: 74, test1: 75, midterm: 73 }, "Term 1": { hw1: 14, quiz1: 35, lab1: 71, test1: 72, midterm: 70 }, "Full Year": { hw1: 15, quiz1: 36, lab1: 73, test1: 74, midterm: 72 } } },
    { id: "stu-28", name: "Avery Baker", rollNo: "STU-2025-028", class: "Grade 6 – Orion", hw1: 19, quiz1: 45, lab1: 91, test1: 92, midterm: 90, terms: { "Term 2": { hw1: 19, quiz1: 45, lab1: 91, test1: 92, midterm: 90 }, "Term 1": { hw1: 18, quiz1: 43, lab1: 88, test1: 89, midterm: 88 }, "Full Year": { hw1: 19, quiz1: 44, lab1: 90, test1: 91, midterm: 89 } } },
    { id: "stu-29", name: "Samuel Nelson", rollNo: "STU-2025-029", class: "Grade 6 – Orion", hw1: 17, quiz1: 42, lab1: 85, test1: 86, midterm: 84, terms: { "Term 2": { hw1: 17, quiz1: 42, lab1: 85, test1: 86, midterm: 84 }, "Term 1": { hw1: 16, quiz1: 40, lab1: 82, test1: 83, midterm: 82 }, "Full Year": { hw1: 17, quiz1: 41, lab1: 84, test1: 85, midterm: 83 } } },
    { id: "stu-30", name: "Ella Carter", rollNo: "STU-2025-030", class: "Grade 6 – Orion", hw1: 20, quiz1: 48, lab1: 96, test1: 97, midterm: 95, terms: { "Term 2": { hw1: 20, quiz1: 48, lab1: 96, test1: 97, midterm: 95 }, "Term 1": { hw1: 19, quiz1: 46, lab1: 94, test1: 95, midterm: 93 }, "Full Year": { hw1: 20, quiz1: 47, lab1: 95, test1: 96, midterm: 94 } } },
    { id: "stu-31", name: "Scarlett Mitchell", rollNo: "STU-2025-031", class: "Grade 6 – Atlas", hw1: 19, quiz1: 46, lab1: 92, test1: 93, midterm: 91, terms: { "Term 2": { hw1: 19, quiz1: 46, lab1: 92, test1: 93, midterm: 91 }, "Term 1": { hw1: 18, quiz1: 44, lab1: 90, test1: 91, midterm: 89 }, "Full Year": { hw1: 19, quiz1: 45, lab1: 91, test1: 92, midterm: 90 } } },
    { id: "stu-32", name: "Jack Perez", rollNo: "STU-2025-032", class: "Grade 6 – Atlas", hw1: 17, quiz1: 41, lab1: 83, test1: 84, midterm: 82, terms: { "Term 2": { hw1: 17, quiz1: 41, lab1: 83, test1: 84, midterm: 82 }, "Term 1": { hw1: 16, quiz1: 39, lab1: 80, test1: 81, midterm: 79 }, "Full Year": { hw1: 17, quiz1: 40, lab1: 82, test1: 83, midterm: 81 } } },
    { id: "stu-33", name: "Grace Roberts", rollNo: "STU-2025-033", class: "Grade 6 – Atlas", hw1: 20, quiz1: 49, lab1: 97, test1: 98, midterm: 96, terms: { "Term 2": { hw1: 20, quiz1: 49, lab1: 97, test1: 98, midterm: 96 }, "Term 1": { hw1: 20, quiz1: 48, lab1: 95, test1: 96, midterm: 94 }, "Full Year": { hw1: 20, quiz1: 49, lab1: 96, test1: 97, midterm: 95 } } },
    { id: "stu-34", name: "Aiden Turner", rollNo: "STU-2025-034", class: "Grade 6 – Atlas", hw1: 16, quiz1: 40, lab1: 81, test1: 82, midterm: 80, terms: { "Term 2": { hw1: 16, quiz1: 40, lab1: 81, test1: 82, midterm: 80 }, "Term 1": { hw1: 15, quiz1: 38, lab1: 78, test1: 79, midterm: 77 }, "Full Year": { hw1: 16, quiz1: 39, lab1: 80, test1: 81, midterm: 79 } } },
    { id: "stu-35", name: "Chloe Phillips", rollNo: "STU-2025-035", class: "Grade 6 – Atlas", hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88, terms: { "Term 2": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88 }, "Term 1": { hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85 }, "Full Year": { hw1: 18, quiz1: 43, lab1: 88, test1: 89, midterm: 87 } } },
    { id: "stu-36", name: "Caleb Campbell", rollNo: "STU-2025-036", class: "Grade 6 – Atlas", hw1: 13, quiz1: 31, lab1: 64, test1: 66, midterm: 63, terms: { "Term 2": { hw1: 13, quiz1: 31, lab1: 64, test1: 66, midterm: 63 }, "Term 1": { hw1: 12, quiz1: 29, lab1: 61, test1: 62, midterm: 60 }, "Full Year": { hw1: 13, quiz1: 30, lab1: 63, test1: 64, midterm: 62 } } },
    { id: "stu-37", name: "Victoria Parker", rollNo: "STU-2025-037", class: "Grade 6 – Atlas", hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93, terms: { "Term 2": { hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93 }, "Term 1": { hw1: 18, quiz1: 45, lab1: 92, test1: 93, midterm: 91 }, "Full Year": { hw1: 19, quiz1: 46, lab1: 93, test1: 94, midterm: 92 } } },
    { id: "stu-38", name: "Owen Evans", rollNo: "STU-2025-038", class: "Grade 6 – Atlas", hw1: 18, quiz1: 45, lab1: 90, test1: 91, midterm: 89, terms: { "Term 2": { hw1: 18, quiz1: 45, lab1: 90, test1: 91, midterm: 89 }, "Term 1": { hw1: 17, quiz1: 43, lab1: 87, test1: 88, midterm: 86 }, "Full Year": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88 } } },
    { id: "stu-39", name: "Penelope Edwards", rollNo: "STU-2025-039", class: "Grade 6 – Atlas", hw1: 17, quiz1: 43, lab1: 87, test1: 88, midterm: 86, terms: { "Term 2": { hw1: 17, quiz1: 43, lab1: 87, test1: 88, midterm: 86 }, "Term 1": { hw1: 17, quiz1: 41, lab1: 84, test1: 85, midterm: 83 }, "Full Year": { hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85 } } },
    { id: "stu-40", name: "Wyatt Collins", rollNo: "STU-2025-040", class: "Grade 6 – Atlas", hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90, terms: { "Term 2": { hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90 }, "Term 1": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88 }, "Full Year": { hw1: 18, quiz1: 45, lab1: 90, test1: 91, midterm: 89 } } },
    { id: "stu-41", name: "Riley Stewart", rollNo: "STU-2025-041", class: "Grade 7 – Aurora", hw1: 20, quiz1: 50, lab1: 99, test1: 100, midterm: 98, terms: { "Term 2": { hw1: 20, quiz1: 50, lab1: 99, test1: 100, midterm: 98 }, "Term 1": { hw1: 20, quiz1: 49, lab1: 97, test1: 98, midterm: 97 }, "Full Year": { hw1: 20, quiz1: 50, lab1: 98, test1: 99, midterm: 98 } } },
    { id: "stu-42", name: "Gabriel Sanchez", rollNo: "STU-2025-042", class: "Grade 7 – Aurora", hw1: 19, quiz1: 46, lab1: 93, test1: 94, midterm: 92, terms: { "Term 2": { hw1: 19, quiz1: 46, lab1: 93, test1: 94, midterm: 92 }, "Term 1": { hw1: 18, quiz1: 44, lab1: 90, test1: 91, midterm: 89 }, "Full Year": { hw1: 19, quiz1: 45, lab1: 92, test1: 93, midterm: 91 } } },
    { id: "stu-43", name: "Zoey Morris", rollNo: "STU-2025-043", class: "Grade 7 – Aurora", hw1: 20, quiz1: 48, lab1: 96, test1: 97, midterm: 95, terms: { "Term 2": { hw1: 20, quiz1: 48, lab1: 96, test1: 97, midterm: 95 }, "Term 1": { hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93 }, "Full Year": { hw1: 20, quiz1: 48, lab1: 95, test1: 96, midterm: 94 } } },
    { id: "stu-44", name: "Julian Rogers", rollNo: "STU-2025-044", class: "Grade 7 – Aurora", hw1: 18, quiz1: 44, lab1: 88, test1: 89, midterm: 87, terms: { "Term 2": { hw1: 18, quiz1: 44, lab1: 88, test1: 89, midterm: 87 }, "Term 1": { hw1: 17, quiz1: 42, lab1: 85, test1: 86, midterm: 84 }, "Full Year": { hw1: 18, quiz1: 43, lab1: 87, test1: 88, midterm: 86 } } },
    { id: "stu-45", name: "Hannah Reed", rollNo: "STU-2025-045", class: "Grade 7 – Aurora", hw1: 17, quiz1: 43, lab1: 86, test1: 87, midterm: 85, terms: { "Term 2": { hw1: 17, quiz1: 43, lab1: 86, test1: 87, midterm: 85 }, "Term 1": { hw1: 17, quiz1: 41, lab1: 83, test1: 84, midterm: 82 }, "Full Year": { hw1: 17, quiz1: 42, lab1: 85, test1: 86, midterm: 84 } } },
    { id: "stu-46", name: "Levi Cook", rollNo: "STU-2025-046", class: "Grade 7 – Aurora", hw1: 15, quiz1: 37, lab1: 75, test1: 76, midterm: 74, terms: { "Term 2": { hw1: 15, quiz1: 37, lab1: 75, test1: 76, midterm: 74 }, "Term 1": { hw1: 14, quiz1: 35, lab1: 72, test1: 73, midterm: 71 }, "Full Year": { hw1: 15, quiz1: 36, lab1: 74, test1: 75, midterm: 73 } } },
    { id: "stu-47", name: "Lillian Morgan", rollNo: "STU-2025-047", class: "Grade 7 – Aurora", hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93, terms: { "Term 2": { hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93 }, "Term 1": { hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90 }, "Full Year": { hw1: 19, quiz1: 46, lab1: 93, test1: 94, midterm: 92 } } },
    { id: "stu-48", name: "Luke Bell", rollNo: "STU-2025-048", class: "Grade 7 – Aurora", hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88, terms: { "Term 2": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88 }, "Term 1": { hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85 }, "Full Year": { hw1: 18, quiz1: 43, lab1: 88, test1: 89, midterm: 87 } } },
    { id: "stu-49", name: "Addison Murphy", rollNo: "STU-2025-049", class: "Grade 7 – Aurora", hw1: 20, quiz1: 49, lab1: 97, test1: 98, midterm: 96, terms: { "Term 2": { hw1: 20, quiz1: 49, lab1: 97, test1: 98, midterm: 96 }, "Term 1": { hw1: 20, quiz1: 48, lab1: 95, test1: 96, midterm: 94 }, "Full Year": { hw1: 20, quiz1: 49, lab1: 96, test1: 97, midterm: 95 } } },
    { id: "stu-50", name: "Isaac Bailey", rollNo: "STU-2025-050", class: "Grade 7 – Aurora", hw1: 17, quiz1: 43, lab1: 87, test1: 88, midterm: 86, terms: { "Term 2": { hw1: 17, quiz1: 43, lab1: 87, test1: 88, midterm: 86 }, "Term 1": { hw1: 17, quiz1: 41, lab1: 84, test1: 85, midterm: 83 }, "Full Year": { hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85 } } },
    { id: "stu-51", name: "Nora Rivera", rollNo: "STU-2025-051", class: "Grade 7 – Summit", hw1: 20, quiz1: 48, lab1: 95, test1: 96, midterm: 94, terms: { "Term 2": { hw1: 20, quiz1: 48, lab1: 95, test1: 96, midterm: 94 }, "Term 1": { hw1: 19, quiz1: 46, lab1: 93, test1: 94, midterm: 92 }, "Full Year": { hw1: 20, quiz1: 47, lab1: 94, test1: 95, midterm: 93 } } },
    { id: "stu-52", name: "Jayden Cooper", rollNo: "STU-2025-052", class: "Grade 7 – Summit", hw1: 17, quiz1: 43, lab1: 87, test1: 88, midterm: 86, terms: { "Term 2": { hw1: 17, quiz1: 43, lab1: 87, test1: 88, midterm: 86 }, "Term 1": { hw1: 17, quiz1: 41, lab1: 84, test1: 85, midterm: 83 }, "Full Year": { hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85 } } },
    { id: "stu-53", name: "Hazel Richardson", rollNo: "STU-2025-053", class: "Grade 7 – Summit", hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90, terms: { "Term 2": { hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90 }, "Term 1": { hw1: 18, quiz1: 43, lab1: 88, test1: 89, midterm: 87 }, "Full Year": { hw1: 18, quiz1: 44, lab1: 90, test1: 91, midterm: 89 } } },
    { id: "stu-54", name: "Isaiah Cox", rollNo: "STU-2025-054", class: "Grade 7 – Summit", hw1: 16, quiz1: 40, lab1: 82, test1: 83, midterm: 81, terms: { "Term 2": { hw1: 16, quiz1: 40, lab1: 82, test1: 83, midterm: 81 }, "Term 1": { hw1: 15, quiz1: 38, lab1: 79, test1: 80, midterm: 78 }, "Full Year": { hw1: 16, quiz1: 39, lab1: 81, test1: 82, midterm: 80 } } },
    { id: "stu-55", name: "Audrey Howard", rollNo: "STU-2025-055", class: "Grade 7 – Summit", hw1: 15, quiz1: 36, lab1: 73, test1: 75, midterm: 72, terms: { "Term 2": { hw1: 15, quiz1: 36, lab1: 73, test1: 75, midterm: 72 }, "Term 1": { hw1: 14, quiz1: 34, lab1: 70, test1: 71, midterm: 69 }, "Full Year": { hw1: 15, quiz1: 35, lab1: 72, test1: 73, midterm: 71 } } },
    { id: "stu-56", name: "Christian Ward", rollNo: "STU-2025-056", class: "Grade 7 – Summit", hw1: 18, quiz1: 45, lab1: 92, test1: 93, midterm: 91, terms: { "Term 2": { hw1: 18, quiz1: 45, lab1: 92, test1: 93, midterm: 91 }, "Term 1": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88 }, "Full Year": { hw1: 18, quiz1: 45, lab1: 91, test1: 92, midterm: 90 } } },
    { id: "stu-57", name: "Stella Torres", rollNo: "STU-2025-057", class: "Grade 7 – Summit", hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93, terms: { "Term 2": { hw1: 19, quiz1: 47, lab1: 94, test1: 95, midterm: 93 }, "Term 1": { hw1: 18, quiz1: 45, lab1: 92, test1: 93, midterm: 91 }, "Full Year": { hw1: 19, quiz1: 46, lab1: 93, test1: 94, midterm: 92 } } },
    { id: "stu-58", name: "Nathan Peterson", rollNo: "STU-2025-058", class: "Grade 7 – Summit", hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88, terms: { "Term 2": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88 }, "Term 1": { hw1: 17, quiz1: 42, lab1: 86, test1: 87, midterm: 85 }, "Full Year": { hw1: 18, quiz1: 43, lab1: 88, test1: 89, midterm: 87 } } },
    { id: "stu-59", name: "Leah Gray", rollNo: "STU-2025-059", class: "Grade 7 – Summit", hw1: 18, quiz1: 45, lab1: 90, test1: 91, midterm: 89, terms: { "Term 2": { hw1: 18, quiz1: 45, lab1: 90, test1: 91, midterm: 89 }, "Term 1": { hw1: 18, quiz1: 43, lab1: 87, test1: 88, midterm: 86 }, "Full Year": { hw1: 18, quiz1: 44, lab1: 89, test1: 90, midterm: 88 } } },
    { id: "stu-60", name: "Hunter Ramirez", rollNo: "STU-2025-060", class: "Grade 7 – Summit", hw1: 20, quiz1: 50, lab1: 98, test1: 99, midterm: 97, terms: { "Term 2": { hw1: 20, quiz1: 50, lab1: 98, test1: 99, midterm: 97 }, "Term 1": { hw1: 20, quiz1: 49, lab1: 96, test1: 97, midterm: 95 }, "Full Year": { hw1: 20, quiz1: 50, lab1: 97, test1: 98, midterm: 96 } } },
  ];


  // Helper to load and auto-migrate full 6-class gradebook
  function getGradebookData() {
    const raw = localStorage.getItem(GRADEBOOK_KEY);
    if (!raw) {
      saveData(GRADEBOOK_KEY, DEFAULT_STUDENTS_GRADES);
      return DEFAULT_STUDENTS_GRADES;
    }
    try {
      let list = JSON.parse(raw);
      if (!Array.isArray(list) || list.length < 20 || !list.some(s => s.class && s.class.includes('Orion'))) {
        // Merge with existing list so previous student customizations are preserved
        const merged = DEFAULT_STUDENTS_GRADES.map(defStudent => {
          const existing = list.find(s => s.id === defStudent.id || s.rollNo === defStudent.rollNo);
          return existing ? Object.assign({}, defStudent, existing) : defStudent;
        });
        saveData(GRADEBOOK_KEY, merged);
        return merged;
      }
      return list;
    } catch (e) {
      return DEFAULT_STUDENTS_GRADES;
    }
  }

  // Default Missing Work
  const DEFAULT_MISSING_WORK = [
    {
      id: "mw-1",
      student: "Liam Smith",
      rollNo: "STU-2025-002",
      class: "Grade 5 – Maple",
      assignment: "Homework 1: One-Step Equation Proofs",
      dueDate: "Nov 04, 2025",
      daysOverdue: 7,
      guardian: "Robert Smith (Father)",
      phone: "(312) 555-0143",
      status: "Unexcused"
    },
    {
      id: "mw-2",
      student: "Audrey Howard",
      rollNo: "STU-2025-055",
      class: "Grade 7 – Summit",
      assignment: "Lab Report 1: Onion Root Mitosis Microscopy",
      dueDate: "Nov 12, 2025",
      daysOverdue: 2,
      guardian: "Gregory Howard (Father)",
      phone: "(720) 555-0295",
      status: "Excused (Medical)"
    },
    {
      id: "mw-3",
      student: "Noah Williams",
      rollNo: "STU-2025-004",
      class: "Grade 5 – Maple",
      assignment: "Quiz 1: Algebraic Inverse Operations (Make-up)",
      dueDate: "Nov 07, 2025",
      daysOverdue: 4,
      guardian: "Sarah Williams (Mother)",
      phone: "(312) 555-0145",
      status: "Pending Make-up"
    }
  ];

  // Scheduled Tests & Rubrics Keys and Defaults
  const SCHEDULED_TESTS_KEY = 'editnook_teacher_os_scheduled_tests';
  const RUBRICS_KEY = 'editnook_teacher_os_rubrics_criteria';

  const DEFAULT_SCHEDULED_TESTS = [
    {
      id: "st-1",
      title: "Midterm Science Examination",
      class: "Grade 6 – Orion",
      location: "Lab 301",
      points: 100,
      badgeText: "In 9 Days",
      badgeColor: "danger",
      date: "2025-11-20"
    },
    {
      id: "st-2",
      title: "Unit 2 Linear Systems Summative",
      class: "Grade 5 – Maple",
      location: "Room 101",
      points: 100,
      badgeText: "Nov 28",
      badgeColor: "teal",
      date: "2025-11-28"
    },
    {
      id: "st-3",
      title: "Robotics Sonar Course Trial",
      class: "Grade 7 – Aurora",
      location: "Tech Lab",
      points: 50,
      badgeText: "Dec 05",
      badgeColor: "purple",
      date: "2025-12-05"
    }
  ];

  const DEFAULT_RUBRIC_CRITERIA = [
    {
      id: "rc-1",
      title: "1. Scientific Method & Hypothesis Formulation",
      maxPts: 4,
      selectedPts: 4,
      levels: [
        { pts: 4, title: "4 - Exemplary", color: "var(--color-teal)", desc: "Hypothesis is exceptionally clear, testable, and cites prior scientific theories." },
        { pts: 3, title: "3 - Proficient", color: "#3b82f6", desc: "Clear hypothesis with independent and dependent variables identified." },
        { pts: 2, title: "2 - Developing", color: "var(--color-golden)", desc: "Hypothesis stated but lacks clear testable variables." },
        { pts: 1, title: "1 - Beginning", color: "var(--color-danger)", desc: "Hypothesis missing or not related to investigation." }
      ]
    },
    {
      id: "rc-2",
      title: "2. Experimental Execution & Microscope Data Precision",
      maxPts: 4,
      selectedPts: 3,
      levels: [
        { pts: 4, title: "4 - Exemplary", color: "var(--color-teal)", desc: "Flawless onion root slide preparation, high-detail mitotic sketches." },
        { pts: 3, title: "3 - Proficient", color: "#3b82f6", desc: "Clear microscopic focus, all 4 phases accurately identified." },
        { pts: 2, title: "2 - Developing", color: "var(--color-golden)", desc: "Minor slide bubbles, 1 or 2 mitotic phases misclassified." },
        { pts: 1, title: "1 - Beginning", color: "var(--color-danger)", desc: "Incomplete microscope observations or missing data tables." }
      ]
    },
    {
      id: "rc-3",
      title: "3. Analytical Reasoning & Error Synthesis",
      maxPts: 4,
      selectedPts: 4,
      levels: [
        { pts: 4, title: "4 - Exemplary", color: "var(--color-teal)", desc: "Thorough analysis connecting cellular mitosis to tissue growth with error limits." },
        { pts: 3, title: "3 - Proficient", color: "#3b82f6", desc: "Accurate conclusions drawn directly from lab findings." },
        { pts: 2, title: "2 - Developing", color: "var(--color-golden)", desc: "Conclusion is vague and does not reference observed evidence." },
        { pts: 1, title: "1 - Beginning", color: "var(--color-danger)", desc: "Missing scientific analysis and synthesis." }
      ]
    },
    {
      id: "rc-4",
      title: "4. Scientific Communication & Terminology",
      maxPts: 4,
      selectedPts: 3,
      levels: [
        { pts: 4, title: "4 - Exemplary", color: "var(--color-teal)", desc: "Flawless terminology (cytokinesis, metaphase, spindle fibers) and neat presentation." },
        { pts: 3, title: "3 - Proficient", color: "#3b82f6", desc: "Good use of vocabulary with minor spelling or diagram label slips." },
        { pts: 2, title: "2 - Developing", color: "var(--color-golden)", desc: "Everyday language used in place of proper scientific terms." },
        { pts: 1, title: "1 - Beginning", color: "var(--color-danger)", desc: "Poor communication and missing labels." }
      ]
    }
  ];

  // Standards-Based Grading (SBG) Keys and Defaults
  const SBG_STANDARDS_KEY = 'editnook_teacher_os_sbg_standards';
  const SBG_RECORDS_KEY = 'editnook_teacher_os_sbg_records';

  const DEFAULT_SBG_STANDARDS = [
    { code: "CCSS.MATH.8.EE.7", title: "Linear Equations", domain: "Mathematics" },
    { code: "CCSS.MATH.8.EE.8", title: "Simultaneous Systems", domain: "Mathematics" },
    { code: "NGSS.MS-LS1-1", title: "Cellular Biology", domain: "Science" },
    { code: "NGSS.MS-PS2-1", title: "Newton's 3rd Law", domain: "Science" }
  ];

  const DEFAULT_SBG_RECORDS = {
    "stu-1": { "CCSS.MATH.8.EE.7": 4, "CCSS.MATH.8.EE.8": 4, "NGSS.MS-LS1-1": 3, "NGSS.MS-PS2-1": 4 },
    "stu-2": { "CCSS.MATH.8.EE.7": 3, "CCSS.MATH.8.EE.8": 3, "NGSS.MS-LS1-1": 3, "NGSS.MS-PS2-1": 2 },
    "stu-3": { "CCSS.MATH.8.EE.7": 4, "CCSS.MATH.8.EE.8": 3, "NGSS.MS-LS1-1": 3, "NGSS.MS-PS2-1": 3 },
    "stu-4": { "CCSS.MATH.8.EE.7": 3, "CCSS.MATH.8.EE.8": 3, "NGSS.MS-LS1-1": 3, "NGSS.MS-PS2-1": 3 },
    "stu-5": { "CCSS.MATH.8.EE.7": 2, "CCSS.MATH.8.EE.8": 1, "NGSS.MS-LS1-1": 2, "NGSS.MS-PS2-1": 2 },
    "stu-6": { "CCSS.MATH.8.EE.7": 4, "CCSS.MATH.8.EE.8": 4, "NGSS.MS-LS1-1": 4, "NGSS.MS-PS2-1": 3 },
    "stu-7": { "CCSS.MATH.8.EE.7": 4, "CCSS.MATH.8.EE.8": 3, "NGSS.MS-LS1-1": 4, "NGSS.MS-PS2-1": 3 },
    "stu-8": { "CCSS.MATH.8.EE.7": 3, "CCSS.MATH.8.EE.8": 2, "NGSS.MS-LS1-1": 3, "NGSS.MS-PS2-1": 3 },
    "stu-9": { "CCSS.MATH.8.EE.7": 4, "CCSS.MATH.8.EE.8": 4, "NGSS.MS-LS1-1": 4, "NGSS.MS-PS2-1": 4 },
    "stu-10": { "CCSS.MATH.8.EE.7": 2, "CCSS.MATH.8.EE.8": 2, "NGSS.MS-LS1-1": 2, "NGSS.MS-PS2-1": 3 }
  };

  // Helper storage functions
  function getData(key, def) {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(def));
      return def;
    }
    try { return JSON.parse(raw); } catch (e) { return def; }
  }

  function saveData(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-circle-info'}"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  const GB_COLUMNS_KEY = 'editnook_gradebook_columns';
  const DEFAULT_GB_COLUMNS = [
    { id: 'hw1', name: 'HW 1', maxPoints: 20, cat: 'Homework' },
    { id: 'quiz1', name: 'Quiz 1', maxPoints: 50, cat: 'Quiz' },
    { id: 'lab1', name: 'Lab 1', maxPoints: 100, cat: 'Lab' },
    { id: 'test1', name: 'Unit 2 Test', maxPoints: 100, cat: 'Test' },
    { id: 'midterm', name: 'Midterm', maxPoints: 100, cat: 'Test' }
  ];

  function getGradebookColumns() {
    const raw = localStorage.getItem(GB_COLUMNS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return DEFAULT_GB_COLUMNS;
  }

  function saveGradebookColumns(cols) {
    localStorage.setItem(GB_COLUMNS_KEY, JSON.stringify(cols));
  }

  // Calculate Overall Grade & Letter with dynamic columns
  function calculateScore(s, term) {
    const cols = getGradebookColumns();

    let termKey = 'Term 2';
    if (term) {
      if (term.includes('Term 1')) termKey = 'Term 1';
      else if (term.includes('Full') || term.includes('Cumulative')) termKey = 'Full Year';
      else termKey = 'Term 2';
    }

    let scoreObj = s;
    if (s.terms && s.terms[termKey]) {
      scoreObj = s.terms[termKey];
    } else if (s.terms && s.terms['Term 2']) {
      scoreObj = s.terms['Term 2'];
    }

    let totalScored = 0;
    let maxTotal = 0;
    const dynamicScoreObj = {};

    cols.forEach(c => {
      const val = Number(scoreObj[c.id]);
      const numVal = isNaN(val) ? 0 : val;
      dynamicScoreObj[c.id] = numVal;
      totalScored += numVal;
      maxTotal += (Number(c.maxPoints) || 100);
    });

    if (maxTotal === 0) maxTotal = 100;
    const pct = Math.round((totalScored / maxTotal) * 100);

    let letter = 'F';
    let badgeClass = 'badge-danger';
    if (typeof window.getGradeForScore === 'function') {
      const gInfo = window.getGradeForScore(pct);
      letter = gInfo.grade;
      badgeClass = gInfo.badgeClass;
    } else {
      if (pct >= 95) { letter = 'A+'; badgeClass = 'badge-success'; }
      else if (pct >= 90) { letter = 'A'; badgeClass = 'badge-teal'; }
      else if (pct >= 85) { letter = 'B+'; badgeClass = 'badge-teal'; }
      else if (pct >= 80) { letter = 'B'; badgeClass = 'badge-purple'; }
      else if (pct >= 75) { letter = 'C+'; badgeClass = 'badge-golden'; }
      else if (pct >= 70) { letter = 'C'; badgeClass = 'badge-warning'; }
      else { letter = 'F'; badgeClass = 'badge-danger'; }
    }

    return { earned: totalScored, totalScored, maxTotal, pct, letter, badgeClass, scoreObj: dynamicScoreObj };
  }

  // Master Assessment Tab Switcher (Consolidated 6 Single-Row Tabs)
  function switchAssessTab(tabId) {
    if (!tabId) return;

    // Alias map for 10 legacy tabs to 6 consolidated tabs
    const aliasMap = {
      'tabAssessAssignments': 'tabAssessAssignments',
      'tabAssessMissingWork': 'tabAssessAssignments',
      'tabAssessGradebook': 'tabAssessGradebook',
      'tabAssessTestPlanner': 'tabAssessTestPlanner',
      'tabAssessRubrics': 'tabAssessTestPlanner',
      'tabAssessStandards': 'tabAssessStandards',
      'tabAssessAnalytics': 'tabAssessAnalytics',
      'tabAssessTermGrades': 'tabAssessAnalytics',
      'tabAssessReports': 'tabAssessReports',
      'tabAssessProgressReports': 'tabAssessReports',
      'tabAssessReportCards': 'tabAssessReports'
    };

    const resolvedTab = aliasMap[tabId] || tabId;

    // 1. Update Sub-Tabs Bar buttons
    document.querySelectorAll('#assessmentSubTabsBar .ws-tab').forEach(btn => {
      if (btn.getAttribute('data-tab') === resolvedTab) {
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Update Sidebar sub-items
    document.querySelectorAll('.nav-group[data-group="assessment-grading"] .nav-sub-item').forEach(item => {
      if (item.getAttribute('data-target-assess-tab') === resolvedTab) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Update Panels visibility
    document.querySelectorAll('.assess-tab-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    const panelMap = {
      'tabAssessAssignments': 'panelAssessAssignments',
      'tabAssessGradebook': 'panelAssessGradebook',
      'tabAssessTestPlanner': 'panelAssessTestPlanner',
      'tabAssessStandards': 'panelAssessStandards',
      'tabAssessAnalytics': 'panelAssessAnalytics',
      'tabAssessReports': 'panelAssessReports'
    };

    const targetPanelId = panelMap[resolvedTab] || resolvedTab;
    const target = document.getElementById(targetPanelId);
    if (target) {
      target.classList.add('active');
    }

    // 4. Panel specific renders & sub-section auto-scroll
    if (resolvedTab === 'tabAssessAssignments') {
      renderAssignments();
      renderMissingWork();
      if (tabId === 'tabAssessMissingWork') {
        const missSec = document.getElementById('missingWorkSection');
        if (missSec) missSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (resolvedTab === 'tabAssessGradebook') {
      renderGradebook();
    } else if (resolvedTab === 'tabAssessTestPlanner') {
      renderScheduledTests();
      renderRubric();
      if (tabId === 'tabAssessRubrics') {
        const rubSec = document.getElementById('rubricsSection');
        if (rubSec) rubSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (resolvedTab === 'tabAssessStandards') {
      renderSbgHeatmap();
    } else if (resolvedTab === 'tabAssessAnalytics') {
      renderTermGrades();
      if (tabId === 'tabAssessTermGrades') {
        const termSec = document.getElementById('termGradesSection');
        if (termSec) termSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (resolvedTab === 'tabAssessReports') {
      renderProgressReport();
      renderReportCards();
      if (tabId === 'tabAssessReportCards') {
        const rcSec = document.getElementById('reportCardsSection');
        if (rcSec) rcSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  let activeGradingAsgId = null;
  let activeNotifyMwId = null;

  // 1. Render Assignments Manager
  function renderAssignments() {
    const list = document.getElementById('assignmentsTableBody');
    if (!list) return;

    const assignments = getData(ASSIGNMENTS_KEY, DEFAULT_ASSIGNMENTS);

    // Update Overall Stats dynamically
    const totalCount = assignments.length;
    const gradedCount = assignments.filter(a => a.status === 'Graded').length;
    const pendingCount = assignments.filter(a => a.status === 'Needs Grading').length;
    const totalSub = assignments.reduce((acc, a) => acc + (Number(a.submitted) || 0), 0);
    const totalMax = assignments.reduce((acc, a) => acc + (Number(a.total) || 1), 0);
    const subPct = totalMax > 0 ? (Math.round((totalSub / totalMax) * 1000) / 10).toFixed(1) + '%' : '100%';

    const elTotal = document.getElementById('statTotalAssignments');
    const elGraded = document.getElementById('statGradedReturned');
    const elPending = document.getElementById('statPendingGrading');
    const elRate = document.getElementById('statSubmissionRate');
    if (elTotal) elTotal.textContent = totalCount;
    if (elGraded) elGraded.textContent = gradedCount;
    if (elPending) elPending.textContent = pendingCount;
    if (elRate) elRate.textContent = subPct;

    // Filters
    const searchVal = document.getElementById('asgSearchInput')?.value.trim().toLowerCase() || '';
    const classVal = document.getElementById('asgClassFilter')?.value || 'all';
    const catVal = document.getElementById('asgCategoryFilter')?.value || 'all';
    const statusVal = document.getElementById('asgStatusFilter')?.value || 'all';

    const filtered = assignments.filter(a => {
      if (searchVal) {
        const hay = (a.title + ' ' + a.class + ' ' + a.category).toLowerCase();
        if (!hay.includes(searchVal)) return false;
      }
      if (classVal !== 'all' && a.class !== classVal) return false;
      if (catVal !== 'all' && a.category !== catVal) return false;
      if (statusVal !== 'all' && a.status !== statusVal) return false;
      return true;
    });

    if (filtered.length === 0) {
      list.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center; padding:32px 16px; color:var(--text-muted);">
            <i class="fa-solid fa-folder-open" style="font-size:24px; margin-bottom:8px; display:block; opacity:0.6;"></i>
            No assignments match the selected filter criteria. Click "Reset" to view all.
          </td>
        </tr>
      `;
      return;
    }

    list.innerHTML = filtered.map(a => {
      const subPctNum = Math.round(((Number(a.submitted) || 0) / (Number(a.total) || 1)) * 100);
      const barColor = subPctNum >= 95 ? '#10b981' : (subPctNum >= 80 ? 'var(--color-teal)' : '#f59e0b');

      let statusBadge = `<span class="badge-pill badge-success"><i class="fa-solid fa-check" style="font-size:10px; margin-right:4px;"></i> Graded</span>`;
      if (a.status === 'Needs Grading') {
        statusBadge = `<span class="badge-pill badge-warning"><i class="fa-solid fa-clock" style="font-size:10px; margin-right:4px;"></i> Needs Grading</span>`;
      } else if (a.status === 'Upcoming') {
        statusBadge = `<span class="badge-pill badge-purple"><i class="fa-solid fa-calendar" style="font-size:10px; margin-right:4px;"></i> Upcoming</span>`;
      }

      return `
        <tr>
          <td>
            <div style="font-weight:700; color:var(--text-main); font-size:0.9rem;">${a.title}</div>
            <small style="color:var(--text-muted);"><i class="fa-regular fa-calendar" style="margin-right:4px;"></i> Due: ${a.dueDate}</small>
          </td>
          <td><span class="badge-pill" style="background:var(--bg-card-subtle, #f1f5f9); border:1px solid var(--border-subtle, #e2e8f0); font-weight:600;">${a.class}</span></td>
          <td><span class="badge-pill ${a.badgeClass || 'badge-teal'}">${a.category}</span></td>
          <td>
            <strong style="color:var(--text-main); font-size:0.88rem;">${a.points} pts</strong> 
            <small style="color:var(--text-muted); font-size:0.75rem;">(${a.weight})</small>
          </td>
          <td>
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="font-weight:700; font-size:0.82rem; min-width:42px;">${a.submitted}/${a.total}</div>
              <div style="width:58px; height:6px; background:rgba(0,0,0,0.06); border-radius:3px; overflow:hidden;">
                <div style="width:${subPctNum}%; height:100%; background:${barColor}; border-radius:3px;"></div>
              </div>
            </div>
          </td>
          <td>${statusBadge}</td>
          <td style="text-align:right;">
            <div style="display:flex; justify-content:flex-end; align-items:center; gap:6px;">
              <button class="btn-secondary" style="padding:4px 9px; font-size:0.75rem;" onclick="window.openQuickGradingModal('${a.id}')">
                <i class="fa-solid fa-pen-to-square" style="color:var(--color-teal);"></i> Grade
              </button>
              <button class="btn-icon" style="color:var(--color-danger, #ef4444); background:none; border:none; cursor:pointer; padding:4px; font-size:0.85rem;" onclick="window.deleteAssignment('${a.id}')" title="Delete assignment">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function handleAssignmentFilterChange() {
    renderAssignments();
  }

  function resetAssignmentFilters() {
    const s = document.getElementById('asgSearchInput');
    const c = document.getElementById('asgClassFilter');
    const cat = document.getElementById('asgCategoryFilter');
    const st = document.getElementById('asgStatusFilter');
    if (s) s.value = '';
    if (c) c.value = 'all';
    if (cat) cat.value = 'all';
    if (st) st.value = 'all';
    renderAssignments();
    showToast("Filters reset to show all assignments.", "info");
  }

  function openQuickGradingModal(asgId) {
    const assignments = getData(ASSIGNMENTS_KEY, DEFAULT_ASSIGNMENTS);
    const asg = assignments.find(a => a.id === asgId);
    if (!asg) return;

    activeGradingAsgId = asgId;
    const titleEl = document.getElementById('gradeModalTitle');
    const subEl = document.getElementById('gradeModalSub');
    if (titleEl) titleEl.textContent = asg.title;
    if (subEl) subEl.textContent = `${asg.class} • ${asg.category} • Max Points: ${asg.points} pts (${asg.weight})`;

    document.getElementById('gradeAssignmentModal')?.classList.add('active');
  }

  function goToGradebookForAssignment() {
    document.getElementById('gradeAssignmentModal')?.classList.remove('active');
    switchAssessTab('tabAssessGradebook');
  }

  function markAssignmentAllGraded() {
    if (!activeGradingAsgId) return;
    const assignments = getData(ASSIGNMENTS_KEY, DEFAULT_ASSIGNMENTS);
    const target = assignments.find(a => a.id === activeGradingAsgId);
    if (target) {
      target.status = 'Graded';
      target.statusClass = 'badge-success';
      target.submitted = target.total;
      saveData(ASSIGNMENTS_KEY, assignments);
      renderAssignments();
      document.getElementById('gradeAssignmentModal')?.classList.remove('active');
      showToast(`All submissions for "${target.title}" marked as graded!`, 'success');
    }
  }

  function deleteAssignment(asgId) {
    if (!asgId) return;
    const assignments = getData(ASSIGNMENTS_KEY, DEFAULT_ASSIGNMENTS);
    const target = assignments.find(a => a.id === asgId);
    const title = target ? target.title : 'Assignment';

    const updated = assignments.filter(a => a.id !== asgId);
    saveData(ASSIGNMENTS_KEY, updated);
    renderAssignments();
    showToast(`"${title}" deleted from assignments list.`, 'info');
  }

  // 2. Render Gradebook Matrix with dynamic columns
  function renderGradebook() {
    const tbody = document.getElementById('gradebookMatrixBody');
    if (!tbody) return;

    const classSelect = document.getElementById('gbClassFilter');
    const termSelect = document.getElementById('gbTermFilter');

    const selectedClass = classSelect ? classSelect.value : 'Grade 5 – Maple (Math)';
    const rawTerm = termSelect ? termSelect.value : 'Term 2 (Active Term)';

    let termKey = 'Term 2';
    if (rawTerm.includes('Term 1')) termKey = 'Term 1';
    else if (rawTerm.includes('Full') || rawTerm.includes('Cumulative')) termKey = 'Full Year';

    const cols = getGradebookColumns();
    const thead = document.getElementById('gradebookMatrixHead');
    if (thead) {
      let colHeaders = cols.map(c => `
        <th style="min-width:115px; text-align:center;">
          <div style="display:inline-flex; align-items:center; gap:4px;">
            <span>${c.name}</span>
            <button type="button" onclick="window.deleteGradebookColumn('${c.id}')" title="Delete column" style="border:none; background:transparent; cursor:pointer; color:var(--text-muted); padding:0; font-size:0.75rem; line-height:1;" onmouseover="this.style.color='#ef4444'" onmouseout="this.style.color='var(--text-muted)'">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <br><small style="font-weight:normal; color:var(--text-muted);">(${c.maxPoints} pts)</small>
        </th>
      `).join('');

      let totalMaxPts = cols.reduce((sum, c) => sum + (Number(c.maxPoints) || 0), 0);

      thead.innerHTML = `
        <tr>
          <th class="student-name-col" style="text-align:left;">Student Name & ID</th>
          ${colHeaders}
          <th style="min-width:115px; text-align:center;">Total Overall<br><small style="font-weight:normal; color:var(--text-muted);">(${totalMaxPts} pts)</small></th>
          <th style="min-width:90px; text-align:center;">Final Grade</th>
        </tr>
      `;
    }

    const allStudents = getGradebookData();

    // Match student's class (e.g. "Grade 6 – Orion" matches "Grade 6 – Orion (Science)")
    const cleanClassFilter = selectedClass.split('(')[0].replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    const students = allStudents.filter(s => {
      const sc = (s.class || '').replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      return sc.includes(cleanClassFilter) || cleanClassFilter.includes(sc);
    });

    if (students.length === 0) {
      tbody.innerHTML = `<tr><td colspan="${cols.length + 3}" style="text-align:center; padding:36px; color:var(--text-muted);"><i class="fa-solid fa-users-slash" style="font-size:2rem; margin-bottom:10px; display:block; color:var(--color-golden);"></i>No student records enrolled under ${selectedClass}.</td></tr>`;
      const avgEl = document.getElementById('gbMetricAvg');
      const highEl = document.getElementById('gbMetricHigh');
      const lowEl = document.getElementById('gbMetricLow');
      if (avgEl) avgEl.textContent = '0%';
      if (highEl) highEl.textContent = '0%';
      if (lowEl) lowEl.textContent = '0%';
      return;
    }

    let totalPctSum = 0;
    let highestPct = 0;
    let lowestPct = 100;

    tbody.innerHTML = students.map((s) => {
      const calc = calculateScore(s, termKey);
      const sc = calc.scoreObj;
      totalPctSum += calc.pct;
      if (calc.pct > highestPct) highestPct = calc.pct;
      if (calc.pct < lowestPct) lowestPct = calc.pct;

      const initials = s.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

      const inputCells = cols.map(c => `
        <td style="text-align:center;">
          <input type="number" class="grade-input-cell" data-id="${s.id}" data-term="${termKey}" data-field="${c.id}" min="0" max="${c.maxPoints}" value="${sc[c.id] ?? 0}">
        </td>
      `).join('');

      return `
        <tr data-student-id="${s.id}">
          <td class="student-name-col">
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="width:28px; height:28px; border-radius:50%; background:linear-gradient(135deg, var(--color-teal), var(--color-navy)); color:white; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.72rem;">
                ${initials}
              </div>
              <div>
                <div style="font-weight:700; color:var(--text-main); font-size:0.82rem;">${s.name}</div>
                <small style="color:var(--text-muted); font-size:0.72rem;">${s.rollNo}</small>
              </div>
            </div>
          </td>
          ${inputCells}
          <td style="text-align:center;" class="student-total-cell">
            <strong style="color:var(--color-teal); font-size:0.88rem;">${calc.pct}%</strong>
            <small style="color:var(--text-muted); font-size:0.7rem; display:block;">${calc.earned}/${calc.maxTotal}</small>
          </td>
          <td style="text-align:center;" class="student-grade-cell">
            <span class="badge-pill ${calc.badgeClass}" style="font-weight:700; font-size:0.78rem;">${calc.letter}</span>
          </td>
        </tr>
      `;
    }).join('');

    // Summary Metrics
    const avgPct = Math.round(totalPctSum / students.length);
    const avgEl = document.getElementById('gbMetricAvg');
    const highEl = document.getElementById('gbMetricHigh');
    const lowEl = document.getElementById('gbMetricLow');
    if (avgEl) avgEl.textContent = avgPct + '%';
    if (highEl) highEl.textContent = highestPct + '%';
    if (lowEl) lowEl.textContent = lowestPct + '%';

    // Attach Live Input Change Handlers
    tbody.querySelectorAll('.grade-input-cell').forEach(input => {
      input.addEventListener('change', function () {
        const studentId = this.getAttribute('data-id');
        const term = this.getAttribute('data-term') || termKey;
        const field = this.getAttribute('data-field');
        const maxVal = Number(this.getAttribute('max')) || 100;
        let val = Number(this.value) || 0;
        if (val < 0) val = 0;
        if (val > maxVal) val = maxVal;
        this.value = val;

        const currentStudents = getGradebookData();
        const student = currentStudents.find(st => st.id === studentId);
        if (student) {
          if (!student.terms) student.terms = {};
          if (!student.terms[term]) student.terms[term] = {};
          student.terms[term][field] = val;
          if (term === 'Term 2') {
            student[field] = val;
          }
          saveData(GRADEBOOK_KEY, currentStudents);
          renderGradebook();
          showToast(`Updated ${student.name}'s score to ${val}!`, 'success');
        }
      });
    });
  }

  // Column Add / Delete & Bubble Sheet handlers
  window.openAddGradebookColumnModal = function() {
    const modal = document.getElementById('addGradebookColumnModal');
    if (modal) {
      const nameInput = document.getElementById('gbNewColName');
      if (nameInput) { nameInput.value = ''; nameInput.focus(); }
      modal.classList.add('active');
    }
  };

  window.saveNewGradebookColumn = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const nameInput = document.getElementById('gbNewColName');
    const maxPtsInput = document.getElementById('gbNewColMaxPts');
    const catSelect = document.getElementById('gbNewColCat');

    const name = nameInput ? nameInput.value.trim() : '';
    const maxPoints = maxPtsInput ? (parseInt(maxPtsInput.value, 10) || 100) : 100;
    const cat = catSelect ? catSelect.value : 'Homework';

    if (!name) {
      showToast('Please enter a column name', 'error');
      return;
    }

    const cols = getGradebookColumns();
    const colId = 'col_' + Date.now();
    cols.push({ id: colId, name, maxPoints, cat });
    saveGradebookColumns(cols);

    // Initialize scores for existing students
    const allStudents = getGradebookData();
    allStudents.forEach(s => {
      if (!s.terms) s.terms = {};
      ['Term 1', 'Term 2', 'Full Year'].forEach(t => {
        if (!s.terms[t]) s.terms[t] = {};
        s.terms[t][colId] = Math.round(maxPoints * 0.85);
      });
      s[colId] = Math.round(maxPoints * 0.85);
    });
    saveData(GRADEBOOK_KEY, allStudents);

    document.getElementById('addGradebookColumnModal')?.classList.remove('active');
    renderGradebook();
    showToast(`Column "${name}" (${maxPoints} pts) added to Gradebook!`, 'success');
  };

  window.deleteGradebookColumn = function(colId) {
    const cols = getGradebookColumns();
    const target = cols.find(c => c.id === colId);
    if (!target) return;

    if (confirm(`Remove column "${target.name}"? Total marks and percentages will recalculate.`)) {
      const updatedCols = cols.filter(c => c.id !== colId);
      if (updatedCols.length === 0) {
        showToast('At least one column is required in the Gradebook.', 'warning');
        return;
      }
      saveGradebookColumns(updatedCols);
      renderGradebook();
      showToast(`Column "${target.name}" removed! Grades recalculated.`, 'info');
    }
  };

  // Bubble Answer Key Sheet Modal functions
  window.renderBubbleQuestions = function(count) {
    const totalQ = parseInt(count, 10) || 30;
    const maxScoreEl = document.getElementById('bsMaxScore');
    if (maxScoreEl) maxScoreEl.textContent = totalQ;

    const container = document.getElementById('bubbleGridContainer');
    if (!container) return;

    let cols = 3;
    if (totalQ === 20) cols = 2;
    if (totalQ === 50) cols = 4;
    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

    let html = '';
    const letters = ['A', 'B', 'C', 'D'];
    for (let q = 1; q <= totalQ; q++) {
      const qNum = q < 10 ? '0' + q : '' + q;
      const bubbles = letters.map(letter => `
        <span style="display:inline-flex; align-items:center; justify-content:center; width:22px; height:22px; border-radius:50%; border:1.5px solid #0f172a; font-weight:700; font-size:0.72rem; cursor:pointer;" onclick="this.style.background = this.style.background === 'rgb(15, 23, 42)' ? 'transparent' : '#0f172a'; this.style.color = this.style.background === 'rgb(15, 23, 42)' ? 'white' : '#0f172a';">
          ${letter}
        </span>
      `).join(' ');

      html += `
        <div style="display:flex; align-items:center; justify-content:space-between; padding:5px 8px; border-bottom:1px dotted #cbd5e1;">
          <strong style="color:#081d39; font-size:0.78rem; width:26px;">${qNum}.</strong>
          <div style="display:flex; gap:6px;">
            ${bubbles}
          </div>
        </div>
      `;
    }
    container.innerHTML = html;
  };

  window.openBubbleSheetModal = function() {
    const modal = document.getElementById('bubbleSheetModal');
    if (!modal) return;

    try {
      const s = JSON.parse(localStorage.getItem('editnook_settings') || '{}');
      const bsSchool = document.getElementById('bsSchoolDisplay');
      if (bsSchool && s.schoolName) bsSchool.textContent = s.schoolName.toUpperCase();
    } catch (e) {}

    window.renderBubbleQuestions(30);
    modal.classList.add('active');
  };

  window.printBubbleSheet = function() {
    window.print();
  };

  // Curve Grades Action
  function curveGradebookScores() {
    const classSelect = document.getElementById('gbClassFilter');
    const termSelect = document.getElementById('gbTermFilter');
    const selectedClass = classSelect ? classSelect.value : 'Grade 5 – Maple (Math)';
    const rawTerm = termSelect ? termSelect.value : 'Term 2 (Active Term)';

    let termKey = 'Term 2';
    if (rawTerm.includes('Term 1')) termKey = 'Term 1';
    else if (rawTerm.includes('Full') || rawTerm.includes('Cumulative')) termKey = 'Full Year';

    const cleanClassFilter = selectedClass.split('(')[0].replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    const allStudents = getGradebookData();
    let count = 0;

    allStudents.forEach(s => {
      const sc = (s.class || '').replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      if (sc.includes(cleanClassFilter) || cleanClassFilter.includes(sc)) {
        if (!s.terms) {
          s.terms = {
            "Term 2": { hw1: s.hw1 || 0, quiz1: s.quiz1 || 0, lab1: s.lab1 || 0, test1: s.test1 || 0, midterm: s.midterm || 0 },
            "Term 1": { hw1: s.hw1 || 0, quiz1: s.quiz1 || 0, lab1: s.lab1 || 0, test1: s.test1 || 0, midterm: s.midterm || 0 },
            "Full Year": { hw1: s.hw1 || 0, quiz1: s.quiz1 || 0, lab1: s.lab1 || 0, test1: s.test1 || 0, midterm: s.midterm || 0 }
          };
        }
        const termData = s.terms[termKey] || s.terms['Term 2'];
        termData.quiz1 = Math.min(50, (Number(termData.quiz1) || 0) + 2);
        termData.midterm = Math.min(100, (Number(termData.midterm) || 0) + 3);
        if (termKey === 'Term 2') {
          s.quiz1 = termData.quiz1;
          s.midterm = termData.midterm;
        }
        count++;
      }
    });

    saveData(GRADEBOOK_KEY, allStudents);
    renderGradebook();
    showToast(`Curves Applied: +3 bonus points awarded to ${count} students in ${selectedClass} (${termKey})!`, 'success');
  }

  // Excel / CSV Export Action
  function exportGradebookExcel() {
    const classSelect = document.getElementById('gbClassFilter');
    const termSelect = document.getElementById('gbTermFilter');
    const selectedClass = classSelect ? classSelect.value : 'Grade 5 – Maple (Math)';
    const rawTerm = termSelect ? termSelect.value : 'Term 2 (Active Term)';

    let termKey = 'Term 2';
    if (rawTerm.includes('Term 1')) termKey = 'Term 1';
    else if (rawTerm.includes('Full') || rawTerm.includes('Cumulative')) termKey = 'Full Year';

    const cleanClassFilter = selectedClass.split('(')[0].replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    const allStudents = getGradebookData();
    const filtered = allStudents.filter(s => {
      const sc = (s.class || '').replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      return sc.includes(cleanClassFilter) || cleanClassFilter.includes(sc);
    });

    let csv = 'Student Name,Student ID,Class,Term,HW (20),Quiz (50),Lab (100),Test (100),Midterm (100),Total Scored (370),Percentage,Grade\r\n';
    filtered.forEach(s => {
      const calc = calculateScore(s, termKey);
      const sc = calc.scoreObj;
      csv += `"${s.name}","${s.rollNo}","${s.class}","${termKey}",${sc.hw1},${sc.quiz1},${sc.lab1},${sc.test1},${sc.midterm},${calc.earned},${calc.pct}%,${calc.letter}\r\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeClassName = selectedClass.replace(/[^a-zA-Z0-9]/g, '_');
    const safeTermName = termKey.replace(/[^a-zA-Z0-9]/g, '_');
    a.download = `Gradebook_${safeClassName}_${safeTermName}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ${selectedClass} (${termKey}) Gradebook to Excel CSV!`, 'success');
  }

  // Change filter handler
  function handleGradebookFilterChange() {
    renderGradebook();
  }

  // 3. Render Term Grades
  function renderTermGrades() {
    const tbody = document.getElementById('termGradesTableBody');
    if (!tbody) return;

    const students = getGradebookData();
    tbody.innerHTML = students.map(s => {
      const calcT1 = calculateScore(s, 'Term 1');
      const calcT2 = calculateScore(s, 'Term 2');
      const t1 = calcT1.pct;
      const t2 = calcT2.pct;
      const proj = Math.round((t1 + t2) / 2);
      const gpa = (proj / 20 - 1).toFixed(2);

      return `
        <tr>
          <td>
            <div style="font-weight:700; color:var(--text-main);">${s.name}</div>
            <small style="color:var(--text-muted);">${s.rollNo} • ${s.class || ''}</small>
          </td>
          <td><strong>${t1}%</strong> <span class="badge-pill ${calcT1.badgeClass}" style="font-size:0.7rem;">${calcT1.letter}</span></td>
          <td><strong>${t2}%</strong> <span class="badge-pill ${calcT2.badgeClass}" style="font-size:0.7rem;">${calcT2.letter}</span></td>
          <td><span style="color:var(--text-muted);">TBD (Starts Feb)</span></td>
          <td><span style="color:var(--text-muted);">TBD (Starts Apr)</span></td>
          <td><strong style="color:var(--color-teal); font-size:0.9rem;">${proj}%</strong></td>
          <td><span class="badge-pill badge-purple" style="font-weight:700;">${gpa} GPA</span></td>
          <td>
            ${proj >= 90 ? '<span class="badge-pill badge-success"><i class="fa-solid fa-medal"></i> Principal Honor Roll</span>' : (proj >= 80 ? '<span class="badge-pill badge-teal">Honors</span>' : '<span class="badge-pill badge-default">Good Standing</span>')}
          </td>
          <td style="text-align:center;">
            <button class="btn-icon" title="Edit Student Result Gateway" onclick="window.openStudentResultGatewayModal('${s.id}')">
              <i class="fa-solid fa-pen-to-square" style="color:var(--color-teal);"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // 4. Render Missing Work
  function renderMissingWork() {
    const tbody = document.getElementById('missingWorkTableBody');
    if (!tbody) return;

    const items = getData(MISSING_WORK_KEY, DEFAULT_MISSING_WORK);

    // Update header badge dynamically
    const badge = document.getElementById('missingWorkCountBadge');
    if (badge) {
      badge.textContent = `${items.length} Overdue Items`;
      badge.className = items.length > 0 ? 'badge-pill badge-warning' : 'badge-pill badge-success';
    }

    if (items.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding:32px 16px; color:var(--text-muted);">
            <i class="fa-solid fa-circle-check" style="font-size:26px; color:#10b981; margin-bottom:8px; display:block;"></i>
            All assignments are submitted! No delinquent or overdue items pending.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = items.map((m, idx) => {
      let statusPill = `<span class="badge-pill badge-danger">${m.status}</span>`;
      if (m.status.includes('Medical')) {
        statusPill = `<span class="badge-pill badge-golden">${m.status}</span>`;
      } else if (m.status.includes('Reminder Sent')) {
        statusPill = `<span class="badge-pill badge-teal"><i class="fa-solid fa-paper-plane" style="font-size:10px; margin-right:4px;"></i> ${m.status}</span>`;
      } else if (m.status.includes('Make-up')) {
        statusPill = `<span class="badge-pill badge-purple">${m.status}</span>`;
      }

      return `
        <tr>
          <td>
            <div style="font-weight:700; color:var(--text-main); font-size:0.88rem;">${m.student}</div>
            <small style="color:var(--text-muted);">${m.rollNo} • ${m.class}</small>
          </td>
          <td>
            <div style="font-weight:600; color:var(--text-main); font-size:0.85rem;">${m.assignment}</div>
            <small style="color:var(--text-muted);"><i class="fa-regular fa-calendar" style="margin-right:4px;"></i> Due: ${m.dueDate}</small>
          </td>
          <td><span class="badge-pill badge-danger" style="font-weight:700;"><i class="fa-solid fa-clock"></i> ${m.daysOverdue} Days Late</span></td>
          <td>
            <div style="font-weight:600; font-size:0.84rem;">${m.guardian}</div>
            <small style="color:var(--color-teal); font-weight:600;"><i class="fa-solid fa-phone" style="font-size:10px; margin-right:4px;"></i> ${m.phone}</small>
          </td>
          <td>${statusPill}</td>
          <td style="text-align:right;">
            <div style="display:flex; justify-content:flex-end; align-items:center; gap:6px;">
              <button class="btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="window.openNotifyGuardianModal('${m.id}')">
                <i class="fa-solid fa-paper-plane" style="color:var(--color-teal);"></i> Notify
              </button>
              <button class="btn-secondary" style="padding:4px 8px; font-size:0.75rem; border-color:#86efac; color:#166534;" onclick="window.turnInMissingWork('${m.id}')">
                <i class="fa-solid fa-check" style="color:#16a34a;"></i> Turn In
              </button>
              <button class="btn-icon" style="color:var(--color-danger); background:none; border:none; cursor:pointer; padding:4px; font-size:0.82rem;" onclick="window.deleteMissingWork('${m.id}')" title="Dismiss overdue alert">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function openNotifyGuardianModal(mwId) {
    const items = getData(MISSING_WORK_KEY, DEFAULT_MISSING_WORK);
    const item = items.find(m => m.id === mwId);
    if (!item) return;

    activeNotifyMwId = mwId;
    const nameEl = document.getElementById('notifyStudentName');
    const badgeEl = document.getElementById('notifyDaysLateBadge');
    const infoEl = document.getElementById('notifyAssignmentInfo');
    const contactEl = document.getElementById('notifyGuardianContact');
    const msgEl = document.getElementById('notifyMessageText');

    if (nameEl) nameEl.textContent = `${item.student} (${item.rollNo} • ${item.class})`;
    if (badgeEl) badgeEl.textContent = `${item.daysOverdue} Days Overdue`;
    if (infoEl) infoEl.textContent = `Missing Task: ${item.assignment} (Original Due Date: ${item.dueDate})`;
    if (contactEl) contactEl.textContent = `${item.guardian} • ${item.phone}`;

    const defaultMsg = `Dear ${item.guardian.split(' ')[0]},\nThis is an urgent academic notification regarding ${item.student}. The assignment "${item.assignment}" is currently ${item.daysOverdue} days overdue. Please ensure your student completes and submits this work immediately to prevent loss of grade credit.\nThank you,\nTeacher Office`;
    if (msgEl) msgEl.value = defaultMsg;

    document.getElementById('notifyGuardianModal')?.classList.add('active');
  }

  function copyNotifyMessage() {
    const msgEl = document.getElementById('notifyMessageText');
    if (msgEl && msgEl.value) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(msgEl.value);
      }
      showToast("Notification text copied to clipboard!", "info");
    }
  }

  function sendDirectWhatsApp() {
    const items = getData(MISSING_WORK_KEY, DEFAULT_MISSING_WORK);
    const item = items.find(m => m.id === activeNotifyMwId);
    const msg = document.getElementById('notifyMessageText')?.value || '';
    if (item && item.phone) {
      const cleanPhone = item.phone.replace(/[^0-9]/g, '');
      const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank');
      confirmNotifySent();
    }
  }

  function confirmNotifySent() {
    if (!activeNotifyMwId) return;
    const items = getData(MISSING_WORK_KEY, DEFAULT_MISSING_WORK);
    const item = items.find(m => m.id === activeNotifyMwId);
    if (item) {
      item.status = 'Reminder Sent (Today)';
      saveData(MISSING_WORK_KEY, items);
      renderMissingWork();
      document.getElementById('notifyGuardianModal')?.classList.remove('active');
      showToast(`Guardian reminder recorded for ${item.student}!`, 'success');
    }
  }

  function turnInMissingWork(mwId) {
    const items = getData(MISSING_WORK_KEY, DEFAULT_MISSING_WORK);
    const item = items.find(m => m.id === mwId);
    if (!item) return;

    const remaining = items.filter(m => m.id !== mwId);
    saveData(MISSING_WORK_KEY, remaining);
    renderMissingWork();
    showToast(`"${item.assignment}" marked as turned in for ${item.student}!`, 'success');
  }

  function deleteMissingWork(mwId) {
    const items = getData(MISSING_WORK_KEY, DEFAULT_MISSING_WORK);
    const item = items.find(m => m.id === mwId);
    const student = item ? item.student : 'Student';

    const remaining = items.filter(m => m.id !== mwId);
    saveData(MISSING_WORK_KEY, remaining);
    renderMissingWork();
    showToast(`Overdue record for ${student} dismissed.`, 'info');
  }

  function openBatchRemindersModal() {
    const items = getData(MISSING_WORK_KEY, DEFAULT_MISSING_WORK);
    const container = document.getElementById('batchGuardiansList');
    if (!container) return;

    if (items.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding:16px; color:var(--text-muted);">No delinquent students pending reminders.</div>`;
    } else {
      container.innerHTML = items.map(m => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border-light); font-size:0.84rem;">
          <div>
            <strong>${m.student}</strong> <span style="color:var(--text-muted); font-size:0.78rem;">(${m.assignment})</span>
            <div style="color:var(--color-teal); font-size:0.78rem;"><i class="fa-brands fa-whatsapp"></i> ${m.guardian} • ${m.phone}</div>
          </div>
          <span class="badge-pill badge-danger" style="font-size:0.75rem;">${m.daysOverdue}d Late</span>
        </div>
      `).join('');
    }

    document.getElementById('batchRemindersModal')?.classList.add('active');
  }

  function confirmSendBatchReminders() {
    const items = getData(MISSING_WORK_KEY, DEFAULT_MISSING_WORK);
    items.forEach(m => {
      m.status = 'Reminder Sent (Today)';
    });
    saveData(MISSING_WORK_KEY, items);
    renderMissingWork();
    document.getElementById('batchRemindersModal')?.classList.remove('active');
    showToast(`Batch reminders sent to all ${items.length} delinquent student guardians!`, 'success');
  }

  function exportLateWorkList() {
    const items = getData(MISSING_WORK_KEY, DEFAULT_MISSING_WORK);
    if (!items || items.length === 0) {
      showToast("No overdue items to export.", "info");
      return;
    }

    const headers = ["Student Name", "Roll No", "Class", "Assignment", "Due Date", "Days Overdue", "Guardian", "Phone", "Status"];
    const rows = items.map(m => [
      `"${m.student}"`,
      `"${m.rollNo}"`,
      `"${m.class}"`,
      `"${m.assignment}"`,
      `"${m.dueDate}"`,
      m.daysOverdue,
      `"${m.guardian}"`,
      `"${m.phone}"`,
      `"${m.status}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Delinquent_Work_Report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Delinquent work CSV report downloaded!", "success");
  }

  // 5. Test Planner & Scheduled Assessments
  function renderScheduledTests() {
    const container = document.getElementById('scheduledAssessmentsList');
    if (!container) return;

    const list = getData(SCHEDULED_TESTS_KEY, DEFAULT_SCHEDULED_TESTS);
    const countBadge = document.getElementById('scheduledAssessmentsCountBadge');
    if (countBadge) {
      countBadge.textContent = `${list.length} Scheduled`;
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding:24px 16px; color:var(--text-muted); font-size:0.82rem; background:var(--bg-card-subtle); border-radius:10px; border:1px dashed var(--border-light);">
          <i class="fa-solid fa-calendar-xmark" style="font-size:1.8rem; color:var(--color-golden); margin-bottom:8px; display:block;"></i>
          No upcoming assessments scheduled yet. Click <strong>+ Schedule Test</strong> above to add one.
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(t => {
      const colorMap = {
        danger: 'var(--color-danger, #ef4444)',
        teal: 'var(--color-teal, #0d9488)',
        purple: 'var(--color-purple, #8b5cf6)',
        golden: 'var(--color-golden, #f59e0b)'
      };
      const borderColor = colorMap[t.badgeColor] || 'var(--color-teal)';
      const badgeClass = `badge-${t.badgeColor || 'teal'}`;

      return `
        <div class="card" style="padding:14px; border-radius:10px; margin-bottom:10px; border-left:4px solid ${borderColor};">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:0.9rem; color:var(--text-main);">${t.title}</strong>
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="badge-pill ${badgeClass}" style="font-size:0.72rem;">${t.badgeText || t.date}</span>
              <button class="btn-icon" style="color:var(--text-muted); background:none; border:none; padding:2px; font-size:0.8rem; cursor:pointer;" onclick="window.deleteScheduledTest('${t.id}')" title="Delete assessment">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
          <div style="font-size:0.78rem; color:var(--text-muted); margin-top:4px;">
            ${t.class} • ${t.location} • ${t.points} Points
          </div>
        </div>
      `;
    }).join('');
  }

  function openScheduleTestModal() {
    const modal = document.getElementById('scheduleTestModal');
    if (!modal) return;
    const form = document.getElementById('scheduleTestForm');
    if (form) form.reset();
    const dateInput = document.getElementById('newTestDate');
    if (dateInput) {
      const today = new Date().toISOString().slice(0, 10);
      dateInput.value = today;
    }
    modal.classList.add('active');
  }

  function saveScheduledTest(e) {
    if (e) e.preventDefault();
    const title = document.getElementById('newTestTitle')?.value.trim();
    const cls = document.getElementById('newTestClass')?.value;
    const type = document.getElementById('newTestType')?.value;
    const dateVal = document.getElementById('newTestDate')?.value;
    const location = document.getElementById('newTestLocation')?.value.trim() || 'Room 101';
    const points = parseInt(document.getElementById('newTestPoints')?.value, 10) || 100;
    const badgeColor = document.getElementById('newTestBadgeColor')?.value || 'teal';

    if (!title) return;

    let badgeText = dateVal;
    if (dateVal) {
      const d = new Date(dateVal + 'T00:00:00');
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      const diffDays = Math.ceil((d - now) / (1000 * 60 * 60 * 24));
      if (diffDays === 0) badgeText = 'Today';
      else if (diffDays === 1) badgeText = 'Tomorrow';
      else if (diffDays > 1 && diffDays <= 14) badgeText = `In ${diffDays} Days`;
      else {
        badgeText = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      }
    }

    const newTest = {
      id: 'st-' + Date.now(),
      title: title,
      class: cls,
      type: type,
      location: location,
      points: points,
      badgeText: badgeText,
      badgeColor: badgeColor,
      date: dateVal
    };

    const list = getData(SCHEDULED_TESTS_KEY, DEFAULT_SCHEDULED_TESTS);
    list.push(newTest);
    saveData(SCHEDULED_TESTS_KEY, list);

    renderScheduledTests();
    document.getElementById('scheduleTestModal')?.classList.remove('active');
    showToast(`Scheduled "${title}" for ${cls}!`, 'success');
  }

  function deleteScheduledTest(testId) {
    if (!testId) return;
    const list = getData(SCHEDULED_TESTS_KEY, DEFAULT_SCHEDULED_TESTS);
    const target = list.find(t => t.id === testId);
    const title = target ? target.title : 'Assessment';

    const updated = list.filter(t => t.id !== testId);
    saveData(SCHEDULED_TESTS_KEY, updated);
    renderScheduledTests();
    showToast(`"${title}" removed from scheduled assessments.`, 'info');
  }

  // 6. Interactive Rubric Scoring & Builder
  function renderRubric() {
    const container = document.getElementById('rubricCriteriaContainer');
    if (!container) return;

    const criteria = getData(RUBRICS_KEY, DEFAULT_RUBRIC_CRITERIA);

    let totalPts = 0;
    let maxPts = 0;

    container.innerHTML = criteria.map((c, idx) => {
      const selPts = Number(c.selectedPts) || 3;
      totalPts += selPts;
      maxPts += (Number(c.maxPts) || 4);

      return `
        <div class="rubric-criteria-card" id="rubricRow${idx}">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <div style="font-weight:700; font-size:0.9rem; color:var(--text-main);">
              ${c.title} <span style="font-size:0.78rem; font-weight:normal; color:var(--text-muted);">(Max ${c.maxPts || 4} pts)</span>
            </div>
            ${criteria.length > 1 ? `
              <button class="btn-icon" style="color:var(--text-muted); background:none; border:none; padding:2px; font-size:0.8rem; cursor:pointer;" onclick="window.deleteRubricCriterion('${c.id}')" title="Delete criterion">
                <i class="fa-solid fa-trash"></i>
              </button>
            ` : ''}
          </div>
          <div class="rubric-levels-grid">
            ${c.levels.map(lvl => `
              <div class="rubric-level-box ${selPts === lvl.pts ? 'selected' : ''}" data-pts="${lvl.pts}" onclick="window.selectRubricCriterionLevel('${c.id}', ${lvl.pts})">
                <strong style="color:${lvl.color}; font-size:0.82rem;">${lvl.title}</strong>
                <p style="font-size:0.75rem; color:var(--text-muted); margin:4px 0 0 0;">${lvl.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    // Update calculated score display
    const pct = maxPts > 0 ? Math.round((totalPts / maxPts) * 100) : 0;
    const scoreDisplay = document.getElementById('rubricTotalScoreDisplay');
    const pctDisplay = document.getElementById('rubricTotalPctDisplay');
    let grade = 'F';
    if (pct >= 95) grade = 'A+';
    else if (pct >= 90) grade = 'A';
    else if (pct >= 85) grade = 'B+';
    else if (pct >= 80) grade = 'B';
    else if (pct >= 75) grade = 'C+';
    else if (pct >= 70) grade = 'C';

    if (scoreDisplay) scoreDisplay.textContent = `${totalPts} / ${maxPts} pts`;
    if (pctDisplay) pctDisplay.textContent = `${pct}% (Grade ${grade})`;
  }

  function selectRubricCriterionLevel(critId, levelPts) {
    const criteria = getData(RUBRICS_KEY, DEFAULT_RUBRIC_CRITERIA);
    const target = criteria.find(c => c.id === critId);
    if (target) {
      target.selectedPts = Number(levelPts);
      saveData(RUBRICS_KEY, criteria);
      renderRubric();
    }
  }

  // Alias for backward compatibility
  window.selectRubricLevel = function(critIdx, levelPts) {
    const criteria = getData(RUBRICS_KEY, DEFAULT_RUBRIC_CRITERIA);
    if (criteria[critIdx]) {
      criteria[critIdx].selectedPts = Number(levelPts);
      saveData(RUBRICS_KEY, criteria);
      renderRubric();
    }
  };

  function openAddRubricCriterionModal() {
    const modal = document.getElementById('addRubricCriterionModal');
    if (!modal) return;
    const form = document.getElementById('addRubricCriterionForm');
    if (form) form.reset();
    const criteria = getData(RUBRICS_KEY, DEFAULT_RUBRIC_CRITERIA);
    const nextNum = criteria.length + 1;
    const titleInput = document.getElementById('newCritTitle');
    if (titleInput) titleInput.placeholder = `${nextNum}. Problem Solving & Lab Safety`;
    modal.classList.add('active');
  }

  function saveRubricCriterion(e) {
    if (e) e.preventDefault();
    const title = document.getElementById('newCritTitle')?.value.trim();
    const maxPts = parseInt(document.getElementById('newCritMaxPts')?.value, 10) || 4;
    const l4 = document.getElementById('newCritL4')?.value.trim() || 'Demonstrates exceptional rigor and zero errors.';
    const l3 = document.getElementById('newCritL3')?.value.trim() || 'Consistently meets standards with minor teacher guidance.';
    const l2 = document.getElementById('newCritL2')?.value.trim() || 'Partial mastery demonstrated; needs conceptual review.';
    const l1 = document.getElementById('newCritL1')?.value.trim() || 'Incomplete work or significant misconceptions.';

    if (!title) return;

    const newCrit = {
      id: 'rc-' + Date.now(),
      title: title,
      maxPts: maxPts,
      selectedPts: maxPts,
      levels: [
        { pts: maxPts, title: `${maxPts} - Exemplary`, color: 'var(--color-teal)', desc: l4 },
        { pts: Math.max(1, maxPts - 1), title: `${Math.max(1, maxPts - 1)} - Proficient`, color: '#3b82f6', desc: l3 },
        { pts: Math.max(1, maxPts - 2), title: `${Math.max(1, maxPts - 2)} - Developing`, color: 'var(--color-golden)', desc: l2 },
        { pts: 1, title: '1 - Beginning', color: 'var(--color-danger)', desc: l1 }
      ]
    };

    const criteria = getData(RUBRICS_KEY, DEFAULT_RUBRIC_CRITERIA);
    criteria.push(newCrit);
    saveData(RUBRICS_KEY, criteria);

    renderRubric();
    document.getElementById('addRubricCriterionModal')?.classList.remove('active');
    showToast(`Added "${title}" to Rubric Builder!`, 'success');
  }

  function deleteRubricCriterion(critId) {
    if (!critId) return;
    const criteria = getData(RUBRICS_KEY, DEFAULT_RUBRIC_CRITERIA);
    if (criteria.length <= 1) {
      showToast("At least one rubric criterion is required.", "warning");
      return;
    }
    const target = criteria.find(c => c.id === critId);
    const title = target ? target.title : 'Criterion';

    const updated = criteria.filter(c => c.id !== critId);
    saveData(RUBRICS_KEY, updated);
    renderRubric();
    showToast(`"${title}" removed from rubric.`, 'info');
  }

  function saveRubricScore() {
    const scoreDisplay = document.getElementById('rubricTotalScoreDisplay')?.textContent || '14 / 16 pts';
    const pctDisplay = document.getElementById('rubricTotalPctDisplay')?.textContent || '88%';
    showToast(`Rubric Score (${scoreDisplay} • ${pctDisplay}) successfully saved to student portfolio!`, 'success');
  }

  // 5. Standards-Based Grading (SBG) Mastery Heat Map Engine
  function getSbgLevelInfo(level) {
    const lvl = Number(level) || 3;
    switch (lvl) {
      case 4:
        return { level: 4, text: '4 - Exceeds', badgeClass: 'badge-success', pts: 100 };
      case 3:
        return { level: 3, text: '3 - Meets', badgeClass: 'badge-teal', pts: 90 };
      case 2:
        return { level: 2, text: '2 - Approaching', badgeClass: 'badge-golden', pts: 75 };
      case 1:
      default:
        return { level: 1, text: '1 - Emerging', badgeClass: 'badge-danger', pts: 55 };
    }
  }

  function calculateStudentMastery(levels) {
    if (!levels || levels.length === 0) return { pct: 85, title: 'Proficient', color: 'var(--color-teal)' };
    let totalPts = 0;
    levels.forEach(lvl => {
      totalPts += getSbgLevelInfo(lvl).pts;
    });
    const pct = Math.round(totalPts / levels.length);
    if (pct >= 95) return { pct, title: 'Advanced', color: '#10b981' };
    if (pct >= 82) return { pct, title: 'Proficient', color: 'var(--color-teal)' };
    if (pct >= 72) return { pct, title: 'Approaching', color: 'var(--color-golden)' };
    return { pct, title: 'Targeted Support', color: 'var(--color-danger)' };
  }

  function renderSbgHeatmap() {
    const thead = document.getElementById('sbgHeatmapHead');
    const tbody = document.getElementById('sbgHeatmapBody');
    if (!thead || !tbody) return;

    const classSelect = document.getElementById('sbgClassFilter');
    const selectedClass = classSelect ? classSelect.value : 'Grade 5 – Maple (Math)';
    const cleanClassFilter = selectedClass.split('(')[0].replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

    const allStudents = getGradebookData();
    const students = allStudents.filter(s => {
      const sc = (s.class || '').replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      return sc.includes(cleanClassFilter) || cleanClassFilter.includes(sc);
    });

    const standards = getData(SBG_STANDARDS_KEY, DEFAULT_SBG_STANDARDS);
    const records = getData(SBG_RECORDS_KEY, DEFAULT_SBG_RECORDS);

    // Table Header
    thead.innerHTML = `
      <tr>
        <th class="student-name-col" style="text-align:left; min-width:180px;">Student Name</th>
        ${standards.map((st) => `
          <th style="text-align:center; min-width:140px; padding:10px 8px;">
            <div style="font-weight:700; color:var(--text-main); font-size:0.82rem; display:flex; align-items:center; justify-content:center; gap:5px;">
              <span>${st.code}</span>
              ${standards.length > 2 ? `
                <button onclick="window.deleteSbgStandard('${st.code}')" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:0.75rem; padding:0 2px;" title="Remove standard column">
                  <i class="fa-solid fa-xmark"></i>
                </button>
              ` : ''}
            </div>
            <div style="font-weight:normal; font-size:0.72rem; color:var(--text-muted); margin-top:2px;">${st.title}</div>
          </th>
        `).join('')}
        <th style="text-align:center; min-width:140px;">Mastery Level</th>
      </tr>
    `;

    if (students.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="${standards.length + 2}" style="text-align:center; padding:36px; color:var(--text-muted);">
            <i class="fa-solid fa-users-slash" style="font-size:2rem; margin-bottom:10px; display:block; color:var(--color-golden);"></i>
            No student records enrolled under ${selectedClass}.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = students.map(s => {
      const sRecords = records[s.id] || {};
      const levels = [];

      const cellsHtml = standards.map(st => {
        let lvl = sRecords[st.code];
        if (lvl === undefined) {
          const calc = calculateScore(s);
          lvl = calc.pct >= 92 ? 4 : (calc.pct >= 80 ? 3 : (calc.pct >= 70 ? 2 : 1));
        }
        levels.push(lvl);
        const info = getSbgLevelInfo(lvl);

        return `
          <td style="text-align:center; padding:10px 6px;">
            <button class="badge-pill ${info.badgeClass}" 
                    style="border:none; cursor:pointer; font-size:0.75rem; padding:5px 11px; font-weight:700; transition:all 0.15s ease;"
                    onclick="window.cycleSbgLevel('${s.id}', '${st.code}')"
                    title="Click to cycle: 1 -> 2 -> 3 -> 4">
              ${info.text}
            </button>
          </td>
        `;
      }).join('');

      const mastery = calculateStudentMastery(levels);
      const initials = s.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

      return `
        <tr>
          <td class="student-name-col" style="text-align:left; font-weight:600; color:var(--text-main);">
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="width:26px; height:26px; border-radius:50%; background:linear-gradient(135deg, var(--color-teal), var(--color-navy)); color:white; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.7rem;">
                ${initials}
              </div>
              <div>
                <div style="font-size:0.83rem; font-weight:700; color:var(--text-main);">${s.name}</div>
                <small style="font-size:0.7rem; color:var(--text-muted);">${s.rollNo}</small>
              </div>
            </div>
          </td>
          ${cellsHtml}
          <td style="text-align:center;">
            <strong style="color:${mastery.color}; font-size:0.88rem;">${mastery.title} (${mastery.pct}%)</strong>
          </td>
        </tr>
      `;
    }).join('');
  }

  function handleSbgFilterChange() {
    renderSbgHeatmap();
  }

  function cycleSbgLevel(studentId, standardCode) {
    const records = getData(SBG_RECORDS_KEY, DEFAULT_SBG_RECORDS);
    if (!records[studentId]) records[studentId] = {};
    let current = Number(records[studentId][standardCode]);
    if (!current) {
      const allStudents = getGradebookData();
      const st = allStudents.find(s => s.id === studentId);
      const calc = calculateScore(st || {});
      current = calc.pct >= 92 ? 4 : (calc.pct >= 80 ? 3 : (calc.pct >= 70 ? 2 : 1));
    }

    let next = current + 1;
    if (next > 4) next = 1;

    records[studentId][standardCode] = next;
    saveData(SBG_RECORDS_KEY, records);
    renderSbgHeatmap();

    const allStudents = getGradebookData();
    const st = allStudents.find(s => s.id === studentId);
    const info = getSbgLevelInfo(next);
    showToast(`Updated ${st ? st.name : 'Student'}'s mastery on ${standardCode} to ${info.text}!`, 'info');
  }

  function openAddSbgStandardModal() {
    const modal = document.getElementById('addSbgStandardModal');
    if (!modal) return;
    const form = document.getElementById('addSbgStandardForm');
    if (form) form.reset();
    modal.classList.add('active');
  }

  function saveSbgStandard(e) {
    if (e) e.preventDefault();
    const code = document.getElementById('newSbgCode')?.value.trim();
    const title = document.getElementById('newSbgTitle')?.value.trim();
    const domain = document.getElementById('newSbgDomain')?.value || 'Science';

    if (!code || !title) {
      showToast('Standard code and title are required.', 'warning');
      return;
    }

    const standards = getData(SBG_STANDARDS_KEY, DEFAULT_SBG_STANDARDS);
    if (standards.some(s => s.code.toLowerCase() === code.toLowerCase())) {
      showToast(`Standard "${code}" already exists in the heat map.`, 'warning');
      return;
    }

    const newStd = {
      id: "sbg-std-" + Date.now(),
      code,
      title,
      domain
    };

    standards.push(newStd);
    saveData(SBG_STANDARDS_KEY, standards);

    // Sync with Curriculum Pacing Standards if available
    try {
      const pacingKey = 'editnook_teacher_os_pacing_standards';
      const pacingRaw = localStorage.getItem(pacingKey);
      let pacingList = pacingRaw ? JSON.parse(pacingRaw) : [];
      if (Array.isArray(pacingList) && !pacingList.some(p => p.code.toLowerCase() === code.toLowerCase())) {
        pacingList.push({
          id: "std-" + Date.now(),
          code,
          domain,
          domainBadge: domain === 'Mathematics' ? 'badge-teal' : (domain === 'Science' ? 'badge-purple' : 'badge-golden'),
          description: title,
          term: 'Term 2 & 3',
          status: 'In Progress',
          progress: 70
        });
        localStorage.setItem(pacingKey, JSON.stringify(pacingList));
        if (typeof window.renderPacingStandards === 'function') {
          window.renderPacingStandards();
        }
      }
    } catch (err) {
      console.warn(err);
    }

    document.getElementById('addSbgStandardModal')?.classList.remove('active');
    renderSbgHeatmap();
    showToast(`Standard ${code} (${title}) added to SBG Heat Map!`, 'success');
  }

  function deleteSbgStandard(standardCode) {
    if (!standardCode) return;
    const standards = getData(SBG_STANDARDS_KEY, DEFAULT_SBG_STANDARDS);
    if (standards.length <= 1) {
      showToast('At least one standard column must remain in the heat map.', 'warning');
      return;
    }
    const updated = standards.filter(s => s.code !== standardCode);
    saveData(SBG_STANDARDS_KEY, updated);
    renderSbgHeatmap();
    showToast(`Standard column "${standardCode}" removed from SBG table.`, 'info');
  }

  function openAssessStudentModal() {
    const modal = document.getElementById('assessStudentModal');
    if (!modal) return;

    const classSelect = document.getElementById('sbgClassFilter');
    const selectedClass = classSelect ? classSelect.value : 'Grade 5 – Maple (Math)';
    const cleanClassFilter = selectedClass.split('(')[0].replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

    const allStudents = getGradebookData();
    const students = allStudents.filter(s => {
      const sc = (s.class || '').replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      return sc.includes(cleanClassFilter) || cleanClassFilter.includes(sc);
    });

    const studentSelect = document.getElementById('assessStudentSelect');
    if (studentSelect) {
      if (students.length === 0) {
        studentSelect.innerHTML = `<option value="">No students in ${selectedClass}</option>`;
      } else {
        studentSelect.innerHTML = students.map(s => `
          <option value="${s.id}">${s.name} (${s.rollNo})</option>
        `).join('');
      }
    }

    const standards = getData(SBG_STANDARDS_KEY, DEFAULT_SBG_STANDARDS);
    const standardSelect = document.getElementById('assessStandardSelect');
    if (standardSelect) {
      standardSelect.innerHTML = standards.map(st => `
        <option value="${st.code}">${st.code} – ${st.title} (${st.domain || 'Core'})</option>
      `).join('');
    }

    const noteInput = document.getElementById('assessEvidenceNote');
    if (noteInput) noteInput.value = '';

    modal.classList.add('active');
  }

  function saveStudentAssessment(e) {
    if (e) e.preventDefault();
    const studentId = document.getElementById('assessStudentSelect')?.value;
    const standardCode = document.getElementById('assessStandardSelect')?.value;
    const level = parseInt(document.getElementById('assessLevelSelect')?.value, 10) || 3;
    const note = document.getElementById('assessEvidenceNote')?.value.trim();

    if (!studentId || !standardCode) {
      showToast('Please select both a student and a standard.', 'warning');
      return;
    }

    const records = getData(SBG_RECORDS_KEY, DEFAULT_SBG_RECORDS);
    if (!records[studentId]) records[studentId] = {};
    records[studentId][standardCode] = level;
    if (note) {
      if (!records[studentId].notes) records[studentId].notes = {};
      records[studentId].notes[standardCode] = note;
    }
    saveData(SBG_RECORDS_KEY, records);

    document.getElementById('assessStudentModal')?.classList.remove('active');
    renderSbgHeatmap();

    const allStudents = getGradebookData();
    const st = allStudents.find(s => s.id === studentId);
    const info = getSbgLevelInfo(level);
    showToast(`Recorded ${info.text} for ${st ? st.name : 'Student'} on ${standardCode}!`, 'success');
  }

  function exportSbgCsv() {
    const classSelect = document.getElementById('sbgClassFilter');
    const selectedClass = classSelect ? classSelect.value : 'Grade 5 – Maple (Math)';
    const cleanClassFilter = selectedClass.split('(')[0].replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

    const allStudents = getGradebookData();
    const students = allStudents.filter(s => {
      const sc = (s.class || '').replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      return sc.includes(cleanClassFilter) || cleanClassFilter.includes(sc);
    });

    const standards = getData(SBG_STANDARDS_KEY, DEFAULT_SBG_STANDARDS);
    const records = getData(SBG_RECORDS_KEY, DEFAULT_SBG_RECORDS);

    let csv = `Student Name,Student ID,Class,${standards.map(st => `"${st.code} - ${st.title}"`).join(',')},Overall Mastery %,Mastery Level\n`;

    students.forEach(s => {
      const sRecords = records[s.id] || {};
      const levels = [];
      const rowValues = standards.map(st => {
        let lvl = sRecords[st.code];
        if (lvl === undefined) {
          const calc = calculateScore(s);
          lvl = calc.pct >= 92 ? 4 : (calc.pct >= 80 ? 3 : (calc.pct >= 70 ? 2 : 1));
        }
        levels.push(lvl);
        const info = getSbgLevelInfo(lvl);
        return `"${info.text}"`;
      });

      const mastery = calculateStudentMastery(levels);
      csv += `"${s.name}","${s.rollNo}","${s.class}",${rowValues.join(',')},"${mastery.pct}%","${mastery.title}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeClassName = selectedClass.replace(/[^a-zA-Z0-9]/g, '_');
    a.download = `SBG_Mastery_Report_${safeClassName}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast(`Exported Standards SBG Mastery Report for ${selectedClass}!`, 'success');
  }

  // 6. Interactive What-If Calculator
  function initWhatIfCalculator() {
    const slider = document.getElementById('whatifSlider');
    const scoreVal = document.getElementById('whatifScoreValue');
    const projectedGrade = document.getElementById('whatifProjectedGrade');
    const projectedLetter = document.getElementById('whatifProjectedLetter');

    if (!slider) return;

    slider.addEventListener('input', function () {
      const val = parseInt(this.value, 10);
      if (scoreVal) scoreVal.textContent = val + '%';

      // Example calculation: Current average 84%, final exam is 25% of grade
      const currentAvg = 84;
      const finalWeight = 0.25;
      const newGrade = Math.round((currentAvg * (1 - finalWeight)) + (val * finalWeight));

      let letter = 'B';
      let color = 'var(--color-teal)';
      if (typeof window.getGradeForScore === 'function') {
        const gi = window.getGradeForScore(newGrade);
        letter = gi.grade;
        color = gi.color;
      } else {
        if (newGrade >= 90) { letter = 'A'; color = '#10B981'; }
        else if (newGrade >= 80) { letter = 'B'; color = 'var(--color-teal)'; }
        else if (newGrade >= 70) { letter = 'C'; color = 'var(--color-golden)'; }
        else { letter = 'F'; color = 'var(--color-danger)'; }
      }

      if (projectedGrade) projectedGrade.textContent = newGrade + '%';
      if (projectedLetter) {
        projectedLetter.textContent = letter;
        projectedLetter.style.color = color;
      }
    });
  }

  // 7. Dynamic Reports & Transcripts Engine
  let activeReportClass = 'Grade 5 – Maple (Math)';
  let activeReportStudentId = null;
  let activeReportTermScope = 'Full Year';

  function getGpaForPct(pct) {
    const p = Number(pct) || 0;
    if (p >= 95) return { gpa: 4.00, grade: 'A+' };
    if (p >= 90) return { gpa: 3.85, grade: 'A' };
    if (p >= 85) return { gpa: 3.65, grade: 'B+' };
    if (p >= 80) return { gpa: 3.30, grade: 'B' };
    if (p >= 75) return { gpa: 2.85, grade: 'C+' };
    if (p >= 70) return { gpa: 2.50, grade: 'C' };
    if (p >= 60) return { gpa: 1.80, grade: 'D' };
    return { gpa: 0.00, grade: 'F' };
  }

  function getCoursesForStudent(student, termScope) {
    if (student.customCourses && student.customCourses[termScope] && Array.isArray(student.customCourses[termScope])) {
      return student.customCourses[termScope];
    }
    const cls = student.class || '';
    const t1 = calculateScore(student, 'Term 1').pct;
    const t2 = calculateScore(student, 'Term 2').pct;
    const full = calculateScore(student, 'Full Year').pct;

    let subjectsDef = [];
    if (cls.includes('Orion') || cls.includes('Atlas') || cls.includes('Grade 6')) {
      subjectsDef = [
        { code: 'SCI-601', title: 'Cellular Biology & Mitotic Microscopy Lab', credits: 4.0, delta: +2, teacher: 'Mr. Robert Davis', remark: 'Meticulous specimen preparations and advanced cellular drawings.' },
        { code: 'MATH-602', title: 'Pre-Algebra & Rational Numerical Graphing', credits: 4.0, delta: 0, teacher: 'Mrs. Sarah Jenkins', remark: 'Solid grasp of linear representations and graphical intercepts.' },
        { code: 'TECH-603', title: 'Applied Sonar & Computational Thinking', credits: 3.0, delta: -1, teacher: 'Mr. David Miller', remark: 'Proficient sensor integration and Arduino data parsing.' },
        { code: 'ENG-604', title: 'Expository Essay & Scientific Literature', credits: 3.0, delta: -2, teacher: 'Mrs. Jessica Taylor', remark: 'Well-structured thesis statements and thorough citations.' },
        { code: 'ECOL-605', title: 'Environmental Earth Systems & Inquiry', credits: 2.0, delta: +1, teacher: 'Dr. Robert Sterling', remark: 'Active participant in local watershed fieldwork and lab logs.' }
      ];
    } else if (cls.includes('Aurora') || cls.includes('Summit') || cls.includes('Grade 7')) {
      subjectsDef = [
        { code: 'STEM-701', title: 'Robotics, Sonar Sensing & Applied C++', credits: 4.0, delta: +1, teacher: 'Mr. David Miller', remark: 'Mastered ultrasonic sensor tuning and obstacle algorithms.' },
        { code: 'PHYS-702', title: 'Kinematics, Friction & Newton’s 3 Laws', credits: 4.0, delta: +2, teacher: 'Dr. Robert Sterling', remark: 'Outstanding experimental rigor and motion vectors calculation.' },
        { code: 'MATH-703', title: 'Multi-Step Linear Equations & Modeling', credits: 4.0, delta: -1, teacher: 'Mrs. Sarah Jenkins', remark: 'Consistently demonstrates rigorous inverse operation proofs.' },
        { code: 'ENG-704', title: 'Technical Writing & Scientific Exposition', credits: 3.0, delta: -2, teacher: 'Mrs. Jessica Taylor', remark: 'Clear, concise laboratory reports with analytical precision.' },
        { code: 'ECOL-705', title: 'Biodiversity & Ecological Equilibrium', credits: 2.0, delta: 0, teacher: 'Mr. Robert Davis', remark: 'Excellent analysis of food web disruption and field data.' }
      ];
    } else {
      // Grade 5 (Maple / Cedar)
      subjectsDef = [
        { code: 'MATH-501', title: 'Mathematics & Quantitative Reasoning', credits: 4.0, delta: +1, teacher: 'Mrs. Sarah Jenkins', remark: 'Exceptional algebraic problem solving and peer leadership.' },
        { code: 'SCI-502', title: 'General Science & Life Systems Practicals', credits: 4.0, delta: -1, teacher: 'Mr. Robert Davis', remark: 'Meticulous microscope observations and hypothesis checks.' },
        { code: 'STEM-503', title: 'Robotics & Hands-On Engineering Basics', credits: 3.0, delta: -2, teacher: 'Mr. David Miller', remark: 'Creative sensor calibration and systematic team troubleshooting.' },
        { code: 'ENG-504', title: 'English Literature, Proofs & Composition', credits: 3.0, delta: -3, teacher: 'Mrs. Jessica Taylor', remark: 'Clear argumentative structure with strong vocabulary command.' },
        { code: 'SOC-505', title: 'Civic Foundations & Geography Inquiry', credits: 2.0, delta: 0, teacher: 'Dr. Robert Sterling', remark: 'Demonstrates deep curiosity in societal systems and maps.' }
      ];
    }

    const clamp = (v) => Math.min(100, Math.max(50, Math.round(v)));

    return subjectsDef.map(sub => {
      const subT1 = clamp(t1 + sub.delta);
      const subT2 = clamp(t2 + sub.delta);
      const subFull = clamp(full + sub.delta);

      let curScore = subFull;
      if (termScope === 'Term 1') curScore = subT1;
      else if (termScope === 'Term 2') curScore = subT2;

      const gInfo = getGpaForPct(curScore);

      return {
        ...sub,
        t1Pct: subT1,
        t2Pct: subT2,
        finalPct: curScore,
        grade: gInfo.grade,
        gpa: gInfo.gpa.toFixed(2),
        cwPct: clamp(curScore - 2),
        examPct: clamp(curScore + 1)
      };
    });
  }

    /* ─── Signatories Persistence & Live Sync ─── */
  const KEY_TS_SIGNATORIES = 'editnook_transcript_signatories';
  const DEFAULT_TS_SIGNATORIES = {
    teacherName: 'Mrs. Sarah Jenkins',
    teacherRole: 'Lead Faculty Advisor',
    principalName: 'Dr. Robert Sterling',
    principalRole: 'Headmaster & Academic Director'
  };

  function getTranscriptSignatories() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY_TS_SIGNATORIES));
      return Object.assign({}, DEFAULT_TS_SIGNATORIES, saved || {});
    } catch (e) {
      return Object.assign({}, DEFAULT_TS_SIGNATORIES);
    }
  }

  function saveTranscriptSignatories(data) {
    try {
      localStorage.setItem(KEY_TS_SIGNATORIES, JSON.stringify(data));
      const prof = JSON.parse(localStorage.getItem('editnook_teacher_os_school_profile') || '{}');
      if (data.teacherName) {
        prof.teacherName = data.teacherName;
        localStorage.setItem('editnook_teacher_os_school_profile', JSON.stringify(prof));
      }
    } catch (e) {}
  }

  function syncSignatoryInputs(data) {
    const tNameInput = document.getElementById('inputTsTeacherName');
    const tRoleInput = document.getElementById('inputTsTeacherRole');
    const pNameInput = document.getElementById('inputTsPrincipalName');
    const pRoleInput = document.getElementById('inputTsPrincipalRole');

    if (tNameInput && document.activeElement !== tNameInput) tNameInput.value = data.teacherName;
    if (tRoleInput && document.activeElement !== tRoleInput) tRoleInput.value = data.teacherRole;
    if (pNameInput && document.activeElement !== pNameInput) pNameInput.value = data.principalName;
    if (pRoleInput && document.activeElement !== pRoleInput) pRoleInput.value = data.principalRole;
  }

  function applySignatoriesToDOM(data) {
    const tNameDisp = document.getElementById('tsTeacherNameDisplay');
    const tRoleDisp = document.getElementById('tsTeacherRoleDisplay');
    const pNameDisp = document.getElementById('tsPrincipalNameDisplay');
    const pRoleDisp = document.getElementById('tsPrincipalRoleDisplay');

    if (tNameDisp && document.activeElement !== tNameDisp) tNameDisp.textContent = data.teacherName;
    if (tRoleDisp && document.activeElement !== tRoleDisp) tRoleDisp.textContent = data.teacherRole;
    if (pNameDisp && document.activeElement !== pNameDisp) pNameDisp.textContent = data.principalName;
    if (pRoleDisp && document.activeElement !== pRoleDisp) pRoleDisp.textContent = data.principalRole;

    const prSign = document.getElementById('prTeacherSignName');
    const prAdvisor = document.getElementById('prHomeroomTeacher');
    const tsAdvisor = document.getElementById('tsStudentAdvisor');

    if (prSign && document.activeElement !== prSign) prSign.textContent = `${data.teacherName} (Teacher Signature)`;
    if (prAdvisor) prAdvisor.textContent = data.teacherName;
    if (tsAdvisor) tsAdvisor.textContent = data.teacherName;
  }

  function showSignatorySaveBadge() {
    const badge = document.getElementById('tsSigSaveBadge');
    if (badge) {
      badge.style.display = 'inline-flex';
      clearTimeout(window._tsSaveTimer);
      window._tsSaveTimer = setTimeout(() => {
        badge.style.display = 'none';
      }, 1800);
    }
  }

  function updateTranscriptSignatures() {
    const tNameInput = document.getElementById('inputTsTeacherName');
    const tRoleInput = document.getElementById('inputTsTeacherRole');
    const pNameInput = document.getElementById('inputTsPrincipalName');
    const pRoleInput = document.getElementById('inputTsPrincipalRole');

    const data = {
      teacherName: (tNameInput ? tNameInput.value.trim() : '') || DEFAULT_TS_SIGNATORIES.teacherName,
      teacherRole: (tRoleInput ? tRoleInput.value.trim() : '') || DEFAULT_TS_SIGNATORIES.teacherRole,
      principalName: (pNameInput ? pNameInput.value.trim() : '') || DEFAULT_TS_SIGNATORIES.principalName,
      principalRole: (pRoleInput ? pRoleInput.value.trim() : '') || DEFAULT_TS_SIGNATORIES.principalRole
    };

    saveTranscriptSignatories(data);
    applySignatoriesToDOM(data);
    showSignatorySaveBadge();
  }

  function syncTranscriptDirectEdit() {
    const tNameDisp = document.getElementById('tsTeacherNameDisplay');
    const tRoleDisp = document.getElementById('tsTeacherRoleDisplay');
    const pNameDisp = document.getElementById('tsPrincipalNameDisplay');
    const pRoleDisp = document.getElementById('tsPrincipalRoleDisplay');

    const data = {
      teacherName: (tNameDisp ? tNameDisp.textContent.trim() : '') || DEFAULT_TS_SIGNATORIES.teacherName,
      teacherRole: (tRoleDisp ? tRoleDisp.textContent.trim() : '') || DEFAULT_TS_SIGNATORIES.teacherRole,
      principalName: (pNameDisp ? pNameDisp.textContent.trim() : '') || DEFAULT_TS_SIGNATORIES.principalName,
      principalRole: (pRoleDisp ? pRoleDisp.textContent.trim() : '') || DEFAULT_TS_SIGNATORIES.principalRole
    };

    saveTranscriptSignatories(data);
    syncSignatoryInputs(data);

    const prSign = document.getElementById('prTeacherSignName');
    const prAdvisor = document.getElementById('prHomeroomTeacher');
    const tsAdvisor = document.getElementById('tsStudentAdvisor');
    if (prSign && document.activeElement !== prSign) prSign.textContent = `${data.teacherName} (Teacher Signature)`;
    if (prAdvisor) prAdvisor.textContent = data.teacherName;
    if (tsAdvisor) tsAdvisor.textContent = data.teacherName;

    showSignatorySaveBadge();
  }

  function syncPrTeacherSignDirectEdit() {
    const prSign = document.getElementById('prTeacherSignName');
    if (!prSign) return;
    const raw = prSign.textContent.replace('(Teacher Signature)', '').trim();
    if (!raw) return;

    const cur = getTranscriptSignatories();
    cur.teacherName = raw;
    saveTranscriptSignatories(cur);

    const tNameInput = document.getElementById('inputTsTeacherName');
    if (tNameInput) tNameInput.value = raw;
    const tNameDisp = document.getElementById('tsTeacherNameDisplay');
    if (tNameDisp) tNameDisp.textContent = raw;
    const prAdvisor = document.getElementById('prHomeroomTeacher');
    if (prAdvisor) prAdvisor.textContent = raw;
    const tsAdvisor = document.getElementById('tsStudentAdvisor');
    if (tsAdvisor) tsAdvisor.textContent = raw;

    showSignatorySaveBadge();
  }

  function resetTranscriptSignaturesToDefault() {
    saveTranscriptSignatories(DEFAULT_TS_SIGNATORIES);
    syncSignatoryInputs(DEFAULT_TS_SIGNATORIES);
    applySignatoriesToDOM(DEFAULT_TS_SIGNATORIES);
    showSignatorySaveBadge();
    if (typeof showToast === 'function') {
      showToast('Signatures reset to default: Mrs. Sarah Jenkins & Dr. Robert Sterling', 'info');
    }
  }

  function renderReportsAndTranscripts() {
    const classSelect = document.getElementById('reportClassFilter');
    const studentSelect = document.getElementById('reportStudentSelect');
    const termScopeSelect = document.getElementById('reportTermScopeSelect');

    if (classSelect) activeReportClass = classSelect.value;
    if (termScopeSelect) activeReportTermScope = termScopeSelect.value;

    const cleanClassFilter = activeReportClass.split('(')[0].replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    const allStudents = getGradebookData();
    const classStudents = allStudents.filter(s => {
      const sc = (s.class || '').replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      return sc.includes(cleanClassFilter) || cleanClassFilter.includes(sc);
    });

    if (classStudents.length === 0) return;

    // Update batch print count badge
    const batchCountBadge = document.getElementById('batchPrintCountBadge');
    if (batchCountBadge) batchCountBadge.textContent = classStudents.length;

    // Populate Student Select dropdown
    if (studentSelect) {
      const studentStillInClass = classStudents.some(s => s.id === activeReportStudentId);
      if (!studentStillInClass) {
        activeReportStudentId = classStudents[0].id;
      }

      studentSelect.innerHTML = classStudents.map(s => `
        <option value="${s.id}" ${s.id === activeReportStudentId ? 'selected' : ''}>${s.name} (${s.rollNo})</option>
      `).join('');
    }

    const student = classStudents.find(s => s.id === activeReportStudentId) || classStudents[0];

    // Compute Calculations
    const calcT1 = calculateScore(student, 'Term 1');
    const calcT2 = calculateScore(student, 'Term 2');
    const calcFull = calculateScore(student, 'Full Year');

    let primaryCalc = calcFull;
    let termBadgeText = 'Full Year 2025–2026';
    let termSubtitle = 'Academic Excellence & Character • Comprehensive Annual Progress Report';
    let tsSessionSub = 'OFFICIAL ACADEMIC TRANSCRIPT • SESSION 2025–2026 • ACCREDITED K-12 RECORD';

    if (activeReportTermScope === 'Term 1') {
      primaryCalc = calcT1;
      termBadgeText = 'Fall Term 2025 (Mid-Year)';
      termSubtitle = 'Academic Excellence & Character • Mid-Term (6-Month) Academic Progress Report';
      tsSessionSub = 'MID-YEAR ACADEMIC TRANSCRIPT • FALL 6-MONTH EVALUATION • SESSION 2025–2026';
    } else if (activeReportTermScope === 'Term 2') {
      primaryCalc = calcT2;
      termBadgeText = 'Spring Term 2026 (Quarter 4)';
      termSubtitle = 'Academic Excellence & Character • Spring Term (Final Quarter) Academic Progress Report';
      tsSessionSub = 'SPRING TERM ACADEMIC TRANSCRIPT • FINAL EVALUATION • SESSION 2025–2026';
    }

    // Rank among class
    const ranked = [...classStudents].sort((a, b) => {
      return calculateScore(b, activeReportTermScope).pct - calculateScore(a, activeReportTermScope).pct;
    });
    const rank = ranked.findIndex(s => s.id === student.id) + 1;
    const rankTopPct = Math.round((rank / classStudents.length) * 100);

    const gpaInfo = getGpaForPct(primaryCalc.pct);
    const courses = getCoursesForStudent(student, activeReportTermScope);

    const totalCredits = courses.reduce((sum, c) => sum + (c.credits || 0), 0);
    const advisorName = (student.class && (student.class.includes('Orion') || student.class.includes('Atlas'))) 
      ? 'Mr. Robert Davis' 
      : ((student.class && (student.class.includes('Aurora') || student.class.includes('Summit'))) ? 'Mr. David Miller' : 'Mrs. Sarah Jenkins');

    const attendanceRate = primaryCalc.pct >= 90 ? '98.9%' : (primaryCalc.pct >= 80 ? '96.5%' : '92.0%');
    const presentDays = primaryCalc.pct >= 90 ? '89' : (primaryCalc.pct >= 80 ? '87' : '83');

    // 1. UPDATE STUDENT PROGRESS REPORT & SIGNATORIES
    const sigs = getTranscriptSignatories();
    syncSignatoryInputs(sigs);

    const effectiveTeacher = sigs.teacherName || advisorName;
    const effectiveTeacherRole = sigs.teacherRole || 'Lead Faculty Advisor';
    const effectivePrincipal = sigs.principalName || 'Dr. Robert Sterling';
    const effectivePrincipalRole = sigs.principalRole || 'Headmaster & Academic Director';

    let currentSchoolName = 'Oakridge Elementary School';
    try {
      const sSet = JSON.parse(localStorage.getItem('editnook_settings') || '{}');
      const sProf = JSON.parse(localStorage.getItem('editnook_teacher_os_school_profile') || '{}');
      if (sSet.schoolName && !sSet.schoolName.includes('Raval') && !sSet.schoolName.includes('Beacon')) currentSchoolName = sSet.schoolName;
      else if (sProf.schoolName && !sProf.schoolName.includes('Raval') && !sProf.schoolName.includes('Beacon')) currentSchoolName = sProf.schoolName;
    } catch (e) {}

    const prSchoolEl = document.getElementById('prSchoolNameDisplay');
    if (prSchoolEl) prSchoolEl.textContent = currentSchoolName.toUpperCase();

    const prSubtitle = document.getElementById('prReportSubtitle');
    const prTermBadge = document.getElementById('prTermBadge');
    const prName = document.getElementById('prStudentName');
    const prRoll = document.getElementById('prStudentRoll');
    const prAdvisor = document.getElementById('prHomeroomTeacher');
    const prGrade = document.getElementById('prStudentGrade');
    const prPct = document.getElementById('prStudentPct');
    const prSign = document.getElementById('prTeacherSignName');
    const prCitizenship = document.getElementById('prCitizenshipText');

    const prCert = document.getElementById('prCertificateNo');
    const prDateIssued = document.getElementById('prDateIssued');
    const prClass = document.getElementById('prStudentClass');
    const prRank = document.getElementById('prStudentRank');
    const prAttRate = document.getElementById('prAttendanceRate');
    const prHonorRank = document.getElementById('prHonorRank');
    const prKpiGpa = document.getElementById('prKpiGpa');
    const prKpiPct = document.getElementById('prKpiPct');
    const prKpiCredits = document.getElementById('prKpiCredits');
    const prKpiStanding = document.getElementById('prKpiStanding');
    const prSealSchoolName = document.getElementById('prSealSchoolName');
    const prTeacherRole = document.getElementById('prTeacherRoleDisplay');
    const prPrincipalSignName = document.getElementById('prPrincipalSignName');
    const prPrincipalRoleDisplay = document.getElementById('prPrincipalRoleDisplay');
    const prTeacherRemarksText = document.getElementById('prTeacherRemarksText');

    if (prSubtitle) prSubtitle.textContent = termSubtitle;
    if (prTermBadge) prTermBadge.textContent = termBadgeText;
    if (prName) prName.textContent = student.name;
    if (prRoll) prRoll.textContent = student.rollNo;
    if (prAdvisor) prAdvisor.textContent = effectiveTeacher;
    if (prGrade) {
      prGrade.textContent = primaryCalc.letter;
      prGrade.style.color = primaryCalc.letter.startsWith('A') ? '#0d9488' : (primaryCalc.letter.startsWith('B') ? '#3b82f6' : '#d97706');
    }
    if (prPct) {
      prPct.textContent = `${primaryCalc.pct}% Average`;
      prPct.style.color = primaryCalc.letter.startsWith('A') ? '#0d9488' : (primaryCalc.letter.startsWith('B') ? '#3b82f6' : '#d97706');
    }
    if (prSign && document.activeElement !== prSign) prSign.textContent = effectiveTeacher;
    if (prCitizenship) {
      const conductLevel = primaryCalc.pct >= 85 ? 'Exemplary (Level 4)' : (primaryCalc.pct >= 75 ? 'Proficient (Level 3)' : 'Developing (Level 2)');
      prCitizenship.innerHTML = `<strong>Citizenship &amp; Character Rubric:</strong> Work Ethic: <em style="color:#10b981;">${conductLevel}</em> • Peer Collaboration: <em style="color:#0f766e;">Exemplary (Level 4)</em> • Critical Inquiry: <em style="color:#0d9488;">Proficient (Level 3)</em> • Campus Respect: <em style="color:#10b981;">Role Model</em>`;
    }

    if (prCert) prCert.textContent = `FOLIO: OES-PR-2025-${(student.rollNo || '').replace(/[^0-9]/g, '')}`;
    if (prDateIssued) prDateIssued.textContent = 'Nov 14, 2025';
    if (prClass) prClass.textContent = student.class;
    if (prRank) prRank.textContent = `Rank ${rank} of ${classStudents.length} (Top ${rankTopPct}%)`;
    if (prAttRate) prAttRate.textContent = `${attendanceRate} (${presentDays}/90 Days)`;
    if (prHonorRank) {
      if (primaryCalc.pct >= 95) prHonorRank.textContent = '★ Summa Cum Laude';
      else if (primaryCalc.pct >= 90) prHonorRank.textContent = '★ High Honors';
      else if (primaryCalc.pct >= 85) prHonorRank.textContent = '★ Dean’s Honor List';
      else prHonorRank.textContent = 'Satisfactory Standing';
    }
    if (prKpiGpa) prKpiGpa.textContent = gpaInfo.gpa.toFixed(2);
    if (prKpiPct) prKpiPct.textContent = `${primaryCalc.pct}%`;
    if (prKpiCredits) prKpiCredits.textContent = `${totalCredits.toFixed(1)} / ${totalCredits.toFixed(1)}`;
    if (prKpiStanding) {
      if (primaryCalc.pct >= 95) prKpiStanding.innerHTML = '★ Summa Cum Laude';
      else if (primaryCalc.pct >= 90) prKpiStanding.innerHTML = '★ High Honors';
      else if (primaryCalc.pct >= 85) prKpiStanding.innerHTML = '★ Dean’s Honor List';
      else prKpiStanding.innerHTML = 'Satisfactory Standing';
    }
    if (prSealSchoolName) {
      const sealBrand = currentSchoolName.toUpperCase().replace('SCHOOL', '').replace('ELEMENTARY', '').trim() || 'OAKRIDGE';
      prSealSchoolName.textContent = sealBrand.substring(0, 14);
    }
    if (prTeacherRole) prTeacherRole.textContent = effectiveTeacherRole;
    if (prPrincipalSignName) prPrincipalSignName.textContent = effectivePrincipal;
    if (prPrincipalRoleDisplay) prPrincipalRoleDisplay.textContent = effectivePrincipalRole;
    if (prTeacherRemarksText) {
      if (primaryCalc.pct >= 90) {
        prTeacherRemarksText.textContent = `${student.name} consistently demonstrates exemplary academic rigor and intellectual curiosity across all subjects. Excellent problem-solving skills and active peer collaboration distinguish daily work. Highly commended for academic distinction.`;
      } else if (primaryCalc.pct >= 80) {
        prTeacherRemarksText.textContent = `${student.name} shows commendable diligence and consistent progress in coursework. Active participation in collaborative projects and steady improvement in core subjects demonstrate strong academic potential.`;
      } else {
        prTeacherRemarksText.textContent = `${student.name} demonstrates genuine effort and positive classroom engagement. Additional structured review and targeted practice are recommended to consolidate key concepts during the upcoming term.`;
      }
    }

    const prTbody = document.getElementById('prSubjectTableBody');
    if (prTbody) {
      prTbody.innerHTML = courses.map((c, idx) => `
        <tr style="border-bottom:1px solid #cbd5e1; background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'};">
          <td style="padding:6px 9px; border:1px solid #cbd5e1;"><strong>${c.title}</strong></td>
          <td style="padding:6px 9px; border:1px solid #cbd5e1; color:#475569;">${c.teacher}</td>
          <td style="padding:6px 9px; border:1px solid #cbd5e1; text-align:center;"><strong>${c.finalPct}%</strong></td>
          <td style="padding:6px 9px; border:1px solid #cbd5e1; text-align:center;"><span class="badge-pill ${c.grade.startsWith('A') ? 'badge-teal' : (c.grade.startsWith('B') ? 'badge-purple' : 'badge-golden')}">${c.grade}</span></td>
          <td style="padding:6px 9px; border:1px solid #cbd5e1; color:#334155; font-size:0.75rem;">${c.remark}</td>
        </tr>
      `).join('');
    }

    // 2. UPDATE OFFICIAL TRANSCRIPT SHEET
    const tsSchoolEl = document.getElementById('tsSchoolNameDisplay');
    if (tsSchoolEl) tsSchoolEl.textContent = currentSchoolName.toUpperCase();
    const tsSealEl = document.getElementById('tsSealSchoolName');
    if (tsSealEl) {
      const sealBrand = currentSchoolName.toUpperCase().replace('SCHOOL', '').replace('ELEMENTARY', '').trim() || 'OAKRIDGE';
      tsSealEl.textContent = sealBrand.substring(0, 14);
    }

    const tsTeacherDisp = document.getElementById('tsTeacherNameDisplay');
    const tsRoleDisp = document.getElementById('tsTeacherRoleDisplay');
    const tsPrincipalDisp = document.getElementById('tsPrincipalNameDisplay');
    const tsPRoleDisp = document.getElementById('tsPrincipalRoleDisplay');

    if (tsTeacherDisp && document.activeElement !== tsTeacherDisp) tsTeacherDisp.textContent = effectiveTeacher;
    if (tsRoleDisp && document.activeElement !== tsRoleDisp) tsRoleDisp.textContent = effectiveTeacherRole;
    if (tsPrincipalDisp && document.activeElement !== tsPrincipalDisp) tsPrincipalDisp.textContent = effectivePrincipal;
    if (tsPRoleDisp && document.activeElement !== tsPRoleDisp) tsPRoleDisp.textContent = effectivePrincipalRole;

    const tsSubline = document.getElementById('tsSessionSubline');
    const tsCert = document.getElementById('tsCertificateNo');
    const tsName = document.getElementById('tsStudentName');
    const tsId = document.getElementById('tsStudentId');
    const tsClass = document.getElementById('tsStudentClass');
    const tsAdvisor = document.getElementById('tsStudentAdvisor');
    const tsTermBadge = document.getElementById('tsStudentTermBadge');
    const tsGpa = document.getElementById('tsStudentGpa');
    const tsRank = document.getElementById('tsStudentRank');
    const tsKpiGpa = document.getElementById('tsKpiGpa');
    const tsKpiPct = document.getElementById('tsKpiPct');
    const tsKpiCredits = document.getElementById('tsKpiCredits');
    const tsKpiStanding = document.getElementById('tsKpiStanding');
    const tsAttendance = document.getElementById('tsAttendanceRate');

    if (tsSubline) tsSubline.textContent = tsSessionSub;
    if (tsCert) tsCert.textContent = `FOLIO: OES-TR-2025-${(student.rollNo || '').replace(/[^0-9]/g, '')}`;
    if (tsName) tsName.textContent = student.name;
    if (tsId) tsId.textContent = student.rollNo;
    if (tsClass) tsClass.textContent = student.class;
    if (tsAdvisor) tsAdvisor.textContent = advisorName;
    if (tsTermBadge) tsTermBadge.textContent = activeReportTermScope === 'Full Year' ? 'Full Year Cumulative' : (activeReportTermScope === 'Term 1' ? 'Term 1 (Mid-Year)' : 'Term 2 (Spring Term)');
    if (tsGpa) tsGpa.textContent = `${gpaInfo.gpa.toFixed(2)} / 4.00`;
    if (tsRank) tsRank.textContent = `Rank ${rank} of ${classStudents.length} (Top ${rankTopPct}%)`;

    if (tsKpiGpa) tsKpiGpa.textContent = gpaInfo.gpa.toFixed(2);
    if (tsKpiPct) tsKpiPct.textContent = `${primaryCalc.pct}%`;
    if (tsKpiCredits) tsKpiCredits.textContent = `${totalCredits.toFixed(1)} / ${totalCredits.toFixed(1)}`;
    if (tsKpiStanding) {
      if (primaryCalc.pct >= 95) tsKpiStanding.innerHTML = '★ Summa Cum Laude';
      else if (primaryCalc.pct >= 90) tsKpiStanding.innerHTML = '★ Magna Cum Laude';
      else if (primaryCalc.pct >= 85) tsKpiStanding.innerHTML = '★ Dean’s Honor List';
      else if (primaryCalc.pct >= 75) tsKpiStanding.innerHTML = 'Satisfactory Standing';
      else tsKpiStanding.innerHTML = 'Academic Guidance';
    }
    if (tsAttendance) tsAttendance.textContent = `${attendanceRate} (${presentDays}/90 Days Present • Zero Unexcused)`;

    // Transcript Courses Table
    const tsHead = document.getElementById('tsCoursesHead');
    const tsBody = document.getElementById('tsCoursesBody');

    if (tsHead && tsBody) {
      if (activeReportTermScope === 'Full Year') {
        tsHead.innerHTML = `
          <tr style="background:#081d39; color:white; text-align:left;">
            <th style="padding:7px 10px;">Course Code & Title</th>
            <th style="padding:7px 10px; text-align:center;">Credit Hrs</th>
            <th style="padding:7px 10px; text-align:center;">Term 1</th>
            <th style="padding:7px 10px; text-align:center;">Term 2</th>
            <th style="padding:7px 10px; text-align:center;">Annual %</th>
            <th style="padding:7px 10px; text-align:center;">Grade</th>
            <th style="padding:7px 10px; text-align:center;">GPA Pts</th>
            <th style="padding:7px 10px;">Faculty Remarks</th>
          </tr>
        `;

        tsBody.innerHTML = courses.map((c, i) => `
          <tr style="border-bottom:1px solid #e2e8f0; background:${i % 2 === 0 ? '#ffffff' : '#f8fafc'};">
            <td style="padding:7px 10px;">
              <strong>${c.title}</strong>
              <small style="display:block; color:#64748b; font-size:0.7rem;">Code: ${c.code} • Instr: ${c.teacher}</small>
            </td>
            <td style="padding:7px 10px; text-align:center;">${c.credits.toFixed(1)}</td>
            <td style="padding:7px 10px; text-align:center; color:#475569;">${c.t1Pct}%</td>
            <td style="padding:7px 10px; text-align:center; color:#475569;">${c.t2Pct}%</td>
            <td style="padding:7px 10px; text-align:center;"><strong style="color:#081d39; font-size:0.86rem;">${c.finalPct}%</strong></td>
            <td style="padding:7px 10px; text-align:center;"><strong style="color:${c.grade.startsWith('A') ? '#0d9488' : (c.grade.startsWith('B') ? '#3b82f6' : '#d97706')};">${c.grade}</strong></td>
            <td style="padding:7px 10px; text-align:center; font-weight:700; color:#475569;">${c.gpa}</td>
            <td style="padding:7px 10px; font-size:0.75rem; color:#475569;">${c.remark}</td>
          </tr>
        `).join('');
      } else {
        // Single Term (Term 1 or Term 2)
        const termName = activeReportTermScope === 'Term 1' ? 'Term 1' : 'Term 2';
        tsHead.innerHTML = `
          <tr style="background:#081d39; color:white; text-align:left;">
            <th style="padding:7px 10px;">Course Code & Title</th>
            <th style="padding:7px 10px; text-align:center;">Credit Hrs</th>
            <th style="padding:7px 10px; text-align:center;">Coursework (30%)</th>
            <th style="padding:7px 10px; text-align:center;">Exam (70%)</th>
            <th style="padding:7px 10px; text-align:center;">${termName} Score %</th>
            <th style="padding:7px 10px; text-align:center;">Grade</th>
            <th style="padding:7px 10px; text-align:center;">GPA Pts</th>
            <th style="padding:7px 10px;">Faculty Remarks</th>
          </tr>
        `;

        tsBody.innerHTML = courses.map((c, i) => `
          <tr style="border-bottom:1px solid #e2e8f0; background:${i % 2 === 0 ? '#ffffff' : '#f8fafc'};">
            <td style="padding:7px 10px;">
              <strong>${c.title}</strong>
              <small style="display:block; color:#64748b; font-size:0.7rem;">Code: ${c.code} • Instr: ${c.teacher}</small>
            </td>
            <td style="padding:7px 10px; text-align:center;">${c.credits.toFixed(1)}</td>
            <td style="padding:7px 10px; text-align:center; color:#475569;">${c.cwPct}%</td>
            <td style="padding:7px 10px; text-align:center; color:#475569;">${c.examPct}%</td>
            <td style="padding:7px 10px; text-align:center;"><strong style="color:#081d39; font-size:0.86rem;">${c.finalPct}%</strong></td>
            <td style="padding:7px 10px; text-align:center;"><strong style="color:${c.grade.startsWith('A') ? '#0d9488' : (c.grade.startsWith('B') ? '#3b82f6' : '#d97706')};">${c.grade}</strong></td>
            <td style="padding:7px 10px; text-align:center; font-weight:700; color:#475569;">${c.gpa}</td>
            <td style="padding:7px 10px; font-size:0.75rem; color:#475569;">${c.remark}</td>
          </tr>
        `).join('');
      }
    }
  }

  function handleReportFilterChange() {
    const classSelect = document.getElementById('reportClassFilter');
    if (classSelect) activeReportClass = classSelect.value;
    activeReportStudentId = null;
    renderReportsAndTranscripts();
  }

  function handleReportStudentChange() {
    const studentSelect = document.getElementById('reportStudentSelect');
    if (studentSelect) activeReportStudentId = studentSelect.value;
    renderReportsAndTranscripts();
  }

  function handleReportTermScopeChange() {
    const termSelect = document.getElementById('reportTermScopeSelect');
    if (termSelect) activeReportTermScope = termSelect.value;
    renderReportsAndTranscripts();
  }

  function printSingleCard(elementId, docTitle) {
    const elem = document.getElementById(elementId);
    if (!elem) return;

    let iframe = document.getElementById('cardPrintIframe');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'cardPrintIframe';
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      iframe.style.opacity = '0';
      iframe.style.pointerEvents = 'none';
      document.body.appendChild(iframe);
    }

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title></title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
        <style>
          @page {
            size: A4 portrait;
            margin: 0 !important;
          }
          *, *::before, *::after {
            box-sizing: border-box !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
            min-height: 297mm !important;
            height: 297mm !important;
            max-height: 297mm !important;
            background: #ffffff !important;
            color: #0f172a !important;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
            font-size: 11px;
            line-height: 1.25;
            overflow: hidden !important;
          }
          .report-card-sheet {
            box-sizing: border-box !important;
            width: 210mm !important;
            max-width: 210mm !important;
            min-height: 297mm !important;
            height: 297mm !important;
            max-height: 297mm !important;
            margin: 0 auto !important;
            padding: 6mm 10mm 4mm 10mm !important;
            background: #ffffff !important;
            box-shadow: none !important;
            border-radius: 8px !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: space-between !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            page-break-after: avoid !important;
            break-after: avoid !important;
            overflow: hidden !important;
          }
          #officialTranscriptSheet {
            border: 3px double #0d9488 !important;
          }
          #progressReportSheet {
            border: 2px solid #0f766e !important;
          }
          table {
            width: 100% !important;
            border-collapse: collapse !important;
          }
          #officialTranscriptSheet th {
            padding: 4.5px 7px !important;
            font-size: 9px !important;
          }
          #officialTranscriptSheet td {
            padding: 4px 7px !important;
            font-size: 8.5px !important;
            line-height: 1.15 !important;
          }
          #progressReportSheet th {
            padding: 4.5px 7px !important;
            font-size: 9px !important;
          }
          #progressReportSheet td {
            padding: 4px 7px !important;
            font-size: 8.5px !important;
            line-height: 1.15 !important;
          }
          .badge-pill {
            display: inline-block !important;
            padding: 2px 7px !important;
            border-radius: 9999px !important;
            font-size: 9px !important;
            font-weight: 700 !important;
          }
          .badge-teal { background: #ccfbf1 !important; color: #0f766e !important; }
          .badge-success { background: #dcfce7 !important; color: #15803d !important; }
          .badge-golden { background: #fef3c7 !important; color: #b45309 !important; }
          .badge-danger { background: #fee2e2 !important; color: #b91c1c !important; }
          .badge-purple { background: #f3e8ff !important; color: #7e22ce !important; }
        </style>
      </head>
      <body>
        ${elem.outerHTML}
      </body>
      </html>
    `);
    doc.close();

    showToast(`Opening high-resolution A4 print for ${docTitle}...`, 'info');
    setTimeout(() => {
      try {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } catch (err) {
        window.print();
      }
    }, 350);
  }

  function printProgressReport() {
    document.body.classList.remove('print-only-transcript');
    document.body.classList.add('print-only-progress');
    printSingleCard('progressReportSheet', 'Student Academic Progress Report');
    setTimeout(() => {
      document.body.classList.remove('print-only-progress');
    }, 2500);
  }

  function printSingleTranscript() {
    document.body.classList.remove('print-only-progress');
    document.body.classList.add('print-only-transcript');
    printSingleCard('officialTranscriptSheet', 'Official Academic Transcript');
    setTimeout(() => {
      document.body.classList.remove('print-only-transcript');
    }, 2500);
  }

  function batchPrintClassTranscripts() {
    const allStudents = getGradebookData();
    const cleanClassFilter = activeReportClass.split('(')[0].replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    const classStudents = allStudents.filter(s => {
      const sc = (s.class || '').replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      return sc.includes(cleanClassFilter) || cleanClassFilter.includes(sc);
    });

    showToast(`Batch Print Queue Ready: ${classStudents.length} official student transcripts formatted for continuous class printing!`, 'success');
    setTimeout(() => window.print(), 400);
  }

  function emailGuardianReport() {
    const studentSelect = document.getElementById('reportStudentSelect');
    const studentName = studentSelect ? studentSelect.options[studentSelect.selectedIndex]?.text.split('(')[0].trim() : 'Student';
    showToast(`Official Transcript & Progress Report dispatched to ${studentName}'s registered guardian email!`, 'success');
  }

  function renderProgressReport() {
    renderReportsAndTranscripts();
  }

  function renderReportCards() {
    renderReportsAndTranscripts();
  }

  // SPA Route Switcher
  function handleRoute() {
    const rawHash = window.location.hash || '#dashboard';
    const cleanHash = rawHash.replace('#', '').split('/')[0];

    const assessView = document.getElementById('assessmentGradingView');
    const attView = document.getElementById('attendanceBehaviorView');
    const commView = document.getElementById('communicationView');
    const toolsView = document.getElementById('classroomToolsView');
    const resView = document.getElementById('resourcesAdminView');
    const proView = document.getElementById('professionalWellbeingView');
    const setView = document.getElementById('settingsView');
    const bkView = document.getElementById('backupRestoreView');
    const hlpView = document.getElementById('helpSupportView');
    const planView = document.getElementById('planningView');
    const classesView = document.getElementById('classesStudentsView');
    const schoolView = document.getElementById('schoolSetupView');
    const dashboardView = document.getElementById('dashboardView');
    const placeholderPage = document.getElementById('placeholderPage');

    if (!assessView) return;

    if (cleanHash === 'assessment-grading') {
      assessView.style.display = 'block';
      if (attView) attView.style.display = 'none';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (proView) proView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (bkView) bkView.style.display = 'none';
      if (hlpView) hlpView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (classesView) classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');

      // Expand Assessment accordion in sidebar
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'assessment-grading') g.classList.add('open');
        else g.classList.remove('open');
      });

      // Find active tab or default to tabAssessAssignments
      const activeBtn = document.querySelector('#assessmentSubTabsBar .ws-tab.active');
      const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabAssessAssignments';
      switchAssessTab(activeTabId);
    } else {
      assessView.style.display = 'none';
    }
  }

  // ==========================================
  // STUDENT RESULT & TRANSCRIPT GATEWAY ENGINE
  // ==========================================
  let activeGatewayStudentId = null;

  function openStudentResultGatewayModal(studentId) {
    const modal = document.getElementById('studentResultGatewayModal');
    if (!modal) return;

    const allStudents = getGradebookData();
    let targetStudent = null;

    if (studentId) {
      targetStudent = allStudents.find(s => s.id === studentId);
    }
    if (!targetStudent) {
      targetStudent = allStudents.find(s => s.id === activeReportStudentId) || allStudents[0];
    }
    if (!targetStudent) return;

    activeGatewayStudentId = targetStudent.id;

    // Set class dropdown to match student's class
    const classSelect = document.getElementById('gwClassSelect');
    if (classSelect) {
      const matchOpt = Array.from(classSelect.options).find(opt => {
        const c1 = opt.value.toLowerCase().replace(/[–—\-]/g, ' ');
        const c2 = (targetStudent.class || '').toLowerCase().replace(/[–—\-]/g, ' ');
        return c1.includes(c2) || c2.includes(c1);
      });
      if (matchOpt) classSelect.value = matchOpt.value;
    }

    populateGatewayStudentDropdown();
    populateGatewayForm();

    modal.classList.add('active');
  }

  function populateGatewayStudentDropdown() {
    const classSelect = document.getElementById('gwClassSelect');
    const studentSelect = document.getElementById('gwStudentSelect');
    if (!classSelect || !studentSelect) return;

    const allStudents = getGradebookData();
    const cleanCls = classSelect.value.split('(')[0].replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    const classStudents = allStudents.filter(s => {
      const sc = (s.class || '').replace(/[–—\-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      return sc.includes(cleanCls) || cleanCls.includes(sc);
    });

    studentSelect.innerHTML = classStudents.map(s => `
      <option value="${s.id}" ${s.id === activeGatewayStudentId ? 'selected' : ''}>${s.name} (${s.rollNo})</option>
    `).join('');

    if (!classStudents.some(s => s.id === activeGatewayStudentId) && classStudents[0]) {
      activeGatewayStudentId = classStudents[0].id;
      studentSelect.value = activeGatewayStudentId;
    }
  }

  function handleGatewayClassChange() {
    populateGatewayStudentDropdown();
    populateGatewayForm();
  }

  function handleGatewayStudentChange() {
    const studentSelect = document.getElementById('gwStudentSelect');
    if (studentSelect) activeGatewayStudentId = studentSelect.value;
    populateGatewayForm();
  }

  function handleGatewayTermChange() {
    populateGatewayForm();
  }

  function populateGatewayForm() {
    const allStudents = getGradebookData();
    const student = allStudents.find(s => s.id === activeGatewayStudentId);
    if (!student) return;

    const termSelect = document.getElementById('gwTermSelect');
    const term = termSelect ? termSelect.value : 'Term 2';

    // Component scores
    const calc = calculateScore(student, term);
    const sc = calc.scoreObj;

    const hwInp = document.getElementById('gwHwScore');
    const quizInp = document.getElementById('gwQuizScore');
    const labInp = document.getElementById('gwLabScore');
    const testInp = document.getElementById('gwTestScore');
    const midInp = document.getElementById('gwMidtermScore');

    if (hwInp) hwInp.value = sc.hw1 ?? 18;
    if (quizInp) quizInp.value = sc.quiz1 ?? 45;
    if (labInp) labInp.value = sc.lab1 ?? 90;
    if (testInp) testInp.value = sc.test1 ?? 92;
    if (midInp) midInp.value = sc.midterm ?? 89;

    calcGatewayPreview();

    // Subject Breakdown for Transcripts
    const container = document.getElementById('gwSubjectsContainer');
    if (container) {
      const courses = getCoursesForStudent(student, term);
      container.innerHTML = courses.map((c) => `
        <div style="background:var(--bg-card); padding:10px 14px; border-radius:8px; border:1px solid var(--border-light); display:grid; grid-template-columns: 2fr 1fr 3fr; gap:10px; align-items:center;">
          <div>
            <strong style="font-size:0.8rem; color:var(--text-main); display:block;">${c.title}</strong>
            <small style="color:var(--text-muted); font-size:0.7rem;">Code: ${c.code} • Teacher: ${c.teacher}</small>
          </div>
          <div>
            <label style="font-size:0.68rem; color:var(--text-muted); display:block; margin-bottom:2px;">Marks / %</label>
            <input type="number" class="form-input gw-subject-score" data-code="${c.code}" min="0" max="100" value="${c.finalPct}" style="padding:4px 8px; font-size:0.82rem; font-weight:700;">
          </div>
          <div>
            <label style="font-size:0.68rem; color:var(--text-muted); display:block; margin-bottom:2px;">Teacher Observation / Remarks</label>
            <input type="text" class="form-input gw-subject-remark" data-code="${c.code}" value="${c.remark || ''}" placeholder="Teacher remark for official transcript..." style="padding:4px 8px; font-size:0.78rem;">
          </div>
        </div>
      `).join('');
    }

    // Conduct & Attendance
    const conductSelect = document.getElementById('gwConductSelect');
    const attInp = document.getElementById('gwAttendanceDays');
    if (conductSelect) {
      if (calc.pct >= 90) conductSelect.value = 'Exemplary (Level 4)';
      else if (calc.pct >= 80) conductSelect.value = 'Proficient (Level 3)';
      else conductSelect.value = 'Developing (Level 2)';
    }
    if (attInp) {
      attInp.value = calc.pct >= 90 ? 89 : (calc.pct >= 80 ? 87 : 83);
    }
  }

  function calcGatewayPreview() {
    const hw = Number(document.getElementById('gwHwScore')?.value) || 0;
    const quiz = Number(document.getElementById('gwQuizScore')?.value) || 0;
    const lab = Number(document.getElementById('gwLabScore')?.value) || 0;
    const test = Number(document.getElementById('gwTestScore')?.value) || 0;
    const midterm = Number(document.getElementById('gwMidtermScore')?.value) || 0;

    const earned = hw + quiz + lab + test + midterm;
    const maxTotal = 20 + 50 + 100 + 100 + 100;
    const pct = Math.round((earned / maxTotal) * 100);
    const gInfo = getGpaForPct(pct);
    const letter = gInfo.grade || 'A';
    const gpaVal = (gInfo.gpa || 4.0).toFixed(2);

    const badge = document.getElementById('gwCalculatedBadge');
    if (badge) {
      badge.textContent = `Term Average: ${pct}% (${letter}) • ${gpaVal} GPA`;
      badge.className = `badge-pill ${letter.startsWith('A') ? 'badge-teal' : (letter.startsWith('B') ? 'badge-success' : 'badge-golden')}`;
    }
  }

  function saveStudentResultGateway(e) {
    if (e) e.preventDefault();

    const allStudents = getGradebookData();
    const student = allStudents.find(s => s.id === activeGatewayStudentId);
    if (!student) return;

    const term = document.getElementById('gwTermSelect')?.value || 'Term 2';
    const hw = Number(document.getElementById('gwHwScore')?.value) || 0;
    const quiz = Number(document.getElementById('gwQuizScore')?.value) || 0;
    const lab = Number(document.getElementById('gwLabScore')?.value) || 0;
    const test = Number(document.getElementById('gwTestScore')?.value) || 0;
    const midterm = Number(document.getElementById('gwMidtermScore')?.value) || 0;

    if (!student.terms) {
      student.terms = {
        "Term 2": { hw1: student.hw1 || 0, quiz1: student.quiz1 || 0, lab1: student.lab1 || 0, test1: student.test1 || 0, midterm: student.midterm || 0 },
        "Term 1": { hw1: student.hw1 || 0, quiz1: student.quiz1 || 0, lab1: student.lab1 || 0, test1: student.test1 || 0, midterm: student.midterm || 0 },
        "Full Year": { hw1: student.hw1 || 0, quiz1: student.quiz1 || 0, lab1: student.lab1 || 0, test1: student.test1 || 0, midterm: student.midterm || 0 }
      };
    }
    if (!student.terms[term]) student.terms[term] = {};
    student.terms[term].hw1 = hw;
    student.terms[term].quiz1 = quiz;
    student.terms[term].lab1 = lab;
    student.terms[term].test1 = test;
    student.terms[term].midterm = midterm;

    if (term === 'Term 2') {
      student.hw1 = hw;
      student.quiz1 = quiz;
      student.lab1 = lab;
      student.test1 = test;
      student.midterm = midterm;
    }

    // Save custom subject marks & remarks for transcripts
    const currentCourses = getCoursesForStudent(student, term);
    const updatedCourses = currentCourses.map(c => {
      const scoreInp = document.querySelector(`.gw-subject-score[data-code="${c.code}"]`);
      const remarkInp = document.querySelector(`.gw-subject-remark[data-code="${c.code}"]`);
      const newPct = scoreInp ? Math.min(100, Math.max(0, Number(scoreInp.value) || 0)) : c.finalPct;
      const newRemark = remarkInp ? remarkInp.value.trim() : c.remark;
      const gInfo = getGpaForPct(newPct);
      return {
        ...c,
        finalPct: newPct,
        grade: gInfo.letter,
        gpaPts: gInfo.gpa,
        remark: newRemark || c.remark
      };
    });

    student.customCourses = student.customCourses || {};
    student.customCourses[term] = updatedCourses;

    // Save
    saveData(GRADEBOOK_KEY, allStudents);

    // Refresh all active tabs
    renderGradebook();
    renderTermGrades();
    renderReportsAndTranscripts();

    // Close modal
    document.getElementById('studentResultGatewayModal')?.classList.remove('active');

    showToast(`Gateway Synchronized: ${student.name}'s ${term} results and official transcript updated!`, 'success');
  }

  // Initialize
  function init() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Top Sub-Tabs Bar clicks
    document.querySelectorAll('#assessmentSubTabsBar .ws-tab').forEach(btn => {
      btn.addEventListener('click', function () {
        const tabId = this.getAttribute('data-tab');
        switchAssessTab(tabId);
      });
    });

    // Sidebar linking to specific assessment tabs
    document.querySelectorAll('.nav-sub-item[data-target-assess-tab]').forEach(item => {
      item.addEventListener('click', function (e) {
        window.location.hash = '#assessment-grading';
        const targetTab = this.getAttribute('data-target-assess-tab');
        if (targetTab) {
          switchAssessTab(targetTab);
        }
      });
    });

    // Add Assignment Form
    const form = document.getElementById('addAssignmentForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const title = document.getElementById('newAsgTitle').value.trim();
        const cls = document.getElementById('newAsgClass').value;
        const category = document.getElementById('newAsgCategory').value;
        const pts = parseInt(document.getElementById('newAsgPoints').value, 10) || 50;
        const weight = document.getElementById('newAsgWeight').value.trim() || '15%';
        const due = document.getElementById('newAsgDue').value || 'Nov 25, 2025';

        const newAsg = {
          id: "asg-" + Date.now(),
          title,
          class: cls,
          category,
          badgeClass: category === 'Quiz' ? 'badge-purple' : (category === 'Lab Practical' ? 'badge-golden' : 'badge-teal'),
          dueDate: due,
          points: pts,
          weight,
          submitted: 0,
          total: 28,
          status: "Needs Grading",
          statusClass: "badge-warning"
        };

        const list = getData(ASSIGNMENTS_KEY, DEFAULT_ASSIGNMENTS);
        list.unshift(newAsg);
        saveData(ASSIGNMENTS_KEY, list);

        form.reset();
        document.getElementById('addAssignmentModal')?.classList.remove('active');
        renderAssignments();
        showToast(`Assignment "${newAsg.title}" added to Gradebook!`, 'success');
      });
    }

    initWhatIfCalculator();
    renderScheduledTests();
    renderRubric();
    renderSbgHeatmap();
    renderReportsAndTranscripts();
  }

  // Global methods
  window.switchAssessTab = switchAssessTab;
  window.renderAssignments = renderAssignments;
  window.renderGradebook = renderGradebook;
  window.renderTermGrades = renderTermGrades;
  window.renderMissingWork = renderMissingWork;
  window.handleAssignmentFilterChange = handleAssignmentFilterChange;
  window.resetAssignmentFilters = resetAssignmentFilters;
  window.openQuickGradingModal = openQuickGradingModal;
  window.goToGradebookForAssignment = goToGradebookForAssignment;
  window.markAssignmentAllGraded = markAssignmentAllGraded;
  window.deleteAssignment = deleteAssignment;
  window.openNotifyGuardianModal = openNotifyGuardianModal;
  window.copyNotifyMessage = copyNotifyMessage;
  window.sendDirectWhatsApp = sendDirectWhatsApp;
  window.confirmNotifySent = confirmNotifySent;
  window.turnInMissingWork = turnInMissingWork;
  window.deleteMissingWork = deleteMissingWork;
  window.openBatchRemindersModal = openBatchRemindersModal;
  window.confirmSendBatchReminders = confirmSendBatchReminders;
  window.exportLateWorkList = exportLateWorkList;
  window.handleGradebookFilterChange = handleGradebookFilterChange;
  window.curveGradebookScores = curveGradebookScores;
  window.exportGradebookExcel = exportGradebookExcel;
  window.renderScheduledTests = renderScheduledTests;
  window.openScheduleTestModal = openScheduleTestModal;
  window.saveScheduledTest = saveScheduledTest;
  window.deleteScheduledTest = deleteScheduledTest;
  window.renderRubric = renderRubric;
  window.selectRubricCriterionLevel = selectRubricCriterionLevel;
  window.openAddRubricCriterionModal = openAddRubricCriterionModal;
  window.saveRubricCriterion = saveRubricCriterion;
  window.deleteRubricCriterion = deleteRubricCriterion;
  window.saveRubricScore = saveRubricScore;
  window.renderSbgHeatmap = renderSbgHeatmap;
  window.handleSbgFilterChange = handleSbgFilterChange;
  window.cycleSbgLevel = cycleSbgLevel;
  window.openAddSbgStandardModal = openAddSbgStandardModal;
  window.saveSbgStandard = saveSbgStandard;
  window.deleteSbgStandard = deleteSbgStandard;
  window.openAssessStudentModal = openAssessStudentModal;
  window.saveStudentAssessment = saveStudentAssessment;
  window.exportSbgCsv = exportSbgCsv;
  window.renderReportsAndTranscripts = renderReportsAndTranscripts;
  window.handleReportFilterChange = handleReportFilterChange;
  window.handleReportStudentChange = handleReportStudentChange;
  window.handleReportTermScopeChange = handleReportTermScopeChange;
  window.switchAssessTab = switchAssessTab;
  window.printSingleTranscript = printSingleTranscript;
  window.printProgressReport = printProgressReport;
  window.batchPrintClassTranscripts = batchPrintClassTranscripts;
  window.emailGuardianReport = emailGuardianReport;
  window.openStudentResultGatewayModal = openStudentResultGatewayModal;
  window.handleGatewayClassChange = handleGatewayClassChange;
  window.handleGatewayStudentChange = handleGatewayStudentChange;
  window.handleGatewayTermChange = handleGatewayTermChange;
  window.calcGatewayPreview = calcGatewayPreview;
  window.saveStudentResultGateway = saveStudentResultGateway;
  window.updateTranscriptSignatures = updateTranscriptSignatures;
  window.syncTranscriptDirectEdit = syncTranscriptDirectEdit;
  window.syncPrTeacherSignDirectEdit = syncPrTeacherSignDirectEdit;
  window.resetTranscriptSignaturesToDefault = resetTranscriptSignaturesToDefault;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* === FILE: attendance-behavior.js === */
/**
 * EditNook Teacher OS - Attendance & Behavior Module
 * Handles Daily Attendance Roster, Trends & Analytics, Tardy Records,
 * Gamified Behavior & Rewards Points, and MTSS Intervention Plans
 */

(function () {
  const ATT_HISTORY_KEY = 'editnook_teacher_os_attendance_history';
  const STUDENTS_KEY = 'editnook_teacher_os_students';
  const CLASSES_KEY = 'editnook_teacher_os_classes';
  const BEHAVIOR_KEY = 'editnook_teacher_os_behavior_points';
  const TARDY_KEY = 'editnook_teacher_os_tardy_log';
  const INTERVENTION_KEY = 'editnook_teacher_os_interventions';
  const BEHAVIOR_HISTORY_KEY = 'editnook_teacher_os_behavior_history';
  const LOGO_KEY = 'editnook_teacher_os_school_logo';

  let currentAttDate = new Date();
  let currentAttClass = 'Grade 5 – Maple';
  let currentTardyClass = 'all';
  let currentBehaviorClass = 'Grade 5 – Maple';
  let currentAnalyticsClass = 'Grade 5 – Maple';
  let currentAnalyticsScope = 'month';

  function formatDateKey(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function formatDateDisplay(d) {
    const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
    return d.toLocaleDateString('en-US', options);
  }

  const DEFAULT_STUDENTS_ROSTER = [
    // Grade 5 – Maple (10 students)
    { id: "stu-1", rollNo: "STU-2025-001", name: "Emma Johnson", class: "Grade 5 – Maple", attendance: 98, parent: "Jennifer Johnson", phone: "(312) 555-0142" },
    { id: "stu-2", rollNo: "STU-2025-002", name: "Liam Smith", class: "Grade 5 – Maple", attendance: 94, parent: "Robert Smith", phone: "(312) 555-0143" },
    { id: "stu-3", rollNo: "STU-2025-003", name: "Olivia Davis", class: "Grade 5 – Maple", attendance: 96, parent: "Michael Davis", phone: "(312) 555-0144" },
    { id: "stu-4", rollNo: "STU-2025-004", name: "Noah Williams", class: "Grade 5 – Maple", attendance: 88, parent: "Sarah Williams", phone: "(312) 555-0145" },
    { id: "stu-5", rollNo: "STU-2025-005", name: "Sophia Martinez", class: "Grade 5 – Maple", attendance: 82, parent: "Carlos Martinez", phone: "(312) 555-0146" },
    { id: "stu-6", rollNo: "STU-2025-006", name: "Lucas Brown", class: "Grade 5 – Maple", attendance: 95, parent: "David Brown", phone: "(312) 555-0147" },
    { id: "stu-7", rollNo: "STU-2025-007", name: "Ava Wilson", class: "Grade 5 – Maple", attendance: 99, parent: "Amanda Wilson", phone: "(312) 555-0148" },
    { id: "stu-8", rollNo: "STU-2025-008", name: "Mason Taylor", class: "Grade 5 – Maple", attendance: 89, parent: "Christopher Taylor", phone: "(312) 555-0149" },
    { id: "stu-9", rollNo: "STU-2025-009", name: "Isabella Anderson", class: "Grade 5 – Maple", attendance: 92, parent: "Jessica Anderson", phone: "(312) 555-0150" },
    { id: "stu-10", rollNo: "STU-2025-010", name: "Ethan Thomas", class: "Grade 5 – Maple", attendance: 78, parent: "Brian Thomas", phone: "(312) 555-0151" },

    // Grade 5 – Cedar (10 students)
    { id: "stu-11", rollNo: "STU-2025-011", name: "Harper Jackson", class: "Grade 5 – Cedar", attendance: 95, parent: "Daniel Jackson", phone: "(415) 555-0171" },
    { id: "stu-12", rollNo: "STU-2025-012", name: "Alexander White", class: "Grade 5 – Cedar", attendance: 91, parent: "Rachel White", phone: "(415) 555-0172" },
    { id: "stu-13", rollNo: "STU-2025-013", name: "Charlotte Harris", class: "Grade 5 – Cedar", attendance: 97, parent: "Matthew Harris", phone: "(415) 555-0173" },
    { id: "stu-14", rollNo: "STU-2025-014", name: "James Martin", class: "Grade 5 – Cedar", attendance: 85, parent: "Laura Martin", phone: "(415) 555-0174" },
    { id: "stu-15", rollNo: "STU-2025-015", name: "Mia Thompson", class: "Grade 5 – Cedar", attendance: 93, parent: "Kevin Thompson", phone: "(415) 555-0175" },
    { id: "stu-16", rollNo: "STU-2025-016", name: "Benjamin Clark", class: "Grade 5 – Cedar", attendance: 76, parent: "Stephanie Clark", phone: "(415) 555-0176" },
    { id: "stu-17", rollNo: "STU-2025-017", name: "Amelia Lewis", class: "Grade 5 – Cedar", attendance: 96, parent: "Jeffrey Lewis", phone: "(415) 555-0177" },
    { id: "stu-18", rollNo: "STU-2025-018", name: "Lucas Walker", class: "Grade 5 – Cedar", attendance: 90, parent: "Nicole Walker", phone: "(415) 555-0178" },
    { id: "stu-19", rollNo: "STU-2025-019", name: "Evelyn Robinson", class: "Grade 5 – Cedar", attendance: 88, parent: "Patrick Robinson", phone: "(415) 555-0179" },
    { id: "stu-20", rollNo: "STU-2025-020", name: "Henry Young", class: "Grade 5 – Cedar", attendance: 94, parent: "Megan Young", phone: "(415) 555-0180" },

    // Grade 6 – Orion (10 students)
    { id: "stu-21", rollNo: "STU-2025-021", name: "Oliver Hall", class: "Grade 6 – Orion", attendance: 98, parent: "Kimberly Hall", phone: "(512) 555-0201" },
    { id: "stu-22", rollNo: "STU-2025-022", name: "Abigail Allen", class: "Grade 6 – Orion", attendance: 92, parent: "Gregory Allen", phone: "(512) 555-0202" },
    { id: "stu-23", rollNo: "STU-2025-023", name: "Elijah King", class: "Grade 6 – Orion", attendance: 90, parent: "Melissa King", phone: "(512) 555-0203" },
    { id: "stu-24", rollNo: "STU-2025-024", name: "Emily Wright", class: "Grade 6 – Orion", attendance: 96, parent: "Steven Wright", phone: "(512) 555-0204" },
    { id: "stu-25", rollNo: "STU-2025-025", name: "William Scott", class: "Grade 6 – Orion", attendance: 84, parent: "Rebecca Scott", phone: "(512) 555-0205" },
    { id: "stu-26", rollNo: "STU-2025-026", name: "Elizabeth Green", class: "Grade 6 – Orion", attendance: 94, parent: "Jason Green", phone: "(512) 555-0206" },
    { id: "stu-27", rollNo: "STU-2025-027", name: "Jackson Adams", class: "Grade 6 – Orion", attendance: 81, parent: "Angela Adams", phone: "(512) 555-0207" },
    { id: "stu-28", rollNo: "STU-2025-028", name: "Avery Baker", class: "Grade 6 – Orion", attendance: 95, parent: "Timothy Baker", phone: "(512) 555-0208" },
    { id: "stu-29", rollNo: "STU-2025-029", name: "Samuel Nelson", class: "Grade 6 – Orion", attendance: 91, parent: "Heather Nelson", phone: "(512) 555-0209" },
    { id: "stu-30", rollNo: "STU-2025-030", name: "Ella Carter", class: "Grade 6 – Orion", attendance: 97, parent: "Brandon Carter", phone: "(512) 555-0210" },

    // Grade 6 – Atlas (10 students)
    { id: "stu-31", rollNo: "STU-2025-031", name: "Scarlett Mitchell", class: "Grade 6 – Atlas", attendance: 95, parent: "Eric Mitchell", phone: "(206) 555-0231" },
    { id: "stu-32", rollNo: "STU-2025-032", name: "Jack Perez", class: "Grade 6 – Atlas", attendance: 88, parent: "Maria Perez", phone: "(206) 555-0232" },
    { id: "stu-33", rollNo: "STU-2025-033", name: "Grace Roberts", class: "Grade 6 – Atlas", attendance: 98, parent: "Wayne Roberts", phone: "(206) 555-0233" },
    { id: "stu-34", rollNo: "STU-2025-034", name: "Aiden Turner", class: "Grade 6 – Atlas", attendance: 86, parent: "Kelly Turner", phone: "(206) 555-0234" },
    { id: "stu-35", rollNo: "STU-2025-035", name: "Chloe Phillips", class: "Grade 6 – Atlas", attendance: 92, parent: "Scott Phillips", phone: "(206) 555-0235" },
    { id: "stu-36", rollNo: "STU-2025-036", name: "Caleb Campbell", class: "Grade 6 – Atlas", attendance: 75, parent: "Lisa Campbell", phone: "(206) 555-0236" },
    { id: "stu-37", rollNo: "STU-2025-037", name: "Victoria Parker", class: "Grade 6 – Atlas", attendance: 96, parent: "Ryan Parker", phone: "(206) 555-0237" },
    { id: "stu-38", rollNo: "STU-2025-038", name: "Owen Evans", class: "Grade 6 – Atlas", attendance: 93, parent: "Christina Evans", phone: "(206) 555-0238" },
    { id: "stu-39", rollNo: "STU-2025-039", name: "Penelope Edwards", class: "Grade 6 – Atlas", attendance: 90, parent: "Marcus Edwards", phone: "(206) 555-0239" },
    { id: "stu-40", rollNo: "STU-2025-040", name: "Wyatt Collins", class: "Grade 6 – Atlas", attendance: 94, parent: "Danielle Collins", phone: "(206) 555-0240" },

    // Grade 7 – Aurora (10 students)
    { id: "stu-41", rollNo: "STU-2025-041", name: "Riley Stewart", class: "Grade 7 – Aurora", attendance: 99, parent: "Sean Stewart", phone: "(617) 555-0261" },
    { id: "stu-42", rollNo: "STU-2025-042", name: "Gabriel Sanchez", class: "Grade 7 – Aurora", attendance: 94, parent: "Elena Sanchez", phone: "(617) 555-0262" },
    { id: "stu-43", rollNo: "STU-2025-043", name: "Zoey Morris", class: "Grade 7 – Aurora", attendance: 97, parent: "Craig Morris", phone: "(617) 555-0263" },
    { id: "stu-44", rollNo: "STU-2025-044", name: "Julian Rogers", class: "Grade 7 – Aurora", attendance: 91, parent: "Allison Rogers", phone: "(617) 555-0264" },
    { id: "stu-45", rollNo: "STU-2025-045", name: "Hannah Reed", class: "Grade 7 – Aurora", attendance: 89, parent: "Bradley Reed", phone: "(617) 555-0265" },
    { id: "stu-46", rollNo: "STU-2025-046", name: "Levi Cook", class: "Grade 7 – Aurora", attendance: 83, parent: "Cynthia Cook", phone: "(617) 555-0266" },
    { id: "stu-47", rollNo: "STU-2025-047", name: "Lillian Morgan", class: "Grade 7 – Aurora", attendance: 96, parent: "Keith Morgan", phone: "(617) 555-0267" },
    { id: "stu-48", rollNo: "STU-2025-048", name: "Luke Bell", class: "Grade 7 – Aurora", attendance: 92, parent: "Teresa Bell", phone: "(617) 555-0268" },
    { id: "stu-49", rollNo: "STU-2025-049", name: "Addison Murphy", class: "Grade 7 – Aurora", attendance: 98, parent: "Douglas Murphy", phone: "(617) 555-0269" },
    { id: "stu-50", rollNo: "STU-2025-050", name: "Isaac Bailey", class: "Grade 7 – Aurora", attendance: 90, parent: "Shannon Bailey", phone: "(617) 555-0270" },

    // Grade 7 – Summit (10 students)
    { id: "stu-51", rollNo: "STU-2025-051", name: "Nora Rivera", class: "Grade 7 – Summit", attendance: 97, parent: "Carlos Rivera", phone: "(720) 555-0291" },
    { id: "stu-52", rollNo: "STU-2025-052", name: "Jayden Cooper", class: "Grade 7 – Summit", attendance: 91, parent: "Andrea Cooper", phone: "(720) 555-0292" },
    { id: "stu-53", rollNo: "STU-2025-053", name: "Hazel Richardson", class: "Grade 7 – Summit", attendance: 93, parent: "Todd Richardson", phone: "(720) 555-0293" },
    { id: "stu-54", rollNo: "STU-2025-054", name: "Isaiah Cox", class: "Grade 7 – Summit", attendance: 88, parent: "Brenda Cox", phone: "(720) 555-0294" },
    { id: "stu-55", rollNo: "STU-2025-055", name: "Audrey Howard", class: "Grade 7 – Summit", attendance: 80, parent: "Gregory Howard", phone: "(720) 555-0295" },
    { id: "stu-56", rollNo: "STU-2025-056", name: "Christian Ward", class: "Grade 7 – Summit", attendance: 95, parent: "Pamela Ward", phone: "(720) 555-0296" },
    { id: "stu-57", rollNo: "STU-2025-057", name: "Stella Torres", class: "Grade 7 – Summit", attendance: 96, parent: "Hector Torres", phone: "(720) 555-0297" },
    { id: "stu-58", rollNo: "STU-2025-058", name: "Nathan Peterson", class: "Grade 7 – Summit", attendance: 92, parent: "Valerie Peterson", phone: "(720) 555-0298" },
    { id: "stu-59", rollNo: "STU-2025-059", name: "Leah Gray", class: "Grade 7 – Summit", attendance: 94, parent: "Russell Gray", phone: "(720) 555-0299" },
    { id: "stu-60", rollNo: "STU-2025-060", name: "Hunter Ramirez", class: "Grade 7 – Summit", attendance: 98, parent: "Rosa Ramirez", phone: "(720) 555-0300" }
  ];

  function getAllStudents() {
    try {
      const raw = localStorage.getItem(STUDENTS_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length >= 30) return arr;
      }
    } catch (e) {}
    try {
      localStorage.setItem(STUDENTS_KEY, JSON.stringify(DEFAULT_STUDENTS_ROSTER));
    } catch (e) {}
    return DEFAULT_STUDENTS_ROSTER;
  }

  function getAttendanceHistory() {
    const raw = localStorage.getItem(ATT_HISTORY_KEY);
    if (raw) {
      try { return JSON.parse(raw); } catch (e) {}
    }

    const students = getAllStudents();
    const history = {};
    const today = new Date();

    for (let i = 4; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const k = formatDateKey(d);

      history[k] = students.map((s, idx) => {
        let status = 'P';
        let note = '';
        if (i > 0) {
          if (idx === 4) { status = 'A'; note = 'Fever / Sick note'; }
          else if (idx === 1 && i === 2) { status = 'T'; note = 'Arrived 08:15 AM (Traffic)'; }
          else if (idx === 9 && i === 3) { status = 'E'; note = 'Dentist appointment'; }
        }
        return {
          id: s.id,
          name: s.name,
          rollNo: s.rollNo,
          class: s.class,
          status: status,
          note: note
        };
      });
    }

    localStorage.setItem(ATT_HISTORY_KEY, JSON.stringify(history));
    return history;
  }

  function saveAttendanceHistory(history) {
    localStorage.setItem(ATT_HISTORY_KEY, JSON.stringify(history));
  }

  function getRosterForDate(dateKey) {
    const history = getAttendanceHistory();
    const students = getAllStudents();

    if (!history[dateKey]) {
      history[dateKey] = students.map(s => ({
        id: s.id,
        name: s.name,
        rollNo: s.rollNo,
        class: s.class,
        status: 'P',
        note: ''
      }));
      saveAttendanceHistory(history);
    } else {
      let changed = false;
      students.forEach(stu => {
        if (!history[dateKey].some(r => r.id === stu.id || r.name === stu.name)) {
          history[dateKey].push({
            id: stu.id,
            name: stu.name,
            rollNo: stu.rollNo,
            class: stu.class,
            status: 'P',
            note: ''
          });
          changed = true;
        }
      });
      if (changed) saveAttendanceHistory(history);
    }

    return history[dateKey];
  }

  // Default Behavior Points
  const DEFAULT_BEHAVIOR = [
    { id: "stu-1", name: "Emma Johnson", rollNo: "STU-2025-001", class: "Grade 5 – Maple", points: 28, recentBadge: "Peer Tutor Star" },
    { id: "stu-2", name: "Liam Smith", rollNo: "STU-2025-002", class: "Grade 5 – Maple", points: 19, recentBadge: "Lab Safety Champ" },
    { id: "stu-3", name: "Olivia Davis", rollNo: "STU-2025-003", class: "Grade 5 – Maple", points: 24, recentBadge: "Math Whiz" },
    { id: "stu-4", name: "Noah Williams", rollNo: "STU-2025-004", class: "Grade 5 – Maple", points: 22, recentBadge: "Active Participant" },
    { id: "stu-5", name: "Sophia Martinez", rollNo: "STU-2025-005", class: "Grade 5 – Maple", points: 12, recentBadge: "Focus Improver" },
    { id: "stu-6", name: "Lucas Brown", rollNo: "STU-2025-006", class: "Grade 5 – Maple", points: 26, recentBadge: "Team Leader" },
    { id: "stu-7", name: "Ava Wilson", rollNo: "STU-2025-007", class: "Grade 5 – Maple", points: 25, recentBadge: "Clean Desk Hero" },
    { id: "stu-8", name: "Mason Taylor", rollNo: "STU-2025-008", class: "Grade 5 – Maple", points: 18, recentBadge: "Consistent Effort" },
    { id: "stu-9", name: "Isabella Anderson", rollNo: "STU-2025-009", class: "Grade 5 – Maple", points: 30, recentBadge: "Class Valedictorian" },
    { id: "stu-10", name: "Ethan Thomas", rollNo: "STU-2025-010", class: "Grade 5 – Maple", points: 15, recentBadge: "Creative Thinker" }
  ];

  function getBehaviorData() {
    let behaviorList = getData(BEHAVIOR_KEY, []);
    const allStu = getAllStudents();
    let updated = false;

    const sampleBadges = [
      "Peer Tutor Star", "Lab Safety Champ", "Math Whiz", "Active Participant",
      "Focus Improver", "Team Leader", "Clean Desk Hero", "Consistent Effort",
      "Class Valedictorian", "Creative Thinker", "Punctuality Star", "STEM Explorer"
    ];

    allStu.forEach((stu, idx) => {
      let existing = behaviorList.find(b => b.id === stu.id || b.name === stu.name);
      if (!existing) {
        const pts = 15 + ((idx * 7) % 25);
        const b = sampleBadges[idx % sampleBadges.length];
        behaviorList.push({
          id: stu.id,
          name: stu.name,
          rollNo: stu.rollNo,
          class: stu.class,
          points: pts,
          recentBadge: b
        });
        updated = true;
      }
    });

    if (updated || behaviorList.length === 0) {
      saveData(BEHAVIOR_KEY, behaviorList);
    }
    return behaviorList;
  }

  // Default Tardy Log
  const DEFAULT_TARDY = [
    { id: "t-1", student: "Audrey Howard", rollNo: "STU-2025-055", class: "Grade 7 – Summit", date: "Nov 11, 2025", time: "08:15 AM", minsLate: 15, reason: "School Bus Traffic Delay", slip: "Office Pass Signed (Excused)" },
    { id: "t-2", student: "Liam Smith", rollNo: "STU-2025-002", class: "Grade 5 – Maple", date: "Nov 10, 2025", time: "08:25 AM", minsLate: 25, reason: "Family Car Issue", slip: "Unexcused" },
    { id: "t-3", student: "Lucas Walker", rollNo: "STU-2025-018", class: "Grade 5 – Cedar", date: "Nov 06, 2025", time: "08:10 AM", minsLate: 10, reason: "Locker Lock Jammed", slip: "Hall Pass Signed (Excused)" }
  ];

  const DEFAULT_INTERVENTIONS = [
    {
      id: "inter-1",
      student: "Liam Smith",
      rollNo: "STU-2025-002",
      class: "Grade 5 – Maple",
      tier: "Tier 2 CICO Plan",
      badgeClass: "badge-teal",
      borderColor: "var(--color-teal)",
      focus: "Morning attendance consistency & on-task seatwork completion.",
      morningMentor: "Mrs. Sarah Jenkins (07:55 AM Daily Check-in)",
      afternoonMentor: "Mr. Miller (02:45 PM Daily Check-out)",
      goal: "Achieve 80% daily points on behavioral self-reflection sheet.",
      progress: 75,
      duration: "4 Weeks"
    },
    {
      id: "inter-2",
      student: "Audrey Howard",
      rollNo: "STU-2025-055",
      class: "Grade 7 – Summit",
      tier: "Tier 2 Sensory Plan",
      badgeClass: "badge-purple",
      borderColor: "var(--color-purple)",
      focus: "Fidget tools, physical kinesthetic breaks, and lab partner support.",
      morningMentor: "Mrs. Sarah Jenkins (08:00 AM Check-in)",
      afternoonMentor: "Mr. Miller (02:40 PM Check-out)",
      goal: "Complete all science lab observations without leaving lab bench.",
      progress: 85,
      duration: "6 Weeks"
    }
  ];

  // Default Behavior Activity History
  const DEFAULT_BEHAVIOR_HISTORY = [
    { id: "bh-1", student: "Emma Johnson", rollNo: "STU-2025-001", points: 5, category: "🌟 100% Weekly Attendance", note: "Zero absences or tardies across the entire week", time: "Today, 10:15 AM" },
    { id: "bh-2", student: "Oliver Hall", rollNo: "STU-2025-021", points: 4, category: "📚 Academic Excellence", note: "Exceptional algebraic proof presentation", time: "Yesterday, 01:30 PM" },
    { id: "bh-3", student: "Audrey Howard", rollNo: "STU-2025-055", points: 3, category: "🤝 Peer Mentoring & Kindness", note: "Assisted lab partner with microscope calibration", time: "Nov 12, 11:20 AM" },
    { id: "bh-4", student: "Liam Smith", rollNo: "STU-2025-002", points: 2, category: "🧹 Clean Desk & Lab Safety", note: "Properly stored Arduino components after STEM workshop", time: "Nov 11, 02:40 PM" }
  ];

  function getData(key, def) {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(def));
      return def;
    }
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 0 && Array.isArray(def) && def.length > 0) {
        localStorage.setItem(key, JSON.stringify(def));
        return def;
      }
      return parsed;
    } catch (e) { return def; }
  }

  function saveData(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-circle-info'}"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Master Tab Switcher
  function switchAttTab(tabId) {
    if (!tabId) return;

    // 1. Update Sub-Tabs Bar buttons
    document.querySelectorAll('#attSubTabsBar .ws-tab').forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Update Sidebar sub-items (Strict match only)
    document.querySelectorAll('.nav-group[data-group="attendance-behavior"] .nav-sub-item').forEach(item => {
      if (item.getAttribute('data-target-att-tab') === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Update Panels visibility
    document.querySelectorAll('.att-tab-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    const panelMap = {
      'tabAttDaily': 'panelAttDaily',
      'tabAttAnalytics': 'panelAttAnalytics',
      'tabAttTardy': 'panelAttTardy',
      'tabAttBehavior': 'panelAttBehavior',
      'tabAttIntervention': 'panelAttIntervention'
    };

    const targetPanelId = panelMap[tabId] || tabId;
    const target = document.getElementById(targetPanelId);
    if (target) {
      target.classList.add('active');
    }

    // 4. Panel specific renders
    if (tabId === 'tabAttDaily') renderDailyAttendance();
    else if (tabId === 'tabAttAnalytics') renderAttendanceAnalytics();
    else if (tabId === 'tabAttTardy') renderTardyLog();
    else if (tabId === 'tabAttBehavior') renderBehaviorTracker();
    else if (tabId === 'tabAttIntervention') renderInterventionPlans();
  }

  // 1. Render Daily Attendance Roster
  function renderDailyAttendance() {
    const tbody = document.getElementById('attDailyRosterBody');
    if (!tbody) return;

    const dateKey = formatDateKey(currentAttDate);
    const dateDisplayEl = document.getElementById('attCurrentDateDisplay');
    const datePickerInput = document.getElementById('attDatePickerInput');
    const classSelect = document.getElementById('attClassFilterSelect');

    if (dateDisplayEl) dateDisplayEl.textContent = formatDateDisplay(currentAttDate);
    if (datePickerInput) datePickerInput.value = dateKey;

    // Sync class dropdown with central classes
    if (classSelect) {
      try {
        const classes = JSON.parse(localStorage.getItem(CLASSES_KEY) || '[]');
        if (classes.length > 0) {
          const currentVal = classSelect.value || currentAttClass;
          let opts = '<option value="all">All Classes</option>';
          classes.forEach(c => {
            opts += `<option value="${c.name}" ${c.name === currentVal ? 'selected' : ''}>${c.name}</option>`;
          });
          classSelect.innerHTML = opts;
          currentAttClass = classSelect.value;
        }
      } catch (e) {}
    }

    const fullRoster = getRosterForDate(dateKey);
    const roster = (currentAttClass === 'all')
      ? fullRoster
      : fullRoster.filter(s => s.class === currentAttClass);

    let countP = 0, countA = 0, countT = 0, countE = 0;

    if (roster.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding:32px; color:var(--text-muted);">
            <i class="fa-solid fa-users-slash" style="font-size:1.8rem; margin-bottom:8px; display:block; opacity:0.5;"></i>
            No students enrolled in ${currentAttClass} for this date.
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = roster.map((s, idx) => {
        if (s.status === 'P') countP++;
        else if (s.status === 'A') countA++;
        else if (s.status === 'T') countT++;
        else if (s.status === 'E') countE++;

        const initials = s.name.split(' ').map(n=>n[0]).join('').substring(0, 2).toUpperCase();

        return `
          <tr data-student-id="${s.id}">
            <td>
              <div style="display:flex; align-items:center; gap:8px;">
                <div class="student-avatar" style="width:28px; height:28px; border-radius:50%; background:linear-gradient(135deg, var(--color-teal), var(--color-navy)); color:white; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.72rem; cursor:pointer;" title="Click to view 360° Profile">
                  ${initials}
                </div>
                <div>
                  <div class="student-meta-name" style="font-weight:700; color:var(--text-main); font-size:0.84rem; cursor:pointer;" title="Click to view 360° Profile">${s.name}</div>
                  <small style="color:var(--text-muted); font-size:0.72rem;">${s.rollNo}</small>
                </div>
              </div>
            </td>
            <td><span class="badge-pill" style="background:var(--bg-card-subtle); border:1px solid var(--border-subtle);">${s.class}</span></td>
            <td style="text-align:center;">
              <div class="att-status-group">
                <button type="button" class="btn-att-status p ${s.status === 'P' ? 'active' : ''}" data-student-id="${s.id}" data-val="P" title="Present">P</button>
                <button type="button" class="btn-att-status a ${s.status === 'A' ? 'active' : ''}" data-student-id="${s.id}" data-val="A" title="Absent">A</button>
                <button type="button" class="btn-att-status t ${s.status === 'T' ? 'active' : ''}" data-student-id="${s.id}" data-val="T" title="Tardy">T</button>
                <button type="button" class="btn-att-status e ${s.status === 'E' ? 'active' : ''}" data-student-id="${s.id}" data-val="E" title="Excused">E</button>
              </div>
            </td>
            <td style="text-align:center;">
              ${s.status === 'P'
                ? `<span class="badge-pill att-punct-pill att-punct-p"><i class="fa-solid fa-circle-check"></i> In Time</span>`
                : (s.status === 'T'
                    ? `<button type="button" class="badge-pill att-punct-pill att-punct-t" onclick="window.editTardyMinutes('${s.id}')" title="Click to adjust minutes late"><i class="fa-solid fa-clock"></i> ${s.minsLate || 15}m Late <i class="fa-solid fa-pen" style="font-size:0.6rem; margin-left:3px;"></i></button>`
                    : (s.status === 'A'
                        ? `<span class="badge-pill att-punct-pill att-punct-a"><i class="fa-solid fa-circle-xmark"></i> Absent</span>`
                        : `<span class="badge-pill att-punct-pill att-punct-e"><i class="fa-solid fa-file-medical"></i> Excused</span>`
                      )
                  )
              }
            </td>
            <td>
              <input type="text" class="form-input att-note-input" data-student-id="${s.id}" value="${s.note || ''}" placeholder="Add note or reason..." style="font-size:0.78rem; padding:4px 8px;">
            </td>
            <td style="text-align:right;">
              ${s.status === 'A' ? `<button class="btn-secondary" style="padding:4px 8px; font-size:0.75rem; color:#ef4444;" onclick="alert('Calling guardian for ${s.name}...')"><i class="fa-solid fa-phone"></i> Call Home</button>` : `<span style="font-size:0.75rem; color:var(--text-muted);"><i class="fa-solid fa-check"></i> Recorded</span>`}
            </td>
          </tr>
        `;
      }).join('');
    }

    // Update Counter Badges
    const total = roster.length;
    const rate = total > 0 ? Math.round(((countP + countT) / total) * 100) : 100;

    const elP = document.getElementById('attCountP');
    const elA = document.getElementById('attCountA');
    const elT = document.getElementById('attCountT');
    const elE = document.getElementById('attCountE');
    const elRate = document.getElementById('attRateDisplay');

    if (elP) elP.textContent = countP;
    if (elA) elA.textContent = countA;
    if (elT) elT.textContent = countT;
    if (elE) elE.textContent = countE;
    if (elRate) elRate.textContent = rate + '%';

    // Status Button Click Handlers
    tbody.querySelectorAll('.btn-att-status').forEach(btn => {
      btn.addEventListener('click', function () {
        const studentId = this.getAttribute('data-student-id');
        const val = this.getAttribute('data-val');
        const history = getAttendanceHistory();
        const curDateRoster = history[dateKey];

        if (curDateRoster) {
          const target = curDateRoster.find(item => item.id === studentId);
          if (target) {
            target.status = val;
            saveAttendanceHistory(history);
            if (val === 'T') {
              syncTardyRecordFromDaily(target);
            }
            renderDailyAttendance();
          }
        }
      });
    });

    // Note Input Handlers
    tbody.querySelectorAll('.att-note-input').forEach(input => {
      input.addEventListener('change', function () {
        const studentId = this.getAttribute('data-student-id');
        const history = getAttendanceHistory();
        const curDateRoster = history[dateKey];
        if (curDateRoster) {
          const target = curDateRoster.find(item => item.id === studentId);
          if (target) {
            target.note = this.value.trim();
            saveAttendanceHistory(history);
          }
        }
      });
    });

    // Wire up clicking student name / avatar to open 360° Profile Dossier!
    tbody.querySelectorAll('.student-meta-name, .student-avatar').forEach(el => {
      el.addEventListener('click', function () {
        const tr = this.closest('tr');
        const id = tr ? tr.getAttribute('data-student-id') : null;
        if (id && typeof window.viewStudentModal === 'function') {
          window.viewStudentModal(id);
        }
      });
    });
  }

  // Adjust minutes late for student
  function editTardyMinutes(studentId) {
    const history = getAttendanceHistory();
    const dateKey = formatDateKey(currentAttDate);
    const curDateRoster = history[dateKey];
    if (!curDateRoster) return;
    const target = curDateRoster.find(item => item.id === studentId);
    if (!target) return;

    const currentMins = target.minsLate || 15;
    const input = prompt(`Enter minutes late for ${target.name} (e.g. 5, 10, 15, 20, 30, 45):`, currentMins);
    if (input !== null) {
      const parsed = parseInt(input, 10);
      target.minsLate = !isNaN(parsed) && parsed > 0 ? parsed : 15;
      target.status = 'T';
      saveAttendanceHistory(history);
      syncTardyRecordFromDaily(target);
      renderDailyAttendance();
      showToast(`${target.name} marked ${target.minsLate}m late! ⏰`, 'info');
    }
  }

  // Sync Daily Attendance 'T' (Tardy) into Tardy Log Automatically
  function syncTardyRecordFromDaily(student) {
    const list = getData(TARDY_KEY, DEFAULT_TARDY);
    const dateStr = formatDateDisplay(currentAttDate);
    const mins = student.minsLate || 15;
    const timeStr = `08:${String(mins).padStart(2, '0')} AM`;
    const existingIndex = list.findIndex(t => (t.student === student.name || t.rollNo === student.rollNo) && t.date === dateStr);

    if (existingIndex >= 0) {
      list[existingIndex].minsLate = mins;
      list[existingIndex].time = timeStr;
      if (student.note) list[existingIndex].reason = student.note;
    } else {
      const newEntry = {
        id: "t-" + Date.now(),
        student: student.name,
        rollNo: student.rollNo,
        class: student.class,
        date: dateStr,
        time: timeStr,
        minsLate: mins,
        reason: student.note || `Reported ${mins}m late in daily attendance`,
        slip: "Office Pass Signed (Excused)"
      };
      list.unshift(newEntry);
    }
    saveData(TARDY_KEY, list);
    showToast(`Late arrival (${mins}m late) for ${student.name} synchronized in Tardy Records! ⏰`, 'info');
  }

  // 2. Render Attendance Analytics (100% Dynamic from History)
  function renderAttendanceAnalytics() {
    const elRate = document.getElementById('anMetricRate');
    const elUnexcused = document.getElementById('anMetricUnexcused');
    const elChronic = document.getElementById('anMetricChronic');
    const elAvg = document.getElementById('anMetricAvg');

    const history = getAttendanceHistory();
    const dates = Object.keys(history);
    const allStudents = getAllStudents();
    const classStudents = (currentAnalyticsClass === 'all')
      ? allStudents
      : allStudents.filter(s => s.class === currentAnalyticsClass);

    let totalEntries = 0, totalP = 0, totalT = 0, totalA = 0, totalE = 0;

    dates.forEach(dk => {
      const dayList = history[dk] || [];
      dayList.forEach(item => {
        if (currentAnalyticsClass === 'all' || item.class === currentAnalyticsClass) {
          totalEntries++;
          if (item.status === 'P') totalP++;
          else if (item.status === 'T') totalT++;
          else if (item.status === 'A') totalA++;
          else if (item.status === 'E') totalE++;
        }
      });
    });

    const rate = totalEntries > 0 ? Math.round(((totalP + (totalT * 0.8)) / totalEntries) * 100) : 100;
    const avgPresentPerDay = dates.length > 0 ? (totalP / dates.length).toFixed(1) : classStudents.length;

    if (elRate) elRate.textContent = rate + '%';
    if (elUnexcused) elUnexcused.textContent = totalA;
    if (elAvg) elAvg.textContent = `${avgPresentPerDay} / ${classStudents.length}`;

    // Dynamic Chronic Absence Risk Calculation (<85% individual attendance)
    const chronicList = [];
    classStudents.forEach(stu => {
      const stats = window.getStudentAttendanceStats(stu.id);
      if (stats.rate < 85) {
        chronicList.push({
          student: stu,
          stats: stats
        });
      }
    });

    if (elChronic) elChronic.textContent = chronicList.length;

    // Render Dynamic Chronic Watchlist Container
    const watchlistCont = document.getElementById('chronicWatchlistContainer');
    if (watchlistCont) {
      if (chronicList.length === 0) {
        watchlistCont.innerHTML = `
          <div class="chronic-absence-ok" style="border-radius:10px; padding:16px; text-align:center;">
            <i class="fa-solid fa-circle-check" style="font-size:1.4rem; color:#10b981; margin-bottom:6px; display:block;"></i>
            <strong>All Students Above 85% Attendance Compliance</strong>
            <div style="font-size:0.78rem; margin-top:2px;">No chronic absenteeism risk detected for ${currentAnalyticsClass === 'all' ? 'any class' : currentAnalyticsClass}.</div>
          </div>
        `;
      } else {
        watchlistCont.innerHTML = chronicList.map(item => {
          const s = item.student;
          const st = item.stats;
          const parentName = s.parent || 'Parent / Guardian';
          const parentPhone = s.phone || '(555) 000-0000';
          return `
            <div style="background:var(--bg-card-subtle); padding:12px 14px; border-radius:10px; border:1px solid var(--border-light);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <div>
                  <strong style="font-size:0.88rem; color:var(--text-main);">${s.name}</strong>
                  <small style="color:var(--text-muted); display:block; font-size:0.72rem;">${s.rollNo} • ${s.class}</small>
                </div>
                <span class="badge-pill badge-danger" style="font-size:0.76rem; font-weight:800;">${st.rate}% Rate</span>
              </div>
              <div style="font-size:0.76rem; color:var(--text-muted); margin-bottom:10px;">
                ${st.absent} Total Absences (${st.absent} Unexcused) • Guardian: ${parentName} (${parentPhone})
              </div>
              <div style="display:flex; gap:8px;">
                <button type="button" class="btn-secondary" style="flex:1; justify-content:center; font-size:0.75rem; padding:5px 8px;" onclick="window.sendAttendanceWarningNotice('${s.name}', '${parentName}', '${parentPhone}')">
                  <i class="fa-solid fa-envelope" style="color:var(--color-teal); margin-right:4px;"></i> Send Notice
                </button>
                <button type="button" class="btn-primary" style="flex:1; justify-content:center; font-size:0.75rem; padding:5px 8px;" onclick="window.openCicoModalForStudent('${s.id}')">
                  <i class="fa-solid fa-clipboard-user" style="margin-right:4px;"></i> View CICO Plan
                </button>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // Dynamic Weekly Consistency Rate (Mon - Fri) based on selected class roster & attendance history
    const consistencyCont = document.getElementById('weeklyConsistencyList');
    const yieldBadge = document.getElementById('weeklyYieldBadge');
    if (consistencyCont) {
      const weekdaysMeta = [
        { dayIndex: 1, shortName: 'Mon', fullName: 'Monday', tag: 'Post-Weekend Transition' },
        { dayIndex: 2, shortName: 'Tue', fullName: 'Tuesday', tag: 'Midweek Consistency' },
        { dayIndex: 3, shortName: 'Wed', fullName: 'Wednesday', tag: 'Midweek Peak' },
        { dayIndex: 4, shortName: 'Thu', fullName: 'Thursday', tag: 'Academic Momentum' },
        { dayIndex: 5, shortName: 'Fri', fullName: 'Friday', tag: 'Weekend Proximity' }
      ];

      let weekSumRate = 0;
      let countWeekdays = 0;

      const itemsHtml = weekdaysMeta.map(w => {
        let dayTotal = 0;
        let dayPresent = 0;
        let datesCount = 0;

        dates.forEach(dk => {
          const dt = new Date(dk + 'T00:00:00');
          if (dt.getDay() === w.dayIndex) {
            datesCount++;
            const list = history[dk] || [];
            list.forEach(item => {
              if (currentAnalyticsClass === 'all' || item.class === currentAnalyticsClass) {
                dayTotal++;
                if (item.status === 'P' || item.status === 'T') dayPresent++;
              }
            });
          }
        });

        const classTotal = classStudents.length;
        let dayPct = 95;
        let presentRatio = `${classTotal}/${classTotal}`;

        if (datesCount > 0 && dayTotal > 0) {
          dayPct = Math.round((dayPresent / dayTotal) * 100);
          const avgP = Math.round(dayPresent / datesCount);
          presentRatio = `${avgP}/${classTotal}`;
        } else {
          // If weekday has no direct historical entry yet, project realistically from overall class rate
          const offset = (w.dayIndex === 5) ? -4 : (w.dayIndex === 3 ? +2 : (w.dayIndex === 1 ? -2 : 0));
          dayPct = Math.min(100, Math.max(65, Math.round(rate + offset)));
          const estP = Math.min(classTotal, Math.max(1, Math.round((dayPct / 100) * classTotal)));
          presentRatio = `${estP}/${classTotal}`;
        }

        weekSumRate += dayPct;
        countWeekdays++;

        const fillClass = dayPct >= 90 ? 'progress-fill-teal' : (dayPct >= 80 ? 'progress-fill-amber' : 'progress-fill-danger');
        const barStyle = dayPct < 80 ? 'background:#ef4444;' : (dayPct < 90 ? 'background:var(--color-golden);' : '');

        return `
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:4px;">
              <span><strong style="color:var(--color-teal); margin-right:4px;">${w.shortName}</strong> ${w.fullName} <small style="color:var(--text-muted);">(${w.tag})</small></span>
              <strong>${dayPct}% <small style="color:var(--text-muted);">(${presentRatio} Present)</small></strong>
            </div>
            <div class="progress-track"><div class="${fillClass}" style="width:${dayPct}%; ${barStyle}"></div></div>
          </div>
        `;
      }).join('');

      consistencyCont.innerHTML = itemsHtml;

      const avgYield = countWeekdays > 0 ? Math.round(weekSumRate / countWeekdays) : rate;
      if (yieldBadge) {
        yieldBadge.textContent = `Current Week Yield: ${avgYield}%`;
      }
    }
  }

  function handleAnalyticsFilterChange(cls) {
    currentAnalyticsClass = cls;
    renderAttendanceAnalytics();
    showToast(`Attendance Analytics filtered for ${cls === 'all' ? 'All Classes' : cls}`, 'info');
  }

  function handleAnalyticsScopeChange(scope) {
    currentAnalyticsScope = scope;
    renderAttendanceAnalytics();
    showToast(`Attendance Scope updated to ${scope}`, 'info');
  }

  function exportAttendanceCsv() {
    const students = getAllStudents();
    const rows = [["Student Name", "Roll No", "Class", "Attendance Rate", "Total Days", "Present", "Absent", "Tardy", "Excused"]];
    students.forEach(s => {
      const stats = window.getStudentAttendanceStats(s.id);
      rows.push([s.name, s.rollNo, s.class, stats.rate + '%', stats.totalDays, stats.present, stats.absent, stats.tardy, stats.excused]);
    });
    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `attendance_analytics_${currentAnalyticsClass.replace(/[^a-z0-9]/gi, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast('Attendance Analytics CSV exported successfully! 📊', 'success');
  }

  function sendAttendanceWarningNotice(studentName, guardianName, phone) {
    showToast(`Official Attendance Alert SMS dispatched to ${guardianName} (${phone}) for ${studentName}! 📩`, 'success');
  }

  // 3. Render Tardy Log
  function renderTardyLog() {
    const tbody = document.getElementById('tardyLogTableBody');
    if (!tbody) return;

    const list = getData(TARDY_KEY, DEFAULT_TARDY);
    const filtered = (currentTardyClass === 'all')
      ? list
      : list.filter(t => t.class === currentTardyClass);

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding:32px; color:var(--text-muted);">
            <i class="fa-solid fa-clock" style="font-size:1.8rem; margin-bottom:8px; display:block; opacity:0.4;"></i>
            No tardy records found for ${currentTardyClass === 'all' ? 'any class' : currentTardyClass}. All students on time!
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map(t => `
      <tr data-tardy-id="${t.id}">
        <td>
          <div style="font-weight:700; color:var(--text-main); font-size:0.86rem;">${t.student}</div>
          <small style="color:var(--text-muted); font-size:0.72rem;">${t.rollNo} • ${t.class}</small>
        </td>
        <td><strong>${t.date}</strong></td>
        <td><strong style="color:#b45309;">${t.time}</strong> <small style="color:var(--text-muted);">(${t.minsLate}m late)</small></td>
        <td style="font-size:0.82rem; color:#334155;">${t.reason}</td>
        <td><span class="badge-pill ${t.slip.includes('Excused') || t.slip.includes('Pass') ? 'badge-teal' : 'badge-danger'}" style="font-size:0.72rem;">${t.slip}</span></td>
        <td style="text-align:right;">
          <button type="button" class="btn-primary" style="padding:4px 9px; font-size:0.75rem; margin-right:4px;" onclick="window.openTardySlipModal('${t.id}')">
            <i class="fa-solid fa-receipt"></i> Print Slip
          </button>
          <button type="button" class="btn-secondary" style="padding:4px 8px; font-size:0.75rem; margin-right:4px;" onclick="window.openEditTardyModal('${t.id}')" title="Edit tardy record">
            <i class="fa-solid fa-pen-to-square"></i> Edit
          </button>
          <button type="button" class="btn-secondary" style="padding:4px 8px; font-size:0.75rem; color:var(--color-danger);" onclick="window.deleteTardyRecord('${t.id}')" title="Delete record">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  }

  function openEditTardyModal(id) {
    const list = getData(TARDY_KEY, DEFAULT_TARDY);
    const item = list.find(t => t.id === id);
    if (!item) return;

    const modal = document.getElementById('editTardyModal');
    if (!modal) return;

    const setVal = (fid, val) => { const el = document.getElementById(fid); if (el) el.value = val !== undefined ? val : ''; };
    setVal('editTardyId', item.id);
    setVal('editTardyStudentName', item.student || '');
    setVal('editTardyRollNo', item.rollNo || '');
    setVal('editTardyClass', item.class || '');
    setVal('editTardyDate', item.date || '');
    setVal('editTardyTime', item.time || '');
    setVal('editTardyMinsLate', item.minsLate || 15);
    setVal('editTardyReason', item.reason || '');
    setVal('editTardySlipSelect', item.slip || 'Office Pass Signed (Excused)');

    modal.classList.add('active');
  }

  function saveEditedTardyRecord(e) {
    if (e) e.preventDefault();
    const id = document.getElementById('editTardyId')?.value;
    const list = getData(TARDY_KEY, DEFAULT_TARDY);
    const item = list.find(t => t.id === id);
    if (!item) return;

    const getVal = (fid) => document.getElementById(fid)?.value.trim() || '';
    item.student = getVal('editTardyStudentName');
    item.rollNo = getVal('editTardyRollNo');
    item.class = getVal('editTardyClass');
    item.date = getVal('editTardyDate');
    item.time = getVal('editTardyTime');
    item.minsLate = parseInt(getVal('editTardyMinsLate'), 10) || 15;
    item.reason = getVal('editTardyReason');
    item.slip = getVal('editTardySlipSelect') || 'Office Pass Signed (Excused)';

    saveData(TARDY_KEY, list);
    const modal = document.getElementById('editTardyModal');
    if (modal) modal.classList.remove('active');
    renderTardyLog();
    showToast(`Tardy record updated! Editable details synchronized. ⏰`, 'success');
  }

  function handleTardyFilterChange(cls) {
    currentTardyClass = cls;
    renderTardyLog();
  }

  function openLogTardyModal() {
    const modal = document.getElementById('logTardyModal');
    if (!modal) return;
    const classSelect = document.getElementById('tardyClassSelect');
    if (classSelect) {
      if (currentTardyClass !== 'all') classSelect.value = currentTardyClass;
      populateTardyStudentsDropdown(classSelect.value);
    }
    const dateInput = document.getElementById('tardyDateInput');
    if (dateInput) {
      const now = new Date();
      dateInput.value = formatDateKey(now);
    }
    modal.classList.add('active');
  }

  function handleTardyModalClassChange(cls) {
    populateTardyStudentsDropdown(cls);
  }

  function populateTardyStudentsDropdown(cls) {
    const sel = document.getElementById('tardyStudentSelect');
    if (!sel) return;
    const allStudents = getAllStudents();
    const filtered = allStudents.filter(s => s.class === cls);
    const list = filtered.length > 0 ? filtered : allStudents;
    sel.innerHTML = list.map(s => `<option value="${s.name}" data-roll="${s.rollNo}">${s.name} (${s.rollNo})</option>`).join('');
  }

  function saveNewTardyRecord(e) {
    e.preventDefault();
    const classSelect = document.getElementById('tardyClassSelect');
    const studentSelect = document.getElementById('tardyStudentSelect');
    const dateInput = document.getElementById('tardyDateInput');
    const timeInput = document.getElementById('tardyTimeInput');
    const minsInput = document.getElementById('tardyMinsLateInput');
    const statusSelect = document.getElementById('tardySlipStatusSelect');
    const reasonInput = document.getElementById('tardyReasonInput');

    const opt = studentSelect.options[studentSelect.selectedIndex];
    const rollNo = opt ? opt.getAttribute('data-roll') : 'STU-2025-001';

    let dateDisplay = 'Today';
    try {
      const d = new Date(dateInput.value + 'T00:00:00');
      dateDisplay = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch (err) {}

    const newRecord = {
      id: "t-" + Date.now(),
      student: studentSelect.value,
      rollNo: rollNo,
      class: classSelect.value,
      date: dateDisplay,
      time: timeInput.value.trim() || '08:20 AM',
      minsLate: parseInt(minsInput.value, 10) || 15,
      reason: reasonInput.value.trim() || 'Traffic delay',
      slip: statusSelect.value
    };

    const list = getData(TARDY_KEY, DEFAULT_TARDY);
    list.unshift(newRecord);
    saveData(TARDY_KEY, list);

    const modal = document.getElementById('logTardyModal');
    if (modal) modal.classList.remove('active');

    renderTardyLog();
    showToast(`Tardy record saved for ${newRecord.student}! Opening printable slip...`, 'success');
    openTardySlipModal(newRecord.id);
  }

  function deleteTardyRecord(id) {
    if (!confirm('Are you sure you want to remove this tardy arrival log?')) return;
    let list = getData(TARDY_KEY, DEFAULT_TARDY);
    list = list.filter(t => t.id !== id);
    saveData(TARDY_KEY, list);
    renderTardyLog();
    showToast('Tardy record deleted.', 'info');
  }

  function openTardySlipModal(tardyId) {
    const modal = document.getElementById('tardySlipModal');
    if (!modal) return;

    const list = getData(TARDY_KEY, DEFAULT_TARDY);
    const item = list.find(t => t.id === tardyId) || list[0];
    if (!item) return;

    const elFolio = document.getElementById('tsSlipFolio');
    const elDate = document.getElementById('tsSlipDate');
    const elName = document.getElementById('tsSlipStudentName');
    const elRollClass = document.getElementById('tsSlipRollAndClass');
    const elTime = document.getElementById('tsSlipTime');
    const elBadge = document.getElementById('tsSlipBadge');
    const elReason = document.getElementById('tsSlipReason');

    if (elFolio) elFolio.textContent = `PASS #${item.id.toUpperCase()}`;
    if (elDate) elDate.textContent = item.date;
    if (elName) elName.textContent = item.student || 'Student';
    if (elRollClass) elRollClass.textContent = `${item.rollNo || ''} ${item.class ? '• ' + item.class : ''}`;
    if (elTime) elTime.textContent = `${item.time || ''} (${item.minsLate || 15}m Late)`;
    if (elBadge) {
      elBadge.textContent = item.slip;
      elBadge.className = `badge-pill ${item.slip.includes('Excused') || item.slip.includes('Pass') ? 'badge-teal' : 'badge-danger'}`;
    }
    if (elReason) elReason.textContent = item.reason || 'Late arrival reported';

    try {
      const s = JSON.parse(localStorage.getItem('editnook_settings') || '{}');
      const tardySch = document.getElementById('tardySlipSchoolNameDisplay');
      if (tardySch && s.schoolName) tardySch.textContent = s.schoolName.toUpperCase();
      const staffEl = document.getElementById('tsSlipStaffName');
      if (staffEl) {
        const pfx = s.title ? s.title + ' ' : '';
        const name = (s.firstName ? (s.firstName + ' ' + (s.lastName || '')) : s.teacherName) || 'Mrs. Sarah Jenkins';
        staffEl.textContent = (pfx + name).trim();
      }
    } catch (e) {}

    window.syncSchoolLogo();
    modal.classList.add('active');
  }

  // 4. Render Behavior & Rewards Tracker
  function renderBehaviorTracker() {
    const grid = document.getElementById('behaviorCardsGrid');
    if (!grid) return;

    const students = getBehaviorData();
    const filtered = (currentBehaviorClass === 'all')
      ? students
      : students.filter(s => s.class === currentBehaviorClass);

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding:36px; color:var(--text-muted); background:var(--bg-card); border-radius:12px; border:1px solid var(--border-light);">
          <i class="fa-solid fa-award" style="font-size:2rem; margin-bottom:8px; display:block; opacity:0.4;"></i>
          No behavior records in ${currentBehaviorClass}. Click "+ Award / Deduct Points" to record points.
        </div>
      `;
      renderBehaviorActivityLog();
      return;
    }

    grid.innerHTML = filtered.map(s => `
      <div class="behavior-student-card">
        <div>
          <div class="behavior-card-top">
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="width:36px; height:36px; border-radius:50%; background:linear-gradient(135deg, var(--color-teal), #081d39); color:white; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.8rem;">
                ${s.name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div>
                <div style="font-weight:700; font-size:0.88rem; color:var(--text-main);">${s.name}</div>
                <small style="color:var(--text-muted); font-size:0.72rem;">${s.rollNo}</small>
              </div>
            </div>
            <div class="points-bubble ${s.points < 0 ? 'negative' : ''}" title="Total PBIS Points">
              ${s.points > 0 ? '+' : ''}${s.points}
            </div>
          </div>

          <div style="font-size:0.75rem; color:var(--color-teal); background:var(--bg-card-subtle); padding:5px 8px; border-radius:6px; border:1px solid var(--border-subtle); margin-bottom:10px;">
            <i class="fa-solid fa-star" style="color:var(--color-golden); margin-right:4px;"></i> ${s.recentBadge || 'Punctual Learner'}
          </div>

          <div style="font-size:0.7rem; color:var(--text-muted); margin-bottom:12px;">
            <i class="fa-solid fa-calendar-check" style="color:var(--color-green); margin-right:4px;"></i> 100% Attendance Streak: Active
          </div>
        </div>

        <div style="display:flex; gap:6px;">
          <button type="button" class="btn-primary" style="flex:1; justify-content:center; padding:6px 8px; font-size:0.75rem;" onclick="window.openAwardPointsModal('${s.id}', false)">
            <i class="fa-solid fa-plus"></i> Award
          </button>
          <button type="button" class="btn-secondary" style="padding:6px 10px; font-size:0.75rem; color:#ef4444;" onclick="window.openAwardPointsModal('${s.id}', true)">
            <i class="fa-solid fa-minus"></i> Deduct
          </button>
        </div>
      </div>
    `).join('');

    renderBehaviorActivityLog();
  }

  function handleBehaviorFilterChange(cls) {
    currentBehaviorClass = cls;
    renderBehaviorTracker();
  }

  function renderBehaviorActivityLog() {
    const container = document.getElementById('behaviorRecentActivityBody');
    if (!container) return;

    const history = getData(BEHAVIOR_HISTORY_KEY, DEFAULT_BEHAVIOR_HISTORY);
    container.innerHTML = history.slice(0, 6).map(h => `
      <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-card-subtle); padding:10px 14px; border-radius:8px; border:1px solid var(--border-light); font-size:0.8rem;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="badge-pill ${h.points > 0 ? 'badge-success' : 'badge-danger'}" style="font-weight:800; font-size:0.75rem; width:45px; justify-content:center;">
            ${h.points > 0 ? '+' : ''}${h.points}
          </span>
          <div>
            <strong style="color:var(--text-main); font-size:0.84rem;">${h.student}</strong>
            <span style="color:var(--text-muted); margin-left:6px; font-size:0.76rem;">${h.category}</span>
            <div style="font-size:0.72rem; color:#64748b; margin-top:2px; font-style:italic;">"${h.note}"</div>
          </div>
        </div>
        <div style="font-size:0.72rem; color:var(--text-muted); white-space:nowrap;">
          <i class="fa-regular fa-clock" style="margin-right:3px;"></i> ${h.time}
        </div>
      </div>
    `).join('');
  }

  function openAwardPointsModal(studentId, isDeduct) {
    const modal = document.getElementById('awardPointsModal');
    if (!modal) return;

    const classSelect = document.getElementById('awardClassSelect');
    const studentSelect = document.getElementById('awardStudentSelect');
    const catSelect = document.getElementById('awardCategorySelect');
    const deltaInput = document.getElementById('awardPointsDeltaInput');
    const badgeInput = document.getElementById('awardBadgeTitleInput');

    if (classSelect) {
      if (currentBehaviorClass !== 'all') classSelect.value = currentBehaviorClass;
      populateAwardStudentsDropdown(classSelect.value, studentId);
    }

    if (isDeduct) {
      if (catSelect) catSelect.value = "⚠️ Class Disruption / Talking Out of Turn (-2 pts)";
      if (deltaInput) deltaInput.value = -2;
      if (badgeInput) badgeInput.value = "Conduct Reminder";
    } else {
      if (catSelect) catSelect.value = "🌟 100% Weekly Attendance (+5 pts)";
      if (deltaInput) deltaInput.value = 5;
      if (badgeInput) badgeInput.value = "Perfect Attendance Star";
    }

    modal.classList.add('active');
  }

  function handleAwardModalClassChange(cls) {
    populateAwardStudentsDropdown(cls);
  }

  function populateAwardStudentsDropdown(cls, preselectedId) {
    const sel = document.getElementById('awardStudentSelect');
    if (!sel) return;
    const allStudents = getAllStudents();
    const filtered = allStudents.filter(s => s.class === cls);
    const list = filtered.length > 0 ? filtered : allStudents;
    sel.innerHTML = list.map(s => `<option value="${s.id}" ${s.id === preselectedId ? 'selected' : ''}>${s.name} (${s.rollNo})</option>`).join('');
  }

  function handleAwardCategoryChange(catVal) {
    const catSelect = document.getElementById('awardCategorySelect');
    const deltaInput = document.getElementById('awardPointsDeltaInput');
    const badgeInput = document.getElementById('awardBadgeTitleInput');
    if (!catSelect || !deltaInput) return;

    const opt = catSelect.options[catSelect.selectedIndex];
    const pts = parseInt(opt.getAttribute('data-pts') || '2', 10);
    deltaInput.value = pts;

    if (pts > 0) {
      badgeInput.value = catVal.replace(/^[^\w]+/, '').split('(')[0].trim();
    } else {
      badgeInput.value = 'Conduct Reminder';
    }
  }

  function saveAwardPoints(e) {
    e.preventDefault();
    const studentSelect = document.getElementById('awardStudentSelect');
    const deltaInput = document.getElementById('awardPointsDeltaInput');
    const badgeInput = document.getElementById('awardBadgeTitleInput');
    const notesInput = document.getElementById('awardCustomNotes');
    const catSelect = document.getElementById('awardCategorySelect');

    const studentId = studentSelect.value;
    const delta = parseInt(deltaInput.value, 10) || 0;
    const badge = badgeInput.value.trim() || 'Commendation';
    const note = notesInput.value.trim() || 'Classroom contribution';
    const catText = catSelect ? catSelect.options[catSelect.selectedIndex].text.split('-')[0].trim() : 'PBIS Merit';

    const students = getData(BEHAVIOR_KEY, DEFAULT_BEHAVIOR);
    const target = students.find(s => s.id === studentId);
    if (target) {
      target.points += delta;
      target.recentBadge = badge;
      saveData(BEHAVIOR_KEY, students);

      // Append to Activity History
      const history = getData(BEHAVIOR_HISTORY_KEY, DEFAULT_BEHAVIOR_HISTORY);
      history.unshift({
        id: "bh-" + Date.now(),
        student: target.name,
        rollNo: target.rollNo,
        points: delta,
        category: catText,
        note: note,
        time: "Just now"
      });
      saveData(BEHAVIOR_HISTORY_KEY, history);

      if (delta > 0) {
        showToast(`+${delta} PBIS Points awarded to ${target.name}! 🌟`, 'success');
      } else {
        showToast(`${delta} Points adjusted for ${target.name}.`, 'info');
      }
    }

    const modal = document.getElementById('awardPointsModal');
    if (modal) modal.classList.remove('active');

    renderBehaviorTracker();
  }

  // Custom PBIS Awards
  const CUSTOM_AWARDS_KEY = 'editnook_teacher_os_custom_awards';
  const DEFAULT_CUSTOM_AWARDS = [
    { title: "Science Olympiad Star", category: "Academic Excellence", points: 15, icon: "🔬" },
    { title: "Clean Desk Hero", category: "Character & Kindness", points: 10, icon: "🌟" },
    { title: "Morning Assembly Host", category: "Leadership & Teamwork", points: 20, icon: "🏆" }
  ];

  function openAddCustomAwardModal() {
    const modal = document.getElementById('addCustomAwardModal');
    if (modal) modal.classList.add('active');
  }

  function saveCustomAwardBadge(e) {
    if (e) e.preventDefault();
    const title = document.getElementById('customAwardName')?.value.trim();
    const category = document.getElementById('customAwardCategory')?.value;
    const points = parseInt(document.getElementById('customAwardPoints')?.value, 10) || 10;
    const icon = document.getElementById('customAwardIcon')?.value || '🌟';
    const desc = document.getElementById('customAwardDesc')?.value.trim() || '';

    if (!title) return;

    const awards = getData(CUSTOM_AWARDS_KEY, DEFAULT_CUSTOM_AWARDS);
    awards.push({ title, category, points, icon, desc });
    saveData(CUSTOM_AWARDS_KEY, awards);

    // Also populate in awardPointsModal badge selector if present
    const badgeSelect = document.getElementById('awardBadgeSelect');
    if (badgeSelect) {
      const opt = document.createElement('option');
      opt.value = title;
      opt.textContent = `${icon.split(' ')[0]} ${title} (+${points} pts)`;
      opt.selected = true;
      badgeSelect.appendChild(opt);
    }

    const modal = document.getElementById('addCustomAwardModal');
    if (modal) modal.classList.remove('active');
    document.getElementById('addCustomAwardForm')?.reset();
    showToast(`New PBIS Award "${title}" (+${points} pts) added to framework! 🎖️`, 'success');
  }

  // PBIS Redeem Rewards Logic
  let activeRedeemStudentId = null;

  function openRedeemRewardsModal(studentId) {
    const modal = document.getElementById('redeemRewardsModal');
    if (!modal) return;

    const classSelect = document.getElementById('redeemClassSelect');
    if (classSelect) {
      if (currentBehaviorClass !== 'all') {
        classSelect.value = currentBehaviorClass;
      }
      populateRedeemStudentsDropdown(classSelect.value, studentId);
    }

    updateRedeemCalculation();
    modal.classList.add('active');
  }

  function populateRedeemStudentsDropdown(cls, preselectedId) {
    const studentSelect = document.getElementById('redeemStudentSelect');
    if (!studentSelect) return;

    const behaviorList = getBehaviorData();
    const studentsInClass = (cls === 'all')
      ? behaviorList
      : behaviorList.filter(s => s.class === cls);

    if (studentsInClass.length === 0) {
      studentSelect.innerHTML = '<option value="">No students enrolled</option>';
      activeRedeemStudentId = null;
      return;
    }

    studentSelect.innerHTML = studentsInClass.map(s => `
      <option value="${s.id}" ${(preselectedId && s.id === preselectedId) ? 'selected' : ''}>
        ${s.name} (${s.rollNo} • ${s.points} pts)
      </option>
    `).join('');

    activeRedeemStudentId = studentSelect.value;
    updateRedeemCalculation();
  }

  function handleRedeemClassChange(cls) {
    populateRedeemStudentsDropdown(cls);
  }

  function handleRedeemStudentChange(studentId) {
    activeRedeemStudentId = studentId;
    updateRedeemCalculation();
  }

  function updateRedeemCalculation() {
    const behaviorList = getBehaviorData();
    const target = behaviorList.find(s => s.id === activeRedeemStudentId);
    const rewardSelect = document.getElementById('redeemRewardItemSelect');
    const selectedOpt = rewardSelect ? rewardSelect.options[rewardSelect.selectedIndex] : null;
    const cost = selectedOpt ? parseInt(selectedOpt.getAttribute('data-cost'), 10) : 20;

    const currentPts = target ? target.points : 0;
    const remaining = currentPts - cost;

    const elCurrent = document.getElementById('redeemCurrentPoints');
    const elCost = document.getElementById('redeemCostDisplay');
    const elRem = document.getElementById('redeemRemainingDisplay');
    const btnConfirm = document.getElementById('btnConfirmRedeem');

    if (elCurrent) elCurrent.textContent = `${currentPts} Points`;
    if (elCost) elCost.textContent = `${cost} Points`;
    if (elRem) {
      elRem.textContent = `${remaining} Points`;
      elRem.style.color = remaining >= 0 ? 'var(--color-green)' : '#ef4444';
    }

    if (btnConfirm) {
      if (remaining < 0) {
        btnConfirm.disabled = true;
        btnConfirm.innerHTML = `<i class="fa-solid fa-lock" style="margin-right:4px;"></i> Needs ${Math.abs(remaining)} More Points`;
        btnConfirm.style.opacity = '0.6';
      } else {
        btnConfirm.disabled = false;
        btnConfirm.innerHTML = `<i class="fa-solid fa-receipt" style="margin-right:4px;"></i> Redeem &amp; Print Privilege Pass`;
        btnConfirm.style.opacity = '1';
      }
    }
  }

  function confirmRedeemReward(e) {
    if (e) e.preventDefault();
    const behaviorList = getBehaviorData();
    const target = behaviorList.find(s => s.id === activeRedeemStudentId);
    if (!target) return;

    const rewardSelect = document.getElementById('redeemRewardItemSelect');
    const selectedOpt = rewardSelect ? rewardSelect.options[rewardSelect.selectedIndex] : null;
    const cost = selectedOpt ? parseInt(selectedOpt.getAttribute('data-cost'), 10) : 20;
    const privilegeText = selectedOpt ? selectedOpt.textContent.split('—')[0].trim() : 'Classroom Privilege Pass';
    const teacherNote = document.getElementById('redeemTeacherNote')?.value.trim() || 'Awarded for outstanding behavioral merits and attendance dedication.';

    if (target.points < cost) {
      showToast(`Insufficient points! ${target.name} has ${target.points} pts, but ${cost} pts needed.`, 'error');
      return;
    }

    // Deduct points
    target.points -= cost;
    saveData(BEHAVIOR_KEY, behaviorList);

    // Append to Behavior Activity Log
    const history = getData(BEHAVIOR_HISTORY_KEY, DEFAULT_BEHAVIOR_HISTORY);
    history.unshift({
      id: "bh-" + Date.now(),
      student: target.name,
      rollNo: target.rollNo,
      points: -cost,
      category: `Redeemed Privilege: ${privilegeText}`,
      note: teacherNote,
      time: "Just now"
    });
    saveData(BEHAVIOR_HISTORY_KEY, history);

    // Close Redeem modal
    document.getElementById('redeemRewardsModal')?.classList.remove('active');

    // Open Reward Certificate Modal
    openRewardCertificateModal(target, privilegeText, cost, teacherNote);

    renderBehaviorTracker();
    showToast(`Redemption Complete: ${privilegeText} granted to ${target.name}! 🎉`, 'success');
  }

  function openRewardCertificateModal(student, privilegeText, cost, teacherNote) {
    const modal = document.getElementById('rewardCertificateModal');
    if (!modal) return;

    let schName = 'OAKRIDGE ELEMENTARY SCHOOL';
    try {
      const s = JSON.parse(localStorage.getItem('editnook_settings') || '{}');
      if (s.schoolName) schName = s.schoolName.toUpperCase();
    } catch (e) {}

    const elSch = document.getElementById('certSchoolNameDisplay');
    if (elSch) elSch.textContent = schName;

    const elPass = document.getElementById('certPassNumber');
    if (elPass) elPass.textContent = `PASS #RW-2026-${Math.floor(100 + Math.random() * 900)}`;

    const elDate = document.getElementById('certDateDisplay');
    if (elDate) elDate.textContent = formatDateDisplay(new Date());

    const elName = document.getElementById('certStudentName');
    if (elName) elName.textContent = student.name;

    const elRollClass = document.getElementById('certStudentRollClass');
    if (elRollClass) elRollClass.textContent = `${student.rollNo} • ${student.class}`;

    const elPriv = document.getElementById('certPrivilegeTitle');
    if (elPriv) elPriv.textContent = privilegeText;

    const elCost = document.getElementById('certPointsCost');
    if (elCost) elCost.innerHTML = `Merit Points Redeemed: <strong>${cost} Points</strong> (New Balance: ${student.points} pts)`;

    const elNote = document.getElementById('certCommendationNote');
    if (elNote) elNote.textContent = `"${teacherNote}"`;

    let teacherName = 'Sarah Jenkins';
    try {
      const s = JSON.parse(localStorage.getItem('editnook_settings') || '{}');
      if (s.teacherFirst || s.teacherLast) teacherName = `${s.teacherFirst || ''} ${s.teacherLast || ''}`.trim();
    } catch (e) {}

    const elTeacher = document.getElementById('certTeacherSignName');
    if (elTeacher) elTeacher.textContent = teacherName;

    modal.classList.add('active');
  }

  function printRewardCertificate() {
    const card = document.getElementById('printableRewardCertificateCard');
    if (!card) return;

    let iframe = document.getElementById('rewardPrintIframe');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'rewardPrintIframe';
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      document.body.appendChild(iframe);
    }

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Student PBIS Privilege Pass</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <style>
          @page { size: portrait; margin: 15mm; }
          body { margin: 0; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #fff; }
          * { box-sizing: border-box; }
        </style>
      </head>
      <body>
        ${card.outerHTML}
      </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    }, 400);
  }

  function redeemClassReward() {
    openRedeemRewardsModal();
  }

  // 5. Render MTSS Intervention Plans
  function renderInterventionPlans() {
    const grid = document.getElementById('interventionPlansGrid');
    if (!grid) return;

    const list = getData(INTERVENTION_KEY, DEFAULT_INTERVENTIONS);
    grid.innerHTML = list.map(plan => `
      <div class="card" style="padding:22px; border-radius:14px; border:2px solid ${plan.borderColor || 'var(--color-teal)'};">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
          <div>
            <h4 style="font-size:1.05rem; font-weight:800; margin:0 0 4px 0; color:var(--text-main);">${plan.student}</h4>
            <div style="font-size:0.8rem; color:var(--text-muted);">${plan.rollNo} • ${plan.class}</div>
          </div>
          <span class="badge-pill ${plan.badgeClass || 'badge-teal'}">${plan.tier}</span>
        </div>

        <div style="font-size:0.82rem; color:var(--text-main); margin-bottom:12px; line-height:1.45;">
          <strong>Focus Area:</strong> ${plan.focus}
        </div>

        <div style="background:var(--bg-card-subtle); padding:12px; border-radius:8px; border:1px solid var(--border-light); margin-bottom:14px; font-size:0.8rem; display:flex; flex-direction:column; gap:4px;">
          <div><strong>Morning Mentor:</strong> ${plan.morningMentor}</div>
          <div><strong>Afternoon Mentor:</strong> ${plan.afternoonMentor}</div>
          <div><strong>Target Goal:</strong> ${plan.goal}</div>
        </div>

        <div style="margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700; margin-bottom:4px;">
            <span>Cycle Progress</span>
            <span style="color:${plan.borderColor || 'var(--color-teal)'};">${plan.progress}% Achieved</span>
          </div>
          <div class="progress-track"><div class="progress-fill-teal" style="width:${plan.progress}%; background:${plan.borderColor || 'var(--color-teal)'};"></div></div>
        </div>

        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-secondary" style="flex:1; justify-content:center; font-size:0.78rem;" onclick="window.openCicoPrintModal('${plan.id}')">
            <i class="fa-solid fa-print"></i> Print CICO Sheet
          </button>
          <button type="button" class="btn-primary" style="flex:1; justify-content:center; font-size:0.78rem;" onclick="window.logTodayIntervention('${plan.id}')">
            <i class="fa-solid fa-floppy-disk"></i> Log Today (+5%)
          </button>
        </div>
      </div>
    `).join('');
  }

  function openNewInterventionModal(prefillStudentName) {
    const modal = document.getElementById('newInterventionModal');
    if (!modal) return;

    const classSelect = document.getElementById('interClassSelect');
    if (classSelect) {
      populateInterStudentsDropdown(classSelect.value, prefillStudentName);
    }
    modal.classList.add('active');
  }

  function handleInterModalClassChange(cls) {
    populateInterStudentsDropdown(cls);
  }

  function populateInterStudentsDropdown(cls, prefillName) {
    const sel = document.getElementById('interStudentSelect');
    if (!sel) return;
    const allStudents = getAllStudents();
    const filtered = allStudents.filter(s => s.class === cls);
    const list = filtered.length > 0 ? filtered : allStudents;
    sel.innerHTML = list.map(s => `<option value="${s.name}" data-roll="${s.rollNo}" data-id="${s.id}" ${s.name === prefillName ? 'selected' : ''}>${s.name} (${s.rollNo})</option>`).join('');
  }

  function saveNewIntervention(e) {
    e.preventDefault();
    const classSelect = document.getElementById('interClassSelect');
    const studentSelect = document.getElementById('interStudentSelect');
    const tierSelect = document.getElementById('interTierSelect');
    const focusInput = document.getElementById('interFocusInput');
    const morningInput = document.getElementById('interMorningMentor');
    const afternoonInput = document.getElementById('interAfternoonMentor');
    const goalInput = document.getElementById('interGoalInput');
    const durationSelect = document.getElementById('interDurationSelect');

    const opt = studentSelect.options[studentSelect.selectedIndex];
    const rollNo = opt ? opt.getAttribute('data-roll') : 'STU-2025-001';

    const isTier3 = tierSelect.value.includes('Tier 3');
    const newPlan = {
      id: "inter-" + Date.now(),
      student: studentSelect.value,
      rollNo: rollNo,
      class: classSelect.value,
      tier: tierSelect.value,
      badgeClass: isTier3 ? 'badge-danger' : 'badge-teal',
      borderColor: isTier3 ? 'var(--color-danger)' : 'var(--color-teal)',
      focus: focusInput.value.trim(),
      morningMentor: morningInput.value.trim(),
      afternoonMentor: afternoonInput.value.trim(),
      goal: goalInput.value.trim(),
      progress: 60,
      duration: durationSelect.value
    };

    const list = getData(INTERVENTION_KEY, DEFAULT_INTERVENTIONS);
    list.unshift(newPlan);
    saveData(INTERVENTION_KEY, list);

    const modal = document.getElementById('newInterventionModal');
    if (modal) modal.classList.remove('active');

    renderInterventionPlans();
    showToast(`MTSS Intervention Plan initiated for ${newPlan.student}! 🎯`, 'success');
  }

  function openCicoModalForStudent(studentIdOrName) {
    const list = getData(INTERVENTION_KEY, DEFAULT_INTERVENTIONS);
    const target = list.find(p => p.student.includes(studentIdOrName) || p.rollNo === studentIdOrName || p.id === studentIdOrName) || list[0];
    if (target) {
      openCicoPrintModal(target.id);
    } else {
      openNewInterventionModal(studentIdOrName);
    }
  }

  function openCicoPrintModal(planId) {
    const modal = document.getElementById('cicoPrintModal');
    if (!modal) return;

    const list = getData(INTERVENTION_KEY, DEFAULT_INTERVENTIONS);
    const target = list.find(p => p.id === planId) || list[0];
    if (!target) return;

    const elName = document.getElementById('cicoStudentName');
    const elRoll = document.getElementById('cicoStudentRollClass');
    const elMorning = document.getElementById('cicoMorningMentor');
    const elAfternoon = document.getElementById('cicoAfternoonMentor');
    const elDate = document.getElementById('cicoSheetDate');

    if (elName) elName.textContent = target.student;
    if (elRoll) elRoll.textContent = `${target.rollNo} • ${target.class}`;
    if (elMorning) elMorning.textContent = target.morningMentor.split('(')[0].trim();
    if (elAfternoon) elAfternoon.textContent = target.afternoonMentor.split('(')[0].trim();
    if (elDate) elDate.textContent = formatDateDisplay(new Date());

    modal.classList.add('active');
  }

  function logTodayIntervention(planId) {
    const list = getData(INTERVENTION_KEY, DEFAULT_INTERVENTIONS);
    const target = list.find(p => p.id === planId);
    if (target) {
      target.progress = Math.min(100, target.progress + 5);
      saveData(INTERVENTION_KEY, list);
      renderInterventionPlans();
      showToast(`Daily CICO review logged for ${target.student}! Progress: ${target.progress}% 📈`, 'success');
    }
  }

  // Print Engines (Direct 1-Page Output)
  function printElementDirectly(elementId, title) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title || 'Print Document'}</title>
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
          <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet">
          <style>
            @page { size: auto; margin: 6mm 8mm; }
            * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            body { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; background: #ffffff; color: #0f172a; margin: 0; padding: 12px; }
            .badge-pill { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 9999px; font-weight: 700; font-size: 11px; }
            .badge-teal { background: rgba(13, 148, 136, 0.12); color: #0d9488; }
            .badge-danger { background: rgba(239, 68, 68, 0.12); color: #ef4444; }
            .badge-success { background: rgba(16, 185, 129, 0.12); color: #10b981; }
          </style>
        </head>
        <body>
          ${el.outerHTML}
        </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(() => iframe.remove(), 1000);
    }, 400);
  }

  function printTardySlip() {
    printElementDirectly('printableTardySlipCard', 'Official Tardy Hall Pass Slip');
  }

  function printCicoSheet() {
    printElementDirectly('printableCicoSheetCard', 'MTSS CICO Daily Monitoring Sheet');
  }

  // School Logo System (Global Sync Across Reports, Transcripts & School Profile)
  function triggerSchoolLogoUpload() {
    const input = document.getElementById('schoolLogoUploadInput');
    if (input) input.click();
  }

  function handleSchoolLogoUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, SVG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = function (e) {
      const dataUrl = e.target.result;
      localStorage.setItem(LOGO_KEY, dataUrl);
      syncSchoolLogo();
      showToast('School logo updated across all reports, transcripts & passes! 🎓', 'success');
    };
    reader.readAsDataURL(file);
  }

  function removeSchoolLogo() {
    localStorage.removeItem(LOGO_KEY);
    syncSchoolLogo();
    showToast('Custom logo removed. Reverted to academic crest.', 'info');
  }

  function syncSchoolLogo() {
    const logo = localStorage.getItem(LOGO_KEY);

    // 1. Transcript Logo Container
    const tsContainer = document.getElementById('tsSchoolLogoContainer');
    if (tsContainer) {
      if (logo) {
        tsContainer.innerHTML = `<img src="${logo}" alt="School Logo" style="max-height:48px; max-width:48px; object-fit:contain;">`;
        tsContainer.style.background = '#ffffff';
        tsContainer.style.padding = '2px';
      } else {
        tsContainer.innerHTML = `<i class="fa-solid fa-award"></i>`;
        tsContainer.style.background = 'linear-gradient(135deg, #081d39, #0d9488)';
        tsContainer.style.padding = '0';
      }
    }

    // 2. Progress Report Logo Container
    const prContainer = document.getElementById('prSchoolLogoContainer');
    if (prContainer) {
      if (logo) {
        prContainer.innerHTML = `<img src="${logo}" alt="School Logo" style="max-height:42px; max-width:42px; object-fit:contain;">`;
        prContainer.style.background = '#ffffff';
        prContainer.style.padding = '2px';
      } else {
        prContainer.innerHTML = `<i class="fa-solid fa-school"></i>`;
        prContainer.style.background = 'linear-gradient(135deg, var(--color-teal), var(--color-navy))';
        prContainer.style.padding = '0';
      }
    }

    // 3. School Setup Crest
    const crestContainer = document.getElementById('schoolSetupCrestContainer');
    if (crestContainer) {
      if (logo) {
        crestContainer.innerHTML = `<img src="${logo}" alt="School Logo" style="max-height:48px; max-width:48px; object-fit:contain; border-radius:8px;">`;
        crestContainer.style.background = '#ffffff';
      } else {
        crestContainer.innerHTML = `<i class="fa-solid fa-graduation-cap"></i>`;
        crestContainer.style.background = '';
      }
    }

    // 4. Setup Wizard Preview
    const wzPreview = document.getElementById('wzLogoPreview');
    const wzRemoveBtn = document.getElementById('wzRemoveLogoBtn');
    if (wzPreview) {
      if (logo) {
        wzPreview.innerHTML = `<img src="${logo}" alt="Logo Preview" style="max-height:38px; max-width:44px; object-fit:contain;">`;
        if (wzRemoveBtn) wzRemoveBtn.style.display = 'inline-flex';
      } else {
        wzPreview.innerHTML = `<i class="fa-solid fa-school" style="font-size:1.2rem; color:var(--color-teal);"></i>`;
        if (wzRemoveBtn) wzRemoveBtn.style.display = 'none';
      }
    }

    // 5. Tardy Slip Logo
    const tardyLogoEl = document.getElementById('tardySlipSchoolLogo');
    if (tardyLogoEl) {
      if (logo) {
        tardyLogoEl.innerHTML = `<img src="${logo}" alt="Logo" style="max-height:34px; max-width:34px; object-fit:contain;">`;
        tardyLogoEl.style.background = '#ffffff';
      } else {
        tardyLogoEl.innerHTML = `<i class="fa-solid fa-award"></i>`;
        tardyLogoEl.style.background = 'linear-gradient(135deg, #081d39, #0d9488)';
      }
    }
  }

  // Mark All Present Action
  window.markAllPresent = function () {
    const dateKey = formatDateKey(currentAttDate);
    const history = getAttendanceHistory();
    const curDateRoster = history[dateKey];
    if (curDateRoster) {
      curDateRoster.forEach(s => {
        if (currentAttClass === 'all' || s.class === currentAttClass) {
          s.status = 'P';
          s.note = '';
        }
      });
      saveAttendanceHistory(history);
      renderDailyAttendance();
      showToast(`All students marked Present for ${formatDateDisplay(currentAttDate)}! ✅`, 'success');
    }
  };

  // Submit Attendance (clean fallback if ever referenced)
  window.submitAttendanceToOffice = function () {
    showToast(`Official Attendance recorded! ✅`, 'success');
  };

  // Global Attendance Statistics Across All Recorded Dates
  window.getStudentAttendanceStats = function (idOrName) {
    const history = getAttendanceHistory();
    let totalDays = 0, pres = 0, abs = 0, tard = 0, exc = 0;

    Object.keys(history).forEach(dk => {
      const dayList = history[dk];
      if (Array.isArray(dayList)) {
        const found = dayList.find(s => s.id === idOrName || s.name === idOrName);
        if (found) {
          totalDays++;
          if (found.status === 'P') pres++;
          else if (found.status === 'A') abs++;
          else if (found.status === 'T') tard++;
          else if (found.status === 'E') exc++;
        }
      }
    });

    const effectivePresent = pres + (tard * 0.8);
    const rate = totalDays > 0 ? Math.round((effectivePresent / totalDays) * 100) : 100;

    return {
      rate: Math.min(100, Math.max(0, rate)),
      present: pres,
      absent: abs,
      tardy: tard,
      excused: exc,
      totalDays: totalDays
    };
  };

  // SPA Route Switcher
  function handleRoute() {
    const rawHash = window.location.hash || '#dashboard';
    const cleanHash = rawHash.replace('#', '').split('/')[0];

    const attView = document.getElementById('attendanceBehaviorView');
    const commView = document.getElementById('communicationView');
    const toolsView = document.getElementById('classroomToolsView');
    const resView = document.getElementById('resourcesAdminView');
    const proView = document.getElementById('professionalWellbeingView');
    const setView = document.getElementById('settingsView');
    const bkView = document.getElementById('backupRestoreView');
    const hlpView = document.getElementById('helpSupportView');
    const assessView = document.getElementById('assessmentGradingView');
    const planView = document.getElementById('planningView');
    const classesView = document.getElementById('classesStudentsView');
    const schoolView = document.getElementById('schoolSetupView');
    const dashboardView = document.getElementById('dashboardView');
    const placeholderPage = document.getElementById('placeholderPage');

    if (!attView) return;

    syncSchoolLogo();

    if (cleanHash === 'attendance-behavior') {
      attView.style.display = 'block';
      if (commView) commView.style.display = 'none';
      if (toolsView) toolsView.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (proView) proView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (bkView) bkView.style.display = 'none';
      if (hlpView) hlpView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (classesView) classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');

      // Expand Attendance accordion in sidebar
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'attendance-behavior') g.classList.add('open');
        else g.classList.remove('open');
      });

      // Find active tab or default to tabAttDaily
      const activeBtn = document.querySelector('#attSubTabsBar .ws-tab.active');
      const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabAttDaily';
      switchAttTab(activeTabId);
    } else {
      attView.style.display = 'none';
    }
  }

  // Initialize
  function init() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
    syncSchoolLogo();

    // Date navigation buttons
    const btnPrev = document.getElementById('btnAttPrevDate');
    const btnNext = document.getElementById('btnAttNextDate');
    const btnToday = document.getElementById('btnAttToday');
    const datePicker = document.getElementById('attDatePickerInput');
    const classFilter = document.getElementById('attClassFilterSelect');

    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        currentAttDate.setDate(currentAttDate.getDate() - 1);
        renderDailyAttendance();
      });
    }
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        currentAttDate.setDate(currentAttDate.getDate() + 1);
        renderDailyAttendance();
      });
    }
    if (btnToday) {
      btnToday.addEventListener('click', () => {
        currentAttDate = new Date();
        renderDailyAttendance();
        showToast('Jumped to Today (' + formatDateDisplay(currentAttDate) + ')', 'info');
      });
    }
    if (datePicker) {
      datePicker.addEventListener('change', (e) => {
        if (e.target.value) {
          currentAttDate = new Date(e.target.value + 'T00:00:00');
          renderDailyAttendance();
        }
      });
    }
    if (classFilter) {
      classFilter.addEventListener('change', (e) => {
        currentAttClass = e.target.value;
        renderDailyAttendance();
      });
    }

    // Sub-Tabs Bar clicks
    document.querySelectorAll('#attSubTabsBar .ws-tab').forEach(btn => {
      btn.addEventListener('click', function () {
        const tabId = this.getAttribute('data-tab');
        switchAttTab(tabId);
      });
    });

    // Sidebar linking to specific attendance tabs
    document.querySelectorAll('.nav-sub-item[data-target-att-tab]').forEach(item => {
      item.addEventListener('click', function (e) {
        window.location.hash = '#attendance-behavior';
        const targetTab = this.getAttribute('data-target-att-tab');
        if (targetTab) {
          switchAttTab(targetTab);
        }
      });
    });

    // Modal close buttons event attachment
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', function () {
        const modalId = this.getAttribute('data-close-modal');
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('active');
      });
    });
  }

  // Expose global methods
  window.switchAttTab = switchAttTab;
  window.renderDailyAttendance = renderDailyAttendance;
  window.renderAttendanceAnalytics = renderAttendanceAnalytics;
  window.handleAnalyticsFilterChange = handleAnalyticsFilterChange;
  window.handleAnalyticsScopeChange = handleAnalyticsScopeChange;
  window.exportAttendanceCsv = exportAttendanceCsv;
  window.sendAttendanceWarningNotice = sendAttendanceWarningNotice;
  window.renderTardyLog = renderTardyLog;
  window.handleTardyFilterChange = handleTardyFilterChange;
  window.openLogTardyModal = openLogTardyModal;
  window.handleTardyModalClassChange = handleTardyModalClassChange;
  window.saveNewTardyRecord = saveNewTardyRecord;
  window.deleteTardyRecord = deleteTardyRecord;
  window.openTardySlipModal = openTardySlipModal;
  window.printTardySlip = printTardySlip;
  window.renderBehaviorTracker = renderBehaviorTracker;
  window.handleBehaviorFilterChange = handleBehaviorFilterChange;
  window.openAwardPointsModal = openAwardPointsModal;
  window.handleAwardModalClassChange = handleAwardModalClassChange;
  window.handleAwardCategoryChange = handleAwardCategoryChange;
  window.saveAwardPoints = saveAwardPoints;
  window.redeemClassReward = redeemClassReward;
  window.renderInterventionPlans = renderInterventionPlans;
  window.openNewInterventionModal = openNewInterventionModal;
  window.handleInterModalClassChange = handleInterModalClassChange;
  window.saveNewIntervention = saveNewIntervention;
  window.openCicoModalForStudent = openCicoModalForStudent;
  window.openCicoPrintModal = openCicoPrintModal;
  window.printCicoSheet = printCicoSheet;
  window.logTodayIntervention = logTodayIntervention;
  window.triggerSchoolLogoUpload = triggerSchoolLogoUpload;
  window.handleSchoolLogoUpload = handleSchoolLogoUpload;
  window.removeSchoolLogo = removeSchoolLogo;
  window.syncSchoolLogo = syncSchoolLogo;
  window.editTardyMinutes = editTardyMinutes;
  window.openEditTardyModal = openEditTardyModal;
  window.saveEditedTardyRecord = saveEditedTardyRecord;
  window.openAddCustomAwardModal = openAddCustomAwardModal;
  window.saveCustomAwardBadge = saveCustomAwardBadge;
  window.openRedeemRewardsModal = openRedeemRewardsModal;
  window.handleRedeemClassChange = handleRedeemClassChange;
  window.handleRedeemStudentChange = handleRedeemStudentChange;
  window.updateRedeemCalculation = updateRedeemCalculation;
  window.confirmRedeemReward = confirmRedeemReward;
  window.openRewardCertificateModal = openRewardCertificateModal;
  window.printRewardCertificate = printRewardCertificate;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* === FILE: communication.js === */
/**
 * EditNook Teacher OS - Communication Hub Module
 * Handles Parent Communication Logs, 1-Click WhatsApp Templates, Progress Reports,
 * Parent-Teacher Conference Scheduler, Newsletters & Field Trip Consent Forms
 */

(function () {
  'use strict';

  const COMM_LOGS_KEY = 'editnook_teacher_os_comm_logs';
  const CONFERENCES_KEY = 'editnook_teacher_os_conferences';

  // Default Parent Communication Logs
  const DEFAULT_LOGS = [
    {
      id: "log-1",
      date: "Nov 11, 2025 • 10:30 AM",
      student: "Audrey Howard",
      rollNo: "STU-2025-055",
      class: "Grade 7 – Summit",
      guardian: "Gregory Howard (Father)",
      phone: "(720) 555-0295",
      channel: "Phone Call",
      channelClass: "comm-badge-phone",
      channelIcon: "fa-solid fa-phone",
      topic: "Math Intervention & Lab Accommodation",
      notes: "Reviewed fraction intervention progress. Father confirmed student will attend the Tuesday after-school math booster session.",
      outcome: "Resolved",
      outcomeBadge: "badge-success"
    },
    {
      id: "log-2",
      date: "Nov 10, 2025 • 03:15 PM",
      student: "Liam Smith",
      rollNo: "STU-2025-002",
      class: "Grade 5 – Maple",
      guardian: "Robert Smith (Father)",
      phone: "(312) 555-0143",
      channel: "Phone Call",
      channelClass: "comm-badge-phone",
      channelIcon: "fa-solid fa-phone",
      topic: "Attendance Consistency & CICO Support Plan",
      notes: "Reviewed 3 consecutive tardy arrivals. Parent agreed to support the 07:55 AM morning Check-In / Check-Out sheet starting tomorrow.",
      outcome: "Follow-Up Needed",
      outcomeBadge: "badge-warning"
    },
    {
      id: "log-3",
      date: "Nov 08, 2025 • 11:45 AM",
      student: "Caleb Campbell",
      rollNo: "STU-2025-036",
      class: "Grade 6 – Atlas",
      guardian: "Lisa Campbell (Mother)",
      phone: "(206) 555-0236",
      channel: "Email",
      channelClass: "comm-badge-email",
      channelIcon: "fa-regular fa-envelope",
      topic: "504 Plan Glucose Meter & Recess Care",
      notes: "Confirmed spare emergency juice boxes and glucose monitor kit are safely stored in Room 101 medical drawer with Nurse Clara clearance.",
      outcome: "Resolved",
      outcomeBadge: "badge-success"
    },
    {
      id: "log-4",
      date: "Nov 05, 2025 • 02:00 PM",
      student: "Emma Johnson",
      rollNo: "STU-2025-001",
      class: "Grade 5 – Maple",
      guardian: "Jennifer Johnson (Mother)",
      phone: "(312) 555-0142",
      channel: "In-Person",
      channelClass: "comm-badge-meeting",
      channelIcon: "fa-solid fa-handshake",
      topic: "Academic Recognition & STEM Fair Lead",
      notes: "Commended Emma's outstanding peer leadership during linear equations unit. Mother thrilled with her nomination for student lead.",
      outcome: "Resolved",
      outcomeBadge: "badge-success"
    },
    {
      id: "log-5",
      date: "Nov 04, 2025 • 09:15 AM",
      student: "Noah Williams",
      rollNo: "STU-2025-004",
      class: "Grade 5 – Maple",
      guardian: "Sarah Williams (Mother)",
      phone: "(312) 555-0145",
      channel: "Phone Call",
      channelClass: "comm-badge-phone",
      channelIcon: "fa-solid fa-phone",
      topic: "Dental Appointment & Make-up Quiz",
      notes: "Mother called regarding excused leave for dental procedure. Scheduled make-up quiz for algebraic equations on Thursday recess.",
      outcome: "Pending Make-up",
      outcomeBadge: "badge-golden"
    }
  ];

  // Default Message Templates
  const DEFAULT_TEMPLATES = [
    {
      id: "tmpl-praise",
      title: "Student Star & Positive Praise Note",
      category: "Celebration",
      badgeClass: "badge-success",
      icon: "fa-solid fa-star",
      text: "Dear {Parent_Name},\n\nI wanted to share a quick positive note regarding {Student_Name}! In class today, they demonstrated exceptional leadership and insightful thinking during our lesson. Their positive attitude makes our classroom community brighter every day.\n\nWarm regards,\n{Teacher_Name}\n{School_Name}"
    },
    {
      id: "tmpl-missing",
      title: "Missing Assignment / Homework Notice",
      category: "Academic Alert",
      badgeClass: "badge-danger",
      icon: "fa-solid fa-triangle-exclamation",
      text: "Dear {Parent_Name},\n\nThis is a friendly reminder that {Student_Name} has an overdue assignment that was due recently. Submitting this work promptly will ensure their grade reflects their true capability. Please let me know if they need any extra guidance!\n\nBest regards,\n{Teacher_Name}\n{School_Name}"
    },
    {
      id: "tmpl-test",
      title: "Upcoming Unit Exam & Study Guide",
      category: "Assessment",
      badgeClass: "badge-teal",
      icon: "fa-solid fa-book-open",
      text: "Dear Parents,\n\nOur class will take the upcoming Unit Assessment next week. Students have received a study guide and practiced key concepts in class. We encourage 20 minutes of daily review over the next few evenings.\n\nThank you for your continuous support at home!\n{Teacher_Name}\n{School_Name}"
    },
    {
      id: "tmpl-ptc",
      title: "Parent-Teacher Conference Invitation",
      category: "Conferences",
      badgeClass: "badge-purple",
      icon: "fa-solid fa-calendar-check",
      text: "Dear {Parent_Name},\n\nI warmly invite you to our Term Parent-Teacher Conference. We will celebrate {Student_Name}'s academic milestones and outline targeted goals for the upcoming term. Please let me know your preferred time slot.\n\nLooking forward to meeting you!\n{Teacher_Name}\n{School_Name}"
    }
  ];

  // Default Conferences
  const DEFAULT_CONFERENCES = [
    {
      id: "ptc-1",
      time: "09:00 AM – 09:15 AM",
      student: "Emma Johnson",
      parent: "Jennifer Johnson (Mother)",
      mode: "In-Person (Room 101)",
      topic: "Advanced STEM Pathways & Math Olympiad",
      status: "Confirmed",
      badgeClass: "badge-success"
    },
    {
      id: "ptc-2",
      time: "09:20 AM – 09:35 AM",
      student: "Audrey Howard",
      parent: "Gregory Howard (Father)",
      mode: "Google Meet (Online)",
      topic: "Math Accommodations & Science Progress",
      status: "Confirmed",
      badgeClass: "badge-teal"
    },
    {
      id: "ptc-3",
      time: "09:40 AM – 09:55 AM",
      student: "Liam Smith",
      parent: "Robert Smith (Father)",
      mode: "In-Person (Room 101)",
      topic: "Morning Attendance & CICO Behavioral Support",
      status: "Confirmed",
      badgeClass: "badge-warning"
    },
    {
      id: "ptc-4",
      time: "10:00 AM – 10:15 AM",
      student: "Available Slot",
      parent: "Open for Booking",
      mode: "Room 101 / Online",
      topic: "General Academic Review",
      status: "Open",
      badgeClass: "badge-default"
    },
    {
      id: "ptc-5",
      time: "10:20 AM – 10:35 AM",
      student: "Caleb Campbell",
      parent: "Lisa Campbell (Mother)",
      mode: "In-Person (Room 101)",
      topic: "504 Plan Health & Testing Accommodations",
      status: "Confirmed",
      badgeClass: "badge-success"
    },
    {
      id: "ptc-6",
      time: "10:40 AM – 10:55 AM",
      student: "Available Slot",
      parent: "Open for Booking",
      mode: "Room 101 / Online",
      topic: "General Academic Review",
      status: "Open",
      badgeClass: "badge-default"
    }
  ];

  // Helper storage functions
  function getData(key, def) {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(def));
      return def;
    }
    try { return JSON.parse(raw); } catch (e) { return def; }
  }

  function saveData(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-circle-info'}"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  function getTeacherProfile() {
    let teacherName = 'Mrs. Sarah Jenkins';
    let schoolName = 'Oakridge Elementary School';
    try {
      const s = JSON.parse(localStorage.getItem('editnook_settings')) || {};
      if (s.teacherFirst || s.teacherLast) {
        teacherName = ((s.teacherTitle || '') + ' ' + (s.teacherFirst || '') + ' ' + (s.teacherLast || '')).trim();
      }
      if (s.schoolName) schoolName = s.schoolName;
    } catch (e) {}
    return { teacherName, schoolName };
  }

  // Master Tab Switcher
  function switchCommTab(tabId) {
    if (!tabId) return;

    // 1. Update Sub-Tabs Bar buttons
    document.querySelectorAll('#commSubTabsBar .ws-tab').forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Update Sidebar sub-items
    document.querySelectorAll('.nav-group[data-group="communication"] .nav-sub-item').forEach(item => {
      if (item.getAttribute('data-target-comm-tab') === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Update Panels visibility
    document.querySelectorAll('.comm-tab-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    const panelMap = {
      'tabCommLog': 'panelCommLog',
      'tabCommTemplates': 'panelCommTemplates',
      'tabCommReports': 'panelCommReports',
      'tabCommConference': 'panelCommConference',
      'tabCommNewsletter': 'panelCommNewsletter'
    };

    const targetPanelId = panelMap[tabId] || tabId;
    const target = document.getElementById(targetPanelId);
    if (target) {
      target.classList.add('active');
    }

    // 4. Panel specific renders
    if (tabId === 'tabCommLog') {
      renderCommLog();
      renderCommStats();
    } else if (tabId === 'tabCommTemplates') {
      renderMessageTemplates();
    } else if (tabId === 'tabCommConference') {
      renderConferences();
    } else if (tabId === 'tabCommReports') {
      syncSchoolNameInComm();
    } else if (tabId === 'tabCommNewsletter') {
      syncSchoolNameInComm();
    }
  }

  // Calculate and render the 4 dynamic stat cards
  function renderCommStats() {
    const logs = getData(COMM_LOGS_KEY, DEFAULT_LOGS);
    const totalEl = document.getElementById('commStatTotalContacts');
    const followUpsEl = document.getElementById('commStatFollowUps');
    const avgResponseEl = document.getElementById('commStatAvgResponse');
    const engagementEl = document.getElementById('commStatEngagement');

    // Total Contacts Logged: baseline + logs
    const totalCount = Math.max(33 + logs.length, logs.length);
    if (totalEl) totalEl.textContent = totalCount;

    // Follow-Ups Pending
    const pendingCount = logs.filter(l => l.outcome === 'Follow-Up Needed' || l.outcome === 'Pending Make-up').length;
    if (followUpsEl) followUpsEl.textContent = pendingCount;

    // Avg Parent Response Time
    if (avgResponseEl) avgResponseEl.textContent = '4.2 hrs';

    // Family Engagement Rate
    const resolvedCount = logs.filter(l => l.outcome === 'Resolved').length;
    const engagementRate = Math.min(100, Math.round(92 + (resolvedCount / (logs.length || 1)) * 6));
    if (engagementEl) engagementEl.textContent = engagementRate + '%';
  }

  // 1. Render Parent Communication Log
  function renderCommLog() {
    const tbody = document.getElementById('commLogTableBody');
    if (!tbody) return;

    const logs = getData(COMM_LOGS_KEY, DEFAULT_LOGS);
    tbody.innerHTML = logs.map(l => {
      const outcomeBadgeClass = l.outcome === 'Resolved' ? 'badge-success' :
        (l.outcome === 'Follow-Up Needed' ? 'badge-warning' :
        (l.outcome === 'Pending Make-up' ? 'badge-golden' : 'badge-default'));

      return `
      <tr>
        <td>
          <strong style="color:var(--text-main); font-size:0.82rem;">${l.date}</strong>
        </td>
        <td>
          <div style="font-weight:700; color:var(--text-main);">${l.student}</div>
          <small style="color:var(--text-muted);">${l.rollNo || 'STU-2025'} • ${l.class || 'Grade 5 – Maple'}</small>
        </td>
        <td>
          <div><strong>${l.guardian}</strong></div>
          <small style="color:var(--color-teal); font-weight:600;">${l.phone}</small>
        </td>
        <td>
          <span class="badge-pill ${l.channelClass || 'comm-badge-whatsapp'}"><i class="${l.channelIcon || 'fa-brands fa-whatsapp'}" style="margin-right:4px;"></i> ${l.channel}</span>
        </td>
        <td>
          <div style="font-weight:600; color:var(--text-main); margin-bottom:2px;">${l.topic}</div>
          <p style="font-size:0.78rem; color:var(--text-muted); margin:0; line-height:1.4;">${l.notes}</p>
        </td>
        <td>
          <span class="badge-pill ${outcomeBadgeClass}" style="cursor:pointer;" title="Click to update outcome / log parent response" onclick="openUpdateOutcomeModal('${l.id}')">
            ${l.outcome} <i class="fa-solid fa-pencil" style="font-size:0.65rem; margin-left:3px; opacity:0.75;"></i>
          </span>
        </td>
        <td style="text-align:right;">
          <div style="display:flex; justify-content:flex-end; gap:6px;">
            <a href="tel:${l.phone}" class="btn-secondary" style="padding:4px 8px; font-size:0.75rem; text-decoration:none;" title="Direct Phone Call to ${l.guardian}">
              <i class="fa-solid fa-phone"></i>
            </a>
            <button class="btn-secondary" style="padding:4px 8px; font-size:0.75rem; color:#128c7e;" title="Open WhatsApp Chat with ${l.guardian}" onclick="openWhatsAppLogChat('${l.phone}', '${l.student}', '${l.topic}')">
              <i class="fa-brands fa-whatsapp"></i>
            </button>
            <button class="btn-secondary" style="padding:4px 8px; font-size:0.75rem;" title="Log Parent Response & Outcome" onclick="openUpdateOutcomeModal('${l.id}')">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
          </div>
        </td>
      </tr>
      `;
    }).join('');

    renderCommStats();
  }

  // 2. Render Message Templates
  function renderMessageTemplates() {
    const container = document.getElementById('commTemplatesContainer');
    if (!container) return;

    const { teacherName, schoolName } = getTeacherProfile();

    container.innerHTML = DEFAULT_TEMPLATES.map(t => {
      const populatedText = t.text
        .replace(/\{Teacher_Name\}/g, teacherName)
        .replace(/\{School_Name\}/g, schoolName)
        .replace(/\{Parent_Name\}/g, 'Respected Parent')
        .replace(/\{Student_Name\}/g, 'your student');

      return `
      <div class="comm-template-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span class="badge-pill ${t.badgeClass}" style="font-size:0.75rem;"><i class="${t.icon}" style="margin-right:4px;"></i>${t.category}</span>
          </div>
          <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-main); margin-bottom:6px;">${t.title}</h4>
          <div class="template-msg-box" style="white-space:pre-line;">${populatedText}</div>
        </div>

        <div style="display:flex; gap:8px; margin-top:14px;">
          <button class="btn-secondary" style="flex:1; justify-content:center; font-size:0.78rem;" onclick="copyTemplateText('${t.id}')">
            <i class="fa-regular fa-copy"></i> Copy Text
          </button>
          <button class="btn-primary" style="flex:1; justify-content:center; font-size:0.78rem; background:#128c7e; border-color:#128c7e;" onclick="sendTemplateViaWhatsApp('${t.id}')">
            <i class="fa-brands fa-whatsapp"></i> Send Note
          </button>
        </div>
      </div>
      `;
    }).join('');
  }

  // Copy Template Helper
  window.copyTemplateText = function (id) {
    const tmpl = DEFAULT_TEMPLATES.find(t => t.id === id);
    if (!tmpl) return;

    const { teacherName, schoolName } = getTeacherProfile();
    const cleanText = tmpl.text
      .replace(/\{Teacher_Name\}/g, teacherName)
      .replace(/\{School_Name\}/g, schoolName);

    navigator.clipboard.writeText(cleanText).then(() => {
      showToast('Template copied to clipboard!', 'success');
    }).catch(() => {
      showToast('Template copied!', 'success');
    });
  };

  // 1-Click WhatsApp Send for Message Templates
  window.sendTemplateViaWhatsApp = function (id) {
    const tmpl = DEFAULT_TEMPLATES.find(t => t.id === id);
    if (!tmpl) return;

    const { teacherName, schoolName } = getTeacherProfile();
    const cleanText = tmpl.text
      .replace(/\{Teacher_Name\}/g, teacherName)
      .replace(/\{School_Name\}/g, schoolName)
      .replace(/\{Parent_Name\}/g, 'Respected Parent')
      .replace(/\{Student_Name\}/g, 'Student');

    const encoded = encodeURIComponent(cleanText);
    const waUrl = 'https://api.whatsapp.com/send?text=' + encoded;
    window.open(waUrl, '_blank');
    showToast('WhatsApp opened with pre-filled message template!', 'success');
  };

  // 1-Click WhatsApp Direct Chat with Guardian
  window.openWhatsAppLogChat = function (phone, studentName, topic) {
    const { teacherName, schoolName } = getTeacherProfile();
    const cleanPhone = (phone || '').replace(/[^0-9]/g, '');
    const greeting = `Hello! This is ${teacherName} from ${schoolName} regarding ${studentName} (${topic}). Please let me know when convenient for a brief discussion. Thank you!`;
    const encoded = encodeURIComponent(greeting);

    const url = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encoded}`
      : `https://api.whatsapp.com/send?text=${encoded}`;

    window.open(url, '_blank');
    showToast('Opening WhatsApp chat with guardian...', 'success');
  };

  // Open Update Outcome & Log Parent Response Modal
  window.openUpdateOutcomeModal = function (logId) {
    const logs = getData(COMM_LOGS_KEY, DEFAULT_LOGS);
    const item = logs.find(l => l.id === logId);
    if (!item) return;

    const modal = document.getElementById('updateOutcomeModal');
    if (!modal) return;

    document.getElementById('editOutcomeLogId').value = item.id;
    document.getElementById('editOutcomeStudent').textContent = item.student + ' (' + (item.class || 'Grade 5 – Maple') + ')';
    document.getElementById('editOutcomeGuardian').textContent = 'Guardian: ' + item.guardian + ' • ' + item.phone;
    document.getElementById('editOutcomeTopic').textContent = 'Topic: ' + item.topic;
    document.getElementById('editOutcomeStatus').value = item.outcome;
    document.getElementById('editOutcomeNewNotes').value = '';

    modal.classList.add('active');
  };

  window.closeUpdateOutcomeModal = function () {
    const modal = document.getElementById('updateOutcomeModal');
    if (modal) modal.classList.remove('active');
  };

  // Save Outcome Update & Parent Response Notes
  window.saveOutcomeUpdate = function (e) {
    if (e && e.preventDefault) e.preventDefault();

    const logId = document.getElementById('editOutcomeLogId').value;
    const newStatus = document.getElementById('editOutcomeStatus').value;
    const extraNotes = document.getElementById('editOutcomeNewNotes').value.trim();

    const logs = getData(COMM_LOGS_KEY, DEFAULT_LOGS);
    const idx = logs.findIndex(l => l.id === logId);
    if (idx !== -1) {
      logs[idx].outcome = newStatus;
      logs[idx].outcomeBadge = newStatus === 'Resolved' ? 'badge-success' :
        (newStatus === 'Follow-Up Needed' ? 'badge-warning' :
        (newStatus === 'Pending Make-up' ? 'badge-golden' : 'badge-default'));

      if (extraNotes) {
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        logs[idx].notes += ` [Response at ${timeNow}: ${extraNotes}]`;
      }

      saveData(COMM_LOGS_KEY, logs);
      closeUpdateOutcomeModal();
      renderCommLog();
      renderCommStats();
      showToast(`Outcome updated to "${newStatus}" and response recorded!`, 'success');
    }
  };

  // 3. Render Conferences
  function renderConferences() {
    const grid = document.getElementById('ptcSlotsGrid');
    if (!grid) return;

    const slots = getData(CONFERENCES_KEY, DEFAULT_CONFERENCES);
    grid.innerHTML = slots.map(s => `
      <div class="ptc-slot-card ${s.status === 'Confirmed' ? 'booked' : 'open'}">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <strong style="font-size:0.9rem; color:var(--text-main);"><i class="fa-regular fa-clock" style="color:var(--color-teal); margin-right:4px;"></i> ${s.time}</strong>
          <span class="badge-pill ${s.badgeClass}">${s.status}</span>
        </div>

        <div style="margin-bottom:8px;">
          <div style="font-weight:700; font-size:0.92rem; color:var(--text-main);">${s.student}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">${s.parent}</div>
        </div>

        <div style="font-size:0.78rem; color:var(--text-main); background:var(--bg-card-subtle); padding:6px 10px; border-radius:6px; border:1px solid var(--border-subtle); margin-bottom:12px;">
          <i class="fa-solid fa-location-dot" style="color:var(--color-teal); margin-right:4px;"></i> ${s.mode}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-subtle); padding-top:10px;">
          <small style="color:var(--text-muted); font-size:0.75rem;"><i class="fa-solid fa-comment-dots"></i> ${s.topic.substring(0, 24)}...</small>
          <button class="btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="showToast('Slot booking updated!', 'info')">
            ${s.status === 'Confirmed' ? 'Edit Booking' : '+ Reserve Slot'}
          </button>
        </div>
      </div>
    `).join('');
  }

  // 4. Synchronize School Name & Teacher in Communication views
  let activeCommStudent = null;

  function getAllCommStudents() {
    const raw = localStorage.getItem('editnook_teacher_os_students');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return [
      { id: "stu-1", rollNo: "STU-2025-001", name: "Emma Johnson", class: "Grade 5 – Maple", attendance: 98, grade: "A+ (97%)", parent: "Jennifer Johnson", phone: "(312) 555-0142" },
      { id: "stu-2", rollNo: "STU-2025-002", name: "Liam Smith", class: "Grade 5 – Maple", attendance: 94, grade: "A (91%)", parent: "Robert Smith", phone: "(312) 555-0143" },
      { id: "stu-3", rollNo: "STU-2025-003", name: "Olivia Davis", class: "Grade 5 – Maple", attendance: 96, grade: "A+ (95%)", parent: "Michael Davis", phone: "(312) 555-0144" },
      { id: "stu-4", rollNo: "STU-2025-004", name: "Noah Williams", class: "Grade 5 – Maple", attendance: 88, grade: "B+ (84%)", parent: "Sarah Williams", phone: "(312) 555-0145" },
      { id: "stu-5", rollNo: "STU-2025-005", name: "Sophia Martinez", class: "Grade 5 – Maple", attendance: 82, grade: "C+ (72%)", parent: "Carlos Martinez", phone: "(312) 555-0146" },
      { id: "stu-6", rollNo: "STU-2025-006", name: "Lucas Brown", class: "Grade 5 – Maple", attendance: 95, grade: "A (90%)", parent: "David Brown", phone: "(312) 555-0147" },
      { id: "stu-7", rollNo: "STU-2025-007", name: "Ava Wilson", class: "Grade 5 – Maple", attendance: 99, grade: "A+ (99%)", parent: "Amanda Wilson", phone: "(312) 555-0148" },
      { id: "stu-8", rollNo: "STU-2025-008", name: "Mason Taylor", class: "Grade 5 – Maple", attendance: 89, grade: "B (81%)", parent: "Christopher Taylor", phone: "(312) 555-0149" },
      { id: "stu-9", rollNo: "STU-2025-009", name: "Isabella Anderson", class: "Grade 5 – Maple", attendance: 92, grade: "A- (88%)", parent: "Jessica Anderson", phone: "(312) 555-0150" }
    ];
  }

  function initCommSnapshotDropdown() {
    const select = document.getElementById('commSnapshotStudentSelect');
    if (!select) return;

    const students = getAllCommStudents();
    select.innerHTML = students.map(s => `
      <option value="${s.id}">${s.name} (${s.class} • ${s.rollNo})</option>
    `).join('');

    if (!activeCommStudent && students.length > 0) {
      window.handleCommStudentChange(students[0].id);
    }
  }

  window.handleCommStudentChange = function (studentId) {
    const students = getAllCommStudents();
    const st = students.find(s => s.id === studentId) || students[0];
    if (!st) return;
    activeCommStudent = st;

    const nameEl = document.getElementById('commSnapStudentName');
    if (nameEl) nameEl.textContent = st.name;

    const guardianEl = document.getElementById('commSnapGuardianInfo');
    if (guardianEl) guardianEl.textContent = `Guardian: ${st.parent || 'Parent/Guardian'} • Contact: ${st.phone || '(555) 000-0000'}`;

    const sublineEl = document.getElementById('commSnapClassSubline');
    if (sublineEl) sublineEl.textContent = `Bi-Weekly Parent Snapshot • Room 101 • ${st.class || 'Grade 5 Maple'}`;

    const standingGradeEl = document.getElementById('commSnapStandingGrade');
    const statsEl = document.getElementById('commSnapStats');

    // Extract letter grade (e.g. "A+" from "A+ (97%)")
    let letter = 'A';
    if (st.grade) {
      const match = st.grade.match(/^([A-DF][+\-]?)/);
      if (match) letter = match[1];
    }
    if (standingGradeEl) standingGradeEl.textContent = letter;
    if (statsEl) statsEl.textContent = `${st.grade || '90% Average'} • ${st.attendance || 95}% Attendance`;

    const strengthsEl = document.getElementById('commSnapStrengthsList');
    const goalsEl = document.getElementById('commSnapGoalsList');
    const noteEl = document.getElementById('commSnapPersonalNote');

    if (letter.startsWith('A')) {
      if (strengthsEl) {
        strengthsEl.innerHTML = `
          <li>Mastered current module competencies and linear algebra proofs.</li>
          <li>Kind and encouraging peer tutor during group work.</li>
          <li>Always turns in homework neatly and on time.</li>
        `;
      }
      if (goalsEl) {
        goalsEl.innerHTML = `
          <li>Prepare STEM Fair research abstract and presentation.</li>
          <li>Explore multi-step rational fractions extension problems.</li>
        `;
      }
      if (noteEl) {
        noteEl.textContent = `${st.name.split(' ')[0]} is an absolute joy to teach. Her curiosity and enthusiasm set a wonderful tone for the entire class. Thank you for your continued partnership at home!`;
      }
    } else if (letter.startsWith('B')) {
      if (strengthsEl) {
        strengthsEl.innerHTML = `
          <li>Consistent classroom participation and great collaborative spirit.</li>
          <li>Shows steady improvement in lab experiments and quizzes.</li>
          <li>Active engagement in daily classroom discussions.</li>
        `;
      }
      if (goalsEl) {
        goalsEl.innerHTML = `
          <li>Refine algebraic step-by-step documentation in written tests.</li>
          <li>Target 100% homework submission consistency.</li>
        `;
      }
      if (noteEl) {
        noteEl.textContent = `${st.name.split(' ')[0]} is making strong, steady progress. With continued focus, higher mastery is well within reach!`;
      }
    } else {
      if (strengthsEl) {
        strengthsEl.innerHTML = `
          <li>Great curiosity and effort during hands-on activities.</li>
          <li>Respectful and cooperative with peers and teachers.</li>
          <li>Responsive to guided one-on-one instructional support.</li>
        `;
      }
      if (goalsEl) {
        goalsEl.innerHTML = `
          <li>Review daily vocabulary and math concept flashcards at home.</li>
          <li>Attend weekly 15-minute recess check-in review sessions.</li>
        `;
      }
      if (noteEl) {
        noteEl.textContent = `${st.name.split(' ')[0]} shows genuine determination. With our joint school-home encouragement, their confidence and scores will continue to grow!`;
      }
    }
  };

  function syncSchoolNameInComm() {
    const { teacherName, schoolName } = getTeacherProfile();
    const schUpper = schoolName.toUpperCase();

    const snapSch = document.getElementById('commSnapSchoolName');
    if (snapSch) snapSch.textContent = schUpper;

    const snapTeacher = document.getElementById('commSnapTeacherName');
    if (snapTeacher) snapTeacher.textContent = teacherName;

    const snapSign = document.getElementById('commSnapTeacherSign');
    if (snapSign) snapSign.textContent = teacherName;

    const newsSch = document.getElementById('commNewsletterSchoolMeta');
    if (newsSch) newsSch.textContent = `${schoolName} • ${teacherName} • Fall Term • Nov 2025`;

    const ftSlipSch = document.getElementById('ftSlipSchoolName');
    if (ftSlipSch) ftSlipSch.textContent = schUpper;

    initCommSnapshotDropdown();
  }

  // 1-Click WhatsApp for Parent Progress Slip
  window.openWhatsAppProgressSlip = function () {
    const { teacherName, schoolName } = getTeacherProfile();
    const st = activeCommStudent || getAllCommStudents()[0];

    const cleanPhone = (st.phone || '').replace(/[^0-9]/g, '');
    const text = `*${schoolName.toUpperCase()} - ACADEMIC PROGRESS SNAPSHOT*\n` +
      `Student: ${st.name} (${st.class || 'Grade 5 Maple'})\n` +
      `Standing: ${st.grade || 'A+ (97%)'} • ${st.attendance || 98}% Attendance\n` +
      `Classroom Conduct: Exemplary & Highly Collaborative\n` +
      `Teacher: ${teacherName}\n\n` +
      `Thank you for your active partnership in ${st.name.split(' ')[0]}'s learning!`;

    const phoneParam = cleanPhone ? `phone=${cleanPhone}&` : '';
    const url = `https://api.whatsapp.com/send?${phoneParam}text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    showToast(`Opening WhatsApp for ${st.name}'s guardian!`, 'success');
  };

  // Isolated Print for Parent Progress Slip
  window.printProgressSlip = function () {
    syncSchoolNameInComm();
    document.body.classList.add('print-only-progress-slip');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('print-only-progress-slip');
    }, 1200);
  };

  // Isolated Print for Classroom Newsletter
  window.printNewsletterCard = function () {
    syncSchoolNameInComm();
    document.body.classList.add('print-only-newsletter');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('print-only-newsletter');
    }, 1200);
  };

  // Field Trip Consent Slip Modal & Isolated PDF Print
  window.downloadPermissionSlip = function () {
    syncSchoolNameInComm();
    const modal = document.getElementById('fieldTripSlipModal');
    if (modal) {
      modal.classList.add('active');
    }
  };

  window.closeFieldTripSlipModal = function () {
    const modal = document.getElementById('fieldTripSlipModal');
    if (modal) modal.classList.remove('active');
  };

  window.printFieldTripSlip = function () {
    syncSchoolNameInComm();
    document.body.classList.add('print-only-field-trip');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('print-only-field-trip');
    }, 1200);
  };

  // SPA Route Switcher
  function handleRoute() {
    const rawHash = window.location.hash || '#dashboard';
    const cleanHash = rawHash.replace('#', '').split('/')[0];

    const commView = document.getElementById('communicationView');
    const toolsView = document.getElementById('classroomToolsView');
    const resView = document.getElementById('resourcesAdminView');
    const proView = document.getElementById('professionalWellbeingView');
    const setView = document.getElementById('settingsView');
    const bkView = document.getElementById('backupRestoreView');
    const hlpView = document.getElementById('helpSupportView');
    const attView = document.getElementById('attendanceBehaviorView');
    const assessView = document.getElementById('assessmentGradingView');
    const planView = document.getElementById('planningView');
    const classesView = document.getElementById('classesStudentsView');
    const schoolView = document.getElementById('schoolSetupView');
    const dashboardView = document.getElementById('dashboardView');
    const placeholderPage = document.getElementById('placeholderPage');

    if (!commView) return;

    if (cleanHash === 'communication') {
      commView.style.display = 'block';
      if (toolsView) toolsView.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (proView) proView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (bkView) bkView.style.display = 'none';
      if (hlpView) hlpView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (classesView) classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (dashboardView) dashboardView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');

      // Expand Communication accordion in sidebar
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'communication') g.classList.add('open');
        else g.classList.remove('open');
      });

      // Find active tab or default to tabCommLog
      const activeBtn = document.querySelector('#commSubTabsBar .ws-tab.active');
      const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabCommLog';
      switchCommTab(activeTabId);
      syncSchoolNameInComm();
    } else {
      commView.style.display = 'none';
    }
  }

  // Initialize
  function init() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Sub-Tabs Bar clicks
    document.querySelectorAll('#commSubTabsBar .ws-tab').forEach(btn => {
      btn.addEventListener('click', function () {
        const tabId = this.getAttribute('data-tab');
        switchCommTab(tabId);
      });
    });

    // Sidebar linking to specific communication tabs
    document.querySelectorAll('.nav-sub-item[data-target-comm-tab]').forEach(item => {
      item.addEventListener('click', function (e) {
        window.location.hash = '#communication';
        const targetTab = this.getAttribute('data-target-comm-tab');
        if (targetTab) {
          switchCommTab(targetTab);
        }
      });
    });

    // Form submission for new parent log
    const form = document.getElementById('logParentCommForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const student = document.getElementById('newCommStudent').value;
        const guardian = document.getElementById('newCommGuardian').value.trim() || 'Parent / Guardian';
        const phone = document.getElementById('newCommPhone').value.trim() || '(555) 000-0000';
        const channel = document.getElementById('newCommChannel').value;
        const topic = document.getElementById('newCommTopic').value.trim();
        const notes = document.getElementById('newCommNotes').value.trim();
        const outcome = document.getElementById('newCommOutcome').value;

        const newLog = {
          id: "log-" + Date.now(),
          date: "Just Now",
          student,
          rollNo: "STU-2025",
          class: "Grade 5 – Maple",
          guardian,
          phone,
          channel,
          channelClass: channel === 'WhatsApp' ? 'comm-badge-whatsapp' : (channel === 'Phone Call' ? 'comm-badge-phone' : 'comm-badge-email'),
          channelIcon: channel === 'WhatsApp' ? 'fa-brands fa-whatsapp' : (channel === 'Phone Call' ? 'fa-solid fa-phone' : 'fa-regular fa-envelope'),
          topic,
          notes,
          outcome,
          outcomeBadge: outcome === 'Resolved' ? 'badge-success' : 'badge-warning'
        };

        const logs = getData(COMM_LOGS_KEY, DEFAULT_LOGS);
        logs.unshift(newLog);
        saveData(COMM_LOGS_KEY, logs);

        form.reset();
        document.getElementById('logParentCommModal')?.classList.remove('active');
        renderCommLog();
        renderCommStats();
        showToast('Parent communication successfully logged!', 'success');
      });
    }

    syncSchoolNameInComm();
  }

  // Expose global methods
  window.switchCommTab = switchCommTab;
  window.renderCommLog = renderCommLog;
  window.renderCommStats = renderCommStats;
  window.renderMessageTemplates = renderMessageTemplates;
  window.renderConferences = renderConferences;
  window.syncSchoolNameInComm = syncSchoolNameInComm;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* === FILE: classroom-tools.js === */
/**
 * EditNook Teacher OS - Classroom Tools Suite
 * Interactive Countdown Timer, Reading Stopwatch, Transition Presets,
 * Fair Random Student Picker & Smart Group Generator,
 * House/Team Scoreboard & Pedagogical Activity Banks
 */

(function () {
  // Storage Keys
  const TOOLS_TEAMS_KEY = 'editnook_teacher_os_tools_teams';
  const TOOLS_ACTIVITIES_KEY = 'editnook_teacher_os_tools_activities';
  const TOOLS_JOBS_KEY = 'editnook_teacher_os_tools_jobs';

  // Grade 5 Maple (24 Students) & Grade 6 Oak (22 Students)
  const ROSTERS = {
    grade5: [
      "Emma Johnson", "Liam Smith", "Olivia Davis", "Noah Williams", "Sophia Martinez",
      "Lucas Brown", "Ava Wilson", "Mason Taylor", "Isabella Anderson", "Ethan Thomas",
      "Harper Jackson", "Alexander White", "Charlotte Harris", "James Martin", "Mia Thompson",
      "Benjamin Clark", "Amelia Lewis", "Lucas Walker", "Evelyn Robinson", "Henry Young"
    ],
    grade6: [
      "Oliver Hall", "Abigail Allen", "Elijah King", "Emily Wright", "William Scott",
      "Elizabeth Green", "Jackson Adams", "Avery Baker", "Samuel Nelson", "Ella Carter",
      "Scarlett Mitchell", "Jack Perez", "Grace Roberts", "Aiden Turner", "Chloe Phillips",
      "Caleb Campbell", "Victoria Parker", "Owen Evans", "Penelope Edwards", "Wyatt Collins"
    ]
  };

  // Default Teams / Houses
  const DEFAULT_TEAMS = [
    {
      id: "dragons",
      name: "Emerald Dragons",
      points: 175,
      color: "#10b981",
      badgeClass: "badge-success",
      rankBadge: "🏆 1st Place",
      icon: "fa-dragon",
      motto: "Curiosity & Scientific Discovery"
    },
    {
      id: "lions",
      name: "Golden Lions",
      points: 160,
      color: "#f59e0b",
      badgeClass: "badge-golden",
      rankBadge: "🥈 2nd Place",
      icon: "fa-shield-cat",
      motto: "Courage & Peer Kindness"
    },
    {
      id: "falcons",
      name: "Blue Falcons",
      points: 145,
      color: "#0284c7",
      badgeClass: "badge-teal",
      rankBadge: "🥉 3rd Place",
      icon: "fa-feather-pointed",
      motto: "Precision & Academic Focus"
    },
    {
      id: "phoenix",
      name: "Crimson Phoenix",
      points: 135,
      color: "#f43f5e",
      badgeClass: "badge-danger",
      rankBadge: "4th Place",
      icon: "fa-fire",
      motto: "Resilience & Steady Growth"
    }
  ];

  // Default Activity Banks
  const DEFAULT_ACTIVITIES = [
    {
      id: "act-1",
      type: "donow",
      typeName: "⚡ Do-Now Warmup",
      typeBadge: "badge-warning",
      subject: "Mathematics",
      title: "Consecutive Prime Number Sprint",
      duration: "5 min",
      prompt: "Mental Math Sprint: Find three consecutive prime numbers whose sum equals 31. Explain your strategy in your math reflection journal.",
      grade: "Grade 5"
    },
    {
      id: "act-2",
      type: "donow",
      typeName: "⚡ Do-Now Warmup",
      typeBadge: "badge-warning",
      subject: "Science & Lab",
      title: "Stomata & Plant Transpiration Observation",
      duration: "5 min",
      prompt: "Look closely at the leaf diagram on the board. Hypothesize why stomata close during periods of severe drought and high heat.",
      grade: "Grade 5"
    },
    {
      id: "act-3",
      type: "exit",
      typeName: "🎟️ Exit Ticket",
      typeBadge: "badge-teal",
      subject: "Formative Assessment",
      title: "3-2-1 Reflection Ticket",
      duration: "3 min",
      prompt: "On your index slip write: 3 key concepts you understood today, 2 questions you want to ask tomorrow, and 1 real-world application.",
      grade: "All Subjects"
    },
    {
      id: "act-4",
      type: "exit",
      typeName: "🎟️ Exit Ticket",
      typeBadge: "badge-teal",
      subject: "Mathematics",
      title: "Fist-to-Five Confidence Check",
      duration: "2 min",
      prompt: "Rate your confidence on dividing mixed fractions from 1 (need guidance) to 5 (can teach a peer). Write 1 justification sentence.",
      grade: "Grade 5 Math"
    },
    {
      id: "act-5",
      type: "finisher",
      typeName: "🚀 Early Finisher",
      typeBadge: "badge-purple",
      subject: "Language Arts",
      title: "Author's Alternate Ending Twist",
      duration: "15 min",
      prompt: "Rewrite the final paragraph of today's reading passage from the perspective of the antagonist. How does the moral lesson change?",
      grade: "Grade 5 ELA"
    },
    {
      id: "act-6",
      type: "finisher",
      typeName: "🚀 Early Finisher",
      typeBadge: "badge-purple",
      subject: "STEM & Logic",
      title: "Coordinate Logic Challenge",
      duration: "10 min",
      prompt: "Design a 4x4 coordinate grid on scratch paper with 3 hidden obstacles. Write directional clues for your peer to solve during station swap.",
      grade: "STEM Lab"
    }
  ];

  // Default Classroom Jobs
  const DEFAULT_JOBS = [
    { id: "job-1", duty: "Line Leader & Escort", task: "Leads class safely to assemblies, cafeteria, and recess escort.", student: "Liam Smith" },
    { id: "job-2", duty: "Tech & Projector Monitor", task: "Turns on projector, checks HDMI cable, charges digital tablets.", student: "Emma Johnson" },
    { id: "job-3", duty: "Paper & Materials Captain", task: "Distributes worksheets, collects rubrics, manages colored markers.", student: "Lucas Brown" },
    { id: "job-4", duty: "Board & Sanitation Specialist", task: "Wipes whiteboard at period end, sanitizes desk surfaces.", student: "Mason Taylor" },
    { id: "job-5", duty: "Lab Kit & Science Steward", task: "Checks microscope lenses, inventories safety goggles.", student: "Noah Williams" },
    { id: "job-6", duty: "Library Corner Organizer", task: "Returns returned books to correct genre bins, keeps reading rug tidy.", student: "Olivia Davis" },
    { id: "job-7", duty: "Classroom Plant & Light Caretaker", task: "Waters classroom succulents on Monday/Thursday, turns off lights.", student: "Ava Wilson" }
  ];

  // In-memory runtime state
  let currentTimerSeconds = 600;
  let totalTimerSeconds = 600;
  let timerInterval = null;
  let timerRunning = false;
  let timerSound = true;

  // Stopwatch state
  let swStartTime = 0;
  let swElapsedTime = 0;
  let swInterval = null;
  let swRunning = false;
  let swLapCount = 2;

  // Random picker state
  let pickerPool = [...ROSTERS.grade5];
  let pickedList = [];

  // Audio synthesis helper (Safe Web Audio API, no external MP3 dependencies)
  function playAudioTone(freq1 = 587.33, freq2 = 880, duration = 0.35) {
    if (!timerSound) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq1, ctx.currentTime);
      osc2.frequency.setValueAtTime(freq2, ctx.currentTime);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + duration);
      osc2.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  // Toast notification helper
  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-circle-info'}"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Helper storage functions
  function getData(key, def) {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(def));
      return def;
    }
    try { return JSON.parse(raw); } catch (e) { return def; }
  }

  function saveData(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  // ==========================================
  // MASTER TAB SWITCHER
  // ==========================================
  function switchToolsTab(tabId) {
    if (!tabId) return;

    // 1. Update Subtabs bar buttons
    document.querySelectorAll('#toolsSubTabsBar .ws-tab').forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Update Sidebar sub-items (Strict match only)
    document.querySelectorAll('.nav-group[data-group="classroom-tools"] .nav-sub-item').forEach(item => {
      if (item.getAttribute('data-target-tools-tab') === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Update Panels visibility
    document.querySelectorAll('.tools-tab-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    const panelMap = {
      'tabToolsTimer': 'panelToolsTimer',
      'tabToolsPicker': 'panelToolsPicker',
      'tabToolsPoints': 'panelToolsPoints',
      'tabToolsNoiseMeter': 'panelToolsNoiseMeter',
      'tabToolsActivityBanks': 'panelToolsActivityBanks'
    };

    const targetPanelId = panelMap[tabId] || tabId;
    const target = document.getElementById(targetPanelId);
    if (target) {
      target.classList.add('active');
    }

    // 4. Trigger specific renders
    if (tabId === 'tabToolsPoints') renderTeamScoreboard();
    else if (tabId === 'tabToolsNoiseMeter') {
      if (typeof window.initNoiseMeterUI === 'function') window.initNoiseMeterUI();
    }
    else if (tabId === 'tabToolsActivityBanks') {
      renderActivityPrompts('all');
      renderClassJobs();
    }
  }

  // ==========================================
  // 1. TIMER & STOPWATCH ENGINE
  // ==========================================
  function formatTimeDigits(totalSecs) {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function updateTimerUI() {
    const display = document.getElementById('timerDisplay');
    const fill = document.getElementById('timerProgressFill');
    if (display) display.textContent = formatTimeDigits(currentTimerSeconds);
    if (fill && totalTimerSeconds > 0) {
      const pct = Math.max(0, Math.min(100, (currentTimerSeconds / totalTimerSeconds) * 100));
      fill.style.width = pct + '%';
      if (pct < 15) {
        fill.style.background = 'linear-gradient(90deg, #ef4444, #f59e0b)';
      } else {
        fill.style.background = 'linear-gradient(90deg, #14b8a6, #f59e0b)';
      }
    }
  }

  window.toggleTimerStartPause = function () {
    const btnIcon = document.getElementById('timerPlayIcon');
    const btnText = document.getElementById('timerStartBtnText');
    const startBtn = document.getElementById('btnTimerStartPause');

    if (timerRunning) {
      // Pause
      clearInterval(timerInterval);
      timerRunning = false;
      if (btnIcon) btnIcon.className = 'fa-solid fa-play';
      if (btnText) btnText.textContent = 'Resume Timer';
      if (startBtn) {
        startBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        startBtn.style.borderColor = '#059669';
      }
    } else {
      // Start
      if (currentTimerSeconds <= 0) currentTimerSeconds = totalTimerSeconds || 300;
      timerRunning = true;
      if (btnIcon) btnIcon.className = 'fa-solid fa-pause';
      if (btnText) btnText.textContent = 'Pause Timer';
      if (startBtn) {
        startBtn.style.background = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
        startBtn.style.borderColor = '#d97706';
      }

      timerInterval = setInterval(() => {
        if (currentTimerSeconds > 0) {
          currentTimerSeconds--;
          updateTimerUI();
          if (currentTimerSeconds === 0) {
            clearInterval(timerInterval);
            timerRunning = false;
            if (btnIcon) btnIcon.className = 'fa-solid fa-play';
            if (btnText) btnText.textContent = 'Start Timer';
            playAudioTone(523.25, 659.25, 0.7); // High cheerful chime
            showToast('⏰ Time is up! Classroom attention please.', 'info');
          }
        }
      }, 1000);
    }
  };

  window.resetTimer = function () {
    clearInterval(timerInterval);
    timerRunning = false;
    currentTimerSeconds = totalTimerSeconds;
    const btnIcon = document.getElementById('timerPlayIcon');
    const btnText = document.getElementById('timerStartBtnText');
    const startBtn = document.getElementById('btnTimerStartPause');
    if (btnIcon) btnIcon.className = 'fa-solid fa-play';
    if (btnText) btnText.textContent = 'Start Timer';
    if (startBtn) {
      startBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
      startBtn.style.borderColor = '#059669';
    }
    updateTimerUI();
  };

  window.setTimerPreset = function (seconds, label) {
    clearInterval(timerInterval);
    timerRunning = false;
    totalTimerSeconds = seconds;
    currentTimerSeconds = seconds;
    const labelEl = document.getElementById('timerTaskLabel');
    if (labelEl && label) labelEl.textContent = label;
    const btnIcon = document.getElementById('timerPlayIcon');
    const btnText = document.getElementById('timerStartBtnText');
    if (btnIcon) btnIcon.className = 'fa-solid fa-play';
    if (btnText) btnText.textContent = 'Start Timer';
    updateTimerUI();
  };

  window.adjustTimerSeconds = function (delta) {
    currentTimerSeconds = Math.max(10, currentTimerSeconds + delta);
    if (currentTimerSeconds > totalTimerSeconds) {
      totalTimerSeconds = currentTimerSeconds;
    }
    updateTimerUI();
  };

  window.switchTimerSubMode = function (mode) {
    const subCountdown = document.getElementById('timerSubCountdown');
    const subStopwatch = document.getElementById('timerSubStopwatch');
    const subTransitions = document.getElementById('timerSubTransitions');

    document.getElementById('btnTimerModeCountdown')?.classList.remove('active');
    document.getElementById('btnTimerModeStopwatch')?.classList.remove('active');
    document.getElementById('btnTimerModeTransitions')?.classList.remove('active');

    if (mode === 'countdown') {
      if (subCountdown) subCountdown.style.display = 'block';
      if (subStopwatch) subStopwatch.style.display = 'none';
      if (subTransitions) subTransitions.style.display = 'none';
      document.getElementById('btnTimerModeCountdown')?.classList.add('active');
    } else if (mode === 'stopwatch') {
      if (subCountdown) subCountdown.style.display = 'none';
      if (subStopwatch) subStopwatch.style.display = 'block';
      if (subTransitions) subTransitions.style.display = 'none';
      document.getElementById('btnTimerModeStopwatch')?.classList.add('active');
    } else if (mode === 'transitions') {
      if (subCountdown) subCountdown.style.display = 'none';
      if (subStopwatch) subStopwatch.style.display = 'none';
      if (subTransitions) subTransitions.style.display = 'block';
      document.getElementById('btnTimerModeTransitions')?.classList.add('active');
    }
  };

  window.toggleTimerSound = function () {
    timerSound = !timerSound;
    const icon = document.getElementById('soundIcon');
    const status = document.getElementById('soundStatusText');
    if (icon) icon.className = timerSound ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    if (status) status.textContent = timerSound ? 'ON' : 'MUTED';
    showToast(timerSound ? 'Sound alerts enabled' : 'Sound alerts muted', 'info');
  };

  window.toggleFullscreenTimer = function () {
    const el = document.getElementById('panelToolsTimer');
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // Stopwatch Logic
  function formatStopwatchDigits(ms) {
    const totalSecs = Math.floor(ms / 1000);
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    const frac = Math.floor((ms % 1000) / 10);
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}.${frac < 10 ? '0' : ''}${frac}`;
  }

  window.toggleStopwatch = function () {
    const btnIcon = document.getElementById('swPlayIcon');
    const btnText = document.getElementById('swStartBtnText');

    if (swRunning) {
      // Pause
      clearInterval(swInterval);
      swRunning = false;
      if (btnIcon) btnIcon.className = 'fa-solid fa-play';
      if (btnText) btnText.textContent = 'Resume Stopwatch';
    } else {
      // Start
      swStartTime = Date.now() - swElapsedTime;
      swRunning = true;
      if (btnIcon) btnIcon.className = 'fa-solid fa-pause';
      if (btnText) btnText.textContent = 'Pause Stopwatch';

      swInterval = setInterval(() => {
        swElapsedTime = Date.now() - swStartTime;
        const display = document.getElementById('stopwatchDisplay');
        if (display) display.textContent = formatStopwatchDigits(swElapsedTime);
      }, 30);
    }
  };

  window.resetStopwatch = function () {
    clearInterval(swInterval);
    swRunning = false;
    swElapsedTime = 0;
    const display = document.getElementById('stopwatchDisplay');
    const btnIcon = document.getElementById('swPlayIcon');
    const btnText = document.getElementById('swStartBtnText');
    if (display) display.textContent = '00:00.00';
    if (btnIcon) btnIcon.className = 'fa-solid fa-play';
    if (btnText) btnText.textContent = 'Start Stopwatch';
  };

  window.recordStopwatchLap = function () {
    const tbody = document.getElementById('stopwatchLapsBody');
    if (!tbody) return;
    swLapCount++;
    const formatted = formatStopwatchDigits(swElapsedTime || 0);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>Split ${swLapCount}</strong></td>
      <td>Student Reading Check #${swLapCount}</td>
      <td><strong>${formatted}</strong></td>
      <td><span class="badge-pill badge-teal">Timed</span></td>
    `;
    tbody.prepend(tr);
    playAudioTone(784, 987.77, 0.15);
    showToast(`Recorded Split ${swLapCount}: ${formatted}`, 'success');
  };

  // ==========================================
  // 2. RANDOM PICKER & GROUP GENERATOR
  // ==========================================
  window.switchPickerSubMode = function (sub) {
    const subSingle = document.getElementById('pickerSubSingle');
    const subGroups = document.getElementById('pickerSubGroups');
    document.getElementById('btnPickerModeSingle')?.classList.remove('active');
    document.getElementById('btnPickerModeGroups')?.classList.remove('active');

    if (sub === 'single') {
      if (subSingle) subSingle.style.display = 'block';
      if (subGroups) subGroups.style.display = 'none';
      document.getElementById('btnPickerModeSingle')?.classList.add('active');
    } else {
      if (subSingle) subSingle.style.display = 'none';
      if (subGroups) subGroups.style.display = 'block';
      document.getElementById('btnPickerModeGroups')?.classList.add('active');
      generateClassGroups(); // Generate default view
    }
  };

  window.onToolsClassChange = function () {
    const sel = document.getElementById('toolsClassSelect')?.value || 'grade5';
    pickerPool = [...(ROSTERS[sel] || ROSTERS.grade5)];
    pickedList = [];
    updatePickerStatusUI();
    const nameEl = document.getElementById('pickerStudentName');
    if (nameEl) nameEl.textContent = 'Ready to Pick!';
  };

  function updatePickerStatusUI() {
    const sel = document.getElementById('toolsClassSelect')?.value || 'grade5';
    const total = (ROSTERS[sel] || ROSTERS.grade5).length;
    const pickedCountEl = document.getElementById('pickedCount');
    const totalCountEl = document.getElementById('poolTotalCount');
    if (pickedCountEl) pickedCountEl.textContent = pickedList.length;
    if (totalCountEl) totalCountEl.textContent = total;

    const container = document.getElementById('pickerHistoryChips');
    if (!container) return;

    if (pickedList.length === 0) {
      container.innerHTML = `<span style="font-size:0.8rem; color:var(--text-muted); font-style:italic;">No students called yet in this session.</span>`;
    } else {
      container.innerHTML = pickedList.map(name => `
        <span class="badge-pill badge-teal" style="font-size:0.78rem; display:inline-flex; align-items:center; gap:4px;">
          <i class="fa-solid fa-check"></i> ${name}
        </span>
      `).join('');
    }
  }

  window.pickRandomStudent = function () {
    const sel = document.getElementById('toolsClassSelect')?.value || 'grade5';
    const allStudents = ROSTERS[sel] || ROSTERS.grade5;
    const excludePicked = document.getElementById('chkExcludePicked')?.checked ?? true;

    let available = allStudents;
    if (excludePicked) {
      available = allStudents.filter(s => !pickedList.includes(s));
    }

    if (available.length === 0) {
      showToast('All students have been called! Resetting pool.', 'info');
      pickedList = [];
      available = allStudents;
    }

    const btn = document.getElementById('btnSpinPicker');
    const nameEl = document.getElementById('pickerStudentName');
    const subEl = document.getElementById('pickerStudentSubtitle');
    if (btn) btn.disabled = true;

    let counter = 0;
    const interval = setInterval(() => {
      counter++;
      const randIdx = Math.floor(Math.random() * allStudents.length);
      if (nameEl) {
        nameEl.textContent = allStudents[randIdx];
        nameEl.classList.remove('pop');
      }
      playAudioTone(400 + (counter * 25), 600, 0.05);

      if (counter >= 16) {
        clearInterval(interval);
        const finalChosen = available[Math.floor(Math.random() * available.length)];
        if (nameEl) {
          nameEl.textContent = finalChosen;
          nameEl.classList.add('pop');
        }
        if (subEl) {
          subEl.innerHTML = `<span style="color:#10b981; font-weight:700;"><i class="fa-solid fa-star"></i> Selected for Question / Demonstration</span>`;
        }
        pickedList.unshift(finalChosen);
        updatePickerStatusUI();
        playAudioTone(587.33, 880, 0.4);
        if (btn) btn.disabled = false;
        showToast(`🎯 Picked: ${finalChosen}`, 'success');
      }
    }, 70);
  };

  window.resetPickerPool = function () {
    pickedList = [];
    updatePickerStatusUI();
    const nameEl = document.getElementById('pickerStudentName');
    const subEl = document.getElementById('pickerStudentSubtitle');
    if (nameEl) {
      nameEl.textContent = 'Ready to Pick!';
      nameEl.classList.remove('pop');
    }
    if (subEl) {
      subEl.textContent = 'Press the button below to randomly choose a student';
    }
    showToast('Student selection pool reset!', 'success');
  };

  window.clearPickerHistory = function () {
    pickedList = [];
    updatePickerStatusUI();
    showToast('Called history cleared!', 'info');
  };

  // Smart Group Generator Logic
  window.updateGroupCountOptions = function () {
    const mode = document.getElementById('groupModeSelect')?.value;
    const targetSel = document.getElementById('groupTargetCount');
    if (!targetSel) return;

    if (mode === 'numGroups') {
      targetSel.innerHTML = `
        <option value="3">3 Groups</option>
        <option value="4" selected>4 Groups</option>
        <option value="5">5 Groups</option>
        <option value="6">6 Groups</option>
      `;
    } else {
      targetSel.innerHTML = `
        <option value="3">3 per Group</option>
        <option value="4" selected>4 per Group</option>
        <option value="5">5 per Group</option>
        <option value="6">6 per Group</option>
      `;
    }
  };

  window.generateClassGroups = function () {
    const sel = document.getElementById('toolsClassSelect')?.value || 'grade5';
    const students = [...(ROSTERS[sel] || ROSTERS.grade5)];

    // Fisher-Yates shuffle
    for (let i = students.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [students[i], students[j]] = [students[j], students[i]];
    }

    const mode = document.getElementById('groupModeSelect')?.value || 'numGroups';
    const targetCount = parseInt(document.getElementById('groupTargetCount')?.value || '4', 10);

    let numGroups = 4;
    if (mode === 'numGroups') {
      numGroups = targetCount;
    } else {
      numGroups = Math.max(1, Math.ceil(students.length / targetCount));
    }

    const groups = Array.from({ length: numGroups }, () => []);
    students.forEach((s, idx) => {
      groups[idx % numGroups].push(s);
    });

    const teamNames = [
      { name: "Team Falcon", color: "#0284c7", icon: "fa-feather" },
      { name: "Team Tiger", color: "#f59e0b", icon: "fa-paw" },
      { name: "Team Dragon", color: "#10b981", icon: "fa-dragon" },
      { name: "Team Phoenix", color: "#f43f5e", icon: "fa-fire" },
      { name: "Team Eagle", color: "#8b5cf6", icon: "fa-crow" },
      { name: "Team Panther", color: "#06b6d4", icon: "fa-cat" }
    ];

    const grid = document.getElementById('groupsOutputGrid');
    if (!grid) return;

    grid.innerHTML = groups.map((grp, i) => {
      const meta = teamNames[i % teamNames.length];
      return `
        <div class="group-team-box" style="border-top-color:${meta.color};">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="color:var(--text-main); font-size:0.95rem;">
              <i class="fa-solid ${meta.icon}" style="color:${meta.color}; margin-right:6px;"></i> ${meta.name}
            </strong>
            <span class="badge-pill badge-default" style="font-size:0.75rem;">${grp.length} Students</span>
          </div>
          <div style="margin-top:8px;">
            ${grp.map(st => `
              <div class="group-member-item">
                <i class="fa-solid fa-user" style="font-size:0.7rem; color:${meta.color};"></i>
                <span>${st}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    showToast(`Generated ${numGroups} balanced cooperative groups!`, 'success');
  };

  window.copyGroupsToClipboard = function () {
    const boxes = document.querySelectorAll('.group-team-box');
    if (!boxes.length) return;

    let output = "📋 CLASSROOM COOPERATIVE GROUPS\n==============================\n\n";
    boxes.forEach(box => {
      const teamTitle = box.querySelector('strong')?.innerText || 'Team';
      output += `${teamTitle}\n`;
      box.querySelectorAll('.group-member-item span').forEach(sp => {
        output += ` • ${sp.innerText}\n`;
      });
      output += "\n";
    });

    navigator.clipboard.writeText(output).then(() => {
      showToast('Groups copied to clipboard!', 'success');
    }).catch(() => {
      showToast('Groups copied!', 'success');
    });
  };

  // ==========================================
  // 3. TEAM POINTS & HOUSE SCOREBOARD
  // ==========================================
  function renderTeamScoreboard() {
    const grid = document.getElementById('teamScoreboardGrid');
    if (!grid) return;

    const teams = getData(TOOLS_TEAMS_KEY, DEFAULT_TEAMS);

    // Sort descending for ranking
    const sorted = [...teams].sort((a, b) => b.points - a.points);
    const ranks = ["🏆 1st Place", "🥈 2nd Place", "🥉 3rd Place", "4th Place"];

    grid.innerHTML = sorted.map((t, idx) => {
      const targetGoal = 200;
      const pct = Math.min(100, Math.round((t.points / targetGoal) * 100));

      return `
        <div class="team-card" style="border-top:4px solid ${t.color};">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
            <div>
              <span class="badge-pill ${t.badgeClass}" style="font-size:0.72rem;">${ranks[idx]}</span>
              <h4 style="font-size:1.05rem; font-weight:800; color:var(--text-main); margin-top:4px; margin-bottom:2px;">
                <i class="fa-solid ${t.icon}" style="color:${t.color}; margin-right:6px;"></i> ${t.name}
              </h4>
              <p style="font-size:0.74rem; color:var(--text-muted); margin:0;">${t.motto}</p>
            </div>
            <div style="text-align:right;">
              <small style="font-size:0.72rem; color:var(--text-muted);">Weekly</small>
            </div>
          </div>

          <!-- Big Score -->
          <div class="team-score-num" style="color:${t.color};">${t.points}</div>

          <!-- Progress to 200 pts Goal -->
          <div style="margin-bottom:14px;">
            <div style="display:flex; justify-content:space-between; font-size:0.72rem; color:var(--text-muted); margin-bottom:4px;">
              <span>Goal Progress (${t.points} / ${targetGoal})</span>
              <strong>${pct}%</strong>
            </div>
            <div style="width:100%; height:6px; background:var(--border-subtle); border-radius:999px; overflow:hidden;">
              <div style="width:${pct}%; height:100%; background:${t.color}; border-radius:999px;"></div>
            </div>
          </div>

          <!-- Quick Increment Buttons -->
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            <button class="btn-point" onclick="awardTeamPoints('${t.id}', 1, 'Participation')">+1</button>
            <button class="btn-point" onclick="awardTeamPoints('${t.id}', 5, 'Great Teamwork')">+5</button>
            <button class="btn-point" onclick="awardTeamPoints('${t.id}', 10, 'STEM Lab Win')">+10</button>
            <button class="btn-point btn-point-minus" onclick="awardTeamPoints('${t.id}', -1, 'Classroom Rule Reminder')" style="margin-left:auto;">-1</button>
          </div>
        </div>
      `;
    }).join('');

    renderTeamActivityLog();
  }

  /* ─── House Roster & Custom House Management ─────────────────── */
  const HOUSE_ROSTERS_KEY = 'editnook_house_rosters';
  const DEFAULT_HOUSE_ROSTERS = {
    dragons: [
      { id: 'stu-1', name: 'Emma Johnson', class: 'Grade 5 – Maple' },
      { id: 'stu-3', name: 'Olivia Davis', class: 'Grade 5 – Maple' },
      { id: 'stu-7', name: 'Ava Wilson', class: 'Grade 5 – Maple' },
      { id: 'stu-21', name: 'Oliver Hall', class: 'Grade 6 – Orion' }
    ],
    lions: [
      { id: 'stu-2', name: 'Liam Smith', class: 'Grade 5 – Maple' },
      { id: 'stu-4', name: 'Noah Williams', class: 'Grade 5 – Maple' },
      { id: 'stu-6', name: 'Lucas Brown', class: 'Grade 5 – Maple' },
      { id: 'stu-22', name: 'Abigail Allen', class: 'Grade 6 – Orion' }
    ],
    falcons: [
      { id: 'stu-8', name: 'Mason Taylor', class: 'Grade 5 – Maple' },
      { id: 'stu-9', name: 'Isabella Anderson', class: 'Grade 5 – Maple' },
      { id: 'stu-24', name: 'Emily Wright', class: 'Grade 6 – Orion' }
    ],
    wolves: [
      { id: 'stu-5', name: 'Sophia Martinez', class: 'Grade 5 – Maple' },
      { id: 'stu-10', name: 'Ethan Thomas', class: 'Grade 5 – Maple' },
      { id: 'stu-23', name: 'Elijah King', class: 'Grade 6 – Orion' }
    ]
  };

  function getHouseRosters() {
    return getData(HOUSE_ROSTERS_KEY, DEFAULT_HOUSE_ROSTERS);
  }
  function saveHouseRosters(r) {
    saveData(HOUSE_ROSTERS_KEY, r);
  }

  let activeHouseModalId = null;

  window.openNewHouseModal = function() {
    const m = document.getElementById('addNewHouseModal');
    if (m) {
      document.getElementById('addNewHouseForm')?.reset();
      m.classList.add('active');
    }
  };

  window.saveNewHouse = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const name = document.getElementById('newHouseName')?.value.trim();
    const motto = document.getElementById('newHouseMotto')?.value.trim() || 'Excellence & Teamwork';
    const color = document.getElementById('newHouseColor')?.value || '#0d9488';
    const pts = parseInt(document.getElementById('newHousePoints')?.value, 10) || 0;

    if (!name) {
      showToast('Please enter a house name', 'error');
      return;
    }

    const teams = getData(TOOLS_TEAMS_KEY, DEFAULT_TEAMS);
    const houseId = 'house_' + Date.now();
    teams.push({
      id: houseId,
      name,
      points: pts,
      color,
      badgeClass: 'badge-teal',
      icon: 'fa-shield-halved',
      motto
    });
    saveData(TOOLS_TEAMS_KEY, teams);

    const rosters = getHouseRosters();
    rosters[houseId] = [];
    saveHouseRosters(rosters);

    document.getElementById('addNewHouseModal')?.classList.remove('active');
    renderTeamScoreboard();
    showToast(`House "${name}" created successfully!`, 'success');
  };

  window.openHouseRosterModal = function(houseId) {
    activeHouseModalId = houseId;
    const m = document.getElementById('houseRosterModal');
    if (!m) return;

    const teams = getData(TOOLS_TEAMS_KEY, DEFAULT_TEAMS);
    const house = teams.find(t => t.id === houseId) || { name: 'House', motto: '', color: '#0d9488' };

    const titleEl = document.getElementById('houseRosterTitle');
    const subEl = document.getElementById('houseRosterSubtitle');
    const badgeEl = document.getElementById('houseRosterBadgeIcon');

    if (titleEl) titleEl.textContent = `${house.name} Roster`;
    if (subEl) subEl.textContent = house.motto;
    if (badgeEl) badgeEl.style.background = house.color;

    window.handleHouseClassFilterChange('all');
    renderHouseMembersList(houseId);

    m.classList.add('active');
  };

  function renderHouseMembersList(houseId) {
    const rosters = getHouseRosters();
    const members = rosters[houseId] || [];
    const countEl = document.getElementById('houseRosterCount');
    if (countEl) countEl.textContent = members.length;

    const listEl = document.getElementById('houseRosterList');
    if (!listEl) return;

    if (members.length === 0) {
      listEl.innerHTML = `<div style="font-size:0.8rem; color:var(--text-muted); padding:12px; text-align:center; font-style:italic;">No students assigned yet. Use the selector above to add students.</div>`;
      return;
    }

    listEl.innerHTML = members.map(m => `
      <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-card); padding:8px 12px; border-radius:6px; border:1px solid var(--border-light); font-size:0.82rem;">
        <div>
          <strong style="color:var(--text-main);">${m.name}</strong>
          <span style="font-size:0.72rem; color:var(--text-muted); margin-left:6px;">${m.class || ''}</span>
        </div>
        <button type="button" class="btn-secondary" style="padding:2px 6px; font-size:0.7rem; color:#ef4444;" onclick="window.removeStudentFromHouse('${m.id}', '${houseId}')" title="Remove from House">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `).join('');
  }

  window.handleHouseClassFilterChange = function(className) {
    const select = document.getElementById('houseAssignStudentSelect');
    if (!select) return;

    let students = [];
    try {
      students = JSON.parse(localStorage.getItem('editnook_teacher_os_students') || '[]');
    } catch(e) {}
    if (!students.length) {
      students = [
        { id: 'stu-1', name: 'Emma Johnson', class: 'Grade 5 – Maple' },
        { id: 'stu-2', name: 'Liam Smith', class: 'Grade 5 – Maple' },
        { id: 'stu-3', name: 'Olivia Davis', class: 'Grade 5 – Maple' },
        { id: 'stu-4', name: 'Noah Williams', class: 'Grade 5 – Maple' },
        { id: 'stu-5', name: 'Sophia Martinez', class: 'Grade 5 – Maple' },
        { id: 'stu-6', name: 'Lucas Brown', class: 'Grade 5 – Maple' },
        { id: 'stu-21', name: 'Oliver Hall', class: 'Grade 6 – Orion' },
        { id: 'stu-22', name: 'Abigail Allen', class: 'Grade 6 – Orion' },
        { id: 'stu-23', name: 'Elijah King', class: 'Grade 6 – Orion' }
      ];
    }

    const filtered = (className === 'all')
      ? students
      : students.filter(s => (s.class || '').toLowerCase().includes(className.toLowerCase()));

    select.innerHTML = filtered.map(s => `
      <option value="${s.id}" data-name="${s.name}" data-class="${s.class}">${s.name} (${s.class})</option>
    `).join('');
  };

  window.assignSelectedStudentToHouse = function() {
    if (!activeHouseModalId) return;
    const select = document.getElementById('houseAssignStudentSelect');
    if (!select || !select.value) return;

    const opt = select.selectedOptions[0];
    const stuId = select.value;
    const stuName = opt.getAttribute('data-name') || opt.textContent;
    const stuClass = opt.getAttribute('data-class') || '';

    const rosters = getHouseRosters();
    if (!rosters[activeHouseModalId]) rosters[activeHouseModalId] = [];

    // Check if already in this house
    if (rosters[activeHouseModalId].some(m => m.id === stuId)) {
      showToast(`${stuName} is already assigned to this house.`, 'warning');
      return;
    }

    rosters[activeHouseModalId].push({ id: stuId, name: stuName, class: stuClass });
    saveHouseRosters(rosters);
    renderHouseMembersList(activeHouseModalId);
    showToast(`Assigned ${stuName} to house roster!`, 'success');
  };

  window.removeStudentFromHouse = function(stuId, houseId) {
    const rosters = getHouseRosters();
    if (rosters[houseId]) {
      rosters[houseId] = rosters[houseId].filter(m => m.id !== stuId);
      saveHouseRosters(rosters);
      renderHouseMembersList(houseId);
      showToast('Student removed from house roster', 'info');
    }
  };

  window.awardTeamPoints = function (teamId, delta, reason) {
    const teams = getData(TOOLS_TEAMS_KEY, DEFAULT_TEAMS);
    const target = teams.find(t => t.id === teamId);
    if (!target) return;

    target.points = Math.max(0, target.points + delta);
    saveData(TOOLS_TEAMS_KEY, teams);

    // Log transaction
    const log = {
      id: "pt-log-" + Date.now(),
      time: "Just Now",
      team: target.name,
      teamColor: target.color,
      delta: delta > 0 ? `+${delta}` : `${delta}`,
      deltaClass: delta > 0 ? 'badge-success' : 'badge-danger',
      reason
    };

    const feed = getData('editnook_tools_point_feed', [
      { id: "1", time: "10 mins ago", team: "Emerald Dragons", teamColor: "#10b981", delta: "+5", deltaClass: "badge-success", reason: "Peer Tutoring & Science Help" },
      { id: "2", time: "25 mins ago", team: "Blue Falcons", teamColor: "#0284c7", delta: "+10", deltaClass: "badge-success", reason: "Algebraic Equations Sprint Winner" },
      { id: "3", time: "1 hour ago", team: "Golden Lions", teamColor: "#f59e0b", delta: "+5", deltaClass: "badge-success", reason: "Clean Classroom & Recycling Duty" }
    ]);
    feed.unshift(log);
    saveData('editnook_tools_point_feed', feed.slice(0, 10));

    playAudioTone(delta > 0 ? 587.33 : 349.23, 880, 0.2);
    renderTeamScoreboard();
    showToast(`${target.name} awarded ${delta > 0 ? '+' : ''}${delta} pts!`, delta > 0 ? 'success' : 'info');
  };

  function renderTeamActivityLog() {
    const tbody = document.getElementById('teamActivityLogBody');
    if (!tbody) return;

    const feed = getData('editnook_tools_point_feed', [
      { id: "1", time: "10 mins ago", team: "Emerald Dragons", teamColor: "#10b981", delta: "+5", deltaClass: "badge-success", reason: "Peer Tutoring & Science Help" },
      { id: "2", time: "25 mins ago", team: "Blue Falcons", teamColor: "#0284c7", delta: "+10", deltaClass: "badge-success", reason: "Algebraic Equations Sprint Winner" },
      { id: "3", time: "1 hour ago", team: "Golden Lions", teamColor: "#f59e0b", delta: "+5", deltaClass: "badge-success", reason: "Clean Classroom & Recycling Duty" }
    ]);

    tbody.innerHTML = feed.map(item => `
      <tr>
        <td style="color:var(--text-muted); font-size:0.78rem;">${item.time}</td>
        <td><strong style="color:${item.teamColor};">${item.team}</strong></td>
        <td><span class="badge-pill ${item.deltaClass}">${item.delta} pts</span></td>
        <td>${item.reason}</td>
        <td style="color:var(--text-muted); font-size:0.75rem;"><i class="fa-solid fa-circle-check" style="color:var(--color-teal);"></i> Verified</td>
      </tr>
    `).join('');
  }

  window.resetTeamPointsScores = function () {
    if (confirm("Are you sure you want to reset all team points for the new week?")) {
      const reset = DEFAULT_TEAMS.map(t => ({ ...t, points: 0 }));
      saveData(TOOLS_TEAMS_KEY, reset);
      renderTeamScoreboard();
      showToast('Weekly scoreboard reset to 0!', 'info');
    }
  };

  window.exportTeamPoints = function () {
    window.print();
  };

  // ==========================================
  // 4. CLASSROOM ACTIVITY BANKS
  // ==========================================
  function renderActivityPrompts(filter = 'all') {
    const grid = document.getElementById('activityPromptsGrid');
    if (!grid) return;

    const activities = getData(TOOLS_ACTIVITIES_KEY, DEFAULT_ACTIVITIES);
    const filtered = filter === 'all' ? activities : activities.filter(a => a.type === filter);

    grid.innerHTML = filtered.map(a => `
      <div class="activity-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span class="badge-pill ${a.typeBadge}" style="font-size:0.75rem;">${a.typeName}</span>
            <span style="font-size:0.75rem; color:var(--text-muted);"><i class="fa-regular fa-clock"></i> ${a.duration}</span>
          </div>

          <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-main); margin-bottom:4px;">${a.title}</h4>
          <div style="font-size:0.75rem; color:var(--color-teal); font-weight:600; margin-bottom:8px;">${a.subject} • ${a.grade}</div>

          <div class="activity-prompt-box">
            "${a.prompt}"
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-subtle); padding-top:10px; margin-top:8px;">
          <small style="color:var(--text-muted); font-size:0.75rem;">Formative Prompt</small>
          <div style="display:flex; gap:6px;">
            <button class="btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="copyPromptText('${a.id}')" title="Copy prompt to clipboard">
              <i class="fa-regular fa-copy"></i> Copy
            </button>
            <button class="btn-primary" style="padding:4px 8px; font-size:0.75rem; background:#f59e0b; border-color:#f59e0b;" onclick="presentPromptBig('${a.id}')" title="Present on smartboard">
              <i class="fa-solid fa-chalkboard"></i> Present
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  window.filterActivityBank = function (filter, btnEl) {
    document.querySelectorAll('#panelToolsActivityBanks .btn-secondary').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    const jobsSec = document.getElementById('classroomJobsSection');
    if (filter === 'jobs') {
      document.getElementById('activityPromptsGrid').style.display = 'none';
      if (jobsSec) jobsSec.style.display = 'block';
    } else {
      document.getElementById('activityPromptsGrid').style.display = 'grid';
      if (jobsSec) jobsSec.style.display = 'block';
      renderActivityPrompts(filter);
    }
  };

  window.copyPromptText = function (id) {
    const activities = getData(TOOLS_ACTIVITIES_KEY, DEFAULT_ACTIVITIES);
    const act = activities.find(a => a.id === id);
    if (!act) return;

    navigator.clipboard.writeText(`[${act.typeName}] ${act.title}\n\n${act.prompt}`).then(() => {
      showToast('Activity prompt copied!', 'success');
    });
  };

  window.presentPromptBig = function (id) {
    const activities = getData(TOOLS_ACTIVITIES_KEY, DEFAULT_ACTIVITIES);
    const act = activities.find(a => a.id === id);
    if (!act) return;

    // Fast switch to timer tab and set prompt as label
    switchToolsTab('tabToolsTimer');
    const label = document.getElementById('timerTaskLabel');
    if (label) label.textContent = `${act.title}: "${act.prompt.substring(0, 50)}..."`;
    showToast('Activity prompt projected onto classroom timer!', 'success');
  };

  // Classroom Jobs Logic
  function renderClassJobs() {
    const tbody = document.getElementById('classroomJobsTableBody');
    if (!tbody) return;

    const jobs = getData(TOOLS_JOBS_KEY, DEFAULT_JOBS);
    tbody.innerHTML = jobs.map(j => `
      <tr>
        <td>
          <strong style="color:var(--text-main); font-size:0.85rem;"><i class="fa-solid fa-briefcase" style="color:var(--color-teal); margin-right:6px;"></i> ${j.duty}</strong>
        </td>
        <td style="color:var(--text-muted); font-size:0.8rem;">${j.task}</td>
        <td>
          <span class="badge-pill badge-teal" style="font-size:0.82rem; font-weight:700;"><i class="fa-solid fa-user-check" style="margin-right:4px;"></i> ${j.student}</span>
        </td>
        <td><span class="badge-pill badge-success">Active Duty</span></td>
        <td>
          <button class="btn-secondary" style="padding:3px 8px; font-size:0.75rem;" onclick="showToast('Assigned substitute helper for ${j.duty}', 'info')">
            <i class="fa-solid fa-user-pen"></i> Sub
          </button>
        </td>
      </tr>
    `).join('');
  }

  window.rotateClassJobs = function () {
    const jobs = getData(TOOLS_JOBS_KEY, DEFAULT_JOBS);
    if (jobs.length <= 1) return;

    // Shift students by 1
    const firstStudent = jobs[0].student;
    for (let i = 0; i < jobs.length - 1; i++) {
      jobs[i].student = jobs[i + 1].student;
    }
    jobs[jobs.length - 1].student = firstStudent;

    saveData(TOOLS_JOBS_KEY, jobs);
    renderClassJobs();
    playAudioTone(659.25, 880, 0.3);
    showToast('Weekly classroom duties successfully rotated!', 'success');
  };

  // Modal for new activity prompt
  window.openNewActivityModal = function () {
    document.getElementById('addActivityPromptModal')?.classList.add('active');
  };

  // ==========================================
  // SPA ROUTE SWITCHER
  // ==========================================
  function handleRoute() {
    const rawHash = window.location.hash || '#dashboard';
    const cleanHash = rawHash.replace('#', '').split('/')[0];

    const toolsView = document.getElementById('classroomToolsView');
    const commView = document.getElementById('communicationView');
    const attView = document.getElementById('attendanceBehaviorView');
    const assessView = document.getElementById('assessmentGradingView');
    const planView = document.getElementById('planningView');
    const classesView = document.getElementById('classesStudentsView');
    const schoolView = document.getElementById('schoolSetupView');
    const dashboardView = document.getElementById('dashboardView');
    const placeholderPage = document.getElementById('placeholderPage');
    const resView = document.getElementById('resourcesAdminView');
    const proView = document.getElementById('professionalWellbeingView');
    const setView = document.getElementById('settingsView');
    const bkView = document.getElementById('backupRestoreView');
    const hlpView = document.getElementById('helpSupportView');

    if (!toolsView) return;

    if (cleanHash === 'classroom-tools') {
      toolsView.style.display = 'block';
      if (commView) commView.style.display = 'none';
      if (attView) attView.style.display = 'none';
      if (assessView) assessView.style.display = 'none';
      if (planView) planView.style.display = 'none';
      if (classesView) classesView.style.display = 'none';
      if (schoolView) schoolView.style.display = 'none';
      if (dashboardView) dashboardView.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (proView) proView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (bkView) bkView.style.display = 'none';
      if (hlpView) hlpView.style.display = 'none';
      if (placeholderPage) placeholderPage.style.setProperty('display', 'none', 'important');

      // Expand Classroom Tools accordion in sidebar
      document.querySelectorAll('.nav-group').forEach(g => {
        if (g.getAttribute('data-group') === 'classroom-tools') g.classList.add('open');
        else g.classList.remove('open');
      });

      // Find active tab or default to tabToolsTimer
      const activeBtn = document.querySelector('#toolsSubTabsBar .ws-tab.active');
      const activeTabId = activeBtn ? activeBtn.getAttribute('data-tab') : 'tabToolsTimer';
      switchToolsTab(activeTabId);
    } else {
      toolsView.style.display = 'none';
    }
  }

  // Initialize
  function init() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Top Sub-Tabs Bar clicks
    document.querySelectorAll('#toolsSubTabsBar .ws-tab').forEach(btn => {
      btn.addEventListener('click', function () {
        const tabId = this.getAttribute('data-tab');
        switchToolsTab(tabId);
      });
    });

    // Sidebar linking to specific classroom tools tabs
    document.querySelectorAll('.nav-sub-item[data-target-tools-tab]').forEach(item => {
      item.addEventListener('click', function (e) {
        window.location.hash = '#classroom-tools';
        const targetTab = this.getAttribute('data-target-tools-tab');
        if (targetTab) {
          switchToolsTab(targetTab);
        }
      });
    });

    // Form submission for new activity prompt
    const form = document.getElementById('addActivityPromptForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const type = document.getElementById('newPromptType').value;
        const typeNames = {
          donow: '⚡ Do-Now Warmup',
          exit: '🎟️ Exit Ticket',
          finisher: '🚀 Early Finisher Challenge'
        };
        const typeBadges = {
          donow: 'badge-warning',
          exit: 'badge-teal',
          finisher: 'badge-purple'
        };

        const subject = document.getElementById('newPromptSubject').value;
        const title = document.getElementById('newPromptTitle').value.trim();
        const duration = document.getElementById('newPromptDuration').value.trim() || '5 min';
        const prompt = document.getElementById('newPromptContent').value.trim();

        const newAct = {
          id: "act-" + Date.now(),
          type,
          typeName: typeNames[type] || 'Prompt',
          typeBadge: typeBadges[type] || 'badge-default',
          subject,
          title,
          duration,
          prompt,
          grade: "Grade 5"
        };

        const activities = getData(TOOLS_ACTIVITIES_KEY, DEFAULT_ACTIVITIES);
        activities.unshift(newAct);
        saveData(TOOLS_ACTIVITIES_KEY, activities);

        form.reset();
        document.getElementById('addActivityPromptModal')?.classList.remove('active');
        renderActivityPrompts('all');
        showToast('Activity prompt added to classroom library!', 'success');
      });
    }

    const actModal = document.getElementById('addActivityPromptModal');
    if (actModal) {
      actModal.addEventListener('click', function (e) {
        if (e.target === this) this.classList.remove('active');
      });
    }

    // Initial render
    updateTimerUI();
    updatePickerStatusUI();
  }

  // Expose global methods
  window.switchToolsTab = switchToolsTab;
  window.renderTeamScoreboard = renderTeamScoreboard;
  window.renderActivityPrompts = renderActivityPrompts;
  window.renderClassJobs = renderClassJobs;
  window.toolsResetToDefault = function () {
    if (confirm("Reset Classroom Tools (Scores, activities & job rotations) to default demo state?")) {
      localStorage.removeItem(TOOLS_TEAMS_KEY);
      localStorage.removeItem(TOOLS_ACTIVITIES_KEY);
      localStorage.removeItem(TOOLS_JOBS_KEY);
      localStorage.removeItem('editnook_tools_point_feed');
      renderTeamScoreboard();
      renderActivityPrompts('all');
      renderClassJobs();
      resetPickerPool();
      resetTimer();
      showToast("Classroom Tools reset to demo defaults!", "success");
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ========================================================================= */
  /* CLASSROOM SOUND & NOISE LEVEL METER CONTROLLER                            */
  /* ========================================================================= */
  let micStream = null;
  let audioContext = null;
  let analyserNode = null;
  let noiseAnimId = null;
  let isNoiseListening = false;
  let isNoiseDemoActive = false;
  let noiseDemoTimer = null;
  let currentNoiseDb = 28;
  let targetNoiseLimit = 55;
  let peakNoiseRecorded = 32;
  let overLimitFrames = 0;
  let lastChimePlayed = 0;

  function updateNoiseMeterUI(db) {
    currentNoiseDb = Math.round(db);
    if (currentNoiseDb > peakNoiseRecorded) {
      peakNoiseRecorded = currentNoiseDb;
      const peakEl = document.getElementById('noisePeakLabel');
      if (peakEl) peakEl.textContent = peakNoiseRecorded + ' dB';
    }

    // Update Digits Display
    const dbDisplay = document.getElementById('noiseDbDisplay');
    const statusBadge = document.getElementById('noiseStatusBadge');
    const statusText = document.getElementById('noiseStatusText');
    const guidanceText = document.getElementById('noiseGuidanceText');
    const fillMask = document.getElementById('noiseMeterFillMask');
    const alertBanner = document.getElementById('noiseAlertBanner');

    // Color and Status Zones
    let levelColor = '#10b981';
    let badgeClass = 'badge-success';
    let statusMsg = 'Level 1: Quiet & Focused (Whisper Work)';
    let guideMsg = 'Room is peaceful. Ideal volume for independent reading and quiet problem solving.';
    let iconClass = 'fa-solid fa-circle-check';

    if (currentNoiseDb < 35) {
      levelColor = '#10b981';
      badgeClass = 'badge-success';
      statusMsg = 'Level 1: Quiet & Focused (Whisper Work)';
      guideMsg = 'Room is peaceful. Ideal volume for independent reading and quiet problem solving.';
      iconClass = 'fa-solid fa-circle-check';
    } else if (currentNoiseDb < 55) {
      levelColor = '#0ea5e9';
      badgeClass = 'badge-teal';
      statusMsg = 'Level 2: Normal Table Talk (Safe Zone)';
      guideMsg = 'Healthy partner collaboration. Conversations are respectful and contained.';
      iconClass = 'fa-solid fa-comments';
    } else if (currentNoiseDb < 75) {
      levelColor = '#f59e0b';
      badgeClass = 'badge-warning';
      statusMsg = 'Level 3: Moderate Classroom Buzz (Active Lab)';
      guideMsg = 'Activity is energetic. Monitor to prevent voices from escalating further.';
      iconClass = 'fa-solid fa-triangle-exclamation';
    } else {
      levelColor = '#ef4444';
      badgeClass = 'badge-danger';
      statusMsg = 'Level 4: Too Loud! (Voices Exceeded Target)';
      guideMsg = 'Classroom volume is excessive! Please pause the class and reset voice expectations.';
      iconClass = 'fa-solid fa-volume-xmark';
    }

    if (dbDisplay) {
      dbDisplay.style.color = levelColor;
      dbDisplay.innerHTML = `${currentNoiseDb} <span style="font-size:2.2rem; font-weight:600; opacity:0.85;">dB</span>`;
    }

    if (statusBadge && statusText) {
      statusBadge.className = `badge-pill ${badgeClass}`;
      statusBadge.innerHTML = `<i class="${iconClass}"></i> <span id="noiseStatusText">${statusMsg}</span>`;
    }

    if (guidanceText) {
      guidanceText.textContent = guideMsg;
    }

    // Fill Mask: unmasks width matching dB
    if (fillMask) {
      const remainingPercent = Math.max(0, Math.min(100, 100 - currentNoiseDb));
      fillMask.style.width = remainingPercent + '%';
    }

    // Animate 16 Equalizer Bars
    const eqBars = document.querySelectorAll('#noiseEqualizerBars .neq-bar');
    if (eqBars.length > 0) {
      eqBars.forEach((bar, idx) => {
        const factor = 0.5 + Math.sin(idx * 0.45 + Date.now() * 0.006) * 0.45;
        const barHeight = Math.max(6, Math.min(48, Math.round((currentNoiseDb / 100) * 44 * factor + (idx % 3) * 3)));
        bar.style.height = barHeight + 'px';
        bar.style.background = levelColor;
      });
    }

    // Check against target limit
    if (currentNoiseDb > targetNoiseLimit) {
      overLimitFrames++;
      if (alertBanner) alertBanner.style.display = 'block';

      // Chime alarm if over limit for ~1.5s
      const chimeCheck = document.getElementById('noiseChimeEnabled');
      if (chimeCheck && chimeCheck.checked && overLimitFrames > 20 && Date.now() - lastChimePlayed > 4000) {
        playSoftAlertChime();
        lastChimePlayed = Date.now();
      }
    } else {
      overLimitFrames = Math.max(0, overLimitFrames - 2);
      if (alertBanner && overLimitFrames === 0) {
        alertBanner.style.display = 'none';
      }
    }
  }

  function playSoftAlertChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc1.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3); // A5

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(880, ctx.currentTime + 0.3);
      osc2.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.6); // D6

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start(ctx.currentTime + 0.2);
      osc1.stop(ctx.currentTime + 0.35);
      osc2.stop(ctx.currentTime + 0.7);
    } catch (e) {}
  }

  // Live Microphone Listening
  window.toggleNoiseMeter = async function () {
    if (isNoiseListening) {
      // Stop listening
      if (noiseAnimId) cancelAnimationFrame(noiseAnimId);
      if (micStream) {
        micStream.getTracks().forEach(t => t.stop());
        micStream = null;
      }
      if (audioContext && audioContext.state !== 'closed') {
        try { audioContext.close(); } catch (e) {}
      }
      isNoiseListening = false;
      document.getElementById('noiseMeterBtnText').textContent = 'Start Live Microphone';
      document.getElementById('noiseMicIcon').className = 'fa-solid fa-microphone';
      document.getElementById('btnToggleNoiseMeter').style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
      document.getElementById('noiseSourceText').textContent = 'Microphone Idle (Click Start)';
      document.getElementById('noiseSourceBadge').style.color = 'var(--color-teal)';
      updateNoiseMeterUI(28);
      showToast('Live microphone stopped', 'info');
      return;
    }

    // Stop demo if active
    if (isNoiseDemoActive) window.toggleNoiseDemoMode();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Microphone not supported in this browser. Starting Demo Mode!', 'warning');
      window.toggleNoiseDemoMode();
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      const AC = window.AudioContext || window.webkitAudioContext;
      audioContext = new AC();
      analyserNode = audioContext.createAnalyser();
      analyserNode.fftSize = 256;
      analyserNode.smoothingTimeConstant = 0.5;

      const source = audioContext.createMediaStreamSource(micStream);
      source.connect(analyserNode);

      isNoiseListening = true;
      document.getElementById('noiseMeterBtnText').textContent = 'Stop Microphone';
      document.getElementById('noiseMicIcon').className = 'fa-solid fa-microphone-slash';
      document.getElementById('btnToggleNoiseMeter').style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
      document.getElementById('noiseSourceText').textContent = 'Live Microphone Listening Active';
      document.getElementById('noiseSourceBadge').style.color = '#10b981';

      showToast('Live classroom microphone connected!', 'success');

      const dataArray = new Uint8Array(analyserNode.frequencyBinCount);

      function renderLiveNoise() {
        if (!isNoiseListening) return;
        analyserNode.getByteFrequencyData(dataArray);

        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        // Map 0..128 to 20..95 dB range
        const targetDb = Math.min(100, Math.max(18, Math.round(20 + (avg / 128) * 75)));
        const smoothedDb = currentNoiseDb * 0.7 + targetDb * 0.3;

        updateNoiseMeterUI(smoothedDb);
        noiseAnimId = requestAnimationFrame(renderLiveNoise);
      }

      renderLiveNoise();
    } catch (err) {
      console.warn('Microphone permission denied or unavailable:', err);
      showToast('Microphone permission denied or blocked. Switching to Demo Mode!', 'warning');
      window.toggleNoiseDemoMode();
    }
  };

  // Demo Simulation Mode (Smooth random fluctuations)
  window.toggleNoiseDemoMode = function () {
    if (isNoiseDemoActive) {
      clearInterval(noiseDemoTimer);
      isNoiseDemoActive = false;
      document.getElementById('noiseDemoBtnText').textContent = 'Demo Simulation';
      document.getElementById('noiseSourceText').textContent = 'Microphone Idle (Click Start)';
      updateNoiseMeterUI(28);
      showToast('Demo simulation stopped', 'info');
      return;
    }

    // Stop mic if running
    if (isNoiseListening) window.toggleNoiseMeter();

    isNoiseDemoActive = true;
    document.getElementById('noiseDemoBtnText').textContent = 'Stop Simulation';
    document.getElementById('noiseSourceText').textContent = 'Demo Simulation Active (Auto Waves)';

    showToast('Classroom Sound Meter Demo Mode active!', 'info');

    let baseDb = 32;
    let target = 45;

    noiseDemoTimer = setInterval(() => {
      if (Math.random() < 0.15) {
        // Occasional murmur or loud laughter
        target = Math.floor(Math.random() * 55) + 30; // 30..85
      }
      baseDb += (target - baseDb) * 0.2 + (Math.random() * 4 - 2);
      baseDb = Math.max(22, Math.min(92, baseDb));
      updateNoiseMeterUI(baseDb);
    }, 120);
  };

  window.setNoisePreset = function (limitDb, label) {
    targetNoiseLimit = parseInt(limitDb);
    const slider = document.getElementById('noiseThresholdSlider');
    const valText = document.getElementById('noiseThresholdValText');
    const limitLabel = document.getElementById('noiseLimitLabel');
    const pin = document.getElementById('noiseThresholdPin');

    if (slider) slider.value = targetNoiseLimit;
    if (valText) valText.textContent = targetNoiseLimit + ' dB';
    if (limitLabel) limitLabel.textContent = targetNoiseLimit + ' dB';
    if (pin) pin.style.left = targetNoiseLimit + '%';

    // Highlight active preset button
    document.querySelectorAll('#panelToolsNoiseMeter .timer-preset-btn').forEach(b => {
      b.classList.remove('active');
    });
    const clickedBtn = event && event.currentTarget;
    if (clickedBtn) clickedBtn.classList.add('active');

    showToast(`Target Limit set to ${targetNoiseLimit} dB (${label})`, 'info');
  };

  window.updateNoiseThreshold = function (val) {
    targetNoiseLimit = parseInt(val);
    const valText = document.getElementById('noiseThresholdValText');
    const limitLabel = document.getElementById('noiseLimitLabel');
    const pin = document.getElementById('noiseThresholdPin');

    if (valText) valText.textContent = targetNoiseLimit + ' dB';
    if (limitLabel) limitLabel.textContent = targetNoiseLimit + ' dB';
    if (pin) pin.style.left = targetNoiseLimit + '%';
  };

  window.resetNoiseMeterPeak = function () {
    peakNoiseRecorded = currentNoiseDb;
    const peakEl = document.getElementById('noisePeakLabel');
    if (peakEl) peakEl.textContent = peakNoiseRecorded + ' dB';
    showToast('Peak noise record reset!', 'info');
  };

  window.toggleFullscreenNoiseMeter = function () {
    const card = document.getElementById('noiseMeterHeroCard');
    if (!card) return;
    if (!document.fullscreenElement) {
      if (card.requestFullscreen) card.requestFullscreen();
      else if (card.webkitRequestFullscreen) card.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  };

  window.initNoiseMeterUI = function () {
    updateNoiseMeterUI(currentNoiseDb);
  };
})();

/* === FILE: resources-admin.js === */
/**
 * EditNook Teacher OS — Resources & Admin Module (Category 9)
 * Handles: Tab switching, Resource Library add & subject filtering,
 *          Meetings & Notebook section switcher, persistent checklists & scratchpad.
 */
(function () {
  'use strict';

  const KEY_LIBRARY_ADDED = 'editnook_res_library';
  const KEY_NOTEPAD       = 'editnook_notepad';
  const KEY_CHECKLIST     = 'editnook_res_checklist';

  /* ─── Helpers ───────────────────────────────────────────────── */
  function getData(key, defaults) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      return parsed !== null ? parsed : defaults;
    } catch (e) {
      return defaults;
    }
  }
  function saveData(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {}
  }

  function showToast(msg, type) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg, type);
      return;
    }
    type = type || 'success';
    let tc = document.getElementById('toastContainer');
    if (!tc) {
      tc = document.createElement('div');
      tc.id = 'toastContainer';
      tc.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
      document.body.appendChild(tc);
    }
    const colors = { success: '#10b981', error: '#ef4444', info: '#3b82f6', warning: '#f59e0b' };
    const t = document.createElement('div');
    t.style.cssText = 'background:' + (colors[type] || colors.success) + ';color:#fff;padding:12px 20px;border-radius:10px;font-size:14px;font-weight:600;box-shadow:0 4px 20px rgba(0,0,0,.18);min-width:220px;';
    t.textContent = msg;
    tc.appendChild(t);
    setTimeout(function () {
      t.style.opacity = '0';
      t.style.transition = 'opacity .3s';
      setTimeout(function () { t.remove(); }, 300);
    }, 2800);
  }

  /* ─── Notebook Section Switcher ─────────────────────────────── */
  window.showNotebookSection = function (sectionId, btnEl) {
    const sections = ['secMeetingMinutes', 'secChecklists', 'secContacts', 'secNotepad'];
    sections.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.style.display = (id === sectionId) ? 'block' : 'none';
    });
    document.querySelectorAll('#panelResMeetings .notebook-tab-switcher .notebook-pill').forEach(function (b) {
      b.classList.remove('active');
    });
    if (btnEl) btnEl.classList.add('active');
  };

  /* ─── Persistent Checklist Toggle ───────────────────────────── */
  window.toggleCheckItem = function (itemId) {
    const row = document.getElementById(itemId);
    if (!row) return;
    const cb = row.querySelector('input[type="checkbox"]');
    const isChecked = cb ? cb.checked : !row.classList.contains('done');
    row.classList.toggle('done', isChecked);

    const state = getData(KEY_CHECKLIST, {});
    if (Array.isArray(state)) {
      const map = {};
      map[itemId] = isChecked;
      saveData(KEY_CHECKLIST, map);
    } else {
      state[itemId] = isChecked;
      saveData(KEY_CHECKLIST, state);
    }
  };

  function restoreChecklistStates() {
    const state = getData(KEY_CHECKLIST, {});
    if (!state || Array.isArray(state)) return;
    Object.keys(state).forEach(function (itemId) {
      const row = document.getElementById(itemId);
      if (!row) return;
      const done = !!state[itemId];
      row.classList.toggle('done', done);
      const cb = row.querySelector('input[type="checkbox"]');
      if (cb) cb.checked = done;
    });
  }

  /* ─── Resource Card Builder & Subject Filter ────────────────── */
  function buildResourceCardHTML(r) {
    const typeMeta = {
      PDF:    { icon: 'fa-file-pdf',        color: '#8b5cf6', bg: '#ede9fe', badge: 'badge-purple' },
      Doc:    { icon: 'fa-file-word',       color: '#2563eb', bg: '#dbeafe', badge: 'badge-teal' },
      Slides: { icon: 'fa-file-powerpoint', color: '#ea580c', bg: '#fff7ed', badge: 'badge-warning' },
      Image:  { icon: 'fa-image',           color: '#10b981', bg: '#dcfce7', badge: 'badge-success' },
      Video:  { icon: 'fa-video',           color: '#ef4444', bg: '#fee2e2', badge: 'badge-danger' },
      Link:   { icon: 'fa-link',            color: '#0284c7', bg: '#e0f2fe', badge: 'badge-teal' }
    };
    const m = typeMeta[r.type] || typeMeta.PDF;
    const tagsTxt = Array.isArray(r.tags) && r.tags.length ? 'Tags: ' + r.tags.join(', ') : 'Custom added classroom resource';
    return '<div class="resource-card" data-custom-res-id="' + r.id + '">' +
      '<div>' +
        '<div class="resource-type-icon" style="background:' + m.bg + ';"><i class="fa-solid ' + m.icon + '" style="color:' + m.color + ';"></i></div>' +
        '<h4 style="font-size:0.95rem;font-weight:700;color:var(--text-main);margin-bottom:4px;">' + r.title + '</h4>' +
        '<div style="font-size:0.75rem;color:var(--color-teal);font-weight:600;margin-bottom:6px;">' + r.subject + ' • Added ' + r.date + '</div>' +
        '<p style="font-size:0.78rem;color:var(--text-muted);line-height:1.4;">' + tagsTxt + '</p>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border-subtle);padding-top:10px;margin-top:10px;">' +
        '<span class="badge-pill ' + m.badge + '" style="font-size:0.72rem;">' + r.type + '</span>' +
        '<div style="display:flex;gap:6px;">' +
          '<button class="btn-secondary" style="padding:3px 8px;font-size:0.72rem;" onclick="showToast(\'Opening resource...\',\'info\')"><i class="fa-solid fa-eye"></i></button>' +
          '<button class="btn-secondary" style="padding:3px 8px;font-size:0.72rem;color:#ef4444;" onclick="deleteCustomResource(' + r.id + ')"><i class="fa-solid fa-trash"></i></button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderAddedResources() {
    const grid = document.getElementById('resourceLibraryGrid');
    if (!grid) return;
    grid.querySelectorAll('[data-custom-res-id]').forEach(function (el) { el.remove(); });
    const list = getData(KEY_LIBRARY_ADDED, []);
    if (!Array.isArray(list)) return;
    list.forEach(function (r) {
      grid.insertAdjacentHTML('beforeend', buildResourceCardHTML(r));
    });
    applySubjectFilter();
  }

  window.deleteCustomResource = function (id) {
    const list = getData(KEY_LIBRARY_ADDED, []);
    if (!Array.isArray(list)) return;
    saveData(KEY_LIBRARY_ADDED, list.filter(function (r) { return r.id !== id; }));
    renderAddedResources();
    renderSuppliesTable();
    renderFieldTripsCards();
    showToast('Resource removed', 'info');
  };

  function applySubjectFilter() {
    const sel = document.getElementById('resFilterSubject');
    const grid = document.getElementById('resourceLibraryGrid');
    if (!sel || !grid) return;
    const val = (sel.value || 'all').toLowerCase();
    const alias = {
      math: 'math',
      science: 'science',
      ela: 'english',
      social: 'social'
    };
    const needle = alias[val] || val;
    grid.querySelectorAll('.resource-card').forEach(function (card) {
      if (val === 'all') {
        card.style.display = '';
        return;
      }
      const txt = card.textContent.toLowerCase();
      card.style.display = txt.indexOf(needle) !== -1 ? '' : 'none';
    });
  }

  /* ─── Notepad Persistence ───────────────────────────────────── */
  function loadNotepad() {
    const area = document.getElementById('scratchNotepadArea');
    if (!area) return;
    area.value = localStorage.getItem(KEY_NOTEPAD) || '';
  }

  /* ─── Master Tab Switcher ───────────────────────────────────── */
  const VALID_RES_TABS = ['tabResSupplies', 'tabResFieldTrip'];

  function switchResTab(tabId) {
    if (!tabId || VALID_RES_TABS.indexOf(tabId) === -1) {
      tabId = 'tabResSupplies';
    }
    const bar = document.getElementById('resSubTabsBar');
    if (bar) {
      bar.querySelectorAll('.ws-tab').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
      });
    }
    const group = document.querySelector('.nav-group[data-group="resources-admin"]');
    if (group) {
      group.querySelectorAll('.nav-sub-item[data-target-res-tab]').forEach(function (item) {
        item.classList.toggle('active', item.getAttribute('data-target-res-tab') === tabId);
      });
    }
    document.querySelectorAll('.res-tab-panel').forEach(function (panel) {
      panel.classList.toggle('active', panel.id === tabId.replace('tab', 'panel'));
    });
  }

  /* ─── SPA Route Handler ─────────────────────────────────────── */
  function handleRoute() {
    const hash = (window.location.hash || '#dashboard').replace('#', '').split('/')[0];
    const resView = document.getElementById('resourcesAdminView');
    const placeholder = document.getElementById('placeholderPage');

    if (hash === 'resources-admin') {
      const hideIds = [
        'dashboardView', 'schoolSetupView', 'classesStudentsView', 'planningView',
        'assessmentGradingView', 'attendanceBehaviorView', 'communicationView',
        'classroomToolsView', 'professionalWellbeingView', 'settingsView',
        'backupRestoreView', 'helpSupportView'
      ];
      hideIds.forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      if (resView) resView.style.display = 'block';
      if (placeholder) {
        placeholder.classList.remove('active');
        placeholder.style.setProperty('display', 'none', 'important');
      }

      document.querySelectorAll('.nav-group').forEach(function (g) {
        const isRes = g.getAttribute('data-group') === 'resources-admin';
        g.classList.toggle('open', isRes);
        const sub = g.querySelector('.nav-sub-menu');
        if (sub && sub.style.display) sub.style.display = '';
      });

      const activeSub = document.querySelector('.nav-group[data-group="resources-admin"] .nav-sub-item.active');
      const activeBtn = document.querySelector('#resSubTabsBar .ws-tab.active');
      const tabToOpen = activeSub
        ? activeSub.getAttribute('data-target-res-tab')
        : (activeBtn ? activeBtn.getAttribute('data-tab') : 'tabResSupplies');
      switchResTab(tabToOpen || 'tabResSupplies');
    } else {
      if (resView) resView.style.display = 'none';
    }
  }

  /* ─── Init ───────────────────────────────────────────────────── */
  function init() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    const bar = document.getElementById('resSubTabsBar');
    if (bar) {
      bar.addEventListener('click', function (e) {
        const btn = e.target.closest('.ws-tab');
        if (btn) switchResTab(btn.getAttribute('data-tab'));
      });
    }

    const filterSel = document.getElementById('resFilterSubject');
    if (filterSel) {
      filterSel.addEventListener('change', applySubjectFilter);
    }

    const addResForm = document.getElementById('addResourceForm');
    if (addResForm) {
      addResForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const titleEl = document.getElementById('resTitle');
        const typeEl  = document.getElementById('resType');
        const subjEl  = document.getElementById('resSubject');
        const tagsEl  = document.getElementById('resTags');

        const list = getData(KEY_LIBRARY_ADDED, []);
        const arr = Array.isArray(list) ? list : [];
        arr.push({
          id: Date.now(),
          title: titleEl ? titleEl.value.trim() : 'New Resource',
          type: typeEl ? typeEl.value : 'PDF',
          subject: subjEl ? subjEl.value : 'General',
          tags: tagsEl && tagsEl.value.trim()
            ? tagsEl.value.split(',').map(function (t) { return t.trim(); }).filter(Boolean)
            : [],
          date: new Date().toLocaleDateString()
        });
        saveData(KEY_LIBRARY_ADDED, arr);
        const modal = document.getElementById('addResourceModal');
        if (modal) modal.classList.remove('active');
        addResForm.reset();
        renderAddedResources();
    renderSuppliesTable();
    renderFieldTripsCards();
        showToast('Resource added to library!', 'success');
      });
    }

    document.querySelectorAll('[data-close-modal="addResourceModal"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const modal = document.getElementById('addResourceModal');
        if (modal) modal.classList.remove('active');
      });
    });

    loadNotepad();
    restoreChecklistStates();
    renderAddedResources();
    renderSuppliesTable();
    renderFieldTripsCards();
  }

  /* ─── Classroom Supplies Inventory ────────────────────────── */
  const KEY_SUPPLIES = 'editnook_supplies_inventory';
  const DEFAULT_SUPPLIES = [
    { id: 'sup-1', name: 'Ticonderoga #2 Pencils (Pack of 12)', category: 'Stationery', qty: 2, minStock: 5, location: 'Cabinet A-1', cost: 12 },
    { id: 'sup-2', name: 'Heavy Duty Glue Sticks (24-ct)', category: 'Art & Craft', qty: 1, minStock: 3, location: 'Station 3 Bin', cost: 18 },
    { id: 'sup-3', name: 'Dry Erase Expo Markers (Assorted)', category: 'Stationery', qty: 6, minStock: 4, location: 'Teacher Podium', cost: 24 },
    { id: 'sup-4', name: 'College Ruled Notebooks (100-pg)', category: 'Stationery', qty: 35, minStock: 25, location: 'Storage Shelf C', cost: 45 },
    { id: 'sup-5', name: 'Student Safety Scissors (Blunt 5")', category: 'Art & Craft', qty: 28, minStock: 25, location: 'Art Corner Drawer', cost: 35 }
  ];

  function getSuppliesData() {
    return getData(KEY_SUPPLIES, DEFAULT_SUPPLIES);
  }
  function saveSuppliesData(data) {
    saveData(KEY_SUPPLIES, data);
  }

  function renderSuppliesTable() {
    const tbody = document.getElementById('suppliesTableBody');
    if (!tbody) return;
    const items = getSuppliesData();

    let lowCount = 0;
    let stockedCount = 0;
    let totalBudget = 0;

    tbody.innerHTML = items.map(it => {
      const isLow = it.qty <= it.minStock;
      if (isLow) {
        lowCount++;
        totalBudget += (it.cost || 15);
      } else {
        stockedCount++;
      }

      const statusBadge = isLow
        ? `<span class="badge-pill badge-danger">${it.qty === 0 ? 'Out of Stock' : 'Low Stock'}</span>`
        : `<span class="badge-pill badge-success">Sufficient</span>`;

      return `
        <tr>
          <td><strong>${it.name}</strong></td>
          <td><span class="badge-pill badge-teal" style="font-size:0.72rem;">${it.category}</span></td>
          <td><strong>${it.qty}</strong> units</td>
          <td>${it.minStock} min</td>
          <td>${statusBadge}</td>
          <td>${it.location || 'Cabinet A-1'}</td>
          <td style="text-align:right;">
            <button class="btn-secondary" style="padding:3px 8px; font-size:0.72rem; color:#ef4444;" onclick="window.deleteSupplyItem('${it.id}')" title="Delete item">
              <i class="fa-solid fa-trash"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    // Update stat cards
    const lowEl = document.getElementById('statSupplyLow');
    const stockedEl = document.getElementById('statSupplyStocked');
    const totalEl = document.getElementById('statSupplyWishlist');
    const budgetEl = document.getElementById('statSupplyBudget');
    if (lowEl) lowEl.textContent = lowCount;
    if (stockedEl) stockedEl.textContent = stockedCount;
    if (totalEl) totalEl.textContent = items.length;
    if (budgetEl) budgetEl.textContent = `$${totalBudget}`;
  }

  window.openAddSupplyModal = function() {
    const m = document.getElementById('addSupplyModal');
    if (m) {
      const f = document.getElementById('addSupplyForm');
      if (f) f.reset();
      m.classList.add('active');
    }
  };

  window.saveNewSupply = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const name = document.getElementById('supplyItemName')?.value.trim();
    const category = document.getElementById('supplyCategory')?.value || 'Stationery';
    const location = document.getElementById('supplyLocation')?.value.trim() || 'Cabinet A-1';
    const qty = parseInt(document.getElementById('supplyQty')?.value, 10) || 0;
    const minStock = parseInt(document.getElementById('supplyMinStock')?.value, 10) || 5;
    const cost = parseFloat(document.getElementById('supplyCost')?.value) || 15;

    if (!name) {
      showToast('Please enter an item description', 'error');
      return;
    }

    const items = getSuppliesData();
    items.unshift({
      id: 'sup-' + Date.now(),
      name,
      category,
      location,
      qty,
      minStock,
      cost
    });
    saveSuppliesData(items);

    document.getElementById('addSupplyModal')?.classList.remove('active');
    renderSuppliesTable();
    showToast(`Added "${name}" to supplies inventory!`, 'success');
  };

  window.deleteSupplyItem = function(id) {
    if (confirm('Are you sure you want to remove this supply item?')) {
      const items = getSuppliesData().filter(it => it.id !== id);
      saveSuppliesData(items);
      renderSuppliesTable();
      showToast('Item removed from inventory', 'info');
    }
  };

  /* ─── Field Trips & Events Planner ─────────────────────────── */
  const KEY_TRIPS = 'editnook_field_trips';
  const DEFAULT_TRIPS = [
    {
      id: 'trip-1',
      title: 'National Science Discovery Museum',
      date: '2025-12-05',
      dateText: 'Friday, Dec 05, 2025 • Grade 5 Maple',
      class: 'Grade 5 – Maple',
      status: 'Approved',
      cost: 15,
      chaperones: '3 Teachers + Nurse',
      slipsReturned: 22,
      slipsTotal: 28,
      desc: 'Interactive planetarium tour, hands-on robotics lab exhibition, and biological microscope workshop for 28 students.'
    },
    {
      id: 'trip-2',
      title: 'Botanical Gardens & Ecosystem Reserve',
      date: '2026-01-16',
      dateText: 'Friday, Jan 16, 2026 • Grade 6 Orion',
      class: 'Grade 6 – Orion',
      status: 'Scheduled',
      cost: 12,
      chaperones: '4 Teachers',
      slipsReturned: 26,
      slipsTotal: 28,
      desc: 'Plant physiology taxonomy study, soil pH testing stations and greenhouse microclimate exploration.'
    }
  ];

  function getTripsData() {
    return getData(KEY_TRIPS, DEFAULT_TRIPS);
  }
  function saveTripsData(data) {
    saveData(KEY_TRIPS, data);
  }

  function renderFieldTripsCards() {
    const grid = document.getElementById('tripCardsGrid');
    if (!grid) return;
    const trips = getTripsData();

    let totalReturned = 0;
    let totalPending = 0;

    grid.innerHTML = trips.map(tr => {
      const pending = Math.max(0, (tr.slipsTotal || 28) - (tr.slipsReturned || 0));
      totalReturned += (tr.slipsReturned || 0);
      totalPending += pending;

      return `
        <div class="trip-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
            <div>
              <span class="badge-pill badge-teal" style="font-size:0.72rem;">Term Field Trip</span>
              <h4 style="font-size:1.05rem;font-weight:700;color:var(--text-main);margin:6px 0 2px;">${tr.title}</h4>
              <div style="font-size:0.8rem;color:var(--text-muted);"><i class="fa-solid fa-calendar-day" style="color:var(--color-teal);margin-right:4px;"></i> ${tr.dateText || tr.date} • ${tr.class}</div>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              <span class="badge-pill badge-success">${tr.status || 'Active'}</span>
              <button class="btn-secondary" style="padding:2px 6px; font-size:0.7rem; color:#ef4444;" onclick="window.deleteTripEvent('${tr.id}')" title="Delete Trip"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
          <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.45;margin-bottom:14px;">${tr.desc || 'Educational class trip and hands-on fieldwork.'}</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:var(--bg-card-subtle);padding:10px;border-radius:8px;font-size:0.78rem;margin-bottom:14px;border:1px solid var(--border-subtle);">
            <div><strong style="color:var(--text-main);display:block;">Class</strong>${tr.class}</div>
            <div><strong style="color:var(--text-main);display:block;">Cost</strong>$${tr.cost} / Student</div>
            <div><strong style="color:var(--text-main);display:block;">Chaperones</strong>${tr.chaperones}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border-subtle);padding-top:10px;">
            <span style="font-size:0.75rem;color:var(--text-muted);"><i class="fa-solid fa-check-double" style="color:#10b981;"></i> ${tr.slipsReturned || 0}/${tr.slipsTotal || 28} Consent Slips Collected</span>
            <button class="btn-primary" style="padding:4px 10px;font-size:0.75rem;" onclick="window.downloadPermissionSlip()"><i class="fa-solid fa-file-pdf"></i> Consent Slip</button>
          </div>
        </div>
      `;
    }).join('');

    const plannedEl = document.getElementById('statTripPlanned');
    const upcomingEl = document.getElementById('statTripUpcoming');
    const retEl = document.getElementById('statTripSlipsReturned');
    const pendEl = document.getElementById('statTripSlipsPending');
    if (plannedEl) plannedEl.textContent = trips.length;
    if (upcomingEl) upcomingEl.textContent = trips.length;
    if (retEl) retEl.textContent = totalReturned;
    if (pendEl) pendEl.textContent = totalPending;
  }

  window.openAddTripModal = function() {
    const m = document.getElementById('addTripModal');
    if (m) {
      const f = document.getElementById('addTripForm');
      if (f) f.reset();
      m.classList.add('active');
    }
  };

  window.saveNewTrip = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const title = document.getElementById('tripTitle')?.value.trim();
    const date = document.getElementById('tripDate')?.value;
    const cls = document.getElementById('tripClass')?.value || 'Grade 5 – Maple';
    const cost = parseFloat(document.getElementById('tripCost')?.value) || 15;
    const chaperones = document.getElementById('tripChaperones')?.value.trim() || '3 Teachers';
    const desc = document.getElementById('tripDesc')?.value.trim() || 'Curriculum-aligned excursion.';

    if (!title || !date) {
      showToast('Please fill in title and date', 'error');
      return;
    }

    const trips = getTripsData();
    trips.unshift({
      id: 'trip-' + Date.now(),
      title,
      date,
      dateText: date + ' • ' + cls,
      class: cls,
      status: 'Scheduled',
      cost,
      chaperones,
      slipsReturned: 0,
      slipsTotal: cls.includes('All') ? 60 : 28,
      desc
    });
    saveTripsData(trips);

    document.getElementById('addTripModal')?.classList.remove('active');
    renderFieldTripsCards();
    showToast(`Trip "${title}" scheduled successfully!`, 'success');
  };

  window.deleteTripEvent = function(id) {
    if (confirm('Are you sure you want to delete this trip event?')) {
      const trips = getTripsData().filter(t => t.id !== id);
      saveTripsData(trips);
      renderFieldTripsCards();
      showToast('Trip event deleted', 'info');
    }
  };

  window.switchResTab = switchResTab;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* === FILE: professional-wellbeing.js === */
/**
 * EditNook Teacher OS — Professional & Wellbeing Module (Category 10)
 * Single unified workspace: Weekly Reflection Journal & Workload Balance Board.
 */
(function () {
  'use strict';

  const KEY_MOOD = 'editnook_wellbeing_mood';

  function showToast(msg, type) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg, type);
      return;
    }
    type = type || 'success';
    let tc = document.getElementById('toastContainer');
    if (!tc) {
      tc = document.createElement('div');
      tc.id = 'toastContainer';
      tc.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
      document.body.appendChild(tc);
    }
    const colors = { success: '#10b981', error: '#ef4444', info: '#3b82f6', warning: '#f59e0b' };
    const t = document.createElement('div');
    t.style.cssText = 'background:' + (colors[type] || colors.success) + ';color:#fff;padding:12px 20px;border-radius:10px;font-size:14px;font-weight:600;box-shadow:0 4px 20px rgba(0,0,0,.18);min-width:220px;';
    t.textContent = msg;
    tc.appendChild(t);
    setTimeout(function () {
      t.style.opacity = '0';
      t.style.transition = 'opacity .3s';
      setTimeout(function () { t.remove(); }, 300);
    }, 2800);
  }

  window.showProToast = showToast;

  /* ─── Mood Toggle ───────────────────────────────────────────── */
  window.toggleMoodBtn = function (el) {
    if (!el) return;
    const container = el.closest('.reflection-mood-row, .mood-selector') || el.parentElement;
    if (container) {
      container.querySelectorAll('.mood-btn').forEach(function (b) {
        b.classList.remove('selected');
      });
    }
    el.classList.add('selected');
    try {
      localStorage.setItem(KEY_MOOD, el.textContent.trim());
    } catch (e) {}
  };

  function restoreMoodSelections() {
    try {
      const saved = localStorage.getItem(KEY_MOOD);
      if (!saved) return;
      document.querySelectorAll('.reflection-mood-row .mood-btn, .mood-selector .mood-btn').forEach(function (b) {
        if (b.textContent.trim() === saved) {
          b.classList.add('selected');
        } else {
          b.classList.remove('selected');
        }
      });
    } catch (e) {}
  }

  /* ─── Single Unified Tab Fallback ───────────────────────────── */
  window.switchProTab = function (tabId) {
    // Single unified page — no tab switching needed, kept as safe fallback
  };

  /* ─── Weekly Reflections Management ────────────────────────── */
  const REFLECTIONS_KEY = 'editnook_teacher_reflections';
  const DEFAULT_REFLECTIONS = [
    {
      id: 'ref-user-goal',
      weekTitle: 'Week 11 Reflection (This Week)',
      dateRange: 'Nov 23, 2026',
      mood: '🎯 Focused',
      wentWell: "I'm fully focused on my goal.",
      changes: "Give me 2 minuts on every class."
    },
    {
      id: 'ref-default-1',
      weekTitle: 'Week 10 Reflection',
      dateRange: 'Nov 03–07, 2025',
      mood: '😌 🎯',
      wentWell: "The Science Fair project presentations exceeded all expectations. Emma Johnson's volcano model drew the most parent engagement and Lucas's electrical circuit board sparked curiosity in every visitor.",
      changes: "Liam and Audrey need additional guided reading support. Will implement 10-min small group pull-out strategy starting next week during station time."
    }
  ];

  function getReflections() {
    try {
      const saved = localStorage.getItem(REFLECTIONS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hasUserGoal = parsed.some(r => r.wentWell && r.wentWell.includes('goal'));
          if (!hasUserGoal) {
            parsed.unshift({
              id: 'ref-user-goal',
              weekTitle: 'Week 11 Reflection (This Week)',
              dateRange: 'Nov 23, 2026',
              mood: '🎯 Focused',
              wentWell: "I'm fully focused on my goal.",
              changes: "Give me 2 minuts on every class."
            });
            saveReflections(parsed);
          }
          return parsed;
        }
      }
    } catch (e) {}
    return DEFAULT_REFLECTIONS;
  }

  function saveReflections(list) {
    try {
      localStorage.setItem(REFLECTIONS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function renderReflections() {
    const container = document.getElementById('pastReflectionsContainer');
    if (!container) return;
    const list = getReflections();

    if (!list || list.length === 0) {
      container.innerHTML = `
        <div class="card" style="margin-bottom:20px; text-align:center; padding:32px 20px; color:var(--text-muted);">
          <i class="fa-solid fa-book-open" style="font-size:2.2rem; color:#ec4899; opacity:0.6; margin-bottom:12px; display:block;"></i>
          <p style="margin:0; font-size:0.92rem; font-weight:600;">No past reflections yet.</p>
          <p style="margin:4px 0 0; font-size:0.8rem;">Write what went well this week above and click "Save Reflection" to record your first entry!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(item => `
      <div class="reflection-card" style="margin-bottom:20px;" id="refCard_${item.id}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;">
          <div>
            <span class="badge-pill badge-teal" style="font-size:0.72rem;">${escapeHtml(item.weekTitle || 'Weekly Reflection')}</span>
            <div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px;">${escapeHtml(item.dateRange || '')}</div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="font-size:1.15rem;">${item.mood || '😌'}</div>
            <button type="button" onclick="window.deleteWeeklyReflection('${item.id}')" title="Delete reflection" style="border:none;background:transparent;cursor:pointer;color:#94a3b8;font-size:0.85rem;padding:2px 4px;transition:color 0.2s;" onmouseover="this.style.color='#ef4444'" onmouseout="this.style.color='#94a3b8'">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
        ${item.wentWell ? `<div style="font-size:0.85rem;color:var(--text-main);margin-bottom:8px;"><strong style="color:#ec4899;">What went well:</strong> ${escapeHtml(item.wentWell)}</div>` : ''}
        ${item.changes ? `<div style="font-size:0.85rem;color:var(--text-main);"><strong style="color:#8b5cf6;">Improvement areas:</strong> ${escapeHtml(item.changes)}</div>` : ''}
      </div>
    `).join('');
  }

  window.saveWeeklyReflection = function () {
    const wentWellEl = document.getElementById('reflectionWentWell');
    const changeEl = document.getElementById('reflectionChangeNext');
    const wentWell = wentWellEl ? wentWellEl.value.trim() : '';
    const changes = changeEl ? changeEl.value.trim() : '';

    if (!wentWell && !changes) {
      if (wentWellEl) {
        wentWellEl.focus();
        wentWellEl.style.borderColor = '#ec4899';
        wentWellEl.style.boxShadow = '0 0 0 3px rgba(236,72,153,0.25)';
        setTimeout(() => {
          wentWellEl.style.borderColor = '';
          wentWellEl.style.boxShadow = '';
        }, 1500);
      }
      showToast('Pehle upar box me kuch likhein, phir Save Reflection dabayein!', 'warning');
      return;
    }

    // Get selected mood
    const selectedMoodBtn = document.querySelector('.reflection-mood-row .mood-btn.selected');
    const mood = selectedMoodBtn ? selectedMoodBtn.textContent.trim() : '😌 Satisfied';

    // Format current date & week
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    const weekTitle = 'Week of ' + dateStr;

    const newRef = {
      id: 'ref_' + Date.now(),
      weekTitle: weekTitle,
      dateRange: dateStr,
      mood: mood,
      wentWell: wentWell,
      changes: changes
    };

    const list = getReflections();
    list.unshift(newRef);
    saveReflections(list);

    // Clear form
    if (wentWellEl) wentWellEl.value = '';
    if (changeEl) changeEl.value = '';

    renderReflections();
    showToast('Weekly reflection saved to journal! 🌟', 'success');

    // Smooth scroll to new entry
    const newCard = document.getElementById('refCard_' + newRef.id);
    if (newCard) {
      newCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  window.deleteWeeklyReflection = function (id) {
    if (!confirm('Are you sure you want to delete this reflection entry?')) return;
    let list = getReflections();
    list = list.filter(r => r.id !== id);
    saveReflections(list);
    renderReflections();
    showToast('Reflection removed from journal', 'info');
  };

  /* ─── Workload Balance Board Management ──────────────────────── */
  const WORKLOAD_KEY = 'editnook_wellbeing_workload_tasks';
  const DEFAULT_WORKLOAD = {
    Monday: [
      { id: 't1', title: 'Grade 5 Science Lab', color: '#10b981' },
      { id: 't2', title: 'IEP Meeting 3PM', color: '#0284c7' },
      { id: 't3', title: 'Mark Quiz Papers', color: '#f59e0b' }
    ],
    Tuesday: [
      { id: 't4', title: 'MTSS Team Sync', color: '#8b5cf6' },
      { id: 't5', title: 'Science Fair Prep', color: '#10b981' },
      { id: 't6', title: 'Parent Call – Hamza', color: '#ec4899' }
    ],
    Wednesday: [
      { id: 't7', title: 'Submit Lesson Plans', color: '#f59e0b' },
      { id: 't8', title: 'Math Assessment', color: '#0284c7' }
    ],
    Thursday: [
      { id: 't9', title: 'PD Course Module', color: '#8b5cf6' },
      { id: 't10', title: 'Grade Reports', color: '#10b981' },
      { id: 't11', title: 'Dept Meeting 2PM', color: '#f59e0b' }
    ],
    Friday: [
      { id: 't12', title: 'Class Celebration', color: '#ec4899' },
      { id: 't13', title: 'Next Week Prep', color: '#0284c7' }
    ]
  };

  function getWorkloadTasks() {
    try {
      const saved = localStorage.getItem(WORKLOAD_KEY);
      if (saved) return JSON.parse(saved);
    } catch(e) {}
    return DEFAULT_WORKLOAD;
  }

  function saveWorkloadTasks(tasks) {
    try { localStorage.setItem(WORKLOAD_KEY, JSON.stringify(tasks)); } catch(e) {}
  }

  function renderWorkloadBoard() {
    const grid = document.getElementById('workloadWeekGrid');
    if (!grid) return;
    const tasks = getWorkloadTasks();
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    grid.innerHTML = days.map(day => {
      const dayTasks = tasks[day] || [];
      const chips = dayTasks.map(t => `
        <div class="workload-task-chip" style="border-left:3px solid ${t.color}; display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span>${t.title}</span>
          <button type="button" onclick="window.deleteWorkloadTask('${day}', '${t.id}')" title="Delete task" style="border:none;background:transparent;cursor:pointer;color:#94a3b8;font-size:0.75rem;padding:0 2px;" onmouseover="this.style.color='#ef4444'" onmouseout="this.style.color='#94a3b8'">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      `).join('');

      return `
        <div class="workload-day-col">
          <div class="workload-day-header">${day}</div>
          <div style="display:flex; flex-direction:column;">
            ${chips.length > 0 ? chips : '<div style="font-size:0.75rem; color:var(--text-muted); font-style:italic; padding:6px 0;">No tasks scheduled</div>'}
          </div>
        </div>
      `;
    }).join('');
  }

  window.openAddWorkloadTaskModal = function() {
    const m = document.getElementById('addWorkloadTaskModal');
    if (m) {
      const inp = document.getElementById('workloadTaskTitle');
      if (inp) { inp.value = ''; inp.focus(); }
      m.classList.add('active');
    }
  };

  window.saveWorkloadTask = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const day = document.getElementById('workloadTaskDay')?.value || 'Monday';
    const title = document.getElementById('workloadTaskTitle')?.value.trim();
    const color = document.getElementById('workloadTaskColor')?.value || '#10b981';

    if (!title) {
      showToast('Please enter a task title', 'error');
      return;
    }

    const tasks = getWorkloadTasks();
    if (!tasks[day]) tasks[day] = [];
    tasks[day].push({ id: 'task_' + Date.now(), title, color });
    saveWorkloadTasks(tasks);

    document.getElementById('addWorkloadTaskModal')?.classList.remove('active');
    renderWorkloadBoard();
    showToast(`Task added to ${day}!`, 'success');
  };

  window.deleteWorkloadTask = function(day, taskId) {
    const tasks = getWorkloadTasks();
    if (tasks[day]) {
      tasks[day] = tasks[day].filter(t => t.id !== taskId);
      saveWorkloadTasks(tasks);
      renderWorkloadBoard();
      showToast('Task removed from schedule', 'info');
    }
  };

  /* ─── Route Handler ─────────────────────────────────────────── */
  function handleRoute() {
    const hash = (window.location.hash || '#dashboard').replace('#', '').split('/')[0];
    const proView = document.getElementById('professionalWellbeingView');
    const placeholder = document.getElementById('placeholderPage');

    if (hash === 'professional-wellbeing') {
      const hideIds = [
        'dashboardView', 'schoolSetupView', 'classesStudentsView', 'planningView',
        'assessmentGradingView', 'attendanceBehaviorView', 'communicationView',
        'classroomToolsView', 'resourcesAdminView', 'settingsView',
        'backupRestoreView', 'helpSupportView'
      ];
      hideIds.forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      if (proView) proView.style.display = 'block';
      if (placeholder) {
        placeholder.classList.remove('active');
        placeholder.style.setProperty('display', 'none', 'important');
      }

      // Highlight sidebar nav item
      document.querySelectorAll('.nav-item').forEach(function (it) {
        if (it.getAttribute('href') === '#professional-wellbeing') {
          it.classList.add('active');
        }
      });

      renderReflections();
      renderWorkloadBoard();
    } else {
      if (proView) proView.style.display = 'none';
    }
  }

  /* ─── Init ───────────────────────────────────────────────────── */
  function init() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
    restoreMoodSelections();
    renderReflections();
    renderWorkloadBoard();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* === FILE: settings.js === */
/**
 * EditNook Teacher OS — Settings Module
 * Handles: Appearance & Theme (Light/Dark, Accent Colors, Font Size, Compact Mode),
 *          Academic & Regional Standards (School Branding, Global Timezone, Date Format, Week Starts, Grading Scales).
 */
(function () {
  'use strict';

  /* ─── Storage Key ─── */
  const KEY_SETTINGS = 'editnook_settings';

  /* ─── Default Settings ─── */
  const DEFAULT_SETTINGS = {
    theme: 'light',
    accentColor: '#14B8A6',
    fontSize: 'medium',
    compact: false,
    schoolName: 'Oakridge Elementary School',
    timezone: 'America/New_York',
    dateStandard: 'MM/DD/YYYY',
    weekStart: 'Monday',
    timeFormat: '12',
    defaultGradingScale: 'Percentage (0–100%)',
    passingThreshold: 50,
    activeTab: 'tabSetAppearance'
  };

  /* ─── Helpers ─── */
  function getData() {
    try {
      const raw = localStorage.getItem(KEY_SETTINGS);
      const parsed = raw ? JSON.parse(raw) : {};
      const currentTheme = localStorage.getItem('editnook_theme') || document.documentElement.getAttribute('data-theme') || 'light';
      parsed.theme = currentTheme;
      return Object.assign({}, DEFAULT_SETTINGS, parsed, { theme: currentTheme });
    }
    catch (e) {
      const currentTheme = localStorage.getItem('editnook_theme') || document.documentElement.getAttribute('data-theme') || 'light';
      return Object.assign({}, DEFAULT_SETTINGS, { theme: currentTheme });
    }
  }
  function saveData(data) {
    try { localStorage.setItem(KEY_SETTINGS, JSON.stringify(data)); } catch (e) {}
  }

  function showSettingsToast(msg, type) {
    type = type || 'success';
    let tc = document.getElementById('toastContainer');
    if (!tc) {
      tc = document.createElement('div');
      tc.id = 'toastContainer';
      tc.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
      document.body.appendChild(tc);
    }
    const t = document.createElement('div');
    const colors = { success: '#10b981', error: '#ef4444', info: '#3b82f6', warning: '#f59e0b' };
    t.style.cssText = 'background:' + (colors[type] || colors.success) + ';color:#fff;padding:12px 20px;border-radius:10px;font-size:14px;font-weight:600;box-shadow:0 4px 20px rgba(0,0,0,.18);min-width:220px;';
    t.textContent = msg;
    tc.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(function () { t.remove(); }, 300); }, 2800);
  }

  window.showSettingsToast = showSettingsToast;

  /* ─── Tab Switcher ─── */
  const VALID_TABS = ['tabSetAppearance', 'tabSetAcademic'];

  function switchSetTab(tabId) {
    if (!tabId || VALID_TABS.indexOf(tabId) === -1) {
      tabId = 'tabSetAppearance';
    }
    // 1. Settings side-nav buttons
    const sidenav = document.getElementById('settingsSideNav');
    if (sidenav) {
      sidenav.querySelectorAll('.ssn-item').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
      });
    }
    // 2. Toggle panels
    document.querySelectorAll('.set-tab-panel').forEach(function (panel) {
      panel.classList.toggle('active', panel.id === tabId.replace('tab', 'panel'));
    });
    // Save active tab
    const data = getData();
    data.activeTab = tabId;
    saveData(data);
  }

  /* ─── Live Profile Preview in Settings ─── */
  function updateSettingsProfilePreview() {
    const title = (document.getElementById('setTeacherTitle') ? document.getElementById('setTeacherTitle').value : '').trim();
    const first = (document.getElementById('setTeacherFirst') ? document.getElementById('setTeacherFirst').value : '').trim();
    const last  = (document.getElementById('setTeacherLast') ? document.getElementById('setTeacherLast').value : '').trim();
    const role  = (document.getElementById('setTeacherRole') ? document.getElementById('setTeacherRole').value : '').trim() || 'Teacher';
    const sch   = (document.getElementById('setSchoolName') ? document.getElementById('setSchoolName').value : '').trim();

    const dispName = [title, first, last].filter(Boolean).join(' ') || 'Teacher';
    const dispEl = document.getElementById('setTeacherDisplayPreview');
    if (dispEl) dispEl.textContent = dispName;

    const roleEl = document.getElementById('setTeacherRolePreview');
    if (roleEl) roleEl.textContent = role + (sch ? ' • ' + sch : '');
  }

  /* ─── Load Settings into UI ─── */
  function loadSettingsUI() {
    const s = getData();
    // Always sync with current active theme in document / localStorage so settings never overrides active dark mode
    const activeTheme = localStorage.getItem('editnook_theme') || document.documentElement.getAttribute('data-theme') || s.theme || 'light';
    s.theme = activeTheme;

    // Institutional Branding & Regional Fields
    const fields = {
      setSchoolName:          s.schoolName || '',
      setTeacherTitle:        s.teacherTitle || 'Mr.',
      setTeacherFirst:        s.teacherFirst || '',
      setTeacherLast:         s.teacherLast || '',
      setTeacherRole:         s.teacherRole || 'Teacher',
      setTeacherEmail:        s.teacherEmail || '',
      setTeacherGrades:       s.teacherGrades || '',
      setTeacherSubjects:     s.teacherSubjects || '',
      setTimezone:            s.timezone || 'America/New_York',
      setDateStandard:        s.dateStandard || 'DD/MM/YYYY',
      setWeekStart:           s.weekStart || 'Monday',
      setTimeFormat:          s.timeFormat || '12',
      setDefaultGradingScale: s.defaultGradingScale || 'Percentage (0–100%)',
      setPassingThreshold:    s.passingThreshold || 50
    };
    Object.keys(fields).forEach(function (id) {
      const el = document.getElementById(id);
      if (el && fields[id] !== undefined) el.value = fields[id];
    });

    // Accent color swatches
    const swatches = document.querySelectorAll('#accentColorGroup .color-swatch');
    swatches.forEach(function (sw) {
      sw.classList.toggle('active', sw.getAttribute('data-color') === s.accentColor);
    });

    // Theme choice buttons
    document.querySelectorAll('.theme-choice-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-theme') === s.theme);
    });

    // Font size
    const fontSel = document.getElementById('setsFontSize');
    if (fontSel) fontSel.value = s.fontSize || 'medium';

    // Toggles
    const compactEl = document.getElementById('setsCompact');
    if (compactEl) compactEl.checked = !!s.compact;

    // Apply theme
    applyTheme(s.theme, s.accentColor);
    updateSettingsProfilePreview();
    if (typeof window.syncTeacherProfileEverywhere === 'function') {
      window.syncTeacherProfileEverywhere();
    }
  }

  /* ─── Apply Theme ─── */
  function applyTheme(theme, accentColor) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      try { localStorage.setItem('editnook_theme', 'dark'); } catch (e) {}
    } else {
      document.documentElement.removeAttribute('data-theme');
      try { localStorage.setItem('editnook_theme', 'light'); } catch (e) {}
    }
    const themeThumbIcon = document.getElementById('themeThumbIcon');
    if (themeThumbIcon) {
      themeThumbIcon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }
    if (accentColor) {
      document.documentElement.style.setProperty('--color-teal', accentColor);
    }
    document.querySelectorAll('.theme-choice-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-theme') === theme);
    });
  }

  /* ─── Collect & Save All Settings ─── */
  function saveAllSettings() {
    const s = getData();
    const f = function (id) { const el = document.getElementById(id); return el ? el.value : ''; };

    s.schoolName          = f('setSchoolName') || s.schoolName;
    if (f('setTeacherTitle'))    s.teacherTitle    = f('setTeacherTitle');
    if (f('setTeacherFirst'))    s.teacherFirst    = f('setTeacherFirst');
    if (f('setTeacherLast'))     s.teacherLast     = f('setTeacherLast');
    if (f('setTeacherRole'))     s.teacherRole     = f('setTeacherRole');
    if (f('setTeacherEmail'))    s.teacherEmail    = f('setTeacherEmail');
    if (f('setTeacherGrades'))   s.teacherGrades   = f('setTeacherGrades');
    if (f('setTeacherSubjects')) s.teacherSubjects = f('setTeacherSubjects');
    s.timezone            = f('setTimezone') || 'America/New_York';
    s.dateStandard        = f('setDateStandard') || 'DD/MM/YYYY';
    s.weekStart           = f('setWeekStart') || 'Monday';
    s.timeFormat          = f('setTimeFormat') || '12';
    s.defaultGradingScale = f('setDefaultGradingScale');
    s.passingThreshold    = parseInt(f('setPassingThreshold')) || 50;

    // Font size
    const fontSel = document.getElementById('setsFontSize');
    if (fontSel) s.fontSize = fontSel.value;

    // Compact Mode Toggle
    const compactEl = document.getElementById('setsCompact');
    if (compactEl) s.compact = compactEl.checked;

    saveData(s);
    try { localStorage.setItem('editnook_teacher_profile_saved', '1'); } catch (e) {}
    applyTheme(s.theme, s.accentColor);

    if (typeof window.syncTeacherProfileEverywhere === 'function') {
      window.syncTeacherProfileEverywhere();
    }
    showSettingsToast('Settings and institutional preferences saved!', 'success');
  }

  /* ─── Handle Route ─── */
  function handleRoute() {
    const raw = (window.location.hash || '#dashboard').replace('#', '');
    const parts = raw.split('/');
    const hash = parts[0];
    const subTab = parts[1];
    const setView = document.getElementById('settingsView');
    const placeholder = document.getElementById('placeholderPage');

    if (hash === 'settings') {
      const hideIds = [
        'dashboardView', 'schoolSetupView', 'classesStudentsView', 'planningView',
        'assessmentGradingView', 'attendanceBehaviorView', 'communicationView',
        'classroomToolsView', 'resourcesAdminView', 'professionalWellbeingView',
        'backupRestoreView', 'helpSupportView'
      ];
      hideIds.forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      if (setView) setView.style.display = 'block';
      if (placeholder) {
        placeholder.classList.remove('active');
        placeholder.style.setProperty('display', 'none', 'important');
      }

      // Highlight Settings in direct sidebar navigation
      document.querySelectorAll('.sidebar-nav .nav-item').forEach(function (item) {
        if (item.getAttribute('data-page') === 'settings') {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });

      const s = getData();
      let tabToOpen = s.activeTab || 'tabSetAppearance';
      if (subTab === 'academic' || subTab === 'tabSetAcademic') tabToOpen = 'tabSetAcademic';
      else if (subTab === 'appearance' || subTab === 'tabSetAppearance') tabToOpen = 'tabSetAppearance';
      switchSetTab(tabToOpen);
      loadSettingsUI();
      if (typeof updateSettingsProfilePreview === 'function') updateSettingsProfilePreview();
    } else {
      if (setView) setView.style.display = 'none';
    }
  }

  /* ─── Init ─── */
  function init() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Settings side-nav clicks
    const sidenav = document.getElementById('settingsSideNav');
    if (sidenav) {
      sidenav.addEventListener('click', function (e) {
        const btn = e.target.closest('.ssn-item[data-tab]');
        if (btn) switchSetTab(btn.getAttribute('data-tab'));
      });
    }

    // Save all button
    const saveBtn = document.getElementById('btnSaveAllSettings');
    if (saveBtn) saveBtn.addEventListener('click', saveAllSettings);

    // Theme choice buttons
    document.querySelectorAll('.theme-choice-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.theme-choice-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        const theme = btn.getAttribute('data-theme');
        const s = getData();
        s.theme = theme;
        saveData(s);
        applyTheme(theme, s.accentColor);
        showSettingsToast('Theme changed to ' + theme + '!', 'success');
      });
    });

    // Accent color swatches
    document.querySelectorAll('#accentColorGroup .color-swatch').forEach(function (sw) {
      sw.addEventListener('click', function () {
        document.querySelectorAll('#accentColorGroup .color-swatch').forEach(function (s) { s.classList.remove('active'); });
        sw.classList.add('active');
        const color = sw.getAttribute('data-color');
        const s = getData();
        s.accentColor = color;
        saveData(s);
        applyTheme(s.theme, color);
        showSettingsToast('Accent color updated!', 'success');
      });
    });

    ['setTeacherTitle', 'setTeacherFirst', 'setTeacherLast', 'setTeacherRole', 'setSchoolName'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateSettingsProfilePreview);
        el.addEventListener('change', updateSettingsProfilePreview);
      }
    });

    loadSettingsUI();
    updateSettingsProfilePreview();
  }

  window.switchSetTab = switchSetTab;
  window.saveAllSettings = saveAllSettings;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* === FILE: backup-restore.js === */
/**
 * EditNook Teacher OS — Backup & Restore Module (Category 12)
 * Real localStorage JSON/CSV backup, restore preview, selective export,
 * targeted import, storage meter, integrity verification, reminders,
 * audit history, demo data restore & safe factory reset.
 */
(function () {
  'use strict';

  const KEY_HISTORY  = 'editnook_backup_history';
  const KEY_REMINDER = 'editnook_backup_reminder';
  const APP_VERSION  = '2.2.0';
  const QUOTA_KB     = 5120; // Standard 5 MB browser localStorage estimate

  /* ─── Module Registry mapping localStorage keys ─────────────── */
  const MODULE_BUNDLES = [
    {
      id: 'dashboard',
      label: 'Dashboard Summary & Tasks',
      icon: 'fa-house',
      keys: ['editnook_teacher_os_data'],
      isSettings: false
    },
    {
      id: 'classes',
      label: 'Classes, Students & Support Plans',
      icon: 'fa-users',
      keys: ['editnook_teacher_os_students', 'editnook_teacher_os_classes', 'editnook_teacher_os_goals'],
      isSettings: false
    },
    {
      id: 'school',
      label: 'School Setup, Bell & Terms',
      icon: 'fa-school',
      keys: [
        'editnook_teacher_os_school_profile',
        'editnook_teacher_os_terms',
        'editnook_teacher_os_bell',
        'editnook_teacher_os_grading',
        'editnook_teacher_os_holidays'
      ],
      isSettings: false
    },
    {
      id: 'planning',
      label: 'Planning, Lessons & Reflections',
      icon: 'fa-calendar-days',
      keys: ['editnook_teacher_os_planning', 'editnook_teacher_os_lessons', 'editnook_teacher_os_reflections'],
      isSettings: false
    },
    {
      id: 'grading',
      label: 'Assignments, Gradebook & Missing Work',
      icon: 'fa-clipboard-check',
      keys: ['editnook_teacher_os_assignments', 'editnook_teacher_os_gradebook', 'editnook_teacher_os_missing_work'],
      isSettings: false
    },
    {
      id: 'attendance',
      label: 'Attendance, Behavior & Tardy Logs',
      icon: 'fa-user-check',
      keys: [
        'editnook_teacher_os_attendance_today',
        'editnook_teacher_os_behavior_points',
        'editnook_teacher_os_tardy_log',
        'editnook_teacher_os_interventions'
      ],
      isSettings: false
    },
    {
      id: 'communication',
      label: 'Parent Communication & Conferences',
      icon: 'fa-comments',
      keys: ['editnook_teacher_os_comm_logs', 'editnook_teacher_os_conferences'],
      isSettings: false
    },
    {
      id: 'tools',
      label: 'Classroom Tools, Teams & Jobs',
      icon: 'fa-screwdriver-wrench',
      keys: [
        'editnook_teacher_os_tools_teams',
        'editnook_teacher_os_tools_activities',
        'editnook_teacher_os_tools_jobs',
        'editnook_tools_point_feed'
      ],
      isSettings: false
    },
    {
      id: 'resources',
      label: 'Resources, Supplies, Budget & Notebook',
      icon: 'fa-box-archive',
      keys: [
        'editnook_res_library',
        'editnook_res_reading',
        'editnook_res_supplies',
        'editnook_res_budget',
        'editnook_res_trips',
        'editnook_res_meetings',
        'editnook_notepad',
        'editnook_res_checklist'
      ],
      isSettings: false
    },
    {
      id: 'wellbeing',
      label: 'PD Log, Wellbeing & Goals',
      icon: 'fa-heart-pulse',
      keys: ['editnook_pd_log', 'editnook_reflections', 'editnook_pro_goals', 'editnook_workload'],
      isSettings: false
    },
    {
      id: 'settings',
      label: 'App Settings, Theme & Help Tickets',
      icon: 'fa-gear',
      keys: ['editnook_settings', 'editnook_theme', 'editnook_help_onboarding', 'editnook_help_tickets'],
      isSettings: true
    }
  ];

  const SUBITEM_SPOTLIGHT_MAP = {
    bkCenter:          'bkCardCenter',
    bkCreate:          'bkCardCreate',
    bkRestore:         'bkCardRestore',
    bkReminder:        'bkCardReminder',
    bkSelectiveExport: 'bkCardSelectiveExport',
    bkDataImport:      'bkCardDataImport',
    bkHistory:         'bkCardHistory',
    bkStorage:         'bkCardStorage',
    bkVerify:          'bkCardVerify',
    bkDemoData:        'bkCardDemoData',
    bkReset:           'bkCardReset'
  };

  let pendingRestorePayload = null;
  let pendingRestoreFileName = '';
  let pendingModalConfirmFn = null;

  /* ─── Toast Helper ──────────────────────────────────────────── */
  function showBkToast(msg, type) {
    type = type || 'success';
    let tc = document.getElementById('toastContainer');
    if (!tc) {
      tc = document.createElement('div');
      tc.id = 'toastContainer';
      tc.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
      document.body.appendChild(tc);
    }
    const colors = { success: '#10b981', error: '#ef4444', info: '#0ea5e9', warning: '#f59e0b' };
    const t = document.createElement('div');
    t.style.cssText = 'background:' + (colors[type] || colors.success) + ';color:#fff;padding:12px 18px;border-radius:10px;font-size:0.86rem;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.18);min-width:220px;max-width:360px;';
    t.textContent = msg;
    tc.appendChild(t);
    setTimeout(function () {
      t.style.opacity = '0';
      t.style.transition = 'opacity 0.25s';
      setTimeout(function () { t.remove(); }, 250);
    }, 3000);
  }

  /* ─── Deterministic Checksum & Formatting ───────────────────── */
  function computeChecksum(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
    }
    return ('00000000' + (hash >>> 0).toString(16).toUpperCase()).slice(-8);
  }

  function formatBytes(bytes) {
    if (!bytes || bytes < 1024) return (bytes || 0) + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(2) + ' MB';
  }

  function countRecordsInValue(rawStr) {
    if (!rawStr) return 0;
    try {
      const parsed = JSON.parse(rawStr);
      if (Array.isArray(parsed)) return parsed.length;
      if (parsed && typeof parsed === 'object') {
        let sum = 0;
        Object.keys(parsed).forEach(function (k) {
          if (Array.isArray(parsed[k])) sum += parsed[k].length;
          else sum += 1;
        });
        return sum || 1;
      }
      return 1;
    } catch (e) {
      return rawStr.trim() ? 1 : 0;
    }
  }

  function getAllEditNookKeys() {
    const known = new Set();
    MODULE_BUNDLES.forEach(function (b) {
      b.keys.forEach(function (k) { known.add(k); });
    });
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.indexOf('editnook') === 0 || known.has(k))) {
        keys.push(k);
      }
    }
    return keys.sort();
  }

  function safeParseJson(raw) {
    try { return JSON.parse(raw); } catch (e) { return raw; }
  }

  /* ─── History & Reminder Storage ────────────────────────────── */
  function getHistory() {
    try { return JSON.parse(localStorage.getItem(KEY_HISTORY)) || []; }
    catch (e) { return []; }
  }

  function addHistoryEntry(action, label, modulesCount, sizeBytes, status) {
    const list = getHistory();
    list.unshift({
      id: 'bk-' + Date.now(),
      timestamp: new Date().toLocaleString(),
      iso: new Date().toISOString(),
      action: action,
      label: label,
      modules: modulesCount,
      size: formatBytes(sizeBytes),
      status: status || 'Success'
    });
    try {
      localStorage.setItem(KEY_HISTORY, JSON.stringify(list.slice(0, 40)));
    } catch (e) {}
  }

  function getReminderConfig() {
    const def = { enabled: true, frequency: 'weekly', time: '15:30', maxDays: 7 };
    try {
      return Object.assign({}, def, JSON.parse(localStorage.getItem(KEY_REMINDER)) || {});
    } catch (e) {
      return def;
    }
  }

  /* ─── Full Backup Builder & Downloader ──────────────────────── */
  function buildBackupPayload(includeSettings, note, onlyKeys) {
    const keysToDump = onlyKeys || getAllEditNookKeys().filter(function (k) {
      if (k === KEY_HISTORY || k === KEY_REMINDER) return false;
      if (!includeSettings && (k === 'editnook_settings' || k === 'editnook_theme')) return false;
      return true;
    });

    const dataObj = {};
    let totalRecords = 0;

    keysToDump.forEach(function (k) {
      const raw = localStorage.getItem(k);
      if (raw !== null) {
        dataObj[k] = safeParseJson(raw);
        totalRecords += countRecordsInValue(raw);
      }
    });

    const dataJson = JSON.stringify(dataObj);
    const payload = {
      app: 'EditNook Teacher OS',
      formatVersion: APP_VERSION,
      exportedAt: new Date().toISOString(),
      note: note || 'Manual Backup',
      checksum: computeChecksum(dataJson),
      stats: {
        moduleKeys: Object.keys(dataObj).length,
        totalRecords: totalRecords
      },
      data: dataObj
    };
    return payload;
  }

  function downloadBlob(filename, contentStr, mimeType) {
    const blob = new Blob([contentStr], { type: mimeType || 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  function triggerFullBackup(customNote) {
    const noteEl = document.getElementById('bkBackupNote');
    const incEl = document.getElementById('bkIncludeSettings');
    const note = customNote !== undefined ? customNote : (noteEl ? noteEl.value.trim() : '');
    const includeSettings = incEl ? incEl.checked : true;

    const payload = buildBackupPayload(includeSettings, note || 'Full Teacher OS Backup');
    const jsonStr = JSON.stringify(payload, null, 2);
    const dateSlug = new Date().toISOString().slice(0, 10);
    const fileName = 'editnook-backup-' + dateSlug + '.json';

    downloadBlob(fileName, jsonStr, 'application/json');
    addHistoryEntry('Full Backup', note || fileName, payload.stats.moduleKeys, jsonStr.length, 'Verified');
    if (noteEl) noteEl.value = '';
    refreshAllBackupPanels();
    showBkToast('Full backup downloaded (' + payload.stats.moduleKeys + ' data keys, ' + formatBytes(jsonStr.length) + ')', 'success');
  }

  /* ─── Confirmation Modal Helper ─────────────────────────────── */
  function openConfirmModal(opts) {
    const modal = document.getElementById('backupConfirmModal');
    const titleEl = document.getElementById('bkModalTitle');
    const descEl = document.getElementById('bkModalDesc');
    const typeWrap = document.getElementById('bkModalTypeWrap');
    const resetInput = document.getElementById('bkModalResetInput');
    const confirmBtn = document.getElementById('bkModalConfirmBtn');
    if (!modal) return;

    if (titleEl) titleEl.innerHTML = opts.titleHtml || 'Confirm Action';
    if (descEl) descEl.innerHTML = opts.descHtml || '';
    if (typeWrap) typeWrap.style.display = opts.requireResetWord ? 'block' : 'none';
    if (resetInput) resetInput.value = '';

    if (confirmBtn) {
      confirmBtn.textContent = opts.confirmText || 'Confirm';
      confirmBtn.className = opts.isDanger ? 'bk-btn-danger' : 'btn-primary';
    }

    pendingModalConfirmFn = function () {
      if (opts.requireResetWord) {
        const typed = resetInput ? resetInput.value.trim().toUpperCase() : '';
        if (typed !== 'RESET') {
          showBkToast('Please type RESET in capitals to confirm.', 'error');
          return;
        }
      }
      closeConfirmModal();
      if (typeof opts.onConfirm === 'function') opts.onConfirm();
    };

    modal.classList.add('active');
  }

  function closeConfirmModal() {
    const modal = document.getElementById('backupConfirmModal');
    if (modal) modal.classList.remove('active');
    pendingModalConfirmFn = null;
  }

  /* ─── Rendering: Overview & Center Stats ────────────────────── */
  function renderCenterOverview() {
    updatePreResetSnapshotUI();
    const keys = getAllEditNookKeys().filter(function (k) {
      return k !== KEY_HISTORY && k !== KEY_REMINDER;
    });
    let totalBytes = 0;
    let totalRecords = 0;
    keys.forEach(function (k) {
      const val = localStorage.getItem(k) || '';
      totalBytes += (k.length + val.length) * 2;
      totalRecords += countRecordsInValue(val);
    });

    const hist = getHistory();
    const lastBk = hist.find(function (h) {
      return h.action === 'Full Backup' || h.action === 'Safety Backup';
    });

    const healthEl = document.getElementById('bkStatHealth');
    const modEl = document.getElementById('bkStatModules');
    const sizeEl = document.getElementById('bkStatSize');
    const lastEl = document.getElementById('bkStatLastBackup');
    const pillEl = document.getElementById('bkCenterStatusPill');

    if (modEl) modEl.textContent = keys.length;
    if (sizeEl) sizeEl.textContent = formatBytes(totalBytes);
    if (lastEl) lastEl.textContent = lastBk ? lastBk.timestamp.split(',')[0] : 'Never yet';

    const pct = Math.min(100, (totalBytes / 1024 / QUOTA_KB) * 100);
    if (healthEl) healthEl.textContent = pct > 85 ? 'Near Quota' : (keys.length > 0 ? 'Protected' : 'Empty');
    if (pillEl) {
      pillEl.className = 'bk-badge ' + (pct > 85 ? 'bk-badge-amber' : 'bk-badge-green');
      pillEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> ' + totalRecords + ' Records Tracked';
    }

    // Snapshot chips per bundle
    const chipsWrap = document.getElementById('bkSnapshotChips');
    if (chipsWrap) {
      chipsWrap.innerHTML = MODULE_BUNDLES.map(function (b) {
        let count = 0;
        let present = 0;
        b.keys.forEach(function (k) {
          const v = localStorage.getItem(k);
          if (v !== null) {
            present++;
            count += countRecordsInValue(v);
          }
        });
        return '<div class="bk-snapshot-chip">' +
          '<i class="fa-solid ' + b.icon + '" style="color:var(--color-teal);"></i>' +
          '<span>' + b.label.split(',')[0] + ':</span>' +
          '<strong style="color:' + (present ? '#059669' : '#94a3b8') + ';">' + count + ' items</strong>' +
        '</div>';
      }).join('');
    }
  }

  /* ─── Rendering: Selective Export List ──────────────────────── */
  function renderSelectiveExportList() {
    const listEl = document.getElementById('bkSelectiveList');
    if (!listEl) return;

    listEl.innerHTML = MODULE_BUNDLES.map(function (b, idx) {
      let bytes = 0;
      let records = 0;
      b.keys.forEach(function (k) {
        const v = localStorage.getItem(k);
        if (v !== null) {
          bytes += v.length * 2;
          records += countRecordsInValue(v);
        }
      });
      const checked = idx < 5 ? 'checked' : '';
      return '<div class="bk-selective-item">' +
        '<label>' +
          '<input type="checkbox" class="bk-selective-cb" value="' + b.id + '" ' + checked + '>' +
          '<i class="fa-solid ' + b.icon + '" style="color:var(--color-teal);width:16px;text-align:center;"></i>' +
          '<span>' + b.label + '</span>' +
        '</label>' +
        '<span class="bk-selective-meta">' + records + ' items &bull; ' + formatBytes(bytes) + '</span>' +
      '</div>';
    }).join('');

    updateSelectiveSummary();
    listEl.querySelectorAll('.bk-selective-cb').forEach(function (cb) {
      cb.addEventListener('change', updateSelectiveSummary);
    });
  }

  function updateSelectiveSummary() {
    const checked = document.querySelectorAll('.bk-selective-cb:checked').length;
    const el = document.getElementById('bkSelectiveSummary');
    if (el) el.textContent = checked + ' module bundle' + (checked === 1 ? '' : 's') + ' selected';
  }

  /* ─── Rendering: Storage Information Breakdown ──────────────── */
  function renderStorageBreakdown() {
    const allKeys = getAllEditNookKeys();
    let usedBytes = 0;
    const rows = [];

    allKeys.forEach(function (k) {
      const val = localStorage.getItem(k) || '';
      const bytes = (k.length + val.length) * 2;
      usedBytes += bytes;
      rows.push({
        key: k,
        bytes: bytes,
        records: countRecordsInValue(val)
      });
    });

    rows.sort(function (a, b) { return b.bytes - a.bytes; });

    const usedKB = usedBytes / 1024;
    const pct = Math.min(100, (usedKB / QUOTA_KB) * 100);

    const usedLbl = document.getElementById('bkStorageUsedLabel');
    const quotaLbl = document.getElementById('bkStorageQuotaLabel');
    const barEl = document.getElementById('bkStorageMeterBar');

    if (usedLbl) usedLbl.textContent = formatBytes(usedBytes) + ' Used (' + allKeys.length + ' keys)';
    if (quotaLbl) quotaLbl.textContent = pct.toFixed(2) + '% of ' + QUOTA_KB.toLocaleString() + ' KB';
    if (barEl) {
      barEl.style.width = Math.max(2, pct) + '%';
      barEl.style.background = pct > 80
        ? 'linear-gradient(90deg, #ef4444, #f59e0b)'
        : 'linear-gradient(90deg, #14b8a6, #0ea5e9)';
    }

    const wrap = document.getElementById('bkStorageBreakdown');
    if (!wrap) return;
    if (rows.length === 0) {
      wrap.innerHTML = '<div class="bk-verify-empty">No EditNook keys stored in localStorage yet.</div>';
      return;
    }

    wrap.innerHTML = rows.map(function (r) {
      const ratio = usedBytes > 0 ? Math.max(2, Math.round((r.bytes / usedBytes) * 100)) : 0;
      const friendly = r.key.replace('editnook_teacher_os_', '').replace('editnook_', '').replace(/_/g, ' ');
      return '<div class="bk-storage-row">' +
        '<div class="bk-storage-row-top">' +
          '<span style="text-transform:capitalize;">' + friendly + ' <code style="font-size:0.7rem;color:var(--text-subtle);">(' + r.records + ' items)</code></span>' +
          '<span>' + formatBytes(r.bytes) + ' (' + ratio + '%)</span>' +
        '</div>' +
        '<div class="bk-meter-track" style="height:6px;">' +
          '<div class="bk-meter-fill" style="width:' + ratio + '%;"></div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* ─── Backup Verification Engine ────────────────────────────── */
  function runLiveStorageVerification() {
    const resultsEl = document.getElementById('bkVerifyResults');
    if (!resultsEl) return;
    const keys = getAllEditNookKeys();
    const checks = [];
    let issues = 0;

    // 1. localStorage availability
    try {
      const testKey = '__editnook_verify_probe__';
      localStorage.setItem(testKey, 'ok');
      localStorage.removeItem(testKey);
      checks.push({ level: 'ok', title: 'Browser Storage Read/Write Access', detail: 'localStorage is writable and persistent in this browser session.' });
    } catch (e) {
      issues++;
      checks.push({ level: 'err', title: 'Browser Storage Blocked', detail: 'Storage write failed: ' + e.message });
    }

    // 2. JSON parse integrity check per key
    let parsedCount = 0;
    let corruptKeys = [];
    keys.forEach(function (k) {
      const raw = localStorage.getItem(k);
      if (!raw || k === 'editnook_theme' || k === 'editnook_notepad') {
        parsedCount++;
        return;
      }
      try {
        JSON.parse(raw);
        parsedCount++;
      } catch (e) {
        corruptKeys.push(k);
      }
    });

    if (corruptKeys.length === 0) {
      checks.push({ level: 'ok', title: 'JSON Integrity Across Stored Keys', detail: parsedCount + ' / ' + keys.length + ' EditNook keys parsed cleanly with zero malformed JSON.' });
    } else {
      issues++;
      checks.push({ level: 'err', title: 'Corrupted JSON Detected', detail: 'Invalid JSON in: ' + corruptKeys.join(', ') });
    }

    // 3. Core data checks
    const studentsRaw = localStorage.getItem('editnook_teacher_os_students');
    const classesRaw = localStorage.getItem('editnook_teacher_os_classes');
    if (studentsRaw && classesRaw) {
      checks.push({
        level: 'ok',
        title: 'Core Roster & Classes Linked',
        detail: countRecordsInValue(studentsRaw) + ' students and ' + countRecordsInValue(classesRaw) + ' classes verified.'
      });
    } else {
      checks.push({
        level: 'warn',
        title: 'Core Roster Not Yet Initialized',
        detail: 'Visit Classes & Students or restore demo data if you expect preloaded rosters.'
      });
    }

    // 4. Backup recency check
    const hist = getHistory();
    const lastBk = hist.find(function (h) { return h.action === 'Full Backup'; });
    if (lastBk) {
      checks.push({ level: 'ok', title: 'Recent Manual Snapshot Found', detail: 'Last backup: ' + lastBk.timestamp + ' (' + lastBk.size + ')' });
    } else {
      checks.push({ level: 'warn', title: 'No Full Backup Recorded Yet', detail: 'Download at least one full .json backup so you always have an offline safety copy.' });
    }

    renderVerifyResults(checks, resultsEl);
    addHistoryEntry('Integrity Check', issues === 0 ? 'All live checks passed' : issues + ' issue(s) found', keys.length, 0, issues === 0 ? 'Passed' : 'Attention');
    renderBackupHistory();
    showBkToast(issues === 0 ? 'Storage verification passed!' : 'Verification found ' + issues + ' issue(s).', issues === 0 ? 'success' : 'warning');
  }

  function verifyBackupObject(obj, fileName) {
    const resultsEl = document.getElementById('bkVerifyResults');
    if (!resultsEl) return;
    const checks = [];

    if (!obj || typeof obj !== 'object') {
      checks.push({ level: 'err', title: 'Invalid File Structure', detail: 'Root JSON is not an object.' });
      renderVerifyResults(checks, resultsEl);
      return;
    }

    const hasEditNookData = obj.data && typeof obj.data === 'object';
    if (!hasEditNookData) {
      checks.push({ level: 'err', title: 'Missing EditNook Payload', detail: 'File does not contain a valid `data` object.' });
    } else {
      const keyCount = Object.keys(obj.data).length;
      checks.push({ level: 'ok', title: 'Valid EditNook Schema Detected', detail: 'File: ' + fileName + ' • Exported: ' + (obj.exportedAt || 'Unknown') + ' • Keys: ' + keyCount });

      if (obj.checksum) {
        const recalculated = computeChecksum(JSON.stringify(obj.data));
        if (recalculated === obj.checksum) {
          checks.push({ level: 'ok', title: 'Checksum Match Verified (' + obj.checksum + ')', detail: 'File contents have not been tampered with or truncated.' });
        } else {
          checks.push({ level: 'warn', title: 'Checksum Mismatch', detail: 'Expected ' + obj.checksum + ', computed ' + recalculated + '. File may have been manually edited.' });
        }
      } else {
        checks.push({ level: 'warn', title: 'No Embedded Checksum', detail: 'Older or selectively exported bundle without checksum header.' });
      }
    }

    renderVerifyResults(checks, resultsEl);
    showBkToast('Backup file inspection complete.', 'info');
  }

  function renderVerifyResults(checks, container) {
    container.innerHTML = checks.map(function (c) {
      const badgeCls = c.level === 'ok' ? 'bk-badge-green' : (c.level === 'warn' ? 'bk-badge-amber' : 'bk-badge-red');
      const label = c.level === 'ok' ? 'PASS' : (c.level === 'warn' ? 'WARN' : 'FAIL');
      return '<div class="bk-verify-item ' + (c.level === 'ok' ? '' : c.level) + '">' +
        '<div>' +
          '<div style="font-weight:700;color:var(--text-main);margin-bottom:2px;">' + c.title + '</div>' +
          '<div style="font-size:0.78rem;color:var(--text-muted);">' + c.detail + '</div>' +
        '</div>' +
        '<span class="bk-badge ' + badgeCls + '">' + label + '</span>' +
      '</div>';
    }).join('');
  }

  /* ─── Rendering: History & Reminder UI ──────────────────────── */
  function renderBackupHistory() {
    const tbody = document.getElementById('bkHistoryTableBody');
    if (!tbody) return;
    const hist = getHistory();
    if (hist.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:24px;">No backup or export activity recorded yet. Click <strong>Create Full Backup</strong> to save your first snapshot!</td></tr>';
      return;
    }
    tbody.innerHTML = hist.map(function (h) {
      const badgeCls = h.status === 'Attention' || h.status === 'Wiped' ? 'bk-badge-amber' : 'bk-badge-green';
      return '<tr>' +
        '<td style="font-size:0.8rem;">' + h.timestamp + '</td>' +
        '<td><strong>' + h.action + '</strong></td>' +
        '<td style="font-size:0.82rem;color:var(--text-muted);">' + h.label + '</td>' +
        '<td>' + h.modules + ' keys</td>' +
        '<td>' + h.size + '</td>' +
        '<td><span class="bk-badge ' + badgeCls + '">' + h.status + '</span></td>' +
      '</tr>';
    }).join('');
  }

  function loadReminderUI() {
    const cfg = getReminderConfig();
    const en = document.getElementById('bkReminderEnabled');
    const freq = document.getElementById('bkReminderFreq');
    const tm = document.getElementById('bkReminderTime');
    const days = document.getElementById('bkReminderMaxDays');
    const status = document.getElementById('bkReminderStatusText');

    if (en) en.checked = !!cfg.enabled;
    if (freq) freq.value = cfg.frequency;
    if (tm) tm.value = cfg.time;
    if (days) days.value = cfg.maxDays;
    if (status) {
      status.textContent = cfg.enabled
        ? 'Reminder active (' + cfg.frequency + ' at ' + cfg.time + ', alert after ' + cfg.maxDays + ' days)'
        : 'Backup reminders are currently paused.';
    }
  }

  /* ─── Restore & Import Execution ────────────────────────────── */
  function handleRestoreFileSelection(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const parsed = JSON.parse(e.target.result);
        const dataMap = (parsed && parsed.data && typeof parsed.data === 'object') ? parsed.data : parsed;
        if (!dataMap || typeof dataMap !== 'object' || Object.keys(dataMap).length === 0) {
          showBkToast('Selected file does not contain valid EditNook backup data.', 'error');
          return;
        }
        pendingRestorePayload = parsed;
        pendingRestoreFileName = file.name;

        const box = document.getElementById('bkRestorePreview');
        const fnEl = document.getElementById('bkRestoreFileName');
        const metaEl = document.getElementById('bkRestoreMeta');
        const keys = Object.keys(dataMap);
        let recCount = 0;
        keys.forEach(function (k) {
          const val = dataMap[k];
          recCount += Array.isArray(val) ? val.length : (val && typeof val === 'object' ? Object.keys(val).length : 1);
        });

        if (fnEl) fnEl.textContent = file.name;
        if (metaEl) {
          metaEl.innerHTML =
            'App: <strong>' + (parsed.app || 'EditNook Export') + '</strong> &bull; ' +
            'Date: <strong>' + (parsed.exportedAt ? new Date(parsed.exportedAt).toLocaleString() : 'Unknown') + '</strong><br>' +
            'Contains <strong>' + keys.length + ' module keys</strong> and <strong>~' + recCount + ' records</strong>.' +
            (parsed.note ? ' Note: <em>' + parsed.note + '</em>' : '');
        }
        if (box) box.style.display = 'block';
        showBkToast('Backup preview ready. Click Restore Selected Backup to apply.', 'info');
      } catch (err) {
        showBkToast('Could not parse JSON file: ' + err.message, 'error');
      }
    };
    reader.readAsText(file);
  }

  function applyPendingRestore() {
    if (!pendingRestorePayload) return;
    const dataMap = (pendingRestorePayload.data && typeof pendingRestorePayload.data === 'object')
      ? pendingRestorePayload.data
      : pendingRestorePayload;
    const modeRadio = document.querySelector('input[name="bkRestoreMode"]:checked');
    const mode = modeRadio ? modeRadio.value : 'replace';
    const keys = Object.keys(dataMap);

    openConfirmModal({
      titleHtml: '<i class="fa-solid fa-rotate" style="color:#6366f1;margin-right:8px;"></i>Restore Backup?',
      descHtml: 'This will restore <strong>' + keys.length + ' data modules</strong> from <code>' + pendingRestoreFileName + '</code> using <strong>' + (mode === 'replace' ? 'Replace Current Data' : 'Merge Missing Keys Only') + '</strong> mode. The page will refresh once applied.',
      confirmText: 'Restore Now',
      isDanger: false,
      onConfirm: function () {
        let applied = 0;
        keys.forEach(function (k) {
          if (k === KEY_HISTORY) return;
          if (mode === 'merge' && localStorage.getItem(k) !== null) return;
          const val = dataMap[k];
          localStorage.setItem(k, typeof val === 'string' ? val : JSON.stringify(val));
          applied++;
        });
        addHistoryEntry('Restore (' + mode + ')', pendingRestoreFileName, applied, JSON.stringify(dataMap).length, 'Restored');
        pendingRestorePayload = null;
        showBkToast('Backup restored (' + applied + ' keys)! Reloading workspace...', 'success');
        setTimeout(function () { window.location.reload(); }, 900);
      }
    });
  }

  /* ─── Selective Export & Targeted Import ────────────────────── */
  function runSelectiveExport() {
    const selectedIds = Array.from(document.querySelectorAll('.bk-selective-cb:checked')).map(function (cb) {
      return cb.value;
    });
    if (selectedIds.length === 0) {
      showBkToast('Please select at least one module bundle to export.', 'warning');
      return;
    }
    const format = document.getElementById('bkExportFormat') ? document.getElementById('bkExportFormat').value : 'json';
    const keys = [];
    MODULE_BUNDLES.forEach(function (b) {
      if (selectedIds.indexOf(b.id) !== -1) {
        b.keys.forEach(function (k) { keys.push(k); });
      }
    });

    const dateSlug = new Date().toISOString().slice(0, 10);
    if (format === 'json') {
      const payload = buildBackupPayload(true, 'Selective Export (' + selectedIds.join(', ') + ')', keys);
      const str = JSON.stringify(payload, null, 2);
      downloadBlob('editnook-selective-' + dateSlug + '.json', str, 'application/json');
      addHistoryEntry('Selective JSON Export', selectedIds.join(', '), payload.stats.moduleKeys, str.length, 'Exported');
      renderBackupHistory();
      showBkToast('Exported ' + selectedIds.length + ' module bundles as JSON!', 'success');
    } else {
      // CSV spreadsheet export across selected array modules
      const lines = ['Module,Key,Index,Record_Summary'];
      keys.forEach(function (k) {
        const raw = localStorage.getItem(k);
        if (!raw) return;
        const parsed = safeParseJson(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach(function (row, idx) {
            const summary = JSON.stringify(row).replace(/"/g, '""');
            lines.push('"' + k + '","' + k + '",' + (idx + 1) + ',"' + summary + '"');
          });
        } else {
          const summary = JSON.stringify(parsed).replace(/"/g, '""');
          lines.push('"' + k + '","' + k + '",1,"' + summary + '"');
        }
      });
      const csvStr = lines.join('\r\n');
      downloadBlob('editnook-export-' + dateSlug + '.csv', csvStr, 'text/csv;charset=utf-8;');
      addHistoryEntry('Selective CSV Export', selectedIds.join(', '), keys.length, csvStr.length, 'Exported');
      renderBackupHistory();
      showBkToast('Spreadsheet CSV downloaded (' + (lines.length - 1) + ' rows)!', 'success');
    }
  }

  function parseCsvToStudents(csvText) {
    const rows = csvText.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (rows.length < 2) return [];
    const headers = rows[0].split(',').map(function (h) { return h.trim().toLowerCase().replace(/^"|"$/g, ''); });
    const out = [];
    for (let i = 1; i < rows.length; i++) {
      const cols = rows[i].split(',').map(function (c) { return c.trim().replace(/^"|"$/g, ''); });
      if (!cols[0]) continue;
      const obj = {
        id: 'stu-imp-' + Date.now() + '-' + i,
        rollNo: cols[headers.indexOf('rollno')] || cols[headers.indexOf('roll')] || ('STU-IMP-' + (100 + i)),
        name: cols[headers.indexOf('name')] !== undefined ? cols[headers.indexOf('name')] : cols[0],
        class: cols[headers.indexOf('class')] !== undefined ? cols[headers.indexOf('class')] : (cols[1] || 'Grade 5 – Maple'),
        gender: cols[headers.indexOf('gender')] || 'Female',
        attendance: 95,
        grade: cols[headers.indexOf('grade')] || 'A (90%)',
        status: 'Active',
        parent: cols[headers.indexOf('parent')] || 'Guardian',
        phone: cols[headers.indexOf('phone')] || '(555) 000-0000'
      };
      out.push(obj);
    }
    return out;
  }

  function previewOrRunImport(execute) {
    const target = document.getElementById('bkImportTarget') ? document.getElementById('bkImportTarget').value : 'auto';
    const mode = document.getElementById('bkImportMode') ? document.getElementById('bkImportMode').value : 'merge';
    const rawText = document.getElementById('bkImportRawText') ? document.getElementById('bkImportRawText').value.trim() : '';
    const box = document.getElementById('bkImportPreviewBox');

    if (!rawText) {
      showBkToast('Please upload a file or paste JSON/CSV content first.', 'warning');
      return;
    }

    let parsedData = null;
    let detectedKind = 'JSON';
    try {
      parsedData = JSON.parse(rawText);
    } catch (e) {
      detectedKind = 'CSV';
      parsedData = parseCsvToStudents(rawText);
    }

    if (detectedKind === 'CSV') {
      if (!parsedData.length) {
        showBkToast('CSV must contain a header row and at least one student row.', 'error');
        return;
      }
      const destKey = target === 'auto' ? 'editnook_teacher_os_students' : target;
      if (box) {
        box.style.display = 'block';
        box.innerHTML = '<div class="bk-preview-title"><i class="fa-solid fa-table" style="color:#10b981;"></i> CSV Parsed: ' + parsedData.length + ' Student Records Ready</div>' +
          '<div class="bk-preview-meta">Target key: <code>' + destKey + '</code> &bull; First row: <strong>' + parsedData[0].name + '</strong> (' + parsedData[0].class + ')</div>';
      }
      if (execute) {
        let finalArr = parsedData;
        if (mode === 'merge') {
          const cur = safeParseJson(localStorage.getItem(destKey) || '[]');
          finalArr = (Array.isArray(cur) ? cur : []).concat(parsedData);
        }
        localStorage.setItem(destKey, JSON.stringify(finalArr));
        addHistoryEntry('CSV Import', destKey, 1, rawText.length, 'Imported');
        refreshAllBackupPanels();
        showBkToast('Imported ' + parsedData.length + ' records into ' + destKey + '!', 'success');
      }
      return;
    }

    // JSON path
    const dataMap = (parsedData && parsedData.data && typeof parsedData.data === 'object') ? parsedData.data : null;
    if (target === 'auto' && dataMap) {
      const kCount = Object.keys(dataMap).length;
      if (box) {
        box.style.display = 'block';
        box.innerHTML = '<div class="bk-preview-title"><i class="fa-solid fa-code" style="color:#6366f1;"></i> EditNook Multi-Module JSON Detected</div>' +
          '<div class="bk-preview-meta">' + kCount + ' modules ready for <strong>' + mode + '</strong> import.</div>';
      }
      if (execute) {
        Object.keys(dataMap).forEach(function (k) {
          if (mode === 'merge' && Array.isArray(dataMap[k])) {
            const cur = safeParseJson(localStorage.getItem(k) || '[]');
            const merged = (Array.isArray(cur) ? cur : []).concat(dataMap[k]);
            localStorage.setItem(k, JSON.stringify(merged));
          } else {
            localStorage.setItem(k, typeof dataMap[k] === 'string' ? dataMap[k] : JSON.stringify(dataMap[k]));
          }
        });
        addHistoryEntry('JSON Import', kCount + ' modules', kCount, rawText.length, 'Imported');
        refreshAllBackupPanels();
        showBkToast('JSON data imported across ' + kCount + ' module(s)!', 'success');
      }
    } else if (target !== 'auto') {
      const count = Array.isArray(parsedData) ? parsedData.length : 1;
      if (box) {
        box.style.display = 'block';
        box.innerHTML = '<div class="bk-preview-title"><i class="fa-solid fa-check-circle" style="color:#10b981;"></i> Valid Module JSON (' + count + ' item(s))</div>' +
          '<div class="bk-preview-meta">Target: <code>' + target + '</code> (' + mode + ')</div>';
      }
      if (execute) {
        if (mode === 'merge' && Array.isArray(parsedData)) {
          const cur = safeParseJson(localStorage.getItem(target) || '[]');
          localStorage.setItem(target, JSON.stringify((Array.isArray(cur) ? cur : []).concat(parsedData)));
        } else {
          localStorage.setItem(target, JSON.stringify(parsedData));
        }
        addHistoryEntry('Module Import', target, 1, rawText.length, 'Imported');
        refreshAllBackupPanels();
        showBkToast('Imported successfully into ' + target + '!', 'success');
      }
    } else {
      showBkToast('For raw array JSON, select a specific Target Module from the dropdown.', 'warning');
    }
  }

  /* ─── Demo Restore & Start Fresh Reset ──────────────────────── */
  function executeDemoRestore() {
    const keepSettings = document.getElementById('bkDemoKeepSettings')
      ? document.getElementById('bkDemoKeepSettings').checked
      : true;

    const allKeys = getAllEditNookKeys();
    allKeys.forEach(function (k) {
      if (k === KEY_HISTORY || k === KEY_REMINDER) return;
      if (keepSettings && (k === 'editnook_settings' || k === 'editnook_theme')) return;
      localStorage.removeItem(k);
    });
    if (window.TeacherOSData && typeof window.TeacherOSData.reset === 'function') {
      window.TeacherOSData.reset();
    }
    addHistoryEntry('Restore Demo Data', keepSettings ? 'Kept Settings' : 'Full Demo Reset', allKeys.length, 0, 'Restored');
    showBkToast('Demo classroom data restored! Reloading app...', 'success');
    setTimeout(function () { window.location.reload(); }, 850);
  }

  function executeFactoryReset() {
    const autoBk = document.getElementById('bkResetAutoBackup')
      ? document.getElementById('bkResetAutoBackup').checked
      : true;
    const keepSettings = document.getElementById('bkResetKeepSettings')
      ? document.getElementById('bkResetKeepSettings').checked
      : true;

    // Always create pre-reset safety snapshot in localStorage for 1-click undo
    const payload = buildBackupPayload(true, 'Pre-Reset Safety Backup');
    const str = JSON.stringify(payload, null, 2);
    try {
      localStorage.setItem('editnook_pre_reset_snapshot', JSON.stringify({
        timestamp: new Date().toISOString(),
        displayDate: new Date().toLocaleString(),
        moduleCount: payload.stats.moduleKeys,
        payload: payload
      }));
    } catch (e) {}

    if (autoBk) {
      downloadBlob('editnook-pre-reset-backup-' + new Date().toISOString().slice(0, 10) + '.json', str, 'application/json');
      addHistoryEntry('Safety Backup', 'Auto Pre-Reset Snapshot', payload.stats.moduleKeys, str.length, 'Saved');
    }

    // Write clean empty collections so modules don't immediately re-seed sample mock records
    const blankArrayKeys = [
      'editnook_teacher_os_students',
      'editnook_teacher_os_classes',
      'editnook_teacher_os_goals',
      'editnook_teacher_os_terms',
      'editnook_teacher_os_bell',
      'editnook_teacher_os_holidays',
      'editnook_teacher_os_lessons',
      'editnook_teacher_os_reflections',
      'editnook_teacher_os_assignments',
      'editnook_teacher_os_missing_work',
      'editnook_teacher_os_behavior_points',
      'editnook_teacher_os_tardy_log',
      'editnook_teacher_os_interventions',
      'editnook_teacher_os_comm_logs',
      'editnook_teacher_os_conferences',
      'editnook_teacher_os_tools_teams',
      'editnook_teacher_os_tools_activities',
      'editnook_teacher_os_tools_jobs',
      'editnook_tools_point_feed',
      'editnook_res_library',
      'editnook_res_reading',
      'editnook_res_supplies',
      'editnook_res_budget',
      'editnook_res_trips',
      'editnook_res_meetings',
      'editnook_res_checklist',
      'editnook_pd_log',
      'editnook_reflections',
      'editnook_pro_goals'
    ];

    blankArrayKeys.forEach(function (k) {
      localStorage.setItem(k, JSON.stringify([]));
    });
    localStorage.setItem('editnook_teacher_os_gradebook', JSON.stringify({}));
    localStorage.setItem('editnook_teacher_os_attendance_today', JSON.stringify({}));
    localStorage.setItem('editnook_workload', JSON.stringify({ Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] }));
    localStorage.setItem('editnook_notepad', '');

    // Clean blank dashboard shell
    localStorage.setItem('editnook_teacher_os_data', JSON.stringify({
      stats: { totalStudents: 0, studentsTrend: '0', classes: 0, classesTrend: '0', assignments: 0, assignmentsTrend: '0', attendanceRate: 100, attendanceTrend: '0%' },
      weeklyOverview: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], attendance: [0, 0, 0, 0, 0], grades: [0, 0, 0, 0, 0] },
      upcomingTasks: [],
      todaySchedule: [],
      myClasses: [],
      notifications: []
    }));

    if (!keepSettings) {
      localStorage.removeItem('editnook_settings');
      localStorage.removeItem('editnook_theme');
    }

    addHistoryEntry('Factory Reset', 'Started Fresh Workspace', blankArrayKeys.length, 0, 'Wiped');
    showBkToast('Workspace reset for a fresh start! Reloading...', 'warning');
    setTimeout(function () { window.location.reload(); }, 950);
  }

  /* ─── Refresh All Dynamic Sections ──────────────────────────── */
  function refreshAllBackupPanels() {
    renderCenterOverview();
  }

  /* ─── Spotlight Card Helper ─────────────────────────────────── */
  function spotlightCard(subItemKey) {
    const cardId = SUBITEM_SPOTLIGHT_MAP[subItemKey];
    if (!cardId) return;
    const card = document.getElementById(cardId);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* ─── Master Tab Switcher ───────────────────────────────────── */
  function switchBackupTab(tabId, subItemKey) {
    renderCenterOverview();
    if (tabId === 'tabBackupDanger' || subItemKey === 'bkDemoData' || subItemKey === 'bkReset') {
      const el = document.getElementById('btnTriggerDemoRestore') || document.getElementById('btnTriggerFactoryReset');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (subItemKey === 'bkRestore') {
      const el = document.getElementById('bkCardRestore');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* ─── SPA Route Handler ─────────────────────────────────────── */
  function handleRoute() {
    const hash = (window.location.hash || '#dashboard').replace('#', '').split('/')[0];
    const bkView = document.getElementById('backupRestoreView');
    if (!bkView) return;

    if (hash === 'backup-restore') {
      const hideIds = [
        'dashboardView', 'schoolSetupView', 'classesStudentsView', 'planningView',
        'assessmentGradingView', 'attendanceBehaviorView', 'communicationView',
        'classroomToolsView', 'resourcesAdminView', 'professionalWellbeingView',
        'settingsView', 'helpSupportView'
      ];
      hideIds.forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      const placeholder = document.getElementById('placeholderPage');
      if (placeholder) placeholder.style.setProperty('display', 'none', 'important');

      bkView.style.display = 'block';

      // Update sidebar active link
      document.querySelectorAll('.sidebar-nav .nav-item').forEach(function (item) {
        if (item.getAttribute('data-page') === 'backup-restore') {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });

      renderCenterOverview();
    } else {
      bkView.style.display = 'none';
    }
  }

  /* ─── Init Event Listeners ──────────────────────────────────── */
  function init() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Top Sub-Tabs Bar
    const bar = document.getElementById('backupSubTabsBar');
    if (bar) {
      bar.addEventListener('click', function (e) {
        const btn = e.target.closest('.ws-tab');
        if (btn) switchBackupTab(btn.getAttribute('data-tab'));
      });
    }

    // Header shortcuts
    const quickBk = document.getElementById('btnQuickCreateBackup');
    if (quickBk) quickBk.addEventListener('click', function () { triggerFullBackup(); });

    const quickVerify = document.getElementById('btnQuickVerifyStorage');
    if (quickVerify) {
      quickVerify.addEventListener('click', function () {
        switchBackupTab('tabBackupStorage', 'bkVerify');
        runLiveStorageVerification();
      });
    }

    // Create & Copy Backup buttons
    const createBtn = document.getElementById('btnCreateFullBackup');
    if (createBtn) createBtn.addEventListener('click', function () { triggerFullBackup(); });

    const copyBtn = document.getElementById('btnCopyFullBackup');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const incEl = document.getElementById('bkIncludeSettings');
        const noteEl = document.getElementById('bkBackupNote');
        const payload = buildBackupPayload(incEl ? incEl.checked : true, noteEl ? noteEl.value.trim() : '');
        const str = JSON.stringify(payload, null, 2);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(str).then(function () {
            showBkToast('Full backup JSON copied to clipboard!', 'success');
          }).catch(function () {
            showBkToast('Clipboard blocked — use Download Full Backup instead.', 'warning');
          });
        } else {
          showBkToast('Clipboard unavailable — please click Download.', 'warning');
        }
      });
    }

    // Restore Dropzone
    const dropzone = document.getElementById('bkRestoreDropzone');
    const restoreInput = document.getElementById('bkRestoreFileInput');
    const browseBtn = document.getElementById('btnBrowseRestoreFile');
    if (dropzone && restoreInput) {
      dropzone.addEventListener('click', function () { restoreInput.click(); });
      if (browseBtn) {
        browseBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          restoreInput.click();
        });
      }
      restoreInput.addEventListener('change', function () {
        if (this.files && this.files[0]) handleRestoreFileSelection(this.files[0]);
      });
      dropzone.addEventListener('dragover', function (e) { e.preventDefault(); dropzone.classList.add('dragover'); });
      dropzone.addEventListener('dragleave', function () { dropzone.classList.remove('dragover'); });
      dropzone.addEventListener('drop', function (e) {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleRestoreFileSelection(e.dataTransfer.files[0]);
        }
      });
    }

    const execRestoreBtn = document.getElementById('btnExecuteRestore');
    if (execRestoreBtn) execRestoreBtn.addEventListener('click', applyPendingRestore);

    const cancelRestoreBtn = document.getElementById('btnCancelRestore');
    if (cancelRestoreBtn) {
      cancelRestoreBtn.addEventListener('click', function () {
        pendingRestorePayload = null;
        if (restoreInput) restoreInput.value = '';
        const box = document.getElementById('bkRestorePreview');
        if (box) box.style.display = 'none';
      });
    }

    // Selective Export
    const selAllBtn = document.getElementById('btnSelectAllExport');
    if (selAllBtn) {
      selAllBtn.addEventListener('click', function () {
        document.querySelectorAll('.bk-selective-cb').forEach(function (c) { c.checked = true; });
        updateSelectiveSummary();
      });
    }
    const deselAllBtn = document.getElementById('btnDeselectAllExport');
    if (deselAllBtn) {
      deselAllBtn.addEventListener('click', function () {
        document.querySelectorAll('.bk-selective-cb').forEach(function (c) { c.checked = false; });
        updateSelectiveSummary();
      });
    }
    const selExportBtn = document.getElementById('btnSelectiveExport');
    if (selExportBtn) selExportBtn.addEventListener('click', runSelectiveExport);

    // Targeted Import
    const importFileInput = document.getElementById('bkImportFileInput');
    if (importFileInput) {
      importFileInput.addEventListener('change', function () {
        const f = this.files && this.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = function (ev) {
          const area = document.getElementById('bkImportRawText');
          if (area) area.value = ev.target.result;
          previewOrRunImport(false);
        };
        r.readAsText(f);
      });
    }
    const prevImportBtn = document.getElementById('btnPreviewDataImport');
    if (prevImportBtn) prevImportBtn.addEventListener('click', function () { previewOrRunImport(false); });
    const runImportBtn = document.getElementById('btnRunDataImport');
    if (runImportBtn) runImportBtn.addEventListener('click', function () { previewOrRunImport(true); });

    // Storage & Verify
    const refStorageBtn = document.getElementById('btnRefreshStorage');
    if (refStorageBtn) {
      refStorageBtn.addEventListener('click', function () {
        renderStorageBreakdown();
        showBkToast('Storage metrics refreshed.', 'info');
      });
    }

    const optStorageBtn = document.getElementById('btnOptimizeStorage');
    if (optStorageBtn) {
      optStorageBtn.addEventListener('click', function () {
        let removed = 0;
        getAllEditNookKeys().forEach(function (k) {
          const v = localStorage.getItem(k);
          if (v === '' || v === 'null' || v === 'undefined') {
            if (k !== 'editnook_notepad') {
              localStorage.removeItem(k);
              removed++;
            }
          }
        });
        refreshAllBackupPanels();
        showBkToast(removed ? ('Cleaned ' + removed + ' empty storage keys.') : 'Storage is already clean and optimized!', 'success');
      });
    }

    const verifyLiveBtn = document.getElementById('btnVerifyLiveStorage');
    if (verifyLiveBtn) verifyLiveBtn.addEventListener('click', runLiveStorageVerification);

    const verifyFileInp = document.getElementById('bkVerifyFileInput');
    if (verifyFileInp) {
      verifyFileInp.addEventListener('change', function () {
        const f = this.files && this.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = function (ev) {
          try {
            verifyBackupObject(JSON.parse(ev.target.result), f.name);
          } catch (err) {
            renderVerifyResults([{ level: 'err', title: 'Invalid JSON File', detail: err.message }], document.getElementById('bkVerifyResults'));
          }
        };
        r.readAsText(f);
      });
    }

    // Reminder & History
    const saveRemBtn = document.getElementById('btnSaveReminder');
    if (saveRemBtn) {
      saveRemBtn.addEventListener('click', function () {
        const cfg = {
          enabled: document.getElementById('bkReminderEnabled') ? document.getElementById('bkReminderEnabled').checked : true,
          frequency: document.getElementById('bkReminderFreq') ? document.getElementById('bkReminderFreq').value : 'weekly',
          time: document.getElementById('bkReminderTime') ? document.getElementById('bkReminderTime').value : '15:30',
          maxDays: parseInt(document.getElementById('bkReminderMaxDays') ? document.getElementById('bkReminderMaxDays').value : '7', 10) || 7
        };
        localStorage.setItem(KEY_REMINDER, JSON.stringify(cfg));
        loadReminderUI();
        showBkToast('Backup reminder preferences saved!', 'success');
      });
    }

    const testRemBtn = document.getElementById('btnTestBackupReminder');
    if (testRemBtn) {
      testRemBtn.addEventListener('click', function () {
        showBkToast('Reminder: Don\'t forget to save your weekly EditNook JSON backup!', 'warning');
      });
    }

    const clearHistBtn = document.getElementById('btnClearBackupHistory');
    if (clearHistBtn) {
      clearHistBtn.addEventListener('click', function () {
        localStorage.setItem(KEY_HISTORY, JSON.stringify([]));
        renderBackupHistory();
        showBkToast('Backup history log cleared.', 'info');
      });
    }

    // Danger Zone Buttons
    const demoBtn = document.getElementById('btnTriggerDemoRestore');
    if (demoBtn) {
      demoBtn.addEventListener('click', function () {
        openConfirmModal({
          titleHtml: '<i class="fa-solid fa-wand-magic-sparkles" style="color:#14b8a6;margin-right:8px;"></i>Restore Demo Classroom Data?',
          descHtml: 'This will replace existing classroom records with EditNook\'s sample 60-student dataset across classes, schedule, lessons, gradebook, attendance, communication &amp; resources.',
          confirmText: 'Restore Demo Data',
          isDanger: false,
          onConfirm: executeDemoRestore
        });
      });
    }

    const resetBtn = document.getElementById('btnTriggerFactoryReset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        openConfirmModal({
          titleHtml: '<i class="fa-solid fa-triangle-exclamation" style="color:#ef4444;margin-right:8px;"></i>Start Fresh / Reset Classroom Data?',
          descHtml: 'This clears all current students, classes, grades, lessons, and logs so you can start a fresh blank year. (Safety backup runs automatically if checked.)',
          confirmText: 'Wipe & Start Fresh',
          isDanger: true,
          requireResetWord: true,
          onConfirm: executeFactoryReset
        });
      });
    }

    // Modal Buttons
    const closeBtn = document.getElementById('bkModalCloseBtn');
    const cancelBtn = document.getElementById('bkModalCancelBtn');
    const confirmBtn = document.getElementById('bkModalConfirmBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeConfirmModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeConfirmModal);
    if (confirmBtn) confirmBtn.addEventListener('click', function () {
      if (pendingModalConfirmFn) pendingModalConfirmFn();
    });
  }

  window.switchBackupTab = switchBackupTab;
  window.triggerEditNookFullBackup = triggerFullBackup;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Update UI for Pre-Reset Snapshot if available
  function updatePreResetSnapshotUI() {
    const raw = localStorage.getItem('editnook_pre_reset_snapshot');
    const undoBtn = document.getElementById('btnRestorePreResetSnapshot');
    const metaEl = document.getElementById('preResetSnapshotMeta');
    if (!undoBtn) return;

    if (raw) {
      try {
        const snap = JSON.parse(raw);
        undoBtn.style.display = 'inline-flex';
        if (metaEl) {
          metaEl.style.display = 'block';
          metaEl.innerHTML = '<i class="fa-solid fa-clock-rotate-left" style="color:#10b981;margin-right:4px;"></i>Safety snapshot saved: <strong>' + (snap.displayDate || 'Previous Session') + '</strong> (' + (snap.moduleCount || 'all') + ' modules)';
        }
      } catch (e) {
        undoBtn.style.display = 'inline-flex';
      }
    } else {
      undoBtn.style.display = 'none';
      if (metaEl) metaEl.style.display = 'none';
    }
  }

  window.restorePreResetSnapshot = function () {
    const raw = localStorage.getItem('editnook_pre_reset_snapshot');
    if (!raw) {
      showBkToast('No pre-reset snapshot found on this device.', 'warning');
      return;
    }
    try {
      const snapObj = JSON.parse(raw);
      const payload = snapObj.payload || snapObj;
      const dataMap = (payload.data && typeof payload.data === 'object') ? payload.data : payload;
      const keys = Object.keys(dataMap);

      openConfirmModal({
        titleHtml: '<i class="fa-solid fa-rotate-left" style="color:#10b981;margin-right:8px;"></i>Recover Pre-Reset Data?',
        descHtml: 'This will restore <strong>' + keys.length + ' data modules</strong> saved automatically before your last wipe (from ' + (snapObj.displayDate || 'previous session') + '). All students, classes, attendance and grades will be brought back.',
        confirmText: 'Yes, Restore My Data',
        isDanger: false,
        onConfirm: function () {
          let applied = 0;
          keys.forEach(function (k) {
            if (k === KEY_HISTORY) return;
            const val = dataMap[k];
            localStorage.setItem(k, typeof val === 'string' ? val : JSON.stringify(val));
            applied++;
          });
          addHistoryEntry('Undo Reset', 'Restored Pre-Wipe Snapshot', applied, JSON.stringify(dataMap).length, 'Restored');
          showBkToast('Previous data successfully recovered! Reloading...', 'success');
          setTimeout(function () { window.location.reload(); }, 900);
        }
      });
    } catch (e) {
      showBkToast('Could not restore snapshot: ' + e.message, 'danger');
    }
  };
})();

/* === FILE: help-support.js === */
/**
 * EditNook Teacher OS — Help & Support Module (Category 13)
 * Handles: Getting Started Checklist, Complete User Guide, Module Tutorials,
 * Video Storyboard Player, Searchable FAQ Accordion, System Diagnostic
 * Troubleshooter, Tips & Shortcuts, Printing/Safety/Offline Guides,
 * Support Tickets & What's New Changelog.
 */
(function () {
  'use strict';

  const KEY_ONBOARDING = 'editnook_help_onboarding';
  const KEY_TICKETS    = 'editnook_help_tickets';

  const DEFAULT_ONBOARDING = [
    { id: 'ob-school',  title: 'Configure School & Terms',        sub: 'Set academic year dates, bell schedule & holidays',   hash: '#school-setup',          done: true },
    { id: 'ob-classes', title: 'Verify Classes & Student Roster', sub: 'Check 60 student profiles or import your own CSV',    hash: '#classes-students',      done: true },
    { id: 'ob-plan',    title: 'Build Your Weekly Timetable',     sub: 'Review daily slots & create your first lesson plan',  hash: '#planning',              done: false },
    { id: 'ob-grade',   title: 'Review Grading Scale & Rubric',   sub: 'Customize percentage bands and assignment weights',   hash: '#assessment-grading',    done: false },
    { id: 'ob-att',     title: 'Mark Daily Attendance',           sub: 'Record today\'s presence & award behavior points',    hash: '#attendance-behavior',   done: false },
    { id: 'ob-backup',  title: 'Download First Safety Backup',    sub: 'Save an offline .json copy in Backup & Restore',      hash: '#backup-restore',        done: false }
  ];

  const USER_GUIDE_CHAPTERS = [
    {
      title: '1. Daily Morning Routine',
      badge: '5 min read',
      color: '#14b8a6',
      summary: 'Start on the Dashboard to inspect today\'s classes, overdue tasks, and quickly launch Attendance or Timer.',
      steps: ['Open Dashboard (#dashboard) to view KPI cards and Weekly Overview.', 'Click Daily Attendance (#attendance-behavior) to mark roll call in seconds.', 'Use Classroom Tools (#classroom-tools) for countdown timers & random student picking.']
    },
    {
      title: '2. Lesson & Unit Planning',
      badge: 'Core Workflow',
      color: '#0ea5e9',
      summary: 'Connect daily pacing, weekly matrix blocks, multi-week units, and emergency substitute folders seamlessly.',
      steps: ['Navigate to Planning (#planning) from the sidebar.', 'Draft objectives and materials in Lesson Planner or pick a template.', 'Prepare your Substitute Folder ahead of sick/leave days.']
    },
    {
      title: '3. Grading & Parent Reports',
      badge: 'Assessment',
      color: '#8b5cf6',
      summary: 'Track scores in the interactive Gradebook, flag missing work, and print polished student progress reports.',
      steps: ['Create weighted assignments in Assignments Manager (#assessment-grading).', 'Enter numeric marks in Gradebook — averages & letter bands auto-calculate.', 'Switch to Parent Progress Slips under Communication (#communication) to print or copy messages.']
    },
    {
      title: '4. Resources, Budget & PD',
      badge: 'Admin & Growth',
      color: '#f59e0b',
      summary: 'Organize printable files, reading progress, classroom supply stock levels, class budget, field trips & PD logs.',
      steps: ['Track low-stock stationery in Supplies & Wishlist (#resources-admin).', 'Keep meeting minutes & quick reminders in the Meetings & Notebook scratchpad.', 'Log workshops and weekly teaching reflections in Professional & Wellbeing (#professional-wellbeing).']
    }
  ];

  const MODULE_TUTORIALS = [
    { id: 'tut-setup',   cat: 'setup',     icon: 'fa-school',            color: '#0ea5e9', title: 'School Setup & Bell Schedule', hash: '#school-setup',          time: '3 min', desc: 'Set academic terms, holidays, weekly schedule & custom grading bands.', steps: ['Open School Setup & Schedule.', 'Run the Setup Wizard or click Calendar & Holidays to add term dates & breaks.', 'Edit period timings or Week A/B matrix under Bell & Timetable so Daily Planner syncs cleanly.'] },
    { id: 'tut-roster',  cat: 'setup',     icon: 'fa-users',             color: '#14b8a6', title: 'Classes, Profiles & Seating',  hash: '#classes-students',      time: '4 min', desc: 'Manage rosters, import CSV spreadsheets, group students & arrange seating.', steps: ['Go to Classes & Students (#classes-students).', 'Click + Add Student or open Roster Import & Export to upload a CSV roster.', 'Drag or shuffle seats inside Seating Chart and track support goals in Student Goals.'] },
    { id: 'tut-plan',    cat: 'teaching',  icon: 'fa-calendar-days',     color: '#0284c7', title: 'Daily, Weekly & Unit Plans',   hash: '#planning',              time: '5 min', desc: 'Organize lessons, curriculum pacing coverage & substitute binder.', steps: ['Open Planning (#planning).', 'Switch tabs between Daily Planner, Weekly Planner, Monthly Calendar & Unit Planner.', 'Use Lesson Copy & Rescheduling Center when assemblies shift a lesson forward.'] },
    { id: 'tut-grade',   cat: 'teaching',  icon: 'fa-clipboard-check',   color: '#8b5cf6', title: 'Gradebook & What-If Analytics',hash: '#assessment-grading',    time: '5 min', desc: 'Build rubrics, score assignments, spot missing work & forecast final grades.', steps: ['Open Assessment & Grading (#assessment-grading).', 'Add assignments in Assignments Manager, then fill scores in Gradebook.', 'Check Missing & Late Work Center and Grade Analytics before generating Report Cards.'] },
    { id: 'tut-att',     cat: 'teaching',  icon: 'fa-user-check',        color: '#10b981', title: 'Attendance, Tardy & Behavior', hash: '#attendance-behavior',   time: '3 min', desc: 'Take roll call, log tardies & award positive merit points.', steps: ['Open Attendance & Behavior (#attendance-behavior).', 'Select your class and click Present/Absent/Tardy toggles.', 'Use Behavior & Rewards Tracker to recognize positive habits or log interventions.'] },
    { id: 'tut-comm',    cat: 'classroom', icon: 'fa-comments',          color: '#ec4899', title: 'Parent Logs & PTC Scheduler',  hash: '#communication',         time: '4 min', desc: 'Send templated WhatsApp/emails, log calls & book conference slots.', steps: ['Go to Communication (#communication).', 'Copy 1-click Message Templates personalized for student progress or behavior.', 'Schedule slots in Conference Scheduler and export call logs anytime.'] },
    { id: 'tut-tools',   cat: 'classroom', icon: 'fa-screwdriver-wrench',color: '#f59e0b', title: 'Timers, Randomizer & Points',  hash: '#classroom-tools',       time: '3 min', desc: 'Run live transition timers, pick fair volunteers & run house competitions.', steps: ['Open Classroom Tools (#classroom-tools).', 'Launch Quick 5-Min Timer or Transition Timer during group work.', 'Use Random Picker to fairly call on students or divide teams in Group Generator.'] },
    { id: 'tut-res',     cat: 'classroom', icon: 'fa-box-archive',       color: '#06b6d4', title: 'Library, Budget & Trips',      hash: '#resources-admin',       time: '4 min', desc: 'Index worksheets, track reading levels, budget expenses & field trip lists.', steps: ['Open Resources & Admin (#resources-admin).', 'Monitor low stationery warnings in Supplies & Wishlist.', 'Record class funds in Classroom Budget and store scratch notes in Meetings & Notebook.'] }
  ];

  const VIDEO_TUTORIALS = [
    { id: 'vid-tour',    title: 'EditNook Teacher OS 5-Minute Tour',     duration: '04:45', gradient: 'linear-gradient(135deg,#0d9488,#0ea5e9)', hash: '#dashboard',          chapters: ['00:00 Dashboard KPI & Schedule Overview', '01:15 Navigating the 13 Sidebar Workspaces', '02:40 Using Ctrl + K Command Palette', '03:50 Light/Dark Theme & Accent Customizer'] },
    { id: 'vid-roster',  title: 'Importing Rosters & Building Seating',  duration: '03:30', gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)', hash: '#classes-students',   chapters: ['00:00 Downloading CSV Roster Template', '01:10 Bulk Importing Your Students', '02:05 Interactive 5-Column Seating Chart', '02:55 Tracking Student Support Plans'] },
    { id: 'vid-grading', title: 'Gradebook, Rubrics & Report Cards',     duration: '05:15', gradient: 'linear-gradient(135deg,#ec4899,#f43f5e)', hash: '#assessment-grading', chapters: ['00:00 Setting Weighted Categories in Settings', '01:25 Creating Assignments & Rubrics', '03:00 Identifying Missing Work', '04:10 Printing Clean Student Report Cards'] },
    { id: 'vid-backup',  title: 'Offline Safety: Backups & Restoring',   duration: '02:50', gradient: 'linear-gradient(135deg,#10b981,#14b8a6)', hash: '#backup-restore',     chapters: ['00:00 Why Local Browser Storage Is Private', '00:55 Creating Weekly .json Snapshots', '01:45 Selective CSV Export for Excel', '02:15 Verifying & Restoring Backups Safely'] }
  ];

  const FAQ_ITEMS = [
    { q: 'What is EditNook Teacher OS and how does it work?', a: 'EditNook Teacher OS is a complete, private, all-in-one digital teacher workspace designed for modern educators. It runs 100% offline inside your web browser without requiring accounts, recurring monthly subscriptions, or cloud servers. All student data, lesson plans, grades, and attendance records stay safely stored on your local device.' },
    { q: 'Where is all my classroom and student data stored?', a: 'All your data is saved privately inside your browser\'s encrypted localStorage on your own computer. Nothing is ever uploaded to external cloud servers, third-party databases, or ad trackers. It complies with student data privacy best practices (FERPA/GDPR aligned).' },
    { q: 'Will I lose my data if I close the browser tab or turn off my laptop?', a: 'No! Browser localStorage is persistent across browser restarts, reboots, and power shutdowns. Your data remains intact until you explicitly wipe it. To protect against accidental browser cache clearing or laptop hardware loss, we strongly recommend downloading regular JSON backups from the Backup & Restore Hub.' },
    { q: 'How do I backup and restore my planner?', a: 'Go to Backup & Restore Hub in the sidebar. Click \"Download Full Backup (.json)\" to export your complete workspace (classes, timetable, grades, attendance, and settings) into a single portable file. To restore, simply drag and drop your .json backup file into the Restore box.' },
    { q: 'Can I transfer my planner to another computer or laptop?', a: 'Yes, very easily! On your first computer, go to Backup & Restore Hub and click "Download Full Backup (.json)". Send that file via USB or email to your new computer. Open EditNook on the new machine, visit Backup & Restore Hub, and drop your .json file into the Restore section!' },
    { q: 'How does 1-Click WhatsApp messaging for parents work?', a: 'In the Communication Hub, each parent contact log and pre-written message template features a 1-click WhatsApp button. Clicking it instantly launches WhatsApp Web or the WhatsApp desktop/mobile app with a pre-filled, personalized note containing student progress, teacher sign-off, and school branding. No third-party API or setup required.' },
    { q: 'How do I change my school name, teacher details, and grade level?', a: 'Click on your profile avatar in the top-right header or open Settings Hub. You can update your School / Academy Name, Teacher Title, Grade Level, and Photo/Initials. Once saved, your school name instantly synchronizes across all official report cards, newsletters, and permission slips.' },
    { q: 'Can I wipe the 60 sample demo students and start fresh with my real class?', a: 'Yes! Go to Backup & Restore Hub and scroll to Workspace Maintenance & Reset. Click "Wipe & Start Fresh". The app automatically offers to download a safety backup first, then clears sample records so you start with a clean slate ready for your own students.' },
    { q: 'Can I import my student roster from an Excel sheet or CSV file?', a: 'Yes! Go to Classes & Students -> Roster Import & Export. You can download a standard CSV template or upload your existing class spreadsheet with columns for Student Name, Roll No, Grade, Parent Name, and Phone Number.' },
    { q: 'How do I print clean student reports, newsletters, or attendance sheets?', a: 'Each printable view includes dedicated "Print" and "Download Slip" buttons (or press Ctrl + P). EditNook automatically strips away the sidebar, navigation headers, and control buttons during printing, ensuring your output is formatted as a clean, professional A4 document or PDF.' },
    { q: 'How do attendance tracking and grading calculations work?', a: 'In Attendance & Behavior, marking students Present, Late, or Absent automatically updates daily percentages and chronic absence alerts. In Assessment & Grading, entering assignment scores automatically computes running averages, GPA, and letter grades using your customizable grading scale.' },
        { q: 'How do I add or delete custom columns in the Gradebook Matrix?', a: 'Open Assessment & Grading -> Gradebook Matrix. Click the \"+ Add Column\" button on the toolbar. Enter a column name (e.g. Quiz 2, Project 1, Unit Test) and maximum points (e.g. 50 or 100). The gradebook immediately adds your column and automatically recalculates student totals, percentages, and letter grades. To delete a column, click the small \"x\" icon on its column header — all grades recompute automatically.' },
    { q: 'How do I print Multiple Choice Bubble Answer Key sheets?', a: 'In Assessment & Grading -> Tests & Rubrics, locate the Test Blueprint section and click \"Bubble Answer Key\". An interactive OMR bubble sheet modal opens with options for 20, 30, or 50 questions with (A)(B)(C)(D) bubbles, exam header, and student details. Click \"Print Sheet\" to print a clean, professional testing sheet ready for classroom exams.' },
    { q: 'Where does Standards-Based Grading (SBG) data come from and how do I enter it?', a: 'SBG tracks student mastery on a 4-level rubric scale (Level 4: Exceeds, Level 3: Meets, Level 2: Approaching, Level 1: Emerging). You can enter scores directly by clicking on any colored pill cell in the Heatmap table to cycle through levels 1 to 4, or click \"+ Assess Student\" to record a formal evidence score with an assessment note. All mastery percentages update instantly.' },
    { q: 'How do I assign students to Classroom Houses or create a new House?', a: 'Go to Classroom Tools -> Team Points & Scoreboard. Click \"+ Add New House\" to create a custom team with its own motto, theme color, and initial points. To view or assign students, click \"View / Assign Roster\" on any house card. You can filter by class, select any student, and assign them directly to that house. You can also remove students at any time.' },
    { q: 'How do Parent Progress Slips and 1-Click WhatsApp messaging work?', a: 'In Communication Hub -> Parent Progress Slips, use the \"Select Student\" dropdown to view any enrolled student\'s personalized report. The card dynamically populates their academic standing, attendance rate, custom strengths, learning goals, and guardian phone. Click \"WhatsApp to Guardian\" to instantly launch WhatsApp with a pre-filled progress message, or click \"Print Progress Slip\" to print an isolated refrigerator-ready progress slip.' },
    { q: 'What is the purpose of the Teacher Wellbeing & Professional Growth Hub?', a: 'The Wellbeing Hub (#professional-wellbeing) is designed specifically for teacher sustainability and mental health. It provides: (1) A Weekly Reflection Journal to record teaching wins and areas for growth, (2) An interactive Weekly Workload Balance Board to distribute grading, prep, and meetings across Monday through Friday with the \"+ Add Task\" tool, and (3) A weekly wellness check-in to prevent teacher burnout and maintain institutional compliance.' },
    { q: 'How do I manage Classroom Supplies and Field Trip events?', a: 'In Resources & Admin (#resources-admin), the Supplies tab tracks stock levels and low-stock alerts. Click \"+ Add Item\" to add stationery, lab items, or wishlist requests. The Field Trips tab plans dates, costs, and chaperones. Click \"+ New Trip / Event\" to schedule an excursion and update consent slip tracking.' },    { q: 'Can video walkthroughs or tutorial sessions be added?', a: 'Yes! Video walkthroughs can be embedded at any time using YouTube, Loom, or local MP4 files. The interface is modular and ready for embedded media links whenever you create walkthrough videos for your buyers or team.' }
  ];

  const TROUBLESHOOT_TIPS = [
    { title: 'Changes didn\'t persist after reopening', fix: 'Make sure you are NOT browsing in Incognito / Private Browsing mode and your browser isn\'t set to "Clear cookies & site data on exit".' },
    { title: 'Sidebar view shows overlapping sections', fix: 'Press Ctrl + Shift + R (hard refresh) or open Help -> System Diagnostic to confirm all 13 module scripts loaded properly.' },
    { title: 'Student CSV import columns misaligned', fix: 'Use a header row with exact column names like: Name,Class,RollNo,Grade,Parent,Phone (comma-separated, UTF-8).' },
    { title: 'Storage almost full warning', fix: 'Open Backup & Restore -> Storage Information, download a Full Backup first, then click "Clean Unused / Empty Keys".' }
  ];

  const SHORTCUTS_LIST = [
    { keys: 'Ctrl + K',   desc: 'Open Quick Command Palette & Jump to Any Module' },
    { keys: 'Esc',        desc: 'Close Active Modal, Search Overlay, or Popover' },
    { keys: 'Ctrl + P',   desc: 'Print Active Workspace / Export Clean PDF Report' },
    { keys: 'Ctrl + + / -', desc: 'Zoom Workspace UI Size Up or Down' },
    { keys: '#hash URLs', desc: 'Bookmark Direct Modules (e.g. #planning, #backup-restore)' }
  ];

  const WHATS_NEW = [
    { ver: 'v2.2.0', date: 'Nov 2026', title: 'Backup & Restore Center + Help & Support Suite', notes: ['Added real localStorage JSON full backup, checksum verification & restore preview.', 'Added Selective Module Export (JSON & Spreadsheet CSV) + Targeted Data Import.', 'Added live Storage Meter, Backup Reminder Scheduler & Demo/Factory Reset safety workflows.', 'Added Interactive Getting Started Checklist, Module/Video Walkthroughs, Diagnostic Troubleshooter & Ticket Logger.'] },
    { ver: 'v2.1.0', date: 'Nov 2026', title: 'Unified Settings & Dark Mode Engine', notes: ['Added 12-panel Settings workspace including Theme customizer, Accent colors, Letter Grade scale, PIN keypad & Module Visibility.'] },
    { ver: 'v2.0.0', date: 'Nov 2026', title: 'Resources, Wellbeing & Classroom Tools', notes: ['Launched Classroom Timers, Random Student Picker, House Points, Digital Resource Library, Reading Log, Supplies Inventory & PD Log.'] },
    { ver: 'v1.5.0', date: 'Oct 2026', title: 'Planning, Grading & Parent Communication', notes: ['Added Lesson/Unit Planners, Weighted Gradebook, Missing Work Center, Daily Attendance & Parent Comm Templates.'] }
  ];

  const SUBITEM_SPOTLIGHT_MAP = {
    hlpStart:        'hlpCardStart',
    hlpUserGuide:    'hlpCardUserGuide',
    hlpModTuts:      'hlpCardModTuts',
    hlpVideoTuts:    'hlpCardVideoTuts',
    hlpFAQ:          'hlpCardFAQ',
    hlpTroubleshoot: 'hlpCardTroubleshoot',
    hlpShortcuts:    'hlpCardShortcuts',
    hlpPrintGuide:   'hlpCardPrintGuide',
    hlpSafetyGuide:  'hlpCardSafetyGuide',
    hlpOfflineGuide: 'hlpCardOfflineGuide',
    hlpContact:      'hlpCardContact',
    hlpWhatsNew:     'hlpCardWhatsNew'
  };

  /* ─── Toast Helper ──────────────────────────────────────────── */
  function showHlpToast(msg, type) {
    type = type || 'success';
    let tc = document.getElementById('toastContainer');
    if (!tc) {
      tc = document.createElement('div');
      tc.id = 'toastContainer';
      tc.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
      document.body.appendChild(tc);
    }
    const colors = { success: '#10b981', error: '#ef4444', info: '#6366f1', warning: '#f59e0b' };
    const t = document.createElement('div');
    t.style.cssText = 'background:' + (colors[type] || colors.success) + ';color:#fff;padding:12px 18px;border-radius:10px;font-size:0.86rem;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.18);min-width:220px;max-width:360px;';
    t.textContent = msg;
    tc.appendChild(t);
    setTimeout(function () {
      t.style.opacity = '0';
      t.style.transition = 'opacity 0.25s';
      setTimeout(function () { t.remove(); }, 250);
    }, 3000);
  }

  /* ─── Data Helpers ──────────────────────────────────────────── */
  function getOnboarding() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY_ONBOARDING));
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (e) {}
    return DEFAULT_ONBOARDING.map(function (i) { return Object.assign({}, i); });
  }
  function saveOnboarding(list) {
    try { localStorage.setItem(KEY_ONBOARDING, JSON.stringify(list)); } catch (e) {}
  }

  function getTickets() {
    try { return JSON.parse(localStorage.getItem(KEY_TICKETS)) || []; }
    catch (e) { return []; }
  }
  function saveTickets(list) {
    try { localStorage.setItem(KEY_TICKETS, JSON.stringify(list)); } catch (e) {}
  }

  /* ─── Modal Helper ──────────────────────────────────────────── */
  function openGuideModal(title, htmlBody, targetHash) {
    const modal = document.getElementById('helpGuideModal');
    const tEl = document.getElementById('hlpModalTitle');
    const bEl = document.getElementById('hlpModalBody');
    const goBtn = document.getElementById('hlpModalGoBtn');
    if (!modal) return;
    if (tEl) tEl.innerHTML = title;
    if (bEl) bEl.innerHTML = htmlBody;
    if (goBtn) {
      goBtn.style.display = targetHash ? 'inline-flex' : 'none';
      goBtn.onclick = function () {
        modal.classList.remove('active');
        if (targetHash) window.location.hash = targetHash;
      };
    }
    modal.classList.add('active');
  }

  /* ─── Renderers ─────────────────────────────────────────────── */
  function renderOnboarding() {
    const list = getOnboarding();
    const wrap = document.getElementById('hlpOnboardingList');
    const badge = document.getElementById('hlpOnboardBadge');
    const bar = document.getElementById('hlpOnboardBar');
    if (!wrap) return;

    const doneCount = list.filter(function (i) { return i.done; }).length;
    const pct = Math.round((doneCount / list.length) * 100);
    if (badge) badge.textContent = doneCount + ' / ' + list.length + ' Completed';
    if (bar) bar.style.width = pct + '%';

    wrap.innerHTML = list.map(function (item) {
      return '<div class="hlp-onboard-item' + (item.done ? ' done' : '') + '">' +
        '<label class="hlp-onboard-left">' +
          '<input type="checkbox" ' + (item.done ? 'checked' : '') + ' data-ob-id="' + item.id + '">' +
          '<div>' +
            '<div class="hlp-onboard-title">' + item.title + '</div>' +
            '<div class="hlp-onboard-sub">' + item.sub + '</div>' +
          '</div>' +
        '</label>' +
        '<a href="' + item.hash + '" class="btn-secondary" style="padding:5px 10px;font-size:0.74rem;text-decoration:none;">Open</a>' +
      '</div>';
    }).join('');

    wrap.querySelectorAll('input[data-ob-id]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const id = this.getAttribute('data-ob-id');
        const cur = getOnboarding();
        const found = cur.find(function (x) { return x.id === id; });
        if (found) found.done = cb.checked;
        saveOnboarding(cur);
        renderOnboarding();
      });
    });
  }

  function renderUserGuide(filter) {
    const wrap = document.getElementById('hlpUserGuideGrid');
    if (!wrap) return;
    const q = (filter || '').toLowerCase();
    const list = USER_GUIDE_CHAPTERS.filter(function (ch) {
      return !q || ch.title.toLowerCase().includes(q) || ch.summary.toLowerCase().includes(q);
    });

    wrap.innerHTML = list.map(function (ch, idx) {
      return '<div class="hlp-chapter-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<span class="bk-badge" style="background:' + ch.color + '20;color:' + ch.color + ';">' + ch.badge + '</span>' +
        '</div>' +
        '<h4 style="font-size:0.94rem;font-weight:700;color:var(--text-main);margin:0 0 6px;">' + ch.title + '</h4>' +
        '<p style="font-size:0.8rem;color:var(--text-muted);line-height:1.45;margin:0 0 12px;">' + ch.summary + '</p>' +
        '<button class="btn-secondary hlp-open-chapter" data-idx="' + idx + '" style="width:100%;font-size:0.78rem;padding:6px 10px;">Read Chapter <i class="fa-solid fa-arrow-right"></i></button>' +
      '</div>';
    }).join('') || '<p style="color:var(--text-muted);font-size:0.85rem;">No guide chapters match "' + filter + '".</p>';

    wrap.querySelectorAll('.hlp-open-chapter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const ch = list[parseInt(this.getAttribute('data-idx'), 10)];
        if (!ch) return;
        const stepsHtml = '<p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:14px;">' + ch.summary + '</p>' +
          '<ol style="padding-left:20px;margin:0;display:flex;flex-direction:column;gap:10px;font-size:0.88rem;color:var(--text-main);">' +
          ch.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
          '</ol>';
        openGuideModal('<i class="fa-solid fa-book-open" style="color:' + ch.color + ';margin-right:8px;"></i>' + ch.title, stepsHtml, null);
      });
    });
  }

  function updateNetworkBadge() {
    const badge = document.getElementById('hlpNetworkStatusBadge');
    if (!badge) return;
    const online = navigator.onLine;
    badge.className = 'bk-badge ' + (online ? 'bk-badge-green' : 'bk-badge-amber');
    badge.innerHTML = online
      ? '<i class="fa-solid fa-circle-check"></i> Online &amp; Cached'
      : '<i class="fa-solid fa-plane"></i> Offline Mode Active';
  }

  function renderModuleTutorials(cat) {
    const grid = document.getElementById('hlpModuleTutorialsGrid');
    if (!grid) return;
    const activeCat = cat || 'all';
    const items = MODULE_TUTORIALS.filter(function (t) {
      return activeCat === 'all' || t.cat === activeCat;
    });

    grid.innerHTML = items.map(function (t) {
      return '<div class="hlp-tut-card">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
            '<div class="ws-header-icon" style="width:40px;height:40px;border-radius:10px;background:' + t.color + '20;color:' + t.color + ';font-size:1.05rem;box-shadow:none;"><i class="fa-solid ' + t.icon + '"></i></div>' +
            '<span class="bk-badge"><i class="fa-regular fa-clock"></i> ' + t.time + '</span>' +
          '</div>' +
          '<h4 style="font-size:0.93rem;font-weight:700;color:var(--text-main);margin:0 0 5px;">' + t.title + '</h4>' +
          '<p style="font-size:0.79rem;color:var(--text-muted);line-height:1.45;margin:0;">' + t.desc + '</p>' +
        '</div>' +
        '<div style="display:flex;gap:8px;margin-top:8px;">' +
          '<button class="btn-secondary hlp-tut-open" data-tut-id="' + t.id + '" style="flex:1;font-size:0.78rem;padding:6px 10px;">View Steps</button>' +
          '<a href="' + t.hash + '" class="btn-primary" style="font-size:0.78rem;padding:6px 12px;text-decoration:none;">Open</a>' +
        '</div>' +
      '</div>';
    }).join('');

    grid.querySelectorAll('.hlp-tut-open').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tut = MODULE_TUTORIALS.find(function (x) { return x.id === btn.getAttribute('data-tut-id'); });
        if (!tut) return;
        const html = '<p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:14px;">' + tut.desc + '</p>' +
          '<div style="display:flex;flex-direction:column;gap:10px;">' +
          tut.steps.map(function (s, i) {
            return '<div style="display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:9px;background:var(--bg-card-subtle);">' +
              '<span style="width:24px;height:24px;border-radius:50%;background:' + tut.color + ';color:#fff;font-size:0.75rem;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + (i + 1) + '</span>' +
              '<span style="font-size:0.85rem;color:var(--text-main);line-height:1.45;">' + s + '</span>' +
            '</div>';
          }).join('') +
          '</div>';
        openGuideModal('<i class="fa-solid ' + tut.icon + '" style="color:' + tut.color + ';margin-right:8px;"></i>' + tut.title, html, tut.hash);
      });
    });
  }

  function renderVideoTutorials() {
    const grid = document.getElementById('hlpVideoTutorialsGrid');
    if (!grid) return;

    grid.innerHTML = VIDEO_TUTORIALS.map(function (v) {
      return '<div class="hlp-video-card">' +
        '<div class="hlp-video-thumb" style="background:' + v.gradient + ';" data-vid-id="' + v.id + '">' +
          '<i class="fa-solid fa-circle-play"></i>' +
          '<span class="hlp-video-dur">' + v.duration + '</span>' +
        '</div>' +
        '<div>' +
          '<h4 style="font-size:0.9rem;font-weight:700;color:var(--text-main);margin:0 0 4px;">' + v.title + '</h4>' +
          '<div style="font-size:0.76rem;color:var(--text-muted);">' + v.chapters.length + ' interactive chapters included</div>' +
        '</div>' +
        '<button class="btn-secondary hlp-vid-play" data-vid-id="' + v.id + '" style="width:100%;font-size:0.78rem;padding:6px 10px;"><i class="fa-solid fa-play"></i> Launch Storyboard Walkthrough</button>' +
      '</div>';
    }).join('');

    grid.querySelectorAll('[data-vid-id]').forEach(function (el) {
      el.addEventListener('click', function () {
        const vid = VIDEO_TUTORIALS.find(function (x) { return x.id === el.getAttribute('data-vid-id'); });
        if (!vid) return;
        const html = '<div style="border-radius:12px;padding:24px;text-align:center;color:#fff;margin-bottom:16px;background:' + vid.gradient + ';">' +
          '<i class="fa-solid fa-clapperboard" style="font-size:2.2rem;margin-bottom:8px;"></i>' +
          '<div style="font-size:1rem;font-weight:700;">Interactive Guided Walkthrough (' + vid.duration + ')</div>' +
          '<div style="font-size:0.8rem;opacity:0.9;margin-top:4px;">Follow the timestamped chapters below to explore this module live.</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          vid.chapters.map(function (ch) {
            const parts = ch.split(' ');
            const ts = parts[0];
            const label = parts.slice(1).join(' ');
            return '<div style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;background:var(--bg-card-subtle);">' +
              '<span class="bk-badge bk-badge-purple">' + ts + '</span>' +
              '<span style="font-size:0.85rem;font-weight:600;color:var(--text-main);">' + label + '</span>' +
            '</div>';
          }).join('') +
        '</div>';
        openGuideModal('<i class="fa-solid fa-circle-play" style="color:#ec4899;margin-right:8px;"></i>' + vid.title, html, vid.hash);
      });
    });
  }

  function renderFAQs(filter) {
    const wrap = document.getElementById('hlpFaqList');
    if (!wrap) return;
    const q = (filter || '').toLowerCase();
    const items = FAQ_ITEMS.filter(function (f) {
      return !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
    });

    wrap.innerHTML = items.map(function (f, i) {
      return '<div class="hlp-faq-item' + (i === 0 && !q ? ' open' : '') + '">' +
        '<button type="button" class="hlp-faq-q"><span>' + f.q + '</span><i class="fa-solid fa-chevron-down"></i></button>' +
        '<div class="hlp-faq-a">' + f.a + '</div>' +
      '</div>';
    }).join('') || '<p style="color:var(--text-muted);font-size:0.85rem;">No FAQs match "' + filter + '".</p>';

    wrap.querySelectorAll('.hlp-faq-q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        this.closest('.hlp-faq-item').classList.toggle('open');
      });
    });
  }

  function renderTroubleshootAndShortcuts() {
    const tWrap = document.getElementById('hlpTroubleList');
    if (tWrap) {
      tWrap.innerHTML = TROUBLESHOOT_TIPS.map(function (t) {
        return '<div class="hlp-trouble-item">' +
          '<div class="hlp-trouble-title">' + t.title + '</div>' +
          '<div class="hlp-trouble-fix">' + t.fix + '</div>' +
        '</div>';
      }).join('');
    }

    const sWrap = document.getElementById('hlpShortcutsList');
    if (sWrap) {
      sWrap.innerHTML = SHORTCUTS_LIST.map(function (s) {
        return '<div class="hlp-shortcut-row">' +
          '<span>' + s.desc + '</span>' +
          '<kbd class="hlp-kbd">' + s.keys + '</kbd>' +
        '</div>';
      }).join('');
    }
  }

  function runHelpSystemDiagnostic() {
    const out = document.getElementById('hlpDiagResults');
    if (!out) return;

    const controllers = [
      ['Dashboard Data',    !!window.TeacherOSData],
      ['School Setup',      !!window.switchSchoolTab],
      ['Classes & Roster',  !!window.switchWorkspaceTab],
      ['Planning',          !!window.switchPlanningTab],
      ['Assessment',        !!window.switchAssessTab],
      ['Attendance',        !!window.switchAttTab],
      ['Communication',     !!window.switchCommTab],
      ['Classroom Tools',   !!window.switchToolsTab],
      ['Resources & Admin', !!window.switchResTab],
      ['Wellbeing & PD',    !!window.switchProTab],
      ['Settings',          !!window.switchSetTab],
      ['Backup & Restore',  !!window.switchBackupTab],
      ['Help & Support',    !!window.switchHelpTab]
    ];

    const loadedCount = controllers.filter(function (c) { return c[1]; }).length;
    let storageOk = false;
    try {
      localStorage.setItem('__hlp_diag__', '1');
      localStorage.removeItem('__hlp_diag__');
      storageOk = true;
    } catch (e) {}

    let editKeys = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.indexOf('editnook') === 0) editKeys++;
    }

    out.innerHTML = '<div style="display:flex;flex-direction:column;gap:8px;">' +
      '<div class="bk-verify-item"><div><strong>Module Controllers Loaded</strong><div style="font-size:0.78rem;color:var(--text-muted);">' + loadedCount + ' / ' + controllers.length + ' workspaces active</div></div><span class="bk-badge ' + (loadedCount === controllers.length ? 'bk-badge-green' : 'bk-badge-amber') + '">' + loadedCount + '/' + controllers.length + '</span></div>' +
      '<div class="bk-verify-item"><div><strong>LocalStorage Persistence</strong><div style="font-size:0.78rem;color:var(--text-muted);">' + (storageOk ? 'Writable &bull; ' + editKeys + ' stored datasets' : 'Blocked by browser policy') + '</div></div><span class="bk-badge ' + (storageOk ? 'bk-badge-green' : 'bk-badge-red') + '">' + (storageOk ? 'PASS' : 'FAIL') + '</span></div>' +
      '<div class="bk-verify-item"><div><strong>Browser Environment</strong><div style="font-size:0.78rem;color:var(--text-muted);">Network: ' + (navigator.onLine ? 'Online' : 'Offline') + ' &bull; Viewport: ' + window.innerWidth + 'px</div></div><span class="bk-badge bk-badge-green">OK</span></div>' +
    '</div>';

    showHlpToast('System diagnostic complete (' + loadedCount + '/' + controllers.length + ' modules healthy).', 'success');
  }

  function renderWhatsNewAndTickets() {
    const wnWrap = document.getElementById('hlpWhatsNewList');
    if (wnWrap) {
      wnWrap.innerHTML = WHATS_NEW.map(function (r) {
        return '<div class="hlp-release-item">' +
          '<div class="hlp-release-ver">' + r.ver + ' — ' + r.title + '<span class="hlp-release-date">' + r.date + '</span></div>' +
          '<ul class="hlp-release-notes">' + r.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' +
        '</div>';
      }).join('');
    }

    const tList = document.getElementById('hlpTicketsList');
    if (tList) {
      const tickets = getTickets();
      if (tickets.length === 0) {
        tList.innerHTML = '<div style="font-size:0.8rem;color:var(--text-muted);font-style:italic;">No support requests submitted yet.</div>';
      } else {
        tList.innerHTML = tickets.map(function (t) {
          return '<div class="hlp-ticket-row">' +
            '<div><strong>#' + t.id + ' &bull; ' + t.subject + '</strong><div style="font-size:0.73rem;color:var(--text-muted);">' + t.topic + ' &bull; ' + t.date + '</div></div>' +
            '<span class="bk-badge bk-badge-green">' + t.status + '</span>' +
          '</div>';
        }).join('');
      }
    }
  }

  /* ─── Spotlight Card Helper ─────────────────────────────────── */
  function spotlightHelpCard(subItemKey) {
    document.querySelectorAll('#helpSupportView .bk-card.bk-spotlight').forEach(function (c) {
      c.classList.remove('bk-spotlight');
    });
    const cardId = SUBITEM_SPOTLIGHT_MAP[subItemKey];
    if (!cardId) return;
    const card = document.getElementById(cardId);
    if (card) {
      card.classList.add('bk-spotlight');
      setTimeout(function () {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  }

  /* ─── Master Tab Switcher ───────────────────────────────────── */
  function switchHelpTab(tabId, subItemKey) {
    let resolvedTab = tabId || 'tabHelpStart'; if (resolvedTab === 'tabHelpTutorials') resolvedTab = 'tabHelpFAQ';

    // 1. Sub-tabs bar
    const bar = document.getElementById('helpSubTabsBar');
    if (bar) {
      bar.querySelectorAll('.ws-tab').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === resolvedTab);
      });
    }

    // 2. Highlight single sidebar sub-item accurately
    const group = document.querySelector('.nav-group[data-group="help-support"]');
    if (group) {
      const items = group.querySelectorAll('.nav-sub-item[data-help-item]');
      const targetKey = subItemKey || (function () {
        const first = group.querySelector('.nav-sub-item[data-target-help-tab="' + resolvedTab + '"]');
        return first ? first.getAttribute('data-help-item') : 'hlpStart';
      })();
      items.forEach(function (item) {
        item.classList.toggle('active', item.getAttribute('data-help-item') === targetKey);
      });
    }

    // 3. Toggle panels
    const targetPanelId = resolvedTab.replace('tabHelp', 'panelHelp');
    document.querySelectorAll('.hlp-tab-panel').forEach(function (panel) {
      panel.classList.toggle('active', panel.id === targetPanelId);
    });

    // 4. Refresh content
    renderOnboarding();
    renderUserGuide('');
    updateNetworkBadge();
    renderModuleTutorials('all');
    renderVideoTutorials();
    renderFAQs('');
    renderTroubleshootAndShortcuts();
    renderWhatsNewAndTickets();

    if (subItemKey) spotlightHelpCard(subItemKey);
  }

  /* ─── SPA Route Handler ─────────────────────────────────────── */
  function handleRoute() {
    const hash = (window.location.hash || '#dashboard').replace('#', '').split('/')[0];
    const hlpView = document.getElementById('helpSupportView');
    if (!hlpView) return;

    if (hash === 'help-support') {
      const hideIds = [
        'dashboardView', 'schoolSetupView', 'classesStudentsView', 'planningView',
        'assessmentGradingView', 'attendanceBehaviorView', 'communicationView',
        'classroomToolsView', 'resourcesAdminView', 'professionalWellbeingView',
        'settingsView', 'backupRestoreView'
      ];
      hideIds.forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      const placeholder = document.getElementById('placeholderPage');
      if (placeholder) placeholder.style.setProperty('display', 'none', 'important');

      hlpView.style.display = 'block';

      document.querySelectorAll('.nav-group').forEach(function (g) {
        g.classList.toggle('open', g.getAttribute('data-group') === 'help-support');
      });

      const activeSub = document.querySelector('.nav-group[data-group="help-support"] .nav-sub-item.active');
      const activeTabBtn = document.querySelector('#helpSubTabsBar .ws-tab.active');
      const tabId = activeSub
        ? activeSub.getAttribute('data-target-help-tab')
        : (activeTabBtn ? activeTabBtn.getAttribute('data-tab') : 'tabHelpStart');
      const subKey = activeSub ? activeSub.getAttribute('data-help-item') : 'hlpStart';
      switchHelpTab(tabId, subKey);
    } else {
      hlpView.style.display = 'none';
    }
  }

  /* ─── Init ───────────────────────────────────────────────────── */
  function init() {
    window.addEventListener('hashchange', handleRoute);
    window.addEventListener('online', updateNetworkBadge);
    window.addEventListener('offline', updateNetworkBadge);
    handleRoute();

    const bar = document.getElementById('helpSubTabsBar');
    if (bar) {
      bar.addEventListener('click', function (e) {
        const btn = e.target.closest('.ws-tab');
        if (btn) switchHelpTab(btn.getAttribute('data-tab'));
      });
    }

    const qDiag = document.getElementById('btnQuickDiagnostic');
    if (qDiag) {
      qDiag.addEventListener('click', function () {
        switchHelpTab('tabHelpFAQ', 'hlpTroubleshoot');
        runHelpSystemDiagnostic();
      });
    }

    const qCont = document.getElementById('btnQuickContact');
    if (qCont) {
      qCont.addEventListener('click', function () {
        switchHelpTab('tabHelpContact', 'hlpContact');
      });
    }

    const guideSearch = document.getElementById('hlpGuideSearch');
    if (guideSearch) {
      guideSearch.addEventListener('input', function () {
        renderUserGuide(this.value);
      });
    }

    const faqSearch = document.getElementById('hlpFaqSearch');
    if (faqSearch) {
      faqSearch.addEventListener('input', function () {
        renderFAQs(this.value);
      });
    }

    const filterPills = document.getElementById('hlpTutFilterPills');
    if (filterPills) {
      filterPills.addEventListener('click', function (e) {
        const pill = e.target.closest('.hlp-pill');
        if (!pill) return;
        filterPills.querySelectorAll('.hlp-pill').forEach(function (p) { p.classList.remove('active'); });
        pill.classList.add('active');
        renderModuleTutorials(pill.getAttribute('data-cat'));
      });
    }

    const refNetBtn = document.getElementById('btnRefreshNetworkBadge');
    if (refNetBtn) {
      refNetBtn.addEventListener('click', function () {
        updateNetworkBadge();
        showHlpToast(navigator.onLine ? 'Online & ready!' : 'Offline mode active — local edits stay safe.', 'info');
      });
    }

    const diagBtn = document.getElementById('btnRunHelpDiagnostic');
    if (diagBtn) diagBtn.addEventListener('click', runHelpSystemDiagnostic);

    const form = document.getElementById('hlpSupportForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const tickets = getTickets();
        const subj = document.getElementById('hlpTicketSubject') ? document.getElementById('hlpTicketSubject').value.trim() : 'Support Request';
        const topic = document.getElementById('hlpTicketTopic') ? document.getElementById('hlpTicketTopic').value : 'General';
        tickets.unshift({
          id: Math.floor(1000 + Math.random() * 9000),
          subject: subj,
          topic: topic,
          date: new Date().toLocaleDateString(),
          status: 'Saved / Ready'
        });
        saveTickets(tickets.slice(0, 15));
        form.reset();
        const nameEl = document.getElementById('hlpTicketName');
        if (nameEl) nameEl.value = 'Mrs. Sarah Jenkins';
        renderWhatsNewAndTickets();
        showHlpToast('Support ticket logged! You can also copy the diagnostics bundle if emailing support.', 'success');
      });
    }

    const copyDiagBtn = document.getElementById('btnCopySupportBundle');
    if (copyDiagBtn) {
      copyDiagBtn.addEventListener('click', function () {
        const info = {
          app: 'EditNook Teacher OS v2.2',
          online: navigator.onLine,
          theme: document.documentElement.getAttribute('data-theme') || 'light',
          localStorageKeys: localStorage.length,
          viewport: window.innerWidth + 'x' + window.innerHeight,
          timestamp: new Date().toISOString()
        };
        const txt = JSON.stringify(info, null, 2);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            showHlpToast('System diagnostics copied to clipboard!', 'success');
          }).catch(function () {
            showHlpToast('Diagnostics prepared (clipboard permission unavailable).', 'info');
          });
        } else {
          showHlpToast('Diagnostics ready.', 'info');
        }
      });
    }

    // Modal close buttons
    const mClose = document.getElementById('hlpModalCloseBtn');
    const mDone  = document.getElementById('hlpModalDoneBtn');
    const modal  = document.getElementById('helpGuideModal');
    if (mClose && modal) mClose.addEventListener('click', function () { modal.classList.remove('active'); });
    if (mDone && modal)  mDone.addEventListener('click', function () { modal.classList.remove('active'); });
  }

  window.switchHelpTab = switchHelpTab;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


window.__restoreLazyModuleQueue();
