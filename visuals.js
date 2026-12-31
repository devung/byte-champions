// Animated SVG "show me how" clips for exercise steps.
// Usage: VIS({k:'folder', name:'MyCoding'}) returns an <svg> string (SMIL animation, loops forever).
(function () {
'use strict';
var UID = 0, S = {};
function f(n) { return Math.round(n * 1000) / 1000; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function wrap(t, n) { var out = [], cur = ''; String(t).split(' ').forEach(function (w) { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) out.push(cur); return out; }

// ---- animation helpers (T = loop length in seconds) ----
function anim(attr, vals, keys, T, discrete) {
  return '<animate attributeName="' + attr + '"' + (discrete ? ' calcMode="discrete"' : '') + ' values="' + vals.join(';') + '" keyTimes="' + keys.join(';') + '" dur="' + T + 's" repeatCount="indefinite"/>';
}
function vis(t0, t1, T) {
  if (t0 <= 0 && (t1 == null || t1 >= T)) return '';
  var v, k;
  if (t1 == null || t1 >= T) { v = ['0', '1']; k = [0, f(t0 / T)]; }
  else if (t0 <= 0) { v = ['1', '0']; k = [0, f(t1 / T)]; }
  else { v = ['0', '1', '0']; k = [0, f(t0 / T), f(t1 / T)]; }
  return anim('opacity', v, k, T, true);
}
function g(inner, t0, t1, T) { return '<g opacity="' + (t0 <= 0 ? 1 : 0) + '">' + inner + vis(t0, t1, T) + '</g>'; }
function MV(inner, pts, T) {
  return '<g>' + inner + '<animateTransform attributeName="transform" type="translate" values="' + pts.map(function (p) { return p[1] + ' ' + p[2]; }).join(';') +
    '" keyTimes="' + pts.map(function (p) { return f(p[0] / T); }).join(';') + '" dur="' + T + 's" repeatCount="indefinite"/></g>';
}
// list of [x, y, arriveTime, leaveTime]
function PATH(list, T) {
  var o = []; list.forEach(function (p) { o.push([p[2], p[0], p[1]]); o.push([p[3], p[0], p[1]]); });
  if (o[0][0] > 0) o.unshift([0, o[0][1], o[0][2]]);
  var l = o[o.length - 1]; if (l[0] < T) o.push([T, l[1], l[2]]);
  return o;
}
function CUR(list, T) { return MV('<path d="M0 0 L0 18 L5 14 L9 22 L12 20 L8 13 L14 13Z" fill="#fff" stroke="#000" stroke-width="1.5"/>', PATH(list, T), T); }
function CK(x, y, t, T) { return g('<circle cx="' + x + '" cy="' + y + '" r="14" fill="none" stroke="#ffd600" stroke-width="4"/>', t, t + 0.35, T); }

// ---- drawing helpers ----
function R(x, y, w, h, fill, o) { o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 6 : o.rx) + '" fill="' + fill + '"' + (o.stroke ? ' stroke="' + o.stroke + '" stroke-width="' + (o.sw || 2) + '"' : '') + '/>'; }
function X(x, y, t, fs, fill, o) {
  o = o || {};
  return '<text x="' + x + '" y="' + y + '" font-size="' + fs + '" fill="' + fill + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.b ? ' font-weight="bold"' : '') +
    (o.mono ? ' font-family="Consolas,Courier New,monospace" style="white-space:pre"' : '') + '>' + esc(t) + '</text>';
}
function TY(x, y, t, fs, fill, t0, dur, T) {
  var id = 'cp' + (++UID), w = Math.ceil(t.length * fs * 0.64) + 4;
  return '<clipPath id="' + id + '"><rect x="' + x + '" y="' + (y - fs) + '" width="0" height="' + (fs + 6) + '">' + anim('width', [0, 0, w, w], [0, f(t0 / T), f((t0 + dur) / T), 1], T) + '</rect></clipPath><g clip-path="url(#' + id + ')">' + X(x, y, t, fs, fill, { mono: 1 }) + '</g>';
}
function KEY(x, y, w, label, presses, T) {
  var v = ['#fff'], k = [0]; presses.forEach(function (p) { v.push('#ffd600', '#fff'); k.push(f(p[0] / T), f(p[1] / T)); });
  return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="6" fill="#fff" stroke="#555" stroke-width="2">' + anim('fill', v, k, T, true) + '</rect>' + X(x + w / 2, y + 18, label, 13, '#222', { a: 'middle', b: 1 }) + '</g>';
}
function CAPS(list, T) {
  return R(8, 234, 464, 32, '#fff8d6', { rx: 10, stroke: '#f59e0b' }) + list.map(function (c) { return g(X(240, 255, c[2], 15, '#3a2a00', { a: 'middle', b: 1 }), c[0], c[1], T); }).join('');
}
function SVG(body, T, caps) {
  return '<svg viewBox="0 0 480 270" style="width:100%;max-width:640px;display:block;border-radius:14px;background:#e8ecff" font-family="Trebuchet MS,Arial,sans-serif">' + body + CAPS(caps, T) + '</svg>';
}
function VSC(x, y, w, h, side) {
  return R(x, y, w, h, '#1e1e1e', { rx: 8, stroke: '#555' }) + R(x, y, w, 18, '#323233', { rx: 8 }) + X(x + w / 2, y + 13, 'Visual Studio Code', 10, '#ccc', { a: 'middle' }) +
    R(x + 1, y + 18, w - 2, 16, '#2d2d2d', { rx: 0 }) + X(x + 10, y + 30, 'File', 10, '#ddd') + X(x + 40, y + 30, 'Edit', 10, '#ddd') + X(x + 72, y + 30, 'View', 10, '#ddd') +
    (side ? R(x + 1, y + 34, 100, h - 35, '#252526', { rx: 0 }) + X(x + 10, y + 48, 'EXPLORER', 9, '#bbb') : '');
}
// browser window with page content lines: "# big", "- bullet", "[img]", or normal text
function PAGE(x, y, w, h, lines, o, t0, t1, T, gap) {
  o = o || {};
  var s = R(x, y, w, h, '#fff', { rx: 8, stroke: '#888' }) + R(x, y, w, 20, '#e3e3e3', { rx: 8 }) +
    '<circle cx="' + (x + 10) + '" cy="' + (y + 10) + '" r="3.5" fill="#f87171"/><circle cx="' + (x + 21) + '" cy="' + (y + 10) + '" r="3.5" fill="#fbbf24"/>' +
    X(x + 32, y + 14, String(o.url || 'my page').slice(0, 30), 9, '#555') + R(x + 2, y + 22, w - 4, h - 24, o.bg || '#fff', { rx: 4 });
  var ly = y + 46, cx = o.ctr ? x + w / 2 : x + 12, anc = o.ctr ? 'middle' : 'start', cpl = Math.floor((w - 24) / 6.3), n = 0;
  lines.forEach(function (l) {
    var big = l.indexOf('# ') === 0, bul = l.indexOf('- ') === 0, el = '', txt = (big || bul) ? l.slice(2) : l;
    if (l === '[img]') { el = R(cx - (o.ctr ? 30 : 0), ly - 14, 60, 44, '#cfe8ff', { stroke: o.imgb || '#999', sw: 3 }) + X(cx + (o.ctr ? 0 : 30), ly + 16, '🖼️', 24, '#000', { a: 'middle' }); ly += 54; }
    else if (big) { el = X(cx, ly, txt, 18, o.hc || '#222', { a: anc, b: 1 }); ly += 28; }
    else wrap((bul ? '• ' : '') + txt, cpl).forEach(function (part, j) { el += X(cx, ly, part, 12, o.fg || '#333', { a: anc }); ly += 18; });
    s += g(el, t0 + n * (gap || 0.5), t1, T); n++;
  });
  return s;
}

// ================= SCENES =================
S.folder = function (p) {
  var T = 11, n = p.name || 'MyCoding', b = VSC(10, 6, 460, 222, true);
  b += g(X(290, 140, 'Open a folder to start 📂', 14, '#888', { a: 'middle' }), 0, 7.2, T);
  b += g(R(14, 42, 140, 70, '#3c3c3c', { rx: 4, stroke: '#666', sw: 1 }) + X(24, 58, 'New File', 11, '#ddd') + X(24, 76, 'Open File...', 11, '#ddd') + g(R(16, 82, 136, 18, '#094771', { rx: 3 }), 2.6, 4.0, T) + X(24, 94, 'Open Folder...', 11, '#fff'), 1.8, 4.0, T);
  b += g(R(110, 50, 270, 150, '#fff', { stroke: '#888' }) + X(122, 70, 'Select a folder', 12, '#333', { b: 1 }) +
    g(R(120, 102, 250, 22, '#bfdbfe', { rx: 4 }), 5.0, 7.0, T) +
    ['Documents', n, 'Pictures'].map(function (nm, i) { return X(130, 94 + i * 24, '📁 ' + nm, 13, '#222'); }).join('') +
    R(270, 166, 100, 24, '#2563eb', { rx: 6 }) + X(320, 183, 'Select Folder', 11, '#fff', { a: 'middle', b: 1 }), 4.0, 7.0, T);
  b += g(X(20, 74, '▾ ' + n.toUpperCase(), 11, '#fff', { b: 1 }) + X(290, 140, 'Your folder is open ✔', 15, '#4ade80', { a: 'middle', b: 1 }), 7.2, null, T);
  b += CK(28, 32, 1.6, T) + CK(50, 88, 2.9, T) + CK(160, 113, 5.0, T) + CK(320, 178, 6.5, T);
  b += CUR([[330, 150, 0, 0.4], [28, 32, 1.4, 1.8], [50, 88, 2.6, 3.2], [160, 113, 4.6, 5.4], [320, 178, 6.2, 6.8], [330, 150, 8, 11]], T);
  return SVG(b, T, [[0, 1.8, '1. Click File'], [1.8, 4, '2. Click Open Folder...'], [4, 6.2, '3. Pick your folder: ' + n], [6.2, 7.2, '4. Click Select Folder'], [7.2, T, 'Done! Your folder is on the left ✔']]);
};

S.newfile = function (p) {
  var T = 10, file = p.file, folder = (p.folder || 'MyCoding').toUpperCase(), b = VSC(10, 6, 460, 222, true);
  b += X(20, 72, '▾ ' + folder, 11, '#fff', { b: 1 }) + R(78, 44, 24, 14, '#094771', { rx: 3 }) + X(81, 55, '📄+', 10, '#fff');
  b += g(R(16, 80, 92, 18, '#3c3c3c', { rx: 2, stroke: '#007acc', sw: 1 }) + TY(20, 93, file, 10, '#fff', 2.0, 1.8, T), 1.8, 5.2, T);
  b += g(KEY(380, 50, 66, 'Enter ↵', [[4.4, 5.0]], T), 3.9, 5.4, T);
  b += g(X(20, 96, '📄 ' + file, 10, '#fff') + R(111, 40, 150, 18, '#1e1e1e', { rx: 0 }) + X(120, 53, file, 11, '#fff') + X(290, 150, 'File created ✔', 15, '#4ade80', { a: 'middle', b: 1 }), 5.2, null, T);
  b += CK(90, 50, 1.5, T) + CUR([[330, 150, 0, 0.3], [90, 50, 1.2, 1.9], [330, 150, 3, 10]], T);
  return SVG(b, T, [[0, 1.8, '1. Click the New File icon 📄'], [1.8, 3.9, '2. Type the name: ' + file], [3.9, 5.2, '3. Press Enter'], [5.2, T, 'Your file is ready! ✔']]);
};

S.typecode = function (p) {
  var lines = p.lines, n = lines.length, hasOut = !!p.out, W = hasOut ? 300 : 460, fs = n > 6 ? 11 : 12, lh = n > 6 ? 15 : 19;
  var tEnd = 0.6 + n * 1.1, tSave = tEnd + 0.5, tOut = p.save ? tSave + 1.6 : tEnd + 0.6;
  var T = hasOut ? tOut + p.out.length * 0.6 + 3 : (p.save ? tSave + 3.5 : tEnd + 3);
  var b = VSC(10, 6, W, 222, false) + R(11, 40, W - 2, 18, '#252526', { rx: 0 }) + R(11, 40, 140, 18, '#1e1e1e', { rx: 0 }) + X(20, 53, p.file || 'index.html', 11, '#fff');
  b += g('<circle cx="140" cy="49" r="4" fill="#ddd"/>', 0.8, p.save ? tSave : null, T);
  lines.forEach(function (l, i) { var y = 76 + i * lh, t0 = 0.6 + i * 1.1; b += g(X(18, y, String(i + 1), fs, '#6e7681', { mono: 1 }), t0, null, T) + TY(36, y, l, fs, '#a6e3a1', t0, 0.9, T); });
  var caps = [[0, tEnd, 'Type the code in VS Code ⌨️']];
  if (p.save) {
    b += g(KEY(20, 196, 52, 'Ctrl', [[tSave, tSave + 0.9]], T) + X(80, 214, '+', 16, '#fff', { b: 1 }) + KEY(92, 196, 30, 'S', [[tSave, tSave + 0.9]], T), tSave - 0.4, tSave + 1.8, T) + g(X(140, 214, 'Saved ✔', 13, '#4ade80', { b: 1 }), tSave + 0.9, null, T);
    caps.push([tEnd, tOut, 'Save with Ctrl + S 💾']);
  }
  if (hasOut) { b += PAGE(318, 6, 152, 222, p.out, { url: p.file, bg: p.bg, hc: p.hc, ctr: p.ctr, imgb: p.imgb }, tOut, null, T, 0.6); caps.push([tOut, T, 'Refresh the browser to see it ✨']); }
  else caps.push([caps[caps.length - 1][1], T, 'Check that your code looks the same ✔']);
  return SVG(b, T, caps);
};

S.open = function (p) {
  var T = 10, b = R(40, 8, 400, 218, '#fff', { stroke: '#888' }) + R(40, 8, 400, 22, '#e8e8e8') + X(52, 24, '📁 MyCoding', 12, '#333', { b: 1 });
  b += g(R(78, 56, 68, 74, '#cce8ff', { rx: 6 }), 2.2, 3.4, T) + X(112, 100, '🌐', 38, '#000', { a: 'middle' }) + X(112, 122, p.file, 10, '#333', { a: 'middle' });
  b += g(PAGE(70, 20, 380, 204, p.lines, { url: 'file:///MyCoding/' + p.file }, 3.8, null, T, 0.6), 3.4, null, T);
  b += CK(112, 96, 1.9, T) + CK(112, 96, 2.3, T) + CUR([[330, 190, 0, 0.4], [112, 96, 1.4, 3.0], [400, 200, 3.6, 10]], T);
  return SVG(b, T, [[0, 1.4, '1. Find your file in the folder'], [1.4, 3.4, '2. Double-click it!'], [3.4, T, '3. It opens in your browser 🎉']]);
};

S.refresh = function (p) {
  var T = 13, tag = p.tag || 'h1', c1 = '<' + tag + '>' + p.from + '</' + tag + '>', c2 = '<' + tag + '>' + p.to + '</' + tag + '>', mk = function (w) { return tag === 'h1' ? '# ' + w : w; };
  var b = VSC(10, 6, 230, 222, false) + R(11, 40, 228, 18, '#252526', { rx: 0 }) + R(11, 40, 120, 18, '#1e1e1e', { rx: 0 }) + X(20, 53, p.file, 10, '#fff');
  b += g(R(36 + (tag.length + 2) * 7.4, 66, p.from.length * 7.4, 18, '#264f78', { rx: 2 }), 1.4, 3.2, T) + g(X(36, 80, c1, 12, '#a6e3a1', { mono: 1 }), 0, 3.2, T);
  b += g(TY(36, 80, c2, 12, '#a6e3a1', 3.2, 1.4, T), 3.2, null, T) + g('<circle cx="122" cy="49" r="4" fill="#ddd"/>', 4.8, 6.4, T);
  b += g(KEY(20, 196, 52, 'Ctrl', [[5.9, 6.7]], T) + X(80, 214, '+', 16, '#fff', { b: 1 }) + KEY(92, 196, 30, 'S', [[5.9, 6.7]], T), 5.5, 7.2, T) + g(X(140, 214, 'Saved ✔', 13, '#4ade80', { b: 1 }), 6.7, null, T);
  b += PAGE(250, 6, 220, 222, [mk(p.from)], { url: p.file, hc: p.hc }, 0, 8.8, T, 0) + PAGE(250, 6, 220, 222, [mk(p.to)], { url: p.file, hc: p.hc }, 8.8, null, T, 0);
  b += g(KEY(405, 196, 40, 'F5', [[8.3, 9.1]], T), 7.9, 10, T) + CK(360, 120, 7.8, T);
  b += CUR([[150, 76, 0.4, 1.2], [150, 120, 4, 4.6], [360, 120, 7.2, 8.4], [330, 190, 9.5, 13]], T);
  return SVG(b, T, [[0, 3.2, '1. Select the old words'], [3.2, 5.5, '2. Type the new words ✏️'], [5.5, 7.4, '3. Save: Ctrl + S 💾'], [7.4, 10, '4. Click the browser, press F5 🔄'], [10, T, 'The page changed! ✨']]);
};

S.image = function (p) {
  var T = 11, html = p.html || 'index.html', img = p.img || 'me.jpg', b = R(14, 8, 210, 112, '#fff', { stroke: '#888' }) + X(24, 28, '📁 MyCoding', 12, '#333', { b: 1 }) + X(30, 58, '📄 ' + html, 12, '#333');
  b += g(R(22, 68, 190, 22, '#fff3a0', { rx: 4 }), 4.6, 8.5, T) + X(30, 84, '🖼️ ' + img, 12, '#333') + g(X(24, 110, '← Same folder!', 12, '#d97706', { b: 1 }), 1, 4.5, T);
  b += R(14, 128, 452, 56, '#1e1e1e', { stroke: '#555' }) + TY(26, 162, '<img src="' + img + '" alt="Me" width="150">', 13, '#a6e3a1', 1.8, 2.6, T);
  b += g(X(240, 208, '↑ src must match the file name EXACTLY', 13, '#d97706', { a: 'middle', b: 1 }), 5, 8.8, T);
  b += g(PAGE(244, 8, 222, 112, ['[img]'], { url: html, ctr: true }, 0, null, T, 0), 8.8, null, T);
  return SVG(b, T, [[0, 1.8, '1. Put the picture in the SAME folder'], [1.8, 5, '2. Type the img tag ⌨️'], [5, 8.8, '3. src = the picture file name'], [8.8, T, '4. Your picture shows up! 🖼️']]);
};

S.click = function (p) {
  var T = 9, b = PAGE(60, 8, 360, 218, [], { url: 'my page' }, 0, null, T, 0);
  if (p.bg2) b += g(R(62, 30, 356, 194, p.bg2, { rx: 4 }), 3.5, null, T);
  b += g(X(240, 80, p.before, p.before.length > 18 ? 16 : 24, '#222', { a: 'middle', b: 1 }), 0, 3.5, T);
  wrap(p.after || '', 26).forEach(function (l, i) { b += g(X(240, 78 + i * 22, l, 17, '#16a34a', { a: 'middle', b: 1 }), 3.5, null, T); });
  if (p.typed) b += R(160, 108, 160, 28, '#fff', { stroke: '#888' }) + TY(168, 127, p.typed, 14, '#222', 0.6, 1.4, T);
  b += R(190, 152, 100, 32, '#7c4dff', { rx: 8 }) + X(240, 173, p.btn, 13, '#fff', { a: 'middle', b: 1 });
  b += CK(240, 168, 3.4, T) + CUR([[400, 210, 0, 0.3], [240, 168, 2.6, 4.2], [400, 210, 5.5, 9]], T);
  return SVG(b, T, [[0, 2.5, p.typed ? '1. Type something in the box' : '1. Look at the page'], [2.5, 3.5, '2. Click the button 👆'], [3.5, T, '3. The page changed! ⚡']]);
};

S.prompt = function (p) {
  var T = 10, tR = p.q ? 4.4 : 0.5, b = R(30, 8, 420, 218, '#eceff1', { stroke: '#888' }) + R(30, 8, 420, 22, '#ddd') + X(44, 24, 'my page', 11, '#555');
  var cap = [];
  if (p.q) {
    b += g(R(110, 44, 260, 126, '#fff', { stroke: '#666' }) + X(124, 66, 'This page says', 11, '#555') + X(124, 88, p.q, 14, '#000', { b: 1 }) + R(124, 98, 232, 26, '#fff', { stroke: '#2563eb' }) +
      TY(130, 116, p.a || '', 14, '#000', 1.2, 1.2, T) + R(296, 134, 60, 24, '#2563eb', { rx: 6 }) + X(326, 150, 'OK', 12, '#fff', { a: 'middle', b: 1 }), 0.4, 4.0, T);
    b += CK(326, 146, 3.5, T);
    cap = [[0, 3.2, '1. A box asks you. Type your answer 🖊️'], [3.2, tR, '2. Click OK']];
  }
  if (p.result) {
    var ls = wrap(p.result, 30);
    b += g(R(100, 44, 280, 100 + ls.length * 16, '#fff', { stroke: '#666' }) + X(114, 66, 'This page says', 11, '#555') + ls.map(function (l, i) { return X(114, 90 + i * 18, l, 14, '#000', { b: 1 }); }).join('') + R(310, 100 + ls.length * 18, 60, 24, '#2563eb', { rx: 6 }) + X(340, 116 + ls.length * 18, 'OK', 12, '#fff', { a: 'middle', b: 1 }), tR, null, T);
    cap.push([tR, T, p.q ? '3. The computer uses your answer 🎉' : 'The computer shows your message 💬']);
  } else cap.push([tR, T, 'Now the code can use your answer ✔']);
  if (p.q) b += CUR([[400, 200, 0, 0.5], [326, 146, 2.8, 3.8], [400, 200, 5.5, 10]], T);
  return SVG(b, T, cap);
};

S.checks = function (p) {
  var items = p.items, T = 2 + items.length * 1.4 + 2, b = R(80, 10, 320, 214, '#fff', { stroke: '#888' }) + X(240, 38, p.title, 16, '#333', { a: 'middle', b: 1 });
  items.forEach(function (it, i) { var y = 76 + i * 34; b += R(100, y - 17, 22, 22, '#fff', { rx: 4, stroke: '#888' }) + X(134, y, it, 15, '#333') + g(X(111, y + 1, '✅', 20, '#000', { a: 'middle' }), 1.6 + i * 1.4, null, T); });
  return SVG(b, T, [[0, T, 'Click, look, fix! Check every one 🔍']]);
};

S.show = function () {
  var T = 8, b = R(130, 30, 220, 130, '#ffe082', { stroke: '#555', sw: 4 }) + X(240, 100, 'My Website 🌐', 18, '#333', { a: 'middle', b: 1 }) + R(100, 160, 280, 12, '#999', { rx: 5 });
  b += '<g>' + X(60, 205, '🧒', 54, '#000', { a: 'middle' }) + '<animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" keyTimes="0;0.5;1" dur="1s" repeatCount="indefinite"/></g>';
  b += g('<g>' + X(420, 205, '👨‍👩‍👧', 54, '#000', { a: 'middle' }) + '<animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" keyTimes="0;0.5;1" dur="0.8s" repeatCount="indefinite"/></g>', 1.5, null, T);
  b += g(R(330, 14, 140, 40, '#fff', { stroke: '#555' }) + X(400, 41, 'Wow! 👏', 18, '#222', { a: 'middle', b: 1 }), 2.5, null, T) + g(X(240, 195, '❤️ ⭐ ❤️', 24, '#000', { a: 'middle' }), 4.5, null, T);
  return SVG(b, T, [[0, 2.5, 'Open your page and show your family!'], [2.5, T, 'Tell them what you built 🎤']]);
};

function stage(bg, extra, T) { return R(100, 24, 280, 160, bg || '#000', { rx: 4, stroke: '#ffd600', sw: 3 }) + extra; }
function hud(t, a, b, T) { return g(X(240, 18, t, 14, '#222', { a: 'middle', b: 1 }), a, b, T); }
S.game = function (p) {
  var m = p.mode, T = 10, b = '', caps = [];
  var rocket = function (e) { return X(0, 10, e || '🚀', 30, '#fff', { a: 'middle' }); };
  if (m === 'stage') {
    T = 9; b = hud('Score: 0 | Time: 30', 0, null, T) + stage('#000', X(150, 145, '🚀', 30, '#fff', { a: 'middle' }) + X(300, 80, '⭐', 26, '#fff', { a: 'middle' }), T);
    b += g(X(150, 172, 'player 🚀', 12, '#ffd600', { a: 'middle', b: 1 }), 1.2, null, T) + g(X(300, 106, 'star ⭐', 12, '#ffd600', { a: 'middle', b: 1 }), 3, null, T);
    b += g(R(140, 2, 200, 24, 'none', { stroke: '#f59e0b', sw: 3 }) + X(240, 50, '☝ score and time', 12, '#ffd600', { a: 'middle', b: 1 }), 5, null, T);
    caps = [[0, 3, 'The black box is the game stage'], [3, 5, 'Catch the star!'], [5, T, 'Score and Time show at the top']];
  } else if (m === 'move') {
    b = hud('Score: 0 | Time: 30', 0, null, T) + stage('#000', X(320, 70, '⭐', 24, '#fff', { a: 'middle' }), T);
    b += MV(rocket(), [[0, 150, 140], [1.2, 150, 140], [2.4, 250, 140], [3, 250, 140], [4, 250, 80], [4.6, 250, 80], [5.6, 170, 80], [6.2, 170, 80], [7, 170, 140], [10, 150, 140]], T);
    [['←', 150, [[4.6, 5.6]]], ['↑', 184, [[3, 4]]], ['↓', 218, [[6.2, 7]]], ['→', 252, [[1.2, 2.4]]]].forEach(function (k) { b += KEY(k[1] + 60, 194, 30, k[0], k[2], T); });
    caps = [[0, 1.2, 'Press the arrow keys ⌨️'], [1.2, 3, '→ x gets bigger: moves right'], [3, 7, 'The rocket follows your keys 🚀'], [7, T, 'x and y track where it is']];
  } else if (m === 'timer') {
    T = 7; b = '';
    for (var i = 0; i < 7; i++) b += hud('Score: 0 | Time: ' + (30 - i), i, i + 1, T);
    b += stage('#000', X(240, 90, 'setInterval(..., 1000)', 16, '#a6e3a1', { a: 'middle', mono: 1 }) + X(240, 125, 'timeLeft = timeLeft - 1', 16, '#ffd600', { a: 'middle', mono: 1 }) + X(240, 160, '⏱️ every 1 second', 14, '#fff', { a: 'middle' }), T);
    caps = [[0, T, 'Every 1000 ms the time goes down by 1 ⏱️']];
  } else if (m === 'catch') {
    b = hud('Score: 0 | Time: 25', 0, 3.4, T) + hud('Score: 1 | Time: 24', 3.4, null, T) + stage('#000', g(X(320, 70, '⭐', 24, '#fff', { a: 'middle' }), 0, 3.4, T) + g(X(190, 150, '⭐', 24, '#fff', { a: 'middle' }), 3.8, null, T) + g(X(320, 50, '+1 !', 16, '#ffd600', { a: 'middle', b: 1 }), 3.4, 5.4, T), T);
    b += MV(rocket(), [[0, 150, 140], [1, 150, 140], [3, 310, 80], [10, 310, 80]], T);
    caps = [[0, 1, 'The rocket flies to the star...'], [1, 3.4, 'Close enough? distance < 40 ✔'], [3.4, T, 'score = score + 1, star jumps! ⭐']];
  } else if (m === 'over') {
    T = 8; b = hud('Score: 7 | Time: 1', 0, 2, T) + hud('Score: 7 | Time: 0', 2, null, T) + stage('#000', g(X(240, 100, 'Game Over!', 24, '#fff', { a: 'middle', b: 1 }) + X(240, 132, 'You caught 7 stars! ⭐', 15, '#ffd600', { a: 'middle' }), 2, null, T) + g(X(150, 145, '🚀', 30, '#fff', { a: 'middle' }), 0, 2, T), T);
    caps = [[0, 2, 'The clock reaches 0...'], [2, T, 'gameOver() ends the game 🏁']];
  } else {
    b = hud('Score: 0 | Time: 30', 0, null, T) + stage('#000', '', T) + g(R(100, 24, 280, 160, '#1b5e20', { rx: 4, stroke: '#ffd600', sw: 3 }), 5, null, T);
    b += g(X(150, 150, '🚀', 34, '#fff', { a: 'middle' }) + X(300, 80, '⭐', 28, '#fff', { a: 'middle' }), 0, 2.5, T) + g(X(150, 150, '🦄', 34, '#fff', { a: 'middle' }) + X(300, 80, '🍕', 28, '#fff', { a: 'middle' }), 2.5, null, T);
    caps = [[0, 2.5, 'Change the emoji in your code ✏️'], [2.5, 5, '🚀 → 🦄   and   ⭐ → 🍕'], [5, T, 'Change the colors too 🎨']];
  }
  return SVG(b, T, caps);
};

window.VIS = function (spec) { var fn = S[spec.k]; return fn ? fn(spec) : ''; };
})();
