window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.delaware = {
  title: `Delaware'i Geçiş`,
  sub: `Donmuş Nehrin Ötesine`,
  year: `Aralık 1776`,
  place: `Delaware Nehri'nin Batı Yakası, Pennsylvania`,
  role: `Kıta Ordusu Başkomutanı`,
  roleNote: `George Washington'ın yerinde`,
  meters: [`Ordunun Korunması`, `Moral ve Kamuoyu`, `İnisiyatif`],
  intro: [
    `Aralık 1776. Bağımsızlık Bildirgesi'nden altı ay sonra Kıta Ordusu muharebe üstüne muharebe kaybetti.`,
    `New York'u yitirdi, New Jersey'den sürüldü ve Delaware Nehri'ni geçip Pennsylvania'ya kaçtı.`,
    `Pek çok askerin askerlik süresi 31 Aralık'ta doluyor. Yeni yıl geldiğinde ordunun kendisi yok olabilir.`,
    `Sen Kıta Ordusu Başkomutanısın. Nehrin karşısında, Trenton'ı Hessen askerlerinden oluşan bir garnizon tutuyor.`
  ],
  endings: [
    { title: `Bağımsızlık Meşalesi Yanıyor`, text: `Donmuş bir nehrin ötesine vurulan tek bir darbe, pes etmenin eşiğindeki orduda ve halkta bir ateş yaktı. Savaş sürüyor ama artık kimse “bitti” demiyor.` },
    { title: `Tutunan Bir Ordu`, text: `Ordu kışı atlattı. Ama zafer haberi küçük kaldı ve bahar seferi zorlu görünüyor.` },
    { title: `Donmuş Nehrin Kıyısında`, text: `Askerler evlerine döndü ve ordu eriyip gitti. Bağımsızlık umudu kış nehri gibi dondu.` }
  ],
  epilogue: `Tarihte 26 Aralık sabahı Trenton Muharebesi'nde Kıta Ordusu yaklaşık 900 Hessen askerini esir aldı. Amerikan kayıpları çok hafifti. Yıl sonunda Washington nehri yeniden geçti, prim sözü verdi ve adamlarından altı hafta daha kalmalarını istedi. Birçoğu kaldı. Ardından 2 Ocak 1777'de Assunpink Creek'te, 3 Ocak'ta da Princeton'da kazandı ve bağımsızlık mücadelesinin ruhu yeniden canlandı.`,
  turns: [
    {
      clock: `Aralık 1776 ortası`,
      title: `Bir Kış Taarruzu`,
      sit: `Pennsylvania yakasında Kıta Ordusu'nun savaşabilecek durumdaki asker sayısı birkaç bine indi. Kış, orduların dinlendiği mevsim. İngiliz ordusunun büyük bölümü kışlaklara çekildi ve New Jersey'ye dağılmış küçük garnizonlar bıraktı. Nehrin karşısındaki Trenton'da Albay Johann Rall yaklaşık 1.500 Hessenliye komuta ediyor. Kıta Kongresi Philadelphia'dan ayrıldı. Askerlik süreleri dolmak üzere.`,
      rep: [
        { f: `Milis Gözcüleri`, t: `New Jersey milisleri neredeyse her gece Trenton çevresinde çatışıyor. Hessenliler sürekli tetikte ve neredeyse hiç uyumuyor.` },
        { f: `Yaver`, t: `Süreleri dolsa bile askerlerin çoğu bahara kadar kalır. Acele etmeye gerek yok.`, why: `O dönemin askerleri süreleri dolunca evlerine dönmeyi doğal sayıyordu. Sürekli yenilen bir orduda kalmaları için pek nedenleri yoktu. Nitekim Washington birçoğunu ancak yıl sonunda prim sözü vererek tutabildi.` },
        { f: `İkmal Subayı`, t: `Bazı askerlerin ayakkabısı yok. Battaniyemiz de yetersiz.` }
      ],
      inv: `Her alayın komutanıyla konuştun. Pek çok asker açıkça “Sürem dolunca eve gidiyorum” diyor. Yeni yıl geldiğinde ordunun büyük bölümü gitmiş olabilir.`,
      adv: {
        c: `Askerler bitkin. Orduyu kışlakta dinlendirip bahara hazırlanmalıyız. Süreleri dolsa bile çoğu kalacaktır.`,
        a: `Saldırmanın zamanı şimdi. Kışlaktaki düşman gardını indirir. En yakın hedefi, Trenton'ı vuralım.`,
        d: `Büyük bir muharebenin başarı şansı düşük. Düşmanın yıpranmasını beklerken daha fazla küçük milis baskını yapmak beklenen kaybı azaltır.`
      },
      flawWhy: `Minerva “askerler kalacak” diyen iyimser rapora güvendi. Son tarihi gözden kaçırdı: yeni yıldan sonra dinlendirilecek bir ordu kalmayabilirdi.`,
      opt: [
        { l: `Trenton'a bir kış baskını planla`, d: `Nehri üç noktadan geçip şafaktan önce Trenton garnizonunu vur. Planı yalnızca subaylarınla paylaş.`,
          ok: `Karar verildi: ordu 25 Aralık gecesi geçecek. Parola “Ya Zafer Ya Ölüm”. Askerlerin yüzü biraz değişti.`,
          ng: `Plan kuruldu ama kayık ve top hazırlığı geride kalıyor. Yine de geri dönüş yok.` },
        { l: `Kışlağa çekil ve baharı bekle`, d: `Askerleri dinlendir ve ikmali yeniden kur. Tekrar savaşmak için çözülmeyi bekle.`,
          ok: `Askerler biraz dinlendi. Ama yenilgi havası değişmedi ve yeni asker gelmedi.`,
          ng: `Yeni yıl gelince süresi dolan askerler birbiri ardına eve döndü. Ordu yaklaşık yarı büyüklüğüne indi.`,
          tl: `Kıta Ordusu kışlağa çekiliyor. Yeni yılda pek çok asker ayrılıyor.` },
        { l: `Milis baskınlarını sürdür`, d: `Ana orduyu yerinde tut ve düşmanı küçük milis baskınlarıyla yıprat.`,
          ok: `Düşman yoruldu ama büyük bir zafer haberi yoktu. Askerlerin gönlünü tutmaya yetmedi.`,
          ng: `Milis baskınları sönüp gitti. İngilizler bahar taarruzuna hazırlanıyor.`,
          tl: `Ana ordu yerinde duruyor. Yalnızca küçük milis çatışmaları sürüyor.` }
      ],
      hist: `Washington bir kış taarruzuna karar verdi. Plan, nehri üç noktadan geçip Trenton garnizonuna saldırmaktı. Parola “Ya Zafer Ya Ölüm”dü. O sıralarda Thomas Paine'in “The American Crisis” (Amerikan Krizi) adlı yazısı yayımlandı. “Bunlar insan ruhlarının sınandığı zamanlar” diye başlayan bölümün askerlere yüksek sesle okunduğu söylenir.`,
      lesson: `“Dinlen ve toparlan” yalnızca zaman senden yanaysa işe yarar. Önce beklemenin bedelini hesapla.`,
      histTl: `Trenton'a bir kış baskını yapmaya karar verdi`
    },
    {
      clock: `25 Aralık, 23.00`,
      title: `Donmuş Nehir`,
      sit: `McConkey's Ferry'de yaklaşık 2.400 kişilik ana kuvvet geçişe başladı. Büyük bölümü Massachusetts'in Marblehead kasabasından balıkçılardan oluşan bir alay, düz tabanlı büyük Durham kayıklarında kürek çekiyor. Nehirden buz kütleleri akıyor ve gece ilerledikçe kar ve sulu kar bastırıyor. Plan geçişi gece yarısına kadar bitirmekti, ama 18 top ve atlar her şeyi yavaşlatıyor.`,
      rep: [
        { f: `Topçu Subayı`, t: `Bütün topları karşıya geçirmek birkaç saat daha alacak. Ama kar tüfekleri ıslatırsa güvenebileceğimiz tek şey toplar olacak.` },
        { f: `Kayıkçı`, t: `Buzlar durmadan kayıklara çarpıyor. Yine de onları karşıya geçirebiliriz.` },
        { f: `Yöre Sakini`, t: `Trenton'daki düşmanın bu geceki geçişten haberi olduğunu ve sizi beklediğini söylüyorlar.`, why: `Hessenliler milis baskınlarıyla defalarca alarma geçirilmişti ama ana ordunun geçişinden habersizdiler. O gece daha erken saatte küçük bir baskın oldu; Hessenlilerin bunu söylentideki saldırı sandığı ve ardından rahatladığı söylenir.` }
      ],
      inv: `Karşı kıyıya gözcü gönderdin. Trenton çevresinde düşmanın büyük bir kuvvete hazırlandığına dair bir belirti yok. Kar görüşü de zorlaştırıyor.`,
      adv: {
        c: `Topları geride bırak. Yalnız askerler daha hızlı geçip şafaktan önce varabilir.`,
        a: `Gecikmiş de olsak devam etmeliyiz. Bu karda güvenebileceğimiz tek silah toplar.`,
        d: `Düşmanın bizi beklediğine dair bir rapor var. Gecikmeyle birlikte baskının başarı şansı %30'un altına iniyor. Bu geceyi iptal etmeyi öneriyorum.`
      },
      flawWhy: `Laplace teyit edilmemiş bir söylentiyi doğrudan olasılık tahminine kattı. Yıl sonunda orduyu kaybetmenin bedelini de dışarıda bıraktı.`,
      opt: [
        { l: `Geç de olsa geçişi toplarla tamamla`, d: `Program bozuldu ama yürümeden önce bütün orduyu ve topları karşıya geçir.`,
          ok: `Gece 3 sularında bütün ordu ve 18 top karşıdaydı. Programın yaklaşık üç saat gerisindesin ama kar düşmanı da kör ediyor.`,
          ng: `Geçiş bittiğinde şafak yakındı. Askerler donmuştu ve bazıları az kalsın nehre düşüyordu.` },
        { l: `Bu geceyi iptal et ve geri dön`, d: `Baskının dayandığı şeyler dağıldı. Orduyu sağ salim geri getir ve başka bir fırsat bekle.`,
          ok: `Ordu sağ salim döndü. Ama yeni bir fırsattan önce yıl sonu gelecek.`,
          ng: `Dönüşte buzlar kayıkların yolunu kesti ve ordu iki kıyı arasında bölündü.`,
          tl: `Geçiş yarı yolda iptal ediliyor. Baskın fırsatı yitiriliyor.` },
        { l: `Topları bırak, askerleri hızla geçir`, d: `Ağır topları ve atları geride bırak ve yalnız askerlerle şafaktan önce varmaya çalış.`,
          ok: `Askerler hızla karşıya geçti. Ama kardan ıslanmış tüfeklerin kaçının ateş alacağını kimse bilmiyor.`,
          ng: `Kar tüfekleri ıslattı ve pek çok asker ateş edemedi. Güvenebilecekleri toplar nehrin karşısında kaldı.`,
          tl: `Ordu topsuz karşıya geçiyor. Kardan ıslanan tüfekler çarpışmada ateş almıyor.` }
      ],
      hist: `Geçiş yaklaşık üç saat gecikti. Bütün ordu gece 3 sularında karşıdaydı ve 4 sularında yürüyüşe geçti. Kayıkların küreklerini Albay John Glover'ın Marblehead alayı çekti, geçişi ise topçudan Albay Henry Knox yönetti. 18 topun hepsi karşı kıyıya ulaştı.`,
      lesson: `Program dağıldığında görevin amacına geri dön. Bazen geri dönmenin bedeli gecikmenin kendisinden ağırdır.`,
      histTl: `Yaklaşık üç saat gecikmeyle Delaware'i toplarla geçti`
    },
    {
      clock: `26 Aralık, 04.00`,
      title: `Yardım Gelmiyor`,
      sit: `Yürüyüş başladıktan kısa süre sonra haber geldi. Trenton'ın karşısından geçmesi gereken General James Ewing'in kuvveti buz yüzünden geçemedi. Daha güneyde Albay John Cadwalader'ın kuvveti de toplarını geçiremeyip geri dönmüş görünüyor. Trenton yaklaşık 14 km (9 mil) ötede. Şafaktan önce varma planı suya düştü. Gün ışığında saldırman gerekecek.`,
      rep: [
        { f: `Sağ Koldan Haberci`, t: `Kar ve sulu kar birçok tüfeğin barutunu ıslattı.` },
        { f: `Gözcü`, t: `Dün gece görünüşe göre bir başka devriyemiz Trenton kenarındaki bir ileri karakola saldırdı. Düşman daha tetikte olabilir.` },
        { f: `Yerel Kılavuz`, t: `Trenton'daki Hessenliler Noel içkisinden sızıp kalmış. Öğlene kadar uyanmazlar.`, why: `“Hessenliler sarhoştu” hikâyesi sonraki yıllarda yayıldı ama kanıtı zayıf. Çoğu tarihçi askerlerin sızmış değil, günlerce süren alarmlardan bitkin olduğunu düşünüyor. Nitekim Hessenliler çabucak saf tutup karşılık vermeye çalıştı.` }
      ],
      inv: `Trenton'dan dönen milislere sordun. Hessenliler günlerce süren alarmlardan yorgun, ama kimse onları sızmış halde görmemiş. Nöbetçiler yerinde.`,
      adv: {
        c: `Takviye yok, tüfekler ıslak ve şafak sökmek üzere. Askerlerin canını önemsiyorsak şimdi geri dönmeliyiz.`,
        a: `Düşman sızıp kalmış. Düzeni boş ver. Hep birlikte bir anda kasabaya dalalım.`,
        d: `İki kola ayrılıp kasabanın çıkışlarını kapatırsak kaçış yollarını keseriz. Tüfekler ateş almazsa toplara ve süngüye dayanmak en yüksek beklenen değeri verir.`
      },
      flawWhy: `Ares tavsiyesini kılavuzun “düşman sızmış” hikâyesine dayandırdı. Sonradan yayılan bu yaygın efsanenin sağlam bir kanıtı yok.`,
      opt: [
        { l: `İki kol halinde ilerle ve süngüyle saldır`, d: `Orduyu kuzey yolu ile nehir yolu arasında böl ve kasabaya iki yandan yaklaş. Tüfekler ateş almazsa süngü ve toplarla dövüş.`,
          ok: `İki kol karda sessizce yürüdü. Saat 8 sularında neredeyse aynı anda kasabanın kenarına ulaştılar.`,
          ng: `Yürüyüş daha da geride kaldı ve bazı askerler soğuktan yığıldı. Yine de kollar kasabaya yaklaştı.` },
        { l: `Yardım gelmediği için saldırıyı iptal et`, d: `Planın üçte ikisi dağıldı. Yorgun askerleri nehre geri götür.`,
          ok: `Ordu zarar görmeden döndü. Ama dondurucu yürüyüşten hiçbir şey çıkmadı.`,
          ng: `Dönüş yolunda düşman süvarileri artık gün ışığıyla aydınlanmış yolda orduyu fark etti.`,
          tl: `Diğer geçişler başarısız olunca saldırı iptal ediliyor. Yorgun ordu geri dönüyor.` },
        { l: `Düzen kurmadan herkesle kasabaya dal`, d: `Düşman sarhoşken vur. Dinlenmek için durmadan hemen hücum et.`,
          ok: `Ordu kasabaya girdi. Ama düşman hiç de sarhoş değildi ve dağılan Amerikan birlikleri sokak aralarında silahlı çatışmaya tutuştu.`,
          ng: `Hessenliler çabucak saf tuttu. Düzensiz Amerikalılar geri püskürtüldü.`,
          tl: `Ordu düzen kurmadan Trenton'a hücum ediyor. Hessenliler karşı saldırıya geçiyor.` }
      ],
      hist: `Washington orduyu ikiye böldü. General Nathanael Greene'in kolu kuzey yolunu, General John Sullivan'ın kolu nehir yolunu tuttu. Tüfeklerin ıslandığı haberi gelince Washington'ın, Trenton'ı almaya kararlı olduğu için süngü kullanmaları yolunda yanıt verdiği söylenir. Yürüyüş sırasında bazı askerlerin soğuktan öldüğü de anlatılır.`,
      lesson: `Bir söylenti ne kadar işine geliyorsa o kadar kontrol etmeye değer. Düşmanın zayıf olduğuna inanmak istemek planlamada kestirmelere götürür.`,
      histTl: `Takviyesiz, iki kol halinde Trenton'a yürüdü`
    },
    {
      clock: `26 Aralık, 08.00`,
      title: `Trenton`,
      sit: `Saat 8 sularında iki kol neredeyse aynı anda kasabanın kenarına ulaştı. Hessen nöbetçileri bağırdı ve davullar çalmaya başladı. Kasabanın kuzeyindeki yüksekliği alırsan topların, kasabanın ana caddeleri King Street ve Queen Street'i baştan aşağı görebilir. Albay Rall karşı saldırı için adamlarını topluyor.`,
      rep: [
        { f: `Topçu Subayı`, t: `Topları kuzeydeki yüksekliğe koyarsak iki caddeyi de boydan boya ateş altına alabiliriz.` },
        { f: `Sol Kanattaki Gözcü`, t: `Güneydeki köprünün ötesinden büyük bir düşman kuvveti karşı saldırıya geliyor. Kuşatmayı fazla genişletirsek iki ateş arasında kalırız.`, why: `Ewing'in kuvveti geçemediği için köprünün ötesinde düşman takviyesi yoktu. Güneye giden adamlar kasabadan kaçmaya çalışan Hessenlilerin bir bölümüydü.` },
        { f: `Cephedeki Yüzbaşı`, t: `Hessenliler sokaklara çıkıp saf tutmaya çalışıyor.` }
      ],
      inv: `Güneydeki köprüye atlı bir ulak gönderdin. Köprünün ötesinde düşman takviyesi yok. Görünen yalnızca kaçan küçük Hessenli grupları.`,
      adv: {
        c: `Güneyden düşman takviyesi geldiğine dair bir rapor var. Kuşatmayı yayma. Kaçan düşmanı bırak ve kayıplarımızı az tut.`,
        a: `Evleri tek tek basalım ve son düşmana kadar kasabadan söküp atalım.`,
        d: `Yükseklikten ateş, sokakta duran düşmana en büyük zararı verir. Doğu çıkışını da kapatırsak daha azı kurtulur.`
      },
      flawWhy: `Minerva teyit edilmemiş “takviye” raporuna kapıldı. Burada kaçmasına izin verdiğin her düşman, başka bir gün yeniden savaşacağın düşmandır.`,
      opt: [
        { l: `Topları yüksekliğe koy ve çıkışları kapat`, d: `Kuzeydeki yükseklikten caddelere ateş aç ve kaçışı kesmek için doğu çıkışına adam dolaştır.`,
          ok: `Albay Rall'ın karşı saldırısı top ateşi altında dağıldı. Rall ölümcül yara aldı ve Hessenliler kasabanın doğusundaki bir meyve bahçesinde teslim oldu. Çarpışma yaklaşık bir saatte bitti.`,
          ng: `Kasabayı aldın ama birkaç yüz Hessenli güneydeki köprüden kaçtı.` },
        { l: `Evleri basıp tek tek ele geçir`, d: `Her düşmanı kasabadan sürmek için binaları birer birer al.`,
          ok: `Kasabayı aldın ama dar sokaklardaki çarpışmada çok adam kaybettin.`,
          ng: `Ev ev süren çarpışma uzadı ve Hessenlilerin birçoğu güneye kaçtı.`,
          tl: `Ev ev çarpışma. Kıta Ordusu ağır kayıp veriyor.` },
        { l: `Çemberi gevşet ve kaçan düşmanı bırak`, d: `Güneyden gelecek takviyeyi karşılamak için adamlarını yakın tut ve kasabayı almaya odaklan.`,
          ok: `Kasabayı az kayıpla aldın. Ama pek çok Hessenli kaçtı ve esir sayısı az.`,
          ng: `Kaçan Hessenliler Princeton'daki İngilizlere katıldı ve karşı saldırıya hazırlanıyor.`,
          tl: `Kasaba kaçış yolu açık bırakılarak alınıyor. Pek çok Hessenli kurtuluyor.` }
      ],
      hist: `Kıta Ordusu toplarını kuzeydeki yüksekliğe yerleştirdi ve Hessenlilerin sokaklarda kurmaya çalıştığı safları dağıttı. Albay Rall ölümcül yara aldı ve Hessenliler kasabanın doğusunda teslim oldu. Yaklaşık yirmi Hessenli öldü, yaklaşık 900'ü esir alındı. Amerikan kayıpları çok hafifti. Yaralılar arasında geleceğin başkanlarından James Monroe da vardı. Bu arada birkaç yüz Hessenli güneydeki köprüden kaçtı.`,
      lesson: `Düşmanın ne yapacağını varsayma. Yapmak istedikleri hamleleri onlardan önce kapat. Araziyi ve ateş gücünü kullanmak kendi kayıplarını düşük tutabilir.`,
      histTl: `Yükseklikteki toplarla karşı saldırıyı kırdı ve yaklaşık 900 esir aldı`
    },
    {
      clock: `26 Aralık, 12.00`,
      title: `Zaferden Sonra`,
      sit: `Kasaba senin. Elinde yaklaşık 900 esir, toplar ve malzeme var. Ama askerler bütün gece yürüdü, donmuş ve tümüyle tükenmiş durumda. Diğer iki kuvvet hiç geçmedi, yani nehrin bu yakasındaki tek ordu seninki. Princeton'da İngiliz birlikleri var. Esirlere nasıl davranılacağına da karar vermelisin. Daha önce teslim olan Kıta askerlerine düşmanın sert davrandığı anlatılıyor.`,
      rep: [
        { f: `Esirleri Koruyan Subay`, t: `Askerlerden bazıları bize yapılanların acısını esirlerden çıkarmak istiyor.` },
        { f: `Ordu Cerrahı`, t: `Pek çok askerin ayakları donmuş. Daha fazla yürürlerse bazıları ölebilir.` },
        { f: `Haberci`, t: `Albay Cadwalader'ın ve General Ewing'in kuvvetlerinin bugün nehri geçip bize katılacağını söylüyorlar.`, why: `İki kuvvet de o gün hâlâ geçmemişti. Cadwalader'ın kuvveti 27'sinde geçti; o sırada Washington'ın ana ordusu çoktan Pennsylvania'ya dönmüştü.` }
      ],
      inv: `Habercinin hikâyesinin nereden çıktığını araştırdın. Güneydeki kuvvetlerden gelen son haber, hâlâ geçmedikleri. Bugün birleşme umudu yok.`,
      adv: {
        c: `Askerler sınırda. Esirleri güvenli yakaya geri götürelim. Esirlere insanca davranırsak insanlar davamızın haklı olduğunu görür.`,
        a: `Rüzgâr arkamızdayken Princeton'ı da alalım. Düşman olan biteni hâlâ bilmiyor.`,
        d: `Takviyeler bugün bize katılırsa gücümüz neredeyse ikiye katlanır. Yeni aldığımız kasabayı bırakmak verimsiz.`
      },
      flawWhy: `Laplace “takviye geliyor” raporunu kontrol etmeden hesaplarını onun üzerine kurdu. Bitkin askerlerin durumunu ve yakındaki İngiliz birliklerinin hareketlerini de dışarıda bıraktı.`,
      opt: [
        { l: `Esirleri nehrin karşısına götür ve insanca davran`, d: `Aynı gün Pennsylvania'ya çekil. Esirlerden intikam alınmasını yasakla.`,
          ok: `Ordu esirleriyle nehri yeniden geçti. Esirler Philadelphia sokaklarında yürütüldü ve halk uzun zaman sonra ilk kez bir zafer gördü.`,
          ng: `Geri geçiş buz ve soğukla yeni bir boğuşma oldu; daha çok asker donma yüzünden yürüyemez hale geldi.` },
        { l: `Trenton'ı tut ve takviye bekle`, d: `Alınan kasabayı dayanak olarak kullan ve diğer kuvvetlerin sana katılmasını bekle.`,
          ok: `Takviyeler sonunda karşıya geçti. Ama kasabayı bitkin askerlerle tutmak ip üstünde yürümekti.`,
          ng: `Takviye gelmedi ve İngilizler Princeton'dan yaklaştı. Bitkin askerler kasabayı tutamadı.`,
          tl: `Ordu Trenton'ı tutuyor, ama takviye gelmiyor ve İngilizler yaklaşıyor.` },
        { l: `Doğruca Princeton'a yürü`, d: `İvmeden yararlanıp bir sonraki garnizonu da vur. Esirleri cephe gerisinde bırak.`,
          ok: `Princeton'daki düşman da geri çekildi. Ama askerler birbiri ardına yığıldı ve ordu sınırının ötesine zorlandı.`,
          ng: `Bitkin askerler daha ileri gidemedi. İngiliz karşı saldırısı zaferin kazanımlarını silip süpürdü.`,
          tl: `Ordu dinlenmeden Princeton'a yürüyor. Bitkin birlikler karşı saldırıya uğruyor.` }
      ],
      hist: `Washington esirleri aynı gün Pennsylvania'ya geri götürdü. Onlara insanca davranılmasını emrettiği söylenir. Esirler Philadelphia sokaklarında yürütüldü ve bazıları sonradan Amerika'ya yerleşti. Yıl sonunda Washington nehri yeniden geçti ve 3 Ocak'ta Princeton'da bir zafer kazandı.`,
      lesson: `Zaferin hemen ardından kendi sınırlarını saymaya en çok ihtiyaç duyduğun andır. Zaferi güvenceye alan bir sonraki hamle değil, kazandığını kaybetmemektir.`,
      histTl: `Esirlerle birlikte geri çekildi ve onlara insanca davrandı`
    }
  ]
};
