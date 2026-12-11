// SKILLZY guide: scripted replies based on keywords (no AI model connected yet).
(() => {
  const TIPS = {
    student: {'How do I check my match?':'Choose a job role, then tap every skill you already have. The feather eye shows your match.','Which course should I take?':'Look under "Courses for your missing skills". The first one covers the most.','How do I improve?':'Pick one missing skill, finish a course, build a small project, then update your skills here.'},
    institute: {'How do I add a course?':'Fill in the course name, district, weeks and seats, tap the skills it teaches, then press "Add course".','What is skill mapping?':'It shows how many skills of each job role your courses teach.','What should we add next?':'Check the "Not taught" lines under skill mapping and start there.'},
    government: {'Where is the biggest gap?':'Choose a district. The line above the demand chart names the job role with the largest gap.','How is the gap counted?':'Openings minus training seats. A course counts for a job if it teaches at least half its skills.','Can I download a report?':'Yes. Press "Download report (CSV)" and open it in Excel.'}
  };
  const box = document.createElement('div');
  box.innerHTML = `<button class="btn zy-btn" aria-expanded="false">Ask SKILLZY</button><div class="zy" role="dialog" aria-label="SKILLZY guide"><h3>SKILLZY ${ROLES[role].label}</h3><div class="zy-log" aria-live="polite"></div><div class="chips"></div><form><input aria-label="Your question" placeholder="Type a question"><button class="btn small">Send</button></form></div>`;
  document.body.append(box);
  const q = s => box.querySelector(s), log = q('.zy-log');
  const say = (t, me) => { const p = document.createElement('p'); p.textContent = t; if (me) p.className = 'me'; log.append(p); log.scrollTop = log.scrollHeight; };
  const tips = TIPS[role];
  const answer = t => {
    say(t, true);
    const words = t.toLowerCase().match(/[\p{L}\p{M}]{4,}/gu) || [];
    const best = Object.keys(tips).map(k => [k, words.filter(w => (k + ' ' + window.tr(k)).toLowerCase().includes(w)).length]).sort((a,b) => b[1]-a[1])[0];
    say(best[1] ? tips[best[0]] : 'I can answer the questions shown below for now. Tap one of them.');
  };
  say(ROLES[role].greet);
  Object.keys(tips).forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = k; b.onclick = () => answer(k); q('.chips').append(b); });
  q('.zy-btn').onclick = e => e.target.setAttribute('aria-expanded', q('.zy').classList.toggle('open'));
  q('form').onsubmit = e => { e.preventDefault(); const i = q('input'); if (i.value.trim()) answer(i.value.trim()); i.value = ''; };
})();
