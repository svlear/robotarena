{
// Paste the store links here on launch day; the "coming soon" text turns into buttons.
const STORE = { ios: '', android: '' };

const $ = id => document.getElementById(id), R = window.ROBOTS, N = 24, CW = 640, CH = 440;
const KEY = ['#c2c4e0', '#4db0ff', '#b876ff', '#ffcc47'], SEASON2 = 26;
const TXT = {
  en: { rar: ['Common', 'Rare', 'Epic', 'Legendary'], all: 'All', weapon: 'Weapon', power: 'Special power', wake: 'Awakening', late: 'Arrives in an update after launch', lateGold: 'Final reward of the golden Battle Pass, arrives in an update after launch',
    st: { pw: 'Power', hp: 'Health', dmg: 'Damage', spd: 'Speed', kg: 'Weight' }, u: { spd: ' m/s', kg: ' kg' }, copied: 'Link copied', share: 'Copy link', prev: 'Previous robot', next: 'Next robot', turn: 'Turn the robot', soon: 'Coming soon to iOS and Android', choose: 'Choose…', voted: n => `You're waiting for ${n}. Tap another robot to change your vote.`, crowd: (n, w) => `${n.toLocaleString('en')} people are waiting`, lead: 'Most awaited so far', email: 'Your email', consent: 'I am 13 or older. Email me once when the game is out. <a href="privacy.html#site-en">Privacy</a>', joined: 'Done. You will hear from us on launch day.', left: 'If that address was on the list, it is gone now.', badMail: 'Check the email address.', needOk: 'Tick the box so we may email you.', busy: 'Too many tries from this network. Try again in an hour.', off: 'Could not reach the server. Try again in a moment.', ios: 'App Store', android: 'Google Play',
    slots: ['Chassis', 'Wheels', 'Weapon', 'Front armor', 'Side armor', 'Core', 'Accessory'],
    does: ['Sets the health of the whole robot and how much weight it can carry.', 'Set the speed. Lose them and the robot limps.', 'Every robot type brings its own way to hurt.', 'Takes the hits when you ram head-on.', 'Protects the flanks.', 'Holds the special power.', 'Adds extra health to the body.'],
    tapPart: 'Tap a part to see what it does.', modes: [['Online', 'Best of three rounds against a rival at your level. The only mode that moves your rank.'], ['With a friend', 'Add each other with a friend code and settle it.'], ['Trap arena', 'Saw wheels along the walls, fire in the corners. Push, don\'t get pushed.'], ['Against the AI', 'No pressure. Learn a new robot before you take it online.']],
    ranks: ['Scrap', 'Bronze', 'Steel', 'Gold', 'Plasma', 'Champion'],
    same: n => `${n} against ${n}. Same machine, so only the driver matters.`, edge: { hp: 'can take more', dmg: 'hits harder', spd: 'is faster' }, tie: 'Dead even on paper.', and: ' and ' },
  tr: { rar: ['Sıradan', 'Nadir', 'Epik', 'Efsanevi'], all: 'Hepsi', weapon: 'Silah', power: 'Özel güç', wake: 'Uyanış', late: 'Çıkıştan sonraki güncellemeyle geliyor', lateGold: 'Altın Battle Pass\'in son ödülü, çıkıştan sonraki güncellemeyle geliyor',
    st: { pw: 'Güç', hp: 'Can', dmg: 'Hasar', spd: 'Hız', kg: 'Ağırlık' }, u: { spd: ' m/sn', kg: ' kg' }, copied: 'Bağlantı kopyalandı', share: 'Bağlantıyı kopyala', prev: 'Önceki robot', next: 'Sonraki robot', turn: 'Robotu çevir', soon: 'Yakında iOS ve Android\'de', choose: 'Seç…', voted: n => `${n} için bekliyorsun. Oyunu değiştirmek için başka robota dokun.`, crowd: n => `${n.toLocaleString('tr')} kişi bekliyor`, lead: 'Şimdilik en çok beklenenler', email: 'E-posta adresin', consent: '13 yaşında veya daha büyüğüm. Oyun çıkınca bana bir kez e-posta gönderin. <a href="privacy.html#site">Gizlilik</a>', joined: 'Tamam. Çıktığı gün haber vereceğiz.', left: 'Bu adres listedeyse artık silindi.', badMail: 'E-posta adresini kontrol et.', needOk: 'E-posta gönderebilmemiz için kutuyu işaretle.', busy: 'Bu ağdan çok fazla deneme yapıldı. Bir saat sonra yeniden dene.', off: 'Sunucuya ulaşılamadı. Biraz sonra yeniden dene.', ios: 'App Store', android: 'Google Play',
    slots: ['Şasi', 'Tekerlek', 'Silah', 'Ön zırh', 'Yan zırh', 'Çekirdek', 'Aksesuar'],
    does: ['Robotun canını ve taşıyabileceği ağırlığı belirler.', 'Hızı belirler. Koparsa robot topallar.', 'Her robot türünün can yakma biçimi farklı.', 'Kafa kafaya toslayınca darbeyi karşılar.', 'Yanları korur.', 'Özel gücü taşır.', 'Gövdeye ek can verir.'],
    tapPart: 'Ne işe yaradığını görmek için bir parçaya dokun.', modes: [['Online', 'Seviyene yakın bir rakiple üç roundluk maç. Rankını yalnızca bu mod değiştirir.'], ['Arkadaşınla', 'Arkadaş koduyla ekleşin, hesabı arenada görün.'], ['Tuzaklı arena', 'Duvarlarda dişli çarklar, köşelerde alev. İt, itilme.'], ['Yapay zekâya karşı', 'Baskı yok. Yeni robotunu online\'a çıkmadan önce tanı.']],
    ranks: ['Hurda', 'Bronz', 'Çelik', 'Altın', 'Plazma', 'Şampiyon'],
    same: n => `${n}, ${n} karşısında. Makine aynı, farkı sürücü yaratır.`, edge: { hp: 'daha dayanıklı', dmg: 'daha sert vuruyor', spd: 'daha hızlı' }, tie: 'Kâğıt üstünde tam eşitlik.', and: ' ve ',
    page: { skip: 'Robotlara geç', navRobots: 'Robotlar', navVs: 'Karşılaştır', navGame: 'Oyun', h1: 'Kur. Parçala.', lead: 'Telefonunda online robot savaşları. 47 robotu topla, parçalarını karıştır, rakibini parçalarına ayır.', meet: 'Robotlarla tanış', h2robots: 'Dövüşçünü seç', hint: 'Çevirmek için sürükle', tofight: 'Karşılaştırmaya gönder', h2vs: 'Kim kazanır?', random: 'Rastgele maç', left: 'Sol köşe', right: 'Sağ köşe', fine: 'Sayılar 1. seviyedeki tam robotlar içindir. Arenada gerisini sürüşün belirler.', h2game: 'Her parça kopabilir', f1h: 'Tekerleklere nişan al', f1p: 'Zırh, tekerlek ve silah ayrı ayrı hasar alır ve kopar. Silahı kopan robot toslamak zorunda. Tekerleği kopan ise dua etmek.', f2h: 'Onu uyandır', f2p: 'Epik ya da efsanevi bir robotun yedi parçasını da tak, maçta bir kez uyansın. Ejder havalanıp ateş yağdırır. Buzul bütün arenayı dondurur.', f3h: 'Ya da kendi canavarını kur', f3p: 'Her parça her robota uyar. Boğaya köpekbalığının testeresini tak, örümcek bacağı ekle, boya. Karışık parçalar da takım bonusu kazandırır.', h2modes: 'Dövüşmenin dört yolu', climb: 'Hurdadan Şampiyonluğa tırman', h2last: 'Arena yakında açılıyor', lastp: 'Hangi robotu bekliyorsun? Dokun, oyunu ver.', other: 'Başka bir robot', mailh: 'Çıktığı gün tek e-posta al', send: 'Haber ver', leave: 'E-postamı listeden sil', tell: 'Çıkınca haber ver', nav4: 'Oy ver', support: 'Destek', privacy: 'Gizlilik', terms: 'Koşullar', del: 'Hesap silme' } }
};
TXT.en.page = {}; for (const e of document.querySelectorAll('[data-t]')) TXT.en.page[e.dataset.t] = e.textContent;

const slug = i => R[i].en.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const order = R.map((_, i) => i).sort((a, b) => R[b].r - R[a].r || a - b), bySlug = s => R.findIndex((_, i) => slug(i) === s);
const max = k => Math.max(...R.map(r => r[k])), MAX = { pw: max('pw'), hp: max('hp'), dmg: max('dmg'), spd: max('spd'), kg: max('kg') };
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let store = {}; try { store = localStorage } catch {}
const asked = new URLSearchParams(location.search).get('lang'); // ?lang=en or ?lang=tr opens the site in that language
let lang = (asked in TXT && asked) || store.lang || ((navigator.language || '').startsWith('tr') ? 'tr' : 'en'), sel = 3, tab = -1, part = -1, foe = [3, 5], angle = 0, vel = 0, auto = !still, drag = null, shown = false, drawn = '';
const L = () => TXT[lang], T = i => R[i][lang];
const num = (v, k) => (k === 'spd' ? v.toFixed(1) : Math.round(v).toString()).replace('.', lang === 'tr' ? ',' : '.');

// ---- turntable pictures: one sheet of 24 views per robot, fetched when first needed
const sheets = {};
function sheet(i, done) {
  let s = sheets['r' + i]; delete sheets['r' + i];
  if (!s) { s = { img: new Image(), ok: false, wait: [] }; s.img.onload = () => { s.ok = true; s.wait.splice(0).forEach(f => f()) }; s.img.src = `img/spin/${R[i].id}.webp` }
  sheets['r' + i] = s; for (const k of Object.keys(sheets).slice(0, -5)) delete sheets[k]; // a decoded sheet is 27 MB: keep the last five, phones run out of memory otherwise
  if (done) s.ok ? done() : s.wait.push(done); return s;
}
const thumbs = {};
function thumb(i, done) { const t = thumbs[i] ||= Object.assign(new Image(), { src: `img/thumb/${R[i].id}.webp` }); if (done) t.complete && t.naturalWidth ? done() : t.addEventListener('load', done, { once: true }); return t }
function paint(cv, i, f, flip) {
  const g = cv.getContext('2d'), s = sheet(i), w = cv.width, h = cv.height; g.clearRect(0, 0, w, h); g.save(); if (flip) { g.translate(w, 0); g.scale(-1, 1) }
  if (s.ok) g.drawImage(s.img, f % 6 * CW, Math.floor(f / 6) * CH, CW, CH, 0, 0, w, h);
  else { const t = thumb(i); if (t.naturalWidth) { const k = Math.min(w / t.naturalWidth, h / t.naturalHeight) * .94; g.drawImage(t, (w - t.naturalWidth * k) / 2, h - t.naturalHeight * k - 6, t.naturalWidth * k, t.naturalHeight * k) } }
  g.restore();
}
let last = 0;
function tick(now) {
  const dt = Math.min(50, now - last); last = now;
  if (shown && !drag) { if (auto) angle += dt * .022; else if (Math.abs(vel) > .002) { angle += vel * dt; vel *= Math.pow(.996, dt) } }
  const f = ((Math.round(angle / 15) % N) + N) % N, k = sel + ':' + f + ':' + sheet(sel).ok;
  if (k !== drawn) { drawn = k; paint($('spin'), sel, f); $('stage').setAttribute('aria-valuenow', f * 15) }
  requestAnimationFrame(tick);
}
const stage = $('stage'), stop = () => { auto = false; stage.classList.add('turned') };
stage.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; drag = { x: e.clientX, a: angle, t: e.timeStamp }; vel = 0; stage.setPointerCapture(e.pointerId) });
stage.addEventListener('pointermove', e => { if (!drag) return; const d = -(e.clientX - drag.x) * .55; if (Math.abs(d) > 2) stop(); const next = drag.a + d, t = Math.max(1, e.timeStamp - drag.t); vel = Math.max(-.5, Math.min(.5, (next - angle) / t)); drag.t = e.timeStamp; angle = next });
for (const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, e => { if (drag && e.timeStamp - drag.t > 80) vel = 0; if (still) vel = 0; drag = null });
stage.addEventListener('keydown', e => { const d = { ArrowLeft: 15, ArrowRight: -15 }[e.key]; if (d && e.target === stage) { e.preventDefault(); stop(); vel = 0; angle += d } });
const eyes = new IntersectionObserver(x => { shown = x[0].isIntersecting }); eyes.observe(stage);

