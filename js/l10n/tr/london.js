window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.london = {
  title: `Büyük Londra Yangını`,
  sub: `Dört Günlük Yangın`,
  year: `Eylül 1666`,
  place: `Whitehall Sarayı, Londra, İngiltere`,
  role: `İngiltere Kralı`,
  roleNote: `II. Charles'ın yerinde. Yangınla mücadelenin komutasını kardeşin York Dükü James'e de verebilirsin.`,
  meters: [`Hasarı Sınırlama`, `Halkın Güvenliği`, `Düzen ve Güven`],
  intro: [
    `Eylül 1666. Londra bir önceki yılın Büyük Veba salgınından daha yeni toparlanıyor.`,
    `City'nin eski surları içinde ahşap ve sıva evler dar sokaklar boyunca sıkışık duruyor. Kurak bir yazın ardından bütün şehir kupkuru.`,
    `İngiltere, Hollandalılar ve Fransızlarla savaşta ve Londralılar yabancılardan giderek daha çok şüpheleniyor.`,
    `Sen Kral II. Charles'sın. 2 Eylül Pazar günü, City'nin doğusunda bir yangın çıktığı haberi geliyor.`
  ],
  endings: [
    { title: `Küllerinden Doğuş`, text: `Pek çok ev yitirildi. Ama yangın durduruldu ve Kral'ın sözüne güvenen halk yıkıntıların arasından ayağa kalkmaya başladı.` },
    { title: `Kül Olmuş Bir Başkent`, text: `Yangın nihayet söndü. Ama kayıplar muazzam ve halkın korkusu ile öfkesi hâlâ için için yanıyor.` },
    { title: `Yanıp Kül Olan Güven`, text: `Yangın şehri yerle bir etti. Hayatta kalanların yüreğinde yalnızca Kral'a ve komşularına duyulan şüphe kaldı.` }
  ],
  epilogue: `Tarihte yangın 2 Eylül'ün ilk saatlerinde çıktı ve 6'sı dolaylarında büyük ölçüde söndürüldü. Yaklaşık 13.000 ev, 87 mahalle kilisesi ve St Paul Katedrali yandı. Yaklaşık 70.000 kişinin evsiz kaldığı söylenir. Kayıtlara geçen ölüm çok az, ama yoksulların ölümü nadiren yazıya geçirildiği için gerçek sayı bilinmiyor. Şehir yeniden kurulurken yeni kurallar evlerin tuğla ya da taştan yapılmasını şart koştu. St Paul Katedrali, Christopher Wren'in tasarımıyla yeniden inşa edildi.`,
  turns: [
    {
      clock: `2 Eylül Pazar, sabah`,
      title: `Pudding Lane'deki Yangın`,
      sit: `Gece 1 sularında, London Bridge yakınındaki Pudding Lane'de fırıncı Thomas Farriner'ın dükkânında yangın çıktı. Belediye Başkanı Sir Thomas Bloodworth olay yerine geldi. Yangını hafife aldığı ve yayılmasını önlemek için ev yıkmaya yanaşmadığı söylenir. Ev yıkmak sahiplerine bedelini ödemek anlamına gelebilirdi. Güçlü bir doğu rüzgârıyla yangın Thames boyundaki depolara yayılıyor. Geleneğe göre City'deki yangınlar Belediye Başkanı'nın ve City görevlilerinin işidir.`,
      rep: [
        { f: `Donanma Kurulu Görevlisi`, t: `Yangın neredeyse London Bridge'e kadar yayıldı. Yolunu kesmek için rüzgâr altındaki evler yıkılmazsa durmayacak.` },
        { f: `City Görevlisi`, t: `Belediye Başkanı önemli bir şey olmadığını söylüyor. City'nin işini City'ye bırakın, öğlene kadar sönmüş olur.`, why: `Belediye Başkanı Bloodworth'ün yangını hafife aldığı söylenir. Ama kuru ahşap evlerin arasında ve güçlü doğu rüzgârında yangın, el tulumbaları ve kovalarla durdurulamayacak kadar güçlenmişti bile.` },
        { f: `Muhafız Subayı`, t: `Muhafızları gönderirseniz ev yıkmaya yardım edebilirler. Ama bu, City'nin yetkisini çiğnemek demek.` }
      ],
      inv: `Saraydaki yüksek bir noktadan doğu göğüne baktırdın. Duman nehir boyunca uzanıyor ve yangın birkaç sokağa yayılmış. Öğlene kadar sönecek bir yangına benzemiyor.`,
      adv: {
        c: `City'nin yetkisine saygı göster ama Kral olarak evlerin yıkılmasını emret. City ile çatışmaktan kaçınmak akıllıca.`,
        a: `Belediye Başkanı'na güvenilmez. York Dükü'nü ve Muhafızları hemen şimdi yangınla mücadelenin başına geçir.`,
        d: `Olay yerindeki görevliler öğlene kadar söneceğini bekliyor. Tacın harekete geçmesine gerek yok gibi görünüyor.`
      },
      flawWhy: `Laplace görevlilerin iyimserliğini sorgulamadan tahmini olarak kullandı. Bu yangını özel kılan şeyi, yani kuru ahşap evlerden oluşan bir şehri ve güçlü rüzgârı dışarıda bıraktı.`,
      opt: [
        { l: `Belediye Başkanı'na ev yıkmasını emret, asker öner`, d: `Kral adına evlerin yıkılmasını emreden bir ulak gönder. Yardım için asker öner ama komutayı Belediye Başkanı'na bırak.`,
          ok: `Kral'ın emri Belediye Başkanı'na ulaştı. Evler yıkılmaya başladı ama el yetmiyordu ve iş çok yavaştı.`,
          ng: `Belediye Başkanı insanların kendisini dinlemediğinden yakındı. Yıkım yangına yetişemedi.` },
        { l: `Komutayı hemen kardeşin York Dükü'ne ver`, d: `Muhafızları gönder ve York Dükü'nün komutasında yangının yolundaki evleri yıktır. City görevlilerinden iş birliği iste.`,
          ok: `Muhafızlar yıkıma katıldı ve yangının yolunu kesme işi daha ilk gün başladı.`,
          ng: `City görevlileri kraliyet müdahalesine içerledi. Komuta ikiye bölündü ve olay yerinde karışıklık çıktı.`,
          tl: `York Dükü ilk gün komutayı alıyor. Muhafızlar ev yıkmaya başlıyor.` },
        { l: `City'ye bırak ve saraydan izle`, d: `City'deki yangın City'nin işidir. Raporları bekle.`,
          ok: `Öğle geçti, yangın hâlâ sürüyordu. Taç ancak yangın iyice yayıldıktan sonra harekete geçti.`,
          ng: `Yangın bir gecede City'nin doğu kesimini yuttu. İnsanlar “Kral ne yapıyor?” diye fısıldaşmaya başladı.`,
          tl: `Kral yalnızca City'nin müdahalesini izliyor. Yangın bir gecede genişçe yayılıyor.` }
      ],
      hist: `II. Charles yangını saraya gelen Donanma Kurulu görevlisi Samuel Pepys'ten duydu. Kral, Pepys aracılığıyla Belediye Başkanı'na yangını durdurmak için evleri yıkmasını emretti ve asker göndereceğini bildirdi. Ama ilk gün müdahale Belediye Başkanı'na bırakıldı. Belediye Başkanı'nın insanların kendisini dinlemediğinden yakındığı söylenir ve yıkım yangına yetişemedi.`,
      lesson: `Yetki alanını ve emsali korumak, bir krize ilk müdahaleyi yavaşlatabilir. Tempoyu yetki çizgileri değil yangının hızı belirlesin.`,
      histTl: `Belediye Başkanı'na ev yıkmasını emretti ama ilk günün komutasını City'ye bıraktı`
    },
    {
      clock: `3 Eylül Pazartesi`,
      title: `Tek Komuta`,
      sit: `Yangın gece boyunca yayıldı. Thames boyundaki depolarda yağ, donyağı ve kereste yanıyor, güçlü doğu rüzgârı kıvılcımları batıya taşıyor. Belediye Başkanı'nın komutası çöktü ve sokaklar eşyalarını kurtarmaya çalışan insanlarla tıkandı. Yangınla mücadelenin başına kardeşin York Dükü James'i geçirmeye karar verdin. Soru, yangının nasıl durdurulacağı.`,
      rep: [
        { f: `Muhafız Subayı`, t: `Sokaklar eşya yüklü arabalarla dolu. Ev yıkması gereken adamlar olay yerine ulaşamıyor.` },
        { f: `Kayıkçı`, t: `Nehir insanların mallarıyla yüklü kayıklarla kaynıyor. Kayık fiyatı fırladı.` },
        { f: `Ev Sahiplerinin Sözcüsü`, t: `Yıktığınız evlerin parasını bize kim ödeyecek? Yangın buraya varmadan duracak. Yalnızca yanmak üzere olan evleri yıkın.`, why: `Yangın dar sokakların üzerinden atlıyordu. Ateşin hemen önünde açılan boşluklar çoğu zaman yıkım bitmeden aşılıyordu.` }
      ],
      inv: `Dün yıkılan yerleri incelettin. Ateşin hemen önünde açılan boşluklar, yıkım bitmeden kıvılcımlarla aşılmış.`,
      adv: {
        c: `Evlerini yıkmak orada yaşayanları bize küstürür. Yıkımı yanmak üzere olan evlerle sınırlayalım.`,
        a: `Komutayı York Dükü'nde birleştirmeli, işçi toplamalı ve evleri bir anda yıkmalıyız.`,
        d: `Kalabalık sokaklar işi aksatıyor. Önce insanları çıkarırsak iş de hızlanır.`
      },
      flawWhy: `Minerva ev sahiplerinin öfkesinden kaçınmayı öne koydu. Yıkımın yangının hızına yetişememe tehlikesini gözden kaçırdı.`,
      opt: [
        { l: `Yangın karakolları kur, ev yıkmak için işçi topla`, d: `York Dükü'nün komutasında şehrin çevresinde yangın karakolları kur. Buralara saraylıları ve görevlileri yerleştir, yiyecek ve ücretle işçi çek.`,
          ok: `York Dükü karakoldan karakola at sürdü. İnsanların dağınık çabaları bir araya gelmeye başladı.`,
          ng: `Karakollar kuruldu ama yangın öyle şiddetliydi ki boşlukların üzerinden birbiri ardına atladı.` },
        { l: `Yalnızca yanmak üzere olan evleri yık`, d: `Ev sahiplerini kızdırmaktan kaçın ve işi ateşin hemen önündeki evlerle sınırla.`,
          ok: `Ev sahiplerinin şikâyetleri bastırıldı. Ama yangın dar boşlukları tekrar tekrar aştı.`,
          ng: `Boşluklar tamamlanmadan ateş yetişti. Yıkılan evler de ayakta bırakılanlar da yandı.`,
          tl: `Yıkım en azda tutuluyor, ama yangın boşlukları birbiri ardına atlıyor.` },
        { l: `Önce tahliye et, evleri sonra yık`, d: `Askerler ve görevlilerle sokakları aç, insanları ve mallarını surların dışına çıkar.`,
          ok: `Sokaklardaki tıkanıklık açıldı ve pek çok kişi sağ salim kaçtı. Ama bu arada yangın daha batıya ilerledi.`,
          ng: `Tahliye ilerledi ama ev yıkımındaki gecikme yangının güçlenmesine yol açtı.`,
          tl: `Önce tahliye yapılıyor, yıkım gecikiyor. Yangın batıya doğru daha da yayılıyor.` }
      ],
      hist: `3 Eylül'de II. Charles, York Dükü James'i yangınla mücadelenin başına geçirdi. Şehrin çevresinde yangın karakolları kuruldu ve işçiler toplandı. Dük'ün olay yerlerini bizzat dolaştığı söylenir. Yine de yangın durmadı ve o gün Kraliyet Borsası yanıp yıkıldı.`,
      lesson: `Komuta bölünmüşse önce birleştir. İşçileri işe çeken bir düzen insanları emirlerden daha güçlü harekete geçirir.`,
      histTl: `York Dükü yangınla mücadelenin komutasını aldı ve yangın karakolları kurdu`
    },
    {
      clock: `4 Eylül Salı`,
      title: `Barut`,
      sit: `Yangın City'nin batı kesimine ilerliyor ve St Paul Katedrali'ne ulaşma tehdidi yaratıyor. Evleri elle yıkmak yeterince hızlı değil. Doğuda yangın, büyük bir barut deposunun bulunduğu Londra Kulesi'ne yaklaşıyor. Thames'in aşağısındaki Donanma tersanelerinde barut kullanmayı bilen işçiler var.`,
      rep: [
        { f: `Donanma Tersanesinden Ustabaşı`, t: `Evleri barutla havaya uçurursak, elle yıkmaktan kat kat hızlı biçimde geniş boşluklar açabiliriz.` },
        { f: `Londra Kulesi Garnizonu`, t: `Yangın Kule'nin barut deposuna ulaşırsa çevresindeki her yer havaya uçar.` },
        { f: `City Meclis Üyesi`, t: `Evleri havaya uçurmak yanmayan evleri bile yok eder. Tazminat bedeli muazzam olur. Elle yıkmayı sürdürün, yangın yakında duracaktır.`, why: `O gün yangın City'nin batısında güçlendi ve o gece St Paul Katedrali yandı. Elle ev yıkmak artık yangının hızına yetişemiyordu.` }
      ],
      inv: `Tersane işçilerine deneme olarak bir evi havaya uçurttun. Elle yarım günde açılacak boşluk bir anda açıldı.`,
      adv: {
        c: `Yangını artık durduramayabiliriz. Bütün gücümüzü insanları çıkarmaya vermeliyiz.`,
        a: `Barutu kullan. Önce Kule'nin çevresini havaya uçurursak depoyu da koruyabiliriz.`,
        d: `Patlatmanın ve tazminatın maliyetini hesaplarsan evleri elle yıkmak daha az kayıp verir.`
      },
      flawWhy: `Laplace yalnızca görünür tazminat maliyetini karşılaştırdı. Yıkım geç kaldığı için yanacak evleri saymadı.`,
      opt: [
        { l: `Donanma barutuyla evleri uçurup geniş şeritler aç`, d: `Donanma tersanelerinden işçi ve barut çağır; Londra Kulesi çevresinde ve yangının yolunda evleri havaya uçur. Kral ile York Dükü olay yerinde dursun.`,
          ok: `Yangın patlamaların açtığı geniş boşlukları aşamadı. Londra Kulesi kurtuldu.`,
          ng: `İlk patlamalar fazla dar boşluk bıraktı ve yangın aştı. Yine de Kule'nin çevresi tutundu.` },
        { l: `Evleri elle yıkmayı sürdür`, d: `Yanmayan evler yok edilmesin diye şimdiye kadarki yönteme bağlı kal.`,
          ok: `Yıkım sürdü ama yangına ancak güç bela yetişebildi.`,
          ng: `Yıkım bitmeden ateş yetişti ve boşluklar birbiri ardına aşıldı.`,
          tl: `Barut kullanılmıyor, elle yıkım sürüyor. Yangın batıya yayılmaya devam ediyor.` },
        { l: `Şehri bırak ve halkı surların dışına çıkar`, d: `Yangını durdurmaktan vazgeç, askerler ve görevlilerle tahliyeyi yönlendir.`,
          ok: `Pek çok kişi sağ salim kaçtı. Ama durduracak kimse olmayınca yangın şehrin derinlerine ilerledi.`,
          ng: `Tahliye kafileleri karışıklığa düştü ve bu arada yangın batı banliyölerine ulaştı.`,
          tl: `Yangınla mücadele bırakılıp yalnızca tahliye yapılıyor. Yangın City'nin ötesine yayılıyor.` }
      ],
      hist: `Bu sıralarda barutla patlatma kullanılmaya başlandı. Londra Kulesi çevresinde Donanma tersanelerinden işçiler evleri havaya uçurdu ve barut deposunu kurtardı. II. Charles ile York Dükü'nün olay yerine gittiği, elden ele kova taşıdığı ve işçileri yüreklendirdiği söylenir. O gece St Paul Katedrali yandı. Ardından doğu rüzgârı dindi ve yangın şeritleri ateşi tutmaya başladı.`,
      lesson: `Yalnızca görebildiğin kayıpları karşılaştırırsan seyirci kalmanın kayıplarını gözden kaçırırsın. Yıkmanın acısını yanmanın acısıyla aynı terazide tart.`,
      histTl: `Yangın şeritleri açmak için evleri Donanma barutuyla havaya uçurdu`
    },
    {
      clock: `5 Eylül Çarşamba`,
      title: `Kırlardaki İnsanlar`,
      sit: `Yangın zayıflamaya başlıyor. Ama evini kaybeden on binlerce kişi, surların hemen kuzeyindeki Moorfields'a ve daha kuzeyde Islington ile Highgate kırlarına doluşmuş durumda. Yeterli çadır da yiyecek de yok. Ekmek fırınları ve pazarlar da yandı. Güz geceleri soğuk.`,
      rep: [
        { f: `Sulh Hâkimi`, t: `Yakın köy ve kasabalardan yiyecek getirtirsek surların dışında pazarlar açabiliriz.` },
        { f: `Mahalle Papazı`, t: `Ayakta kalan kiliseler insanların eşyalarını saklamayı öneriyor.` },
        { f: `Muhafız Subayı`, t: `Kırlardaki kalabalık ayaklanmak üzere. Onları bastırmanın tek yolu askerle kuşatmak.`, why: `Kırlardaki insanların çoğu eşyalarını koruyup birbirine sokulmayı güçlükle başarıyordu. Korku ve öfke vardı ama çoğu yiyecek ve yatacak yer bulunamamasından geliyordu.` }
      ],
      inv: `Durumu görmesi için kırlara birini gönderdin. İnsanlar bitkin halde yerde oturuyor. Yiyecekleri ve yatacak yerleri olmadığı için huzursuzlar.`,
      adv: {
        c: `Halkın eksiği yiyecek. Komşu kontluklardan ekmek getirtip pazarlar açalım.`,
        a: `Şaşkın bir kalabalık bir sonraki felaketin kıvılcımı olabilir. Önce askerleri nöbete koy ve düzeni sağla.`,
        d: `Kraliyet ambarlarında birkaç güne yetecek stok var. Doğrudan dağıtmak yiyeceği onlara ulaştırmanın en hızlı yolu.`
      },
      opt: [
        { l: `Yakında pazarlar aç ve ekmek getirt`, d: `Komşu kontluklara ekmek göndert ve surların dışında geçici pazarlar aç. Diğer kasabalara evsizleri kabul etmelerini ve mesleklerini yapmalarına izin vermelerini emret.`,
          ok: `Kırsaldan ekmek geldi ve pazarlarda kuyruklar oluştu. İnsanların yüzüne biraz sükûnet döndü.`,
          ng: `Yiyecek geldi ama dağıtım düzeni yetişemedi ve insanlar kırlarda bunun için kavga etti.` },
        { l: `Kraliyet ambarlarını aç ve doğrudan yiyecek dağıt`, d: `Görevlilere kırlardaki insanlara saray ambarlarından yiyecek dağıttır.`,
          ok: `İnsanlar Kral'ın yiyeceği için minnettardı. Ama miktarı sınırlı ve uzun süre yetmeyecek.`,
          ng: `Kalabalıklar yiyecek dağıtılan yerlere hücum etti ve yaralananlar oldu. Yetmeyen erzakın öfkesi sürdü.`,
          tl: `Taç doğrudan yiyecek dağıtıyor ama yetmiyor ve kaos çıkıyor.` },
        { l: `Kırlardaki kalabalığı askerle kuşat`, d: `Ayaklanmayı önlemek için kırların etrafını askerle çevir ve giriş çıkışı sınırla.`,
          ok: `Ayaklanma çıkmadı. Ama yiyecek ulaşmayan kırlarda insanlar güçten düştü.`,
          ng: `Askerlerle kuşatılan insanların öfkesi taştı ve yer yer arbedeler çıktı.`,
          tl: `Evsizler askerlerle çevriliyor. Öfke ve hastalık yayılıyor.` }
      ],
      hist: `Kral, komşu kontluklara ekmek göndermelerini ve surların dışında pazarlar açılmasını emretti. İnsanların eşyalarını kiliselerde ve başka binalarda saklamasına da izin verdi. Diğer kasabalardan evsizleri kabul etmelerini ve mesleklerini yapmalarına izin vermelerini istedi. Yine de pek çok kişi uzun süre kırlarda ya da derme çatma barakalarda yaşadı.`,
      lesson: `Çok sayıda insan darda olduğunda, onları denetlemeye çalışmadan önce eksik olanı ulaştır. Öfkenin çoğu yokluktan doğar.`,
      histTl: `Kırsaldan ekmek getirtti ve geçici pazarlar açtı`
    },
    {
      clock: `5 Eylül Çarşamba ile 6 Eylül Perşembe arası`,
      title: `Söylentiler`,
      sit: `Yangın neredeyse söndü. Ama şehirde söylentiler yayılıyor: “Yangını Fransızlar ve Hollandalılar çıkardı.” “Bu bir Katolik komplosu.” Yabancılar sokaklarda güruhların saldırısına uğruyor ve bazılarının az kalsın öldürüleceği söyleniyor. Evsizlerin toplandığı Moorfields'a gitmek üzeresin.`,
      rep: [
        { f: `Westminster Sulh Hâkimi`, t: `Yabancılar güruhların saldırısına uğruyor. Görevliler güvenlikleri için bazılarını gözetim altına aldı.` },
        { f: `Milis Yüzbaşısı`, t: `Yangını çıkaran bir yabancı çetesi kesinlikle var. Bütün yabancıları bir anda toplarsak bir sonraki yangını önleriz.`, why: `Kundaklamaya dair hiçbir kanıt bulunmadı. Parlamento'nun sonraki soruşturması da bir komplo kanıtı bulamadı. Yangının fırında kazayla başladığı düşünülüyor.` },
        { f: `Yabancı Elçilik`, t: `Tüccarlarımız evlerine kapanmış, korkudan titriyor. Kral'ın himayesini istiyoruz.` }
      ],
      inv: `Kundaklama şüphesiyle tutuklananların sorgularını incelettin. Hiçbirinde kanıt yoktu. Hepsi az kalsın güruhlara teslim edilecekmiş.`,
      adv: {
        c: `Kral bizzat halkın karşısına çıkıp bunun komplo olmadığını söylemeli. Saldırıya uğrayan yabancıları koruyalım.`,
        a: `Bütün yabancıları bir anda toplayalım. Bir suçlu varsa bu, bir sonraki yangını önler.`,
        d: `Söylentiler kendi haline bırakılınca genellikle birkaç günde söner. Kral harekete geçerse yalnızca söylentilere ağırlık katar.`
      },
      flawWhy: `Ares milis yüzbaşısının “kesinlikle” sözünü kanıt gibi ele aldı. Masum insanları tutuklamak yalnızca söylentilere resmî damga vururdu.`,
      opt: [
        { l: `Evsizlerin karşısına çık ve komplo olmadığını söyle`, d: `Moorfields'da kalabalığa yangının bir komplo değil Tanrı'nın takdiri olduğunu söyle. Kral'ın onları koruyacağına söz ver ve saldırıya uğrayan yabancıları himaye altına aldır.`,
          ok: `Kral'ın sözleri kalabalığın havasını yumuşattı. Yabancılara saldırılar yavaş yavaş söndü.`,
          ng: `Kral'ın sözleri dinlendi ama söylentiler yok olmadı. Komplo konuşmaları yıllarca sürdü.` },
        { l: `Bütün yabancıları bir anda topla`, d: `Kundakçıları ortaya çıkarmak için şehirdeki yabancıları gözaltına alıp sorgula.`,
          ok: `Kalabalıklar bir süreliğine yatıştı. Ama masum insanlar hapse atıldı ve yabancı ülkelerle ilişkiler soğudu.`,
          ng: `Tutuklamalar söylentilere resmî damga vurdu ve sokaktaki saldırılar aksine arttı.`,
          tl: `Bütün yabancılar bir anda gözaltına alınıyor. Masum insanlar hapsediliyor.` },
        { l: `Söylentileri yok say ve sönmesini bekle`, d: `Kral susar, yangın söndürmeye ve yiyecek ikmaline odaklanır.`,
          ok: `Söylentiler yavaşça sönüp gitti. Ama saldırıya uğrayan yabancıların yaraları kaldı.`,
          ng: `Sessizlik “bir şey saklıyor” diye yorumlandı ve söylentiler daha da büyüdü.`,
          tl: `Kral susuyor. Yabancılara saldırılar sürüyor.` }
      ],
      hist: `5 Eylül'de II. Charles'ın Moorfields'da evsizlere seslendiği ve yangının bir komplo değil Tanrı'nın takdiri olduğunu söylediği anlatılır. Saldırıya uğrayan yabancıların bazıları kendi güvenlikleri için görevlilerce gözetim altına alındı. Yine de komplo kuramı yaşadı. Fransız saat ustası Robert Hubert yangını çıkardığını itiraf etti ve asıldı. Yangın başladığında Londra'ya daha varmamış olduğu sonradan anlaşıldı.`,
      lesson: `Bir krizin ardından insanlar suçlanacak birini arar. Arkasında kanıt olmayan öfkeye bir ad verme. Bu da liderin işidir.`,
      histTl: `Moorfields'da evsizlere seslendi ve komplo kuramını yalanladı`
    }
  ]
};
