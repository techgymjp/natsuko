window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.berlin = {
  title: `Berlin Hava Köprüsü`,
  sub: `İki Milyon İnsanı Havadan Beslemek`,
  year: `1948-1949`,
  place: `ABD Askeri Yönetim Karargâhı, Berlin, Almanya`,
  role: `Almanya'daki ABD Askeri Valisi`,
  roleNote: `General Lucius D. Clay'in ve hava köprüsünü yöneten Tümgeneral William H. Tunner'ın yerinde`,
  meters: [`Batı Berlin'deki Erzak`, `Berlinlilerin Güveni`, `Savaştan Kaçınma Payı`],
  intro: [
    `1945'te yenilen Almanya, Amerika Birleşik Devletleri, İngiltere, Fransa ve Sovyetler Birliği'nin işgalinde dört bölgeye ayrıldı.`,
    `Başkent Berlin, Sovyet bölgesinin derinliklerinde kalıyordu ve şehrin kendisi de dört güç arasında paylaşılmıştı. Üç Batılı gücün elindeki Batı Berlin'de yaklaşık iki milyon insan yaşıyor.`,
    `Haziran 1948'de Batılı güçler kendi bölgelerinde yeni bir para birimini tedavüle soktu. Sovyetler büyük bir öfkeyle karşılık verdi.`,
    `Sen Almanya'daki ABD Askeri Valisisin. Berlin'e giden demiryolunun durduğu haberi az önce geldi.`
  ],
  endings: [
    { title: `Abluka Kırıldı`, text: `Abluka tek kurşun atılmadan sona erdi. Bir şehri havadan ayakta tuttuğun günler, Batı Berlin halkı ile Batı'yı birbirine sıkıca bağladı.` },
    { title: `Donmuş Bir Zafer`, text: `Batı Berlin kurtuldu. Ama kıtlık içinde geçen kış uzun sürdü ve insanlarda ve hayatlarında derin izler bıraktı.` },
    { title: `Gözden Çıkarılan Şehir`, text: `Batı Berlin'i ayakta tutamadın. Halkı Batı'nın verdiği sözlere artık inanmıyor.` }
  ],
  epilogue: `Tarihte Sovyetler Birliği ablukayı 12 Mayıs 1949'da kaldırdı. Stok oluşturmak için hava köprüsü eylül sonuna kadar sürdü ve toplamda yaklaşık 2,3 milyon ton malzeme havadan taşındı. Aralarında Amerikalı ve İngiliz mürettebat ile Alman işçilerin de bulunduğu yaklaşık 100 kişi, hava köprüsüyle bağlantılı kazalarda hayatını kaybetti. 1949 yılı içinde Batı, Kuzey Atlantik Antlaşması Örgütü'nü (NATO) kurdu ve Almanya Doğu ve Batı olmak üzere iki devlete bölündü.`,
  turns: [
    {
      clock: `24 Haziran 1948`,
      title: `Abluka`,
      sit: `Sovyetler “teknik güçlükler” gerekçesiyle Batı bölgelerinden Batı Berlin'e uzanan tüm demiryolu, karayolu ve kanalları kesti. Sovyet sektöründeki santrallerden gelen elektrik de kesildi. Batı Berlin'in yalnızca yaklaşık bir aylık yiyeceği ve bir buçuk aylık kömürü var. Kara yolları kapalı olduğundan geriye yalnızca Batı bölgeleri ile Berlin'i birbirine bağlayan üç hava koridoru kalıyor. Bunların kullanımı, dört gücün savaştan sonra yaptığı bir anlaşmada yazılı olarak belirlenmiş.`,
      rep: [
        { f: `ABD Avrupa Hava Kuvvetleri`, t: `Avrupa'da yaklaşık 100 adet çift motorlu C-47 nakliye uçağımız var. Her biri yaklaşık 3 ton taşıyabilir.` },
        { f: `Washington'dan Üst Düzey Yetkili`, t: `İki milyonluk bir şehri havadan beslemek, ne kadar uçak toplarsak toplayalım imkânsız. Hâlâ fırsatımız varken Batı Berlin'den çekilmeliyiz.`, why: `Hava köprüsü büyük C-54 nakliye uçaklarını devreye soktu ve yöntemlerini geliştirdi. Ertesi bahara gelindiğinde günde ortalama yaklaşık 8.000 ton taşıyordu. Yetkili, sınırı yalnızca başlangıçtaki kapasiteye bakarak belirlemişti.` },
        { f: `Batı Berlin Şehir Yönetimi`, t: `Şehrin günde birkaç bin ton yiyecek ve kömüre ihtiyacı var.` }
      ],
      inv: `Ulaştırma uzmanlarına hesapları yeniden yaptırdın. Dört motorlu büyük bir C-54 yaklaşık 10 ton taşıyabiliyor. Dünyanın dört bir yanından uçak toplanır ve gece gündüz uçulursa, şehrin ihtiyacına yaklaşmak mümkün olabilir.`,
      adv: {
        c: `Çekilmek iki milyon insanı Sovyetlere teslim etmek demek; tank göndermek ise savaş riski. Havada, onlar ateş açmadıkça çatışma olmaz.`,
        a: `Yolları kullanma hakkımız var. Silahlı bir konvoyla geçip ablukanın boşuna olduğunu göster.`,
        d: `Şehrin ihtiyacıyla karşılaştırıldığında, mevcut kapasitemiz havadan %10'undan azını karşılayabiliyor. Akılcı seçim, çekilmeye hazırlanmaktır.`
      },
      flawWhy: `Laplace hesaba bugün eldeki nakliye uçağı sayısını koydu. Uçak toplamanın ve yöntemleri değiştirmenin kapasiteyi kat kat artırabileceğini düşünmedi.`,
      opt: [
        { l: `Batı Berlin'den çekilmeye hazırlan`, d: `Hava köprüsü işe yaramaz. Savaştan kaçın, Batılı personeli ve malzemeyi çek.`,
          ok: `Çatışma önlendi. Ama Batı Berlin halkı kendini terk edilmiş hissetti.`,
          ng: `Çekilme söylentileri yayıldı ve Batı Berlin kaosa sürüklendi. Batı Avrupa'nın dört bir yanındaki ülkeler Amerika'nın sözlerinden şüphe etmeye başladı.`,
          tl: `Batı, Batı Berlin'den ayrılacağını açıklıyor. Berlin'in tamamı Sovyet denetimine giriyor.` },
        { l: `Hava köprüsünü başlat`, d: `Eldeki nakliye uçaklarını hemen uçur. Bir yandan da dünyanın dört bir yanından daha büyük uçaklar topla.`,
          ok: `26 Haziran'da Amerikan nakliye uçakları Berlin'e uçmaya başladı. İngiltere de kendi hava köprüsünü başlattı. Batı Berlin'in üzerinde nakliye uçaklarının uğultusu hiç kesilmedi.`,
          ng: `Hava köprüsü başladı ama ilk günlerde şehrin ihtiyacının yalnızca küçük bir bölümünü taşıyabildi.` },
        { l: `Silahlı konvoyla karayolundan yarıp geç`, d: `Muharip birliklerin koruduğu bir kamyon kolunu karayoluna gönder.`,
          ok: `Konvoy Berlin'e ulaştı. Ama Sovyetler bölge sınırına asker yığdı ve bir sonraki konvoyun geçemeyeceğini açıkça belli etti.`,
          ng: `Sovyet askerleri yolu kapattı; iki tarafın silahları birbirine çevrili halde konvoy olduğu yerde kaldı.`,
          tl: `Silahlı bir ABD konvoyu Sovyet bölgesine giriyor. Sovyet askerleriyle karşı karşıya geliyor ve gerilim tırmanıyor.` }
      ],
      hist: `Clay, malzemeleri havadan taşımaya başlamaya karar verdi. 26 Haziran'da Amerikan nakliye uçakları Berlin'e uçmaya başladı, İngiltere de kendi hava köprüsünü başlattı. Anlatıldığına göre Clay, Hava Kuvvetleri'nden General Curtis LeMay'i arayıp “Kömür taşıyabilir misiniz?” diye sorduğunda LeMay, “Her şeyi taşırız” diye yanıt verdi.`,
      lesson: `Yalnızca mevcut gücünün yetip yetmediğine bakarak karar verme. Önce onu katlamanın bir yolu olup olmadığını sor.`,
      histTl: `26 Haziran'da Berlin'e hava köprüsünü başlattı`
    },
    {
      clock: `Temmuz 1948`,
      title: `Tanklar mı, Kanatlar mı?`,
      sit: `Hava köprüsü sürüyor ama hâlâ şehrin ihtiyacını taşıyamıyor. Clay uzun süredir, muharip birlikler eşliğinde bir konvoy karayolundan giderse Sovyetlerin müdahale etmeyeceğine inanıyor. Washington'da bunun denenip denenmeyeceği tartışması sürüyor. Başkan'la bir toplantı yaklaşıyor.`,
      rep: [
        { f: `Genelkurmay Başkanları`, t: `Almanya çevresindeki Sovyet kuvvetleri Batı kuvvetlerinden sayıca çok üstün. Karada bir çatışma olursa Berlin'deki ABD birlikleri dayanamaz.` },
        { f: `Yerel İstihbarat`, t: `Sovyetler bir konvoya asla ateş açmaz. Sadece göstermelik olarak yolu biraz kapatırlar.`, why: `Sovyetlerin ne kadar ileri gideceğini kimse bilmiyordu. Kapatılmış bir köprü ya da yolda duran konvoy, zorla geçmek ile geri dönmek arasında seçim yapmak zorunda kalacaktı. Zorla geçmek savaşmak demekti. Geri dönmek ise Batı'nın zayıflığını gösterecekti.` },
        { f: `Hava Kuvvetleri`, t: `Pasifik'ten ve ülkeden büyük C-54'ler getirirsek çok daha fazlasını taşıyabiliriz. Ama üsleri genişletmemiz ve mürettebat bulmamız gerekecek.` }
      ],
      inv: `Sovyet hareketlerini kontrol ettirdin. Yol boyunca istihkâm birlikleri var. Bir köprüyü “onarımda” diyerek kapatabilirler. Ateş açıp açmayacaklarını kimse kesin olarak söyleyemiyor.`,
      adv: {
        c: `Konvoy bir kez yola çıktı mı geri dönüş yok. Hava köprüsü ise sürdürülebilir de durdurulabilir de.`,
        a: `Güç gösterirsen geri adım atarlar. Ablukayı bir konvoyla kır.`,
        d: `Tahminlerime göre C-54'leri toplarsak kışa kadar gereken tonaja yaklaşma ihtimalimiz yüksek.`
      },
      flawWhy: `Ares Sovyetlerin ateş açmayacağını varsaydı. Bu varsayım yalnızca bir umuttu; yanlış çıkarsa bedeli savaş olacaktı.`,
      opt: [
        { l: `Silahlı konvoy için Washington'u sıkıştır`, d: `Konvoyun hava köprüsünün yerine geçmediğini, ablukayı doğrudan kıracak bir hamle olduğunu savun.`,
          ok: `Washington'daki toplantıda Başkan Truman konvoyu reddetti. Bunun yerine daha fazla büyük C-54 nakliye uçağı göndermeye ve hava köprüsünü ciddi biçimde genişletmeye karar verdi.`,
          ng: `Konvoy tartışması Washington'la ilişkileri gerdi. Yine de hava köprüsünün genişletilmesi onaylandı.` },
        { l: `Hava köprüsünü büyütmeye odaklan, büyük uçak iste`, d: `Konvoy fikrinden vazgeç. Washington'dan çok sayıda C-54 ve daha büyük üsler iste.`,
          ok: `Washington daha fazla C-54 gönderilmesine hızla karar verdi. Tartışmaya gidecek zaman üsleri geliştirmeye harcandı.`,
          ng: `Daha fazla uçak onaylandı ama uçakların ve mürettebatın gelmesi zaman aldı.`,
          tl: `Askeri Vali konvoy fikrinden vazgeçip yalnızca daha fazla nakliye uçağı istiyor.` },
        { l: `Sovyetlerle pazarlık et, Berlin'de yeni parayı geri çek`, d: `Ablukanın nedenini ortadan kaldır ve yolları yeniden açmalarını sağla.`,
          ok: `Bazı malzemeler karadan gelmeye başladı. Ama Batı Berlin halkı bunu Batı'nın baskıya boyun eğmesi olarak gördü.`,
          ng: `Paranın geri çekilmesi Sovyetleri tatmin etmedi. Batı Almanya devletinin kurulmasından tümüyle vazgeçilmesini istediler.`,
          tl: `Batı, Berlin'de yeni parayı geri çekiyor. Sovyetler sıradaki talebini öne sürüyor.` }
      ],
      hist: `Temmuzda Clay, karayolundan silahlı bir konvoy göndermek için Washington'u sıkıştırdı. Temmuz sonundaki bir toplantıda Başkan Truman bunu reddetti. Bunun yerine Avrupa'ya çok daha fazla büyük C-54 nakliye uçağı göndermeye ve hava köprüsünü ciddi biçimde genişletmeye karar verdi. Berlin'de kalma politikası değişmedi.`,
      lesson: `Hamle ne kadar güçlüyse, karşı tarafın tepkisi hakkında o kadar az varsayımda bulun. Yanılırsan geri dönüp dönemeyeceğini karşılaştır.`,
      histTl: `Konvoy reddedildi, hava köprüsü daha fazla C-54'le genişletildi`
    },
    {
      clock: `13 Ağustos 1948`,
      title: `Kara Cuma`,
      sit: `Temmuz sonunda Tümgeneral William Tunner hava köprüsünü yeniden düzenlemek üzere geldi. Savaş sırasında Himalayalar üzerindeki, “Hörgüç” diye anılan hava köprüsünü yönetmişti. Bugün 13 Ağustos Cuma. Tempelhof Havalimanı'nı alçak bulutlar ve yağmur kaplıyor. Bir C-54 pistten taşıp alevler içinde kaldı, bir başka uçak da iniş sırasında düştü. Berlin üzerine durmadan yeni nakliye uçakları geliyor ve farklı irtifalarda üst üste daire çiziyor. Tunner da bunlardan birinin içinde.`,
      rep: [
        { f: `Tempelhof Kulesi`, t: `Onları havada bekletirsek bulutlar birazdan dağılır. Tek tek indirebiliriz.`, why: `Hava kısa sürede düzelmedi. Yakıtı sınırlı nakliye uçaklarının dar bir gökyüzünde üst üste daire çizmesi yalnızca havada çarpışma olasılığını artırıyordu.` },
        { f: `Meteoroloji Ofisi`, t: `Alçak bulutların bir süre daha kalması bekleniyor.` },
        { f: `Bir Nakliye Pilotu`, t: `Gökyüzü kalabalık. Telsiz, kuleden talimat bekleyen uçaklarla dolu.` }
      ],
      inv: `Son hava raporlarını kontrol ettin. Bulutların dağılacağına dair hiçbir işaret yok. Havada bekleyen uçakların yakıtı sınırlı.`,
      adv: {
        c: `Kazalar oldu. Güvenli olduğundan emin olana kadar tüm hava köprüsünü durdur.`,
        a: `İndirebildiğimiz kadar çok uçak indirmeliyiz. Havada beklet ve sırayla indir.`,
        d: `Havada bekleyen uçak sayısı arttıkça çarpışma riski daha hızlı yükselir. Hepsini üslerine geri gönder ve akışı yeniden kur.`
      },
      flawWhy: `Minerva kazaların kendisine odaklandı. Asıl tehlike, kötü havada nakliye uçaklarının havada birikmesine izin veren sistemdi. Hava köprüsünü durdurmak Berlin'i erzaksız bırakırdı.`,
      opt: [
        { l: `Havada beklet, sırayla indir`, d: `Bulutların dağılmasını bekle, sonra birer birer indir.`,
          ok: `Bazı uçaklar indi ama havadaki kargaşa sürdü. Büyük bir kaza olmaması şans eseriydi.`,
          ng: `Bekleyen uçaklar arasında ramak kala olaylar birikti; yakıtı azalanlar başka havaalanlarına yönelmek zorunda kaldı.`,
          tl: `Nakliye uçakları Berlin üzerinde yığılıyor, kaza riski sınıra dayanıyor.` },
        { l: `Bekleyen tüm uçakları geri gönder, uçuş kurallarını yeniden yaz`, d: `İnemeyen her uçağı Batı'daki üssüne geri gönder. Bundan böyle sabit aralıklarla uçulacak ve ikinci iniş denemesi yapılmayacak. İnemeyen uçak doğrudan geri dönecek.`,
          ok: `Tunner havadaki tüm uçakları üslerine geri gönderdi. O günden sonra nakliye uçakları birkaç dakika arayla ve aynı hızda uçtu, her havada aletle indi. Boşaltma sırasında mürettebat uçağının yanında kaldı, atıştırmalıkları kamyonlar getirdi.`,
          ng: `Herkes yeni kurallara alışana kadar taşınan tonaj bir süre düştü.` },
        { l: `Kötü havalarda hava köprüsünü durdur`, d: `Güvenliği öne al. Yükü açık günlerde taşı.`,
          ok: `Kazalar azaldı. Ama yalnızca açık günlerle yeterince yük taşınamadı.`,
          ng: `Sonbaharda sisli günler peş peşe geldi ve nakliye uçakları günlerce havalanamadı.`,
          tl: `Hava köprüsü kötü havalarda duruyor. Sonbahar sisi uçuş günlerini büyük ölçüde azaltıyor.` }
      ],
      hist: `13 Ağustos'ta Tunner havada bekleyen tüm nakliye uçaklarını üslerine geri gönderdi. Ardından her uçağın yalnızca bir kez iniş denemesi yapacağı, inemezse üssüne döneceği kuralını koydu. Nakliye uçakları sabit aralıklarla kesintisiz bir akış halinde uçtu ve her havada aletle indi. Boşaltma süreleri de kısaltıldı ve taşınan tonaj hızla arttı.`,
      lesson: `Bir kaza olduğunda yalnızca “devam mı, dur mu” diye düşünme. Tehlikeyi yaratan sistemi yeniden kur.`,
      histTl: `Bekleyen tüm uçakları geri gönderip hava köprüsünün usullerini yeniden kurdu`
    },
    {
      clock: `Kasım 1948`,
      title: `Kışlık Kömür`,
      sit: `Kış yaklaşıyor ve Berlin giderek daha sık yoğun sise bürünüyor. Taşınan tonaj düşüyor. Hava köprüsünün taşıdığı yükün çoğu kömür. Isınma, elektrik ve fabrikalar için yeterli kömür olmazsa insanlar yalnızca donmakla kalmayacak, işlerini de kaybedecek. Eylülde Batı Berlinli siyasetçi Ernst Reuter yüz binlerce kişilik bir mitingde şöyle seslendi: “Ey dünya halkları, bu şehre bakın.” Sovyetler ise Batı Berlinlileri erzak almak için doğu sektörüne çağırıyor.`,
      rep: [
        { f: `Batı Berlin Şehir Yönetimi`, t: `Tegel'de yeni bir havaalanı yapıyoruz. Pek çok yurttaş elleriyle çalışıyor; yakında hazır olmalı.` },
        { f: `Sovyet Açıklaması`, t: `Çok sayıda Batı Berlinli Doğu'da erzak için kayıt yaptırıyor.`, why: `Batı Berlinlilerin yalnızca küçük bir bölümü Doğu'da erzak için kayıt yaptırdı. Çoğu soğuğa ve kıt yiyeceğe katlanmayı seçti.` },
        { f: `Elektrik Dağıtım İdaresi`, t: `Kömür azalırsa evlere elektriği günde birkaç saatle sınırlamak zorunda kalacağız.` }
      ],
      inv: `Her ilçedeki yetkililere sordurdun. Batı Berlinlilerin yalnızca küçük bir bölümü Doğu'da erzak için kayıt yaptırmış.`,
      adv: {
        c: `İnsanlar Sovyet erzakına yönelmeye başlıyor. Yalnızca kış için bile olsa Sovyet koşullarını kabul edip yolları yeniden açtırmalıyız.`,
        a: `Daha fazla nakliye uçağı getirip kömürü havadan taşırsak kışı atlatabiliriz. Şimdi geri adım atmak için hiçbir neden yok.`,
        d: `Ton başına insanları hayatta tutmaya en çok katkıyı yiyecek sağlar. Kömürü kıs, yiyeceğe öncelik ver.`
      },
      flawWhy: `Laplace yalnızca yiyeceklerdeki kaloriyi karşılaştırdı. Kömür kesilirse elektrik, su, kanalizasyon ve fabrikalar da durur ve şehrin tüm yaşamı çöker.`,
      opt: [
        { l: `Yiyeceğe öncelik ver, kömürü asgaride tut`, d: `Kimsenin aç kalmamasını sağla. Halktan soğuğa katlanmasını iste.`,
          ok: `Yiyecek yeterliydi. Ama elektrik kesintileri arttı, fabrikalar durdu ve daha çok kişi işini kaybetti.`,
          ng: `Santrallerin kömürü neredeyse tükendi; hastaneler ve su şebekesi bile durma noktasına geldi.`,
          tl: `Kömür seferleri kısılıyor. Elektrik kesiliyor; fabrikalar ve hastaneler kış soğuğunda zor durumda.` },
        { l: `Daha fazla uçak ekle, önceliği kömüre ver`, d: `Washington'dan daha da fazla C-54 iste. Kargonun çoğunu kömüre ayır, evlere elektriği günde birkaç saatle sınırla. Yeni havaalanını bir an önce tamamlat.`,
          ok: `Tegel'deki yeni havaalanı hizmete girdi. Evlerde günde yalnızca birkaç saat elektrik vardı ama insanlar soğuğa katlandı ve kışı atlatmaya başladı.`,
          ng: `Sisli günler sürdü ve taşınan tonaj planın gerisinde kaldı. İnsanlar karanlık, soğuk bir kış geçiriyor.` },
        { l: `Sovyet koşullarını kabul et, kış için yolları yeniden açtır`, d: `Batı Berlin'de Sovyet bölgesinin parasına izin ver ve yolları yeniden açtır.`,
          ok: `Kamyonlar yeniden işlemeye başladı. Ama Batı Berlin'in ekonomisi Sovyetlerin eline kayıyor.`,
          ng: `Yollar ancak azıcık açıldı ve Sovyetler trafiği sıkı biçimde kısıtladı. Halk Batı'nın kendisine ihanet ettiğini hissetti.`,
          tl: `Batı Sovyet koşullarını kabul ediyor. Sovyet bölgesinin parası Batı Berlin'e yayılıyor.` }
      ],
      hist: `Kış boyunca hava köprüsünün taşıdığı yükün çoğu kömürdü. Evlere elektrik günde birkaç saatle sınırlandı ve insanlar pek az ısınarak soğuğa katlandı. Tegel'de yurttaşlar elleriyle yeni bir havaalanı yaptı ve yaklaşık üç ayda hazır hale getirdi. Truman yönetimi daha da fazla C-54'ü onayladı. Batı Berlinlilerin yalnızca küçük bir bölümü Doğu'da erzak için kayıt yaptırdı.`,
      lesson: `Ayakta tutman gereken, tek tek rakamlar değil, günlük yaşamın bütün düzenidir. Önce durduğunda her şeyi çökertecek parçayı bul.`,
      histTl: `Kömüre öncelik verdi ve Tegel'de yeni bir havaalanı yaptırdı`
    },
    {
      clock: `Nisan 1949`,
      title: `Ablukanın Sonu`,
      sit: `Bahara gelindiğinde hava köprüsü günde ortalama yaklaşık 8.000 ton taşıyor. 16 Nisan'da tek günde yaklaşık 13.000 ton taşıdı. Batı, Sovyet bölgesine gidecek malları durduran karşı ablukayı da sürdürüyor. Birleşmiş Milletler'de Sovyet temsilcisi ablukanın kaldırılabileceğini ima etmeye başladı. Bazıları Sovyetlerin, Batı'nın Batı Almanya devleti planlarından vazgeçmesini isteyeceğini düşünüyor.`,
      rep: [
        { f: `Dışişleri Bakanlığı`, t: `Görünüşe göre Sovyetler ablukayı kaldırmak karşılığında yalnızca dört dışişleri bakanının toplanmasını istiyor.` },
        { f: `Washington'dan Üst Düzey Yetkili`, t: `Batı Almanya devletinin kuruluşunu durdurmazsak Sovyetler ablukayı asla kaldırmaz.`, why: `Sonunda Sovyetler, Batı Almanya'nın kuruluşu durdurulmadan ablukayı kaldırdı. Anlaşmaya göre iki taraf da ablukalarını kaldıracak ve dışişleri bakanları toplanacaktı.` },
        { f: `Hava Kuvvetleri`, t: `Abluka kaldırılsa bile kara yollarının hemen normal işleyeceğinin garantisi yok.` }
      ],
      inv: `Diplomatik kanallardan Sovyetlerin nabzını yoklattın. Temsilcileri, ablukanın kaldırılması için Batı Almanya devletinden vazgeçilmesini şart koşuyor gibi görünmüyor.`,
      adv: {
        c: `Önce savaş riskini ortadan kaldırmak gerekir. Gerekirse Batı Almanya devletini ertele ve ablukanın bitmesini güvenceye al.`,
        a: `Hava köprüsü kazanıyor. Pazarlık etmemize gerek yok. Ablukanın çökmesini bekle, yeter.`,
        d: `Pazarlık etmekle az şey kaybedilir. Ama yolların yeniden kapanması ihtimaline karşı hava köprüsünü bir süre sürdürmek en iyisidir.`
      },
      flawWhy: `Minerva “devlet durdurulmazsa abluka kalkmaz” raporuna güvendi. Oysa abluka çok daha küçük bir tavizle sona erdi.`,
      opt: [
        { l: `Ablukayı bitirmek için Batı Almanya devletini ertele`, d: `Gerekirse büyük bir taviz ver ama ablukanın mutlaka bitmesini sağla.`,
          ok: `Abluka kaldırıldı. Ama Batı Almanlar bunu Batı'nın baskıya boyun eğmesi olarak gördü.`,
          ng: `Tavizi gören Sovyetler yeni bir talep öne sürdü. Görüşmeler uzadı.`,
          tl: `Batı, Batı Almanya devletini erteliyor. Sovyetler daha fazlasını istiyor, görüşmeler uzuyor.` },
        { l: `Bakanlar toplantısına karşılık ablukayı bitir, köprüyü şimdilik sürdür`, d: `İki tarafın da ablukasını kaldırmasını ve dört dışişleri bakanının toplanmasını kabul et. Kara yollarının gerçekten işlediği görülene kadar havadan stok yapmayı sürdür.`,
          ok: `12 Mayıs'ta gece yarısını az geçe abluka kaldırıldı. Berlin'e giden ilk araçlar kontrol noktasından geçerken kalabalıklar tezahürat yaptı. Hava köprüsü stok oluşturmak için eylül sonuna kadar sürdü.`,
          ng: `Abluka kaldırıldı ama Sovyetler ufak tefek işlemlerle karayolu trafiğini yavaşlattı. Hava köprüsünü sürdürmek işe yaradı.` },
        { l: `Pazarlığı reddet, ablukanın çökmesini bekle`, d: `Hava köprüsü yeterince iyi işliyor. Onlarla orta yolda buluşmaya gerek yok.`,
          ok: `Hava köprüsü sürdü. Ama artık kimse ablukanın ne zaman biteceğini söyleyemiyordu.`,
          ng: `İtibar kaybetmek istemeyen Sovyetler tutumunu sertleştirdi. Abluka daha da uzadı.`,
          tl: `Batı pazarlığı reddediyor. Abluka ve hava köprüsü daha da uzuyor.` }
      ],
      hist: `Mayıs 1949 başında Amerika Birleşik Devletleri ile Sovyetler Birliği ablukayı sona erdirmekte anlaştı. 12 Mayıs'ta Sovyetler ablukayı, Batı da karşı ablukasını kaldırdı. Anlaşmaya göre iki abluka da sona erecek ve dört dışişleri bakanı toplanacaktı. Batı Almanya'nın kuruluşu durdurulmadı; mayıs sonunda Federal Almanya Cumhuriyeti'nin Temel Yasası ilan edildi. Hava köprüsü stok oluşturmak için eylül sonuna kadar sürdü. Clay, abluka bittikten kısa süre sonra Askeri Valilik görevinden ayrıldı.`,
      lesson: `Zafer göründüğünde, karşı tarafa kabul edebileceği bir çıkış sunmanın tam zamanıdır. Ama anlaşmaya tümüyle güvenme. Tetikte kal.`,
      histTl: `Abluka 12 Mayıs'ta kaldırıldı`
    }
  ]
};