// ---- robot page
const linkTo = () => location.origin + location.pathname + (asked in TXT ? '?lang=' + lang : '') + '#' + slug(sel);
const list = () => order.filter(i => tab < 0 || R[i].r === tab);
function title(text, fallback) { const m = /^([^a-zçğıöşü:]{2,}):\s*(.+)$/.exec(text); const d = m ? m[2] : text; return [m ? m[1] : fallback, d[0].toLocaleUpperCase(lang) + d.slice(1)] }
function robot() {
  const r = R[sel], t = T(sel), l = L(), root = $('robots'); root.style.setProperty('--c', r.c); root.style.setProperty('--rar', KEY[r.r]);
  $('rar').textContent = l.rar[r.r]; $('name').textContent = t.name; $('late').textContent = r.id === 'AltinKral' ? l.lateGold : sel >= SEASON2 ? l.late : '';
  const w = title(t.weapon, ''), p = title(t.power, t.parts[5]), item = (k, n, d, c = '') => `<div class="${c}"><dt>${k}</dt><dd><b>${n}</b><span>${d}</span></dd></div>`;
  $('skills').innerHTML = item(l.weapon, t.parts[2], w[1]) + item(l.power, p[0], p[1]) + (t.wake ? item(l.wake, t.wake, t.wakeText, 'wk') : '');
  $('stats').innerHTML = Object.keys(l.st).map(k => `<div class="stat"><div><span>${l.st[k]}</span><b>${num(r[k], k)}${l.u[k] || ''}</b></div><div class="bar"><i style="width:${r[k] / MAX[k] * 100}%"></i></div></div>`).join('');
  $('parts').innerHTML = t.parts.map((n, k) => `<button type="button" data-k="${k}" aria-pressed="${k === part}"><i style="background-image:url(img/part/${r.id}.webp);background-position:${k / 6 * 100}% 0"></i>${n}</button>`).join('');
  $('partnote').innerHTML = part < 0 ? l.tapPart : `<b>${l.slots[part]}: ${t.parts[part]}.</b> ${l.does[part]}`;
  for (const b of $('strip').children) b.setAttribute('aria-pressed', +b.dataset.i === sel);
  stage.setAttribute('aria-label', `${l.turn}: ${t.name}`); $('share').textContent = l.share; thumb(sel, () => { drawn = '' }); sheet(sel);
}
function strip() {
  const l = L(); $('tabs').innerHTML = [-1, 0, 1, 2, 3].map(k => `<button type="button" data-k="${k}" style="--k:${k < 0 ? '#b8ff1f' : KEY[k]}" aria-pressed="${k === tab}">${k < 0 ? l.all : l.rar[k]}</button>`).join('');
  $('strip').innerHTML = list().map(i => `<button type="button" data-i="${i}" style="--k:${KEY[R[i].r]}"><img src="img/thumb/${R[i].id}.webp" width="132" height="92" loading="lazy" alt="">${T(i).name}</button>`).join('');
}
function centre() { const b = $('strip').querySelector('[aria-pressed=true]'); if (b) $('strip').scrollTo({ left: b.offsetLeft - ($('strip').clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' }) }
function pick(i, quiet) { sel = i; part = -1; angle = 0; vel = 0; robot(); centre(); if (!quiet) history.replaceState(null, '', '#' + slug(i)) }
function step(d) { const a = list(), k = a.indexOf(sel); pick(a[(k + d + a.length) % a.length]) }
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1);
$('strip').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i) };
$('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; tab = +b.dataset.k; strip(); if (!list().includes(sel)) pick(list()[0]); else robot(), centre(); $('tabs').querySelector('[aria-pressed=true]').focus() };
$('parts').onclick = e => { const b = e.target.closest('button'); if (!b) return; part = +b.dataset.k; robot(); $('parts').children[part].focus() };
$('share').onclick = async () => { if (matchMedia('(pointer:coarse)').matches && navigator.share) { try { await navigator.share({ title: T(sel).name + ' · Robot Fighting Simulator', url: linkTo() }) } catch {} return } const u = linkTo(); try { await navigator.clipboard.writeText(u); $('share').textContent = L().copied } catch { prompt(L().share, u) } setTimeout(() => { $('share').textContent = L().share }, 1800) };
$('tofight').onclick = () => { if (foe[1] === sel) foe[1] = foe[0]; foe[0] = sel; fight(); $('faceoff').scrollIntoView() };

// ---- face-off
function fight() {
  const l = L(), [a, b] = foe; ['a', 'b'].forEach((id, k) => {
    $(id).innerHTML = [3, 2, 1, 0].map(q => `<optgroup label="${l.rar[q]}">${order.filter(i => R[i].r === q).map(i => `<option value="${i}">${T(i).name}</option>`).join('')}</optgroup>`).join(''); $(id).value = foe[k];
    const cv = $('c' + id), i = foe[k], go = () => { if (foe[k] === i) paint(cv, i, 0, k === 1) }; if (near) { thumb(i, go); sheet(i, go) }
  });
  $('cmp').innerHTML = ['hp', 'dmg', 'spd', 'kg'].map(k => { const x = R[a][k], y = R[b][k], m = MAX[k], win = (p, q) => k !== 'kg' && num(p, k) !== num(q, k) && p > q ? ' class="win"' : ''; return `<div><b${win(x, y)}>${num(x, k)}</b><u><i style="width:${x / m * 100}%"></i></u><span>${l.st[k]}</span><u><i style="width:${y / m * 100}%"></i></u><b${win(y, x)}>${num(y, k)}</b></div>` }).join('');
  const says = [[a, b], [b, a]].map(([p, q]) => { const e = ['dmg', 'hp', 'spd'].filter(k => num(R[p][k], k) !== num(R[q][k], k) && R[p][k] > R[q][k]).map(k => l.edge[k]); return e.length ? `${T(p).name} ${e.length > 1 ? e.slice(0, -1).join(', ') + l.and + e.at(-1) : e[0]}.` : '' }).filter(Boolean);
  $('verdict').textContent = a === b ? l.same(T(a).name) : says.length ? says.join(' ') : l.tie;
}
let near = false; const door = new IntersectionObserver(x => { if (x[0].isIntersecting) { near = true; door.disconnect(); fight() } }, { rootMargin: '600px' }); door.observe($('faceoff'));
$('a').onchange = $('b').onchange = e => { foe[e.target.id === 'a' ? 0 : 1] = +e.target.value; fight(); history.replaceState(null, '', `#${slug(foe[0])}-vs-${slug(foe[1])}`) };
$('random').onclick = () => { const a = Math.floor(Math.random() * R.length); let b = a; while (b === a) b = Math.floor(Math.random() * R.length); foe = [a, b]; fight(); history.replaceState(null, '', `#${slug(a)}-vs-${slug(b)}`) };

// ---- the menu marks where the reader is
const links = [...document.querySelectorAll('header nav a')], seen = new Set(), where = new IntersectionObserver(x => { for (const e of x) seen[e.isIntersecting ? 'add' : 'delete']('#' + e.target.id); const on = links.filter(a => seen.has(a.hash)).pop(); for (const a of links) if (a === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current') }, { rootMargin: '-49% 0px -50%' });
for (const a of links) where.observe($(a.hash.slice(1)));

// ---- votes and the launch list: Supabase project "robot-fighting-site"; the key is the public one, the tables themselves cannot be read from here
const API = 'https://phdfidfqstywsosrrhjo.supabase.co/rest/v1/rpc/site_', APIKEY = 'sb_publishable_4HH2CSHTLk6yzmv85NqQwQ_KCG-b483';
async function call(name, body = {}) {
  try { const r = await fetch(API + name, { method: 'POST', headers: { apikey: APIKEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(12000) }); return r.ok ? await r.json() : { error: 'off' } } catch { return { error: 'off' } }
}
const FIRST = ['Ejder', 'Kopekbaligi', 'Kraken', 'Samuray', 'Karadelik', 'AltinKral'].map(id => R.findIndex(r => r.id === id));
let mine = -1, board = null, voting = false, saidKey = '', mailKey = '';
try { mine = R.findIndex(r => r.id === store.vote) } catch {}
function device() { let d; try { d = store.device } catch {} if (!d) { d = crypto.randomUUID(); try { store.device = d } catch {} } return d }
function wait() {
  const l = L(), shown = mine >= 0 && !FIRST.includes(mine) ? [...FIRST.slice(0, 5), mine] : FIRST;
  $('picks').innerHTML = shown.map(i => `<button type="button" data-i="${i}" aria-pressed="${i === mine}"><img src="img/thumb/${R[i].id}.webp" width="240" height="165" loading="lazy" alt="">${T(i).name}</button>`).join('');
  $('other').innerHTML = `<option value="">${l.choose}</option>` + order.filter(i => !shown.includes(i)).map(i => `<option value="${i}">${T(i).name}</option>`).join('');
  $('said').textContent = saidKey ? l[saidKey] : mine >= 0 ? l.voted(T(mine).name) : '';
  const t = board && board.top || []; $('lead').hidden = !t.length;
  $('lead').innerHTML = t.length ? `<li class="cap">${board.total ? l.crowd(board.total) : l.lead}</li>` + t.map(x => [R.findIndex(r => r.id === x.robot), x.share]).filter(x => x[0] >= 0).map(([i, p]) => `<li><b>${T(i).name}</b>${p == null ? '' : `<u><i style="width:${p}%"></i></u><span>${lang === 'tr' ? '%' + p : p + '%'}</span>`}</li>`).join('') : '';
  $('email').placeholder = l.email; $('email').setAttribute('aria-label', l.email); $('oktext').innerHTML = l.consent; $('mailsaid').textContent = mailKey ? l[mailKey] : '';
  $('mail').hidden = $('tell').hidden = !!(STORE.ios || STORE.android);
}
async function vote(i) {
  if (voting || i < 0) return; voting = true; const was = mine; mine = i; saidKey = ''; wait();
  const r = await call('vote', { p_robot: R[i].id, p_device: device() }); voting = false;
  if (r.error) { mine = was; saidKey = r.error === 'busy' ? 'busy' : 'off' } else { board = r; try { store.vote = R[i].id } catch {} } wait();
}
$('picks').onclick = e => { const b = e.target.closest('button'); if (b) { const i = +b.dataset.i; vote(i); $('picks').querySelector(`[data-i="${i}"]`)?.focus({ preventScroll: true }) } };
$('other').onchange = e => { if (e.target.value) vote(+e.target.value) };
async function mailing(name, need) {
  const a = $('email').value.trim(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(a)) { mailKey = 'badMail'; wait(); return $('email').focus() }
  if (need && !$('ok').checked) { mailKey = 'needOk'; wait(); return $('ok').focus() }
  $('send').disabled = $('leave').disabled = true; const r = await call(name, name === 'join' ? { p_email: a, p_lang: lang } : { p_email: a }); $('send').disabled = $('leave').disabled = false;
  mailKey = r.error ? { bad: 'badMail', busy: 'busy' }[r.error] || 'off' : name === 'join' ? 'joined' : 'left'; if (!r.error) { $('email').value = ''; $('ok').checked = false } wait();
}
$('mail').onsubmit = e => { e.preventDefault(); mailing('join', true) }; $('leave').onclick = () => mailing('leave', false);
new IntersectionObserver((x, o) => { if (x[0].isIntersecting) { o.disconnect(); call('results').then(r => { if (!r.error && !board) { board = r; wait() } }) } }, { rootMargin: '500px' }).observe($('wait'));

// ---- language and links
function speak() {
  const l = L(); document.documentElement.lang = lang; for (const e of document.querySelectorAll('[data-t]')) e.textContent = l.page[e.dataset.t] ?? TXT.en.page[e.dataset.t];
  for (const e of document.querySelectorAll('[data-doc]')) e.href = e.dataset.doc + '.html' + (lang === 'en' ? '#en' : '');
  for (const e of document.querySelectorAll('.stores')) e.innerHTML = ['ios', 'android'].filter(k => STORE[k]).map(k => `<a class="btn small" href="${STORE[k]}">${l[k]}</a>`).join('') || l.soon;
  $('modes').innerHTML = l.modes.map(m => `<li><h3>${m[0]}</h3><p>${m[1]}</p></li>`).join(''); $('ranks').innerHTML = l.ranks.map((n, k) => `<li><img src="img/rank${k}.webp" width="160" height="160" loading="lazy" alt="">${n}</li>`).join('');
  $('lang-en').setAttribute('aria-pressed', lang === 'en'); $('lang-tr').setAttribute('aria-pressed', lang === 'tr'); $('prev').setAttribute('aria-label', l.prev); $('next').setAttribute('aria-label', l.next); strip(); robot(); fight(); wait();
}
for (const k of ['en', 'tr']) $('lang-' + k).onclick = () => { lang = k; try { store.lang = k } catch {} speak() };
function fromLink() { const h = decodeURIComponent(location.hash.slice(1)), v = h.split('-vs-').map(bySlug); if (v.length === 2 && v[0] >= 0 && v[1] >= 0) { foe = v; fight(); land('faceoff') } else if (v[0] >= 0) { if (tab >= 0 && R[v[0]].r !== tab) { tab = -1; strip() } pick(v[0], true); land('robots') } }
// jump, not glide, and once more when fonts and pictures have settled the page height, unless the reader has moved already
let moved = false; for (const e of ['touchstart', 'wheel', 'pointerdown', 'keydown']) addEventListener(e, () => moved = true, { passive: true, once: true });
function land(id) { const go = () => $(id).scrollIntoView({ behavior: 'instant' }); go(); if (!moved) for (const p of [document.fonts.ready, new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r))]) p.then(() => requestAnimationFrame(() => { if (!moved) go() })) }
speak(); centre(); fromLink(); addEventListener('hashchange', fromLink); requestAnimationFrame(tick);
}
