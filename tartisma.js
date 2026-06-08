/* ============================================================
   tartisma.js — Günün Sorusu Tartışma Sayfası
   Demo: localStorage  |  Prodüksiyon: FIREBASE_CONFIGURED = true
============================================================ */

/* ── CONFIG ──────────────────────────────────────────────── */
const FIREBASE_CONFIGURED = false;
const FIREBASE_CONFIG = {
  apiKey:            'BURAYA_API_KEY',
  authDomain:        'BURAYA_AUTH_DOMAIN',
  projectId:         'BURAYA_PROJECT_ID',
  storageBucket:     'BURAYA_STORAGE_BUCKET',
  messagingSenderId: 'BURAYA_SENDER_ID',
  appId:             'BURAYA_APP_ID',
};
const PAGE_SIZE    = 8;
const COOLDOWN_MS  = 60000;
const MIN_CHARS    = 10;

/* ── STATE ───────────────────────────────────────────────── */
let currentSort  = 'newest';
let visibleCount = PAGE_SIZE;
let allComments  = [];
let likedSet     = new Set();
let mySet        = new Set();
let reportedSet  = new Set();
let dayKey       = 0;
let anonName     = '';
let cooldownTick = null;

/* ── SORU LİSTESİ ────────────────────────────────────────── */
const SORULAR = [
  { text: 'Romalı İmparatorluk neden çöktü?',                              category: 'Tarih'      },
  { text: 'Mısır piramitleri nasıl inşa edildi?',                          category: 'Tarih'      },
  { text: 'Büyük Çin Seddi neden inşa edildi?',                            category: 'Tarih'      },
  { text: 'Osmanlı İmparatorluğu neden yıkıldı?',                          category: 'Tarih'      },
  { text: 'Fransız Devrimi neden patlak verdi?',                           category: 'Tarih'      },
  { text: 'İkinci Dünya Savaşı nasıl başladı?',                            category: 'Tarih'      },
  { text: 'Atlantis gerçekten var mıydı?',                                 category: 'Mitoloji'   },
  { text: 'Antik Olimpiyat Oyunları neden başlatıldı?',                    category: 'Tarih'      },
  { text: 'Einstein görelilik teorisini nasıl keşfetti?',                  category: 'Bilim'      },
  { text: 'İnsan beyninin yalnızca %10\'unu kullandığı doğru mu?',        category: 'Bilim'      },
  { text: 'Okyanusların derinliklerinde neler yaşıyor?',                   category: 'Doğa'       },
  { text: 'Göç eden kuşlar rotalarını nasıl buluyor?',                     category: 'Doğa'       },
  { text: 'Dinozorlar gerçekten bir göktaşıyla mı yok oldu?',             category: 'Bilim'      },
  { text: 'Evrenin genişlemesi ne anlama geliyor?',                        category: 'Astronomi'  },
  { text: 'Kara delikler nasıl oluşuyor?',                                 category: 'Astronomi'  },
  { text: 'Mars\'ta yaşam var olabilir mi?',                               category: 'Astronomi'  },
  { text: 'Pamukkale travertenleri nasıl oluştu?',                         category: 'Coğrafya'   },
  { text: 'Antarktika\'da neden hiçbir ülke yok?',                        category: 'Coğrafya'   },
  { text: 'Amazon ormanları neden "dünyanın akciğerleri"?',                category: 'Coğrafya'   },
  { text: 'İstanbul neden Doğu ile Batı arasında köprü sayılıyor?',       category: 'Coğrafya'   },
  { text: 'Leonardo da Vinci aynı anda nasıl bu kadar şey öğrenebildi?',  category: 'Sanat'      },
  { text: 'Müzik insan duygularını neden bu kadar etkiliyor?',            category: 'Sanat'      },
  { text: 'Mona Lisa\'nın gülüşünün sırrı nedir?',                       category: 'Sanat'      },
  { text: 'İpek Yolu dünya tarihini nasıl şekillendirdi?',                category: 'Tarih'      },
  { text: 'Para nasıl icat edildi?',                                       category: 'Ekonomi'    },
  { text: 'Diller nasıl ortaya çıktı?',                                    category: 'Dil'        },
  { text: 'Türkçe kaç yaşında ve nereden geliyor?',                        category: 'Dil'        },
  { text: 'Yapay zeka gerçekten "düşünebiliyor" mu?',                     category: 'Teknoloji'  },
  { text: 'İnternet nasıl icat edildi?',                                   category: 'Teknoloji'  },
  { text: 'Demokratik sistemler nasıl ortaya çıktı?',                      category: 'Siyaset'    },
  { text: 'Uyku neden bu kadar önemli?',                                   category: 'Sağlık'     },
  { text: 'İnsan beyni kaç yıl gelişmeye devam eder?',                    category: 'Sağlık'     },
  { text: 'Fotoğrafı kim icat etti ve nasıl?',                             category: 'Teknoloji'  },
  { text: 'Antik Roma\'da günlük yaşam nasıldı?',                         category: 'Tarih'      },
  { text: 'Küresel ısınma gezegeni nasıl değiştiriyor?',                   category: 'Doğa'       },
  { text: 'Uzayda ses neden duyulmaz?',                                    category: 'Astronomi'  },
  { text: 'Türk Kurtuluş Savaşı neden başladı?',                           category: 'Tarih'      },
];

