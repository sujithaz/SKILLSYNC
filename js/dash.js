const JOB_NAMES = Object.keys(JOBS);
const ALL_SKILLS = [...new Set(Object.values(JOBS).flat())];
const options = (list, sel) => list.map(x => `<option value="${esc(x)}"${x===sel?' selected':''}>${esc(x)}</option>`).join('');
const chips = (list, on) => list.map(s => `<button type="button" class="chip" data-s="${esc(s)}" aria-pressed="${on.has(s)}">${esc(s)}</button>`).join('');

/* Student */
if (role === 'student') {
  const saved = store.get('student', {job:JOB_NAMES[0], have:[]});
  let have = new Set(saved.have);
  $('#job').innerHTML = options(JOB_NAMES, saved.job);
  const render = () => {
    const job = $('#job').value, need = JOBS[job];
    const missing = need.filter(s => !have.has(s));
    const pct = Math.round((need.length - missing.length) / need.length * 100);
    store.set('student', {job, have:[...have]});
    $('#skills').innerHTML = chips(need, have);
    $('#eye').style.setProperty('--p', pct); $('#pct').textContent = pct + '%';
    $('#matchText').textContent = `${need.length - missing.length} of ${need.length} skills for ${job}`;
    $('#missing').innerHTML = missing.length ? missing.map(s => `<span class="chip miss">${esc(s)}</span>`).join('') : '<p>No missing skills. You are ready to apply.</p>';
    const rec = courses().map(c => ({...c, covers:c.skills.filter(s => missing.includes(s))})).filter(c => c.covers.length).sort((a,b) => b.covers.length - a.covers.length);
    const uncovered = missing.filter(s => !rec.some(c => c.covers.includes(s)));
    $('#courses').innerHTML = rec.map(c => `<article class="panel"><h3>${esc(c.name)}</h3><p>${esc(c.district)}, ${c.weeks} weeks, ${c.seats} seats</p><p>Teaches you: <b>${c.covers.map(esc).join(', ')}</b></p></article>`).join('')
      + (uncovered.length ? `<p>No course yet for: ${uncovered.map(esc).join(', ')}.</p>` : '')
      || '<p>Nothing to suggest right now.</p>';
  };
  $('#job').onchange = render;
  $('#skills').onclick = e => { const s = e.target.dataset.s; if (!s) return; have.has(s) ? have.delete(s) : have.add(s); render(); };
  render();
}

/* Institute */
if (role === 'institute') {
  let picked = new Set();
  $('#district').innerHTML = options(Object.keys(DEMAND));
  const paintPick = () => $('#pick').innerHTML = chips(ALL_SKILLS, picked);
  const render = () => {
    const list = courses();
    $('#rows').innerHTML = list.map((c,i) => `<tr><td>${esc(c.name)}</td><td>${esc(c.district)}</td><td>${c.skills.map(esc).join(', ')}</td><td>${c.weeks}</td><td>${c.seats}</td><td><button class="chip" data-del="${i}" aria-label="Remove ${esc(c.name)}">Remove</button></td></tr>`).join('') || '<tr><td colspan="6">No courses yet. Add your first course above.</td></tr>';
    const taught = new Set(list.flatMap(c => c.skills));
    $('#map').innerHTML = Object.entries(JOBS).map(([job,need]) => {
      const n = need.filter(s => taught.has(s)).length, gap = need.filter(s => !taught.has(s));
      return `<div class="bar"><span>${job}</span><i><b style="width:${n/need.length*100}%"></b></i><span>${n} of ${need.length}</span></div>${gap.length?`<p class="note">Not taught: ${gap.join(', ')}</p>`:''}`;
    }).join('');
  };
  $('#pick').onclick = e => { const s = e.target.dataset.s; if (!s) return; picked.has(s) ? picked.delete(s) : picked.add(s); paintPick(); };
  $('#add').onsubmit = e => {
    e.preventDefault();
    const name = $('#cname').value.trim();
    if (!name || !picked.size) return $('#error').textContent = 'Enter a course name and choose at least one skill.';
    store.set('courses', [...courses(), {name, district:$('#district').value, skills:[...picked], weeks:+$('#weeks').value, seats:+$('#seats').value}]);
    $('#error').textContent = ''; e.target.reset(); picked = new Set(); paintPick(); render();
  };
  $('#rows').onclick = e => { const i = e.target.dataset.del; if (i === undefined) return; const l = courses(); l.splice(+i,1); store.set('courses', l); render(); };
  paintPick(); render();
}

/* Government */
if (role === 'government') {
  // Trained seats for a job = seats of courses in that district teaching at least half of the job's skills
  const seatsFor = (d, job) => courses().filter(c => c.district === d && JOBS[job].filter(s => c.skills.includes(s)).length >= JOBS[job].length/2).reduce((t,c) => t + c.seats, 0);
  const rowsFor = d => JOB_NAMES.map(job => { const demand = DEMAND[d][job], seats = seatsFor(d, job); return {district:d, job, demand, seats, gap:Math.max(0, demand - seats)}; });
  $('#district').innerHTML = options(['All districts', ...Object.keys(DEMAND)]);
  let current = [];
  const render = () => {
    const sel = $('#district').value, ds = sel === 'All districts' ? Object.keys(DEMAND) : [sel];
    current = ds.flatMap(rowsFor);
    const sum = (l,k) => l.reduce((t,r) => t + r[k], 0);
    $('#stats').innerHTML = [['Openings',sum(current,'demand')],['Training seats',sum(current,'seats')],['Skill gap',sum(current,'gap')]].map(([k,v]) => `<div><b>${v}</b>${k}</div>`).join('');
    const byJob = JOB_NAMES.map(j => ({job:j, demand:sum(current.filter(r=>r.job===j),'demand'), gap:sum(current.filter(r=>r.job===j),'gap')}));
    const max = Math.max(...byJob.map(r => r.demand));
    $('#demand').innerHTML = [...byJob].sort((a,b)=>b.demand-a.demand).map(r => `<div class="bar"><span>${r.job}</span><i><b style="width:${r.demand/max*100}%"></b></i><span>${r.demand} jobs</span></div>`).join('');
    const worst = [...byJob].sort((a,b)=>b.gap-a.gap)[0];
    $('#advice').textContent = worst.gap ? `Biggest gap: ${worst.job}, short by ${worst.gap} training seats. Plan new batches here first.` : 'Training seats meet demand.';
    $('#rows').innerHTML = [...current].sort((a,b)=>b.gap-a.gap).map(r => `<tr><td>${r.district}</td><td>${r.job}</td><td>${r.demand}</td><td>${r.seats}</td><td><b>${r.gap}</b></td></tr>`).join('');
  };
  $('#district').onchange = render;
  $('#csv').onclick = async () => {
    const text = 'District,Job role,Openings (sample),Training seats,Gap\n' + current.map(r => [r.district,r.job,r.demand,r.seats,r.gap].join(',')).join('\n');
    if (window.claude?.use) { const d = await window.claude.use('downloads'); if (d) await d.save({filename:'skillsync-skill-gap.csv', data:text}).catch(()=>{}); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type:'text/csv'})); a.download = 'skillsync-skill-gap.csv'; a.click();
  };
  render();
}
