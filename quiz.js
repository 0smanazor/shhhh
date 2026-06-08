/* ============================================================
   quiz.js — Kendini Keşfet / Test Mantığı
============================================================ */

const TESTS = {

  ekran: {
    label: 'Ekran Bağımlılığı Testi',
    questions: [
      {
        q: 'Sabah uyandığında ilk yaptığın şey nedir?',
        opts: [
          'Hemen telefona bakıyorum',
          'Biraz uzanıyorum, ardından telefona bakıyorum',
          'Kahvaltı yapıyorum, sonra bakıyorum',
          'Egzersiz ya da meditasyon yapıyorum'
        ]
      },
      {
        q: 'Gün içinde telefona kaç kez bakıyorsun (yaklaşık)?',
        opts: [
          'Sürekli, saymıyorum bile',
          '50–100 kez arası',
          '20–50 kez arası',
          '20\'den az'
        ]
      },
      {
        q: 'Telefonsuz bir gün geçirebilir misin?',
        opts: [
          'Hayır, düşünemiyorum bile',
          'Çok zor olur',
          'Biraz zor ama yapabilirim',
          'Rahatlıkla yapabilirim'
        ]
      },
      {
        q: 'Sosyal medyada geçirdiğin ortalama süre günde ne kadar?',
        opts: [
          '4 saatten fazla',
          '2–4 saat',
          '1–2 saat',
          '1 saatten az'
        ]
      },
      {
        q: 'Bir ortamda sıkıldığında ne yaparsın?',
        opts: [
          'Hemen telefonu alıyorum',
          'Genellikle telefona bakıyorum',
          'Bazen telefona bakıyorum',
          'Etrafımı gözlemliyor ya da düşünüyorum'
        ]
      },
      {
        q: 'Yatmadan önce ne yapıyorsun?',
        opts: [
          'Ekrana bakarak uyuya kalıyorum',
          'Uyumadan hemen önce telefona bakıyorum',
          'Uyumadan biraz önce bırakıyorum',
          'En az 1 saat önce bırakıyorum'
        ]
      },
      {
        q: 'Bildirim geldiğinde ne yapıyorsun?',
        opts: [
          'Hemen bakıyorum, bekleyemiyorum',
          'Genellikle hemen bakıyorum',
          'Bazen bekliyorum',
          'Sessiz modda tutuyorum, istediğimde bakıyorum'
        ]
      },
      {
        q: 'Yemek yerken ne yapıyorsun?',
        opts: [
          'Her zaman ekrana bakıyorum',
          'Çoğunlukla bakıyorum',
          'Ara sıra bakıyorum',
          'Yemekte ekran kullanmıyorum'
        ]
      },
      {
        q: 'Teknolojiyi tamamen bırakabildiğin anlar oluyor mu?',
        opts: [
          'Hayır, hiç olmuyor',
          'Çok nadiren',
          'Bazen, özellikle tatilde',
          'Evet, düzenli olarak'
        ]
      },
      {
        q: 'Ekransız zaman geçirmek seni nasıl hissettiriyor?',
        opts: [
          'Kaygılı ve huzursuz',
          'Biraz rahatsız',
          'Önce zor, ama sonra iyi',
          'Dinlendirici ve güzel'
        ]
      }
    ],
    results: [
      {
        range: [10, 16],
        title: 'Ekran Bağımlısı',
        desc: 'Ekranlar hayatının merkezine yerleşmiş durumda. Bu bir suçlama değil, bir başlangıç noktası: bugün yalnızca bir saatlik ekransız blok dene ve farkı hisset.'
      },
      {
        range: [17, 24],
        title: 'Ekran Tutsağı',
        desc: 'Teknoloji zamanının büyük bölümünü kontrol altına almış. Kasıtlı "ekransız bloklar" oluşturmak ve bildirimleri azaltmak iyi bir başlangıç noktası olacaktır.'
      },
      {
        range: [25, 32],
        title: 'Farkında Kullanıcı',
        desc: 'Bağımlılık eşiğini geride bırakmışsın; teknolojiyle ilişkinde denge kurmaya başlamışsın. Küçük alışkanlık değişiklikleriyle bir üst seviyeye taşıyabilirsin.'
      },
      {
        range: [33, 40],
        title: 'Dijital Denge',
        desc: 'Teknolojiyi bilinçli ve ölçülü kullanıyorsun. Ekranlarla sağlıklı bir mesafe kurmuşsun; bu dengeyi korumak uzun vadede zihinsel berraklığını güçlendirecek.'
      }
    ]
  },

  aliskanlik: {
    label: 'Dijital Alışkanlıklar Testi',
    questions: [
      {
        q: 'Sabah için bir "ekransız süre" belirliyor musun?',
        opts: [
          'Hiç denemem',
          'Denedim ama başaramadım',
          'Bazen uyguluyorum',
          'Düzenli olarak uyguluyorum'
        ]
      },
      {
        q: 'Teknolojiyi ağırlıklı olarak ne amaçla kullanıyorsun?',
        opts: [
          'Çoğunlukla vakit geçirmek için',
          'Eğlence ağır basıyor',
          'Karışık, hem iş hem eğlence',
          'Ağırlıklı olarak verimlilik ve öğrenme'
        ]
      },
      {
        q: 'Kesintisiz odaklanabildiğin en uzun süre ne kadar?',
        opts: [
          '10 dakikadan az',
          '10–30 dakika',
          '30–90 dakika',
          '90 dakikadan fazla'
        ]
      },
      {
        q: 'Uygulamalardaki bildirimleri yönetiyor musun?',
        opts: [
          'Hayır, hepsi açık',
          'Çoğu açık',
          'Bazılarını kapattım',
          'Sadece önemliler açık, geri kalanı kapalı'
        ]
      },
      {
        q: 'Sosyal medyayı scroll ederken ne hissediyorsun?',
        opts: [
          'Zaman geçer, genellikle iyi hissederim',
          'Bazen pişman oluyorum',
          'Genellikle boşa harcıyorum gibi hissediyorum',
          'Az kullanırım, bilinçli seçerim'
        ]
      },
      {
        q: 'Teknolojiden uzak durmaya çalıştığında çevren nasıl tepki veriyor?',
        opts: [
          'Kimse böyle bir şey beklemediği için tepki yok',
          'Garip buluyorlar',
          'Saygı duyuyorlar',
          'Destekliyorlar, ilham alıyorlar'
        ]
      },
      {
        q: 'Akşam rutininde dijital detoks var mı?',
        opts: [
          'Yok, uyuyana kadar ekran var',
          'Nadiren',
          'Haftada birkaç kez',
          'Her gece düzenli olarak'
        ]
      },
      {
        q: 'Dijital içerik tüketirken nasıl seçiyorsun?',
        opts: [
          'Önüme ne gelirse izliyorum / okuyorum',
          'Çoğunlukla rastgele',
          'Genellikle amaçlı',
          'Tamamen bilinçli ve seçici'
        ]
      },
      {
        q: 'Şimdiye kadar "dijital detoks" denedin mi?',
        opts: [
          'Hayır ve denemek istemiyorum',
          'Hayır ama düşündüm',
          'Bir–iki kez denedim',
          'Düzenli olarak uyguluyorum'
        ]
      },
      {
        q: 'Teknoloji kullanımını değiştirmek ister misin?',
        opts: [
          'Hayır, sorun görmüyorum',
          'Belki, ama nasıl başlayacağımı bilmiyorum',
          'Evet, bazı şeyleri değiştirmek istiyorum',
          'Evet, bunun üzerinde aktif olarak çalışıyorum'
        ]
      }
    ],
    results: [
      {
        range: [10, 16],
        title: 'Sıfırdan Başla',
        desc: 'Dijital alışkanlıkların hayatını şekillendiriyor — ama bu değişmez değil. Tek bir basit adımla başla: yarın sabah telefona bakmadan 30 dakika geçir.'
      },
      {
        range: [17, 24],
        title: 'Alışkanlık Değişimi Zamanı',
        desc: 'Dijital rutinlerin seni yavaşlatıyor. Küçük ama tutarlı değişiklikler işe yarar: önce bir haftalık detoks planı, sonra kalıcı alışkanlıklar.'
      },
      {
        range: [25, 32],
        title: 'Gelişime Açık',
        desc: 'Farkındalığın var ve değişmek istiyorsun. Bir ya da iki somut alışkanlık değişikliği — bildirim yönetimi, ekransız sabah saati — büyük fark yaratacak.'
      },
      {
        range: [33, 40],
        title: 'Bilinçli Kullanıcı',
        desc: 'Dijital alışkanlıkların oldukça sağlıklı. Teknolojiyi araç olarak kullanıyor, onun tarafından kullanılmıyorsun. Bu dengeyi korumak en önemli adım.'
      }
    ]
  },

  odak: {
    label: 'Odak & Konsantrasyon Testi',
    questions: [
      {
        q: 'Bir işe başladığında kesintisiz ne kadar odaklanabiliyorsun?',
        opts: [
          '5 dakikadan az, hemen telefona bakıyorum',
          '5–15 dakika arası',
          '15–45 dakika arası',
          '45 dakikadan fazla, akışa girebiliyorum'
        ]
      },
      {
        q: 'Çalışırken kaç sekme / uygulama açık tutuyorsun?',
        opts: [
          '10\'dan fazla, sürekli geçiş yapıyorum',
          '5–10 arası',
          '3–5 arası',
          'Yalnızca ihtiyacım olanlar, 1–3'
        ]
      },
      {
        q: 'Çalışma sırasında bildirimleri kapatıyor musun?',
        opts: [
          'Hayır, hiçbir zaman',
          'Nadiren',
          'Bazen',
          'Evet, çalışırken her zaman'
        ]
      },
      {
        q: '"Derin çalışma" (kesintisiz, tek işe odaklanma) alışkanlığın var mı?',
        opts: [
          'Nedir bu, hiç duymadım',
          'Duydum ama uygulamıyorum',
          'Zaman zaman deniyorum',
          'Düzenli olarak uyguluyorum'
        ]
      },
      {
        q: 'Bir şeyi araştırırken kendini nasıl buluyorsun?',
        opts: [
          'Konudan konuya atlıyorum, başladığıma dönmüyorum',
          'Çoğunlukla savruluyorum',
          'Bazen çıkıyorum ama geri dönüyorum',
          'Odaklı kalıyorum, amacıma ulaşıyorum'
        ]
      },
      {
        q: 'Telefonu masadan kaldırmak odaklanmana katkı sağlar mı?',
        opts: [
          'Hiç denemem, yanımda olması gerekiyor',
          'Denedim ama fark etmedi',
          'Biraz katkı sağlıyor',
          'Büyük fark yaratıyor, düzenli yapıyorum'
        ]
      },
      {
        q: 'Monoton ama önemli bir işi bitirmekte ne kadar zorlanıyorsun?',
        opts: [
          'Çok zorlanıyorum, hep erteliyorum',
          'Genellikle erteliyorum',
          'Bazen zor oluyor ama bitiriyorum',
          'Odaklanıp rahatlıkla tamamlayabiliyorum'
        ]
      },
      {
        q: 'Pomodoro gibi bir odak tekniği kullanıyor musun?',
        opts: [
          'Hayır, böyle şeyler işe yaramaz bence',
          'Duydum ama denemiyorum',
          'Ara sıra deniyorum',
          'Evet, düzenli kullanıyorum'
        ]
      },
      {
        q: 'Çalışırken sessizliği tercih ediyor musun?',
        opts: [
          'Hayır, sessizliğe hiç dayanamıyorum',
          'Genellikle bir şeyler açık olması gerekiyor',
          'İşe göre değişiyor',
          'Evet, sessizliği tercih ediyorum'
        ]
      },
      {
        q: 'Gün sonunda verimli çalıştığını ne sıklıkla hissediyorsun?',
        opts: [
          'Nadiren, çoğunu boşa harcıyorum',
          'Bazen, ama daha iyi olabilirdi',
          'Çoğunlukla fena değil',
          'Düzenli olarak verimli geçiyor'
        ]
      }
    ],
    results: [
      {
        range: [10, 16],
        title: 'Dikkat Dağınıklığı Kronik',
        desc: 'Teknoloji odaklanmanı ciddi ölçüde sekteye uğratıyor. Tek bir görevle başla: yarın 25 dakika boyunca yalnızca bir işe odaklan, her şeyi kapat.'
      },
      {
        range: [17, 24],
        title: 'Odak Arıyor',
        desc: 'Dikkatini toplayabiliyorsun ama teknoloji sık sık araya giriyor. Bildirimleri kapatmak ve "tek sekme" kuralı işe yarayacak.'
      },
      {
        range: [25, 32],
        title: 'Farkında Odak',
        desc: 'Odaklanma konusunda bilinçlisin ve bazı stratejilerin var. Derin çalışma bloklarını artırmak seni bir üst seviyeye taşıyacak.'
      },
      {
        range: [33, 40],
        title: 'Derin Odak',
        desc: 'Dikkatini yönetme konusunda güçlü bir alışkanlık kurmuşsun. Teknolojiyi araç olarak kullanıyor, ona yönlendirilmiyorsun.'
      }
    ]
  },

  uyku: {
    label: 'Uyku & Teknoloji Testi',
    questions: [
      {
        q: 'Uyumadan önce son olarak ekrana ne zaman bakıyorsun?',
        opts: [
          'Gözlerim kapanana kadar bakıyorum',
          'Uyumadan 15–30 dakika önce',
          'Uyumadan 30–60 dakika önce',
          'En az 1 saat önce bırakıyorum'
        ]
      },
      {
        q: 'Sabah uyandığında ilk ne yapıyorsun?',
        opts: [
          'Hemen telefona bakıyorum',
          'Birkaç dakika sonra bakıyorum',
          'Kahvaltıya kadar bekliyorum',
          'Sabah rutinimin sonunda bakıyorum'
        ]
      },
      {
        q: 'Geceleri uyku sorunu yaşıyor musun?',
        opts: [
          'Evet, çok sık',
          'Bazen',
          'Nadiren',
          'Hayır, düzenli uyuyorum'
        ]
      },
      {
        q: 'Yatakta telefon kullanıyor musun?',
        opts: [
          'Her gece, saatlerce',
          'Çoğunlukla',
          'Bazen',
          'Hiç kullanmıyorum'
        ]
      },
      {
        q: 'Uyku kalitenin düştüğünde bunu ekran süresiyle ilişkilendiriyor musun?',
        opts: [
          'Hayır, hiç düşünmüyorum',
          'Fark etmiyorum',
          'Bazen fark ediyorum',
          'Evet, doğrudan bağlantı görüyorum'
        ]
      },
      {
        q: 'Gelen bildirimler uykunuzu bölüyor mu?',
        opts: [
          'Evet, telefonum hep açık ve titriyor',
          'Bazen oluyor',
          'Genellikle sessize alıyorum',
          'Her gece uçak moduna alıyorum'
        ]
      },
      {
        q: 'Ortalama kaç saat uyuyorsun?',
        opts: [
          '5 saatten az',
          '5–6 saat',
          '6–7 saat',
          '7–9 saat, düzenli'
        ]
      },
      {
        q: 'Gece içerik tüketirken "bir tane daha" tuzağına düşüyor musun?',
        opts: [
          'Her gece, fark etmeden saatler geçiyor',
          'Sık sık',
          'Bazen',
          'Hayır, belirlediğim saatte bırakıyorum'
        ]
      },
      {
        q: 'Uyku öncesi ekransız bir rutinin var mı?',
        opts: [
          'Hayır, ekranla uyuyorum',
          'Pek yok',
          'Bazen kitap okuyorum ya da müzik dinliyorum',
          'Evet, her gece ekransız ve düzenli bir rutinim var'
        ]
      },
      {
        q: 'Sabahları dinlenmiş uyanıyor musun?',
        opts: [
          'Nadiren',
          'Bazen',
          'Çoğunlukla',
          'Evet, düzenli olarak'
        ]
      }
    ],
    results: [
      {
        range: [10, 16],
        title: 'Uyku Krizi',
        desc: 'Teknoloji uyku düzenini ciddi biçimde bozuyor. Tek bir değişiklikle başla: bu gece telefonu yatak odasından çıkar.'
      },
      {
        range: [17, 24],
        title: 'Uyku Borçlusu',
        desc: 'Ekranlar uyku kalitenini düşürüyor. Yatmadan 1 saat önce ekranları kapatmak en etkili başlangıç adımı.'
      },
      {
        range: [25, 32],
        title: 'Uyanmakta Olan',
        desc: 'Uyku alışkanlıkların fena değil ama geliştirilebilir. Tutarlı bir uyku saati ve ekransız gece rutini büyük fark yaratacak.'
      },
      {
        range: [33, 40],
        title: 'Dinlendirici Uyku',
        desc: 'Uyku ve teknolojiyi iyi dengeliyorsun. Düzenli uyku rutinin zihinsel ve fiziksel sağlığına önemli katkı sağlıyor.'
      }
    ]
  },

  sosyalmedya: {
    label: 'Sosyal Medya Testi',
    questions: [
      {
        q: 'Sosyal medyada günde kaç saat geçiriyorsun?',
        opts: [
          '4 saatten fazla',
          '2–4 saat',
          '1–2 saat',
          '1 saatten az'
        ]
      },
      {
        q: 'Bir gönderi paylaştığında beğeni sayısını ne sıklıkla kontrol ediyorsun?',
        opts: [
          'Her birkaç dakikada bir',
          'Saatte birkaç kez',
          'Günde bir iki kez',
          'Pek kontrol etmiyorum'
        ]
      },
      {
        q: 'Sosyal medya olmadan bir hafta geçirebilir misin?',
        opts: [
          'Kesinlikle hayır',
          'Çok zor olur',
          'Zor ama denerim',
          'Evet, rahatlıkla'
        ]
      },
      {
        q: 'Başkalarının paylaşımlarını gördüğünde ne hissediyorsun?',
        opts: [
          'Çoğunlukla kendimi yetersiz hissediyorum',
          'Bazen kıskançlık veya huzursuzluk',
          'Genellikle nötr',
          'Etkilenmiyorum, hepsinin kurgu olduğunu biliyorum'
        ]
      },
      {
        q: 'Sosyal medyayı açmak için belirli bir sebebin oluyor mu?',
        opts: [
          'Hayır, refleks olarak açıyorum',
          'Çoğunlukla amaçsız',
          'Genellikle bir sebebim var',
          'Her zaman belirli bir amaçla giriyorum'
        ]
      },
      {
        q: 'Sosyal medyadan mola vermeyi denedin mi?',
        opts: [
          'Hayır, düşünemiyorum bile',
          'Düşündüm ama yapamadım',
          'Kısa aralar verdim',
          'Evet, düzenli molalar veriyorum'
        ]
      },
      {
        q: 'Biriyle konuşurken sosyal medyaya bakıyor musun?',
        opts: [
          'Sık sık',
          'Bazen',
          'Nadiren',
          'Hiç'
        ]
      },
      {
        q: '"Doomscrolling" (durduramadan içerik kaydırma) yapıyor musun?',
        opts: [
          'Evet, saatlerce',
          'Sık sık',
          'Bazen',
          'Hayır, fark ettiğimde hemen bırakıyorum'
        ]
      },
      {
        q: 'Sosyal medyadaki profilin gerçek hayatını ne ölçüde yansıtıyor?',
        opts: [
          'Çok farklı bir imaj yansıtıyorum',
          'Kısmen yansıtıyor',
          'Büyük ölçüde yansıtıyor',
          'Çok az kullandığım için fark etmez'
        ]
      },
      {
        q: 'Sosyal medya seni genel olarak nasıl hissettiriyor?',
        opts: [
          'Çoğunlukla kötü: karşılaştırma, boşluk, zaman kaybı',
          'Karışık, bazen iyi bazen kötü',
          'Genel olarak nötr',
          'Olumlu, ama sınırlı kullanıyorum'
        ]
      }
    ],
    results: [
      {
        range: [10, 16],
        title: 'Sosyal Medya Sarmalı',
        desc: 'Sosyal medya günlük yaşamının önemli bir parçasını kontrol altına almış. Bir haftalık "farkındalık modu" dene: her açışında neden açtığını sor kendine.'
      },
      {
        range: [17, 24],
        title: 'Karışık İlişki',
        desc: 'Sosyal medyayla sağlıklı bir mesafe kurmaya çalışıyorsun ama zorlanıyorsun. Günlük limit belirlemek ve belirli saatlerde girmek işe yarayacak.'
      },
      {
        range: [25, 32],
        title: 'Bilinçli Takipçi',
        desc: 'Sosyal medyayı görece kontrollü kullanıyorsun. Küçük ayarlamalarla daha da bilinçli bir kullanıcıya dönüşebilirsin.'
      },
      {
        range: [33, 40],
        title: 'Dijital Özgürlük',
        desc: 'Sosyal medyayla sağlıklı ve mesafeli bir ilişkin var. Onu bir araç olarak kullanıyor, onun tarafından şekillendirilmiyorsun.'
      }
    ]
  }

};

