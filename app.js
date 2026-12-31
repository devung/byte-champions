(function () {
'use strict';
var C = window.COURSE, KEY = 'kidscode_v1', DAILY = 30;
var TITLES = ['Code Seed 🌱','Bug Spotter 🔍','Tag Tinkerer 🏷️','Script Scout 📜','Variable Voyager 📦','Loop Legend 🔁','Function Hero 🦸','Web Wizard 🧙','Game Maker 🎮','Code Champion 🏆'];
var AVATARS = ['🦊','🐼','🐯','🦄','🐸','🐙','🦁','🐧','🤖','👾','🐲','🦖'];
var $ = function (s) { return document.querySelector(s); };
var app = $('#app'), top = $('#top');

// ---------- storage ----------
var store = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || { profiles: [] }; } catch (e) { return { profiles: [] }; } })();
var P = null;
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

// ---------- helpers ----------
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
// tiny markup: ~code~  **bold**  "- " bullets, blank line = new paragraph
function fmt(t) {
  var out = '', list = false;
  esc(t || '').split('\n').forEach(function (l) {
    l = l.replace(/~([^~]+)~/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    if (l.indexOf('- ') === 0) { if (!list) { out += '<ul>'; list = true; } out += '<li>' + l.slice(2) + '</li>'; }
    else { if (list) { out += '</ul>'; list = false; } if (l.trim()) out += '<p>' + l + '</p>'; }
  });
  return out + (list ? '</ul>' : '');
}
function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function today() { return ymd(new Date()); }
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function toast(t) { var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; $('#toasts').appendChild(d); setTimeout(function () { d.remove(); }, 3500); }
function confetti() {
  var e = ['🎉', '⭐', '✨', '🎊', '💎', '🌟'];
  for (var i = 0; i < 40; i++) { var s = document.createElement('span'); s.className = 'conf'; s.textContent = e[i % e.length];
    s.style.left = Math.random() * 100 + 'vw'; s.style.animationDelay = Math.random() * .8 + 's'; document.body.appendChild(s); setTimeout(function (x) { x.remove(); }.bind(null, s), 3600); }
}
function modal(html, buttons) {
  var o = document.createElement('div'); o.className = 'overlay';
  o.innerHTML = '<div class="modal">' + html + '<div class="row"></div></div>';
  var row = o.querySelector('.row');
  (buttons || [{ t: 'OK', big: 1 }]).forEach(function (b) {
    var btn = document.createElement('button'); btn.textContent = b.t; if (b.big) btn.className = 'big';
    btn.onclick = function () { o.remove(); if (b.f) b.f(); }; row.appendChild(btn);
  });
  document.body.appendChild(o);
}

// ---------- course structure ----------
var SECS = [];
C.modules.forEach(function (m) { m.sections.forEach(function (s, i) { s.id = m.id + 's' + (i + 1); s.mod = m; s.idx = i; SECS.push(s); }); });
function secDone(s) { return !!P.sec[s.id]; }
function exDone(m) { var e = P.ex[m.id + 'ex']; return !!(e && e.b); }
function modSecsDone(m) { return m.sections.every(secDone); }
function modDone(m) { return modSecsDone(m) && exDone(m); }
function secUnlocked(s) {
  if (P.unlock) return true;
  if (s.idx > 0) return secDone(SECS[SECS.indexOf(s) - 1]);
  var mi = C.modules.indexOf(s.mod);
  return mi === 0 || modDone(C.modules[mi - 1]);
}
function nextMission() {
  for (var i = 0; i < C.modules.length; i++) { var m = C.modules[i];
    for (var j = 0; j < m.sections.length; j++) if (!secDone(m.sections[j])) return { s: m.sections[j] };
    if (!exDone(m)) return { m: m };
  }
  return null;
}
function streak() {
  var n = 0, d = new Date();
  if (!(P.days[today()] > 0)) d.setDate(d.getDate() - 1);
  while (P.days[ymd(d)] > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function totalStars() { var n = 0; for (var k in P.sec) n += P.sec[k].stars || 0; return n; }

// ---------- rewards ----------
var BADGES = [
  { id: 'first', e: '👣', n: 'First Steps', d: 'Finish your first section', ok: function () { return Object.keys(P.sec).length >= 1; } },
  { id: 'perfect', e: '🎯', n: 'Sharp Shooter', d: 'Get a perfect 3-star quiz', ok: function () { return totalStars() > 0 && Object.keys(P.sec).some(function (k) { return P.sec[k].stars === 3; }); } },
  { id: 'daily', e: '⏰', n: 'Daily Goal', d: 'Code for 30 minutes in one day', ok: function () { return Object.keys(P.days).some(function (k) { return P.days[k] >= DAILY; }); } },
  { id: 'streak3', e: '🔥', n: '3-Day Streak', d: 'Learn 3 days in a row', ok: function () { return streak() >= 3; } },
  { id: 'streak7', e: '🌋', n: '7-Day Streak', d: 'Learn 7 days in a row', ok: function () { return streak() >= 7; } },
  { id: 'xp500', e: '💎', n: 'XP Hunter', d: 'Collect 500 XP', ok: function () { return P.xp >= 500; } },
  { id: 'type1', e: '⌨️', n: 'Key Tapper', d: 'Finish your first typing drill', ok: function () { return tyDone() >= 1; } },
  { id: 'type10', e: '🥋', n: 'Typing Ninja', d: 'Finish 10 typing drills', ok: function () { return tyDone() >= 10; } },
  { id: 'type3s', e: '🌟', n: 'Perfect Typist', d: 'Get 3 stars on 5 typing drills', ok: function () { return tyStars3() >= 5; } },
  { id: 'speedy', e: '🚀', n: 'Speedy Fingers', d: 'Reach 15 WPM in Word Rush', ok: function () { var r = (P.typ || {}).trush; return !!(r && r.wpm >= 15); } }
].concat(C.modules.map(function (m) { return { id: 'mod_' + m.id, e: m.badge.e, n: m.badge.n, d: 'Finish "' + m.title + '"', ok: function () { return modDone(m); } }; }))
 .concat([{ id: 'grad', e: '🎓', n: 'Graduate', d: 'Finish the whole course', ok: function () { return C.modules.every(modDone); } }]);

function level() { return Math.floor(P.xp / 100); }
function addXP(n, why) {
  var before = level(); P.xp += n; save(); toast('+' + n + ' XP ' + (why || ''));
  if (level() > before) { confetti(); modal('<h1>🎉 Level Up!</h1><div style="font-size:60px">' + P.avatar + '</div><h2>Level ' + (level() + 1) + '</h2><p>You are now a <b>' + TITLES[Math.min(level(), TITLES.length - 1)] + '</b></p>'); }
  renderTop();
}
function checkBadges() {
  BADGES.forEach(function (b) {
    if (P.badges.indexOf(b.id) < 0 && b.ok()) {
      P.badges.push(b.id); save(); confetti();
      modal('<h1>New Badge!</h1><div style="font-size:90px">' + b.e + '</div><h2>' + esc(b.n) + '</h2><p>' + esc(b.d) + '</p>');
    }
  });
}

// ---------- top bar ----------
function renderTop() {
  if (!P) { top.hidden = true; return; }
  top.hidden = false;
  var t = Math.floor(P.days[today()] || 0);
  top.innerHTML = '<span class="av">' + P.avatar + '</span><b>' + esc(P.name) + '</b>' +
    '<span>' + TITLES[Math.min(level(), TITLES.length - 1)] + ' · Lv ' + (level() + 1) + '</span>' +
    '<span class="xp" title="XP"><i style="width:' + (P.xp % 100) + '%"></i></span><span>⚡ ' + P.xp + ' XP</span>' +
    '<span>⭐ ' + totalStars() + '</span><span>🔥 ' + streak() + '</span><span>⏰ ' + Math.min(t, DAILY) + '/' + DAILY + ' min</span>' +
    '<span class="sp"></span><button id="tHome">🏠 Map</button><button id="tSw">👥 Switch</button>';
  $('#tHome').onclick = hub; $('#tSw').onclick = function () { P = null; renderTop(); profiles(); };
}
setInterval(function () {
  if (!P || document.hidden) return;
  var k = today(); P.days[k] = (P.days[k] || 0) + 0.5; save(); renderTop();
  if (P.days[k] >= DAILY && !P.rew[k]) {
    P.rew[k] = 1; save(); confetti(); addXP(20, 'Daily goal!'); checkBadges();
    modal('<h1>⏰ 30 minutes done!</h1><div style="font-size:70px">🏅</div><p>Amazing work today! Rest your eyes and your brain. Come back tomorrow for more.</p>',
      [{ t: '👋 See you tomorrow!', big: 1 }, { t: 'Grown-up says I can keep going' }]);
  }
}, 30000);

// ---------- profiles ----------
function profiles() {
  var sel = AVATARS[0];
  app.innerHTML = '<div class="card"><h1>🏆 Byte Champions</h1><p>Learn to build a <b>website</b> and a <b>game</b>! Who is playing?</p><div class="grid" id="pl"></div></div>' +
    '<div class="card"><h2>➕ New player</h2><p><input type="text" id="nm" maxlength="14" placeholder="Your name"></p><div class="avs" id="avs"></div><p><button class="go" id="mk">Let\'s go! 🚀</button></p></div>';
  store.profiles.forEach(function (p) {
    var b = document.createElement('button'); b.className = 'pf'; b.innerHTML = '<span class="av">' + p.avatar + '</span>' + esc(p.name) + '<br><small>⚡' + p.xp + ' XP</small>';
    b.onclick = function () { P = p; hub(); }; $('#pl').appendChild(b);
  });
  if (!store.profiles.length) $('#pl').innerHTML = '<p>No players yet. Make one below!</p>';
  AVATARS.forEach(function (a) {
    var b = document.createElement('button'); b.textContent = a; if (a === sel) b.className = 'sel';
    b.onclick = function () { sel = a; [].forEach.call($('#avs').children, function (c) { c.className = c === b ? 'sel' : ''; }); }; $('#avs').appendChild(b);
  });
  $('#mk').onclick = function () {
    var n = $('#nm').value.trim(); if (!n) { toast('Type your name first!'); return; }
    P = { id: Date.now(), name: n, avatar: sel, xp: 0, sec: {}, ex: {}, days: {}, rew: {}, badges: [], unlock: false };
    store.profiles.push(P); save(); hub();
  };
}

// ---------- hub (map) ----------
function hub() {
  renderTop();
  var nm = nextMission(), h = '';
  var left = Math.max(0, DAILY - Math.floor(P.days[today()] || 0));
  if (nm) {
    var label = nm.s ? nm.s.mod.emoji + ' ' + nm.s.title + ' (' + nm.s.minutes + ' min)' : '🛠️ Exercise: ' + nm.m.exercise.title + ' (' + nm.m.exercise.minutes + ' min)';
    h += '<div class="card mission"><h2>🎯 Today\'s Mission</h2><p>' + label + '</p><button class="go" id="go">Start! ▶</button> <small>&nbsp;' + (left ? left + ' min left in today\'s 30-minute goal' : 'Daily goal reached! 🎉') + '</small></div>';
  } else {
    h += '<div class="card mission"><h2>🎓 You finished the whole course!</h2><button class="big" id="cert">Get my certificate</button></div>';
  }
  C.modules.forEach(function (m, mi) {
    var firstOpen = secUnlocked(m.sections[0]);
    h += '<div class="card mod" style="--c:' + m.color + '"><h3>' + m.emoji + ' Module ' + (mi + 1) + ': ' + esc(m.title) + ' ' + (modDone(m) ? '✅' : '') + '</h3><p>' + esc(m.intro) + '</p><div class="secs">';
    m.sections.forEach(function (s) {
      var ok = secUnlocked(s), st = P.sec[s.id];
      h += '<button data-s="' + s.id + '" class="' + (st ? 'done' : '') + '"' + (ok ? '' : ' disabled') + '>' + (ok ? (st ? '⭐'.repeat(st.stars) || '✅' : '📖') : '🔒') + ' ' + esc(s.title) + ' · ' + s.minutes + 'm</button>';
    });
    var exOk = modSecsDone(m) || P.unlock;
    h += '<button class="ex" data-e="' + m.id + '"' + (exOk ? '' : ' disabled') + '>' + (exOk ? (exDone(m) ? '✅' : '🛠️') : '🔒') + ' Exercise: ' + esc(m.exercise.title) + ' · ' + m.exercise.minutes + 'm</button>' + (tyGroup(m.id) && tyOpen(tyGroup(m.id)) ? '<button class="ty" data-t="' + m.id + '">⌨️ Typing practice</button>' : '') + '</div></div>';
  });
  h += '<div class="card" style="--c:#22c55e"><h2>⌨️ Typing Dojo</h2><p>Practice typing code like a pro! ' + tyDone() + ' drills finished.</p><button class="go" id="dojo">Enter the Dojo ▶</button></div>';
  h += '<div class="card"><h2>🏅 My Badges</h2><div class="badges">' + BADGES.map(function (b) {
    var on = P.badges.indexOf(b.id) >= 0; return '<div class="bd ' + (on ? '' : 'off') + '" title="' + esc(b.d) + '"><b>' + b.e + '</b>' + esc(b.n) + '</div>'; }).join('') + '</div></div>';
  h += '<p style="text-align:center"><button id="par">🔧 Grown-up corner</button></p>';
  app.innerHTML = h;
  if (nm) $('#go').onclick = function () { nm.s ? section(nm.s) : exercise(nm.m); }; else $('#cert').onclick = certificate;
  [].forEach.call(app.querySelectorAll('[data-s]'), function (b) { b.onclick = function () { section(SECS.filter(function (s) { return s.id === b.dataset.s; })[0]); }; });
  [].forEach.call(app.querySelectorAll('[data-e]'), function (b) { b.onclick = function () { exercise(C.modules.filter(function (m) { return m.id === b.dataset.e; })[0]); }; });
  $('#par').onclick = parent;
  $('#dojo').onclick = function () { dojo(); };
  [].forEach.call(app.querySelectorAll('[data-t]'), function (b) { b.onclick = function () { dojo(b.dataset.t); }; });
  window.scrollTo(0, 0);
}
function parent() {
  modal('<h2>🔧 Grown-up corner</h2><p style="font-size:16px">The app stops the kids with a "30 minutes done" message each day. Progress is saved in this browser on this computer.</p>', [
    { t: P.unlock ? '🔒 Turn lesson locks back ON' : '🔓 Unlock all lessons', f: function () { P.unlock = !P.unlock; save(); hub(); } },
    { t: '🗑️ Reset ' + P.name + '\'s progress', f: function () { if (confirm('Erase all progress for ' + P.name + '?')) { var p = P; p.xp = 0; p.sec = {}; p.ex = {}; p.days = {}; p.rew = {}; p.badges = []; save(); hub(); } } },
    { t: '❌ Delete player ' + P.name, f: function () { if (confirm('Delete player ' + P.name + '?')) { store.profiles = store.profiles.filter(function (x) { return x !== P; }); P = null; save(); renderTop(); profiles(); } } },
    { t: 'Close', big: 1 }
  ]);
}
function certificate() {
  app.innerHTML = '<div class="card cert"><h1>🎓 Certificate of Awesome Coding</h1><p>This proves that</p><h1 style="color:#6a1b9a">' + P.avatar + ' ' + esc(P.name) + '</h1><p>built a <b>website</b> and a <b>game</b> from scratch with HTML and JavaScript!</p><p>⚡ ' + P.xp + ' XP · ⭐ ' + totalStars() + ' stars · 🏅 ' + P.badges.length + ' badges</p><p>' + new Date().toLocaleDateString() + '</p></div>' +
    '<p class="noprint" style="text-align:center"><button class="big" onclick="window.print()">🖨️ Print</button> <button id="bk">🏠 Back</button></p>';
  $('#bk').onclick = hub; confetti();
}

// ---------- slide parts ----------
function codeBlock(c) { return '<div class="code"><button class="copy small">📋 Copy</button><pre>' + esc(c) + '</pre></div>'; }
var PRE = '<script>var __l=[];console.log=function(){__l.push([].slice.call(arguments).join(" "));var o=document.getElementById("__out");if(!o){o=document.createElement("pre");o.id="__out";o.style.cssText="background:#222;color:#7f7;padding:6px;margin:0;font-size:13px";(document.body||document.documentElement).appendChild(o)}o.textContent=__l.join("\\n")};<\/script>';
function tryIt(code) { return '<div class="try"><b>🧪 Try it! Change the code, then press Run.</b><textarea spellcheck="false">' + esc(code) + '</textarea><button class="go run">▶ Run</button><iframe sandbox="allow-scripts allow-modals"></iframe></div>'; }
function wire(root) {
  [].forEach.call(root.querySelectorAll('.copy'), function (b) {
    b.onclick = function () {
      var txt = b.nextElementSibling.textContent;
      var done = function () { b.textContent = '✅ Copied'; setTimeout(function () { b.textContent = '📋 Copy'; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { fallback(txt); done(); });
      else { fallback(txt); done(); }
    };
  });
  [].forEach.call(root.querySelectorAll('.try'), function (t) {
    var ta = t.querySelector('textarea'), fr = t.querySelector('iframe');
    var run = function () { fr.srcdoc = PRE + ta.value; };
    t.querySelector('.run').onclick = run; run();
  });
}
function fallback(txt) { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }

// ---------- section player (slides + quiz) ----------
function section(s) {
  var st = { i: 0, phase: 'slides', qi: 0, first: 0, tries: 0, opts: null, locked: false, gained: 0 };
  var n = s.slides.length, nq = s.quiz.length;
  function head(pct) { return '<div class="crumb"><span>' + s.mod.emoji + ' ' + esc(s.mod.title) + ' › ' + esc(s.title) + '</span><span>⏱ ~' + s.minutes + ' min</span></div><div class="bar"><i style="width:' + pct + '%"></i></div>'; }
  function draw() {
    window.scrollTo(0, 0);
    if (st.phase === 'slides') {
      var sl = s.slides[st.i], last = st.i === n - 1;
      app.innerHTML = '<div class="card" style="--c:' + s.mod.color + '">' + head((st.i + 1) / (n + nq) * 100) + '<h2>' + (sl.e || '') + ' ' + esc(sl.t) + '</h2><div class="body">' + fmt(sl.x) + '</div>' +
        (sl.code ? codeBlock(sl.code) : '') + (sl.tip ? '<div class="tip">💡 ' + fmt(sl.tip).replace(/<\/?p>/g, '') + '</div>' : '') + (sl.try ? tryIt(sl.try) : '') +
        '<div class="nav"><button id="bk"' + (st.i ? '' : ' disabled') + '>⬅ Back</button><span>' + (st.i + 1) + ' / ' + n + '</span><button class="big" id="nx">' + (last ? 'Start the Quiz 🎯' : 'Next ➡') + '</button></div></div>';
      wire(app);
      $('#bk').onclick = function () { st.i--; draw(); };
      $('#nx').onclick = function () { if (last) { st.phase = 'quiz'; } else st.i++; draw(); };
    } else if (st.phase === 'quiz') drawQ();
    else drawResult();
  }
  function drawQ() {
    var q = s.quiz[st.qi];
    if (!st.opts) { st.opts = shuffle(q.o.map(function (t, i) { return { t: t, i: i }; })); st.tries = 0; st.locked = false; }
    app.innerHTML = '<div class="card" style="--c:' + s.mod.color + '">' + head((n + st.qi) / (n + nq) * 100) + '<h3>🎯 Quiz · Question ' + (st.qi + 1) + ' of ' + nq + '</h3><h2>' + fmt(q.q).replace(/<\/?p>/g, '') + '</h2>' +
      (q.code ? codeBlock(q.code) : '') + '<div id="os"></div><div id="fb"></div></div>';
    st.opts.forEach(function (o) {
      var b = document.createElement('button'); b.className = 'opt'; b.innerHTML = fmt(o.t).replace(/<\/?p>/g, ''); $('#os').appendChild(b);
      b.onclick = function () {
        if (st.locked) return;
        if (o.i === q.a) {
          st.locked = true; b.className = 'opt ok'; var pts = st.tries === 0 ? 10 : 5;
          if (st.tries === 0) st.first++;
          if (!secDone(s)) { st.gained += pts; addXP(pts); }
          $('#fb').innerHTML = '<div class="msg">✅ <b>' + (st.tries === 0 ? 'Awesome!' : 'You got it!') + '</b> ' + fmt(q.x).replace(/<\/?p>/g, '') + '</div><button class="big" id="nq">' + (st.qi === nq - 1 ? 'Finish 🏁' : 'Next question ➡') + '</button>';
          $('#nq').onclick = function () { st.qi++; st.opts = null; if (st.qi >= nq) { finish(); } else draw(); };
        } else {
          st.tries++; b.className = 'opt bad'; b.disabled = true;
          $('#fb').innerHTML = '<div class="msg">🤔 Not quite. Hint: ' + fmt(q.h).replace(/<\/?p>/g, '') + '</div>';
        }
      };
    });
    wire(app);
  }
  function finish() {
    var stars = st.first === nq ? 3 : st.first >= Math.ceil(nq / 2) ? 2 : 1;
    var firstTime = !secDone(s);
    if (firstTime) { var bonus = 20 + (stars === 3 ? 15 : 0); st.gained += bonus; P.sec[s.id] = { stars: stars }; save(); addXP(bonus, 'section bonus'); }
    else if (stars > P.sec[s.id].stars) { P.sec[s.id].stars = stars; save(); }
    st.stars = stars; st.firstTime = firstTime; st.phase = 'result'; confetti(); renderTop(); draw(); checkBadges();
  }
  function drawResult() {
    var idx = SECS.indexOf(s), nxt = SECS[idx + 1], mEx = s.idx === s.mod.sections.length - 1;
    app.innerHTML = '<div class="card" style="--c:' + s.mod.color + '"><h1 style="text-align:center">🏁 Section complete!</h1><p class="stars" style="text-align:center">' + '⭐'.repeat(st.stars) + '☆'.repeat(3 - st.stars) + '</p>' +
      '<p style="text-align:center">' + st.first + ' of ' + nq + ' correct on the first try.<br>' + (st.firstTime ? '<b>+' + st.gained + ' XP earned!</b>' : 'Practice round. XP is only for the first time.') + '</p>' +
      '<div class="nav"><button id="rp">🔁 Replay</button><button id="hm">🏠 Map</button>' + (mEx ? '<button class="big" id="nx">🛠️ Go to Exercise</button>' : nxt && secUnlocked(nxt) ? '<button class="big" id="nx">Next: ' + esc(nxt.title) + ' ➡</button>' : '') + '</div></div>';
    $('#rp').onclick = function () { section(s); }; $('#hm').onclick = hub;
    if ($('#nx')) $('#nx').onclick = function () { mEx ? exercise(s.mod) : section(nxt); };
  }
  draw();
}

// ---------- exercise ----------
function exercise(m) {
  var ex = m.exercise, id = m.id + 'ex', e = P.ex[id] || (P.ex[id] = { s: [], c: false, b: false });
  var h = '<div class="card" style="--c:' + m.color + '"><div class="crumb"><span>' + m.emoji + ' ' + esc(m.title) + ' › Exercise</span><span>⏱ ~' + ex.minutes + ' min</span></div>' +
    '<h1>🛠️ ' + esc(ex.title) + '</h1><div class="body">' + fmt(ex.goal) + '</div><p><b>Open VS Code and do each step. Tick the box when it works! (+10 XP each)</b></p><div id="steps"></div>' +
    '<div id="fin" class="msg"></div>' +
    (ex.challenge ? '<h3>🌶️ Bonus challenge (+30 XP)</h3><div class="step" id="chal"><input type="checkbox"><div>' + fmt(ex.challenge).replace(/<\/?p>/g, '') + '</div></div>' : '') +
    '<details><summary>🆘 Really stuck? Peek at a solution</summary>' + (ex.solutionNote ? '<p>' + fmt(ex.solutionNote).replace(/<\/?p>/g, '') + '</p>' : '') + codeBlock(ex.solution) + '</details>' +
    '<div class="nav"><button id="hm">🏠 Map</button></div></div>';
  app.innerHTML = h; window.scrollTo(0, 0);
  function status() {
    var c = ex.steps.filter(function (_, i) { return e.s[i]; }).length;
    $('#fin').innerHTML = e.b ? '🏆 <b>Exercise complete!</b> Great job!' : '📋 ' + c + ' of ' + ex.steps.length + ' steps done';
  }
  ex.steps.forEach(function (stp, i) {
    var d = document.createElement('div'); d.className = 'step' + (e.s[i] ? ' done' : '');
    var spec = C.visuals && C.visuals[id] && C.visuals[id][i];
    d.innerHTML = '<input type="checkbox"' + (e.s[i] ? ' checked disabled' : '') + '><div style="flex:1;min-width:0"><b>Step ' + (i + 1) + ':</b> ' + fmt(stp.t).replace(/<\/?p>/g, '') +
      '<br>' + (spec ? '<button class="small watch wb">🎬 Show me how</button> ' : '') + (stp.h ? '<button class="small hb">💡 Hint</button><div class="hint">' + fmt(stp.h).replace(/<\/?p>/g, '') + '</div>' : '') + '<div class="vis"></div></div>';
    $('#steps').appendChild(d);
    var wb = d.querySelector('.wb');
    if (wb) wb.onclick = function () {
      var box = d.querySelector('.vis'), on = box.classList.toggle('show');
      box.innerHTML = on ? window.VIS(spec) : '';
      wb.textContent = on ? '✖ Close the video' : '🎬 Show me how';
    };
    var hb = d.querySelector('.hb'); if (hb) hb.onclick = function () { d.querySelector('.hint').classList.toggle('show'); };
    d.querySelector('input').onchange = function (ev) {
      if (!ev.target.checked || e.s[i]) return;
      e.s[i] = true; ev.target.disabled = true; d.className = 'step done'; save(); addXP(10);
      if (ex.steps.every(function (_, k) { return e.s[k]; }) && !e.b) { e.b = true; save(); confetti(); addXP(40, 'exercise complete!'); status(); renderTop(); checkBadges(); }
      status();
    };
  });
  if (ex.challenge) {
    var cb = $('#chal input'); if (e.c) { cb.checked = true; cb.disabled = true; }
    cb.onchange = function () { if (cb.checked && !e.c) { e.c = true; cb.disabled = true; save(); confetti(); addXP(30, 'bonus challenge!'); } };
  }
  $('#hm').onclick = hub; status();
}

// ---------- typing dojo ----------
var T = C.typing, tyHandler = null;
function tyAll() { var a = []; T.groups.forEach(function (g) { g.drills.forEach(function (d) { d.g = g; a.push(d); }); }); return a; }
function tyGroup(modId) { return T.groups.filter(function (g) { return g.mod === modId; })[0]; }
function tyOpen(g) {
  if (!g.mod || P.unlock) return true;
  var m = C.modules.filter(function (x) { return x.id === g.mod; })[0];
  return !m || secUnlocked(m.sections[0]);
}
function tyDone() { return Object.keys(P.typ || {}).length; }
function tyStars3() { var t = P.typ || {}; return Object.keys(t).filter(function (k) { return k !== 'trush' && t[k].stars === 3; }).length; }
function tyStop() { if (tyHandler) { document.removeEventListener('keydown', tyHandler); tyHandler = null; } }

function dojo(focus) {
  tyStop(); renderTop(); P.typ = P.typ || {};
  var h = '<div class="card" style="--c:#22c55e"><div class="crumb"><span>⌨️ Typing Dojo</span><span></span></div><h2>⌨️ Typing Dojo</h2>' +
    '<p>Type the code <b>fast</b> and <b>neat</b>. Press the right key to move on. A wrong key will not move, so try again!</p>' +
    '<p style="font-size:17px">⭐ = finished · ⭐⭐ = 90% right · ⭐⭐⭐ = 95% right <b>and</b> fast enough. Tip: type each bracket yourself here. In VS Code some brackets close by themselves.</p>' +
    '<button id="hm">🏠 Home</button></div>';
  var r = T.rush, rr = P.typ[r.id];
  h += '<div class="card" style="--c:#ff5722"><h3>' + r.e + ' ' + r.title + '</h3><p>' + r.count + ' random coding words. Different every time! ' + (rr ? 'Best: <b>' + rr.wpm + ' WPM</b>' : '') + '</p><button class="go" data-d="' + r.id + '">Play ▶</button></div>';
  T.groups.forEach(function (g) {
    var ok = tyOpen(g);
    h += '<div class="card" id="tg-' + (g.mod || 'w') + '" style="--c:#22c55e"><h3>' + g.e + ' ' + esc(g.title) + (ok ? '' : ' 🔒') + '</h3>' + (ok ? '' : '<p>Start this module to open these drills.</p>') + '<div class="secs">';
    g.drills.forEach(function (d) {
      var rec = P.typ[d.id];
      h += '<button class="drill' + (rec ? ' done' : '') + '" data-d="' + d.id + '"' + (ok ? '' : ' disabled') + '>' + (rec ? '⭐'.repeat(rec.stars) : d.e) + ' ' + esc(d.title) + (rec ? ' · ' + rec.wpm + ' WPM' : '') + '</button>';
    });
    h += '</div></div>';
  });
  app.innerHTML = h;
  $('#hm').onclick = hub;
  [].forEach.call(app.querySelectorAll('[data-d]'), function (b) {
    b.onclick = function () { typeDrill(b.dataset.d === r.id ? r : tyAll().filter(function (d) { return d.id === b.dataset.d; })[0]); };
  });
  var f = focus && $('#tg-' + focus);
  if (f) f.scrollIntoView(); else window.scrollTo(0, 0);
}

function typeDrill(d) {
  tyStop(); P.typ = P.typ || {};
  var rush = d === T.rush;
  var text = rush ? shuffle(T.rush.words.slice()).slice(0, T.rush.count).join(' ') : d.lines.join('\n');
  var cs = text.split(''), n = cs.length;
  var S = { pos: 0, good: 0, typed: 0, errs: 0, t0: 0, done: false };
  var h = '<div class="card" style="--c:#22c55e"><div class="crumb"><span>⌨️ Typing Dojo › ' + esc(d.title) + '</span><span>🎯 3 stars: 95% right + ' + d.wpm + ' WPM</span></div>' +
    '<h2>' + d.e + ' ' + esc(d.title) + '</h2><div class="tstats"><span id="sw">⚡ 0 WPM</span><span id="sa">🎯 100%</span><span id="sp">0%</span></div>' +
    '<div class="bar"><i id="pb" style="width:0"></i></div><div id="tt">' +
    cs.map(function (ch) { return '<span class="c">' + (ch === '\n' ? '↵\n' : esc(ch)) + '</span>'; }).join('') + '</div>' +
    '<div id="tn" style="margin:14px 0"></div><div id="tr"></div><div class="nav"><button id="bk">⬅ All drills</button><button id="rs">🔄 ' + (rush ? 'New words' : 'Restart') + '</button></div></div>';
  app.innerHTML = h; window.scrollTo(0, 0);
  var sp = [].slice.call(app.querySelectorAll('#tt .c'));
  $('#bk').onclick = function () { dojo(d.g && d.g.mod); };
  $('#rs').onclick = function () { typeDrill(d); };
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();

  function skipIndent() { while (S.pos < n && cs[S.pos] === ' ') { sp[S.pos].className = 'c sk'; S.pos++; } }
  function hint() {
    if (S.pos >= n) { $('#tn').innerHTML = ''; return; }
    var ch = cs[S.pos], nm = ch === '\n' ? 'Enter ↵' : ch === ' ' ? 'Space' : ch;
    var shift = /[A-Z~!@#$%^&*()_+{}|:"<>?]/.test(ch);
    $('#tn').innerHTML = (S.t0 ? 'Next key: ' : '👉 Start typing to begin! The timer starts with your first key. Next key: ') + '<span class="key">' + esc(nm) + '</span>' + (shift ? ' <small>(hold Shift)</small>' : '');
    sp.forEach(function (s) { s.classList.remove('cur'); }); sp[S.pos].classList.add('cur');
  }
  function stats() {
    var sec = (Date.now() - S.t0) / 1000, wpm = sec > 1.5 ? Math.round(S.good / 5 / (sec / 60)) : 0;
    $('#sw').textContent = '⚡ ' + wpm + ' WPM'; $('#sa').textContent = '🎯 ' + (S.typed ? Math.round(S.good / S.typed * 100) : 100) + '%';
    var pct = Math.round(S.pos / n * 100); $('#sp').textContent = pct + '%'; $('#pb').style.width = pct + '%';
  }
  function finish() {
    S.done = true; tyStop(); stats();
    var sec = Math.max(1, (Date.now() - S.t0) / 1000), wpm = Math.round(S.good / 5 / (sec / 60)), acc = Math.round(S.good / S.typed * 100);
    var stars = acc >= 95 && wpm >= d.wpm ? 3 : acc >= 90 ? 2 : 1;
    var rec = P.typ[d.id], xp = 0, why = 'typing';
    if (!rec) { xp = 15 + (rush ? 0 : (stars - 1) * 5); rec = P.typ[d.id] = { stars: stars, wpm: wpm, acc: acc }; }
    else {
      if (!rush && stars > rec.stars) { xp = (stars - rec.stars) * 5; rec.stars = stars; }
      if (rush && wpm > rec.wpm) { xp = 10; why = 'new best!'; }
      if (wpm > rec.wpm) rec.wpm = wpm; if (acc > rec.acc) rec.acc = acc;
    }
    if (rush) rec.stars = Math.max(rec.stars, stars);
    save();
    var all = tyAll(), idx = all.indexOf(d), nxt = !rush && all.slice(idx + 1).filter(function (x) { return tyOpen(x.g); })[0];
    $('#tr').innerHTML = '<div class="msg" style="background:#e8f5e9;text-align:center"><div class="stars">' + '⭐'.repeat(stars) + '</div><h2 style="margin:4px">' + ['', 'Nice job!', 'Great typing!', 'Typing superstar!'][stars] + '</h2>' +
      '<p>⚡ <b>' + wpm + ' WPM</b> &nbsp; 🎯 <b>' + acc + '%</b> right' + (stars < 3 ? '<br><small>' + (acc < 95 ? 'Slow down and aim for 95% right. ' : '') + (wpm < d.wpm ? 'Goal: ' + d.wpm + ' WPM. ' : '') + '</small>' : '') + '</p>' +
      '<button class="go" id="again">🔄 ' + (rush ? 'Play again' : 'Try again') + '</button> ' + (nxt ? '<button class="big" id="nd">Next drill ▶</button>' : '') + '</div>';
    $('#again').onclick = function () { typeDrill(d); };
    if ($('#nd')) $('#nd').onclick = function () { typeDrill(nxt); };
    if (stars === 3) confetti();
    if (xp) addXP(xp, why); checkBadges(); renderTop();
  }
  tyHandler = function (ev) {
    if (!$('#tt')) { tyStop(); return; }
    if (S.done || $('.overlay') || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var k = ev.key;
    if (k === 'Enter') k = '\n';
    else if (k.length !== 1) { if (k === 'Backspace' || k === 'Tab') ev.preventDefault(); return; }
    ev.preventDefault();
    if (document.activeElement && document.activeElement.tagName === 'BUTTON') document.activeElement.blur();
    if (!S.t0) S.t0 = Date.now();
    S.typed++;
    if (k === cs[S.pos]) {
      sp[S.pos].className = 'c ok'; S.good++; S.pos++;
      if (k === '\n') skipIndent();
      if (S.pos >= n) { finish(); return; }
    } else {
      S.errs++; var cur = sp[S.pos]; cur.classList.add('err'); setTimeout(function () { cur.classList.remove('err'); }, 250);
    }
    stats(); hint();
  };
  document.addEventListener('keydown', tyHandler);
  skipIndent(); hint();
}

profiles();
})();
