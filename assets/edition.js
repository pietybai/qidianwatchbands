'use strict';
const menuButton = document.querySelector('#menu');
const mobileNav = document.querySelector('#small-nav');
function closeMenu() {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
}
if (menuButton && mobileNav) {
  menuButton.addEventListener('click', () => {
    mobileNav.hidden = !mobileNav.hidden;
    menuButton.setAttribute('aria-expanded', String(!mobileNav.hidden));
  });
  mobileNav.addEventListener('click', closeMenu);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuButton.focus(); }
  });
}
const sampleForm = document.querySelector('#sample');
const briefForm = document.querySelector('#brief');
function refreshSelection() {
  const colour = sampleForm.querySelector('[name="colour"]:checked');
  const crown = sampleForm.elements.crown.value;
  const photo = document.querySelector('#sample-photo');
  photo.src = colour.dataset.photo;
  photo.alt = colour.value + ' silicone conversion band compatible with Royal Pop';
  document.querySelector('#photo-colour').textContent = colour.value;
  document.querySelector('#chosen-colour').textContent = colour.value;
  document.querySelector('#chosen-crown').textContent = crown === 'Unsure' ? 'To be confirmed' : crown;
  document.querySelector('#photo-help').hidden = crown !== 'Unsure';
}
function enquiryLink(form, channel) {
  const data = new FormData(form);
  const product = form === sampleForm;
  const subject = product ? 'Sample enquiry – Band for Royal Pop' : 'Custom watch band quotation';
  const lines = ['Hello Qidian Watch Bands,', '', product ? 'Please quote the following band.' : 'Please quote my watch band project.', ''];
  if (product) {
    lines.push('Style: Band for Royal Pop', 'Crown: ' + (data.get('crown') === 'Unsure' ? 'Please check my dial photo' : data.get('crown')), 'Colour: ' + data.get('colour'));
  } else {
    lines.push('Model or lug width: ' + (data.get('fit').trim() || 'To be confirmed'), 'Material: ' + data.get('material'));
  }
  lines.push('Quantity: ' + (data.get('quantity') ? data.get('quantity') + ' pc(s)' : 'To be confirmed'));
  const message = encodeURIComponent(lines.join('\n'));
  return channel === 'wa' ? 'https://wa.me/8615914120274?text=' + message : 'mailto:sales@qidianwatchbands.com?subject=' + encodeURIComponent(subject) + '&body=' + message;
}
if (sampleForm) { sampleForm.addEventListener('change', refreshSelection); refreshSelection(); }
for (const form of [sampleForm, briefForm]) {
  // 新询盘表单（data-inquiry）走原生 POST，交给后端，不在这里拼 mailto
  if (!form || form.hasAttribute('data-inquiry')) continue;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const channel = event.submitter?.value || 'email';
    const url = enquiryLink(form, channel);
    if (channel === 'wa') window.open(url, '_blank', 'noopener,noreferrer');
    else window.location.href = url;
  });
}

// 组页产品区块：点色卡换主图（通用，任何 [data-gallery] 都能用）
for (const box of document.querySelectorAll('[data-gallery]')) {
  const photo = box.querySelector('[data-gallery-photo]');
  const name = box.querySelector('[data-gallery-name]');
  if (!photo) continue;
  box.addEventListener('change', () => {
    const picked = box.querySelector('input[type=radio]:checked');
    if (!picked) return;
    if (picked.dataset.photo) photo.src = picked.dataset.photo;
    if (picked.dataset.alt) photo.alt = picked.dataset.alt;
    if (name) name.textContent = picked.value;
  });
}