/* ── UTILS ───────────────────────────────────────────────── */
function getDayKey() {
  const g = parseInt(new URLSearchParams(window.location.search).get('gun'), 10);
  if (!isNaN(g)) return g;
  const now = new Date();
  return Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
}

function getAnonName() {
  const KEY = 'shhh_anon_name';
  let n = localStorage.getItem(KEY);
  if (n) return n;
  const adj  = ['Meraklı', 'Sessiz', 'Düşünceli', 'Uyanık', 'Sabırlı', 'Cömert', 'Dikkatli', 'Bilgili'];
  const noun = ['Yolcu', 'Düşünür', 'Okuyucu', 'Gözlemci', 'Araştırmacı', 'Seyyah', 'Zihin', 'Ses'];
  n = adj[Math.floor(Math.random() * adj.length)] + ' ' + noun[Math.floor(Math.random() * noun.length)];
  localStorage.setItem(KEY, n);
  return n;
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function timeAgo(iso) {
  const m = Math.floor((Date.now() - new Date(iso)) / 60000);
  if (m < 1)  return 'az önce';
  if (m < 60) return m + ' dk önce';
  const h = Math.floor(m / 60);
  if (h < 24) return h + ' sa önce';
  return Math.floor(h / 24) + ' gün önce';
}

/* ── STORAGE ─────────────────────────────────────────────── */
function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } }
function lsSet(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

function loadComments()    { return lsGet('shhh_yorumlar_' + dayKey); }
function saveComments(arr) { lsSet('shhh_yorumlar_' + dayKey, arr); }

function loadSet(k)  { return new Set(lsGet(k)); }
function saveSet(k, s) { lsSet(k, [...s]); }

/* ── TEMA ────────────────────────────────────────────────── */
function initTheme() {
  const saved = localStorage.getItem('shhh_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme((saved || (prefersDark ? 'dark' : 'light')), false);
}

function applyTheme(theme, save) {
  document.documentElement.setAttribute('data-theme', theme);
  if (save !== false) localStorage.setItem('shhh_theme', theme);
  const btn = document.getElementById('t-theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '◑' : '◐';
}

/* ── ÇEVRİMDIŞI ──────────────────────────────────────────── */
function initOffline() {
  const banner = document.getElementById('t-offline-banner');
  if (!banner) return;
  const update = () => { banner.style.display = navigator.onLine ? 'none' : 'flex'; };
  update();
  window.addEventListener('online', update);
  window.addEventListener('offline', update);
}

/* ── PAYLAŞ ──────────────────────────────────────────────── */
function initShare(q) {
  const btn = document.getElementById('t-share-btn');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: q.text, text: q.text + ' — SHHH', url }); } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        const orig = btn.textContent;
        btn.textContent = 'Kopyalandı';
        setTimeout(() => { btn.textContent = orig; }, 2000);
      } catch {}
    }
  });
}

/* ── COOLDOWN ────────────────────────────────────────────── */
function remainingCooldown() {
  const last = localStorage.getItem('shhh_son_yorum');
  return last ? Math.max(0, COOLDOWN_MS - (Date.now() - new Date(last).getTime())) : 0;
}

function startCooldownUI() {
  const btn = document.getElementById('submit-btn');
  clearInterval(cooldownTick);
  cooldownTick = setInterval(() => {
    const rem = remainingCooldown();
    if (rem <= 0) {
      clearInterval(cooldownTick);
      btn.disabled = false;
      btn.textContent = 'Paylaş';
    } else {
      btn.disabled = true;
      btn.textContent = Math.ceil(rem / 1000) + 's';
    }
  }, 400);
}

