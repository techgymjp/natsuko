window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.chile = {
  title: `Şili Maden Göçüğü`,
  sub: `Yerin 700 m altında 33 kişi`,
  year: `Ağustos 2010`,
  place: `San José Madeni, Atacama Çölü, Şili`,
  role: `Kurtarma operasyonunun başı`,
  roleNote: `Madencilik Bakanı Golborne ve saha komutanı Sougarret'in yerinde`,
  meters: [`Madencilerin Sağlığı`, `Kurtarmanın Hızı`, `Aileler ve Halkın Güveni`],
  intro: [
    `5 Ağustos 2010. Şili'nin kuzeyindeki Atacama Çölü.`,
    `San José madeninde altın ve bakır çıkarılıyor. Güvenliği hakkında yıllardır uyarılar yapılıyordu.`,
    `O öğleden sonra, galerilerin derinlerinde yaşanan büyük bir göçük yüzeye çıkan yolu kapattı.`,
    `Kurtarma operasyonunun sorumlusu sensin. Olay yerine az önce vardın.`
  ],
  endings: [
    { title: `33 Kişinin Hepsi Evde`, text: `Son adam yüzeye ayak bastığında maden girişinde sevinç çığlıkları yükseldi. Tüm dünya izliyordu.` },
    { title: `Uzun Bir Yol`, text: `Madenciler kurtarıldı. Ama bu çok uzun sürdü ve zihinlerinde ve bedenlerinde derin izler bıraktı.` },
    { title: `Ulaşamayan Yardım`, text: `Sonunda kurtarma ekipleri yeraltındaki herkese ulaşamadı.` }
  ],
  epilogue: `Tarihte 33 madencinin tamamı, mahsur kalışlarının 69. günü olan 13 Ekim 2010'da kurtarıldı. Kurtarma tüm dünyada canlı yayımlandı; bir milyardan fazla kişinin izlediği söylenir.`,
  turns: [
    {
      clock: `6 Ağustos 2010`, title: `Göçük`,
      sit: `33 madenci yerin yaklaşık 700 m altında mahsur. Yaşayıp yaşamadıklarını kimse bilmiyor. Madeni işleten şirket küçük. Kurtarma teknolojisi de parası da az. Aileler maden girişinde toplanmaya başladı.`,
      rep: [
        { f: `Maden şirketi`, t: `Kurtarmayı kendimiz yürütmek istiyoruz. Hükümetin müdahale etmesine gerek yok.` },
        { f: `Madencilik uzmanı`, t: `Galerilerin derinlerinde, az miktarda acil durum yiyeceği bulunan bir sığınak var. Herkes oraya ulaştıysa hayatta olabilirler.` },
        { f: `Yerel mühendis`, t: `Göçüğün boyutu düşünülürse hayatta kalma olasılığı son derece düşük.`, why: `33 adamın tamamı sığınağa ve çevresindeki galerilere ulaşmıştı ve hayattaydı. Sağlam dayanağı olmayan karamsarlık, bir kurtarmanın hızını ve azmini tüketir.` }
      ],
      inv: `Maden planlarını getirttin. Sığınak göçük noktasından daha derinde. Oraya inen galeriler hâlâ sağlamsa, adamların hayatta olma ihtimali gerçekten var.`,
      adv: {
        c: `Ortada can var. Sorumluluğu ve kaynağı olanlar öne çıkmalı.`,
        a: `Devlet tüm gücüyle girmeli. Yurt içinden ve dışından bulabildiğimiz her teknolojiyi toplayalım.`,
        d: `Bu boyuttaki geçmiş göçüklerin istatistikleri çok düşük bir hayatta kalma oranı gösteriyor. Kaynakları nasıl ayırdığımıza dikkat etmeliyiz.`
      },
      flawWhy: `Laplace geçmiş kazaların ortalamasını uyguladı. Bu kazaya özgü koşulu, yani sığınağı hesaba katmadı.`,
      opt: [
        { l: `Kurtarmayı hükümet yönetsin`, d: `Madencilik Bakanı sahaya gider ve operasyonu devlet bakır şirketi Codelco'nun mühendislerine devreder. Masrafları devlet karşılar.`,
          ok: `Codelco mühendisi André Sougarret sahada komutayı aldı. Ailelerin çadır köyüne “Campamento Esperanza” (Umut Kampı) denmeye başlandı.`,
          ng: `Hükümet öne çıktı ama ilk birkaç gün emir komuta zinciri karışıktı.` },
        { l: `Şirkete bırak, destek ol`, d: `Kazanın sorumlusu şirket. Hükümet arkadan destek verir.`,
          ok: `Şirket çok uğraştı ama teknoloji ve para eksikliği ortadaydı.`,
          ng: `Şirket harekete geçmekte yavaş kaldı ve ailelerin öfkesi taştı.`,
          tl: `Kurtarma maden şirketine bırakılıyor ve ilk müdahale yavaş kalıyor` },
        { l: `Cenaze çıkarılacak gibi ihtiyatlı ilerle`, d: `İkinci bir faciayı önlemek için yavaş kaz.`,
          ok: `Çalışma güvenle ilerledi ama fazlasıyla yavaş. Aileler protesto etti: “Onları terk mi ediyorsunuz?”`,
          ng: `Yeraltında yardım bir türlü gelmeyince madenciler umudunu yitiriyordu.`,
          tl: `Cenaze çıkarılacağı varsayımıyla çalışma yavaş ilerliyor. Kurtarma çok geç başlıyor` }
      ],
      hist: `Başkan Piñera kurtarmayı hükümetin yöneteceğine karar verdi ve Madencilik Bakanı Golborne sahaya gitti. Sahadaki komutayı Codelco mühendisi André Sougarret üstlendi.`,
      lesson: `Geçmişin istatistikleri yalnızca bir başlangıç noktasıdır. Bu olaya özgü bir koşul (sığınak) onları altüst edebilir.`,
      histTl: `Kurtarmayı hükümet yönetiyor. Sahayı bir Codelco mühendisi komuta ediyor`
    },
    {
      clock: `8 Ağustos 2010`, title: `İkinci Göçük`,
      sit: `Bir kurtarma ekibi havalandırma bacasından aşağı inmeye çalıştı ama ikinci bir göçük bacayı kapattı. Galerilerden giden yol artık yok. Tek seçenek, 33 adamı bulmak için yüzeyden dar delikler delmek. Ama 700 m aşağıdaki bir sığınağa sondaj deliğiyle isabet ettirmek son derece zor.`,
      rep: [
        { f: `Sondajcı A`, t: `Sondaj kuyusu derinleştikçe hedeften daha çok sapar. Birkaç metre ıskalarsanız sığınağa ulaşamaz.` },
        { f: `Maden ölçüm haritası`, t: `Sığınağı gösteren planlar eski. Doğru olmayabilirler.` },
        { f: `Sondajcı B`, t: `Tüm teknolojimizi tek deliğe yoğunlaştırırsak kesin isabet ettiririz.`, why: `Gerçek aramada birçok delik ıskaladı. Planlarda da hatalar vardı. Tek deliğe güvenselerdi her ıska günlere mal olacaktı.` }
      ],
      inv: `Geçmiş sondaj kayıtlarını kontrol ettin. 700 m'de birkaç metre sapmak olağan. Plan, deliklerin ıskalayacağını varsaymalı.`,
      adv: {
        c: `Bazılarının ıskalayacağını varsayıp aynı anda birçok delik açmalıyız.`,
        a: `Delikleri boş verin. Galeriyi açın. Açıldığı anda herkesi birden kurtarabiliriz.`,
        d: `Sondajcı B kendinden çok emin. Kaynakları tek deliğe yoğunlaştırırsak onlara en kısa sürede ulaşırız.`
      },
      flawWhy: `Laplace sondajcının “özgüvenini” bir olasılık değeriymiş gibi ele aldı. Delik ıskalarsa kaybedilecek zamanı hesaplamadı.`,
      opt: [
        { l: `Aynı anda birçok arama deliği aç`, d: `Bazılarının ıskalayacağını varsay ve paralel olarak birçok delik aç.`,
          ok: `Birçok delik ıskaladı. Ama 22 Ağustos'ta biri sonunda sığınağın yakınındaki bir galeriye ulaştı.`,
          ng: `Delikler art arda ıskaladı ve aileler arasında umutsuzluk yayılmaya başladı. Yine de sondaj sürdü.` },
        { l: `Tek deliğe odaklan, hassas del`, d: `En iyi sondajcıya en iyi ekipmanı ver ve tek bir delik açtır.`,
          ok: `Mucize eseri tek delik isabet etti. Iskalama ihtimali hâlâ seni terletiyor.`,
          ng: `Delik sığınağı birkaç metreyle ıskaladı. Yeniden delmek bir haftaya mal oldu.`,
          tl: `Arama tek deliğe indiriliyor, delik ıskalıyor. Bir hafta kayboluyor` },
        { l: `Göçen galeriyi temizlemeyi sürdür`, d: `Galeri açılırsa herkes aynı anda kurtarılabilir.`,
          ok: `Temizlik santim santim ilerledi. Ama kayalar hâlâ dökülüyor ve tehlike büyük.`,
          ng: `Temizlik sırasında bir göçük daha oldu ve çalışma durduruldu.`,
          tl: `Galeri temizliği yeniden başlıyor ama göçükler sürüyor` }
      ],
      hist: `Kurtarma ekibi aynı anda birçok arama deliği açtı. Çoğu ıskaladı ama 22 Ağustos'ta bir matkap bir galeriye girdi. Yukarı çekildiğinde ucuna kırmızı mürekkeple yazılmış bir not bağlanmıştı: “Estamos bien en el refugio los 33” (“Sığınakta iyiyiz, 33 kişi”).`,
      lesson: `Belirsizlik yüksekse, tek bir denemeyi daha hassas yapmaktansa daha çok deneme yapmak daha güvenli olabilir.`,
      histTl: `Bir arama deliği ulaşıyor. “Sığınakta iyiyiz, 33 kişi”`
    },
    {
      clock: `22 Ağustos 2010`, title: `17 Gün Sonra İlk Öğün`,
      sit: `33 adamın tamamının hayatta olduğu doğrulandı. Sığınakta yalnızca birkaç günlük acil durum yiyeceği vardı. Her seferinde birkaç kaşık konserve ton balığını paylaşarak bunu 17 gün idare ettiler. Yüzeyle tek bağlantıları, çapı 10 cm'yi biraz aşan bir delik. Malzemeler “paloma” (güvercin) denen uzun, ince kapsüllerle aşağı gönderilebiliyor.`,
      rep: [
        { f: `Sağlık ekibi`, t: `Uzun açlıktan sonra birden çok yiyecek vermek, ölümcül olabilen “yeniden beslenme sendromuna” yol açabilir.` },
        { f: `Aileler`, t: `Lütfen bir an önce doyana kadar yemelerine izin verin.` },
        { f: `Yardım teklif eden grup`, t: `Hemen bol bol katı yiyecek gönderin, güçlerini çabucak toplarlar.`, why: `Açlığın ardından ani ve ağır beslenme kandaki elektrolit dengesini bozabilir, kalp yetmezliğine ve başka sorunlara yol açabilir. Sağlık ekibi beslenmeyi aşamalı olarak yeniden başlattı.` }
      ],
      inv: `NASA uzmanlarından da görüş istedin (NASA gerçekten tıbbi ve psikolojik destek verdi). Onlar da aynı fikirde: beslenme aşamalı olarak başlamalı.`,
      adv: {
        c: `17 gün dayandılar. Ailelerin istediği gibi hemen doğru dürüst bir yemek gönderelim.`,
        a: `Kurtarmaya daha çok var. Malzemeyi idareli kullanalım, asgari miktarla yetinsinler.`,
        d: `Tıp literatürü, aşamalı yeniden beslemenin en düşük komplikasyon riskini taşıdığını gösteriyor.`
      },
      flawWhy: `Minerva ailelerin duygularını ve iyi niyeti öne koydu. İyi niyetin tek başına göremeyeceği tıbbi bir tehlikeyi kaçırdı.`,
      opt: [
        { l: `Glikoz ve suyla yavaşça başla`, d: `Sıvılar, glikoz çözeltisi ve besin jeliyle başla. Birkaç gün içinde katı yiyeceğe geç.`,
          ok: `Madenciler yavaş yavaş kilo almaya başladı. Kimsede komplikasyon görülmedi.`,
          ng: `İyileşme yavaş oldu ama ciddi komplikasyonlar önlendi.` },
        { l: `Hemen bol katı yiyecek gönder`, d: `17 günlük açlığın ardından onları ödüllendir.`,
          ok: `Çoğu toparlandı ama birkaçı rahatsızlandı ve sağlık ekibi yiyeceklerini sınırlamak için koşturdu.`,
          ng: `Birkaç adam ağır hastalandı. Nedeni ani öğünlerdi.`,
          tl: `Ani yiyecek bolluğu birkaç adamı ağır hasta ediyor` },
        { l: `Kurtarmaya dek asgari tayın ver`, d: `Malzeme sınırlı. İdareli kullan.`,
          ok: `Madenciler dayandı ama güçlerini yavaş topluyorlar.`,
          ng: `Zayıf düşen madenciler arasında hastalık ve gerginlik yayıldı.`,
          tl: `Malzeme asgaride tutuluyor, madenciler güç toplayamıyor` }
      ],
      hist: `Sağlık ekibi önce glikoz çözeltisi ve sıvı verdi, ardından birkaç gün içinde katı yiyeceğe geçti. NASA doktorları ve psikologları da tavsiyeleriyle katkıda bulundu. Palomalar yeraltına mektuplar, ilaçlar ve hatta küçük video cihazları taşıdı.`,
      lesson: `İyilik duygusuyla verilen kararlar, uzmanlık gerektiren risklerin kontrolünü en kolay atlayan kararlardır.`,
      histTl: `Beslenme aşamalı olarak başlıyor. NASA tıbbi yönden yardım ediyor`
    },
    {
      clock: `Ağustos 2010 sonu`, title: `Üç Kurtarma Planı`,
      sit: `Adamları çıkarmak için bir insanın sığacağı genişlikte bir delik açmalısın. Üç seçenek var. A Planı, büyük çaplı bir matkapla dosdoğru aşağı delmek. Güvenli ama yavaş. B Planı, mevcut bir arama deliğini darbeli matkapla genişletmek. Hızlı olabilir. C Planı ise dev bir petrol sondaj kulesi kullanmak. En hızlısı olabilir ama kurulması zaman alıyor. Hepsi çok büyük paralara mal oluyor. Aileler bilmek istiyor: “Ne zaman çıkacaklar?”`,
      rep: [
        { f: `A Planı ekibi`, t: `Güvenilir, ama en erken kasım ya da aralıkta biter.` },
        { f: `B Planı ekibi`, t: `Yeraltındaki çelik desteklere çarparsak matkap kırılabilir.` },
        { f: `Mali sorumlu`, t: `Üç planı aynı anda yürütmek maliyeti üçe katlar. Bir plan yeter.`, why: `Gerçekte, matkabı yolda kırılmasına rağmen oraya ilk ulaşan B Planı oldu. Tek plan seçselerdi, onu kaybetmek haftalara ya da aylara mal olacaktı.` }
      ],
      inv: `Her ekibin tahmininin dayanağını kontrol ettin. Her planda onu yarı yolda durdurabilecek birkaç etken var.`,
      adv: {
        c: `Hangisinin başaracağını kimse bilmiyor. Canların bedeli olarak üç kat maliyet fazla değil.`,
        a: `Her şeyi en hızlı plana yükleyin, onları bir gün bile erken çıkaralım.`,
        d: `En iyi maliyet etkinliği için başarı olasılığı en yüksek olan A Planı'na odaklanmalıyız.`
      },
      flawWhy: `Laplace maliyeti kısmayı öne koydu. Her planın tıkanma olasılığını, tıkanırsa kaybedilecek zamanla çarpmadı.`,
      opt: [
        { l: `En güvenli A Planı'na odaklan`, d: `Maliyeti düşük tut ve güvenilir yoldan del.`,
          ok: `A Planı istikrarla ilerledi. Ama kurtarma artık aralığa sarkacak gibi görünüyor.`,
          ng: `A Planı bile beklenmedik sertlikte kayaya çarptı ve yeni gecikmelere yol açtı.`,
          tl: `Kurtarma tek plana indiriliyor ve yıl sonuna sarkıyor` },
        { l: `Üç planı birden yürüt`, d: `Maliyet üçe katlanır ama birinin başarması yeter. Ailelere temkinli konuş: “Noel'i bulabilir.”`,
          ok: `B Planı'nın matkabı bir çelik desteğe çarpıp yarı yolda kırıldı. Onarılıp devam etti ve 9 Ekim'de hedefe ulaştı. Bu, verdiğin temkinli tarihten iki aydan fazla erkendi.`,
          ng: `Her planda sorun çıktı. Ama paralel yürüdükleri için çalışma hiç durmadı.` },
        { l: `Belki en hızlı C Planı'na oyna`, d: `Onları bir gün bile erken çıkarmak için her şeyi ortaya koy.`,
          ok: `C Planı'nın kurulması uzun sürdü ama delmeye başladıktan sonra hızlı ilerledi.`,
          ng: `C Planı'nın dev kulesini kurmak beklenenden çok daha uzun sürdü.`,
          tl: `C Planı'na oynanan kumar geri tepiyor. Kurulum gecikmeleri kurtarmayı erteliyor` }
      ],
      hist: `Hükümet üç planı aynı anda yürüttü. Başta ailelere kurtarmanın “Noel'i bulabileceğini” söyledi. B Planı'nın matkabı yolda kırıldı ama 9 Ekim'de hedefe ilk o ulaştı.`,
      lesson: `Başarısızlık seçenek değilse, verimlilik yerine yedekleri tercih et. Temkinli bir tahmin vermek de güveni koruyan bir tercihtir.`,
      histTl: `Üç plan paralel yürüyor. İlk B Planı ulaşıyor`
    },
    {
      clock: `12 Ekim 2010`, title: `İlk Kim Çıkacak?`,
      sit: `“Fénix” (Anka) adlı kurtarma kapsülü hazır. Genişliği yaklaşık 53 cm. Adamları birer birer yukarı çekecek; her sefer on dakikadan uzun sürecek. Önce bir kurtarıcı aşağı inecek. Soru, 33 kişinin hangi sırayla çıkarılacağı. Yeraltında vardiya amiri Luis Urzúa, 69 gündür yiyeceği karneyle dağıtıyor ve grubu düzen içinde tutuyor.`,
      rep: [
        { f: `Sağlık ekibi`, t: `Biri kapsülün içinde rahatsızlanırsa elimizden hiçbir şey gelmez. İlk çıkanlar sorunla baş edebilecek kişiler olmalı.` },
        { f: `Teknik ekip`, t: `Kapsülle ilgili sorunların en çok ilk seferlerde ortaya çıkması beklenir.` },
        { f: `Kamuoyu`, t: `Yayını tüm dünya izliyor. Pek çok kişi en zayıf olanların önce çıkması gerektiğini söylüyor.`, why: `İlk birkaç sefer aynı zamanda kapsülün deneme seferleriydi. Bir şey ters gitseydi zayıf düşmüş biri bununla baş edemezdi. Sağlık ekibi ilk çıkacakların güçlü ve soğukkanlı olmasına karar verdi.` }
      ],
      inv: `Prosedürü teknik ekiple gözden geçirdin. İlk seferlerde bir arıza olursa önemli olan, içerideki kişinin olanları bildirebilmesi ve kendi başına baş edebilmesi.`,
      adv: {
        c: `Önce en zayıfları kurtarmalıyız. Doğal ve insani sıralama budur.`,
        a: `İlk seferler aynı zamanda kapsül testi. Önce hâlâ rahat hareket edebilenleri gönderin.`,
        d: `Adalet açısından, kura çekmek en az itiraza yol açacak seçenektir.`
      },
      flawWhy: `Minerva'nın sezgisi doğru gibi geliyor. Ama teknik riski kaçırdı: ilk birkaç sefer aynı zamanda kapsülün deneme seferleriydi.`,
      opt: [
        { l: `Önce güçlü ve sakinler, lider en son`, d: `Önce sağlığı yerinde olup net bilgi verebilenler. Sonra zayıflar. Lider Urzúa en son çıkar.`,
          ok: `Yüzeye ilk ulaşan Florencio Ávalos oldu. Yaklaşık 22 saat sonra sonuncu olan Urzúa yüzeye ayak bastı ve Başkan'a sarıldı. 33 adamın tamamı kurtarıldı.`,
          ng: `Kapsülün yarı yolda ayarlanması gerekti. Yine de herkes sağ salim yüzeye ulaştı.` },
        { l: `Önce en zayıfları çıkar`, d: `En çok risk altındaki canları kurtar, hem de kesin olarak.`,
          ok: `Kapsül sorunsuz çalıştı ve zayıf olanlar sağ salim yüzeye ulaştı.`,
          ng: `İlk seferde kapsül yarı yolda durdu ve içindeki madenci fenalaştı.`,
          tl: `Önce en zayıflar çıkıyor, kapsül arızası tehlikeli bir durum yaratıyor` },
        { l: `Kura çek`, d: `Kimsenin şikâyet edemeyeceği adil bir yöntem kullan.`,
          ok: `Sıraya kimse itiraz etmedi. Herkes yüzeye ulaştı.`,
          ng: `İlk kurayı çeken madenci rahatsızdı ve kapsüldeki küçük bir arızayla baş edemedi.`,
          tl: `Kurtarma sırası kurayla belirleniyor` }
      ],
      hist: `12 Ekim gecesi geç saatte ilk olarak kurtarıcı Manuel González aşağı indi. İlk çıkarılan madenci, sağlığı yerinde ve sakin olan Florencio Ávalos'tu. Sonuncusu vardiya amiri Luis Urzúa oldu. 13 Ekim'de 33 adamın tamamı yaklaşık 22 saatte kurtarıldı. Mahsur kalışlarının 69. günüydü.`,
      lesson: `“Doğru sıra” yalnızca değerlerle belirlenmez. O andaki en büyük riskin ne olduğuna bağlıdır.`,
      histTl: `69. gün: 33 adamın tamamı kurtarıldı`
    }
  ]
};
