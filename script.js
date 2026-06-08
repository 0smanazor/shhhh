/* ============================================================
   script.js — Shhh
   İçerik:
     1. Loading ekranı (0→100 sayacı)
     2. Header scroll efekti
     3. Custom cursor (fare imleci takipçisi)
     4. Intersection Observer (fade-in)
     5. Smooth scroll
============================================================ */

/* ──────────────────────────────────────────────────────────
   0. SCROLL SIFIRLAMA
   Yenilenince tarayıcı scroll pozisyonunu geri yüklemesin.
────────────────────────────────────────────────────────── */
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);


/* ──────────────────────────────────────────────────────────
   1. LOADING EKRANI
   Loader yalnızca gerçek ilk açılışta çalışır.
   Site içi gezinme (link tıklama) veya geri/ileri tuşunda
   direkt geçilir.
────────────────────────────────────────────────────────── */
(function initLoader() {
  const loader  = document.getElementById('loader');
  const wrapper = document.getElementById('site-wrapper');

  /* Loader olmayan sayfalarda (kit.html, deneme.html) anında göster */
  function showInstantly() {
    if (loader) {
      loader.style.transition = 'none';
      loader.classList.add('hidden');
    }
    wrapper.style.transition = 'none';
    wrapper.style.opacity    = '1';
    wrapper.style.transform  = 'none';
    wrapper.setAttribute('aria-hidden', 'false');
    wrapper.classList.add('visible');
  }

  /* Loader animasyonu bittikten sonra yumuşak geçiş */
  function showWithFade() {
    if (loader) loader.classList.add('hidden');
    wrapper.setAttribute('aria-hidden', 'false');
    wrapper.classList.add('visible');
  }

  if (!loader) {
    showInstantly();
    return;
  }

  /* Site içi link tıklamasıyla geliniyorsa direkt geç */
  if (sessionStorage.getItem('fromSite')) {
    sessionStorage.removeItem('fromSite');
    showInstantly();
    return;
  }

  /* Geri/ileri tuşu → direkt geç */
  try {
    const navType = performance.getEntriesByType('navigation')[0].type;
    if (navType === 'back_forward') {
      showInstantly();
      return;
    }
  } catch (e) {}

  /* Gerçek ilk açılış → loader animasyonu */
  const counter  = document.getElementById('loader-counter');
  const DURATION = 2400;
  let startTime  = null;

  function tick(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / DURATION, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.floor(eased * 100);
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(showWithFade, 320);
    }
  }

  requestAnimationFrame(tick);
})();

/* Site içi sayfalara gidilirken fromSite bayrağını set et */
document.addEventListener('click', function (e) {
  const link = e.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (href && href.includes('.html') && !href.startsWith('http')) {
    sessionStorage.setItem('fromSite', '1');
  }
});


/* ──────────────────────────────────────────────────────────
   2. HEADER SCROLL EFEKTİ
   Belirli bir scroll eşiğini geçince header arka planı
   ve blur efekti aktive olur.
────────────────────────────────────────────────────────── */
(function initHeaderScroll() {
  const header = document.getElementById('main-header');
  const THRESHOLD = 40;

  window.addEventListener('scroll', () => {
    if (window.scrollY > THRESHOLD) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
})();


/* ──────────────────────────────────────────────────────────
   3. CUSTOM CURSOR
   Fare imlecinin yerine geçen küçük top.
   mix-blend-mode: difference (CSS'de tanımlı) sayesinde
   beyaz zeminde siyah, siyah zeminde beyaz görünür.
────────────────────────────────────────────────────────── */
(function initCursor() {
  const cursor = document.createElement('div');
  cursor.id = 'custom-cursor';
  document.body.appendChild(cursor);

  let mouseX = -100;
  let mouseY = -100;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  /* Fare pencereden çıkınca gizle */
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });
})();