/* ── FORM ────────────────────────────────────────────────── */
function initForm() {
  const ta  = document.getElementById('yorum-input');
  const cc  = document.getElementById('char-count');
  const btn = document.getElementById('submit-btn');
  const hintMin = document.getElementById('t-hint-min');

  ta.addEventListener('input', () => {
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
    cc.textContent = ta.value.length + ' / 800';
    if (hintMin) hintMin.style.display = 'none';
  });

  btn.addEventListener('click', submitComment);
  ta.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') submitComment();
  });

  if (remainingCooldown() > 0) startCooldownUI();
}

function submitComment() {
  const ta    = document.getElementById('yorum-input');
  const cc    = document.getElementById('char-count');
  const btn   = document.getElementById('submit-btn');
  const hintMin = document.getElementById('t-hint-min');
  const text  = ta.value.trim();

  if (text.length < MIN_CHARS) {
    ta.classList.add('t-textarea--error');
    setTimeout(() => ta.classList.remove('t-textarea--error'), 600);
    if (hintMin) hintMin.style.display = 'block';
    return;
  }
  if (remainingCooldown() > 0) return;

  const c = {
    id:       Date.now().toString(),
    ad:       anonName,
    yorum:    text,
    tarih:    new Date().toISOString(),
    begeni:   0,
    yanitlar: [],
  };

  allComments.push(c);
  saveComments(allComments);
  mySet.add(c.id);
  saveSet('shhh_kendi', mySet);
  localStorage.setItem('shhh_son_yorum', new Date().toISOString());

  ta.value = '';
  ta.style.height = '';
  cc.textContent = '0 / 800';
  if (hintMin) hintMin.style.display = 'none';

  // Yeni yorumu en üstte göster
  currentSort = 'newest';
  visibleCount = PAGE_SIZE;
  document.querySelectorAll('.t-sort-btn').forEach(b => b.classList.remove('active'));
  const newestBtn = document.querySelector('.t-sort-btn[data-sort="newest"]');
  if (newestBtn) newestBtn.classList.add('active');

  renderComments(c.id);
  startCooldownUI();

  setTimeout(() => {
    const card = document.querySelector('.t-comment[data-id="' + c.id + '"]');
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 80);
}

/* ── LIKE ────────────────────────────────────────────────── */
function handleLike(id) {
  const c = findById(id);
  if (!c) return;
  if (likedSet.has(id)) { likedSet.delete(id); c.begeni = Math.max(0, (c.begeni || 1) - 1); }
  else                  { likedSet.add(id);    c.begeni = (c.begeni || 0) + 1; }
  saveSet('shhh_begeniler', likedSet);
  saveComments(allComments);

  const btn = document.querySelector('.t-like-btn[data-id="' + id + '"]');
  if (btn) {
    btn.classList.toggle('liked', likedSet.has(id));
    const span = btn.querySelector('.t-like-count');
    if (span) span.textContent = c.begeni;
  }
}

function findById(id) {
  for (const c of allComments) {
    if (c.id === id) return c;
    const r = (c.yanitlar || []).find(r => r.id === id);
    if (r) return r;
  }
  return null;
}

/* ── SİL ─────────────────────────────────────────────────── */
function handleDelete(id) {
  if (!mySet.has(id)) return;
  const topIdx = allComments.findIndex(c => c.id === id);
  if (topIdx !== -1) {
    allComments.splice(topIdx, 1);
  } else {
    for (const c of allComments) {
      const ri = (c.yanitlar || []).findIndex(r => r.id === id);
      if (ri !== -1) { c.yanitlar.splice(ri, 1); break; }
    }
  }
  mySet.delete(id);
  saveSet('shhh_kendi', mySet);
  saveComments(allComments);
  renderComments();
}

/* ── BİLDİR ──────────────────────────────────────────────── */
function handleReport(id) {
  if (reportedSet.has(id)) return;
  reportedSet.add(id);
  saveSet('shhh_raporlandi', reportedSet);
  const card = document.querySelector('[data-id="' + id + '"]');
  if (!card) return;
  const textEl = card.querySelector('.t-comment-text');
  if (textEl) textEl.innerHTML = '<em class="t-reported-label">Bu yorum raporlandı.</em>';
  const reportBtn = card.querySelector('.t-report-btn[data-id="' + id + '"]');
  if (reportBtn) { reportBtn.textContent = 'Raporlandı'; reportBtn.disabled = true; }
}

/* ── YANITLA ─────────────────────────────────────────────── */
function handleReply(parentId) {
  document.querySelectorAll('.t-reply-form').forEach(f => f.style.display = 'none');
  const form = document.getElementById('reply-form-' + parentId);
  if (!form) return;
  form.style.display = 'block';
  form.querySelector('.t-reply-textarea').focus();
}

function handleReplyCancel(parentId) {
  const form = document.getElementById('reply-form-' + parentId);
  if (!form) return;
  form.style.display = 'none';
  form.querySelector('.t-reply-textarea').value = '';
}

function handleReplySubmit(parentId) {
  const form = document.getElementById('reply-form-' + parentId);
  if (!form) return;
  const ta   = form.querySelector('.t-reply-textarea');
  const text = ta.value.trim();
  if (text.length < MIN_CHARS) {
    ta.classList.add('t-textarea--error');
    setTimeout(() => ta.classList.remove('t-textarea--error'), 600);
    return;
  }
  const parent = allComments.find(c => c.id === parentId);
  if (!parent) return;

  const reply = { id: Date.now().toString(), ad: anonName, yorum: text, tarih: new Date().toISOString() };
  parent.yanitlar = parent.yanitlar || [];
  parent.yanitlar.push(reply);
  mySet.add(reply.id);
  saveSet('shhh_kendi', mySet);
  saveComments(allComments);

  form.style.display = 'none';
  ta.value = '';
  renderComments();
}

/* ── RENDER ──────────────────────────────────────────────── */
function makeReplyCard(r) {
  const isMine     = mySet.has(r.id);
  const isReported = reportedSet.has(r.id);
  const bodyHtml   = isReported
    ? '<em class="t-reported-label">Bu yorum raporlandı.</em>'
    : esc(r.yorum).replace(/\n/g, '<br>');
  const rptHtml  = isReported
    ? '<button class="t-report-btn" data-id="' + r.id + '" disabled>Raporlandı</button>'
    : '<button class="t-report-btn" data-id="' + r.id + '">Bildir</button>';
  const delHtml  = isMine ? '<button class="t-delete-btn" data-id="' + r.id + '">Sil</button>' : '';

  return `
    <div class="t-reply-item" data-id="${r.id}">
      <div class="t-comment-header">
        <span class="t-comment-name">${esc(r.ad)}</span>
        <span class="t-comment-time">${timeAgo(r.tarih)}</span>
      </div>
      <p class="t-comment-text">${bodyHtml}</p>
      <div class="t-comment-actions">${rptHtml}${delHtml}</div>
    </div>`;
}

function makeCard(c, isNew) {
  const isLiked    = likedSet.has(c.id);
  const isMine     = mySet.has(c.id);
  const isReported = reportedSet.has(c.id);
  const replies    = c.yanitlar || [];

  const bodyHtml = isReported
    ? '<em class="t-reported-label">Bu yorum raporlandı.</em>'
    : esc(c.yorum).replace(/\n/g, '<br>');
  const likeHtml = `
    <button class="t-like-btn${isLiked ? ' liked' : ''}" data-id="${c.id}">
      ▲ <span class="t-like-count">${c.begeni || 0}</span>
    </button>`;
  const rptHtml  = isReported
    ? '<button class="t-report-btn" data-id="' + c.id + '" disabled>Raporlandı</button>'
    : '<button class="t-report-btn" data-id="' + c.id + '">Bildir</button>';
  const delHtml  = isMine ? '<button class="t-delete-btn" data-id="' + c.id + '">Sil</button>' : '';
  const repliesHtml = replies.length
    ? '<div class="t-replies">' + replies.map(makeReplyCard).join('') + '</div>'
    : '';

  const div = document.createElement('div');
  div.className = 't-comment' + (isNew ? ' t-comment--new' : '');
  div.setAttribute('data-id', c.id);
  div.innerHTML = `
    <div class="t-comment-header">
      <span class="t-comment-name">${esc(c.ad)}</span>
      <span class="t-comment-time">${timeAgo(c.tarih)}</span>
    </div>
    <p class="t-comment-text">${bodyHtml}</p>
    <div class="t-comment-actions">
      ${likeHtml}
      <button class="t-reply-btn" data-id="${c.id}">Yanıtla</button>
      ${rptHtml}
      ${delHtml}
    </div>
    <div class="t-reply-form" id="reply-form-${c.id}" style="display:none">
      <textarea class="t-reply-textarea" placeholder="Yanıtını yaz…" maxlength="400"></textarea>
      <div class="t-reply-actions">
        <button class="t-reply-cancel"  data-parent="${c.id}">İptal</button>
        <button class="t-reply-submit"  data-parent="${c.id}">Yanıtla</button>
      </div>
    </div>
    ${repliesHtml}`;
  return div;
}

function sortedComments() {
  const arr = [...allComments];
  if (currentSort === 'oldest') return arr.sort((a, b) => new Date(a.tarih) - new Date(b.tarih));
  if (currentSort === 'top')    return arr.sort((a, b) => (b.begeni || 0) - (a.begeni || 0));
  return arr.sort((a, b) => new Date(b.tarih) - new Date(a.tarih));
}

function renderComments(newId) {
  const list     = document.getElementById('comments-list');
  const empty    = document.getElementById('t-empty');
  const countEl  = document.getElementById('t-comments-count');
  const moreWrap = document.getElementById('t-load-more-wrap');
  const moreBtn  = document.getElementById('t-load-more-btn');

  const sorted    = sortedComments();
  const visible   = sorted.slice(0, visibleCount);
  const remaining = sorted.length - visible.length;

  list.innerHTML = '';
  countEl.textContent = allComments.length === 0
    ? '0 yorum'
    : allComments.length + ' yorum';
  empty.style.display = allComments.length === 0 ? 'block' : 'none';

  visible.forEach(c => list.appendChild(makeCard(c, c.id === newId)));

  if (remaining > 0) {
    moreWrap.style.display = 'block';
    moreBtn.textContent = remaining + ' yorum daha';
  } else {
    moreWrap.style.display = 'none';
  }
}

/* ── EVENT DELEGATION ────────────────────────────────────── */
function initEvents() {
  const list = document.getElementById('comments-list');
  list.addEventListener('click', e => {
    const like    = e.target.closest('.t-like-btn');
    const reply   = e.target.closest('.t-reply-btn');
    const del     = e.target.closest('.t-delete-btn');
    const report  = e.target.closest('.t-report-btn');
    const rSubmit = e.target.closest('.t-reply-submit');
    const rCancel = e.target.closest('.t-reply-cancel');

    if (like   && !like.disabled)   handleLike(like.dataset.id);
    if (reply)                       handleReply(reply.dataset.id);
    if (del)                         handleDelete(del.dataset.id);
    if (report && !report.disabled)  handleReport(report.dataset.id);
    if (rSubmit)                     handleReplySubmit(rSubmit.dataset.parent);
    if (rCancel)                     handleReplyCancel(rCancel.dataset.parent);
  });

  // Auto-resize yanıt textarea'ları (delegation)
  list.addEventListener('input', e => {
    const ta = e.target.closest('.t-reply-textarea');
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
  });
}

/* ── SORT + LOAD MORE ────────────────────────────────────── */
function initSort() {
  document.querySelectorAll('.t-sort-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.t-sort-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentSort  = btn.dataset.sort;
      visibleCount = PAGE_SIZE;
      renderComments();
    });
  });
}

function initLoadMore() {
  const btn = document.getElementById('t-load-more-btn');
  if (btn) btn.addEventListener('click', () => { visibleCount += PAGE_SIZE; renderComments(); });
}

/* ── INIT ────────────────────────────────────────────────── */
(function init() {
  dayKey   = getDayKey();
  anonName = getAnonName();
  const q  = SORULAR[dayKey % SORULAR.length];

  allComments = loadComments();
  likedSet    = loadSet('shhh_begeniler');
  mySet       = loadSet('shhh_kendi');
  reportedSet = loadSet('shhh_raporlandi');

  initTheme();
  initOffline();

  const now    = new Date();
  const months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran',
                  'Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  document.getElementById('t-question').textContent  = q.text;
  document.getElementById('t-category').textContent  = q.category;
  document.getElementById('t-date').textContent      = now.getDate() + ' ' + months[now.getMonth()];
  document.getElementById('t-anon-name').textContent = anonName;
  document.title = q.text.slice(0, 50) + '… — SHHH';

  initShare(q);
  initForm();
  initSort();
  initLoadMore();
  initEvents();

  renderComments();
})();