// 产品页三维变体：壳色 / 表冠 / 颜色，主图 + 左栏缩略图（2026-11-26）
for (const box of document.querySelectorAll('[data-variant-gallery]')) {
  // Only the full-wrap programme has this dedicated legacy gallery.
  if (!box.hasAttribute('data-wired')) continue;
  const SETS = {"black": {"12": {"Orange": "orange-12-black.webp", "White": "white-12-black.webp", "Pink": "pink-12-black.webp", "Red": "red-12-black.webp", "Green": "green-12-black.webp", "Yellow": "yellow-12-black.webp", "Light blue": "light-blue-12-black.webp", "Navy blue": "navy-blue-12-black.webp", "Grey blue": "grey-blue-12-black.webp", "Mint green": "mint-green-12-black.webp", "Black": "black-12-black.webp"}, "3": {"Orange": "orange-3-black.webp", "White": "white-3-black.webp", "Pink": "pink-3-black.webp", "Red": "red-3-black.webp", "Green": "green-3-black.webp", "Yellow": "yellow-3-black.webp", "Light blue": "light-blue-3-black.webp", "Navy blue": "navy-blue-3-black.webp", "Grey blue": "grey-blue-3-black.webp", "Mint green": "mint-green-3-black.webp", "Black": "black-3-black.webp"}}, "rose": {"12": {"Orange": "orange-12-rose.webp", "White": "white-12-rose.webp", "Pink": "pink-12-rose.webp", "Red": "red-12-rose.webp", "Green": "green-12-rose.webp", "Yellow": "yellow-12-rose.webp", "Light blue": "light-blue-12-rose.webp", "Navy blue": "navy-blue-12-rose.webp", "Grey blue": "grey-blue-12-rose.webp", "Mint green": "mint-green-12-rose.webp", "Black": "black-12-rose.webp"}, "3": {"Orange": "orange-3-rose.webp", "White": "white-3-rose.webp", "Pink": "pink-3-rose.webp", "Red": "red-3-rose.webp", "Green": "green-3-rose.webp", "Yellow": "yellow-3-rose.webp", "Light blue": "light-blue-3-rose.webp", "Navy blue": "navy-blue-3-rose.webp", "Grey blue": "grey-blue-3-rose.webp", "Mint green": "mint-green-3-rose.webp", "Black": "black-3-rose.webp"}}, "silver": {"12": {"Orange": "orange-12-silver.webp", "White": "white-12-silver.webp", "Pink": "pink-12-silver.webp", "Red": "red-12-silver.webp", "Green": "green-12-silver.webp", "Yellow": "yellow-12-silver.webp", "Light blue": "light-blue-12-silver.webp", "Navy blue": "navy-blue-12-silver.webp", "Grey blue": "grey-blue-12-silver.webp", "Mint green": "mint-green-12-silver.webp", "Black": "black-12-silver.webp"}, "3": {"White": "white-3-silver.webp"}}};
  const MAIN = ["main-01.webp", "main-02.webp", "main-03.webp", "main-04.webp", "main-05.webp", "main-06.webp", "main-07.webp"];
  const photo = box.querySelector('[data-gallery-photo]');
  const label = box.querySelector('[data-gallery-name]');
  const caseName = box.querySelector('[data-case-name]');
  const crownName = box.querySelector('[data-crown-name]');
  const note = box.querySelector('[data-variant-note]');
  const colourBox = box.querySelector('[data-colour-thumbs]');
  const mainThumbs = box.querySelectorAll('[data-main]');
  const CASE_LABEL = {black: 'Black', rose: 'Rose gold', silver: 'Silver'};
  let state = {case: 'black', crown: '12', colour: null};

  const setMain = (src, alt) => {
    if (photo) { photo.src = src; if (alt) photo.alt = alt; }
    mainThumbs.forEach(t => t.setAttribute('aria-pressed', 'false'));
  };

  const render = () => {
    const set = (SETS[state.case] && SETS[state.case][state.crown]) || {};
    const names = Object.keys(set);
    if (!names.includes(state.colour)) state.colour = names[0];
    box.querySelectorAll('[data-case]').forEach(b =>
      b.setAttribute('aria-pressed', String(b.dataset.case === state.case)));
    box.querySelectorAll('[data-crown]').forEach(b => {
      const ok = Boolean(SETS[state.case] && SETS[state.case][b.dataset.crown]);
      b.disabled = !ok;
      b.setAttribute('aria-pressed', String(b.dataset.crown === state.crown));
    });
    colourBox.innerHTML = '';
    names.forEach(en => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pdp-thumb';
      b.setAttribute('aria-pressed', String(en === state.colour));
      b.innerHTML = '<img src="/assets/img/products/full-wrap/' + set[en] + '" alt="' + en +
        ' full-wrap case band for Royal Pop" width="70" height="70">';
      b.addEventListener('click', () => { state.colour = en; render(); });
      colourBox.appendChild(b);
    });
    const file = set[state.colour];
    if (file) {
      setMain('/assets/img/products/full-wrap/' + file,
        state.colour + ' full-wrap case band for Royal Pop, ' + CASE_LABEL[state.case].toLowerCase() +
        ' case, ' + state.crown + " o'clock");
    }
    if (caseName) caseName.textContent = CASE_LABEL[state.case];
    if (crownName) crownName.textContent = state.crown === '12' ? "12 o'clock" : "3 o'clock";
    if (label) label.textContent = state.colour;
    if (note) note.hidden = !(state.case === 'silver' && state.crown === '3');
  };

  box.querySelectorAll('[data-case]').forEach(b => b.addEventListener('click', () => {
    state.case = b.dataset.case;
    if (!(SETS[state.case] && SETS[state.case][state.crown])) state.crown = '12';
    render();
  }));
  box.querySelectorAll('[data-crown]').forEach(b => b.addEventListener('click', () => {
    if (!b.disabled) { state.crown = b.dataset.crown; render(); }
  }));
  mainThumbs.forEach(t => t.addEventListener('click', () => {
    setMain(t.dataset.photo, 'Full-wrap case band for Royal Pop');
    mainThumbs.forEach(x => x.setAttribute('aria-pressed', 'false'));
    t.setAttribute('aria-pressed', 'true');
  }));
  render();
}

