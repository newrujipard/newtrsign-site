/* สถิติคนเข้าเว็บ NEW TR SIGN — ไม่เก็บชื่อ เบอร์ อีเมล หรือ IP (ดูนโยบายความเป็นส่วนตัว) */
(function () {
  var EP = window.NTR_STATS;
  if (!EP || /localhost|127\.0\.0\.1|github\.io$/.test(location.hostname) && !/[?&]track=1/.test(location.search)) return;
  function rid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }
  function get(st, k) { try { return st.getItem(k); } catch (e) { return null; } }
  function put(st, k, v) { try { st.setItem(k, v); } catch (e) {} }
  var V = get(localStorage, 'ntr_v') || rid(); put(localStorage, 'ntr_v', V);
  var S = get(sessionStorage, 'ntr_s') || rid(); put(sessionStorage, 'ntr_s', S);
  var ua = navigator.userAgent || '';
  var D = /iPad|Tablet/i.test(ua) ? 'แท็บเล็ต' : /Mobi|Android|iPhone/i.test(ua) ? 'มือถือ' : 'คอม';
  function source() {
    var q = new URLSearchParams(location.search), u = (q.get('utm_source') || '').toLowerCase();
    if (q.get('gclid')) return 'Google โฆษณา';
    if (q.get('fbclid')) return 'Facebook';
    if (u) return /fb|facebook/.test(u) ? 'Facebook' : /ig|insta/.test(u) ? 'Instagram' : /line/.test(u) ? 'LINE' : /tiktok/.test(u) ? 'TikTok' : /google/.test(u) ? 'Google' : u.slice(0, 30);
    var r = ''; try { r = new URL(document.referrer).hostname; } catch (e) {}
    if (/Line\//.test(ua)) return 'LINE';
    if (/FBAN|FBAV|FB_IAB/.test(ua)) return 'Facebook';
    if (/Instagram/.test(ua)) return 'Instagram';
    if (!r || r === location.hostname) return 'พิมพ์เข้าเอง';
    if (/google\./.test(r)) return 'Google';
    if (/facebook|fb\.com|fb\.me/.test(r)) return 'Facebook';
    if (/instagram/.test(r)) return 'Instagram';
    if (/line\.me|line-apps|linecorp/.test(r)) return 'LINE';
    if (/tiktok/.test(r)) return 'TikTok';
    if (/bing|yahoo|duckduckgo|baidu/.test(r)) return 'ค้นหาอื่นๆ';
    return 'เว็บอื่น';
  }
  var SRC = get(sessionStorage, 'ntr_src') || source(); put(sessionStorage, 'ntr_src', SRC);
  var REF = ''; try { REF = new URL(document.referrer).hostname; } catch (e) {}
  var PAGE = decodeURIComponent(location.pathname);
  function send(e, l, x) {
    var b = JSON.stringify({ e: e, v: V, s: S, p: PAGE, src: SRC, r: REF === location.hostname ? '' : REF, d: D, l: l || '', x: x || '' });
    try { if (navigator.sendBeacon && navigator.sendBeacon(EP, new Blob([b], { type: 'text/plain' }))) return; } catch (z) {}
    try { fetch(EP, { method: 'POST', body: b, mode: 'no-cors', keepalive: true }); } catch (z) {}
  }
  send('pv'); window.ntrTrack = send;
  function txt(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80) : ''; }
  function lineLabel(a) {
    var c = a.closest('.ty'); if (c) return 'ป้าย: ' + txt(c.querySelector('h3'));
    var m = a.closest('.mp'); if (m) { var sw = m.querySelector('.msw[aria-pressed=true]'); return 'วัสดุ: ' + (m.getAttribute('data-m') || '') + (sw ? ' ' + sw.getAttribute('data-c') : ''); }
    if (a.closest('#ltsim')) { var su = document.querySelector('#ltsim .ltsum'); return 'ตัวจำลอง: ' + txt(su); }
    if (a.closest('#qz')) return 'ผลแบบทดสอบ';
    if (a.closest('header')) return 'ปุ่มบนสุด';
    if (a.closest('#process')) return 'จอแรก';
    if (a.closest('#work')) return 'ส่วนผลงาน';
    if (a.closest('#contact')) return 'ส่วนติดต่อ';
    var h = document.querySelector('h1'); if (/\/services\//.test(PAGE) && h) return 'หน้าบริการ: ' + txt(h).replace(/^รับทำ/, '');
    return 'ปุ่ม LINE อื่นๆ';
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest) return;
    var a = t.closest('a[href*="lin.ee/VweAJV2"],a[href*="line.me/R/oaMessage"]');
    if (a) { send('line_open', lineLabel(a)); return; }
    if (t.closest('#lq .lqgo')) {
      var pick = function (k) { var b = document.querySelector('#lq .lqo[data-k=' + k + '] button[aria-pressed=true]'); return b ? txt(b) : ''; };
      var tx = (document.getElementById('lqtx') || {}).value || '', m = /แบบที่ดูจากเว็บ: (.*)/.exec(tx);
      send('lead', m ? m[1].slice(0, 120) : '', JSON.stringify({ type: pick('type'), place: pick('place'), when: pick('when'), logo: pick('logo') }));
      return;
    }
    if (t.closest('#lq .lqskip')) { send('line_skip'); return; }
    if (t.closest('a[href^="tel:"]')) { send('tel', txt(t.closest('a'))); return; }
    if (t.closest('a[href*="sign3d"],a[href*="design-3d"]')) { send('d3'); return; }
    var ml = t.closest('#materials label[for^="mt-"]'); if (ml) { send('mat', txt(ml)); return; }
    var sw = t.closest('#materials .msw'); if (sw) { var mp = sw.closest('.mp'); send('mat', (mp && mp.getAttribute('data-m') || '') + ' ' + (sw.getAttribute('data-c') || '')); return; }
    if (t.closest('#work .gi')) { send('gal', txt(t.closest('.gi').querySelector('img') ? { textContent: t.closest('.gi').querySelector('img').alt } : null)); return; }
  }, true);
  var qr = document.getElementById('qzr');
  if (qr && window.MutationObserver) { var done = 0; new MutationObserver(function () { if (!done && qr.textContent.trim()) { done = 1; send('quiz', txt(qr).slice(0, 120)); } }).observe(qr, { childList: true, subtree: true }); }
})();
