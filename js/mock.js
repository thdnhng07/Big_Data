/* Date helpers and invented judge slots. Every person here is fictional. */
const pad = n => String(n).padStart(2, '0');
const isoDay = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const person = (name, username, level = 'Open') => ({ name, username, level });

/* Judge availability repeats every week. day: 0 = Monday. */
const SLOTS = [
  { id: 'j1', day: 1, from: 18, to: 21, fee: 'free', format: 'all', judge: person('Judge Demo', 'judge_demo', 'Advanced'), notes: 'WSDC / BP' },
  { id: 'j2', day: 3, from: 9, to: 11, fee: 'paid', format: 'wsdc', judge: person('Phuc Demo', 'phuc_demo', 'Expert'), notes: '' },
  { id: 'j3', day: 3, from: 10, to: 13, fee: 'free', format: 'bp', judge: person('Thao Demo', 'thao_demo', 'Intermediate'), notes: '' },
  { id: 'j4', day: 5, from: 19, to: 21, fee: 'paid', format: 'all', judge: person('Judge Demo', 'judge_demo', 'Advanced'), notes: '', booked: true },
  { id: 'j5', day: 6, from: 14, to: 15, fee: 'free', format: 'wsdc', judge: person('Thao Demo', 'thao_demo', 'Intermediate'), notes: '' },
];
