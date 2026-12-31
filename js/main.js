/* DMR Peyzaj Mimarlık — ana sayfa davranışları */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, attrs = {}, html = '') => {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => (v === true ? e.setAttribute(k, '') : v !== false && v != null && e.setAttribute(k, v)));
    e.innerHTML = html;
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- İletişim bilgileri ---------- */
  // Doğrudan mesaj (DM) sohbetini açan bağlantı. Giriş yapılmamışsa Instagram önce giriş ister, sonra sohbete götürür.
  const igDm = `https://www.instagram.com/m/${SITE.instagram}`;
  const wa = (text) => `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
  const mapQuery = encodeURIComponent(`${SITE.name}, ${SITE.address}`);
  $$('[data-address]').forEach((e) => (e.textContent = SITE.address));
  $$('[data-map-link]').forEach((e) => (e.href = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`));
  const mapFrame = $('[data-map-frame]');
  if (mapFrame) mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`;
  if (SITE.phone) {
    $('[data-phone-row]').hidden = false;
    const a = $('[data-phone]');
    a.textContent = SITE.phone;
    a.href = `tel:${SITE.phone.replace(/[^\d+]/g, '')}`;
  }
  if (SITE.email) {
    $('[data-mail-row]').hidden = false;
    const a = $('[data-mail]');
    a.textContent = SITE.email;
    a.href = `mailto:${SITE.email}`;
  }
  const fab = $('[data-fab]');
  fab.href = SITE.whatsapp ? wa('Merhaba, peyzaj hizmetleriniz hakkında bilgi almak istiyorum.') : igDm;
  $('[data-fab-label]').textContent = SITE.whatsapp ? 'WhatsApp’tan yazın' : 'Instagram’dan yazın';
  fab.setAttribute('aria-label', $('[data-fab-label]').textContent);
  // WhatsApp varken Instagram mesajı da ikinci düğme olarak kalır.
  if (SITE.whatsapp) {
    fab.before(el('a', { class: 'fab fab-ig', href: igDm, target: '_blank', rel: 'noopener', 'aria-label': 'Instagram’dan yazın' },
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/></svg><span>Instagram’dan yazın</span>'));
  }
  const ask = $('[data-ask]');
  if (ask) ask.href = SITE.whatsapp ? wa('Merhaba, bahçemle ilgili bir sorum var: ') : igDm;
  $('#year').textContent = new Date().getFullYear();
  if (typeof SHOP !== 'undefined' && SHOP.enabled) {
    $$('[data-shop-link]').forEach((e) => (e.hidden = false));
    // Fidanlık bölümüne mağaza düğmesi
    const mapBtn = $('.nursery-foot [data-map-link]');
    if (mapBtn) {
      const group = el('div', { class: 'hero-actions', style: 'margin:0' });
      mapBtn.replaceWith(group);
      mapBtn.className = 'btn btn-ghost';
      group.append(el('a', { class: 'btn btn-primary', href: 'magaza.html' }, 'Online mağazaya git'), mapBtn);
    }
  }

  /* ---------- Başlık & menü ---------- */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  const menuBtn = $('#menuBtn');
  const nav = $('#nav');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    header.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  // Menü açıkken ekran genişlerse (telefonu yan çevirme) sayfa kilitli kalmasın.
  matchMedia('(min-width: 1041px)').addEventListener('change', (e) => e.matches && setMenu(false));

  /* ---------- Referans şeridi ---------- */
  // İkinci kopya yalnızca kesintisiz kayma içindir; ekran okuyucu bir kez okusun.
  const refs = REFERENCES.map((r) => `<span>${esc(r)}</span>`).join('');
  $('#refsTrack').innerHTML = `<div>${refs}</div><div aria-hidden="true">${refs}</div>`;

  /* ---------- Projeler ---------- */
  const grid = $('#projectGrid');
  const FIRST = 5; // "Tümü" görünümünde ilk açılışta gösterilen kart sayısı
  let expanded = false;
  let activeCat = 'all';
  PROJECTS.forEach((p) => {
    const cat = CATEGORIES.find((c) => c.id === p.category);
    const cover = p.images[0];
    const small = p.video ? '' : ` srcset="${thumb(p.slug, cover)} 640w, ${img(p.slug, cover)} 1400w" sizes="(max-width: 1020px) 50vw, 400px"`;
    grid.append(el('article', { class: 'card reveal', 'data-cat': p.category, 'data-slug': p.slug }, `
      <img src="${img(p.slug, cover)}"${small} alt="${esc([p.title, p.location].filter(Boolean).join(', '))}" loading="lazy" decoding="async">
      <span class="card-count">${p.video ? 'Video' : `${p.images.length} fotoğraf`}</span>
      <div class="card-body">
        <p class="card-meta">${esc([p.location, cat.label].filter(Boolean).join(' · '))}</p>
        <h3><button type="button" class="card-open" aria-haspopup="dialog">${esc(p.title)}</button></h3>
        ${p.hook ? `<p class="card-hook">${esc(p.hook)}</p>` : ''}
      </div>`));
  });
  const cards = $$('.card', grid);
  const moreBtn = $('#moreProjects');
  moreBtn.textContent = `${PROJECTS.length} projenin tamamını göster`;
  const layout = () => {
    const match = cards.filter((c) => activeCat === 'all' || c.dataset.cat === activeCat);
    const visible = activeCat === 'all' && !expanded ? match.slice(0, FIRST) : match;
    cards.forEach((c) => { c.hidden = !visible.includes(c); c.classList.remove('wide', 'wide-lg'); });
    // Son satırda boşluk kalmasın: 'wide' her ekranda, 'wide-lg' yalnızca üç sütunlu düzende iki sütun kaplar.
    const n = visible.length;
    if (n > 1 && n % 3) visible[0].classList.add(n % 2 ? 'wide' : 'wide-lg');
    if (n > 1 && n % 3 === 1) visible[n - 1].classList.add('wide-lg');
    moreBtn.parentElement.hidden = visible.length === match.length;
  };
  moreBtn.addEventListener('click', () => {
    expanded = true;
    layout();
    $('.card-open', cards[FIRST]).focus({ preventScroll: true });
  });
  const filters = $('#filters');
  CATEGORIES.forEach((c, i) => {
    const n = c.id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === c.id).length;
    if (!n) return;
    filters.append(el('button', { class: 'chip', type: 'button', 'aria-pressed': i === 0 ? 'true' : 'false', 'data-cat': c.id }, `${esc(c.label)}<sup>${n}</sup>`));
  });
  filters.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    $$('.chip', filters).forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
    activeCat = chip.dataset.cat;
    layout();
    cards.forEach((c) => !c.hidden && c.classList.add('in'));
  });
  layout();

  /* ---------- Proje penceresi ---------- */
  const modal = $('#modal');
  const mImg = $('#mImg');
  const mVideo = $('#mVideo');
  let cur = null;
  let idx = 0;
  const show = (i) => {
    const n = cur.images.length;
    idx = (i + n) % n;
    mImg.src = img(cur.slug, cur.images[idx]);
    mImg.alt = `${cur.title} — fotoğraf ${idx + 1}`;
    $('#mCount').textContent = `${idx + 1} / ${n}`;
    $$('#mThumbs button').forEach((b, k) => b.setAttribute('aria-current', k === idx ? 'true' : 'false'));
    const next = new Image();
    next.src = img(cur.slug, cur.images[(idx + 1) % n]);
  };
  // Her projenin kendi adresi var (#proje-slug): paylaşılabilir, telefonda geri tuşu pencereyi kapatır.
  const projectFromHash = () => PROJECTS.find((p) => `#proje-${p.slug}` === location.hash);
  let closedByHistory = false;
  let afterClose = null;
  const openProject = (p, fromHistory = false) => {
    cur = p;
    const cat = CATEGORIES.find((c) => c.id === p.category);
    $('#mMeta').textContent = [p.location, p.date, cat && cat.label].filter(Boolean).join(' · ');
    $('#mTitle').textContent = p.title;
    $('#mText').textContent = p.text;
    $('#mTags').innerHTML = (p.tags || []).map((t) => `<li>${esc(t)}</li>`).join('');
    $('#mCta').textContent = p.cta || 'Benzer bir iş için teklif alın';
    const post = $('#mPost');
    post.hidden = !p.post;
    if (p.post) post.href = `https://www.instagram.com/p/${p.post}/`;
    const isVideo = !!p.video;
    mVideo.hidden = !isVideo;
    mImg.hidden = isVideo;
    const multi = !isVideo && p.images.length > 1;
    ['#mPrev', '#mNext', '#mCount'].forEach((s) => ($(s).hidden = !multi));
    const thumbs = $('#mThumbs');
    thumbs.innerHTML = '';
    thumbs.hidden = !multi;
    if (isVideo) {
      mVideo.src = p.video;
      mVideo.poster = img(p.slug, p.images[0]);
      mVideo.muted = true;
      mVideo.play().catch(() => {});
    } else {
      if (multi) p.images.forEach((n, k) => {
        const b = el('button', { type: 'button', 'aria-label': `Fotoğraf ${k + 1}` }, `<img src="${thumb(p.slug, n)}" alt="" loading="lazy">`);
        b.addEventListener('click', () => show(k));
        thumbs.append(b);
      });
      show(0);
    }
    if (!fromHistory) history.pushState({ modal: true }, '', p.category ? `#proje-${p.slug}` : location.href);
    if (!modal.open) modal.showModal();
    document.body.style.overflow = 'hidden';
  };
  const closeModal = () => modal.close();
  modal.addEventListener('close', () => {
    document.body.style.overflow = '';
    mVideo.pause();
    mVideo.removeAttribute('src');
    mVideo.load();
    if (closedByHistory) closedByHistory = false;
    else if (history.state && history.state.modal) { history.back(); return; } // devamı popstate'te
    else if (projectFromHash()) history.replaceState(null, '', location.pathname + location.search);
    if (afterClose) { afterClose(); afterClose = null; }
  });
  window.addEventListener('popstate', () => {
    const p = projectFromHash();
    if (p) { openProject(p, true); return; }
    if (modal.open) { closedByHistory = true; modal.close(); return; }
    // Tarayıcı geri dönüşte eski kaydırma konumunu geri yükler; forma kaydırma ondan sonra yapılmalı.
    if (afterClose) { setTimeout(afterClose, 60); afterClose = null; }
  });
  $('#mClose').addEventListener('click', closeModal);
  $('#mCta').addEventListener('click', (e) => {
    e.preventDefault();
    const ask = cur.ask || (cur.category ? `${cur.title} projenize benzer bir iş düşünüyorum.` : '');
    afterClose = () => goToForm(ask);
    closeModal();
  });
  $('#mPrev').addEventListener('click', () => show(idx - 1));
  $('#mNext').addEventListener('click', () => show(idx + 1));
  modal.addEventListener('click', (e) => e.target === modal && closeModal());
  modal.addEventListener('keydown', (e) => {
    if (!cur || cur.video) return;
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  let sx = null;
  const stage = $('.modal-stage');
  stage.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (sx == null || !cur || cur.video) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
    sx = null;
  });
  grid.addEventListener('click', (e) => {
    const c = e.target.closest('.card');
    if (c) openProject(PROJECTS.find((p) => p.slug === c.dataset.slug));
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]');
    if (b) openProject(PROJECTS.find((p) => p.slug === b.dataset.open));
  });

  /* ---------- Hizmetler ---------- */
  const sg = $('#serviceGrid');
  const sel = $('#serviceSelect');
  sel.append(el('option', { value: 'Genel bilgi / keşif' }, 'Genel bilgi / keşif'));
  SERVICES.forEach((s, i) => {
    sg.append(el('article', { class: 'service reveal', style: `--d:${(i % 4) * 0.07}s` }, `
      <div class="service-img"><img src="${s.image}" alt="${esc(s.title)}" loading="lazy" decoding="async"></div>
      <div class="service-body"><h3>${s.page ? `<a href="${s.page}">${esc(s.title)}</a>` : esc(s.title)}</h3><p>${esc(s.text)}</p>${s.page ? '<span class="service-more" aria-hidden="true">Ayrıntılar →</span>' : ''}</div>`));
    sel.append(el('option', { value: s.title }, esc(s.title)));
  });

  /* ---------- Fidanlık ---------- */
  const nursery = {
    slug: 'fidanlik', title: 'DMR Botanik Fidanlık', location: 'Kartal, İstanbul', date: '', category: null,
    tags: ['İç mekân', 'Dış mekân', 'Sukulent', 'Mevsimlik'],
    text: 'Bahçe tasarımından profesyonel peyzaj uygulamalarına, en özel botanik bitkilerden iç ve dış mekân fidanlık ürünlerine kadar aradığınız her şey tek çatı altında. Sizi fidanlığımıza bekliyoruz.',
    images: NURSERY_IMAGES, post: 'DfJ6HJ_ERLt',
  };
  const strip = $('#nurseryStrip');
  NURSERY_IMAGES.forEach((n, k) => {
    const b = el('button', { type: 'button', 'aria-label': `Fidanlık fotoğrafı ${k + 1}` }, `<img src="${thumb('fidanlik', n)}" alt="Fidanlıktan bitkiler" loading="lazy" decoding="async">`);
    b.addEventListener('click', () => { openProject(nursery); show(k); });
    strip.append(b);
  });

  // Öne çıkan bitkiler (PLANT_POSTS). Fotoğraflar sitede durur; Instagram'dan kod ya da çerez yüklenmez.
  PLANT_POSTS.forEach((p) => {
    const item = { ...p, category: null, location: 'Botanik Fidanlık', date: '', cta: 'Bu bitkiyi sorun', ask: `${p.title} (${p.latin}) hakkında bilgi almak istiyorum.` };
    const cover = p.images[0];
    const card = el('article', { class: 'plant reveal' }, `
      <button type="button" class="plant-photo" aria-label="${esc(p.title)}: ${p.images.length} fotoğrafı görün">
        <img src="${thumb(p.slug, cover)}" srcset="${thumb(p.slug, cover)} 640w, ${img(p.slug, cover)} 1440w" sizes="(max-width: 860px) 100vw, 420px" width="640" height="800" alt="${esc(p.title)}, saksıda" loading="lazy" decoding="async">
        <span class="card-count">${p.images.length} fotoğraf</span>
      </button>
      <div class="plant-body">
        <p class="eyebrow">Fidanlıktan</p>
        <h3>${esc(p.title)}</h3>
        <p class="plant-latin" lang="la">${esc(p.latin)}</p>
        <p>${esc(p.text)}</p>
        <dl>${p.care.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <div class="plant-actions">
          <button type="button" class="btn btn-primary" data-plant-ask>Bu bitkiyi sorun</button>
          <a class="link" href="https://www.instagram.com/p/${p.post}/" target="_blank" rel="noopener">Instagram’da gör ↗</a>
        </div>
      </div>`);
    $('.plant-photo', card).addEventListener('click', () => openProject(item));
    $('[data-plant-ask]', card).addEventListener('click', () => goToForm(item.ask));
    $('#plantPosts').append(card);
  });

  /* ---------- Önce / Sonra ---------- */
  const ba = $('#ba');
  $('#baRange').addEventListener('input', (e) => ba.style.setProperty('--pos', `${e.target.value}%`));

  /* ---------- Video: görünür olunca oynat ----------
     Dosya yaklaşık 10 MB: telefonda ve veri tasarrufunda kendiliğinden başlamaz, ziyaretçi oynatır. */
  const pv = $('#projVideo');
  const saveData = navigator.connection && navigator.connection.saveData;
  if ('IntersectionObserver' in window && !saveData && matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)').matches) {
    new IntersectionObserver(([en]) => (en.isIntersecting ? pv.play().catch(() => {}) : pv.pause()), { threshold: 0.5 }).observe(pv);
  }

  /* ---------- Form ---------- */
  const form = $('#contactForm');
  const note = $('#formNote');
  const say = (msg, error = false) => { note.textContent = msg; note.classList.toggle('error', error); };
  const goToForm = (message) => {
    const area = form.elements.mesaj;
    if (message && !area.value.includes(message)) area.value = [area.value.trim(), message].filter(Boolean).join('\n');
    $('#iletisim').scrollIntoView();
    form.elements.ad.focus({ preventScroll: true });
  };
  $('#formSubmit').textContent = SITE.whatsapp ? 'WhatsApp ile gönder' : 'Talebi gönder';
  if (SITE.whatsapp) $('#formSubmit').after(el('button', { class: 'btn btn-ghost btn-block', type: 'submit', 'data-via': 'ig' }, 'Instagram’dan gönder'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const badName = !f.get('ad').trim();
    const badTel = f.get('tel').replace(/\D/g, '').length < 10;
    [['ad', badName], ['tel', badTel]].forEach(([n, bad]) => {
      form.elements[n].classList.toggle('invalid', bad);
      form.elements[n].setAttribute('aria-invalid', bad);
    });
    if (badName || badTel) {
      form.elements[badName ? 'ad' : 'tel'].focus();
      say(badName ? 'Lütfen adınızı yazın.' : 'Lütfen telefonunuzu alan koduyla yazın (ör. 0532 000 00 00).', true);
      return;
    }
    const text = `Merhaba, web sitenizden yazıyorum.\nAd: ${f.get('ad')}\nTelefon: ${f.get('tel')}\nHizmet: ${f.get('hizmet')}\n${f.get('mesaj') ? `Not: ${f.get('mesaj')}` : ''}`.trim();
    const viaIg = e.submitter && e.submitter.dataset.via === 'ig';
    if (SITE.whatsapp && !viaIg) {
      window.open(wa(text), '_blank', 'noopener');
      say('WhatsApp açılıyor; mesajı göndermeniz yeterli.');
      return;
    }
    // Önce sohbeti aç (beklemeden): araya bekleme girerse mobil tarayıcılar yeni sekmeyi engelliyor.
    const copied = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text) : Promise.reject();
    window.open(igDm, '_blank', 'noopener');
    copied
      .then(() => say('Mesajınız kopyalandı. Açılan Instagram sohbetine yapıştırıp gönderin.'))
      .catch(() => say('Instagram sohbeti açıldı; bilgilerinizi oradan iletebilirsiniz.'));
  });

  /* ---------- Giriş fotoğrafındaki noktalar ---------- */
  const photo = $('#heroPhoto');
  const spotCard = $('#spotCard');
  const seen = new Set();
  spotCard.innerHTML = `<b>Bu fotoğrafta ${HERO_SPOTS.length} ayrıntı saklı</b><p>Noktalara dokunun, bahçenin nasıl çalıştığını görün.</p>`;
  HERO_SPOTS.forEach((s, i) => {
    const b = el('button', { class: 'spot', type: 'button', style: `left:${s.x}%;top:${s.y}%`, 'aria-label': s.title, 'aria-pressed': 'false' });
    b.addEventListener('click', () => {
      seen.add(i);
      $$('.spot', photo).forEach((o) => o.setAttribute('aria-pressed', o === b ? 'true' : 'false'));
      b.classList.add('seen');
      const all = seen.size === HERO_SPOTS.length;
      spotCard.innerHTML = `<b>${esc(s.title)}</b><p>${esc(s.text)}</p><small>${all ? 'Hepsini buldunuz. <button type="button" class="link" data-open="zekeriyakoy">Bu bahçenin tamamını görün</button>' : `${seen.size} / ${HERO_SPOTS.length} ayrıntı`}</small>`;
    });
    photo.append(b);
  });

  /* ---------- Bahçe rehberi ---------- */
  const guide = $('#guide');
  const answers = {};
  const optionOf = (key) => GUIDE.questions.find((q) => q.key === key).options.find((o) => o.id === answers[key]);
  const renderQuestion = (i, focus) => {
    const q = GUIDE.questions[i];
    guide.innerHTML = `
      <p class="guide-step">Soru ${i + 1} / ${GUIDE.questions.length}</p>
      <h3 tabindex="-1">${esc(q.title)}</h3>
      <div class="guide-opts">${q.options.map((o) => `<button type="button" data-id="${o.id}" aria-pressed="${answers[q.key] === o.id}">${esc(o.label)}</button>`).join('')}</div>
      ${i ? '<button type="button" class="link guide-back">Önceki soru</button>' : ''}`;
    $$('.guide-opts button', guide).forEach((b) => b.addEventListener('click', () => {
      answers[q.key] = b.dataset.id;
      if (i + 1 < GUIDE.questions.length) renderQuestion(i + 1, true); else renderResult();
    }));
    if (i) $('.guide-back', guide).addEventListener('click', () => renderQuestion(i - 1, true));
    if (focus) $('h3', guide).focus({ preventScroll: true });
  };
  const renderResult = () => {
    const area = optionOf('area');
    const light = optionOf('light');
    const care = optionOf('care');
    const style = GUIDE.styles[light.id];
    const plants = GUIDE.plants[light.id][area.ground];
    const project = PROJECTS.find((p) => p.slug === area.project);
    guide.innerHTML = `
      <div class="guide-result">
        <img src="${style.image}" alt="" decoding="async">
        <div>
          <p class="guide-step">${esc(area.label)} · ${esc(light.label)}</p>
          <h3 tabindex="-1">${esc(style.title)}</h3>
          <ul class="plants">${plants.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join('')}</ul>
        </div>
      </div>
      <p class="guide-care"><b>Bakım:</b> ${esc(GUIDE.care[care.id])}</p>
      <div class="guide-actions">
        <button type="button" class="btn btn-primary" id="guideAsk">Bu fikirle keşif isteyin</button>
        ${project ? `<button type="button" class="btn btn-ghost" data-open="${project.slug}">Benzer bir projeyi görün</button>` : ''}
        <button type="button" class="link" id="guideAgain">Baştan başla</button>
      </div>
      <p class="guide-note">Fikir vermesi içindir. Kesin seçimi keşifte toprağa ve ışığa bakarak yaparız.</p>`;
    $('#guideAsk').addEventListener('click', () => goToForm(`Alan: ${area.label}. Güneş: ${light.label}. Bakım: ${care.label}. Beğendiğim bitkiler: ${plants.map((p) => p[0]).join(', ')}.`));
    $('#guideAgain').addEventListener('click', () => { Object.keys(answers).forEach((k) => delete answers[k]); renderQuestion(0, true); });
    $('h3', guide).focus({ preventScroll: true });
    if (guide.getBoundingClientRect().top < 70) guide.scrollIntoView();
  };
  renderQuestion(0);

  /* ---------- Bahçe takvimi ---------- */
  const picker = $('#monthPicker');
  const showMonth = (i) => {
    const m = MONTHS[i];
    $$('button', picker).forEach((b, k) => b.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
    $('#monthPanel').innerHTML = `
      <h3>${m.name}</h3>
      <ul>${m.tasks.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="month-why"><b>Neden?</b><p>${esc(m.why)}</p></div>`;
  };
  MONTHS.forEach((m, i) => {
    const b = el('button', { class: 'chip', type: 'button' }, m.name);
    b.addEventListener('click', () => showMonth(i));
    picker.append(b);
  });
  const now = new Date().getMonth();
  showMonth(now);
  const nowBtn = picker.children[now];
  picker.scrollLeft = nowBtn.offsetLeft - picker.offsetLeft - 16; // telefonda içinde bulunulan ay görünür başlasın

  /* ---------- Merak edilenler ---------- */
  QUESTIONS.forEach((x, i) => {
    const p = PROJECTS.find((o) => o.slug === x.project);
    $('#qaList').append(el('details', { name: 'merak', open: i === 0 }, `
      <summary>${esc(x.q)}</summary>
      <div><p>${esc(x.a)}</p>${p ? `<button type="button" class="link" data-open="${p.slug}">${esc(p.title)} projesine bakın</button>` : ''}</div>`));
  });

  /* ---------- Bağlantıyla gelen proje (…/#proje-zekeriyakoy) ---------- */
  if (projectFromHash()) openProject(projectFromHash(), true);

  /* ---------- Kaydırınca belirme ---------- */
  $$('.section-head, .ba-wrap > *, .guide-wrap > *, .video-wrap > *, .steps li, .month, .curious > *, .contact > *, .nursery-foot').forEach((e) => e.classList.add('reveal'));
  const rev = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rev.forEach((e) => io.observe(e));
  } else rev.forEach((e) => e.classList.add('in'));
})();
