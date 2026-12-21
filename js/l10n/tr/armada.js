window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.armada = {
  title: `İspanyol Armadası`,
  sub: `Manş'ta On Gün`,
  year: `Temmuz 1588`,
  place: `Güneybatı İngiltere'deki Plymouth'tan Manş Denizi boyunca`,
  role: `İngiltere Büyük Amirali`,
  roleNote: `Effinghamlı Lord Howard'ın (Charles Howard) yerinde`,
  meters: [`Filonun Gücü`, `İngiltere'nin Güvenliği`, `Denizcilerin Canı ve Morali`],
  intro: [
    `1588. İspanya Kralı II. Felipe, İngiltere'yi işgal etmeye karar verdi.`,
    `Yaklaşık 30.000 asker ve denizci taşıyan 130 kadar Armada gemisi kuzeye ilerliyor. Plan, Flandre'deki Parma Dükü'nün ordusuyla buluşup onu Manş'ın karşısına geçirmek.`,
    `İngiltere filosu, Kraliçe I. Elizabeth'in savaş gemileriyle savaş için toplanmış ticaret gemilerinden oluşuyor.`,
    `Sen İngiltere Büyük Amirali Effinghamlı Lord Howard'sın. Tarihler, o dönem İngiltere'de kullanılan Jülyen takvimine göredir.`
  ],
  endings: [
    { title: `Manş Elde Tutuldu`, text: `Armada bir daha İngiltere kıyılarına yaklaşamadı. Gemilerinin tek biri bile batmadı ve hiçbir düşman askeri İngiliz topraklarına ayak basmadı.` },
    { title: `Kıl Payı Savunma`, text: `İşgali durdurdun. Ama filon ağır hasar aldı ve Armada'nın büyük kısmı zarar görmeden uzaklaştı. Yeni bir saldırı korkusu sürüyor.` },
    { title: `Bir Ordu Manş'ı Geçiyor`, text: `Verdiğin her kararla Manş'ı adım adım düşmana bıraktın. Parma Dükü'nün ordusu İngiltere kıyılarına yaklaşıyor.` }
  ],
  epilogue: `Tarihte Armada, İskoçya ve İrlanda'nın çevresinden dolaşarak eve dönmeye çalıştı ve fırtınalar ile kazalarda pek çok gemi kaybetti. Yola çıkan gemilerin ancak yarısı kadarının İspanya'ya dönebildiği söylenir; binlerce asker ve denizci öldü. Yangın gemileri dışında İngiltere savaşta tek gemi kaybetmedi. Ama savaştan sonra pek çok İngiliz denizci hastalık ve açlıktan öldü. Howard'ın, adamlarına daha iyi davranılması için hükümete baskı yapmayı sürdürdüğü söylenir.`,
  turns: [
    {
      clock: `19 Temmuz, öğleden sonra`,
      title: `Plymouth Limanında`,
      sit: `Armada'nın Cornwall'daki Lizard Burnu açıklarında göründüğü haberi geldi. Kıyı boyunca işaret ateşleri birbiri ardına yakılıyor. Ama İngiliz ana filosu Plymouth limanının içinde. Rüzgâr güneybatıdan doğrudan limana doğru esiyor ve gelgit de aleyhine. Kalırsan düşman seni içeride kıstırabilir. Amiral yardımcın Francis Drake ve diğer kaptanlar emirlerini bekliyor.`,
      rep: [
        { f: `Keşif gemisi kaptanı`, t: `Düşman filosu çok büyük ve son derece sıkı bir düzende doğuya ilerliyor.` },
        { f: `Bir liman kılavuzu`, t: `Bu gece gemileri demirlerden çekerek ilerletirsek rüzgâra karşı bile limandan çıkabiliriz. Ama bu çok ağır bir iş.` },
        { f: `Bir kıyı gözcüsü`, t: `Düşman doğrudan Plymouth'a geliyor. Dışarı çıkarsak o büyük filo bizi kuşatır.`, why: `İspanyol filosu düzenini korudu ve Manş boyunca doğuya ilerlemeyi sürdürdü. Parma Dükü'yle buluşmak en büyük önceliğiydi. İngiliz filosu limanda kalsaydı rüzgâraltında kapana kısılacak ve düşmanı arkadan kovalama şansını kaybedecekti.` }
      ],
      inv: `Başka bir gözetleme noktasına kontrol ettirdin. Düşmanın limana dönmeye niyeti yok gibi. Düzenini koruyup doğuya ilerliyor.`,
      adv: {
        c: `O büyük filo bizi limanın dışında kuşatırsa kazanamayız. Burada kalıp limanın toplarıyla birlikte savaşmalıyız.`,
        a: `Bu gece dışarı çıkıp onların rüzgârüstüne dolanmalıyız. Arkalarına geçersek saldıran taraf biz oluruz.`,
        d: `Düşman, ana filomuzdan sayıca üstün. Önce doğudaki filoyla birleşmek zafer olasılığını artırır.`
      },
      flawWhy: `Minerva, gözcünün düşmanın limana saldıracağı yönündeki raporuna inandı. Oysa düşman doğuya ilerliyordu. Limanda kalmak filoya savaş konumunu kaybettirecekti.`,
      opt: [
        { l: `Limanda kal, liman toplarıyla savun`, d: `Düşmanı koyun içinde, liman toplarının koruması altında karşıla.`,
          ok: `Düşman hiç gelmedi. Düzenini koruyarak doğuya ilerledi ve filon çok geride kaldı.`,
          ng: `Sen limanda rüzgâraltında kıstırılmışken düşman Manş'ın derinliklerine ilerledi. Yetişmenin hiçbir yolu yok.`,
          tl: `İngiliz filosu Plymouth'ta kalır. Armada hiçbir direnişle karşılaşmadan doğuya ilerler.` },
        { l: `Bu gece limandan çık, rüzgârüstüne geç`, d: `Bütün gece gemileri limandan çekerek çıkar. Denizde dönüp düşmanın arkasına, rüzgârüstüne geç.`,
          ok: `21'inin sabahına kadar filonun çoğu düşmanın rüzgârüstündeydi. Artık kovalayan taraf senin filondu.`,
          ng: `Bazı gemiler limandan çıkmakta zorlandı. Yine de ana filo düşmanın arkasına dolandı.` },
        { l: `Doğuya çekil, diğer filoyla birleş`, d: `Dover Boğazı'nı koruyan filoyla birleş, sonra tüm gücünle savaş.`,
          ok: `Sayın tamamlandı. Ama Manş'ın batı yarısını düşmana bıraktın.`,
          ng: `Doğuya acele ederken düşmanın önüne düştün. Rüzgârı senden aldılar ve savaşmak için kötü bir konumda kaldın.`,
          tl: `İngiliz filosu doğuya çekilir. Armada batı Manş'ta serbestçe ilerler.` }
      ],
      hist: `Howard ve Drake'in gemileri 19'unu 20'sine bağlayan gece ve ertesi gün boyunca limandan çekilerek çıkarıldı. Denizde geniş bir dönüş yaparak 21'inin sabahına kadar düşmanın rüzgârüstüne geçtiler. Ünlü bir hikâyeye göre düşman göründüğünde Drake, yelken açmadan önce bowling oyununu bitirmiştir. Ama bu hikâye sonraki dönemlerde yayıldı ve doğru olup olmadığını kimse bilmiyor.`,
      lesson: `Düşmanın ne yaptığını duyduğunda, bunun kendi konumun için ne anlama geldiğini düşün. Temkinli davranmayı seçmek, savaşmak için tam da ihtiyaç duyduğun zemini bırakmak anlamına gelebilir.`,
      histTl: `Gece boyunca limandan çekilip düşmanın rüzgârüstüne geçti`
    },
    {
      clock: `23 Temmuz, Portland Bill açıkları`,
      title: `Yaklaşmak mı, Uzak Durmak mı?`,
      sit: `Manş'ta 21'inden beri çatışma sürüyor. Düşman sıkı, hilal biçimli düzenini bozmuyor. Büyük İspanyol gemileri sudan yüksekte duruyor ve çok sayıda asker taşıyor. İş kancalayıp borda etmeye gelirse üstün olan onlar. Senin gemilerin daha küçük ve hızlı, toplarını uzaktan ateşleyebiliyor. Ama uzak mesafede topların bir gemiyi batıracak kadar hasar vermedi. Cephane de azalıyor.`,
      rep: [
        { f: `Baş topçu`, t: `Bu mesafeden gülleler onlara ulaşıyor ama o kalın gövdeleri delemiyor. İşe yaraması için yaklaşmamız gerek.` },
        { f: `Drake'in adamlarından biri`, t: `21'i gecesinden ertesi sabaha kadar, hattın gerisinde kalan büyük İspanyol gemisi Rosario'yu ele geçirdik. Taşıdığı barutu da aldık.` },
        { f: `Bir borda birliği kaptanı`, t: `İspanyol gemileri yavaş, askerleri de deniz tutmasından bitkin. Borda edersek kolay ganimet olurlar.`, why: `Büyük İspanyol gemileri, karada savaşmaya alışkın çok sayıda asker taşıyordu. Borda savaşı, İspanyolların en iyi yaptığı türden bir savaştı.` }
      ],
      inv: `Ele geçirilen Rosario'nun mürettebatını sorguladın. Büyük gemilerin her birinin yüzlerce asker taşıdığını söylüyorlar. Bir borda savaşında dezavantajlı olursun.`,
      adv: {
        c: `Cephanemiz neredeyse tükendi. Şimdilik geri çekilip yeniden savaşmadan önce ikmal bekleyelim.`,
        a: `Düşman zayıf. Hemen yaklaşalım, borda edelim ve amiral gemilerini alalım.`,
        d: `Mesafeyi korumak beklenen kayıpları en aza indirir. Yalnızca hattan kopan gemileri hedeflersek sayılarını adım adım azaltabiliriz.`
      },
      flawWhy: `Ares, “askerleri bitkin” raporunu olduğu gibi kabul etti. İspanyol güvertelerinde kalabalık asker grupları bir borda savaşını bekliyordu.`,
      opt: [
        { l: `Hızla yaklaş, borda et`, d: `Büyük düşman gemilerini ele geçirmek için kancalayıp güverteye hücum et.`,
          ok: `Bir gemi aldın ama borda eden adamların çoğu öldü ya da yaralandı. Kaç askerleri olduğunu acı bir şekilde öğrendin.`,
          ng: `Düşman askerleri karşı hücumla senin gemine aktı. Gemi ele geçirildi.`,
          tl: `İngiliz filosu borda etmeye çalışır ve İspanyollara gemi kaptırır.` },
        { l: `Mesafeyi koru, geride kalanları avla`, d: `Hızını kullanarak menzil dışında kal ve ateşi hattan kopan gemilere yoğunlaştır.`,
          ok: `Ciddi bir kayıp vermedin. Düşman düzeni sağlam ama işgal yavaşlıyor.`,
          ng: `Düşman düzeni sağlam ve topların pek etkili olmuyor. Cephanen daha da azaldı.` },
        { l: `Geri çekil, cephane bekle`, d: `Savaşı bırak ve karadan barut ile güllenin gelmesini bekle.`,
          ok: `Cephanen yenilendi. Ama bu arada düşman Manş'ta çok ilerledi.`,
          ng: `İkmal gecikti ve düşmanı neredeyse gözden kaybettin. Wight Adası açıklarında karaya çıkacakları korkusu yayılıyor.`,
          tl: `İngiliz filosu takibi bırakır. Armada hiçbir direnişle karşılaşmadan Wight Adası'na ulaşır.` }
      ],
      hist: `İngiliz filosu 21'inde Plymouth açıklarında, 23'ünde Portland Bill açıklarında ve 25'inde Wight Adası açıklarında savaştı. Topları ile uzaktan savaşmayı sürdürdü. Büyük düşman gemilerini batıramadı ama düzenleri üzerinde sürekli baskı kurdu. 21'i gecesi takibe öncülük etmesi gereken Drake görev yerinden ayrıldı ve ertesi sabah geride kalan Rosario'yu ele geçirdi.`,
      lesson: `Rakibinin en iyi bildiği zeminde savaşma. Kendi güçlü yanlarının işe yaradığı mesafeyi koru.`,
      histTl: `Uzun menzilli top ateşiyle düşman üzerinde baskıyı sürdürdü`
    },
    {
      clock: `28 Temmuz, gece, Calais açıkları`,
      title: `Yangın Gemileri`,
      sit: `27'sinde Armada, Fransa'da Calais açıklarında demir attı. Orada Parma Dükü'nün ordusunu bekliyor gibi görünüyor. Parma'nın adamları gemilere binmeyi bitirip denize açılırsa Manş'ı geçecekler. Düşman filosu demirli ve birbirine çok yakın dizilmiş. Bu gece rüzgâr ve gelgit senden düşmana doğru akıyor.`,
      rep: [
        { f: `Drake`, t: `Eskimiş birkaç gemiyi yanıcı şeylerle doldurun, ateşe verin ve sürüklenip gitsinler. Kendi gemilerimden birini veririm.` },
        { f: `Hollanda'dan haber`, t: `Küçük Hollanda teknelerinden oluşan bir filo Flandre'nin sığlıklarını gözlüyor ve Parma'nın gemilerinin çıkış yolunu kapatıyor.` },
        { f: `Bir casus`, t: `İspanyol filosu yangın gemilerine karşı küçük tekneler dizdi. Her yangın gemisi çekilip uzaklaştırılacak. Göndermenin anlamı yok.`, why: `İspanyollar bazı yangın gemilerini küçük teknelerle çekip uzaklaştırmaya çalıştı ama hepsini durduramadılar. Daha önemlisi, filo yangın gemilerinden o kadar korktu ki gemiler demir halatlarını kesip dağıldı. Yangın gemilerinin asıl gücü gemi yakmaktan çok düzeni bozmaktaydı.` }
      ],
      inv: `Düşmanı izlemek için küçük bir tekne gönderdin. Nöbetçi tekneleri gerçekten var ama sayıları az. Ayrıca birkaç yıl önce Anvers'te patlayan gemileri hatırlayan İspanyol askerlerinin yangın gemilerinden dehşete düştüğü konuşuluyor.`,
      adv: {
        c: `Yangın gemileri adamlarımızın hiçbirini tehlikeye atmaz. Bu gecenin rüzgârını boşa harcamamalıyız.`,
        a: `Demirli duruyorlar. Şimdi bütün gemilerle hücum edip işi burada bitirme zamanı.`,
        d: `Casusa göre yangın gemilerinin düşmana ulaşma olasılığı düşük. Kendi gemilerimizi yakarak daha çok kaybederiz. Parma'yı izlemek akılcı olan hamle.`
      },
      flawWhy: `Laplace yalnızca yangın gemilerinin düşman gemilerini tutuşturma olasılığını hesapladı. Onlardan öyle korkan bir düşmanın demirlerini bırakıp düzenini bozacağı etkiyi hesaba katmadı.`,
      opt: [
        { l: `Bu gece yangın gemilerini gönder`, d: `Yaklaşık sekiz gemiyi yanıcı şeyler ve barutla doldur, ateşe ver ve rüzgârla gelgitin onları taşımasına izin ver.`,
          ok: `Alev alev yanan gemiler yaklaşınca düşman filosu demir halatlarını kesip kaçtı. O sıkı düzen tek gecede dağıldı.`,
          ng: `Yangın gemilerinin bir kısmı çekilip uzaklaştırıldı. Yine de düşman filosu karmaşaya sürüklendi ve düzeni bozuldu.` },
        { l: `Demirli düşmana tüm gemilerle hücum et`, d: `Düşman sıkışık ve manevra yapamazken saldır.`,
          ok: `Birkaç gemiye hasar verdin ama toplu düşman topları sana da ağır kayıp verdirdi.`,
          ng: `Hücum eden gemiler büyük düşman gemilerince kuşatıldı ve borda edildi.`,
          tl: `İngiliz filosu Calais açıklarında düşmana hücum eder ve ağır kayıp verir.` },
        { l: `Yangın gemilerini tut, Parma'yı izle`, d: `Hiçbir gemiyi yakma. Düşmanın hareket etmesini bekle.`,
          ok: `Parma'nın ordusu çıkmadı. Ama Calais açıklarında düşman filosu yeniden toparlandı.`,
          ng: `Düşman filosu düzenini korudu ve Parma'nın ordusunu karşılamak için hazırlığını sürdürdü.`,
          tl: `Yangın gemisi gönderilmez ve Armada Calais açıklarında düzenini korur.` }
      ],
      hist: `28'i gecesi İngiliz filosu sekiz yangın gemisi gönderdi. Drake'in kendi gemilerinden birini verdiği söylenir. İspanyollar bazılarını çekip uzaklaştırmaya çalıştı ama pek çok gemi demir halatlarını kesip açık denize kaçtı ve filo dağıldı. Parma'nın ordusunun o sırada hâlâ denize açılmaya hazır olmadığı düşünülüyor.`,
      lesson: `Bir aracı yalnızca doğrudan verdiği hasara göre değerlendirme. Karşı tarafın korkusunu ve kafa karışıklığını ortaya çıkarmak en büyük etkisi olabilir.`,
      histTl: `Calais açıklarındaki yangın gemisi saldırısı Armada'nın düzenini bozdu`
    },
    {
      clock: `29 Temmuz, şafak`,
      title: `Karaya Oturan Galeas`,
      sit: `Yangın gemileri gecesi geride kaldı. Dağılan düşman filosu Gravelines açıklarında toparlanmaya çalışıyor. Şimdi vurursan, yeniden düzen almadan onlara darbe indirebilirsin. Bu arada Calais limanının önünde, düşmanın San Lorenzo adlı galeası dümenini kaybedip sığlıkta karaya oturdu. Hem büyük kürekleri hem yelkenleri olan büyük bir gemi; çok sayıda asker ve para taşıdığı söyleniyor. Amiral gemin Ark Royal'e en yakın gemi o.`,
      rep: [
        { f: `Gözcü`, t: `Düşmanın ana filosu kuzeydoğuya, Gravelines'e doğru gidiyor. Henüz yeniden düzen almadılar.` },
        { f: `Baş topçu`, t: `Cephanemiz az. Ne kadar ateş edebileceğimizin bir sınırı var.` },
        { f: `Amiral gemisinde bir subay`, t: `Galeası alırsak filolarının bir direğini devirmiş oluruz. Geri kalanların morali çöker. Ana filoyu kovalamaya gerek kalmaz.`, why: `San Lorenzo karaya oturmuştu ve zaten savaş dışıydı. Onu almak düşmanın ana filosuna hiçbir şey yapmadı. O filoyu yeniden düzen almadan vurmanın tek şansı bu sabahtı.` }
      ],
      inv: `Galeası küçük bir tekneye kontrol ettirdin. Fena halde yan yatmış ve hareket edemiyor. Alsan da almasan da bir daha savaşa katılamayacak.`,
      adv: {
        c: `Karaya oturmuş bir gemi kesin bir ganimet. Dağılmış bir düşmanı kovalamaktansa önümüzdeki kesin kazanç daha iyi.`,
        a: `Galeası küçük teknelere bırakıp amiral gemisi dahil her gemiyi ana filonun peşine gönderelim. Tek şansımız bu sabah.`,
        d: `Kalan cephanemize göre bir takip az sayıda gemi batırır. Önce ikmal yapmalıyız.`
      },
      flawWhy: `Minerva “kesin kazancı” öne koydu. Artık hareket edemeyen bir gemiyi almak sonucu değiştirmezdi. Asıl tehlike, düşmanın ana filosunun yeniden düzen almasıydı.`,
      opt: [
        { l: `Amiral filonla galeası ele geçir`, d: `Ana filonun takibini Drake ve diğerlerine bırak, amiral gemisinin filosuyla San Lorenzo'yu almaya git.`,
          ok: `Galeası aldın. Bu arada Drake ve diğerleri düşmanın ana filosunu Gravelines açıklarında yakaladı ve şiddetli bir top savaşı başladı. Sen savaşa ancak başlamasından saatler sonra katıldın.`,
          ng: `Galeası ele geçirmek beklenenden uzun sürdü ve kıyıdaki Fransız toplarıyla sorun çıkardı. Asıl savaşa çok geç vardın.` },
        { l: `Galeası teknelere bırak, ana filoyu kovala`, d: `Hareket edemeyen gemiyi birkaç küçük tekneye gözlet. Kendi filon dahil her gemiyi Gravelines açıklarındaki düşmana karşı yönet.`,
          ok: `Bütün filo, yeniden düzen almaya çalışan düşmanın üzerine çöktü. Daha da çok düşman gemisi sığlıklara sürüldü.`,
          ng: `Bütün filo takibe çıktı ama cephane çabucak tükendi. Yine de düşmana ağır hasar verdin.`,
          tl: `Howard'ın amiral gemisi en baştan takibe katılır ve Gravelines'te İspanyol kayıpları artar.` },
        { l: `Takibi bırak, ikmal bekle`, d: `Cephane azken savaşma. Önce ikmal yap, sonra kovala.`,
          ok: `İkmal geldi. Ama düşman filosu yeniden düzen aldı ve yine Parma'nın ordusunu beklemeye hazır.`,
          ng: `Sen ikmal beklerken düşman düzenini yeniden kurdu. Bozmak için bunca uğraştığın düzen yine bütün.`,
          tl: `Gravelines'te takip yapılmaz. Armada düzenini yeniden kurar.` }
      ],
      hist: `Howard önce amiral gemisinin filosuyla San Lorenzo'ya saldırıp onu ele geçirdi. Bu arada Drake ve diğerleri düşmanın ana filosunu Gravelines açıklarında yakalayıp yakın mesafeden ateş açtı. Howard savaşa birkaç saat sonra katıldı. Birkaç düşman gemisi batırıldı ya da karaya oturtuldu, ama akşama doğru hava bozdu ve çatışma durdu. Galeasa zaman ayırma kararı daha sonra eleştirildi.`,
      lesson: `Önündeki kesin ganimet caziptir. Ama sonucu belirleyip belirlemediğini sor. Belirleyici an genellikle kısadır.`,
      histTl: `Önce galeası ele geçirdi, sonra Gravelines Muharebesi'ne katıldı`
    },
    {
      clock: `2 Ağustos, Kuzey Denizi`,
      title: `Kovalamak mı, Dönmek mi?`,
      sit: `Gravelines'ten sonra rüzgâr döndü ve neredeyse sığlıklara sürülen Armada kuzeye kaçtı. Kuzey Denizi boyunca takibi sürdürdün ve şimdi İskoçya'daki Firth of Forth açıklarında bir yerdesin. Düşman Manş'a dönmeye niyetli görünmüyor ve daha da kuzeye gidiyor. Cephanen neredeyse bitti, yiyecek ve su da az. Gemilerde hastalık yayılmaya başladı. Parma Dükü'nün ordusu hâlâ Flandre'de.`,
      rep: [
        { f: `Levazım subayı`, t: `Yalnızca birkaç günlük yiyeceğimiz kaldı. Bira bozulmaya başladı.` },
        { f: `Gemi cerrahı`, t: `Gittikçe daha çok denizci ateşli hastalık ve dizanteriye yakalanıyor. Böyle giderse savaşmadan adam kaybedeceğiz.` },
        { f: `Genç bir kaptan`, t: `Düşman bitti. Birkaç gün daha kovalarsak sonuncusuna kadar hepsini batırabiliriz.`, why: `İngiliz filosunun neredeyse hiç cephanesi kalmamıştı. Yetişse bile büyük gemileri batıracak gücü yoktu. Düşman gemilerinin çoğu hâlâ savaşabilirdi ve uzayan bir takip, önce İngiliz filosunun açlık ve hastalıktan çökmesi riskini taşıyordu.` }
      ],
      inv: `Her gemiye cephanesini ve yiyeceğini saydırdın. Gerçek bir çatışmaya yetecek barutu kalan gemi neredeyse yok. Düşman kuzeye gitmeyi sürdürüyor.`,
      adv: {
        c: `Düşman Manş'a dönmeye niyetli görünmüyor. Takibi bırakıp limana dönelim, adamları dinlendirip Parma'ya hazırlanalım.`,
        a: `Düşman bitti. Birkaç gün daha kovalarsak kalanları batırabiliriz.`,
        d: `Eksikler ikmalle giderilebilir. İkmal yaparsak takibi sürdürebiliriz. En yakın yer bir İskoç limanı.`
      },
      flawWhy: `Ares, düşmanın bittiğini söyleyen genç kaptana inandı. Asıl gücü tükenen filo, cephanesi ve yiyeceği azalan seninkiydi.`,
      opt: [
        { l: `Cephane topla, kovalamayı sürdür`, d: `Birkaç gün daha kovala ve kalanları batır.`,
          ok: `Birkaç gemiye yetiştin ama atacak gülle yoktu. Bu arada hastalanan adam sayısı arttı.`,
          ng: `Yiyecek bitti ve hastalık filoya yayıldı. Filo savaşamaz halde, güçlükle limana sürüklendi.`,
          tl: `İngiliz filosu Kuzey Denizi'nde takibi sürdürür ve hastalık ile açlıktan tükenir.` },
        { l: `Takibi bırak, limana dön`, d: `Firth of Forth açıklarında takibi kes ve güneye dön. Parma harekete geçerse diye filoyu yeniden toparla.`,
          ok: `Filo güneye döndü. Armada İskoçya'nın kuzeyinden dolaştı ve bir daha Manş'a dönmedi.`,
          ng: `Filo geri döndü ama limanda pek çok denizci hastalandı. Adamların yiyeceği ve ücreti gecikiyor.` },
        { l: `İskoç limanında ikmal yap, kovala`, d: `Yiyecek ve su için bir İskoç limanına gir, filoyu düzene sok, sonra düşmanın peşine düş.`,
          ok: `Su ve yiyecek aldın. Ama bu arada düşman çok uzaklaştı ve güneydeki Manş zayıf korunur halde kaldı.`,
          ng: `İskoç kralı net bir cevap vermedi ve ikmal gelmedi. Daha çok adam hastalandı ve Manş'tan çok uzaktaydın.`,
          tl: `İngiliz filosu İskoçya'da ikmal yapmaya çalışır ve Manş'ı uzun süre korumasız bırakır.` }
      ],
      hist: `2 Ağustos civarında Howard, Firth of Forth açıklarında takibi kesip güneye döndü. Armada eve dönmek için İskoçya ve İrlanda'nın çevresinden uzun bir yolculuk yaptı ve yolda pek çok gemi fırtınalarda ve kazalarda kayboldu. 9 Ağustos civarında Kraliçe I. Elizabeth'in Tilbury'de askerlerine şöyle seslendiği söylenir: “Zayıf ve güçsüz bir kadın bedenine sahip olduğumu biliyorum; ama bir kralın, hem de bir İngiltere kralının yüreğine ve cesaretine sahibim.”`,
      lesson: `Zafer göründüğünde kendi zayıflıklarını say. Takibi ne zaman bırakacağını bilmek de bir komutanın işidir.`,
      histTl: `Firth of Forth açıklarında takibi kesip güneye döndü`
    }
  ]
};
