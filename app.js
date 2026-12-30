const tracks = [
  { id: 'nursing', label: 'فني التمريض', exams: [
    ['السبت','9','يناير','2027-01-09','تمريض الأطفال','3 ساعات','10:00','13:00'],
    ['الاثنين','11','يناير','2027-01-11','إحصاء حيوي','ساعتين','10:00','12:00'],
    ['الأربعاء','13','يناير','2027-01-13','استراتيجيات التعليم والتثقيف الصحي','ساعتين','10:00','12:00'],
    ['السبت','16','يناير','2027-01-16','تمريض النساء والتوليد','3 ساعات','10:00','13:00'],
    ['الاثنين','18','يناير','2027-01-18','طرق البحث','ساعتين','10:00','12:00'],
    ['الأربعاء','20','يناير','2027-01-20','لغة إنجليزية','ساعتين','10:00','12:00']
  ]},
  { id: 'records', label: 'فني التسجيل الطبي والإحصاء', exams: [
    ['السبت','9','يناير','2027-01-09','إحصاء حيوي','ساعتين','14:00','16:00'],
    ['الاثنين','11','يناير','2027-01-11','السجلات الطبية','ساعتين','13:00','15:00'],
    ['الأربعاء','13','يناير','2027-01-13','طرق إحصائية','3 ساعات','13:00','16:00'],
    ['السبت','16','يناير','2027-01-16','نظم المعلومات الصحية','ساعتين','14:00','16:00'],
    ['الاثنين','18','يناير','2027-01-18','نظم الأرشفة','ساعتين','13:00','15:00'],
    ['الأربعاء','20','يناير','2027-01-20','لغة إنجليزية','ساعتين','13:00','15:00']
  ]},
  { id: 'dental', label: 'فني الأسنان', exams: [
    ['الأحد','10','يناير','2027-01-10','صناعة أطقم الأسنان الكاملة','3 ساعات','10:00','13:00'],
    ['الثلاثاء','12','يناير','2027-01-12','التشريح الوصفي وعلم النحت','ساعتين','10:00','12:00'],
    ['الخميس','14','يناير','2027-01-14','مواد صناعة الأسنان (1)','ساعتين','10:00','12:00'],
    ['الأحد','17','يناير','2027-01-17','علم الإطباق','ساعتين','10:00','12:00'],
    ['الثلاثاء','19','يناير','2027-01-19','التيجان والجسور (التعويضات الثابتة)','ساعتين','10:00','12:00'],
    ['الخميس','21','يناير','2027-01-21','لغة إنجليزية','ساعتين','10:00','12:00']
  ]},
  { id: 'labs', label: 'فني المختبرات', exams: [
    ['الأحد','10','يناير','2027-01-10','ميكروبيولوجي','3 ساعات','10:00','13:00'],
    ['الثلاثاء','12','يناير','2027-01-12','تقنيات تحاليل الدم (1)','ساعتين','10:00','12:00'],
    ['الخميس','14','يناير','2027-01-14','تكنولوجيا الأجهزة والأدوات المعملية','ساعتين','10:00','12:00'],
    ['الأحد','17','يناير','2027-01-17','كيمياء حيوية','ساعتين','10:00','12:00'],
    ['الثلاثاء','19','يناير','2027-01-19','طفيليات','ساعتين','10:00','12:00'],
    ['الخميس','21','يناير','2027-01-21','لغة إنجليزية','ساعتين','10:00','12:00']
  ]},
  { id: 'biomed', label: 'فني صيانة الأجهزة الطبية', exams: [
    ['الأحد','10','يناير','2027-01-10','إلكترونيات ودوائر كهربائية','3 ساعات','10:00','13:00'],
    ['الثلاثاء','12','يناير','2027-01-12','تقنيات أجهزة طبية','ساعتين','10:00','12:00'],
    ['الخميس','14','يناير','2027-01-14','أجهزة القياس (1)','ساعتين','10:00','12:00'],
    ['الأحد','17','يناير','2027-01-17','هندسة كهربية','ساعتين','10:00','12:00'],
    ['الثلاثاء','19','يناير','2027-01-19','كيمياء تطبيقية','ساعتين','10:00','12:00'],
    ['الخميس','21','يناير','2027-01-21','لغة إنجليزية','ساعتين','10:00','12:00']
  ]},
  { id: 'radiology', label: 'فني الأشعة والتصوير الطبي', exams: [
    ['الأحد','10','يناير','2027-01-10','تشريح إشعاعي','ساعتين','14:00','16:00'],
    ['الثلاثاء','12','يناير','2027-01-12','البيولوجيا الإشعاعية','ساعتين','13:00','15:00'],
    ['الخميس','14','يناير','2027-01-14','تكنولوجيا التصوير الإشعاعي (1)','3 ساعات','13:00','16:00'],
    ['الأحد','17','يناير','2027-01-17','تقنيات أجهزة الأشعة','ساعتين','13:00','15:00'],
    ['الثلاثاء','19','يناير','2027-01-19','التصوير الإشعاعي في الغرف المظلمة','ساعتين','13:00','15:00'],
    ['الخميس','21','يناير','2027-01-21','لغة إنجليزية','ساعتين','13:00','15:00']
  ]},
  { id: 'critical', label: 'فني رعاية حرجة وطوارئ', exams: [
    ['الأحد','10','يناير','2027-01-10','مبادئ الرعاية المركزة','ساعتين','14:00','16:00'],
    ['الثلاثاء','12','يناير','2027-01-12','تقنيات الرعاية الحرجة والطوارئ','3 ساعات','13:00','16:00'],
    ['الخميس','14','يناير','2027-01-14','تقييم المريض','ساعتين','13:00','15:00'],
    ['الأحد','17','يناير','2027-01-17','تكنولوجيا أجهزة وآلات الطوارئ والرعاية الحرجة','ساعتين','13:00','15:00'],
    ['الثلاثاء','19','يناير','2027-01-19','التوثيق وكتابة التقارير','ساعتين','13:00','15:00'],
    ['الخميس','21','يناير','2027-01-21','لغة إنجليزية','ساعتين','13:00','15:00']
  ]},
  { id: 'health', label: 'فني مراقب صحي', exams: [
    ['الأحد','10','يناير','2027-01-10','ميكروبيولوجي','ساعتين','14:00','16:00'],
    ['الثلاثاء','12','يناير','2027-01-12','وبائيات وصحة مجتمع','3 ساعات','13:00','16:00'],
    ['الخميس','14','يناير','2027-01-14','طفيليات وحشرات','ساعتين','13:00','15:00'],
    ['الأحد','17','يناير','2027-01-17','سلامة وصحة الغذاء','ساعتين','13:00','15:00'],
    ['الثلاثاء','19','يناير','2027-01-19','إحصاء حيوي','ساعة','13:00','14:00'],
    ['الخميس','21','يناير','2027-01-21','لغة إنجليزية','ساعتين','13:00','15:00']
  ]}
];

