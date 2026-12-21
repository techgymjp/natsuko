window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tmi = {
  title: `Three Mile Island Kazası`,
  sub: `Kapanması Gereken Vana`,
  year: `Mart 1979`,
  place: `Three Mile Island Nükleer Santrali, 2 No'lu Ünite, Pensilvanya, ABD`,
  role: `2 No'lu Ünite Vardiya Amiri`,
  roleNote: `Vardiyadaki operatörlerin yerindesin. Daha sonra Vali Thornburgh'un ve Nükleer Düzenleme Komisyonu'nun (NRC) yerine geçeceksin`,
  meters: [`Kalp Güvenliği`, `Halk Güvenliği`, `Bilgiye Güven`],
  intro: [
    `28 Mart 1979, saat 04.00. Pensilvanya'nın başkenti Harrisburg yakınlarında, Susquehanna Nehri'nde bir ada.`,
    `Three Mile Island santralinin 2 No'lu Ünitesi bir basınçlı su reaktörü. Ticari işletmeye geçeli yalnızca üç ay kadar oldu.`,
    `Kontrol odasında gece vardiyasının operatörleri göstergeleri izliyor.`,
    `Sen 2 No'lu Ünitenin vardiya amirisin. Sessiz gece birazdan paramparça olacak.`
  ],
  endings: [
    { title: `En Kötüsü Önlendi`, text: `Reaktör kalbi hasar gördü ama koruma binası dayandı. Kaosun ortasında bile, karar karar, santralin çevresindeki insanları korudun.` },
    { title: `Sarsılan Güven`, text: `Büyük bir salınım önlendi. Ama reaktör kalbi ağır hasar gördü; halkın korkusu ve güvensizliği yıllarca sürdü.` },
    { title: `Kontrolden Çıktı`, text: `Karar karar, reaktör kalbini ve çevredeki insanları daha da büyük bir tehlikeye attın.` }
  ],
  epilogue: `Tarihte 2 No'lu Ünitenin kalbinin yaklaşık yarısı eridi, ancak koruma binası çökmedi ve dışarı kaçan radyoaktif madde sınırlı kaldı. Başkanlık Komisyonu (Kemeny Komisyonu) dahil resmî soruşturmalar, santral çevresindeki insanların aldığı ortalama dozun çok düşük olduğu ve sağlık etkisinin, eğer varsa, çok az olacağı sonucuna vardı. Sonraki epidemiyolojik çalışmalar kazanın neden olduğu kanserlerde açık bir artış bulmadı; yine de bazı çalışmalar aksini savundu. Komisyon, en büyük sağlık etkisi olarak bölge halkının yaşadığı ağır ruhsal stresi gösterdi. Kaza; operatör eğitiminde, kontrol odası tasarımında ve acil durum planlamasında büyük değişikliklere yol açtı. 2 No'lu Ünite bir daha hiç çalışmadı.`,
  turns: [
    {
      clock: `28 Mart, saat 04.00 civarı`,
      title: `Besleme Suyu Pompaları Durdu`,
      sit: `Türbin binasındaki ana besleme suyu pompaları durdu. Buhar üreteçlerine su gitmeyince türbin devre dışı kaldı. Birincil soğutucunun basıncı yükseldi ve basınçlandırıcının üzerindeki pilot kumandalı tahliye vanası otomatik olarak açıldı. Birkaç saniye sonra reaktör otomatik olarak kapandı. Basınç düşünce tahliye vanasının kendiliğinden kapanması gerekiyor. Kontrol panelindeki gösterge ışığı “kapalı” diyor.`,
      rep: [
        { f: `Acil Besleme Suyu Sistemi`, t: `Acil besleme suyu pompaları çalıştı. Ama buhar üreteçlerine hiç su ulaşmıyor.` },
        { f: `Tahliye Vanası Çıkış Termometresi`, t: `Tahliye vanasının akış yönündeki boru hâlâ sıcak. Ama bu vana bir süredir biraz kaçırıyordu.` },
        { f: `Kontrol Paneli Gösterge Işığı`, t: `Tahliye vanası: kapalı.`, why: `Bu ışık yalnızca vanaya “kapan” komutunun gönderildiğini gösteriyordu. Vananın gerçek konumunu ölçmüyordu. Aslında vana açık kalmıştı ve birincil soğutucu dışarı akmaya devam ediyordu.` }
      ],
      inv: `Tahliye vanasının akış yönündeki sıcaklığı ve vanadan boşalanı toplayan tanktaki basıncı kontrol ettin. Sıcaklık yüksek kalıyor, düşmüyor. Tankın basıncı da yükseliyor. Vana kapanmamış olabilir.`,
      adv: {
        c: `Kapalı bir vananın ötesindeki borunun hâlâ sıcak olması beni rahatsız ediyor. Blok vanasını kapatmanın bize maliyeti çok düşük.`,
        a: `Önce kaybedilen besleme suyunu geri getirmeliyiz. Acil besleme suyunu yeniden sağlayalım.`,
        d: `Işık “kapalı” diyor. Akış yönündeki sıcaklık eski kaçakla açıklanabilir. Göstergeye güvenmek rasyonel tercih.`
      },
      flawWhy: `Laplace gösterge ışığını vananın gerçek konumunu gösteriyormuş gibi ele aldı. Işığın neyi ölçtüğünü hiç kontrol etmedi ve çelişen sıcaklığı “eski kaçak” diyerek geçiştirdi.`,
      opt: [
        { l: `Göstergeye güven, diğer sorunlarla ilgilen`, d: `Tahliye vanasının kapandığını varsay ve acil besleme suyu gibi diğer sorunlara yönel.`,
          ok: `Acil besleme suyu vanalarının kapalı bırakıldığını fark edip açtın. Buhar üreteçlerine yeniden su ulaştı. Ama tahliye vanasının kontrolü ertelendi.`,
          ng: `Sen göstergeye güvenirken birincil soğutucu açık vanadan akmaya devam etti.` },
        { l: `Akış yönündeki sıcaklığı kontrol et, tahliye vanasının blok vanasını kapat`, d: `Gösterge ile sıcaklık çelişiyor. Ne olur ne olmaz, tahliye vanasının önündeki blok vanasını kapat.`,
          ok: `Blok vanasını kapattığında basıncın düşüşü durdu. Soğutucu kaybı erkenden durduruldu.`,
          ng: `Blok vanasını kapatmak biraz zaman aldı. Yine de kaçak erkenden durduruldu.`,
          tl: `Açık kalan tahliye vanası erkenden fark edilir ve blok vanası kapatılır. Soğutucu kaybı durur.` },
        { l: `Reaktör kapandı. İzlemeye devam et`, d: `Reaktör otomatik olarak kapandı. Hiçbir şeye acele etme. Göstergeleri gözünü ayırmadan izle.`,
          ok: `Göstergeler sakin görünüyordu. Ama soğutucu bu sürenin tamamında kayboluyordu.`,
          ng: `Kontroller ertelenirken birincil soğutucu akmaya devam etti.`,
          tl: `Kontroller ertelenir ve soğutucu akmaya devam eder.` }
      ],
      hist: `Operatörler gösterge ışığına güvenip tahliye vanasının kapandığına inandı. Akış yönündeki borunun sıcak olduğunu fark ettiler ama bunu eski kaçağa bağladılar. Yaklaşık sekizinci dakikada acil besleme suyu vanalarının kapalı bırakıldığını fark edip açtılar. Tahliye vanası açık kaldı ve birincil soğutucu akmaya devam etti.`,
      lesson: `Bir göstergenin gerçekte neyi gösterdiğini bil. “Kapan komutu gönderildi” ile “kapandı” aynı şey değildir.`,
      histTl: `Gösterge ışığına güvenildi, açık kalan tahliye vanası gözden kaçtı`
    },
    {
      clock: `Saat 04.00'ü biraz geçe`,
      title: `Basınçlandırıcı Seviyesi`,
      sit: `Birincil soğutucunun basıncı düşerken acil kalp soğutma sisteminin yüksek basınçlı enjeksiyonu otomatik olarak devreye girdi. Ama basınçlandırıcı seviye göstergesi yükselmeye devam ediyor ve neredeyse dolu. Operatörler, basınçlandırıcının tamamen suyla dolmasını, yani “katı dolum” denen durumu önlemek üzere sıkı biçimde eğitildi. Katı dolum olursa basınç kontrolü kaybedilir ve borular hasar görebilir.`,
      rep: [
        { f: `Birincil Sistem Basınç Göstergesi`, t: `Basınç düşmeye devam ediyor. Daha fazla su olsaydı basıncın düşmemesi gerekirdi.` },
        { f: `Birincil Sistem Termometresi`, t: `Birincil soğutucu, bu basınçtaki kaynama noktasına yaklaşıyor.` },
        { f: `Basınçlandırıcı Seviye Göstergesi`, t: `Seviye yükselmeye devam ediyor. Birincil sistemde bol su var. Enjeksiyon kısılmazsa katı dolum olacak.`, why: `Seviye, kalbin yakınında soğutucu kaynadığı ve buhar kabarcıkları suyu basınçlandırıcıya ittiği için yükseldi. Su hâlâ açık tahliye vanasından kayboluyordu. Seviye göstergesi, kalpte gerçekte ne kadar su olduğunu göstermiyordu.` }
      ],
      inv: `Basıncı ve sıcaklığı karşılaştırdın. Birincil soğutucu bu basınçtaki kaynama noktasına yakın. Kalbin yakınında kaynama oluyor olabilir. Yükselen seviye illa daha fazla su anlamına gelmiyor.`,
      adv: {
        c: `Seviye göstergesi ile basınç göstergesi çelişiyor. Çelişki varsa kalbi soğuk tutmaktan yana olmalıyız.`,
        a: `Katı dolum olursa kontrolü kaybederiz. Eğitimde öğrendiğimiz gibi enjeksiyonu kıs.`,
        d: `İki göstergenin ortasını bulmak hatayı en aza indirir. Enjeksiyonu yarıya düşür.`
      },
      flawWhy: `Ares yalnızca korkmak üzere eğitildiği tehlikeyi gördü. Seviye göstergesi ile basınç göstergesinin ters yönlere gitmesi çelişkisini kontrol etmeden bir kenara itti.`,
      opt: [
        { l: `Katı dolumu önlemek için yüksek basınçlı enjeksiyonu kıs`, d: `Eğitimde öğrendiğin gibi, basınçlandırıcının dolmasını önlemeyi birinci öncelik yap.`,
          ok: `Basınçlandırıcı seviyesi daha yavaş yükseldi. Ama kalpteki su yavaş yavaş azalmaya devam etti.`,
          ng: `Enjeksiyon kısılınca kalbe yeterince su ulaşmadı.` },
        { l: `Yüksek basınçlı enjeksiyonu tam güçte tut`, d: `Seviye göstergesi yerine basınca ve sıcaklığa güven. Katı dolum riskini kabul et, kalbe su akmaya devam etsin.`,
          ok: `Basınçlandırıcı dolmaya yaklaştı ama kalp suyun altında kaldı.`,
          ng: `Basınçlandırıcı katı doldu ve basınç kontrolü zorlaştı. Yine de kalp soğutulmaya devam etti.`,
          tl: `Yüksek basınçlı enjeksiyon tam güçte tutulur ve kalp soğutulmaya devam eder.` },
        { l: `Enjeksiyonu yarıya indir ve izle`, d: `İki göstergeden hiçbirini gözden çıkarma. Ortasını bul.`,
          ok: `Kalpteki su daha yavaş azaldı. Ama kaçağın kendisi durdurulmadı.`,
          ng: `Kalpteki su yavaş yavaş azalmaya devam etti.`,
          tl: `Yüksek basınçlı enjeksiyon yarıya indirilir. Kalpteki su yavaş yavaş azalır.` }
      ],
      hist: `Operatörler basınçlandırıcı seviye göstergesine güvendi ve katı dolumu önlemek için yüksek basınçlı enjeksiyonu büyük ölçüde kıstı. Kalpte soğutucu azalmaya devam etti. Başkanlık Komisyonu (Kemeny Komisyonu) daha sonra bu kararı kazanın bu kadar ağırlaşmasının başlıca nedenlerinden biri olarak gösterdi. Ama komisyon sorunların yalnızca operatörlerde değil, eğitimlerinde, prosedürlerde ve göstergelerin tasarımında da olduğuna dikkat çekti.`,
      lesson: `İki gösterge birbiriyle çeliştiğinde, birini gözden çıkarmadan önce ikisini de doğru kılacak bir açıklama ara.`,
      histTl: `Basınçlandırıcı seviye göstergesine güvenildi, yüksek basınçlı enjeksiyon kısıldı`
    },
    {
      clock: `Saat 06.00 civarı`,
      title: `Alarm Seli`,
      sit: `Kaza başladığından beri kontrol odasında yüzden fazla alarm çalıyor, gösterge ışıkları yanıp sönmeye devam ediyor. Alarmları kaydeden yazıcı çok geride kaldı. Saat 05.00 ile 06.00 arasında reaktör soğutucu pompaları şiddetle sarsılmaya başladı ve operatörler onları kapattı. Reaktörün içinde ne olduğundan kimse emin değil. Saat 06.00'yı biraz geçe, bir sonraki vardiyanın amiri kontrol odasına geliyor.`,
      rep: [
        { f: `Alarm Yazıcısı`, t: `Yazıcı yetişemiyor. Şu an çıkan kayıtlar epey önceye ait.` },
        { f: `Koruma Binası`, t: `Koruma binasının içindeki basınç ve sıcaklık biraz yükseliyor.` },
        { f: `Vardiya Operatörü`, t: `Bu alarmların çoğu cihaz hatası. Prosedürlere göre tek tek temizlersek durum sakinleşir.`, why: `Alarmlar hata değildi. Soğutucunun hâlâ kaybolduğunu gösteriyorlardı. Yüzden fazla alarmın peşinde tek tek koşan ekip, bütün tabloyu gözden kaçırmıştı.` }
      ],
      inv: `Tahliye vanasının akış yönündeki sıcaklığı, yakındaki emniyet vanalarının borularındaki sıcaklıklarla karşılaştırdın. Yalnızca tahliye vanasının borusu belirgin şekilde sıcak. Vana açık.`,
      adv: {
        c: `Her alarmı tek tek, dikkatle ele almalıyız. Vanaları aceleyle oynatmak yeni sorunlar doğurabilir.`,
        a: `Pompaları yeniden çalıştır ve kalbe zorla su bas.`,
        d: `Tahliye vanasının akış yönündeki sıcaklık kazanın başından beri yüksek. Bu tek gerçek, diğer sorunların birçoğunu açıklıyor.`
      },
      flawWhy: `Minerva dikkatli olmayı prosedürleri adım adım uygulamakla karıştırdı. Yüzden fazla alarm karşısında geri çekilip her şeyi baştan gözden geçirmek, gerçekten dikkatli olan seçimdi.`,
      opt: [
        { l: `Her şeyi taze gözlere incelet, tahliye vanasının blok vanasını kapat`, d: `Yeni gelen personelden alarmlara değil, tüm göstergelere bakmalarını iste. Tahliye vanasından şüphelen ve blok vanasını kapat.`,
          ok: `Saat 06.22'de blok vanası kapatıldı. Soğutucu kaybı sonunda durdu. Ama kalp çoktan ağır hasar görmüştü.`,
          ng: `Blok vanasını kapatmak kaçağı durdurdu. Ama kalp sıcaklığı yavaş düşüyor.` },
        { l: `Alarmları prosedürlere göre tek tek ele al`, d: `Çalan her alarmı en baştan başlayarak sırayla kontrol et.`,
          ok: `Bazı alarmlar temizlendi. Ama tahliye vanası açık kaldı.`,
          ng: `Ekip alarmlarla uğraşırken kalpteki su daha da azaldı.`,
          tl: `Alarmlarla uğraşan ekip, açık kalan tahliye vanasını fark etmeden zaman kaybeder.` },
        { l: `Reaktör soğutucu pompalarını yeniden çalıştır`, d: `Kapattığın pompaları çalıştır ve kalpte su dolaştır.`,
          ok: `Pompalar bir süre su dolaştırdı. Ama kaçağın nedeni hâlâ ortada.`,
          ng: `Pompalar şiddetle sarsıldı ve onları hemen yeniden kapatmak zorunda kaldın.`,
          tl: `Neden hâlâ bilinmeden reaktör soğutucu pompaları yeniden çalıştırılır. Şiddetli sarsıntı sürer.` }
      ],
      hist: `Saat 06.22'de tahliye vanasının blok vanası kapatıldı. Bir sonraki vardiya için gelen amirlerin, tahliye vanasının açık kalmış olabileceğini fark ettiği söylenir. Kazanın başlamasının üzerinden yaklaşık iki saat yirmi dakika geçmişti. Sonraki soruşturmalar kalbin yaklaşık yarısının eridiğini ortaya koydu.`,
      lesson: `Alarmlar çok fazla olduğunda her biri bilgi olmaktan çıkıp gürültüye dönüşür. Her şeyi baştan gözden geçirecek gözleri bilinçli olarak devreye sok.`,
      histTl: `Sonraki vardiya açık kalan tahliye vanasını fark edip blok vanasını kapattı`
    },
    {
      clock: `30 Mart (Cuma), sabah`,
      title: `Hamile Kadınlar ve Çocuklar`,
      sit: `Kazanın üçüncü günü. Reaktör hâlâ soğutuluyor ama kararlı değil. Bu sabah basıncı düşürmek için bir tanktaki radyoaktif gaz dışarı tahliye edildi. Bir helikopter, tahliye bacasının tam üstünde yüksek bir radyasyon seviyesi ölçtü. Bu sayı yayıldıkça halkın tahliye edilmesi çağrıları artmaya başladı. Bundan sonra Vali Thornburgh'un yerinde karar veriyorsun.`,
      rep: [
        { f: `Eyalet Radyasyon Yetkilisi`, t: `Santralin dışında ölçülen seviyeler, bacanın tam üstündeki ölçümden çok daha düşük.` },
        { f: `NRC Uzmanı`, t: `Hamile kadınlar ve küçük çocuklar radyasyona daha duyarlı. Önlem olarak bölgeden uzaklaşmaları iyi olur.` },
        { f: `NRC Merkez Yetkilisi`, t: `Ölçüme dayanarak, santralin 10 mil (yaklaşık 16 km) çevresindeki halk tahliye edilmeli.`, why: `O ölçüm tahliye bacasının tam üstünde yapılmıştı. Santral çevresindeki insanların alacağı doz değildi. Tavsiye, sayının ne anlama geldiği tam kontrol edilmeden yapılmıştı.` }
      ],
      inv: `Eyalet yetkilileri santral çevresinde gerçekten ölçülen değerleri topladı. Santralin dışındaki seviyeler çok daha düşük. Helikopterin ölçümü tahliye bacasının tam üstünde yapılmış.`,
      adv: {
        c: `Önce en savunmasız olanları koruyalım. Bu, herkesi taşımaktan çok daha az kargaşa yaratır.`,
        a: `NRC merkezi tahliye öneriyor. Tereddüde vakit yok. Olayların önüne geçip bütün bölgeyi boşaltmalıyız.`,
        d: `Santral çevresinde ölçülen seviyeler düşük. İstatistiksel olarak tahliye sırasındaki trafik kazası riski daha büyük.`
      },
      flawWhy: `Ares “önüne geçme” telaşıyla sayının nerede ölçüldüğünü hiç kontrol etmedi. Yanlış bir öncüle dayanarak çok sayıda insanı yerinden etmek, tahliyenin kendisinin insanlara zarar verebileceği anlamına gelir.`,
      opt: [
        { l: `5 mil içindeki hamile kadınlara ve okul öncesi çocuklara ayrılmayı, 10 mil içindekilere evde kalmayı öner`, d: `Yalnızca radyasyona en duyarlı olanlardan uzaklaşmalarını iste. Diğer sakinlerden evde kalmalarını iste.`,
          ok: `Yakındaki okullar kapatıldı, barınaklar açıldı. Tavsiyenin kapsadığından çok daha fazla insan bölgeyi kendiliğinden terk etti.`,
          ng: `Tavsiye duyuruldu ama kapsamadığı insanlar da aynı anda şehri terk etmeye başladı. Yollar tıkandı, korku yayıldı.` },
        { l: `10 mil içindeki herkese tahliye emri ver`, d: `NRC merkezinin tavsiyesine uy ve bütün bölgeyi bir anda boşalt.`,
          ok: `Tahliye ilerledi. Ama dayandığı sayının bir yanlış anlama olduğu ortaya çıkınca eyalete duyulan güven sarsıldı.`,
          ng: `Yollar kilitlendi. Hastanelerden ve bakımevlerinden nakledilen bazı insanlar hastalandı.`,
          tl: `10 mili kapsayan bir tahliye emri verilir. Trafik ve kargaşa, hastanelerin ve bakımevlerinin nakledilmesini zorlaştırır.` },
        { l: `Tehlike olmadığını söyle, hiçbir tavsiye verme`, d: `Santral çevresinde ölçülen seviyeler düşük. Korkuyu körüklememek için bekle ve gör.`,
          ok: `Büyük bir kargaşa çıkmadı. Ama salınım haberlere yansıyınca kimse eyaletin açıklamalarına inanmadı.`,
          ng: `Önce salınım haberi yayıldı ve halk eyaletin sessizliğine öfkelendi.`,
          tl: `Eyalet hiçbir tavsiye vermez. Salınım sonradan ortaya çıkınca güven çöker.` }
      ],
      hist: `Vali Thornburgh, santralin 5 mil (yaklaşık 8 km) çevresindeki hamile kadınlara ve okul öncesi çocuklara bölgeden ayrılmalarını tavsiye etti ve yakındaki okullar kapatıldı. 10 mil içindeki sakinlerden evde kalmalarını istedi. Tavsiye yalnızca küçük bir grubu kapsıyordu ama yüz binden çok fazla insanın bölgeyi kendiliğinden terk ettiği söylenir.`,
      lesson: `Bir sayıyı kullanmadan önce nerede ve neyi ölçtüğünü kontrol et. Kimin korunacağını hedefleyen bir karar, herkesi yerinden eden bir karardan daha iyi koruyabilir.`,
      histTl: `Vali Thornburgh hamile kadınlara ve okul öncesi çocuklara bölgeden ayrılmayı tavsiye etti`
    },
    {
      clock: `31 Mart (Cumartesi)`,
      title: `Hidrojen Kabarcığı`,
      sit: `Reaktör kabının üst kısmında büyük bir hidrojen kabarcığı bulundu. Aşırı ısınan yakıt zarfı suyla tepkimeye girince oluştu. İlk günün öğleden sonrasında koruma binasının içinde hidrojen yandı ve basınç kısa bir süre için ani bir sıçrama yaptı. Bazı NRC uzmanları, kabarcıkta oksijen birikirse patlayabileceğinden korkuyor. Medya bu korkuyu yoğun biçimde işliyor ve santral çevresindeki kaygı doruğa ulaşmış durumda.`,
      rep: [
        { f: `Santral Mühendisleri`, t: `Basıncı ve su akışını azar azar ayarlarsak kabarcığı küçültebiliriz.` },
        { f: `Dış Araştırma Laboratuvarı`, t: `Suda çözünmüş hidrojenin oksijenle birleştiğini, dolayısıyla kabarcıkta oksijen birikmesinin olası olmadığını gösteren hesaplar var.` },
        { f: `NRC Tahmini`, t: `Kabarcıktaki oksijen artmaya devam ediyor. Birkaç gün içinde patlayabilecek bir yoğunluğa ulaşacak.`, why: `Reaktör suyunda büyük miktarda çözünmüş hidrojen vardı ve radyasyonun ürettiği oksijen bununla hızla birleşip yeniden su oluşturuyordu. Kabarcıkta oksijenin birikmesinin hiçbir yolu yoktu ve patlama tehlikesi yoktu. Birkaç gün içinde NRC de aynı sonuca vardı.` }
      ],
      inv: `Hesapları birkaç araştırma kuruluşuna kontrol ettirdin. Kabarcıkta oksijenin birikmesinin hiçbir yolu yok. Vardıkları sonuç, patlama tehlikesinin neredeyse hiç olmadığı.`,
      adv: {
        c: `Patlama ihtimaline karşı sakinleri uzaklaştırmalıyız.`,
        a: `Kabarcıktan hemen kurtulmalıyız. Ne kadar beklersek tehlike o kadar büyür.`,
        d: `Tahmine göre oksijen yoğunluğu birkaç gün içinde patlayıcı aralığa girecek. Rasyonel hamle, tahliye hazırlıklarını hızlandırmak.`
      },
      flawWhy: `Laplace'ın tahmini temel bir kimyasal gerçeği atlamıştı: Suda çözünmüş hidrojen oksijenle birleşir. Matematik doğru olsa bile yanlış bir öncül yanlış bir cevap verir.`,
      opt: [
        { l: `Hesapları kontrol ettir, kabarcığı azar azar küçült`, d: `Birkaç kuruluşun hesaplarını karşılaştır. Bu arada basıncı kademeli olarak ayarlayarak kabarcığı küçült. Bilgi için tek bir iletişim noktası tut.`,
          ok: `Sonuç geldi: Patlama tehlikesi yoktu. Birkaç gün içinde kabarcık büyük ölçüde küçüldü. 1 Nisan'da Başkan Carter santrali ziyaret etti.`,
          ng: `Kabarcık küçüldü. Ama korku giderilene kadar haberler kaygıyı yaymaya devam etti.` },
        { l: `Patlama tehlikesini duyur, 20 mil içinde tahliyeye hazırlan`, d: `Ne olur ne olmaz, en kötüsünü varsayarak hareket et.`,
          ok: `Tahliye planları hazırdı. Ama hiç tehlike olmadığı anlaşılınca duyuru yanlış alarm olarak görüldü.`,
          ng: `Duyurunun ardından 20 mil içindeki çok sayıda insan aynı anda yola çıktı. Kargaşa yayıldı.`,
          tl: `Hidrojen patlaması tehlikesi duyurulur. 20 mil içinde toplu bir tahliye başlar ve kargaşa yayılır.` },
        { l: `Basıncı hızla düşür, kabarcığı tek seferde gider`, d: `Kabarcık büyümeden basıncı sert biçimde düşürerek ondan kurtul.`,
          ok: `Kabarcık küçüldü. Ama ani basınç düşüşü kalp sıcaklığını kısa bir süre yükseltti.`,
          ng: `Ani basınç düşüşü kabarcığın genişlemesine yol açtı ve kalbin bir kısmı yeniden sudan çıktı.`,
          tl: `Ani basınç düşüşü kabarcığı genişletir ve kalp yeniden sudan çıkar.` }
      ],
      hist: `NRC'den Harold Denton sahaya geldi ve santralin ve federal hükümetin bilgileri tek bir iletişim noktasında toplandı. Birkaç kuruluşun hesapları, kabarcığın patlama tehlikesi olmadığını gösterdi. Birkaç gün içinde kabarcık büyük ölçüde küçüldü. 1 Nisan'da Başkan Carter santrali ziyaret etti.`,
      lesson: `Bir hesap ne kadar korkutucuysa, öncüllerini başkasına kontrol ettirmek o kadar önemlidir. Kontrol sürerken bilgi için tek bir iletişim noktası tut.`,
      histTl: `Hidrojen kabarcığının patlama tehlikesi taşımadığı anlaşıldı. Başkan Carter sahayı ziyaret etti.`
    }
  ]
};
