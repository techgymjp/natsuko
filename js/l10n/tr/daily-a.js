/* Command Seat: Daily Decision (Turkish), batch a. Keyed by DAILY id. */
window.DAILY_L10N = Object.assign(window.DAILY_L10N || {}, {
  emancipation: {
    year: 'Temmuz 1862', title: 'Ne Zaman İlan Etmeli?', role: 'Amerika Birleşik Devletleri Başkanı', roleNote: 'Abraham Lincoln\'ün yerinde',
    sit: 'İç Savaş ikinci yılında ve Birlik ordusu yenilmeye devam ediyor. Az önce kabinene, isyancı eyaletlerdeki köleleri özgür bırakan bir bildiri taslağı okudun. Dışişleri Bakanı William Seward, bunca yenilginin ardından bildiriyi şimdi yayımlamanın, kaybeden tarafın çaresiz bir çığlığı gibi görüneceği uyarısında bulunuyor. Birlik\'in bir zafer kazanmasını beklemeni söylüyor. Başkaları ise hemen yayımlaman için bastırıyor.',
    opt: [
      { l: 'Hemen ilan et', d: 'Zamanlama ne olursa olsun, ahlaki davayı öne koy.' },
      { l: 'Taslağı sakla, zafer bekle', d: 'Bunun bir güç gösterisi gibi görüneceği bir an seç.' },
      { l: 'Bildiriden vazgeç', d: 'Sınır eyaletlerini kaybetmekten kork. Savaşın amaçlarını genişletme.' }
    ],
    hist: 'Lincoln, Seward\'ın tavsiyesine uyup taslağı bir kenara koydu. Eylülde Birlik ordusu, Konfederasyon\'un kuzeye ilerleyişini Antietam\'da durdurdu. Beş gün sonra Lincoln ön bildiriyi yayımladı. Bildiri 1 Ocak 1863\'te yürürlüğe girdi.',
    lesson: 'Doğru bir karar bile, ne zaman verildiğine göre farklı bir etki yaratır. Ne yapacağını bildiğinde, bunun en çok işe yarayacağı anı beklemek de kararın bir parçasıdır.'
  },
  churchill1940: {
    year: 'Mayıs 1940', title: 'Barış Şartları Aransın mı?', role: 'Birleşik Krallık Başbakanı', roleNote: 'Winston Churchill\'in yerinde',
    sit: 'Başbakanlığa geleli üç hafta bile olmadı. Fransa çöküyor ve İngiliz ordusunun ana gövdesi Dunkirk\'te sıkışmış durumda. Savaş Kabinesi\'nde Dışişleri Bakanı Lord Halifax, henüz savaşa girmemiş olan İtalya\'dan hangi barış şartlarının mümkün olabileceğini öğrenmesini istemeyi öneriyor. Sadece sormanın hiçbir bedeli olmadığını savunuyor. Konumun henüz sağlam değil ve kabine bölünmüş durumda.',
    opt: [
      { l: 'İtalya aracılığıyla şartları yokla', d: 'Sormanın bir bedeli yok.' },
      { l: 'Öneriyi reddet, savaşa devam et', d: 'Bir kez masaya oturursan artık savaşamazsın.' },
      { l: 'Doğrudan Almanya\'ya başvur', d: 'Ordu kaybedilmeden alınabilecek en iyi şartları al.' }
    ],
    hist: 'Churchill öneriyi reddetti. 28 Mayıs\'ta Savaş Kabinesi dışındaki daha geniş bakanlar grubuna savaşa devam etmekten söz etti ve onların güçlü desteğini kazandı. Dunkirk\'ten yaklaşık 338.000 asker tahliye edildi ve Britanya savaşmayı sürdürdü.',
    lesson: '“Sadece sormak” türünden bir adım bile morali ve pazarlık gücünü değiştirebilir. Küçük bir hamlenin bile nereye varacağını düşün.'
  },
  pasteur: {
    year: 'Temmuz 1885', title: 'Dokuz Yaşındaki Çocuk', role: 'Kimyager ve Mikrobiyolog', roleNote: 'Louis Pasteur\'ün yerinde',
    sit: 'Bir anne, dokuz yaşındaki oğlu Joseph Meister\'i getiriyor. Kuduz bir köpek onu defalarca ısırmış. Kuduz bir kez başladığında neredeyse her zaman ölümcüldür. Elinde köpeklerde işe yarayan bir aşı var ama bir insana hiç uygulanmadı. Sen hekim değilsin. Danıştığın doktorlar, yaralarına bakarak çocuğun yüksek risk altında olduğuna hükmediyor.',
    opt: [
      { l: 'Aşıyı bir hekime yaptır', d: 'Tıbbi destekle, insanda hiç denenmemiş bir tedaviyi dene.' },
      { l: 'Aşılama, bekle', d: 'İnsandaki güvenliği bilinmeyen bir tedaviden kaçın.' },
      { l: 'Önce daha fazla hayvan deneyi yap', d: 'Çocuk için çok geç olabilir.' }
    ],
    hist: 'Pasteur, hekimler Alfred Vulpian ve Jacques-Joseph Grancher\'e danıştı; iğneleri Grancher yaptı. Yaklaşık on gün içinde on ikiden fazla doz verildi. Meister hiç kuduza yakalanmadı ve aşı yaygın olarak kullanılmaya başlandı.',
    lesson: 'Hiçbir şey yapmamanın açıkça kötü sonuca götürdüğü durumlarda, denenmemiş bir seçeneğin gerekçesi güçlenir. O zaman bile uzman görüşü al ve sorumluluğu paylaş.'
  },
  semmelweis: {
    year: '1847', title: 'Doktorların Elleri', role: 'Kadın Doğum Uzmanı, Viyana Genel Hastanesi', roleNote: 'Ignaz Semmelweis\'in yerinde',
    sit: 'Doğum bölümünde iki klinik var. Doktorların ve tıp öğrencilerinin yönettiği Birinci Klinik\'te, ebelerin yönettiği İkinci Klinik\'e göre çok daha fazla anne lohusa hummasından ölüyor. Bir meslektaşın otopsi sırasında parmağını kesti ve lohusa hummasına çok benzeyen belirtilerle öldü. Doktorların ellerinin otopsi odasından bir şey taşıdığından şüpheleniyorsun. Hastalıklara mikropların yol açtığını henüz kimse bilmiyor.',
    opt: [
      { l: 'Klorlu çözeltiyle el yıkamayı zorunlu kıl', d: 'Nedenini bilmiyorsun ama yolunu kesebilirsin.' },
      { l: 'Neden kanıtlanana dek araştır', d: 'Ancak sağlam bir teori olduğunda harekete geç.' },
      { l: 'Birinci Klinik\'e daha az doğum gönder', d: 'Ölüm oranı yüksek klinikten uzak dur.' }
    ],
    hist: 'Semmelweis Mayıs 1847\'de klorlu çözeltiyle el yıkamayı zorunlu kıldı. Birinci Klinik\'teki ölüm oranı keskin biçimde düştü. Ancak dönemin tıp dünyası fikrini reddetti; o da sonuçlarını ikna edici biçimde sunmakta zorlandı.',
    lesson: 'Nasıl işlediğini bilmeden de zararın yolunu kapatabilirsin. Ama doğru çözümü yaygınlaştırmak için açık veriler ve ikna da gerekir.'
  },
  apollo8: {
    year: 'Ağustos 1968', title: 'Rotayı Ay\'a Çevir', role: 'NASA Apollo Uzay Aracı Program Müdürü', roleNote: 'George Low\'un yerinde',
    sit: 'Sıradaki insanlı uçuşta komuta modülü ile ay modülünün Dünya yörüngesinde birlikte denenmesi planlanıyordu. Ama ay modülü programın gerisinde ve bu yıl hazır olmayacak. Sovyetler Birliği, Ay\'ın çevresinde uçmak üzere insansız uzay araçlarını deniyor. Komuta modülü ise takvime uygun ilerliyor. Onu ay modülü olmadan Ay\'ın çevresinde uçurma planını tartıyorsun. Dev Satürn V roketiyle henüz hiçbir mürettebat uçmadı.',
    opt: [
      { l: 'Ay yörüngesi görevine geç', d: 'Hazır komuta modülüyle önce Ay\'da seyrüseferi ve operasyonları dene.' },
      { l: 'Ay modülü olmadan Dünya yörüngesinde uç', d: 'Plana yakın, güvenli bir testten ayrılma.' },
      { l: 'Ay modülünü bekle', d: 'Uçuşu ertele, ilk sıralamayı koru.' }
    ],
    hist: 'Dikkatli bir incelemenin ardından Low\'un planı benimsendi. Ekimde Apollo 7 başarılı olunca plan kesinleşti. Apollo 8 aralıkta fırlatıldı ve Ay\'ın yörüngesine giren ilk insanlı uçuş oldu. Ertesi yılın temmuz ayında Apollo 11 Ay\'a indi.',
    lesson: 'Planın tamamını en yavaş parçasının hızına bağlamak zorunda değilsin. Hazır olanla şimdi neyi deneyebileceğine bak; genel takvim böylece korunabilir.'
  },
  tenerife: {
    year: '27 Mart 1977', title: 'Sisli Pist', role: 'KLM Uçuş Mühendisi', roleNote: 'Kaptanın arkasında oturan mürettebat üyesinin yerinde',
    sit: 'Tenerife\'deki havalimanını yoğun sis kaplamış. Aynı pistin ilerisinde bir Pan Am uçağı hâlâ taksi yapıyor. Kaptanın kalkış koşusuna başladı. Kuleden verilen kalkış iznini kimse net olarak duymadı. Derken telsizden, kulenin Pan Am uçağına pisti boşaltınca bildirmesini söylediğini duyuyorsun. Kaptan kıdemli, çok deneyimli bir pilot ve mürettebatın görev süresi sınırı yaklaşıyor.',
    opt: [
      { l: 'Kalkışın durmasını açıkça iste', d: 'Teyit edilene kadar durmanız gerektiğini kesin bir dille söyle.' },
      { l: '“Pan Am çıkmadı mı?” de, yanıtı kabul et', d: 'Kuşkunu dile getir ama kararı kaptana bırak.' },
      { l: 'Sessiz kal', d: 'Kaptanın muhakemesine güven.' }
    ],
    hist: 'Uçuş mühendisi, Pan Am uçağının pistten henüz çıkmamış olup olmadığını sordu. Kaptan kesin bir dille çıktığını söyledi ve devam etti. KLM uçağı Pan Am uçağına çarptı ve 583 kişi öldü. Bu, havacılık tarihinin hâlâ en çok can kaybına yol açan kazasıdır ve mürettebat üyelerine birbirlerini açıkça uyarmayı öğreten ekip kaynak yönetimi (CRM) eğitiminin yayılmasına katkıda bulundu.',
    lesson: 'Bir güvenlik kaygısını soru olarak bırakma. Onu açıkça durma gerekçesi olarak söyle. Birinin rütbesi ne kadar yüksekse, alttan gelen kaygıları duymanın bir yoluna o kadar çok ihtiyacı vardır.'
  },
  goto1923: {
    year: 'Eylül 1923', title: 'Başkenti Yeniden Kurmak', role: 'Japonya İçişleri Bakanı', roleNote: 'Gotō Shinpei\'nin yerinde',
    sit: 'Büyük Kantō Depremi ve ardından çıkan yangınlar Tokyo\'nun büyük bölümünü yaktı; 100.000\'den fazla insan öldü. Yeniden imardan artık sen sorumlusun. Şehir küle dönmüşken yolları genişletebilir, parklar kurabilir ve sokak planını yeniden çizebilirsin. Ama toprak sahipleri buna şiddetle karşı çıkıyor ve devlet maliyesi sıkışık. Parlamentoda bunun çok pahalı olduğuna dair şikâyetler mutlaka yükselecek.',
    opt: [
      { l: 'Büyük ölçekli bir şehir planı öner', d: 'Kesinti bekle, o yüzden baştan büyük hedefle.' },
      { l: 'Eski sokaklar boyunca hızla yeniden kur', d: 'İnsanların hayatını geri kazandırmayı öne al.' },
      { l: 'Parlamentodan kolay geçecek plan sun', d: 'Parlamentoyla kavgadan kaçın.' }
    ],
    hist: 'Gotō büyük ölçekli bir yeniden imar planı ortaya koydu. Parlamento bütçesini ağır biçimde kesti ve plan ilk tasarlanandan çok daha küçük kaldı. Yine de Shōwa-dōri gibi ana yollar, Sumida Nehri üzerindeki yeni köprüler, arazi yeniden düzenlemesi ve parklar hayata geçti; bunlar modern Tokyo\'nun omurgası oldu.',
    lesson: 'Bir teklifin pazarlıkta kırpılacağını biliyorsan, büyük başlamak daha fazlasının ayakta kalmasını sağlar.'
  },
  portsmouth: {
    year: 'Ağustos 1905', title: 'Tazminatsız Barış', role: 'Japonya Baş Müzakerecisi', roleNote: 'Komura Jutarō\'nun yerinde',
    sit: 'Rus-Japon Savaşı\'nı bitirecek barış görüşmeleri Amerika Birleşik Devletleri\'ndeki Portsmouth\'ta sürüyor. Japonya art arda muharebeler kazandı ama askeri ve parası tükeniyor. Rusya tazminat ödemeyi kesinlikle reddediyor ve görüşmeler kopma noktasına yakın. Ülkende basın ve halk büyük bir tazminatı çantada keklik görüyor. Eli boş dönmek büyük bir öfkeye yol açacak.',
    opt: [
      { l: 'Tazminattan vazgeç, barış yap', d: 'Halkın öfkesi pahasına da olsa savaşı bitir.' },
      { l: 'Görüşmeleri kes, savaşa devam et', d: 'Halkın beklentisini karşıla, daha çok kazanıp daha iyi şartlar elde et.' },
      { l: 'Tazminatta diret, görüşmeleri uzat', d: 'Rusya\'nın pes etmesini bekle.' }
    ],
    hist: 'Japonya tazminat talebinden vazgeçti ve kendisine, başka kazanımların yanı sıra Sahalin\'in güney yarısını veren bir barış antlaşması imzaladı. İmza günü Tokyo\'da antlaşmaya karşı düzenlenen miting, Hibiya Kundaklama Olayı olarak bilinen bir ayaklanmaya dönüştü.',
    lesson: 'Kendi sınırlarını biliyorsan, kararını başkalarının elde ettiğini sandığı “zafere” göre değil, devam edip edemeyeceğine göre ver.'
  },
  walkman: {
    year: '1979', title: 'Kayıt Yapamayan Teyp', role: 'Sony Yönetim Kurulu Başkanı', roleNote: 'Akio Morita\'nın yerinde',
    sit: 'Ortada bir prototip var: kayıt işlevi ve hoparlörü çıkarılmış, yalnızca stereo çalabilen küçük bir teyp. Hafif kulaklıklarla yürürken kaliteli sesle müzik dinleyebiliyorsun. Ama şirkette pek çok kişi, kayıt yapamayan bir teybi kimsenin satın almayacağını söylüyor. Satış ekibi de hevesli değil. Yaz tatiline kadar mağazalarda olmak için şimdi karar vermelisin.',
    opt: [
      { l: 'Yalnızca çalar olarak piyasaya sür', d: 'Yeni bir kullanım biçimine, yolda müzik dinlemeye oyna.' },
      { l: 'Çıkarmadan önce kayıt ekle', d: 'Şirket içindeki seslere uy, tanıdık ürünlerden uzaklaşma.' },
      { l: 'Önce pazar araştırması yap', d: 'Henüz kimsede olmayan bir ürüne talebi anketlerle ölç.' }
    ],
    hist: 'Morita, cihazı Walkman adıyla yalnızca çalar olarak piyasaya sürmeye karar verdi. Temmuz 1979\'da satışa çıktı. Satışlar yavaş başladı ama kısa sürede o kadar popüler oldu ki mağazalarda sürekli tükendi. Müziği yanında taşıma alışkanlığı tüm dünyaya yayıldı.',
    lesson: 'Bir şeyi kullanmanın yeni bir yoluna olan talebi eski ürünlerin ölçütüyle ölçemezsin. Bazen bir ürünü tanımlayan, eklediklerinden çok çıkardıklarındır.'
  },
  newcoke: {
    year: 'Temmuz 1985', title: 'Eski Tat Geri Dönsün mü?', role: 'Coca-Cola Yönetim Ekibi', roleNote: 'Formülü değiştiren yöneticilerin yerinde',
    sit: 'Yaklaşık üç ay önce 99 yıldır süregelen bir tadı bırakıp yenisine, “New Coke”a geçtiniz. Yüz binlerce kişiyle yapılan kör tat testlerinde yeni tat kazanmıştı. Ama piyasaya çıktığından beri protesto telefonları ve mektupları yağıyor. Öfke tattan çok, tanıdık bir şeyi kaybetmekle ilgili görünüyor. Geri dönmek hatayı kabul etmek demek.',
    opt: [
      { l: 'Yeni tatta ısrar et', d: 'Test sonuçlarına güven ve gürültünün dinmesini bekle.' },
      { l: 'Yeni tadın reklamını artır', d: 'Tüketicileri kazanmak için uğraş.' },
      { l: 'Orijinal tadı geri getir', d: 'Hatayı kabul et ve orijinali “Classic” adıyla geri getir.' }
    ],
    hist: 'Coca-Cola temmuzda orijinal tadı “Coca-Cola Classic” adıyla geri getireceğini duyurdu. Duyuru manşetlere taşındı ve orijinalin satışları toparlandı.',
    lesson: 'Kör tat testi tadı ölçebilir ama insanların bir markaya ne hissettiğini ölçemez. Hatayı gördüğünde onu çabuk kabul edip rota değiştirmek daha az zarar verir.'
  }
});