/* ──────────────────────────────────────────────────────────
   Durum
────────────────────────────────────────────────────────── */
let activeTest  = null;
let currentQ    = 0;
let score       = 0;

/* ──────────────────────────────────────────────────────────
   Ekran geçişi
────────────────────────────────────────────────────────── */
function showScreen(id) {
  document.querySelectorAll('.quiz-screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ──────────────────────────────────────────────────────────
   Testi başlat
────────────────────────────────────────────────────────── */
function startTest(testId) {
  activeTest = TESTS[testId];
  currentQ   = 0;
  score      = 0;
  document.getElementById('quiz-label').textContent = activeTest.label;
  renderQuestion();
  showScreen('screen-quiz');
}

/* ──────────────────────────────────────────────────────────
   Soruyu render et
────────────────────────────────────────────────────────── */
function renderQuestion() {
  const total   = activeTest.questions.length;
  const qData   = activeTest.questions[currentQ];
  const letters = ['A', 'B', 'C', 'D'];

  document.getElementById('quiz-question').textContent = qData.q;
  document.getElementById('progress-text').textContent = `${currentQ + 1} / ${total}`;
  document.getElementById('progress-fill').style.width = `${((currentQ + 1) / total) * 100}%`;

  const optContainer = document.getElementById('quiz-options');
  optContainer.innerHTML = '';

  qData.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `
      <span class="quiz-option-letter">${letters[i]}</span>
      <span class="quiz-option-text">${opt}</span>
    `;
    btn.addEventListener('click', () => selectAnswer(i + 1, btn));
    optContainer.appendChild(btn);
  });
}

