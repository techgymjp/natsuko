window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.qf32 = {
  title: `Qantas 32 Sefer Sayılı Uçuş`,
  sub: `Yaralı Bir Dev ve 469 Kişi`,
  year: `Kasım 2010`,
  place: `Qantas 32 sefer sayılı uçuşun (Airbus A380) kokpiti`,
  role: `Kaptan Pilot`,
  roleNote: `Kaptan Richard de Crespigny'nin yerinde`,
  meters: [`Uçağın Güvenlik Payı`, `Kokpitte Ekip Çalışması`, `Yolcu Güvenliği ve Sükûneti`],
  intro: [
    `4 Kasım 2010 sabahı. Changi Havalimanı, Singapur.`,
    `Londra'dan Sidney'e giden Qantas 32 sefer sayılı uçuş Singapur'dan havalanıyor. Uçak, dünyanın en büyük yolcu jeti Airbus A380.`,
    `Uçakta 469 yolcu ve mürettebat var. Kokpitte, rutin bir kontrol için uçakta bulunan kaptanlarla birlikte beş pilot oturuyor.`,
    `Kaptan pilot sensin. Tırmanışın birkaçıncı dakikasında sol kanat tarafından iki şiddetli patlama sesi geliyor.`
  ],
  endings: [
    { title: `469 Kişinin Hepsi Güvende`, text: `Tüm yolcular ve mürettebat uçaktan kendi ayaklarıyla indi. Art arda alınan soğukkanlı kararlar yaralı devi yere indirdi.` },
    { title: `Hırpalanmış Bir İniş`, text: `Her can kurtuldu. Ama tereddütler güvenlik paylarını yedi ve işler geri dönüşü olmayan noktaya yaklaştı.` },
    { title: `Hiç Pay Kalmadı`, text: `Karar karar, elinde kalan payları tükettin. Uçak ve yolcuları felaketin eşiğine geldi.` }
  ],
  epilogue: `Tarihte 32 sefer sayılı uçuş kalkıştan yaklaşık iki saat sonra Changi Havalimanı'na döndü ve 469 yolcu ile mürettebatın hepsi güvendeydi. Avustralya Ulaştırma Güvenliği Bürosu (ATSB), motorun içindeki ince bir yağ borusunun bir üretim hatası yüzünden fazla ince cidarla yapıldığını ve çatladığını tespit etti. Sızan yağ tutuştu ve bir türbin diski parçalanıp motordan dışarı fırladı. Qantas A380 filosunu bir süre uçuştan çekti; motor üreticisi Rolls-Royce da aynı tip motorları inceleyip parçalar değiştirdi.`,
  turns: [
    {
      clock: `Kalkıştan yaklaşık 4 dakika sonra`,
      title: `İki Patlama`,
      sit: `Yaklaşık 7.000 feet'ten tırmanılırken sol kanat tarafından iki şiddetli patlama sesi geliyor. 2 numaralı motor (sol kanattaki iç motor) için bir uyarı çalıyor ve kokpit ekranlarında birbiri ardına başka uyarılar belirmeye başlıyor. Uçak hâlâ normal uçuyor. Hâlâ Sidney'e yetecek kadar yakıt taşıyor.`,
      rep: [
        { f: `İkinci Pilot`, t: `2 numaralı motor arızalandı. Hidrolik, elektrik ve yakıt uyarıları peş peşe geliyor.` },
        { f: `Kabin Görevlisi`, t: `Sol tarafta pencere kenarında oturan bir yolcu, kanatta bir delik olduğunu ve bir şeyin fışkırdığını söylüyor.` },
        { f: `İşletme El Kitabındaki Genel Kural`, t: `A380, bir motorunu kaybettikten sonra kalan üç motorla güvenle uçacak şekilde tasarlanmıştır. Motor arızası prosedürü tamamlanınca hemen geri dönüp inebiliriz.`, why: `Motordan kopan parçalar sol kanadı delmiş, yakıt tanklarına, hidrolik sisteme ve elektrik kablolarına zarar vermişti. Hasar tek bir motoru çok aşıyordu.` }
      ],
      inv: `Sol kanada pencereden bakması için mürettebattan birini kabine gönderdin. Kanadın üstünde bir delik var ve yakıta benzer bir şey akıyor. Hasar motorla sınırlı değil.`,
      adv: {
        c: `Uçak hâlâ kararlı. İrtifamızı koruyup tur atalım ve neyin bozulduğunu herkes birlikte çıkarsın.`,
        a: `Yalnızca bir motorsa en iyisi doğruca dönüp inmek. Havada ne kadar kalırsak tehlike o kadar büyür.`,
        d: `İniş ağırlığımız sınırın çok üzerinde. Rakamlara göre en güvenli ilk adım yakıt boşaltıp ağırlığı düşürmek.`
      },
      flawWhy: `Ares “yalnızca bir motor bozuk” diye varsaydı. Aslında kanat, yakıt, hidrolik ve elektrik de hasarlıydı. Neyin çalışıp neyin çalışmadığını öğrenmeden inmek tehlikeliydi.`,
      opt: [
        { l: `Hemen geri dön ve in`, d: `Geri dön, Changi Havalimanı'na yönel ve doğrudan in.`,
          ok: `Uçak piste yöneldi. Ama yaklaşma, nelerin çalışmadığı bilinmeden yapıldı ve kokpit baştan sona el yordamıyla ilerledi.`,
          ng: `Yaklaşmanın ortasında ekip, artık çalışmayan donanıma güvendiğini fark etti. Pas geçmek zorunda kaldılar ve daha da fazla pay yitirdiler.`,
          tl: `Ekip hasarı kontrol etmeden geri dönüyor ve uçağın durumunu bilmeden yaklaşma yapıyor.` },
        { l: `İrtifayı koru, bekleme turunda hasarı kontrol et`, d: `Tırmanışı durdur, düz uçuşa geç ve hava trafik kontrole acil durum olduğunu bildir. Havalimanı yakınında bekleme turu atarken uyarıları tek tek ele al.`,
          ok: `Hava trafik kontrol beklemen için hava sahası ayırdı. Eline zaman geçen kokpit, görevleri paylaşıp uyarılarla uğraşmaya başladı.`,
          ng: `Bekleme turuna girdin ama uyarılar artmayı sürdürdü. Yakıt sızarken zamanın sınırlı.` },
        { l: `Önce yakıt boşalt, sonrasını sonra düşün`, d: `İniş ağırlığını azaltmayı en öncelikli iş yap ve yakıt atmaya başla.`,
          ok: `Bir miktar yakıt boşaltıldı. Ama hasarın tam resmini çıkarmak gecikti.`,
          ng: `Yakıt sistemi de hasarlıydı ve boşaltma planlandığı gibi gitmedi. Zaman kaybettin.`,
          tl: `Ekip hasarı kontrol etmeden yakıt boşaltmaya başlıyor ve zaman kaybediyor.` }
      ],
      hist: `Kaptan de Crespigny tırmanışı durdurdu, düz uçuşa geçti ve hava trafik kontrole “PAN PAN” (imdat çağrısının bir basamak altındaki aciliyet çağrısı) bildirdi. Uçak Singapur yakınlarında bekleme turuna girdi ve beş pilot hasarı tespit etmek için görevleri paylaştı.`,
      lesson: `İlk rapor genellikle hasarın yalnızca bir bölümünü gösterir. Hareket etmek için zamanın varsa önce resmin bütününe bak.`,
      histTl: `Düz uçuşa geçip bekleme turunda hasarı kontrol etmeye başladı`
    },
    {
      clock: `Kalkıştan yaklaşık 10 dakika sonra`,
      title: `Bitmeyen Uyarılar`,
      sit: `Kokpit ekranında (ECAM) kontrol listeleri belirmeyi sürdürüyor. Onlarcası var. Yakıt sızıntıları, bir hidrolik sistemin kaybı, elektrik sisteminin kısmi arızası, frenler ve iniş takımlarıyla ilgili sorunlar. İkinci pilot onları tek tek okuyup işliyor. Hepsini bitirmek uzun süreceğe benziyor.`,
      rep: [
        { f: `İkinci Pilot`, t: `Bir listeyi kapatır kapatmaz yenisi çıkıyor. Sonu görünmüyor.` },
        { f: `Kabin Amiri`, t: `Yolcular sakin. Ama pencereden kanadı görenler tedirgin.` },
        { f: `Yakıt Dengesizliği Uyarısı`, t: `Sol ve sağ taraf arasında yakıt dengesizliği var. Gidermek için sağ kanattan sol kanada yakıt aktarın.`, why: `Sol kanat tankları delinmiş, yakıt sızdırıyordu. Sızan tarafa yakıt göndermek daha da fazlasını kaybetmek demek olabilirdi. Göstergeler ve prosedürler uçağın gerçek durumuyla karşılaştırılmalıydı.` }
      ],
      inv: `Yakıt göstergelerinin ne kadar hızlı düştüğünü kontrol ettin. Sol taraf belirgin biçimde daha hızlı azalıyor. Dengesizliğin en doğal açıklaması sol kanattaki bir sızıntı.`,
      adv: {
        c: `Prosedürleri atlayamayız. Her birini dikkatle işleyip ilerledikçe birlikte teyit edelim.`,
        a: `Sonuncusu da bitene kadar bekleyemeyiz. İniş için gereken şeyleri önce kontrol etmeliyiz.`,
        d: `Dengesizliği bırakırsak ağırlık merkezi kayar. En iyi hamle ekranın dediği gibi yakıt aktarıp dengesizliği sıfırlamak.`
      },
      flawWhy: `Laplace yalnızca “sıfır dengesizlik” için optimizasyon yaptı. Ekranın göstermediği bir gerçeği dışarıda bıraktı: sol kanattan yakıt sızıyordu.`,
      opt: [
        { l: `Dengesizliği gidermek için ekrandaki gibi yakıt aktar`, d: `Ağırlık merkezini korumak için sağ kanattan sola yakıt gönder.`,
          ok: `Dengesizlik azaldı. Ama sol kanattaki sızıntı büyüdü ve kalan yakıt kaygı konusu oldu.`,
          ng: `Gönderdiğin yakıt sol kanattaki delikten dışarı aktı. Dengesizlik daha da kötüleşti.`,
          tl: `Ekip sızdıran sol kanada yakıt aktarıyor ve fazladan yakıt kaybediyor.` },
        { l: `Tüm kontrol listelerini gösterilen sırayla işle`, d: `Hiçbir şeyi atlama. Ekrandaki talimatları sırayla uygula ve her birini teyit et.`,
          ok: `Uzun bir sürenin ardından tüm listeler tamamlandı. Prosedürlere uyuldu ama ekibin elinde hâlâ uçağın tam resmi yoktu.`,
          ng: `İş ilerledi ama uyarıların bolluğu kokpiti yıprattı.` },
        { l: `Listeleri sürdür, bir başkası büyük resmi çıkarsın`, d: `Kontrol listelerini ikinci pilota bırak. Başka bir pilot “neyin çalışıp neyin çalışmadığının” listesini yapsın ve iniş için önemli kalemleri önce kontrol etsin.`,
          ok: `Kontrol listelerinin yanı sıra uçağın tam resmi ortaya çıkmaya başladı. İnişi planlamak için gereken bilgiler toplanmaya başladı.`,
          ng: `Görevleri bölmek fazladan kontrol getirdi. Yine de resmin bütünü yavaş yavaş belirdi.`,
          tl: `Ekip uyarıları işlemeyi sürdürürken çalışan sistemlerin listesini çıkarmaya başlıyor.` }
      ],
      hist: `Ekip ekrandaki kontrol listelerini tek tek işledi. Hepsini bitirmenin yaklaşık 50 dakika sürdüğü bildirilir. Kontrol için uçakta bulunan kaptanlar da kontrol ve hesaplama işini paylaşarak yardım etti.`,
      lesson: `Prosedüre sadakat bir güçtür. Ama prosedürler fazla olduğunda, birine bütün resmi izlemek gibi ayrı bir görev vermek ihtiyacın olan gerçekleri sana daha erken getirir.`,
      histTl: `Onlarca kontrol listesini tek tek işledi`
    },
    {
      clock: `Kalkıştan yaklaşık 1 saat sonra`,
      title: `Kalanları Saymak`,
      sit: `Kontrol listeleri neredeyse bitti. Ama bozuk şeylerin listesi o kadar uzun ki bu uçağın nasıl davranacağını kimse kestiremiyor. Bir hidrolik sistem, elektrik sisteminin bir kısmı ve frenlerin bazıları devre dışı. İniş takımının bir bölümü yerçekimiyle indirilmek zorunda kalacak. Sol kanattan yakıt sızmayı sürdürüyor.`,
      rep: [
        { f: `İkinci Pilot`, t: `Üç motorumuz kaldı. Ama 1 ve 4 numaralı motorlar da bazı kumandalarına tam yanıt vermiyor.` },
        { f: `Hava Trafik Kontrol`, t: `İhtiyacınız olduğu kadar bekleyebilirsiniz. İnişe hazır olduğunuzda bildirin.` },
        { f: `Arıza Listesi`, t: `Çok fazla sistem arızalandı. Bu uçağı bu halde düzgün uçurma ihtimali neredeyse yok.`, why: `Bozuk olanları saymak uçağı uçurulamaz gösteriyordu. Ama kalanları saymak, onu uçurmak için gereken her şeyin hâlâ yerinde olduğunu gösteriyordu.` }
      ],
      inv: `Mürettebata hâlâ çalışan her sistemi yazdırdın. Çalışan motorlar, kalan hidrolik sistem, yönlendirme için gereken uçuş kumandaları, frenlerin bir kısmı. Uçmak ve inmek için gereken hemen her şey yerinde.`,
      adv: {
        c: `Çok şey bozuk. Acele etmeyelim. Beklemeyi sürdürüp yerdeki mühendislerle konuşmaya devam edelim.`,
        a: `Beklediğimiz her dakika daha fazla yakıt sızıyor. Uçak hâlâ uçuyor; gidip inelim.`,
        d: `Elimizde kalan sistemleri sayınca uçmak için gerekenlerin çoğu sağlam. Bunu havada doğrulamaya değer.`
      },
      flawWhy: `Minerva bozukların çokluğuna kapıldı. Beklemenin bedelini hafife aldı: yakıt sızmayı sürdürüyor, mürettebat giderek daha çok yoruluyordu.`,
      opt: [
        { l: `Beklemeye ve yerdeki mühendislere danışmaya devam et`, d: `İnişi düşünmeden önce her arızanın etkisini yerle kontrol et.`,
          ok: `Görüşmelerden bazı yararlı bilgiler çıktı. Ama yakıt azalmayı sürdürdü ve kokpit daha da yoruldu.`,
          ng: `Konuştukça kaygılar birikti. Karar yalnızca daha da uzaklaştı.`,
          tl: `Ekip bekleme turunda fazla kalıyor; yakıt sızıntısı ve yorgunluk yüzünden pay kaybediyor.` },
        { l: `Kalanlardan yola çıkıp yeniden düşün, kumandayı havada dene`, d: `Düşünme biçimini değiştir ve uçağı çalışan sistemlerden yeniden kur. İnmeden önce güvenli bir irtifada uçağı inecekmiş gibi hazırlayıp nasıl tepki verdiğini dene.`,
          ok: `Uçak ağırdı ve yavaş tepki veriyordu ama deneme uçurulabileceğini kanıtladı. Kokpitte onu indirebileceğiniz duygusu yerleşti.`,
          ng: `Deneme, uçağın sandığından da yavaş tepki verdiğini gösterdi. Yine de neler yapabileceğin netleşti.` },
        { l: `Denemeyi atla, doğrudan yaklaşmaya geç`, d: `Kalan otomatik pilota güven ve hemen piste yönel.`,
          ok: `Yaklaşma başladı. Ama uçağın ne kadar yavaş tepki verdiğini ancak alçak irtifada fark ettin.`,
          ng: `Yaklaşmanın ortasında kötü kumanda tepkisi seni hazırlıksız yakaladı ve pas geçmek zorunda kaldın.`,
          tl: `Ekip kumanda denemesi yapmadan yaklaşmaya başlıyor ve uçağın ne kadar yavaş tepki verdiğini alçak irtifada öğreniyor.` }
      ],
      hist: `Kaptan de Crespigny sonradan düşünme biçimini değiştirdiğini anlattı. Bozuk olanları saymayı bırakıp kalanları saymaya başladı. Yalnızca hâlâ çalışanlara bakınca bunun küçük bir Cessna uçurmaktan farkı olmadığını söyledi. Ekip inmeden önce, henüz yüksekteyken uçağı inecekmiş gibi hazırladı ve kumanda tepkisini denedi.`,
      lesson: `Kaybettiklerinin listesi seni olduğun yerde dondurabilir. Elinde hâlâ ne olduğunu say; yapabileceğin hamleler görünür hale gelir.`,
      histTl: `Çalışan sistemleri yeniden saydı ve kumanda tepkisini havada denedi`
    },
    {
      clock: `Kalkıştan yaklaşık 1 saat 30 dakika sonra`,
      title: `Fazlasıyla Ağır`,
      sit: `Uçakta Sidney'e gitmek için alınan yakıtın büyük kısmı hâlâ duruyor ve uçak azami iniş ağırlığının yaklaşık 50 ton üzerinde. İniş performansı hesabı, Changi'nin yaklaşık 4.000 m'lik en uzun pistinde bile durma payının yalnızca 100 m kadar olduğunu söylüyor. Teker koyma hızı normalin çok üzerinde olacak.`,
      rep: [
        { f: `Performans Hesabı`, t: `Kâğıt üzerinde durabiliyoruz. Ama pay yaklaşık 100 m. Bazı arızalar hesaba tam olarak girilemiyor.` },
        { f: `Hava Trafik Kontrol`, t: `20C pisti boş ve sizi bekliyor. İtfaiye ekipleri pistin yanında hazır bekleyecek.` },
        { f: `Yakıt Tahmini`, t: `Birkaç saat daha tur atıp yakıt yakarsak izin verilen ağırlığa inebiliriz. Bu daha güvenli olur.`, why: `Sol kanattan yakıt sızmayı sürdürüyordu ve iki taraf arasındaki dengesizlik büyüyordu. Daha fazla sistem arızalanabilirdi. Saatlerce uçmayı sürdürmenin, ağırlıktan bağımsız kendi tehlikeleri vardı.` }
      ],
      inv: `Yakıt göstergelerinin nasıl değiştiğini kontrol ettin. Sol kanattaki sızıntı sürüyor ve dengesizlik büyüyor. Saatlerce tur atmak zor olacak.`,
      adv: {
        c: `Rakamlar hâlâ bize bir pay tanırken inelim. Ne kadar beklersek uçağın durumunu okumak o kadar zorlaşır.`,
        a: `Yavaşlarsak durma mesafesi kısalır. Gerisini ustalıkla kapatırız.`,
        d: `Azami iniş ağırlığının içinde kalmak en sağlam yol. Birkaç saat içinde rakamlar sınırın içine girer.`
      },
      flawWhy: `Laplace yalnızca tek bir rakamı, ağırlık sınırını tutturmaya çalışıyordu. Uçak tur atarken yakıtın sızmayı sürdüreceği ve daha fazla sistemin arızalanabileceği tehlikesini hesaba katmadı.`,
      opt: [
        { l: `Ağır halde en uzun piste in`, d: `Sınırın yaklaşık 50 ton üzerinde, yaklaşmayı hızlı uç. Durmak için frenleri sonuna kadar kullan.`,
          ok: `Uçak normalden çok daha hızlı teker koydu. Azami frenlemeyle, pistin bitimine yaklaşık 150 m kala durdu.`,
          ng: `Teker koyma sert oldu ve frenler olabildiğince ısındı. Yine de uçak pistte durdu.` },
        { l: `Saatlerce tur atıp yakıtı izin verilen ağırlığa kadar yak`, d: `Yalnızca ağırlık sınırın içine girdikten sonra in.`,
          ok: `Ağırlık düştü. Ama tur atarken yakıt dengesizliği büyüdü ve ekip gücünün sınırına yaklaştı.`,
          ng: `Tur atarken yeni bir uyarı çıktı. Sızıp giden yakıtla birlikte payın aslında küçüldü.`,
          tl: `Ekip ağırlık sınırına inmek için saatlerce tur atıyor; sızıntı ve yorgunluk yüzünden pay kaybediyor.` },
        { l: `Yaklaşmayı hesaplanandan yavaş uç`, d: `Durma mesafesini kısaltmak için hızı düşür.`,
          ok: `Uçak durdu. Ama yaklaşma sırasında tutunma kaybı uyarısı neredeyse devreye girecekti.`,
          ng: `Fazla düşük hızda uçak çöktü ve sert teker koyma iniş takımlarına zarar verdi.`,
          tl: `Ekip yaklaşmayı fazla yavaş uçuyor ve tutunma kaybının eşiğine geliyor.` }
      ],
      hist: `Ekip ağır halde inmeyi seçti. Uçak 20C pistine normalden çok daha hızlı teker koydu ve pistin bitimine yaklaşık 150 m kala durdu. Kalkıştan yaklaşık iki saat geçmişti.`,
      lesson: `Kurallardaki rakamlar, normal bir günde işleri güvende tutmak için kılavuzdur. Acil durumda, kurallara uymak için beklemenin tehlikesini kuralların ötesinde hareket etmenin tehlikesiyle tart.`,
      histTl: `Yaklaşık 50 ton fazla ağırlıkla en uzun piste indi`
    },
    {
      clock: `İnişin hemen ardından`,
      title: `Durmayan Motor`,
      sit: `Uçak durdu. Ama 1 numaralı motor (sol kanattaki dış motor) kapatma komutuna rağmen çalışmayı sürdürüyor. Sol kanattan yakıt sızıyor ve frenler aşırı sıcak. Lastiklerin bazıları patlamış. İtfaiye araçları uçağı çevreliyor. Kabinde 440 yolcu var.`,
      rep: [
        { f: `İtfaiye Ekibi`, t: `Yakıt sızıntısı sol kanattan. Frenlerin ısısı bizi endişelendiriyor. Köpükle soğutmaya başlıyoruz.` },
        { f: `Kabin Amiri`, t: `Yolcular sakin. Kaçış kaydıraklarını kullanmak tek başına yaralanmalara yol açabilir.` },
        { f: `Bir Yolcu`, t: `Yangın çıkmadan herkes aynı anda tüm kapılardan kaydıraklarla dışarı çıkmalı.`, why: `Sol tarafta sızan yakıt ve hâlâ çalışan 1 numaralı motor vardı. Oraya kaydırak açmak yolcuları tehlikenin tam ortasına bırakmak olurdu. Kaydırakla tahliye de tek başına yaralanmalara yol açmaya yatkındır.` }
      ],
      inv: `Durumu öğrenmek için itfaiye ekibiyle temas kurdun. Şu ana kadar yangın yok. Sızan yakıt ve 1 numaralı motor sol tarafta. Sağ taraftaki bir kapıya merdiven yanaştırılabilir.`,
      adv: {
        c: `Yangın yok. Yolcuları uçakta tutup sağ taraftan merdivenle indirmek en az yaralanmayla sonuçlanacak yol.`,
        a: `Yakıt ve kızgın frenler hemen orada. Herkesi tüm kapılardan çıkarmalıyız. Her saniye önemli.`,
        d: `Motor durana kadar herkes uçakta beklerse dışarıda kaza olma ihtimali en düşük olur.`
      },
      flawWhy: `Ares yalnızca hıza baktı. Sol taraftaki kaydırakların insanları sızan yakıtın ve çalışan motorun hemen yanına indireceğini ve kaydırakların kendisinin de yaralanmaya yol açtığını gözden kaçırdı.`,
      opt: [
        { l: `Tüm kapılardan kaydıraklarla tahliye et`, d: `Yangın çıkmadan herkesi olabildiğince hızlı uçaktan indir.`,
          ok: `Kısa sürede herkes dışarıdaydı. Ama sol taraftaki yolcular yakıtın yanından koşarak geçti ve bazıları kaydıraklarda yaralandı.`,
          ng: `Pek çok kişi kaydıraklarda yaralandı. Sol tarafta yolcular sızan yakıtın hemen yanına indi.`,
          tl: `Yolcular tüm kapılardan kaydıraklarla tahliye ediliyor ve bazıları yaralanıyor.` },
        { l: `Uçakta tut, sonra sağ taraftan merdivenle indir`, d: `Kaydırakları kullanma. İtfaiye hazır beklerken, sızıntıdan uzaktaki sağ tarafta bir kapıya merdiven getirt ve yolcuları indir. Yolculara olup biteni anlatmayı sürdür.`,
          ok: `Yolcular sağ taraftaki merdivenden indi ve otobüslerle terminale gitti. 469 kişinin hepsi güvendeydi.`,
          ng: `Merdivenin hazırlanması zaman aldı ve yolcular uçakta uzun süre bekledi. Tedirginlik yayıldı ama kimse zarar görmedi.` },
        { l: `1 numaralı motor durana kadar herkesi beklet`, d: `Tehlikenin kaynağı ortadan kalkana kadar kimse uçaktan çıkmasın.`,
          ok: `Tehlikeden kaçınıldı. Ama yolcular motor durana kadar dar kabinde uzun süre bekledi.`,
          ng: `Onlar beklerken sızan yakıt ve kızgın frenlerle ilgili korku kabine yayıldı.`,
          tl: `1 numaralı motor durana kadar yolcular saatlerce uçakta tutuluyor.` }
      ],
      hist: `Kaptan de Crespigny kaydıraklarla acil tahliye yapmamaya karar verdi. Yolcular uçaktan sağ tarafa yanaştırılan merdivenle indi. İnmeye inişten yaklaşık bir saat sonra başladıkları bildirilir. Kapatma komutu 1 numaralı motora ulaşamadı; motor ancak inişten saatler sonra, itfaiyenin içine büyük miktarda su ve köpük basmasının ardından durdu.`,
      lesson: `“Çabuk çık” her zaman en güvenli seçim değildir. Tehlikenin nerede olduğunu kaçışın kendi tehlikesiyle karşılaştır.`,
      histTl: `Kaydıraklar kullanılmadan herkes sağ taraftaki merdivenden indi`
    }
  ]
};