// 通用变体控件：维度由页面内 window.__VAR__ 决定（2026-11-26）
for (const box of document.querySelectorAll('[data-variant-gallery]')) {
  if (box.hasAttribute('data-wired')) continue;
  const cfg = window.__VAR__;
  if (!cfg) continue;
  const photo = box.querySelector('[data-gallery-photo]');
  const label = box.querySelector('[data-gallery-name]');
  const colourBox = box.querySelector('[data-colour-thumbs]');
  const mainThumbs = box.querySelectorAll('[data-main]');
  const state = {};
  cfg.dims.forEach(d => { state[d.key] = d.values[0]; });

  const setMain = (src, alt) => {
    if (photo) { photo.src = src; if (alt) photo.alt = alt; }
    mainThumbs.forEach(t => t.setAttribute('aria-pressed', 'false'));
  };

  const resolve = () => {
    let node = cfg.sets;
    for (const d of cfg.dims) {
      node = node && node[state[d.key]];
      if (!node) return {};
    }
    return node || {};
  };

  const render = () => {
    const colours = resolve();
    const names = Object.keys(colours);
    if (!names.includes(state.colour)) state.colour = names[0];
    box.querySelectorAll('[data-dim]').forEach(b => {
      const key = b.dataset.dim;
      const saved = state[key];
      state[key] = b.dataset.value;
      const exists = Object.keys(resolve()).length > 0;
      state[key] = saved;
      b.disabled = !exists;
      b.setAttribute('aria-pressed', String(state[key] === b.dataset.value));
    });
    if (!colourBox) return;
    colourBox.innerHTML = '';
    names.forEach(cn => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pdp-thumb';
      b.setAttribute('aria-pressed', String(cn === state.colour));
      b.innerHTML = '<img src="/assets/img/products/' + cfg.imgdir + '/' + colours[cn] + '" alt="' + cn +
        '" width="70" height="70">';
      b.addEventListener('click', () => { state.colour = cn; render(); });
      colourBox.appendChild(b);
    });
    if (colours[state.colour]) {
      setMain('/assets/img/products/' + cfg.imgdir + '/' + colours[state.colour], cfg.title + ', ' + state.colour);
    }
    if (label) label.textContent = state.colour;
  };

  box.querySelectorAll('[data-dim]').forEach(b => b.addEventListener('click', () => {
    if (b.disabled) return;
    state[b.dataset.dim] = b.dataset.value;
    render();
  }));
  mainThumbs.forEach(t => t.addEventListener('click', () => {
    const thumbImg = t.querySelector('img');
    setMain(t.dataset.photo, thumbImg ? thumbImg.alt : cfg.title);
    mainThumbs.forEach(x => x.setAttribute('aria-pressed', 'false'));
    t.setAttribute('aria-pressed', 'true');
  }));
  render();
}

