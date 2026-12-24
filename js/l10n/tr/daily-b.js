/* Command Seat: Daily Decision (Turkish), batch b. Keyed by DAILY id. */
window.DAILY_L10N = Object.assign(window.DAILY_L10N || {}, {
  ford1914: {
    year: 'Ocak 1914', title: 'Beş Dolarlık Gün', role: 'Otomobil Üreticisi', roleNote: 'Henry Ford\'un yerinde',
    sit: 'Montaj hattı sayesinde Model T\'yi her zamankinden hızlı ve ucuza üretebiliyorsun. Ama iş sıkıcı ve insanlar durmadan ayrılıyor. Bir yılda fabrikada çalışan sayısının birkaç katı kadar işçi alıyorsun. Yeni insanları işe alıp eğitmek pahalı. Bir öneri, günlük ücreti piyasanın yaklaşık iki katına, 5 dolara çıkarmak. Bu, belirli koşulları sağlayan işçilere kâr payı olarak ödenecek. Diğer işverenler buna pervasızlık diyecek.',
    opt: [
      { l: 'Ücreti koru, daha çok işçi al', d: 'Ayrılanların yerine yenilerini koy.' },
      { l: 'Ücreti azar azar artır', d: 'Rakiplerden biraz fazla öde ve sonucu gözle.' },
      { l: 'Günlük ücreti 5 dolara çıkar', d: 'İnsanlar kalmak istesin diye büyük bir sıçrama yap.' }
    ],
    hist: 'Ford 5 dolarlık günü duyurdu ve vardiyaları sekiz saate indirdi. Fabrikaya iş arayanlar akın etti ve işçi devri keskin biçimde düştü. Verimlilik arttı ve aktarıldığına göre şirketin kârı büyüdü.',
    lesson: 'Yalnızca görebildiğin maliyetleri değil, insanların ayrılmasının maliyetini de hesaba kat. Yüksek ücret daha ucuz seçenek çıkabilir.'
  },
  trafalgar: {
    year: 'Ekim 1805', title: 'Hattı Yarmak', role: 'İngiliz Filo Komutanı', roleNote: 'Amiral Nelson\'ın yerinde',
    sit: 'İspanya\'daki Trafalgar Burnu açıklarında birleşik Fransız-İspanyol filosu tek bir uzun hat halinde seyrediyor. 30\'dan fazla hat gemileri var. Seninse 27. Standart taktik, iki filonun paralel hatlar kurup borda ateşi açmasıdır. Bu nadiren kesin sonuç verir. İki kol halinde dik açıyla saldırırsan hatlarını kesip yakın dövüşe zorlayabilirsin. Ama yaklaşırken öndeki gemilerin karşılık veremeden ateş altında kalacak.',
    opt: [
      { l: 'Hatlarını iki kolla yar', d: 'Öncü gemilerin riskini göze al ve kesin sonuçlu bir çatışmaya zorla.' },
      { l: 'Hat kur ve karşılıklı ateş et', d: 'Geleneksel yoldan, güvenle savaş.' },
      { l: 'Muharebeden kaçın, ablukayı sürdür', d: 'Sayıca azken savaşma.' }
    ],
    hist: 'Nelson düşman hattını iki kolla yardı. Muharebeden önce “İngiltere her erkeğin görevini yapmasını bekliyor” işaretini verdi. İngilizler tek bir gemi bile kaybetmeden kesin bir zafer kazandı. Nelson\'ın kendisi vurularak öldü.',
    lesson: 'Kitaba göre savaşırsan kitaptaki sonucu alırsın. Kesin bir sonuç istiyorsan risk alıp savaşın biçimini değiştirmen gerekebilir.'
  },
  gettysburg: {
    year: '3 Temmuz 1863', title: 'Yokuş Yukarı Hücum', role: 'Konfederasyon Komutanı', roleNote: 'Robert E. Lee\'nin yerinde',
    sit: 'Gettysburg\'daki muharebe üçüncü gününde. Birlik ordusu Cemetery Ridge boyunca yüksek araziyi tutuyor. İki günlük saldırılar hattın iki ucunu da kıramadı. Merkeze, bir kilometreden uzun açık araziyi aşacak bir cephe taarruzu planlıyorsun. Güvendiğin bir komutan olan General Longstreet buna şiddetle karşı çıkıyor. Birlik\'in yanından dolanıp düşmanı sana saldırmaya zorlaman gerektiğini savunuyor.',
    opt: [
      { l: 'Merkeze doğrudan hücum et', d: 'Topçuyla yumuşat, ardından 10.000\'den fazla adamla merkezi kır.' },
      { l: 'Güneye dolan, iyi mevzide savun', d: 'Washington yolunu tehdit et ve düşmanı saldırmaya zorla.' },
      { l: 'Saldırıyı iptal et ve geri çekil', d: 'Orduyu daha fazla kayıptan koru.' }
    ],
    hist: 'Lee, Pickett Hücumu olarak bilinen merkeze cephe taarruzunu emretti. Askerler açık araziyi geçerken yoğun ateş altında kaldı; yaklaşık yarısının öldüğü, yaralandığı ya da esir düştüğü söylenir. Ertesi gün Konfederasyon kuvvetleri Virginia\'ya doğru çekildi. Bir daha Kuzey\'i istila etmediler.',
    lesson: 'Geçmiş başarılar rakibi olduğundan zayıf gösterebilir. Güvendiğin birinin güçlü itirazı, planı yeniden düşünmen için bir işarettir.'
  },
  smallpox: {
    year: 'Aralık 1966', title: 'Yetmeyen Aşı', role: 'Çiçek Hastalığı Eradikasyonu Saha Sorumlusu', roleNote: 'William Foege\'nin yerinde',
    sit: 'Doğu Nijerya\'da çiçek hastalığına karşı toplu bir aşı kampanyası yürütüyorsun. Plan, neredeyse herkesi aşılamak. Ama eldeki aşı tüm nüfusa yetmekten çok uzak ve yenisinin ne zaman geleceğini kimse bilmiyor. Derken yeni vaka haberi geliyor. Çiçek her hastanın çevresindeki insanlara yayılıyor. Bir seçenek, her vakayı bulup aşıyı çevresindekilere yoğunlaştırmak.',
    opt: [
      { l: 'Vakaları bul, çevrelerini aşıla', d: 'Aşıyı enfekte olma olasılığı en yüksek kişilere gönder.' },
      { l: 'Ulaşabildiğin herkesi aşılamaya devam', d: 'Plana bağlı kal ve nüfusu sırayla tara.' },
      { l: 'Daha fazla aşı bekle', d: 'Kısmi kapsam anlamsızdır.' }
    ],
    hist: 'Foege “gözetim ve çevreleme” yöntemine geçti. Nüfusun yalnızca bir kısmı aşılandı ama bölgedeki salgın durdu. Yöntem küresel eradikasyon programının temel direklerinden biri oldu. 1980\'de çiçek hastalığının dünya genelinde kökünün kazındığı ilan edildi.',
    lesson: 'Kaynaklar kıtsa onları en çok işe yaradıkları yere yoğunlaştır. Asıl amaca dönmek farklı bir yöntem gösterebilir.'
  },
  inchon: {
    year: 'Eylül 1950', title: 'Inchon Çıkarması', role: 'BM Kuvvetleri Komutanı', roleNote: 'Douglas MacArthur\'un yerinde',
    sit: 'Kore Savaşı\'nda BM kuvvetleri güneydoğudaki Pusan çevresinde küçük bir alana sıkıştırıldı. Seul yakınlarındaki Inchon\'a bir çıkarma planlıyorsun. Başarılı olursa Kuzey Kore ikmal hatlarını kesebilirsin. Ama Inchon, dünyanın en büyük gelgit farklarından birine sahip. Askerler yalnızca kabarma zamanına denk gelen birkaç saatte karaya çıkabiliyor; cezirde geniş çamur düzlükleri ortaya çıkıyor. Genelkurmay Başkanları riski fazla buluyor ve başka bir liman öneriyor.',
    opt: [
      { l: 'Pusan\'ı tut ve takviye et', d: 'Çıkarmadan vazgeç, cepheye takviye gönder.' },
      { l: 'Inchon\'a çıkarma yap', d: 'Düşman burayı tam da tehlikeli olduğu için hafif savunuyor.' },
      { l: 'Daha güneyde güvenli bir limana çık', d: 'Risk daha az, ama düşman gerisine darbe daha sığ.' }
    ],
    hist: 'MacArthur itirazlara rağmen Inchon\'a çıktı. Kuzey Kore ordusu gafil avlandı ve BM kuvvetleri eylül bitmeden Seul\'ü geri aldı. İkmali kesilen Pusan çevresindeki Kuzey Kore kuvvetleri çöktü.',
    lesson: 'Herkesin imkânsız sandığı yer çoğu zaman zayıf savunulur. Tehlikenin büyüklüğünü, düşmanın ne kadar gevşediğiyle birlikte tart.'
  },
  louisiana: {
    year: '1803', title: 'Bir Kıta Satın Almak', role: 'Amerika Birleşik Devletleri Başkanı', roleNote: 'Thomas Jefferson\'ın yerinde',
    sit: 'Batıdaki çiftçiler ürünlerini Mississippi boyunca indirip New Orleans üzerinden dışarı gönderiyor. O limanı satın almak için Paris\'e elçiler yolladın. Fransa ise bunun yerine tüm Louisiana\'yı yaklaşık 15 milyon dolara satmayı teklif etti. Bu, ülkenin büyüklüğünü neredeyse ikiye katlayacak. Ama Anayasa toprak satın almaktan hiç söz etmiyor ve sen onu hep dar yorumladın. Napolyon fikrini değiştirebilir.',
    opt: [
      { l: 'Önce Anayasa\'yı değiştir', d: 'Usulüne göre yap. Değişiklik zaman alır.' },
      { l: 'Yalnızca New Orleans\'ı al', d: 'İlk amacın ve yetkinin içinde kal.' },
      { l: 'Hemen al, antlaşmayı Senato\'dan geçir', d: 'Tarihte bir kez çıkacak fırsatı kaçırma.' }
    ],
    hist: 'Jefferson bir anayasa değişikliğini düşündü ama vazgeçti. Senato antlaşmayı onayladı ve Amerika Birleşik Devletleri geniş bir toprak kazandı. Ülkenin büyüklüğü neredeyse ikiye katlandı.',
    lesson: 'İlke ile fırsat bazen çatışır. Şans bir daha gelmeyecekse, ilkeye saygı gösterip yine de harekete geçmenin bir yolunu bul.'
  },
  intel1985: {
    year: '1985 dolayları', title: 'Kurucu İşten Çıkılsın mı?', role: 'Çip Üreticisi Yöneticisi', roleNote: 'Andy Grove\'un yerinde',
    sit: 'Intel bir bellek şirketi olarak kuruldu ve çalışanları bellek çipleriyle gurur duyuyor. Ama Japon üreticiler yüksek kalite ve düşük fiyatla pazara girdi; bellek işi ağır zarar ediyor. Öte yandan kişisel bilgisayarlar için mikroişlemciler büyüyor. Şirket içinde “Bellek olmazsa biz Intel değiliz” deniyor. Başkan Gordon Moore\'a soruyorsun: “Yeni bir CEO gelse ne yapardı?”',
    opt: [
      { l: 'Bellekte savaşmaya devam et', d: 'Fabrikalara yatırım yap, Japonya ile fiyatta yarış.' },
      { l: 'Belleği küçült, ikisini de sürdür', d: 'Kurucu işin küçük bir parçasını elde tut.' },
      { l: 'Bellekten çık, işlemcilere odaklan', d: 'Yeni bir CEO\'nun yapacağını yap, ama kendiniz yapın.' }
    ],
    hist: 'Intel bellek işinden çıktı ve mikroişlemcilere odaklandı. Bu, acı verici fabrika kapatmaları ve işten çıkarmalar demekti. Intel sonrasında dünyanın en büyük çip üreticisi oldu.',
    lesson: 'Geçmişe bağlılık apaçık bir yanıtı gizleyebilir. Dışarıdan birinin ne yapacağını sormak seni eski bağlardan kurtarır.'
  },
  andon: {
    year: '1950\'ler', title: 'Hattı Durdurma Hakkı', role: 'Otomobil Fabrikası Üretim Şefi', roleNote: 'Taiichi Ohno\'nun yerinde',
    sit: 'Toyota fabrikalarının çalışma biçimini yeniden kuruyorsun. Şu anda bir kusur çıktığında hat işlemeye devam ediyor ve her şey son kontrolde düzeltiliyor. Yeniden işleme pahalı ve aynı kusurlar tekrar tekrar geri geliyor. Bir öneri şu: kusuru fark eden her işçi bir ipi çekip hattı durdurabilsin. Sonra herkes nedenini arasın. Ama her duruş o günkü üretimi azaltıyor.',
    opt: [
      { l: 'Hattı durdurma, kontrolü artır', d: 'Üretimi koru, kusurları sonda yakala.' },
      { l: 'Herkes hattı durdurabilsin', d: 'Kusurları yerinde durdur ve nedenini gider.' },
      { l: 'Yalnızca ekip liderleri durdursun', d: 'Çok sık duruşu önlemek için yetkiyi sınırla.' }
    ],
    hist: 'Toyota her işçinin hattı durdurmasına izin verdi. Sorunu bildiren pano “andon” adıyla anıldı. Sakichi Toyoda\'nın dokuma tezgâhlarından gelen, bir şey ters gittiğinde kendiliğinden duran makine fikriyle birlikte bu, Toyota Üretim Sistemi\'nin temel direklerinden “jidoka”ya dönüştü.',
    lesson: 'Akıp gitmesine izin verdiğin sorunlar geri döner. Sorunları görünür kılan bir sistem kurmak için şimdi biraz üretimden vazgeç.'
  },
  saltmarch: {
    year: '1930', title: 'Tuz Yürüyüşü', role: 'Hint Bağımsızlık Lideri', roleNote: 'Mahatma Gandhi\'nin yerinde',
    sit: 'Hindistan Ulusal Kongresi, Britanya\'dan tam bağımsızlığı hedef olarak ilan etti. Sırada şiddet içermeyen bir sivil itaatsizlik kampanyası var. Peki neyle ilgili olmalı? Hindistan\'da tuz üretimi ve satışı Britanya tekelinde ve tuzdan vergi alınıyor. En yoksullar dahil herkes her gün tuz kullanıyor. Denize yürüyüp kendi tuzunu yapmaya karar vermek üzeresin. Ama bazı yol arkadaşların tuzun çok küçük bir mesele olduğunu söylüyor.',
    opt: [
      { l: 'Büyük siyasi taleplerle öne çık', d: 'Britanya\'ya meclisler ve özyönetim konusunda meydan oku.' },
      { l: 'Tuz tekeline karşı denize yürü', d: 'Herkesin anladığı ve katılabileceği bir mesele seç.' },
      { l: 'Bekle, müzakereyi sürdür', d: 'Çatışmadan kaçın ve görüşmelerden umut bekle.' }
    ],
    hist: 'Gandhi 78 yandaşıyla yola çıktı ve 24 günde yaklaşık 380 km yürüyerek kıyıdaki Dandi köyüne vardı. Sahilde tuz yaparak yasayı çiğnedi. Hindistan\'ın dört bir yanında insanlar onu izledi ve on binlercesi tutuklandı. Kampanya dünyanın dikkatini çekti ve ertesi yıl Britanya ile görüşmelere yol açtı.',
    lesson: 'Hedef ne kadar büyükse, insanları somut ve gündelik bir mesele o kadar harekete geçirir. Herkesin yapabileceği bir eylem, hareketin yayılmasını sağlar.'
  },
  lindbergh1927: {
    year: 'Mayıs 1927', title: 'Yakıt mı, Telsiz mi?', role: 'Atlantik Ötesi Pilot', roleNote: 'Charles Lindbergh\'in yerinde',
    sit: 'New York\'tan Paris\'e ilk aktarmasız uçuşu yapacak olanı bir ödül bekliyor. Rakiplerin büyük uçaklar, birkaç motor ve tam mürettebatla denedi; bazıları kazalarda öldü. Sen tek motorlu küçük bir uçakla uçacaksın. Uçuş 30 saatten uzun sürecek. Bir telsiz ve ikinci pilot kendini daha güvende hissettirir ama ağırlıkları yakıtından gidecek. Uçak ne kadar ağırsa kalkış da o kadar zor.',
    opt: [
      { l: 'Yalnız uç, yerine yakıt taşı', d: 'Telsiz yok, ikinci pilot yok. Uçağı hafif tut.' },
      { l: 'İkinci pilot ve telsiz al', d: 'Yorgunluğa ve arızaya karşı önlem al, yakıtı sınıra kadar kıs.' },
      { l: 'Daha büyük bir uçak bekle', d: 'Para topla ve rakiplerinle aynı koşullarda yarış.' }
    ],
    hist: 'Lindbergh telsizsiz ve paraşütsüz tek başına havalandı. Yaklaşık 33 buçuk saat sonra Paris\'e indi. Dünya, Atlantik üzerinden ilk tek kişilik aktarmasız uçuşu kutladı.',
    lesson: 'Güvenlik için konulan donanım bazen riski artırabilir. Asıl kısıtın ne olduğunu bul ve kaynaklarını oraya koy.'
  }
});