/* ──────────────────────────────────────────────────────────
   4. INTERSECTION OBSERVER — Fade-In
   .fade-section elementleri görünür alana girince
   .in-view class'ı eklenerek animasyonla belirir.
────────────────────────────────────────────────────────── */
(function initScrollReveal() {
  const sections = document.querySelectorAll('.fade-section');

  if (!('IntersectionObserver' in window)) {
    sections.forEach(s => s.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  sections.forEach(section => observer.observe(section));
})();


/* ──────────────────────────────────────────────────────────
   5. SMOOTH SCROLL — Anchor Linkleri
   <a href="#id"> tıklamalarında smooth kaydırma + offset
   (fixed header yüksekliği kadar kaydırmayı telafi eder)
────────────────────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      if (href === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetId = href.slice(1);
      const target   = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();

      const headerH = document.getElementById('main-header').offsetHeight;
      const top     = target.getBoundingClientRect().top + window.scrollY - headerH;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
/* ──────────────────────────────────────────────────────────
   6. BREATHING CIRCLE
────────────────────────────────────────────────────────── */
(function initBreath() {
  const circle   = document.getElementById('breathCircle');
  const label    = document.getElementById('breathLabel');
  const phaseEl  = document.getElementById('breathPhase');
  const timerEl  = document.getElementById('breathTimer');
  const ringProg = document.getElementById('ringProgress');
  const svg      = document.querySelector('.breath-svg');
  if (!circle) return;

  const CIRC = 515;

  // Faz tanımları
  const PHASES = [
    { name: 'Nefes Al',  duration: 10, scale: 1.28 },
    { name: 'Tut',       duration: 5,  scale: 1.28 },
    { name: 'Nefes Ver', duration: 10, scale: 1.0  },
    { name: 'Tut',       duration: 10, scale: 1.0  },
  ];

  let active       = false;
  let phaseIndex   = 0;
  let phaseEnd     = 0;          // timestamp (ms)
  let rafId        = null;

  /* Halka dolgusunu 0‒1 arasında ayarlar */
  function setRing(p) {
    ringProg.style.strokeDashoffset = CIRC * (1 - p);
  }

  /* Mevcut fazı uygula */
  function applyPhase(idx) {
    const phase = PHASES[idx];
    phaseEl.textContent = phase.name;

    // Daire büyüme/küçülme geçişi yalnızca nefes fazlarında
    if (phase.name === 'Nefes Al') {
      circle.style.transition = `transform ${phase.duration}s cubic-bezier(0.25, 0, 0.5, 1)`;
      svg.style.transition    = `transform ${phase.duration}s cubic-bezier(0.25, 0, 0.5, 1)`;
    } else if (phase.name === 'Nefes Ver') {
      circle.style.transition = `transform ${phase.duration}s cubic-bezier(0.5, 0, 0.75, 1)`;
      svg.style.transition    = `transform ${phase.duration}s cubic-bezier(0.5, 0, 0.75, 1)`;
    } else {
      circle.style.transition = 'none';
      svg.style.transition    = 'none';
    }
    circle.style.transform = `scale(${phase.scale})`;
    svg.style.transform    = `scale(${phase.scale})`;

    phaseEnd = performance.now() + phase.duration * 1000;
  }

  /* Ana animasyon döngüsü — requestAnimationFrame */
  function loop(now) {
    if (!active) return;

    const remaining = Math.max(0, phaseEnd - now);
    const phase     = PHASES[phaseIndex];
    const elapsed   = phase.duration * 1000 - remaining;
    const progress  = elapsed / (phase.duration * 1000); // 0‒1

    // Halka: her fazda sıfırdan doluyor
    setRing(Math.min(progress, 1));

    // Sayaç (kalan saniye)
    timerEl.textContent = Math.ceil(remaining / 1000) + 's';

    // Faz bitti mi?
    if (remaining <= 0) {
      phaseIndex = (phaseIndex + 1) % PHASES.length;
      applyPhase(phaseIndex);
    }

    rafId = requestAnimationFrame(loop);
  }

  function start() {
    active     = true;
    phaseIndex = 0;
    label.textContent = 'Dur';
    applyPhase(0);
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    active = false;
    cancelAnimationFrame(rafId);

    label.textContent   = 'Başla';
    phaseEl.textContent = '';
    timerEl.textContent = '';

    circle.style.transition = 'transform 1.5s ease';
    circle.style.transform  = 'scale(1)';
    svg.style.transition    = 'transform 1.5s ease';
    svg.style.transform     = 'scale(1)';

    // Halka sıfırla — transition olmadan
    ringProg.style.transition      = 'none';
    ringProg.style.strokeDashoffset = CIRC;
  }

  circle.addEventListener('click', () => active ? stop() : start());
})();

/* ──────────────────────────────────────────────────────────
   7. GÜNÜN SORUSU
   Yılın günü modulo soru sayısı → her gün farklı soru.
────────────────────────────────────────────────────────── */
(function initDailyQuestion() {
  const textEl     = document.getElementById('question-text');
  const categoryEl = document.getElementById('question-category');
  const dateEl     = document.getElementById('question-date');
  if (!textEl) return;

  const QUESTIONS = [
    { text: 'Romalı İmparatorluk neden çöktü?',                         category: 'Tarih'      },
    { text: 'Mısır piramitleri nasıl inşa edildi?',                     category: 'Tarih'      },
    { text: 'Büyük Çin Seddi neden inşa edildi?',                       category: 'Tarih'      },
    { text: 'Osmanlı İmparatorluğu neden yıkıldı?',                     category: 'Tarih'      },
    { text: 'Fransız Devrimi neden patlak verdi?',                      category: 'Tarih'      },
    { text: 'İkinci Dünya Savaşı nasıl başladı?',                       category: 'Tarih'      },
    { text: 'Atlantis gerçekten var mıydı?',                            category: 'Mitoloji'   },
    { text: 'Antik Olimpiyat Oyunları neden başlatıldı?',               category: 'Tarih'      },
    { text: 'Einstein görelilik teorisini nasıl keşfetti?',             category: 'Bilim'      },
    { text: 'İnsan beyninin yalnızca %10\'unu kullandığı doğru mu?',   category: 'Bilim'      },
    { text: 'Okyanusların derinliklerinde neler yaşıyor?',              category: 'Doğa'       },
    { text: 'Göç eden kuşlar rotalarını nasıl buluyor?',                category: 'Doğa'       },
    { text: 'Dinozorlar gerçekten bir göktaşıyla mı yok oldu?',        category: 'Bilim'      },
    { text: 'Evrenin genişlemesi ne anlama geliyor?',                   category: 'Astronomi'  },
    { text: 'Kara delikler nasıl oluşuyor?',                            category: 'Astronomi'  },
    { text: 'Mars\'ta yaşam var olabilir mi?',                          category: 'Astronomi'  },
    { text: 'Pamukkale travertenleri nasıl oluştu?',                    category: 'Coğrafya'   },
    { text: 'Antarktika\'da neden hiçbir ülke yok?',                   category: 'Coğrafya'   },
    { text: 'Amazon ormanları neden "dünyanın akciğerleri"?',           category: 'Coğrafya'   },
    { text: 'İstanbul neden Doğu ile Batı arasında köprü sayılıyor?',  category: 'Coğrafya'   },
    { text: 'Leonardo da Vinci aynı anda nasıl bu kadar şey öğrenebildi?', category: 'Sanat'  },
    { text: 'Müzik insan duygularını neden bu kadar etkiliyor?',       category: 'Sanat'      },
    { text: 'Mona Lisa\'nın gülüşünün sırrı nedir?',                  category: 'Sanat'      },
    { text: 'İpek Yolu dünya tarihini nasıl şekillendirdi?',           category: 'Tarih'      },
    { text: 'Para nasıl icat edildi?',                                  category: 'Ekonomi'    },
    { text: 'Diller nasıl ortaya çıktı?',                               category: 'Dil'        },
    { text: 'Türkçe kaç yaşında ve nereden geliyor?',                   category: 'Dil'        },
    { text: 'Yapay zeka gerçekten "düşünebiliyor" mu?',                category: 'Teknoloji'  },
    { text: 'İnternet nasıl icat edildi?',                              category: 'Teknoloji'  },
    { text: 'Demokratik sistemler nasıl ortaya çıktı?',                 category: 'Siyaset'    },
    { text: 'Uyku neden bu kadar önemli?',                              category: 'Sağlık'     },
    { text: 'İnsan beyni kaç yıl gelişmeye devam eder?',               category: 'Sağlık'     },
    { text: 'Fotoğrafı kim icat etti ve nasıl?',                        category: 'Teknoloji'  },
    { text: 'Antik Roma\'da günlük yaşam nasıldı?',                    category: 'Tarih'      },
    { text: 'Küresel ısınma gezegeni nasıl değiştiriyor?',              category: 'Doğa'       },
    { text: 'Uzayda ses neden duyulmaz?',                               category: 'Astronomi'  },
    { text: 'Türk Kurtuluş Savaşı neden başladı?',                      category: 'Tarih'      },
  ];

  const now       = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);
  const q = QUESTIONS[dayOfYear % QUESTIONS.length];

  textEl.textContent     = q.text;
  categoryEl.textContent = q.category;

  const months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran',
                  'Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  dateEl.textContent = now.getDate() + ' ' + months[now.getMonth()];

  /* Tartışma butonuna gün parametresini ekle */
  const discussBtn = document.getElementById('discuss-btn');
  if (discussBtn) discussBtn.href = 'tartisma.html?gun=' + dayOfYear;
})();