// ---- GA4 事件（2026-12-30 修订）：只记行为，不记任何个人信息 ----
// generate_lead 只在 Web3Forms 成功跳转到 thank-you 后触发。
// mailto 点击只算 email_click，WhatsApp 打开算 whatsapp_click。
(function () {
  if (typeof window.gtag !== 'function') return;
  var page = location.pathname;
  function send(name, params) {
    params.page_path = page;
    if (name === 'generate_lead') params.transport_type = 'beacon';
    gtag('event', name, params);
  }
  function linkLabel(a) {
    return (a.textContent || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  }
  function isWhatsAppHost(hostname) {
    return /^(?:wa\.me|(?:[a-z0-9-]+\.)*whatsapp\.com)$/i.test(hostname);
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var url;
    try { url = new URL(href, location.href); } catch (err) { return; }
    if (url.protocol === 'mailto:') {
      send('email_click', { link_text: linkLabel(a) });
    } else if (isWhatsAppHost(url.hostname)) {
      send('whatsapp_click', { link_text: linkLabel(a) });
    }
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.id || f.hasAttribute('data-inquiry')) return;
    var channel = e.submitter && e.submitter.value;
    if (channel === 'wa') send('whatsapp_click', { link_text: 'form:' + f.id });
    else if (channel === 'email') send('email_click', { link_text: 'form:' + f.id });
  }, true);
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || t.type !== 'radio') return;
    var box = t.closest('[data-gallery],[data-variant-gallery]');
    if (!box) return;
    send('select_variant', { variant_value: t.value });
  }, true);
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d || d.tagName !== 'DETAILS' || !d.open) return;
    var s = d.querySelector('summary');
    send('specs_open', { section: (s ? s.textContent : '').trim().slice(0, 60) });
  }, true);
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="http"]') : null;
    // WhatsApp clicks are measured by whatsapp_click; sending outbound_click in the
    // same tick makes gtag drop both custom events.
    if (!a || a.hostname === location.hostname || isWhatsAppHost(a.hostname)) return;
    send('outbound_click', { link_domain: a.hostname, link_url: a.href });
  }, true);
  // Web3Forms 只在接收成功后按 hidden redirect 跳到 /thank-you/?form=…
  if (page.replace(/\/+$/, '') === '/thank-you') {
    var source = new URLSearchParams(location.search).get('form');
    if (source === 'contact' || source === 'home') {
      send('generate_lead', {
        form_id: 'brief',
        form_source: source,
        source_page: source === 'home' ? '/' : '/' + source + '/'
      });
      // Remove the marker after queuing the event so a refresh does not recount it.
      if (window.history && history.replaceState) history.replaceState(null, '', page);
    }
  }
})();

