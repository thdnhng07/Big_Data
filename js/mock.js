/* Invented data standing in for api.debatium.org. Every person here is fictional.
   To go live, replace SPARS and SLOTS with fetch() results of the same shape. */
const pad = n => String(n).padStart(2, '0');
const isoDay = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return isoDay(d); };
const person = (name, username, level = 'Open') => ({ name, username, level });

const SPARS = [
  { id: 's1', name: 'Friday Night WSDC', format: 'WSDC', language: 'vie', date: inDays(2), start: '20:00', end: '22:00',
    motion: 'THW ban homework in primary schools', free: true, spectators: true, judge: null,
    debaters: [person('An Demo', 'an_demo'), person('Binh Demo', 'binh_demo', 'Novice')] },
  { id: 's2', name: 'BP Open Practice', format: 'BP', language: 'eng', date: inDays(1), start: '19:30', end: '21:30',
    motion: '', free: false, spectators: true, judge: person('Judge Demo', 'judge_demo', 'Advanced'),
    debaters: ['Chi', 'Dung', 'Giang', 'Ha', 'Khoa', 'Lan', 'Minh', 'Nam'].map(n => person(`${n} Demo`, `${n.toLowerCase()}_demo`)) },
  { id: 's3', name: 'Novice Warm-up', format: 'WSDC', language: 'vie', date: inDays(3), start: '09:00', end: '11:00',
    motion: 'THBT social media does more harm than good to young people', free: true, spectators: false, judge: person('Phuc Demo', 'phuc_demo', 'Intermediate'),
    debaters: [person('Quynh Demo', 'quynh_demo', 'Novice'), person('Son Demo', 'son_demo', 'Novice'), person('Trang Demo', 'trang_demo', 'Novice')] },
  { id: 's4', name: 'Pre-tournament Prep', format: 'BP', language: 'eng', date: inDays(5), start: '20:00', end: '22:00',
    motion: 'THW abolish international sporting events', free: false, spectators: true, judge: null,
    debaters: [person('Uyen Demo', 'uyen_demo', 'Pro'), person('Viet Demo', 'viet_demo', 'Pro'), person('Yen Demo', 'yen_demo')] },
];
const seats = s => (s.format === 'WSDC' ? 6 : 8);

/* Judge availability repeats every week. day: 0 = Monday. */
const SLOTS = [
  { id: 'j1', day: 1, from: 18, to: 21, fee: 'free', format: 'all', judge: person('Judge Demo', 'judge_demo', 'Advanced'), notes: 'WSDC / BP' },
  { id: 'j2', day: 3, from: 9, to: 11, fee: 'paid', format: 'wsdc', judge: person('Phuc Demo', 'phuc_demo', 'Expert'), notes: '' },
  { id: 'j3', day: 3, from: 10, to: 13, fee: 'free', format: 'bp', judge: person('Thao Demo', 'thao_demo', 'Intermediate'), notes: '' },
  { id: 'j4', day: 5, from: 19, to: 21, fee: 'paid', format: 'all', judge: person('Judge Demo', 'judge_demo', 'Advanced'), notes: '', booked: true },
  { id: 'j5', day: 6, from: 14, to: 15, fee: 'free', format: 'wsdc', judge: person('Thao Demo', 'thao_demo', 'Intermediate'), notes: '' },
];
