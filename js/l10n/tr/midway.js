window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.midway = {
  title: "Midway Muharebesi",
  sub: "Kader Sabahı",
  year: "Haziran 1942",
  place: "Kuzey Pasifik, Akagi uçak gemisinin köprüüstü",
  role: "Birinci Hava Filosu Komutanı",
  roleNote: "Koramiral Chuichi Nagumo'nun yerinde",
  meters: ["Uçak gemisi gücü", "Görev hedefleri", "Düşman bilgisi"],
  intro: [
    "Haziran 1942. Pearl Harbor'dan altı ay sonra Japon İmparatorluk Donanması Pasifik'te üstünlüğü elinde tutuyor.",
    "Birleşik Filo, Midway Adası'nı ele geçirmek için bir plan hazırladı. Amaç, Amerikan uçak gemilerini dışarı çekip yok etmek.",
    "Dört uçak gemisinden oluşan vurucu güç Kido Butai, adadaki üssü vurmalı ve ortaya çıkacak Amerikan uçak gemilerini de vurmalı. Aynı anda iki hedef taşıyor.",
    "Sen Birinci Hava Filosu Komutanısın. Sancak gemisi Akagi'nin köprüüstünde duruyorsun. Tüm saatler yerel saattir."
  ],
  endings: [
    { title: "Güç Korundu", text: "Görevin hedeflerine ulaşılamadı. Ama uçak gemilerinin ve tecrübeli uçuş mürettebatının çoğunu eve getirdin. Savaş sürüyor." },
    { title: "Pahalı Bir Berabere", text: "Ağır kayıplar verdin ama Amerikalılara da sert bir darbe vurdun. Yine de kaybettiğin tecrübeli adamların yerini doldurmak kolay olmayacak." },
    { title: "Uçak Gemisi Gücü Yok Edildi", text: "Uçak gemisi gücü ezici bir darbe aldı. Bu günden itibaren Pasifik Savaşı'nın seyri dönmeye başlıyor." }
  ],
  epilogue: "Tarihte Japon Donanması dört uçak gemisi (Akagi, Kaga, Soryu, Hiryu), bir ağır kruvazör ve pek çok tecrübeli uçucu ile teknisyen kaybetti. Amerikalılar Yorktown uçak gemisini ve bir muhrip kaybetti. Bu muharebeden sonra Pasifik Savaşı'nda inisiyatif Amerika Birleşik Devletleri'ne geçti.",
  turns: [
    {
      clock: "4 Haziran, 04.30",
      title: "Keşif Ağı",
      sit: "Midway saldırısı için dört uçak gemisine (Akagi, Kaga, Hiryu, Soryu) komuta ediyorsun. 108 uçaktan oluşan ilk hücum dalgası havalanmaya başladı. Birleşik Filo karargâhı Midway yakınında Amerikan uçak gemisi olmadığına inanıyor. Plan, yedi keşif hattının her birine birer keşif uçağı göndermek. Ama ağır kruvazör Tone'un 4 numaralı deniz uçağı arızalı bir mancınık yüzünden gecikiyor.",
      rep: [
        { f: "Birleşik Filo Karargâhı", t: "Amerikan uçak gemisi gücü Pearl Harbor yakınlarında; Midway saldırısından sonra denize açılması bekleniyor.", why: "Amerikalılar Japon deniz şifresi JN-25'i kırmış ve planın ana hatlarını öğrenmişti. Üç Amerikan uçak gemisi (Enterprise, Hornet, Yorktown) çoktan Midway'in kuzeydoğusunda pusuda bekliyordu." },
        { f: "Hava Kurmay Subayı", t: "Keşfe ayırdığımız her uçak, Midway saldırısından eksilen bir uçak demek." },
        { f: "Ağır kruvazör Tone", t: "4 numaralı deniz uçağı mancınık arızası nedeniyle yaklaşık 30 dakika gecikiyor." }
      ],
      inv: "Düşmanın telsiz trafiğini kontrol ettiriyorsun. Midway çevresinde ve kuzeydoğuda trafik normalden yoğun.",
      adv: {
        c: "Keşif ağı çok seyrek. Vurucu gücümüzden biraz feragat etmek pahasına da olsa düşman uçak gemisi olmadığını doğrulamalıyız.",
        a: "Karargâh düşman uçak gemisi olmadığını söylüyor. Her şeyi saldırıya koymalıyız.",
        d: "Mevcut plan geçmiş harekâtlardan hareketle en uygun hale getirildi. Değiştirmenin yaratacağı karışıklığın maliyeti daha büyük."
      },
      flawWhy: "Ares, karargâhın “düşman uçak gemisi yok” inancını doğrulanmış bir gerçek saydı.",
      opt: [
        { l: "Plandaki gibi yedi keşif uçağı gönder", d: "Her hatta bir uçak. Tone'un 4 numaralı uçağının gecikmesini bekle.", ok: "Keşif uçakları kendilerine ayrılan hatlarda yola çıktı. Ağ seyrek ama vurucu gücün yerinde.", ng: "Keşif ağı seyrekti ve geciken Tone 4 numaralı uçağa ayrılan sektör boş kaldı." },
        { l: "Ağı sıklaştırmak için iki dalga uçur", d: "Vurucu güçten birkaç uçak al ve sonradan ikinci bir keşif dalgası gönder. Düşman uçak gemisi olmadığını doğrula.", ok: "İkinci dalga kuzeydoğudaki bir Amerikan filosunun izlerini erkenden yakaladı.", ng: "Ağ sıklaştı ama yoğun bulutlar gözlemi geciktirdi. Yine de düşmanın nerede olmadığını daralttın.", tl: "İki aşamalı keşif Amerikan filosunu erken buluyor" },
        { l: "Keşfi kıs, hücuma uçak ekle", d: "Düşman uçak gemisi olmadığını varsay ve her şeyi Midway'e yükle.", ok: "Midway üssüne vurulan darbe daha ağır oldu. Ama çevrendeki deniz gözetimsiz.", ng: "Amerikan hücum uçakları keşfin boş bıraktığı yerden ortaya çıktı.", tl: "Daha dar keşif Amerikan filosunun bulunmasını çok geciktiriyor" }
      ],
      hist: "Nagumo plandaki gibi yedi keşif uçağı gönderdi. Tone'un 4 numaralı uçağı yaklaşık 30 dakika geç havalandı. Amerikan uçak gemisi gücü onun sektöründeydi.",
      lesson: "Planı “düşman orada olmamalı” varsayımına kuruyorsan, bu varsayım yanlışsa bunu ilk senin fark edeceğin bir yol da kur.",
      histTl: "Yedi keşif uçağı havalanıyor. Tone'un 4 numaralı uçağı yaklaşık 30 dakika geç"
    },
    {
      clock: "4 Haziran, 07.00",
      title: "İkinci Saldırı Gerekli",
      sit: "Midway hücumunun lideri Yüzbaşı Joichi Tomonaga işaret gönderdi: “İkinci saldırı gerekli.” Adanın pistleri hâlâ kullanılabiliyor. Adadan kalkan Amerikan uçakları saldırmayı sürdürüyor. Güvertelerinde, düşman uçak gemisi çıkarsa diye torpido ve zırh delici bomba yüklü hücum uçakları hazır bekliyor.",
      rep: [
        { f: "Hücum lideri Yzb. Tomonaga", t: "“İkinci saldırı gerekli.”" },
        { f: "Gözcüler", t: "Midway'den kalkan Amerikan torpido uçakları ve bombardıman uçakları filoya tekrar tekrar saldırıyor. Şu ana dek isabet yok." },
        { f: "Keşif uçakları", t: "“Şimdiye kadar hiçbir keşif hattında düşman görülmedi.”", why: "“Görülmedi”, “orada yok” demek değildir. Bu noktada, geç havalanan Tone 4 numaralı uçak henüz sektörünün uzak ucuna ulaşmamıştı." }
      ],
      inv: "Her keşif uçağının konumunu kontrol ediyorsun. Tone'un 4 numaralı uçağı henüz keşif hattının sonuna varmadı. Kuzeydoğuya daha bakılmadı bile.",
      adv: {
        c: "Keşif tamamlanana kadar gemilere karşı silah yükünü bozmamalıyız. Düşman uçak gemisi çıkarsa bu bizim kozumuz.",
        a: "Adadaki üssün işini bitirmeden saldırılar durmayacak. Hemen silah yükünü değiştirip ikinci hücumu kaldırın.",
        d: "Belirsizlik yüksekken gücü bölmek, beklenen değer açısından sağlam tercihtir."
      },
      flawWhy: "Laplace “bölmek riski azaltır” genel kuralını uyguladı. Oysa uçak gemisi savaşında yarım güçte bir hücum iki hedefin hiçbirine kesin darbe vuramaz.",
      opt: [
        { l: "Yedek uçaklara kara bombası yükle", d: "Midway üssüne ikinci hücuma öncelik ver. Silah değişimi bir saatten fazla sürecek.", ok: "Hangarlarda silah değişimi başladı. Güverte altında her yerde bombalar ve torpidolar var.", ng: "Çalışma ilerledikçe gemilerde karışıklık yayılmaya başladı." },
        { l: "Gemilere karşı silah yükünü koru", d: "Keşif sonuçları gelene kadar düşman uçak gemilerine karşı tetikte kal.", ok: "Düşman filosu haberi geldiğinde vurucu güç hemen havalanmaya hazırdı.", ng: "Adadan gelen saldırılar sürdü ama gemilere karşı vurucu gücün hâlâ elinde.", tl: "Gemi karşıtı yük korunuyor. Uçak gemisi bulunduğu anda karşılık vermeye hazır" },
        { l: "Yalnızca yarısına kara bombası yükle", d: "İki olasılığa da yarım hazırlan.", ok: "İkisine de hazırlandın ama her hücum grubu etki edemeyecek kadar küçüktü.", ng: "Çalışmanın karmaşası içinde iki hücum grubu da uzun süre havalanamadı.", tl: "Güç ikiye bölünüyor ve iki hücum da yeterince güçlü olmuyor" }
      ],
      hist: "Saat 07.15 sularında Nagumo, yedek hücum uçaklarının silah yükünün kara bombalarıyla değiştirilmesini emretti.",
      lesson: "“Bulunamadı” ile “orada yok”u ayır. Aramayı henüz bitirmediğin yerleri her zaman bil.",
      histTl: "Yedek uçaklara kara bombası yüklenmesini emrediyor"
    },
    {
      clock: "4 Haziran, 07.40",
      title: "On Düşman Gemisi",
      sit: "Silah değişiminin ortasında Tone'un 4 numaralı uçağından bir rapor geliyor: “Düşman gemisi olduğu görülen on gemi tespit edildi.” Gemi türleri bilinmiyor. Aralarında uçak gemisi var mı, yok mu? İş yarım. Hangarlar sökülen torpidolar ve kara bombalarıyla karmakarışık.",
      rep: [
        { f: "Tone 4 numaralı uçak", t: "“Düşman gemisi olduğu görülen on gemi tespit edildi. Midway'den 10 derece istikametinde, 240 mil.”" },
        { f: "Hava Kurmay Subayı", t: "On gemilik bir filonun uçak gemisi olmadan seyrettiğine inanmak güç." },
        { f: "Muhabere Subayı", t: "Kruvazör ve muhriplerden oluşan bir su üstü gücü olmalı. Uçak gemisi olsaydı önce onu bildirirlerdi.", why: "Keşif uçağı gemi türlerini belirlemekte zorlanıyordu. Yaklaşık 40 dakika sonra raporu “uçak gemisi olduğu görülen bir gemi” diye düzeltildi. Gerçekte üç uçak gemisi vardı." }
      ],
      inv: "Tone'un 4 numaralı uçağına emir veriyorsun: “Gemi türlerini doğrula ve teması koru.” Yanıtı beklerken zaman akmaya devam ediyor.",
      adv: {
        c: "Uçak gemisi varmış gibi davranmalıyız. Yanılırsak yalnızca zaman kaybederiz. Haklı çıkarsak filoyu kurtarırız.",
        a: "Türlerini bile bilmediğimiz bir su üstü gücü bizi yoldan çıkarmamalı. Adayı planlandığı gibi vurun.",
        d: "Çok az bilgiyle verilen kararların hata olasılığı yüksektir. Akılcı yol daha fazla bilgi beklemektir."
      },
      flawWhy: "Laplace beklemenin maliyetini hesaba katmadı. Biz beklerken Amerikan hücum uçakları yoldaydı.",
      opt: [
        { l: "İşi durdur, gemi karşıtı silaha dön", d: "En kötü duruma, orada bir uçak gemisi olduğuna hazırlan. Sökülen torpidoları yeniden yükle.", ok: "Gemi karşıtı saldırı için yeniden yükleme başladı. Hazırlığın artık en kötü duruma dönük.", ng: "Emir değişikliği hangarları daha da büyük bir karmaşaya soktu. Sökülen kara bombaları güvertede öylece duruyor." },
        { l: "Değişime devam, Midway'e öncelik", d: "Kimliği belirsiz güçle sonra ilgilen.", ok: "Midway hücumu hazırlıkları ilerledi. Ama kuzeydoğudaki filo hâlâ belirsiz.", ng: "Uçak gemili bir düşman filosunu gözden kaçırdın ve vurucu gücün yalnızca kara bombalarıyla yüklüydü.", tl: "Düşman filosu raporunu geçiştirip Midway'e yeni bir hücuma öncelik veriyor" },
        { l: "Gemi türleri belli olana dek bekle", d: "Belirsiz bilgiyle emirleri tekrar tekrar değiştirmek yalnızca karışıklık yaratır. Teyidi bekle.", ok: "Yaklaşık 40 dakika sonra rapor geldi: “Uçak gemisi olduğu görülen bir gemi.” Ama bu sırada iş durmuştu.", ng: "Beklerken iş durdu ve iki hazırlık da ilerlemedi.", tl: "Gemi türlerinin doğrulanmasını bekliyor. İş 40 dakika duruyor" }
      ],
      hist: "Saat 07.45 sularında Nagumo silah değişimini durdurdu ve gemi karşıtı saldırı hazırlığı emretti. Saat 08.20 sularında Tone'un 4 numaralı uçağı bildirdi: “Düşmana arka mevzide, uçak gemisi olduğu görülen bir gemi eşlik ediyor.”",
      lesson: "Bilgi eksikse, yanıldığında en pahalıya patlayacak olasılığa göre hazırlan. Beklemenin de bir bedeli vardır.",
      histTl: "Silah değişimi durduruluyor. Ardından: “uçak gemisi olduğu görülen bir gemi”"
    },
    {
      clock: "4 Haziran, 08.30",
      title: "Şimdi mi, Hazır Olunca mı?",
      sit: "Artık açıkta Amerikan uçak gemileri olduğundan kuşku yok. Tepende Midway'den dönen hücum gücü, yakıtı neredeyse bitmiş halde dolanıyor. Adadan kalkan Amerikan uçakları hâlâ saldırıyor ve filoyu koruyan avcıların yakıtı ve cephanesi tükeniyor. Hiryu'daki Tümamiral Tamon Yamaguchi'den bir işaret geliyor: “Hücum kuvvetinin derhal kaldırılmasının uygun olacağı mütalaa edilmektedir.”",
      sitIf: [
        "Hazırlıkların karşılığını verdi. Gemi karşıtı silahlanmış bir hücum gücü güvertede sıralanmış. Ama tepende Midway'den dönen hücum gücü, yakıtı neredeyse bitmiş halde dolanıyor. Adadan kalkan Amerikan uçakları hâlâ saldırıyor. Hiryu'daki Tümamiral Tamon Yamaguchi'den bir işaret geliyor: “Hücum kuvvetinin derhal kaldırılmasının uygun olacağı mütalaa edilmektedir.”"
      ],
      rep: [
        { f: "Tümamiral Tamon Yamaguchi (Hiryu)", t: "“Hücum kuvvetinin derhal kaldırılmasının uygun olacağı mütalaa edilmektedir.”" },
        { f: "Hava Subayı", t: "Şu anda yalnızca pike bombardıman uçaklarının bir kısmını kaldırabiliriz. Neredeyse hiç avcı refakati veremeyiz. Dönen uçakların alınması gecikecek ve yakıtı biten bazıları denize inecek." },
        { f: "Seyir Subayı", t: "Amerikan uçak gemileri hücum kaldırsa bile henüz iki saatlik yol var.", why: "Amerikan uçak gemileri uçaklarını çoktan kaldırmıştı. Hornet ve Enterprise'ın hücum grupları saat 07.00'den hemen sonra havalanmaya başlamıştı." }
      ],
      inv: "Gözcülere ve telsiz dinleme ekiplerine gözetimi artırmalarını emrediyorsun. Birkaç Amerikan uçak telsiz yayını geliyor. Amerikan uçak gemileri büyük olasılıkla uçaklarını çoktan kaldırdı.",
      adv: {
        c: "Refakatsiz bir hücum, bu sabahki Amerikan uçakları gibi yok edilebilir. Önce uçakları alın, sonra hepsini tam güçle birden vurun.",
        a: "Amiral Yamaguchi haklı. Kusursuz bir düzen beklersek önce onlar vurur.",
        d: "Seyir Subayı düşman hücumunun iki saat uzakta olduğunu tahmin ediyor. En iyi hamle mesafeyi açıp yeniden düzenlenmek."
      },
      flawWhy: "Laplace Seyir Subayı'nın tahminini doğrudan hesaba kattı. En önemli değişkeni, düşmanın uçaklarını çoktan kaldırıp kaldırmadığını hiç kontrol etmedi.",
      opt: [
        { l: "Uçakları al, sonra tam güçle vur", d: "Tepedeki hücum gücünü al ve avcı refakatli düzgün bir hücum hazırla.", ok: "Uçakların alınması tamamlandı ve hücum hazırlıkları ilerliyor. Amerikan uçak gemilerine yaklaşmak için kuzeye dönüyorsun.", ng: "Saat 10.20'den hemen sonra Amerikan pike bombardıman uçakları bulutların arasındaki bir açıklıktan belirdi. Akagi, Kaga ve Soryu art arda vuruldu ve alevlere gömüldü." },
        { l: "Eldekini hemen şimdi kaldır", d: "Az refakatle bile olsa inisiyatifi ele al. Dönen uçakların bir kısmının denize ineceğini kabullen.", ok: "Eksik bir hücum gücü havalandı. Artık Amerikan uçak gemilerine bir darbe vurma şansı var.", ng: "Küçük hücum gücü Amerikan avcıları tarafından durduruldu. Güvertede mürettebat uçak almakla meşguldü ve filo savunmasız kaldı.", tl: "Refakatsiz bir hücumu hemen kaldırıyor" },
        { l: "Şimdilik kuzeye çekil, toparlan", d: "Düşmanla mesafeyi aç, uçak alma ve yeniden düzenlenme için zaman kazan.", ok: "İlk Amerikan dalgası boş denizi vurdu. Ama Midway zaman çizelgesi iyice bozuldu.", ng: "Çekilme çok geç kaldı. Amerikan pike bombardıman uçakları filoyu uçak alırken yakaladı.", tl: "Filoyu kuzeye çekiyor ve harekâtın zaman çizelgesi çöküyor" }
      ],
      hist: "Nagumo önce uçaklarını almayı, hazır olunca vurmayı seçti. Saat 10.20'den hemen sonra Amerikan pike bombardıman uçakları Akagi, Kaga ve Soryu'ya saldırdı ve üçü de dakikalar içinde alevler içinde kaldı. Bu, “Kaderi Belirleyen Beş Dakika” olarak bilinir; ancak yeni araştırmalar hücum gücünün havalanmak üzere olduğu iddiasını reddediyor. Hangi yolu seçerse seçsin, şansı belki de zayıftı.",
      lesson: "Bazı durumlarda iki tarafın da sağlam gerekçeleri vardır. O zaman önemli olan sonuç değil, neyi varsaydığını ve neyi öne koyduğunu açıklayabilmendir.",
      histTl: "Akagi, Kaga ve Soryu pike bombardıman uçaklarınca vurulup tutuşuyor"
    },
    {
      clock: "4 Haziran, 11.00",
      title: "Son Uçak Gemisi",
      sit: "Akagi, Kaga ve Soryu yanıyor. Yalnızca Hiryu hasarsız. Sancağını hafif kruvazör Nagara'ya taşıdın. Hiryu'daki Tümamiral Yamaguchi işaret veriyor: “Hava harekâtının komutasını şimdi devralıyorum.”",
      sitIf: [
        "Amerikan pike bombardıman uçakları uçak gemilerinin bir kısmını ateşe verdi. Kararların hasarı tarihteki kayıpların altında tuttu ama filo ağır yara aldı. Hiryu'daki Tümamiral Yamaguchi işaret veriyor: “Hava harekâtının komutasını şimdi devralıyorum.” Kalan uçak gemilerinle karşı saldırıya mı geçeceksin, yoksa çekilecek misin?"
      ],
      rep: [
        { f: "Tümamiral Tamon Yamaguchi", t: "“Hava harekâtının komutasını şimdi devralıyorum.”" },
        { f: "Keşif", t: "En az bir Amerikan uçak gemisi var. Başkaları da olabilir." },
        { f: "Filo Kurmay Subayı", t: "Amerikalıların tek bir uçak gemisi kaldı. Hiryu'dan yapılacak bir karşı saldırı durumu eşitleyebilir.", why: "Üç Amerikan uçak gemisi vardı. Hiryu'nun hücum grupları Yorktown'a ağır hasar verdi ama ardından Hiryu, Enterprise ve Hornet'in saldırılarıyla kaybedildi." }
      ],
      inv: "Esir alınan Amerikan havacılarının ifadelerini kontrol ediyorsun. Üç Amerikan uçak gemisi olduğunu söylüyorlar.",
      adv: {
        c: "Bir kayıp daha tüm savaşı tehlikeye atar. Kalan gemileri ve adamları eve getirmeliyiz.",
        a: "Geriye yalnızca bir düşman uçak gemisi kaldı. Hiryu onunla darbe alıp verirse yeniden eşitleniriz.",
        d: "Donanmamız gece muharebesi becerisinde üstün. Gece su üstü gemileriyle yaklaşmak en yüksek beklenen değeri sunar."
      },
      flawWhy: "Ares, “geriye yalnızca bir düşman uçak gemisi kaldı” şeklindeki doğrulanmamış raporu gerçek saydı. Kaybedileni geri kazanma arzusu da yargısını bulandırıyordu.",
      opt: [
        { l: "Hiryu ile karşı saldırıya geç", d: "Hava harekâtını Amiral Yamaguchi'ye bırak ve kalan uçak geminle Amerikan uçak gemilerine karşılık ver.", ok: "Hiryu'nun hücum gücü Yorktown'a isabet kaydetti. Ama kalan Amerikan uçak gemileri sapasağlam ve Hiryu avlanıyor.", ng: "Hiryu'nun hücum gücü Yorktown'a hasar verdi. Ama akşam Hiryu da pike bombardıman uçaklarınca vurulup tutuştu." },
        { l: "Tüm gemilere çekilme emri ver", d: "Kalan gemileri ve adamları eve getir.", ok: "Hiryu, birçok başka gemi ve uçuş mürettebatı eve döndü. Bu tecrübeli adamları korumak, sonraki muharebelerde büyük önem taşıyacaktı.", ng: "Çekilme sırasında takip edildin ama ana güç kurtuldu.", tl: "Hiryu ile çekiliyor. Tecrübeli uçuş mürettebatının çoğu kurtuluyor" },
        { l: "Su üstü gemileriyle gece savaşı ara", d: "Gece Amerikan uçak gemilerine yaklaş ve yakın mesafeden savaş.", ok: "Gece denizinde Amerikan filosundan iz yoktu. Amerikalılar mesafelerini korumuş ve gece çatışmasından kaçınmıştı.", ng: "Şafakta filo fazla yaklaşmıştı ve Amerikan uçaklarının saldırısına açık kaldı.", tl: "Su üstü gemileri gece savaşı için ileri atılıyor ama Amerikan filosu uzaklaşıyor" }
      ],
      hist: "Hiryu'nun iki hücumu Yorktown'u ağır hasarlı bıraktı. Ama saat 17.00 sularında Hiryu da pike bombardıman uçaklarınca vurulup tutuştu. Tümamiral Yamaguchi gemisiyle birlikte battı. Ertesi gün şafaktan önce Birleşik Filo Başkomutanı Amiral Isoroku Yamamoto harekâtı iptal etti.",
      lesson: "Kayıpları geri kazanmaya yönelik kararlar kayıpları daha da büyütme eğilimindedir. Yalnızca buradan sonraki en iyi hamleyi düşün.",
      histTl: "Hiryu da tutuşuyor. Ertesi gün Amiral Yamamoto harekâtı iptal ediyor"
    }
  ]
};
