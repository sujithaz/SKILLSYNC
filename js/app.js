const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k,d){ try{ return JSON.parse(localStorage.getItem('ss_'+k)) ?? d }catch(e){ return d } },
  set(k,v){ try{ localStorage.setItem('ss_'+k, JSON.stringify(v)) }catch(e){} }
};
const courses = () => store.get('courses', SEED_COURSES);
const param = new URLSearchParams(location.search).get('role') || store.get('role', null);
document.addEventListener('click', e => { const m = e.target.closest?.('a[href*="?role="]'); if (m) store.set('role', m.href.split('?role=')[1].split('#')[0]); }, true);
const role = ROLES[document.body.dataset.role] ? document.body.dataset.role : (ROLES[param] ? param : 'student');
document.body.dataset.role = role;
const img = r => `assets/skillzy-${r}.png`;

const page = document.body.dataset.page;
const isDash = page === 'dash';
const user = store.get('user_'+role, null);
$('#top').innerHTML = `<div class="wrap"><a class="brand" href="index.html">SKILLSYNC</a><nav>${
  isDash ? `<span>${esc(user?.name || 'Guest')} (${ROLES[role].label})</span><a class="btn ghost small" href="login.html?role=${role}" id="logout">Log out</a>`
         : `<a href="index.html">Home</a><a href="index.html#how">How it works</a><a class="btn small" href="login.html?role=${role}" id="navLogin">Log in</a>`
}<button type="button" class="btn ghost small" id="lang" data-no-tr>मराठी</button></nav></div>`;
if (isDash) {
  $('#logout').onclick = () => store.set('user_'+role, null);
  const r = ROLES[role];
  $('#head').innerHTML = `<div class="wrap"><img src="${img(role)}" alt="SKILLZY ${r.label} peacock mascot"><div><h1>${r.greet}</h1><p>${r.pitch}</p></div></div>`;
}

/* Home */
if (page === 'home') {
  const show = r => {
    const d = ROLES[r];
    document.body.dataset.role = r;
    $('#mascot').outerHTML = `<img id="mascot" src="${img(r)}" alt="SKILLZY ${d.label} peacock mascot">`;
    $('#greet').textContent = d.greet;
    $('#pitch').textContent = d.pitch;
    $('#start').href = `login.html?role=${r}`; $('#start').textContent = `Get started as ${d.label}`;
    $('#navLogin').href = `login.html?role=${r}`;
    document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === r));
  };
  document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => show(b.dataset.r));
  $('#cards').innerHTML = Object.entries(ROLES).map(([k,d]) =>
    `<article class="panel role-card" data-role="${k}"><img src="${img(k)}" alt=""><h3>SKILLZY ${d.label}</h3><p><b>${d.tag}</b><br>${d.pitch}</p><a class="btn" href="login.html?role=${k}">Continue as ${d.label}</a></article>`).join('');
  show(role);
}

/* Login and registration */
if (page === 'login' || page === 'register') {
  const d = ROLES[role], reg = page === 'register';
  $('#mascot').src = img(role); $('#mascot').alt = `SKILLZY ${d.label} mascot`;
  $('#greet').textContent = d.greet;
  $('#title').textContent = `${d.label} ${reg ? 'registration' : 'login'}`;
  $('#tabs').innerHTML = Object.entries(ROLES).map(([k,v]) =>
    `<button type="button" aria-pressed="${k===role}" data-r="${k}">${v.label}</button>`).join('');
  $('#tabs').onclick = e => { const r = e.target.dataset.r; if (r) { store.set('role', r); location.search = 'role=' + r; } };
  $('#swap').href = `${reg ? 'login' : 'register'}.html?role=${role}`;
  if (reg) $('#whoLabel').textContent = d.who;
  $('#form').onsubmit = e => {
    e.preventDefault();
    const email = $('#email').value.trim().toLowerCase(), pw = $('#password').value;
    if (pw.length < 6) return $('#error').textContent = 'Use a password with at least 6 characters.';
    if (reg && pw !== $('#confirm').value) return $('#error').textContent = 'The two passwords do not match. Type them again.';
    // Demo only: the password is never saved. Real authentication needs a backend.
    const known = store.get('account_'+role+'_'+email, null);
    const name = reg ? $('#name').value.trim() : (known?.name || email.split('@')[0]);
    if (reg) store.set('account_'+role+'_'+email, {name});
    store.set('user_'+role, {name, email});
    location.href = role + '.html';
  };
}