const state = { trackId: tracks[0].id, query: '', view: 'cards' };
const trackTabs = document.querySelector('#trackTabs');
const scheduleList = document.querySelector('#scheduleList');
const nextExam = document.querySelector('#nextExam');
const searchInput = document.querySelector('#searchInput');
const clearSearch = document.querySelector('#clearSearch');
const resultCount = document.querySelector('#resultCount');
const emptyState = document.querySelector('#emptyState');

const icon = (name) => {
  const icons = {
    clock: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg>',
    calendar: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="1"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>'
  };
  return icons[name];
};

function renderTabs() {
  trackTabs.innerHTML = tracks.map(track => `<button class="track-tab ${track.id === state.trackId ? 'active' : ''}" type="button" role="tab" aria-selected="${track.id === state.trackId}" data-track="${track.id}">${track.label}</button>`).join('');
  trackTabs.querySelectorAll('[data-track]').forEach(button => button.addEventListener('click', () => {
    state.trackId = button.dataset.track;
    state.query = '';
    searchInput.value = '';
    clearSearch.hidden = true;
    renderTabs();
    render();
  }));
}

function getCurrentTrack() { return tracks.find(track => track.id === state.trackId); }
function getFilteredExams() {
  const query = state.query.trim().toLocaleLowerCase('ar');
  return getCurrentTrack().exams.filter(exam => !query || `${exam[0]} ${exam[4]} ${exam[5]}`.toLocaleLowerCase('ar').includes(query));
}
function examCard(exam, index) {
  const [day, number, month, iso, subject, duration, from, to] = exam;
  return `<article class="exam-card" style="animation-delay:${Math.min(index * 35, 210)}ms"><div class="exam-date"><span class="exam-day">${day}</span><span class="exam-number">${number}</span><span class="exam-month">${month} 2027</span></div><div class="exam-info"><h3>${subject}</h3><div class="exam-details"><span class="exam-detail">${icon('clock')} <strong>${from}</strong> — ${to}</span><span class="exam-detail">${icon('calendar')} ${duration}</span></div></div></article>`;
}
function renderNextExam(track) {
  const exam = track.exams[0];
  nextExam.innerHTML = `<span class="next-label">أول امتحان في الجدول</span><h3>${track.label}</h3><div class="next-date">${exam[1]} <small>${exam[2]} 2027 · ${exam[0]}</small></div><div class="next-subject">${exam[4]}</div><div class="next-meta">${exam[5]} · من ${exam[6]} إلى ${exam[7]}</div>`;
}
function render() {
  const track = getCurrentTrack();
  const exams = getFilteredExams();
  scheduleList.className = `schedule-list ${state.view === 'list' ? 'list-view' : 'cards-view'}`;
  scheduleList.innerHTML = exams.map(examCard).join('');
  emptyState.hidden = exams.length > 0;
  resultCount.textContent = `${exams.length} من ${track.exams.length} مواد`;
  renderNextExam(track);
}

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => {
  state.view = button.dataset.view;
  document.querySelectorAll('[data-view]').forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', item === button ? 'true' : 'false'); });
  render();
}));
searchInput.addEventListener('input', (event) => { state.query = event.target.value; clearSearch.hidden = !state.query; render(); });
clearSearch.addEventListener('click', () => { state.query = ''; searchInput.value = ''; clearSearch.hidden = true; searchInput.focus(); render(); });
document.querySelector('#printButton').addEventListener('click', () => window.print());

renderTabs();
render();