/* ──────────────────────────────────────────────────────────
   Cevap seç
────────────────────────────────────────────────────────── */
function selectAnswer(points, btn) {
  /* Tüm şıkları devre dışı bırak */
  document.querySelectorAll('.quiz-option').forEach(b => {
    b.classList.add('selected');
    b.style.pointerEvents = 'none';
  });
  btn.style.opacity = '1';

  score += points;

  setTimeout(() => {
    currentQ++;
    if (currentQ < activeTest.questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 340);
}

/* ──────────────────────────────────────────────────────────
   Sonucu göster
────────────────────────────────────────────────────────── */
function showResult() {
  const result = activeTest.results.find(r => score >= r.range[0] && score <= r.range[1]);

  const maxScore = activeTest.questions.length * 4;
  document.getElementById('result-label').textContent    = activeTest.label;
  document.getElementById('result-title').textContent    = result.title;
  document.getElementById('result-desc').textContent     = result.desc;
  document.getElementById('result-score').textContent    = score;
  document.getElementById('result-max').textContent      = `/ ${maxScore} puan`;

  showScreen('screen-result');
}

/* ──────────────────────────────────────────────────────────
   Event listener'lar
────────────────────────────────────────────────────────── */
document.querySelectorAll('.test-card').forEach(card => {
  card.addEventListener('click', () => startTest(card.dataset.test));
});

document.getElementById('btn-back-to-list').addEventListener('click', () => {
  showScreen('screen-list');
});

document.getElementById('btn-retry').addEventListener('click', () => {
  startTest(Object.keys(TESTS).find(k => TESTS[k] === activeTest));
});