// ---- 询价清单（2026-11-30）：本地存储，无后端、无 cookie、不采集个人信息 ----
(function () {
  var KEY = 'qd_shortlist_v1';
  var BAR_ID = 'sl-bar';

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; }
  }
  // 一次性迁移（2026-12-01）：宽度已从站点移除，清掉旧条目里的 width 字段和 id 尾巴
  (function dropLegacyWidth() {
    var list = load(), hit = false, seen = {}, out = [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (!it || !('width' in it)) { out.push(it); continue; }
      hit = true;
      delete it.width;
      it.id = String(it.id || '').replace(/\|[^|]*$/, '');
      if (!seen[it.id]) { seen[it.id] = 1; out.push(it); }
    }
    if (hit) { try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) {} }
  })();
  function persist(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
    paint();
  }
  function q(sel) {
    var el = document.querySelector(sel);
    return el ? el.textContent.trim() : '';
  }
  function pageTitle() {
    var h1 = document.querySelector('main h1') || document.querySelector('h1');
    if (h1) return h1.textContent.trim();
    return (document.title || '').split('|')[0].trim();
  }
  function currentItem() {
    var parts = [];
    var c = q('[data-case-name]'); if (c) parts.push(c);
    var k = q('[data-crown-name]'); if (k) parts.push(k);
    var g = q('[data-gallery-name]'); if (g) parts.push(g);
    var variant = parts.join(' · ');
    var photo = document.querySelector('[data-gallery-photo]');
    var path = location.pathname.replace(/index\.html$/, '');
    return {
      id: path + '|' + variant,
      title: pageTitle(),
      variant: variant,
      img: photo ? photo.getAttribute('src') : '',
      url: path,
      qty: 1
    };
  }
  function indexOf(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return i;
    return -1;
  }
  function track(name, params) {
    if (typeof window.gtag === 'function') gtag('event', name, params || {});
  }

  // --- save buttons on product pages ---
  var buttons = document.querySelectorAll('[data-save]');
  Array.prototype.forEach.call(buttons, function (btn) {
    var item = currentItem();
    var on = indexOf(load(), item.id) >= 0;
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.innerHTML = '<span aria-hidden="true">' + (on ? '★' : '☆') + '</span> ' + (on ? 'Saved to shortlist' : 'Save to shortlist');
    btn.addEventListener('click', function () {
      var list = load();
      var i = indexOf(list, item.id);
      if (i >= 0) {
        list.splice(i, 1);
        btn.setAttribute('aria-pressed', 'false');
        btn.innerHTML = '<span aria-hidden="true">☆</span> Save to shortlist';
        track('remove_from_shortlist', { item_title: item.title });
      } else {
        var fresh = currentItem();
        list.push(fresh);
        btn.setAttribute('aria-pressed', 'true');
        btn.innerHTML = '<span aria-hidden="true">★</span> Saved to shortlist';
        track('add_to_shortlist', { item_title: fresh.title, variant: fresh.variant || '' });
      }
      persist(list);
    });
  });

  // --- floating bar on every page except /shortlist/ ---
  function paint() {
    var list = load();
    var isList = location.pathname.indexOf('/shortlist/') === 0;
    var bar = document.getElementById(BAR_ID);
    if (!list.length || isList) {
      if (bar) bar.parentNode.removeChild(bar);
      document.body.classList.remove('has-shortlist-bar');
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = BAR_ID;
      bar.className = 'shortlist-bar';
      bar.innerHTML = '<span data-sl-count></span>' +
        '<a class="sl-view" href="/shortlist/">View shortlist</a>' +
        '<a class="sl-cta" data-sl-send href="https://wa.me/8615914120274">Send on WhatsApp</a>';
      document.body.appendChild(bar);
      document.body.classList.add('has-shortlist-bar');
      bar.querySelector('[data-sl-send]').addEventListener('click', function () {
        track('submit_shortlist', { channel: 'whatsapp', items: load().length });
      });
    }
    var n = list.length;
    bar.querySelector('[data-sl-count]').textContent = n + (n === 1 ? ' band saved' : ' bands saved');
    bar.querySelector('[data-sl-send]').href = 'https://wa.me/8615914120274?text=' + encodeURIComponent(message(list));
  }

  function message(list) {
    var lines = ['Hello Qidian Watch Bands,', '', 'I would like a quotation for:', ''];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var qty = it.qty && it.qty > 1 ? ' × ' + it.qty + ' pcs' : '';
      lines.push((i + 1) + '. ' + it.title + (it.variant ? ' — ' + it.variant : '') + qty);
    }
    lines.push('', 'Sent from ' + location.origin + '/shortlist/');
    return lines.join('\n');
  }

  // --- /shortlist/ page ---
  var host = document.querySelector('[data-shortlist]');
  if (host) {
    var renderList = function () {
      var list = load();
      host.innerHTML = '';
      if (!list.length) {
        host.innerHTML = '<p class="sl-empty">Nothing saved yet. Open a product and press ' +
          '&#8220;Save to shortlist&#8221; to build an inquiry list.</p>';
      } else {
        list.forEach(function (it, idx) {
          var row = document.createElement('div');
          row.className = 'sl-item';
          var info = document.createElement('div');
          var a = document.createElement('a');
          a.href = it.url; a.textContent = it.title; a.style.fontWeight = '600';
          info.appendChild(a);
          if (it.variant) {
            var v = document.createElement('span');
            v.textContent = it.variant;
            info.appendChild(v);
          }
          if (it.img) {
            var im = document.createElement('img');
            im.className = 'sl-thumb';
            im.src = it.img;
            im.alt = '';
            im.loading = 'lazy';
            info.insertBefore(im, info.firstChild);
          }
          info.className = 'sl-info';
          var qty = document.createElement('input');
          qty.className = 'sl-qty';
          qty.type = 'number'; qty.min = '1'; qty.step = '1';
          qty.value = it.qty || 1;
          qty.setAttribute('aria-label', 'Quantity for ' + it.title);
          qty.addEventListener('change', function () {
            var l = load();
            l[idx].qty = Math.max(1, parseInt(qty.value, 10) || 1);
            persist(l);
          });
          var rm = document.createElement('button');
          rm.type = 'button'; rm.className = 'sl-remove'; rm.textContent = 'Remove';
          rm.addEventListener('click', function () {
            var l = load();
            l.splice(idx, 1);
            track('remove_from_shortlist', { item_title: it.title });
            persist(l);
            renderList();
          });
          row.appendChild(info); row.appendChild(qty); row.appendChild(rm);
          host.appendChild(row);
        });
      }
      var wa = document.getElementById('sl-wa');
      var mail = document.getElementById('sl-mail');
      var clear = document.getElementById('sl-clear');
      if (wa) wa.href = 'https://wa.me/8615914120274?text=' + encodeURIComponent(message(list));
      if (mail) {
        mail.href = 'mailto:sales@qidianwatchbands.com?subject=' + encodeURIComponent('Watch band quotation request') +
          '&body=' + encodeURIComponent(message(list));
      }
      if (clear) clear.hidden = !list.length;
    };
    var waBtn = document.getElementById('sl-wa');
    var mailBtn = document.getElementById('sl-mail');
    var clearBtn = document.getElementById('sl-clear');
    [waBtn, mailBtn].forEach(function (el, i) {
      if (!el) return;
      el.addEventListener('click', function () {
        track('submit_shortlist', { channel: i === 0 ? 'whatsapp' : 'email', items: load().length });
      });
    });
    if (clearBtn) {
      clearBtn.addEventListener('click', function () { persist([]); renderList(); });
    }
    renderList();
    window.addEventListener('storage', function (e) { if (e.key === KEY) renderList(); });
  }

  paint();
})();


