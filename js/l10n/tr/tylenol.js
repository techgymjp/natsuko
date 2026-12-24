window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tylenol = {
  title: `Tylenol Zehirlenmeleri`,
  sub: `31 Milyon Şişelik Karar`,
  year: `Eylül–Kasım 1982`,
  place: `Johnson & Johnson Genel Merkezi, New Brunswick, New Jersey`,
  role: `Johnson & Johnson Yönetim Kurulu Başkanı`,
  roleNote: `James Burke'ün yerinde`,
  meters: [`Tüketici Güvenliği`, `Kamu Güveni`, `Şirketin Ayakta Kalması`],
  intro: [
    `1982. Ağrı kesici Tylenol, Amerikan evlerinde en yaygın kullanılan ilaçlardan biri.`,
    `Pazarının üçte birinden fazlasını elinde tutuyor ve şirket kârının temel direklerinden biri.`,
    `Şirketin, kurucu aileden bir üyenin kaleme aldığı “İlkelerimiz” (Our Credo) adlı bir belgesi var. Belgede sayılan ilk sorumluluk, şirketin ürünlerini kullanan insanlara karşı.`,
    `Yönetim kurulu başkanı sensin. Chicago bölgesinden az önce inanılmaz bir haber geldi.`
  ],
  endings: [
    { title: `Güven Geri Kazanıldı`, text: `Tylenol raflara döndü ve müşteriler geri geldi. Krizi ele alış biçimin, kamuoyunun şirkete güvenini derinleştirdi.` },
    { title: `Zedelenen Bir İsim`, text: `Şirket ayakta kaldı. Ama tüketiciler tereddüdünü uzun süre unutmadı.` },
    { title: `Güven Çöktü`, text: `Tylenol adı, yok olup gidene kadar zehirle birlikte anıldı.` }
  ],
  epilogue: `Tarihte, Eylül 1982 sonunda başlayan birkaç gün içinde Chicago bölgesinde yedi kişi, siyanür katılmış Tylenol kapsülleri aldıktan sonra hayatını kaybetti. Şirket ülke genelinde yaklaşık 31 milyon şişeyi geri çağırdı; bildirilen maliyet yaklaşık 100 milyon dolardı. Kasım ayında Tylenol'ü üç mühürlü yeni ambalajla yeniden piyasaya sürdü ve pazar payı yaklaşık bir yıl içinde güçlü biçimde toparlandı. Olay, kurcalamaya dayanıklı ambalajı sektör standardı haline getirdi ve ardından ürün kurcalamaya karşı bir federal yasa çıktı. 1986'da yeni bir kurcalama olayı yaşanınca şirket kapsül satışını tümüyle durdurdu. 1982 zehirlenmelerinin sorumlusu hiçbir zaman bulunamadı.`,
  turns: [
    {
      clock: `30 Eylül 1982`,
      title: `İlk Rapor`,
      sit: `Son iki gün kadar içinde Chicago yakınlarında birkaç kişi aniden öldü. Aralarında 12 yaşında bir kız çocuğu ve aynı aileden üç kişi var. Ölümleri araştıran yetkililer, kurbanların hepsinin Extra-Strength Tylenol kapsülleri aldığını fark etti. Kapsüllerde siyanür bulunduğu bildiriliyor. Gazeteciler aramayı bırakmıyor.`,
      rep: [
        { f: `Halkla İlişkiler`, t: `Söz konusu kapsüller aynı parti numarasından geliyor gibi görünüyor. Ülkenin dört bir yanındaki televizyon kanalları haberi vermeye başladı.` },
        { f: `Satış`, t: `Bu ölümlere Tylenol'ün yol açtığı kesinleşmiş değil. Büyük olasılıkla sadece bir tesadüf. Gürültü koparmak yalnızca satışlara zarar verir.`, why: `Kurbanların yanındaki şişelerde siyanür içeren kapsüller bulunmuştu. Bunu tesadüfle açıklamak için artık çok geçti.` },
        { f: `Tıbbi İşler`, t: `Az miktarda siyanür bile dakikalar içinde öldürebilir. İnsanlar evlerindeki şişelerden şimdi alırsa daha fazlası ölecek.` }
      ],
      inv: `Chicago'daki yetkililerle doğrudan görüştün. Kurbanların ilaç aldığı şişelerde siyanür içeren kapsüller bulunmuş. Bu bir tesadüf değil.`,
      adv: {
        c: `Nedeni bilmesek bile insanlar ölüyor. Önce herkese ilacı kullanmayı bırakmalarını söyle ve o partiyi geri çağır.`,
        a: `İlk hamleyi biz yapalım. Şirket kendi uyarısını yayımlarsa hikâyeyi biz yönetiriz.`,
        d: `Bu ilaç yılda on milyonlarca şişe satıyor. İstatistiksel olarak birkaç ölüm pekâlâ tesadüf olabilir. Gerçekler kesinleşene kadar beklemeliyiz.`
      },
      flawWhy: `Laplace olasılığı toplam satış üzerinden hesapladı. Bu vakayı farklı kılan şeyi dışarıda bıraktı: kurbanlar aynı bölgede aynı ürünü kullanmıştı.`,
      opt: [
        { l: `Uyarı yayımla ve partiyi geri çağır`, d: `Bir kriz ekibi kur. Tüketicilere ürünü kullanmayı bırakmalarını söyle, ilgili partiyi geri çağır ve televizyon reklamlarını yayından kaldır.`,
          ok: `Şirket kendi uyarısını yayımladı ve sorular için bir telefon hattı açtı. Basın, şirketin hiçbir şey saklamadığını yazdı.`,
          ng: `Uyarı yayımlandı ama bilgiler karışıktı ve pek çok yerde mağazalarda kargaşa yaşandı.` },
        { l: `Gerçekler kesinleşene kadar bir şey söyleme`, d: `Resmi soruşturmayı bekle ve o zamana kadar yalnızca “inceleniyor” diye yanıt ver.`,
          ok: `Soruşturma ilerledi. Ama şişeler bu süre boyunca insanların evlerindeki raflarda kaldı.`,
          ng: `Sessizlik, şirketin bir şeyler sakladığına işaret sayıldı. Tüketiciler tedirgin kaldı ve söylentiler yayıldı.`,
          tl: `Şirket sessiz kalıyor, evlerdeki şişeler geri toplanmıyor.` },
        { l: `“Üründe hiçbir sorun yok” diye açıkla`, d: `Fabrikalardaki kalite kontrolün kusursuz olduğunu vurgula ve satış kaybını sınırla.`,
          ok: `Satışlar bir süre dayandı. Ama sonraki haberler açıklamayı aceleci diye eleştirdi.`,
          ng: `Açıklamanın hemen ardından yeni bir kurban haberi geldi. Şirketin sözü tüm inandırıcılığını yitirdi.`,
          tl: `Şirket ürünün güvenli olduğunu söylüyor. Hemen ardından yeni bir kurban bildiriliyor.` }
      ],
      hist: `Burke şirket içinde bir kriz ekibi kurdu. Şirket tüketicilere ürünü kullanmayı bırakmalarını söyledi, ilgili partiyi geri çağırdı ve Tylenol reklamlarını yayından kaldırdı. Basının ve yetkililerin sorularını da yanıtladı.`,
      lesson: `Nedeni henüz bilmiyorsan önce zararın yayılmasına yol açan kanalları kapat. Bazı durumlar önce doğrulayıp sonra harekete geçmene izin vermez.`,
      histTl: `Uyarı yayımladı, partiyi geri çağırdı ve reklamları durdurdu`
    },
    {
      clock: `Ekim 1982 başı`,
      title: `Fabrika mı, Mağaza mı?`,
      sit: `Can kaybı yediye ulaştı. İçinde zehirli kapsül bulunan şişelerin hepsi Chicago çevresindeki mağazalarda satılmış. En büyük soru, zehrin nerede karıştığı. Fabrikada olduysa ülkenin her yanındaki şişeler tehlikede. Şişeler mağazalara ulaştıktan sonra olduysa, biri onları satın alıp zehir kattı ve rafa geri koydu. Bir basın toplantısı yaklaşıyor.`,
      rep: [
        { f: `Üretim`, t: `Zehirli şişeler arasında, biri Pennsylvania'da biri Teksas'ta olmak üzere iki ayrı fabrikada üretilenler var.` },
        { f: `Fabrika Müdürü`, t: `Fabrikalarımızda hiç siyanür yok. Basın toplantısında zehrin fabrika dışında karıştığını kesin bir dille söyleyebilirsiniz.`, why: `Aslında fabrikadaki bir kalite kontrol laboratuvarında az miktarda siyanür kullanılıyordu. Üretimden uzak tutuluyordu ama “hiç siyanür yok” iddiası yanlıştı ve şirket bunu sonradan düzeltmek zorunda kaldı.` },
        { f: `Dış Hukuk Danışmanı`, t: `Şirketin sorumluluğu kabul ettiği biçiminde anlaşılabilecek hiçbir şey söylemeyin. Dava riski var.` }
      ],
      inv: `Fabrika envanter kayıtlarını tek tek kontrol ettirdin. Kalite kontrol laboratuvarında test amaçlı az miktarda siyanür varmış. Üretim alanından uzak tutuluyormuş.`,
      adv: {
        c: `Yalnızca bildiklerimizi söyle, hata varsa kendimiz düzeltelim. Tek bir yalan bile bulunursa söylediğimiz her sözden şüphe edilir.`,
        a: `Fabrika müdürü hiç olmadığını söylüyor. Fabrikanın bununla ilgisi olmadığını güçlü bir dille açıkla ve şirketin adını koru.`,
        d: `Dava riskini en aza indirmek için akılcı seçim daha az konuşmaktır. Soruşturma bitene kadar sessiz kalmalıyız.`
      },
      flawWhy: `Ares fabrika müdürünün sözlerini kontrol etmeden kullanmak istedi. “Hiç yok” sözü yanlış çıkarsa şirketin diğer bütün açıklamalarından da şüphe edilirdi.`,
      opt: [
        { l: `Fabrikanın olayla ilgisi olmadığını ilan et`, d: `Basın toplantısında kesin bir dille söyle: “Fabrikalarımızda hiç siyanür yok. Zehir dışarıda karıştı.”`,
          ok: `Basın toplantısı güçlü bir izlenim bıraktı. Ama gazeteciler fabrikanın içini kendi gözleriyle görmek istiyor.`,
          ng: `Birkaç gün sonra fabrika laboratuvarında siyanür bulunduğu haberi çıktı. Şirket yalan söylemekle suçlandı.`,
          tl: `Şirket fabrikalarında siyanür olmadığını söylüyor. Sonradan haberler, laboratuvarda bulundurulduğunu ortaya çıkarıyor.` },
        { l: `Gerçekleri açıkla, hataları kendin düzelt`, d: `Fabrikaları soruşturmacılara aç. İki fabrikanın ürünlerinin söz konusu olduğunu açıkla ve laboratuvardaki siyanürü kendin duyur.`,
          ok: `Ürünler ayrı fabrikalardan geliyordu ve kurbanlar yalnızca Chicago bölgesindeydi. Soruşturma, şişeler mağazalara ulaştıktan sonra birinin kurcaladığı yönünde ağırlık kazandı. Basın şirketin açık sözlülüğünü övdü.`,
          ng: `Laboratuvar haberi bir süre şüphe uyandırdı. Ama şirket bunu ilk kendisi açıkladığı için derin bir güvensizliğe dönüşmedi.` },
        { l: `Sonuçlar gelene kadar sessiz kal`, d: `Davalara hazırlan ve basın toplantılarını asgaride tut.`,
          ok: `Hukuki bir hata yapılmadı. Ama basın şirketin ortalarda görünmediğini yazmaya başladı.`,
          ng: `Sessizlik sırasında suçlunun fabrikanın kendisi olduğu söylentisi yayıldı.`,
          tl: `Şirket basından kaçıyor ve fabrikada bir kaza olduğu söylentisi yayılıyor.` }
      ],
      hist: `Şirket soruşturmayla iş birliği yaptı. Zehirli şişeler ayrı fabrikalarda üretilmişti ve kurbanlar Chicago çevresinde yoğunlaşmıştı. Bu, şişeler mağazalara ulaştıktan sonra birinin onları kurcaladığına işaret ediyordu. Şirketin ilk açıklamasını düzelttiği ve bir fabrika laboratuvarında az miktarda siyanür bulunduğunu kendiliğinden açıkladığı bildirilir.`,
      lesson: `Bir krizin ortasında güven kazanmakta doğruluk hızdan daha önemlidir. Bir hata bulduğunda, başkası göstermeden kendin düzelt.`,
      histTl: `Fabrikaları soruşturmacılara açtı ve kendi hatasını düzeltti`
    },
    {
      clock: `5 Ekim 1982`,
      title: `Ülke Çapında Geri Çağırma`,
      sit: `Kurcalama büyük olasılıkla mağazalarda yapıldı. Kurbanların hepsi Chicago bölgesindeydi. Ama Kaliforniya'da Tylenol'ün kurcalandığı, taklit olduğu anlaşılan bir vaka bildirildi. Kapsülleri ülkedeki tüm mağazalardan toplamak yaklaşık 31 milyon şişe ve 100 milyon dolar mertebesinde bir maliyet demek. Bazı yetkililerin, zehirleyene kazandığını hissettireceği gerekçesiyle ülke çapında geri çağırmaya temkinli baktığı bildiriliyor.`,
      rep: [
        { f: `Finans`, t: `Ülke çapında geri çağırma şirketin yıllık kârından büyük bir lokma koparır. Tek bölgeyle sınırlarsak kayıp bunun çok küçük bir bölümü olur.` },
        { f: `Kamu İlişkileri`, t: `Ülke çapında geri çağırma aşırı bir tepki. Aynı şeyin Chicago dışında yaşanma ihtimali neredeyse hiç yok.`, why: `Chicago dışında taklit olduğu anlaşılan bir vaka çoktan bildirilmişti. Yöntem haberlerden öğrenildikten sonra bu her mağazada yaşanabilirdi.` },
        { f: `Tüketici Hattı`, t: `Ülkenin her yanından, evdeki şişelerin güvenli olup olmadığını soran aramalar yağıyor. Pek çok kişi kapsüllerini tabletlerle değiştirmek istiyor.` }
      ],
      inv: `Ülkenin her yanından raporlar toplattın. Kaliforniya vakası taklit gibi görünüyor ve yöntem haberlerden yaygın biçimde biliniyor. Chicago dışındaki yerlerin güvenli olduğunu söylemek için hiçbir dayanak yok.`,
      adv: {
        c: `Yetkililer de temkinli. Yalnızca kurbanların olduğu Chicago bölgesinde geri çağıralım, başka yerlerde uyarıları sürdürelim.`,
        a: `Ülke çapında geri çağır ve kapsülleri tabletlerle değiştirme sözü ver. Yarım bir önlem bize daha da fazla güven kaybettirir.`,
        d: `Tüm kurbanlar Chicago bölgesindeydi. Maliyet ve fayda açısından bölgesel geri çağırma en uygunudur.`
      },
      flawWhy: `Minerva yetkililerin temkinine uymayı dikkatli seçim sandı. Taklitçiler ortaya çıkarken evlerdeki şişeler artık en büyük tehlikeydi.`,
      opt: [
        { l: `Kapsülleri ülke çapında geri çağır`, d: `Tylenol kapsüllerini ülkedeki tüm mağazalardan topla. İnsanlardan evdeki kapsülleri ücretsiz olarak tabletlerle değiştirmelerini iste.`,
          ok: `Yaklaşık 31 milyon şişe geri çağrıldı. Kayıp çok büyüktü ama şirketin tüketicileri önce tuttuğu görüldü.`,
          ng: `Geri çağırma beklenenden pahalıya patladı ve hisse fiyatı düştü. Yine de tüketiciler güvende kaldı.` },
        { l: `Yalnızca Chicago bölgesinde geri çağır`, d: `Ürünü etkilenen bölgedeki mağazalardan topla, başka yerlerde uyarıları sürdür.`,
          ok: `Kayıp sınırlı kaldı. Ama diğer bölgelerdeki tüketiciler mağazalardaki şişelere kaygıyla bakıyor.`,
          ng: `Başka bir eyalette kurcalama saptandı. Şirkete neden ülke çapında geri çağırmadığı sert biçimde soruldu.`,
          tl: `Geri çağırma Chicago bölgesiyle sınırlanıyor. Başka bir eyalette kurcalama saptanıyor.` },
        { l: `Geri çağırma; uyarı ve denetime güven`, d: `Mağazalardaki denetimleri artır ve tüketicilere şişelerine dikkatle bakmalarını söyle.`,
          ok: `Neyse ki yeni kurban olmadı. Ama şirketin tutumu ağır eleştiri aldı.`,
          ng: `Bir şişe mağaza denetimlerinden kaçtı ve ardından yeni bir zarar yaşandı.`,
          tl: `Geri çağırma yok, yalnızca mağaza denetimi. Yeni bir zarar yaşanıyor.` }
      ],
      hist: `Şirket 5 Ekim dolaylarında Tylenol kapsüllerini ülke çapında geri çağırmaya karar verdi. Geri çağırmanın yaklaşık 31 milyon şişeyi kapsadığı ve maliyetinin yaklaşık 100 milyon dolar olduğu bildirilir. Şirket insanlardan evdeki kapsülleri tabletlerle değiştirmelerini istedi.`,
      lesson: `Canları maliyetlerle tartarken, en kötü durumda neyi kaybedeceğini karşılaştır. Taklitçilerin ortaya çıkabileceği bir krizde, risk altındaki tek yer zararın yaşandığı bölge değildir.`,
      histTl: `Ülke çapında yaklaşık 31 milyon şişe kapsülü geri çağırdı`
    },
    {
      clock: `Ekim 1982 ortası`,
      title: `Markadan Vazgeçmek mi?`,
      sit: `Geri çağırma tamamlandı. Ama Tylenol'ün pazar payının üçte birden fazlayken yüzde 10'un altına düştüğü bildiriliyor. Reklam dünyasında pek çok kişi bu ismin bir daha asla satmayacağını söylüyor. Yeni bir isimle sıfırdan mı başlayacaksın, yoksa Tylenol olarak mı döneceksin? Zehirleyen hâlâ yakalanmadı.`,
      rep: [
        { f: `Reklam Ajansı`, t: `Zehirle anılan bir isim asla toparlanmaz. Yeni bir isimle sıfırdan başlamalısınız.`, why: `Şirketin araştırması, pek çok tüketicinin şirketi suçlamadığını, çoğunun da ürün güvenli hale gelince geri döneceğini söylediğini gösteriyordu. Nitekim Tylenol, adını değiştirmeden payının büyük bölümünü geri kazandı.` },
        { f: `Pazar Araştırması`, t: `Tüketicilerin çoğu şirketi mağdur olarak görüyor. Pek çoğu güvenlik kanıtlanınca geri döneceğini söylüyor.` },
        { f: `Halkla İlişkiler`, t: `Televizyon haber programları bizzat yönetim kurulu başkanının çıkmasını istiyor.` }
      ],
      inv: `Pazar araştırmasını dikkatle inceledin. Eski kullanıcıların pek çoğu, ambalaj güvenli olunca yeniden alacağını söylüyor.`,
      adv: {
        c: `İsmi korumak kaçmadığımızı gösterir. Bizzat kamuoyunun karşısına çıkıp anlatmalısın.`,
        a: `İsmi şimdi bırakırsak zehirleyen kazanır. Cepheden geri kazanalım.`,
        d: `Markaya yönelik olumlu bakış keskin biçimde düştü. Geçmiş veriler yeni bir ismin daha hızlı toparlandığını gösteriyor.`
      },
      flawWhy: `Laplace yalnızca olumlu bakıştaki düşüşe baktı. Tüketicilerin şirketi suçlu değil mağdur olarak gördüğünü gösteren araştırmayı dışarıda bıraktı.`,
      opt: [
        { l: `Tylenol adını koru ve kamuoyu önünde konuş`, d: `Bizzat televizyona çıkıp neler olduğunu ve şirketin nasıl karşılık verdiğini anlat. İsmi koru ve güvenli bir biçimde geri döneceğine söz ver.`,
          ok: `Burke haber programlarına çıktı ve açık yüreklilikle konuştu. Tüketiciler arasında Tylenol'ün dönüşünü bekleme duygusu güçlendi.`,
          ng: `Ekrana çıkışları iyi karşılandı ama satışlar hemen geri gelmedi.` },
        { l: `Yeni bir isimle sıfırdan başla`, d: `Zehir hatırasına bağlanmış bir ismi bırak.`,
          ok: `Yeni isim karışıklık olmadan kabul gördü. Ama eski müşterilerin pek çoğu uzaklaştı.`,
          ng: `Yeni ismi kimse bilmiyordu ve geriye yalnızca şirketin kaçmak için adını değiştirdiği izlenimi kaldı.`,
          tl: `Tylenol adı bırakılıp yeni bir markaya geçiliyor.` },
        { l: `Ortalık yatışana kadar görünme`, d: `Basının ilgisinin soğumasını bekle ve zamanla sessizce geri dön.`,
          ok: `Ortalık yatıştı. Ama rakip ağrı kesiciler rafları doldurmuştu.`,
          ng: `Şirket sessiz kalırken rakipler Tylenol'ün müşterilerini aldı.`,
          tl: `Şirket sessiz kalıyor, rakip ağrı kesiciler rafları ele geçiriyor.` }
      ],
      hist: `Burke Tylenol adından vazgeçmedi. Şirketin tutumunu anlatmak için televizyon haber programlarına ve başka yayınlara çıktı. Şirketin kendi araştırması da güvenlik kanıtlanınca pek çok tüketicinin geri döneceğini gösteriyordu.`,
      lesson: `“Herkes öyle diyor” ile verilerin gösterdiği aynı şey değildir. Karar vermeden önce müşterilerin kendilerinin ne dediğine bak.`,
      histTl: `Tylenol adını korudu. Başkan bizzat televizyonda anlattı.`
    },
    {
      clock: `Kasım 1982`,
      title: `Yeniden Piyasaya Sürüş`,
      sit: `Tylenol'ü raflara geri koyma zamanı geldi. Soru, aynı yönteme bir daha asla izin vermeyecek bir biçimde geri döndürüp döndüremeyeceğin. Ambalajı kurcalamaya karşı korumalı yapmak emek ve para ister. Bu arada rakip ağrı kesiciler pay kazandı.`,
      rep: [
        { f: `Ambalaj Mühendisi`, t: `Kutu kapaklarını yapıştıralım, şişenin boynunu plastikle saralım ve ağzını folyoyla mühürleyelim. Üç mühürle her açma girişimi mutlaka iz bırakır.` },
        { f: `Satış`, t: `Tüketiciler yeni ambalaj olmasa da olayı unutmaya başladı. Hemen eski haliyle rafa koyun, satışlar geri gelir.`, why: `Tüketiciler unutmamıştı. Pek çoğu, güvenli olduğunu kendi gözleriyle göremezse satın almayacağını söylüyordu.` },
        { f: `Devlet Yetkilisi`, t: `Gıda ve İlaç Dairesi (FDA), kurcalamaya dayanıklı ambalajı zorunlu kılacak kurallar hazırlıyor.` }
      ],
      inv: `Mağazalarda alışveriş yapanlarla görüşmeler yaptırdın. Çoğu olayı hatırlıyor ve ambalaj açılıp açılmadığını göstermezse satın almayacağını söylüyor.`,
      adv: {
        c: `Güvenliği insanların gözle görebileceği bir şeye dönüştür. Üç mühür para ister ama güveni geri kazanmanın en hızlı yolu.`,
        a: `Rakipler raflarımızı alıyor. Olabildiğince çabuk eski haliyle dönmeliyiz.`,
        d: `Kuralların belirlenmesini beklemeliyiz. Tüm sektör aynı maliyeti üstlenirse rekabet dezavantajımız sıfır olur.`
      },
      flawWhy: `Ares yalnızca rafları ne kadar hızlı geri alacağına baktı. Aynı yöntem yeniden kullanılırsa şirketin neler kaybedeceğini dışarıda bıraktı.`,
      opt: [
        { l: `Üç mühürlü ambalajla yeniden piyasaya sür`, d: `Kurcalamaya dayanıklı ambalajla dön. İndirim kuponları dağıt ve satış ekibine değişiklikleri doktorlara ve eczanelere bizzat anlattır.`,
          ok: `Yeni ambalajlı Tylenol raflara döndü ve payı yaklaşık bir yıl içinde güçlü biçimde toparlandı. Açılıp açılmadığını gösteren ambalaj kısa sürede sektör standardı oldu.`,
          ng: `Ambalaj pahalıydı ve toparlanma zaman aldı. Yine de müşteriler azar azar geri döndü.` },
        { l: `Eski ambalajla hemen geri getir`, d: `Rafları geri almayı öne al.`,
          ok: `Raflar hızla geri alındı. Ama alışveriş yapan pek çok kişi şişeyi eline alıp geri bıraktı.`,
          ng: `Taklit olduğu anlaşılan yeni bir kurcalama, eski ambalajlı bir şişeyi hedef aldı.`,
          tl: `Eski ambalajla yeniden piyasaya sürülüyor. Yeni bir taklit kurcalama yaşanıyor.` },
        { l: `Devlet kurallarını bekle`, d: `Sektör standardı belirlendikten sonra, ona uyan ambalajla dön.`,
          ok: `Standarda uyan ambalajla geri döndü. Ama artık rakipleriyle aynı düzeydeydi ve geç başlamak zarar verdi.`,
          ng: `Sen beklerken rakipler paylarını sağlamlaştırdı ve Tylenol'ün raf alanı daraldı.`,
          tl: `Kuralları beklemek yeniden sürüşü geciktiriyor. Rakipler pazar payı kapıyor.` }
      ],
      hist: `Kasım 1982'de şirket Tylenol'ü üç mühürlü ambalajla yeniden piyasaya sürdü: yapıştırılmış kutu kapakları, şişe boynunu saran bir mühür ve ağzı kapatan folyo mühür. İndirim kuponları dağıttı ve satış ekibi durumu anlatmak için sağlık çalışanlarını ziyaret etti. Payının yaklaşık bir yıl içinde güçlü biçimde toparlandığı bildirilir.`,
      lesson: `Güveni geri kazanmak için güvenliği görünür kılmak, “güvenlidir” demekten daha güçlüdür.`,
      histTl: `Üç mühürlü, kurcalamaya dayanıklı ambalajla yeniden piyasaya sürdü`
    }
  ]
};
