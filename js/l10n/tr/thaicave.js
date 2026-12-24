window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.thaicave = {
  title: `Tham Luang Mağara Kurtarması`,
  sub: `Sular Altındaki Mağarada Mahsur 13 Kişi`,
  year: `Haziran–Temmuz 2018`,
  place: `Tham Luang Mağarası, Chiang Rai Eyaleti, Tayland`,
  role: `Kurtarma operasyonu komutanı`,
  roleNote: `Chiang Rai Valisi Narongsak Osottanakorn'un yerinde`,
  meters: [`13 Can`, `Yağmur ve Hava Tükenmeden Kalan Süre`, `Kurtarıcıların Güvenliği`],
  intro: [
    `23 Haziran 2018. Kuzey Tayland'daki Chiang Rai Eyaleti. Tham Luang Mağarası, Myanmar sınırına yakın dağlarda bulunuyor.`,
    `Antrenmandan sonra Yaban Domuzları genç futbol takımından 12 çocuk ve 25 yaşındaki antrenörleri mağaraya girdi.`,
    `Onlar içerideyken şiddetli yağmur yağdı ve geçitler suyla doldu. 13 kişi artık dışarı çıkamıyordu.`,
    `Chiang Rai Valisi sensin. Girişte bırakılan bisikletler ve çantalar, hâlâ içeride olduklarının tek işareti.`
  ],
  endings: [
    { title: `13'ünün Hepsi Evinde`, text: `Son çocuklar ve antrenörleri dışarı çıktığında mağaranın önünde sevinç çığlıkları yükseldi. Dünyanın dört bir yanından gelen insanlar 13 kişiyi ailelerine kavuşturdu.` },
    { title: `Ağır Bir Bedel`, text: `Çocuklar kurtarıldı. Ama gecikmeler ve pervasız hamleler birikti ve kurtarıcılar ağır bir bedel ödedi.` },
    { title: `Ulaşılamadı`, text: `Suya ve saate yetişemedin. Kurtarma herkese ulaşamadı.` }
  ],
  epilogue: `Tarihte 12 çocuğun tamamı ve antrenörleri 8 Temmuz'dan 10 Temmuz'a kadar üç günde kurtarıldı. Mağaraya girişlerinin 18. günüydü. Aralarında Tayland Donanması SEAL'ları, pek çok ülkeden dalgıçlar, doktorlar ve gönüllülerin bulunduğu 10.000'den fazla kişinin katıldığı bildirilir. Hava tüpü ulaştırırken hayatını kaybeden Saman Kunan kahraman olarak anıldı. 2019'da, bir Tayland Donanması SEAL'ının da kurtarma sırasında kaptığı bir enfeksiyondan öldüğü bildirildi.`,
  turns: [
    {
      clock: `24 Haziran 2018`,
      title: `Sular Altındaki Giriş`,
      sit: `Arama dün gece başladı. Mağara yaklaşık 10 km uzunluğunda. Derine indikçe daralıyor ve su basmış bölümler birbirini izliyor. Yerel kurtarma ekipleri ve Tayland Donanması SEAL dalgıçları içeri girdi ama su çamurdan koyulaşmış; dalgıçlar kendi ellerini bile göremiyor. Yağmur dinmiyor ve su yükseliyor.`,
      rep: [
        { f: `Yerel Kurtarma Ekibi`, t: `Su, girişten biraz içerideki büyük bir salona ulaştı. Daha ileri gidemiyoruz.` },
        { f: `Mağarayı Bilen Kâşif`, t: `Derinlerde “Pattaya Plajı” denen yüksek bir nokta var. Oraya ulaştılarsa hayatta olabilirler.` },
        { f: `Yıllardır Orada Yaşayan Biri`, t: `Bu mevsimde yağmur uzun sürmez. Birkaç gün bekleyin, su kendiliğinden çekilir.`, why: `Kuzey Tayland'da yağmur mevsimi daha yeni başlamıştı ve yağmur aralıklarla sürüyordu. Kurtarıcılar suyun kendiliğinden çekilmesini bekleseydi arama hiç ilerlemeyecekti.` }
      ],
      inv: `Meteoroloji servisinin tahminini kontrol ettin. Yağmur mevsimi henüz yeni başlamış ve şiddetli yağışların süreceği bekleniyor.`,
      adv: {
        c: `Her şeyi tek komuta altında toplamalı ve dünyanın dört bir yanından mağara dalışı uzmanları çağırmalıyız. Fazla zorlarsak kurtarıcılar ölür.`,
        a: `Her dakika önemli. Dalgıçları elimizdeki her şeyle derinlere gönderelim.`,
        d: `Geçmiş vakalarda mağara suyu, yağmur dindikten birkaç gün sonra çekildi. Verimli seçim kaynaklarımızı koruyup su seviyesinin düşmesini beklemek.`
      },
      flawWhy: `Laplace geçmiş ortalamayı uyguladı: “yağmur dinince su çekilir.” Şu anın koşulunu, yani yağmur mevsiminin daha yeni başladığını dışarıda bıraktı.`,
      opt: [
        { l: `Suyun çekilmesini bekle`, d: `Bulanık suya insan göndermek tehlikeli. Su seviyesi düşünce aramayı ilerlet.`,
          ok: `Kurtarıcılar tehlikeden uzak tutuldu. Ama su çekilmedi ve zaman akıp gitti.`,
          ng: `Yağmur sürdü ve su daha da yükseldi. Arama başa döndü.`,
          tl: `Kurtarıcılar suyun çekilmesini bekliyor ve arama çok geri kalıyor.` },
        { l: `Komutayı birleştir, yurt içinden ve dışından uzman çağır`, d: `Mağaranın önünde bir komuta merkezi kur ve donanmayı, orduyu, eyaleti ve gönüllüleri tek plan altında topla. Tayland'dan ve yurt dışından mağara dalışı uzmanları çağır.`,
          ok: `SEAL'ların yanı sıra Tayland içinden ve dışından insanlar ve malzeme gelmeye başladı. Mağaranın önünde büyük bir komuta merkezi yükseldi.`,
          ng: `İnsanlar geldi ama ilk günlerde kimin ne yapacağı konusunda karışıklık yaşandı.` },
        { l: `Donanma dalgıçlarını bulanık suda ilerlemeye zorla`, d: `Görüş hiç olmasa da eldeki dalgıçlarla biraz daha içeri gir.`,
          ok: `Dalgıçlar santim santim derine ilerledi. Ama hızla akan suda pek çok kez ramak kala atlatıldı.`,
          ng: `Güçlü bir akıntı dalgıçları geri itti ve içlerinden biri neredeyse kayboluyordu.`,
          tl: `Dalgıçlar sel suyunda ilerlemeye zorlanıyor ve felaketin eşiğine geliyor.` }
      ],
      hist: `Vali Narongsak mağaranın önünde bir komuta merkezi kurdu ve kurtarmanın başına geçti. Tayland Donanması SEAL'ları iç mağaraya doğru daldı ve Tayland hükümeti başka ülkelerden yardım istedi. Haziran sonunda İngiliz mağara dalgıçları, bir ABD askeri kurtarma ekibi ve başkaları bölgeye geldi.`,
      lesson: `Beklemeye karar vermeden önce bekleme gerekçelerinin doğru olup olmadığını kontrol et. Krizin başında insanları ve bilgiyi tek yerde toplamak hız yaratan şeydir.`,
      histTl: `Mağarada komuta merkezi kurup yurt içinden ve dışından yardım istedi`
    },
    {
      clock: `Haziran 2018 sonu`,
      title: `Suya Karşı Savaş`,
      sit: `İngiltere'den mağara dalışı uzmanları geldi. Ama yağmur sürüyor ve dalgıçların kat edebildiği mesafe ancak azar azar artıyor. Suyu indirmenin tek yolu onu mağaradan pompalamak ve dağdan mağaraya akan yağmur suyunu azaltmak. Yukarıdaki dağda ekipler ayrıca mağaraya inebilecek bacalar arıyor.`,
      rep: [
        { f: `Tahliye Ekibi`, t: `Çok sayıda büyük pompa getirirsek su yavaş yavaş çekilir. Ama dışarı bastığımız su aşağıdaki pirinç tarlalarına akacak.` },
        { f: `Dağ Arama Ekibi`, t: `Dağda birkaç baca bulduk. Ama herhangi birinin iç mağaraya bağlanıp bağlanmadığını bilmiyoruz.` },
        { f: `Sondaj Müteahhidi`, t: `Dağın tepesinden delersek çocuklara birkaç günde ulaşabiliriz.`, why: `Çocukların nerede olduğunu henüz kimse bilmiyordu. Mağaranın üzerinde kalın bir kaya kütlesi vardı ve konumu ya da derinliği tam bilmeden delmekle onlara birkaç günde ulaşma şansı yoktu.` }
      ],
      inv: `Mağaranın harita ölçümünü dağın şekliyle karşılaştırdın. Çocukların nerede olduğunu kimse bilmediği sürece nereden delineceğine karar vermenin yolu yok.`,
      adv: {
        c: `Pompalamayı, dalışı ve aramayı hepsini aynı anda yürütelim. Su basacak aşağıdaki insanlara da durumu dikkatle anlatalım.`,
        a: `Dalış çok yavaş. İş makineleri getirin ve yukarıdan dosdoğru aşağı delin.`,
        d: `En kanıtlanmış yöntem usta dalgıçlar. En iyi seçim kaynaklarımızı dalışa ayırmak.`
      },
      flawWhy: `Ares sondaj müteahhidinin iyimserliğini kesin kabul etti. Çocukların nerede olduğunu kimse bilmezken nereden delineceğine karar vermek bile mümkün değildi.`,
      opt: [
        { l: `Pompalama, su saptırma, dalış ve baca aramasını birlikte yürüt`, d: `Mağaradan su pompala ve dağdaki su akışını değiştirerek mağaraya daha az su girmesini sağla. Dalgıçlar kılavuz halatları her seferinde biraz daha ileri döşesin. Aşağıdaki çiftçilere durumu anlat.`,
          ok: `Su yavaşça çekildi; dalgıçlar halat döşeyip daha derine ilerleyebildi. Pirinç tarlaları su altında kalan çiftçiler planı kabullendi.`,
          ng: `Pompalar çalışmayı sürdürdü ama her şiddetli yağmur suyu geri yükseltti. Yine de dalgıçlar azar azar ilerlemeye devam etti.` },
        { l: `Her şeyi dalgıçlara ayır, sonuna kadar yüklen`, d: `Pompalama ve aramadaki insanları ve malzemeyi dalışa kaydır.`,
          ok: `Dalgıçlar daha derine ulaştı. Ama su seviyesi düşmedi ve her dalış tehlikeli olmayı sürdürdü.`,
          ng: `Su yükseldi ve derindeki bir kılavuz halatın ucunda bir dalgıç neredeyse geri dönemiyordu.`,
          tl: `Tüm kaynaklar dalışa gidiyor, su yüksek kalıyor ve tehlikeli dalışlar sürüyor.` },
        { l: `Doğrudan ulaşmak için dağdan aşağı del`, d: `İş makinelerini dağa çıkar ve iç mağaraya doğru delmeye başla.`,
          ok: `Sondaj başladı. Ama çocukların nerede olduğunu hâlâ kimse bilmiyor.`,
          ng: `Delik mağaraya hiç ulaşmadı. İş makinelerini taşımak diğer çalışmaları da yavaşlattı.`,
          tl: `Çocukların nerede olduğu bilinmeden sondaj başlıyor ve zaman kaybediliyor.` }
      ],
      hist: `Kurtarma ekibi büyük pompalarla mağaradan su çekti ve su akışını değiştirmek için dağda çalıştı. İngiliz mağara dalgıçları Rick Stanton ve John Volanthen bulanık suda kılavuz halat döşeyerek derine ilerledi. Pompalanan su aşağıdaki pirinç tarlalarını bastı ve çiftçilerin bunu kabullendiği bildirilir.`,
      lesson: `Tek bir hamleye güvenemediğinde, zaman kazandıran hamleleri ilerleten hamlelerle birlikte yürüt. Bedeli ödeyenlere durumu anlatmak da operasyonun parçasıdır.`,
      histTl: `Dalgıçlar derine halat döşerken su pompalandı ve dereler saptırıldı`
    },
    {
      clock: `2 Temmuz 2018`,
      title: `Bulundular`,
      sit: `Gece iki İngiliz dalgıç, 13 kişiyi girişten yaklaşık 4 km içeride bir kaya çıkıntısının üzerinde buldu. Mağaraya girişlerinin üzerinden yaklaşık on gün geçmişti. Hepsi hayattaydı. Ama oraya giden yol su basmış bölümlerin birbirini izlediği bir güzergâh ve usta dalgıçlar bile tek yönü saatlerde gidiyor. Çocukların hiç dalış deneyimi yok ve bazıları iyi yüzücü değil.`,
      rep: [
        { f: `Sahadan Rapor`, t: `13 kişinin hepsinin sağ olduğu doğrulandı. Zayıflamışlar ama kimse tehlikede görünmüyor.` },
        { f: `Sağlık Ekibi`, t: `Önce yiyeceğe, suya ve onları sıcak tutacak bir şeye ihtiyaçları var. Yanlarında bir doktor olmalı.` },
        { f: `Mağara Havası Değerlendirmesi`, t: `Salon geniş. Hava aylarca yeter.`, why: `Sonradan kurtarıcılar gidip geldikçe salondaki oksijen azaldı. Temmuz başında yaklaşık %15'e düştüğü bildirilir.` }
      ],
      inv: `Salondaki havayı ölçmek için içeri cihaz taşıttın. Şimdilik yeterli oksijen var ama içeri giren insan sayısı arttıkça azalıyor. Kimse aylarca yeteceğini söyleyemez.`,
      adv: {
        c: `Onları aceleyle çıkarmak fazlasıyla tehlikeli. Yiyecek göndermeyi sürdürelim ve suyun çekileceği kurak mevsimi bekleyelim.`,
        a: `Nerede olduklarını biliyoruz. Bir sonraki yağmurdan önce onları hemen şimdi çıkarmalıyız.`,
        d: `Yeterli bilgimiz yok. Beklenen değeri en yüksek seçim, koşulları ölçerken hem beklemeyi hem dalışı birlikte hazırlamak.`
      },
      flawWhy: `Minerva doğru bir sezgiyle beklemeyi seçti: dalış tehlikeliydi. Ama beklemenin kendi tehlikesini gözden kaçırdı. Oksijen azalacak, yağmur suyu yükseltecekti.`,
      opt: [
        { l: `Yanlarında doktor ve ekip bırak, tüm seçenekleri birlikte hazırla`, d: `13 kişinin yanında bir donanma doktoru ve ekip üyeleri bırak. Yiyecek ve ilaç taşıt, pompalamayı ve baca aramasını sürdür, onları nasıl çıkaracağını çalış.`,
          ok: `Bir donanma doktoru ve ekip üyeleri 13 kişinin yanında kaldı. Çocuklar ile aileleri arasında mektuplar gidip gelmeye başladı ve çocuklar yeniden gülümsemeye başladı.`,
          ng: `Erzak ulaştı. Ama salona her gidiş dönüş dalgıçları yıprattı.` },
        { l: `Yağmur mevsiminin bitmesini aylarca bekle`, d: `Erzak taşımayı sürdür ve suyun kendiliğinden çekileceği kurak mevsimi bekle.`,
          ok: `Çocukların erzakı var ve sakinler. Ama salondaki oksijen yavaş yavaş azalıyor.`,
          ng: `Yağmur suyu yükseltti ve ikmal dalışları bile tehlikeli hale geldi. Oksijen azalmayı sürdürüyor.`,
          tl: `Kurtarıcılar kurak mevsimi aylarca beklemeye karar veriyor ve azalan oksijenle yarışıyor.` },
        { l: `Dalgıçlara onları hemen çıkarttır`, d: `Hazırlıkları beklemeden, bir sonraki yağmurdan önce harekete geç.`,
          ok: `İlk çocuk dışarı çıkarıldı. Ama yeterli araç ve usul yoktu; dalgıçlar sınırlarına kadar zorlandı.`,
          ng: `Hazırlıksız suya giren bir çocuk yolun ortasında donakaldı. Bir dalgıç onu geri getirmek için mücadele etti.`,
          tl: `Kurtarıcılar çocukları hazırlıksız çıkarmaya çalışıyor ve su altında tehlikeye giriyor.` }
      ],
      hist: `2 Temmuz'da İngiliz dalgıçlar John Volanthen ve Rick Stanton 13 kişiyi buldu. “Kaç kişisiniz?” “On üç.” konuşmasının görüntüleri dünyanın her yanında izlendi. Ardından bir Tayland donanma doktoru ve ekip üyeleri çocukların yanında kaldı, yiyecek ve ilaç ulaştırdı. Bekleme, dalış ve sondaj seçeneklerinin hepsi yan yana incelendi.`,
      lesson: `Onları bulmak bitiş çizgisi değildir. Tam rahatladığın anda, oksijen ve hava gibi zamanla kötüleşen koşulları ölçmeyi sürdür.`,
      histTl: `İngiliz dalgıçlar 13 kişiyi buldu. Bir doktor ve ekip yanlarında kaldı.`
    },
    {
      clock: `6 Temmuz 2018`,
      title: `Bir Ölüm`,
      sit: `Bu sabah erken saatlerde eski bir Tayland Donanması SEAL'ı olan Saman Kunan hayatını kaybetti. Mağaranın derinlerine hava tüpü taşıdıktan sonra dönüş yolunda su altında bilincini yitirdiği bildiriliyor. Usta bir dalgıcın bile bu güzergâhta canını verebileceği artık ortada. Salondaki oksijen azalmayı sürdürüyor. Tahminciler birkaç gün içinde şiddetli yağmurun yeniden geleceğini söylüyor.`,
      rep: [
        { f: `Meteoroloji Servisi`, t: `Birkaç gün içinde şiddetli yağmur bekleniyor. Gelirse su yeniden yükselecek.` },
        { f: `Sağlık Ekibi`, t: `Salondaki oksijen azalıyor. Daha fazla kalırlarsa çocukların sağlığı etkilenecek.` },
        { f: `Dalış Eğitmeni`, t: `Birkaç günlük alıştırmayla çocuklar kendi başlarına dalarak çıkabilir.`, why: `Güzergâhın bazı yerleri o kadar dardı ki dalgıçların geçmek için tüplerini vücutlarından çıkarması gerekiyordu ve görüş neredeyse hiç yoktu. Hiç dalış deneyimi olmayan çocuklar için karanlık, dar sularda saatlerce dalarken sakin kalmak son derece zordu.` }
      ],
      inv: `Dalgıçlardan güzergâhı ayrıntılı anlatmalarını istedin. Görüşün olmadığı dar, su basmış geçitler birbirini izliyor. Usta yetişkin dalgıçları bile korkuttuğunu söylüyorlar.`,
      adv: {
        c: `Saman kadar usta bir adam öldü. Çocukları o güzergâha gönderemeyiz. Bekleyelim.`,
        a: `Alıştırma yaparlarsa çocuklar kendi başlarına çıkabilir. Yağmur gelmeden harekete geçmeliyiz.`,
        d: `Yağmur tahmini ile oksijen eğilimi birlikte ele alındığında, bekledikçe başarı şansı düşüyor. Onları uzmanlara taşıtmak beklenen değeri en yüksek seçenek.`
      },
      flawWhy: `Ares yağmurdan önce harekete geçmek gerektiğinde haklıydı. Ama çocukların kendi başlarına dalarak çıkmasının tehlikesini gözden kaçırdı.`,
      opt: [
        { l: `Yağmur mevsimi bitene kadar bekle`, d: `Erzak ve oksijen taşımayı sürdür ve suyun çekilmesini bekle.`,
          ok: `Çocuklar dayanıyor. Ama yağmur yaklaşıyor ve oksijen taşıyan dalgıçların yükü giderek artıyor.`,
          ng: `Şiddetli yağmur suyu yükseltti. Salona giden yol daha da zorlaştı ve oksijen azalmayı sürdürüyor.`,
          tl: `Kurtarıcılar beklemeye karar veriyor ama yağmur suyu yükseltiyor ve oksijen azalmayı sürdürüyor.` },
        { l: `Her çocuğu usta dalgıçların çıkarmasını planla`, d: `Yağmur gelmeden, her çocukla bir dalgıç gitsin ve onu sudan taşıyarak geçirsin. Güzergâha kılavuz halatlar ve tüpler yerleştir, kilit noktalara insan koy.`,
          ok: `Kurtarmayı başlatma kararı verildi. Dalgıçlar güzergâhtaki kilit noktalara tüp ve insan yerleştirmeye başladı.`,
          ng: `Plan hazırlandı. Ama dalgıçlar arasında bile herkesin başaramayabileceğinden korkanlar vardı.` },
        { l: `Çocukları birkaç gün eğit, kendi başlarına dalarak çıksınlar`, d: `Onlara dalışın temellerini öğret ve önlerinde ve arkalarında dalgıçlarla çocuklar kendileri dalarak çıksın.`,
          ok: `Çocukların bazıları dalmayı öğrendi. Ama dar geçitlerle karşılaşınca pek çoğu korkudan donakaldı.`,
          ng: `Eğitim sırasında bir çocuk paniğe kapıldı ve maskesini neredeyse çekip çıkaracaktı. Plan durdu.`,
          tl: `Kısa bir eğitimden sonra çocuklar kendi başlarına dalarak çıkmaya çalışıyor ve su altında tehlikeye giriyor.` }
      ],
      hist: `Saman Kunan'ın ölümü Tayland'a ve dünyaya derin bir üzüntü yaşattı. Yağmur tahminini ve azalan oksijeni tartan kurtarma komutanlığı, çocukları dalgıçların çıkarmasına karar verdi. Kurtarma 8 Temmuz'da başladı.`,
      lesson: `Değerli bir can kaybı, bir operasyonun gerçek tehlikesini gösterir. Yas içinde bile beklemenin tehlikesi ile harekete geçmenin tehlikesini soğukkanlılıkla karşılaştır.`,
      histTl: `Saman Kunan görev başında öldü. Dalışla kurtarma kararı alındı.`
    },
    {
      clock: `7 Temmuz 2018`,
      title: `Uykudayken Taşımak`,
      sit: `Aynı zamanda deneyimli bir mağara dalgıcı olan Avustralyalı anestezi uzmanı Richard Harris, mağaranın derinindeki çocukları muayene etti. Karanlık, dar suda bir çocuk paniğe kapılırsa ona eşlik eden dalgıç da tehlikeye girer. Dr. Harris ve diğerlerinin bulduğu plan, çocukları anesteziyle uyutmak, yüzün tamamını kaplayan maskeler takmak ve dalgıçlara taşıtarak çıkarmaktı. Bu daha önce hiç yapılmamıştı.`,
      rep: [
        { f: `Sağlık Ekibi`, t: `Uyuyorlarsa panik olmaz. Ama su altında solunumları zayıflayabilir ve yol boyunca ek ilaç verilmesi gerekecek.` },
        { f: `Donanma SEAL'ları`, t: `Taylandlı ekip üyeleri, çocukları dalgıçlardan devralmak için güzergâh üzerindeki noktalarda hazır.` },
        { f: `Mağara Dışından Sesler`, t: `Çocuklar sakin. Anestezi olmadan da, yanlarında biri olursa paniğe kapılmazlar.`, why: `Salonda sakin olmak başka bir şeydi. Görüşün olmadığı dar sularda saatlerce taşınmak bambaşka bir şeydi. Su altında maskeyi çıkarmak ölümcül olabilirdi.` }
      ],
      inv: `Dalgıçlara danıştın. Dar yerlerde geçebilmek için tüplerini önlerinde itmek zorunda kalıyorlar. Orada bir çocuk paniğe kapılırsa eşlik eden dalgıç bile onu tutamaz.`,
      adv: {
        c: `Daha önce hiç yapılmadı ama panik tehlikesini ortadan kaldırmanın tek yolu bu. Her gün birkaçını taşıyalım ve fazla zorlamayalım.`,
        a: `Yağmur neredeyse kapıda. Herkesi bir günde çıkaralım.`,
        d: `Anestezi solunumun durması tehlikesini taşır. İlaçsız bir yöntemde komplikasyon ihtimali daha düşük olmalı.`
      },
      flawWhy: `Laplace yalnızca anesteziden doğacak komplikasyon ihtimalini saydı. Görüşün olmadığı suda bir çocuğun paniğe kapılma tehlikesini hesaba katmadı.`,
      opt: [
        { l: `Anestezisiz, dalgıçlar eşliğinde çıkar`, d: `Çocuklar uyanık kalsın, dalgıçlar onları ellerinden tutup sudan geçirsin.`,
          ok: `İlk çocuk dışarı çıktı. Ama dar bir yerde paniğe kapılıp çırpındı ve dalgıç da neredeyse tehlikeye giriyordu.`,
          ng: `Bir çocuk dar bir geçitte paniğe kapıldı. Eşlik eden dalgıç onu tutmakta zorlandı ve güçlükle geri dönebildi.`,
          tl: `Çocuklar anestezisiz çıkarılıyor ve biri dar bir geçitte paniğe kapılıyor.` },
        { l: `Uyut, her gün birkaçını dalgıçlara taşıt`, d: `Çocukları uyut, tam yüz maskesi tak ve usta dalgıçlara taşıt. Güzergâhtaki kilit noktalara insan yerleştir ve fazla zorlamadan her gün birkaçını çıkar.`,
          ok: `8 Temmuz'da dört, 9 Temmuz'da dört ve 10 Temmuz'da son dört çocuk ile antrenör çıktı. 13 kişinin hepsi kurtarıldı ve son olarak dalgıçlar ile doktorlar da mağaradan çıktı.`,
          ng: `Zaman zaman çocukları taşımak planlanandan uzun sürdü. Yine de birer birer dışarı çıkarıldılar.` },
        { l: `Herkesi tek günde taşıyarak çıkar`, d: `Yağmur gelmeden her dalgıcı işe koş ve 13 kişinin hepsini bir defada çıkar.`,
          ok: `Herkes bir günde dışarıdaydı. Ama dalgıçlar bitkin düştü ve pek çok kez ramak kala atlatıldı.`,
          ng: `Aralıksız dalan bir dalgıç yolun ortasında rahatsızlandı ve taşıdığı çocukla birlikte mahsur kaldı.`,
          tl: `Kurtarıcılar herkesi bir günde çıkarmaya çalışıyor ve bitkin dalgıçlar kaza riskini artırıyor.` }
      ],
      hist: `Dr. Harris'in önerisiyle çocuklar anesteziyle uyutuldu ve dalgıçlar tarafından taşınarak çıkarıldı. Kurtarma üç güne bölündü: 8 Temmuz'da dört çocuk, 9 Temmuz'da dört çocuk, 10 Temmuz'da da son dört çocuk ile antrenör. Çocukların yanında kalan donanma doktoru ve ekip üyeleri de en son güvenle çıktı.`,
      lesson: `Benzeri olmayan bir plan bile diğer planların tehlikeleriyle tartılmalıdır. En büyük tehlikeyi ortadan kaldıran yöntem en güvenlisi olabilir.`,
      histTl: `Anesteziyle taşınarak çıkarıldılar. 13 kişinin hepsi üç günde kurtarıldı.`
    }
  ]
};