/* analytics consent banner (Consent Mode v2) */
(function () {
  var KEY = 'consent-analytics';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function update(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    if (typeof gtag === 'function') {
      gtag('consent', 'update', { analytics_storage: v === 'granted' ? 'granted' : 'denied' });
    }
    var el = document.getElementById('consent'); if (el) el.remove();
  }
  var v = stored();
  if (v === 'granted' && typeof gtag === 'function') {
    gtag('consent', 'update', { analytics_storage: 'granted' });
  }
  if (v || !document.body) return;
  var box = document.createElement('div');
  box.id = 'consent'; box.className = 'consent';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Analytics choice');
  box.innerHTML = '<p>We use Google Analytics to see which pages are useful. No advertising cookies. '
    + '<a class="link" href="/privacy/">Privacy policy</a></p>'
    + '<div class="actions"><button type="button" class="button" data-consent="granted">Allow analytics</button>'
    + '<button type="button" class="secondary" data-consent="denied">Decline</button></div>';
  document.body.appendChild(box);
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-consent]');
    if (b) update(b.getAttribute('data-consent'));
  });
})();


/* copyable inquiry template (2026-12-21) */
(function () {
  function statusFor(btn) {
    var card = btn.closest ? btn.closest('.brief-card') : null;
    return card ? card.querySelector('[data-copy-status]') : null;
  }
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-copy]') : null;
    if (!btn) return;
    var target = document.querySelector(btn.getAttribute('data-copy'));
    if (!target) return;
    var text = target.textContent || '';
    var status = statusFor(btn);
    function report(ok) {
      if (!status) return;
      status.textContent = ok
        ? 'Copied to clipboard.'
        : 'Copy did not work. Select the template text above and copy it manually.';
    }
    function fallback() {
      try {
        var range = document.createRange();
        range.selectNodeContents(target);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        var ok = document.execCommand('copy');
        sel.removeAllRanges();
        report(ok);
      } catch (err) {
        report(false);
      }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { report(true); }, fallback);
    } else {
      fallback();
    }
  });
})();
