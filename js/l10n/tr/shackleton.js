window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.shackleton = {
  title: "Endurance",
  sub: "28 Kişinin Hepsini Eve Getir",
  year: "1915–1916",
  place: "Weddell Denizi, Antarktika",
  role: "Keşif Seferi Lideri",
  roleNote: "Ernest Shackleton'ın yerinde",
  meters: ["Ekibin morali", "Yiyecek ve malzeme", "Beden gücü"],
  intro: [
    "Ağustos 1914'te Ernest Shackleton önderliğindeki İmparatorluk Transantarktik Keşif Seferi Britanya'dan yola çıktı.",
    "Hedef: Antarktika kıtasını ilk kez baştan başa geçmek.",
    "Ama daha karaya ulaşamadan, keşif gemisi Endurance Weddell Denizi'ndeki buz kütlelerine sıkışıp kaldı.",
    "28 adamın lideri sensin. Dış dünyayla hiçbir bağlantı yok. Kimse yardıma gelmeyecek."
  ],
  endings: [
    { title: "Herkes Evde", text: "28 adamın tamamı evine döndü. Tek bir kişi bile kaybedilmedi. Hedefe ulaşılamadı ama lider olarak görevini yaptın." },
    { title: "Evdeyiz, Ama Bedeliyle", text: "Adamların çoğu sağ salim eve döndü. Ama o donmuş topraklarda asla telafi edilemeyecek bir kayıp bıraktın." },
    { title: "Beyaz Sessizlik", text: "Kurtarma gemisi sonunda geldiğinde adada neredeyse hiç kimse kalmamıştı." }
  ],
  epilogue: "Tarihte Endurance ekibinin 28 adamının tamamı sağ salim eve döndü. Tek bir kişi bile kaybedilmedi. Kıta geçişi hiç gerçekleşmedi ama Shackleton hâlâ uç koşullarda liderliğin örneği olarak anılır. Ancak kıtanın öbür tarafında ikmal depoları kuran Ross Denizi ekibinden üç adam hayatını kaybetti.",
  turns: [
    {
      clock: "27 Ekim 1915",
      title: "Gemi Terk Edilsin mi?",
      sit: "Endurance dokuz aydır Weddell Denizi'nin buzlarına sıkışmış durumda. Buzun baskısı gövdeyi eziyor ve sonunda içeri su girmeye başladı. 28 kişisiniz. En yakın kara yüzlerce kilometre uzakta. Dış dünyayla haberleşmenin hiçbir yolu yok.",
      rep: [
        { f: "Kaptan Frank Worsley", t: "Omurga eğrildi, kıçtan sürekli su giriyor. Pompalar yetişemiyor." },
        { f: "Mürettebattan biri", t: "Perdeleri desteklersek gemi biraz daha dayanabilir.", why: "Gemi buzun baskısıyla eziliyordu. Yaklaşık bir ay sonra, 21 Kasım'da Endurance tamamen battı." },
        { f: "Meteorolog", t: "Bahar geldi, buz çözülmeye başlıyor. Ama kırılan buzlar gemiye daha da sert bastırıyor." }
      ],
      inv: "Kaptan Worsley ile gemiyi inceliyorsun. Gövde buzla burulmuş. Ne kadar destek koyarsan koy yetişmez.",
      adv: {
        c: "Gemi dayanmayacak. Malzemeleri ve filikaları hâlâ indirebiliyorken ayrılmalıyız.",
        a: "Buzun üstünde oturmak kurtarma getirmez. Hemen karaya doğru yürümeye başlayalım.",
        d: "Gemide sıcaklık ve yiyecek deposu var. Hayatta kalma süresi en uzun gemide."
      },
      flawWhy: "Laplace hayatta kalma süresini geminin olduğu gibi kalacağını varsayarak hesapladı. Geminin batmasına kalan süre modelde yoktu.",
      opt: [
        { l: "Gemiyi terk et, her şeyi buza indir", d: "Üç cankurtaran filikasını, yiyeceği ve çadırları dışarı taşı, buzun üstünde kamp kur.", ok: "Adamlar malzemeleri hızlı ve düzenli biçimde dışarı çıkardı. Shackleton'ın onlara “Gemi ve erzak gitti, o halde artık eve dönüyoruz” dediği aktarılır.", ng: "Malzemeler zamanında çıkarıldı. Ama adamlar yuvaları olan gemiyi yitirince morali bozuldu." },
        { l: "Gemide kal, destekle ve su boşalt", d: "Gemi hâlâ yüzüyor. Dayanabildiğin kadar dayan.", ok: "Gemi bir süre dayandı ama birkaç gün sonra kaçmaktan başka çare kalmadı. Malzemenin azı kurtarılabildi.", ng: "Gece gövde birden çöktü ve adamlar malzemenin çoğunu bırakıp buza kaçtı.", tl: "Gemide fazla kalıyor, malzemenin çoğunu yitirerek kaçıyor" },
        { l: "Hemen buz üstünden karaya yürü", d: "Filikaları kızaklara yükle ve en yakın karaya doğru yürümeye başla.", ok: "Yürüyüş başladı ama karmakarışık basınç buzları yolu kesti. Üç günde yalnızca birkaç kilometre ilerlediler.", ng: "Ağır filikaları çekmek adamları günler içinde tüketti. Güçleri ciddi biçimde azaldı.", tl: "Karaya doğru zorlu buz yürüyüşüne girişip adamları tüketiyor" }
      ],
      hist: "Shackleton 27 Ekim'de gemiyi terk etti ve buzun üstünde kamp kurdu. Endurance 21 Kasım'da battı. Karaya doğru bir yürüyüş de denedi ama basınç buzları yolu kesince vazgeçti.",
      lesson: "“Hâlâ iyi durumdayız” diye düşünme gerekçenin yalnızca her şeyin olduğu gibi kalacağı varsayımına dayanıp dayanmadığını kontrol et.",
      histTl: "Gemiyi terk edip buzun üstünde kamp kuruyor"
    },
    {
      clock: "30 Ekim 1915",
      title: "Ne Taşınacak?",
      sit: "Filikalarla birlikte kızaklarla yol almak için yük en aza indirilmeli. Yiyecek, çadır, pişirme takımı, filikalar. Adamların kişisel eşyaları da ağırlık yapıyor.",
      rep: [
        { f: "İkinci komutan Frank Wild", t: "Adamların kişisel eşyaları toplamda birkaç yüz kilo ediyor." },
        { f: "Dr. Macklin", t: "Sürüklenme uzarsa, kırılmış bir moral herhangi bir yaralanmadan daha tehlikeli olur." },
        { f: "Mürettebattan biri", t: "Lüks eşya kimseyi hayatta tutmaz. Hepsini atmalıyız.", why: "Uç koşullarda moral doğrudan hayatta kalmaya bağlıydı. Shackleton bançonun “hayati bir zihin ilacı” olarak saklanmasını sağladı." }
      ],
      inv: "Konuyu doktorla görüşüyorsun. Tekdüzelik ve umutsuzluk uzadıkça uykusuzluğun ve kavgaların kolayca yayıldığını söylüyor.",
      adv: {
        c: "Ağırlığı azaltın ama adamları bir arada tutan şeyi kesip atmayın.",
        a: "Tek bir istisna yaparsanız disiplin çöker. Herkese aynı kural.",
        d: "Hayatta kalmaya yaramayan eşyalar için en uygun ağırlık sıfırdır."
      },
      flawWhy: "Laplace “hayatta kalmaya yarayan şeyleri” yalnızca fiziksel ihtiyaçlar olarak tanımladı. Görünmez bir kaynak olan morali dışarıda bıraktı.",
      opt: [
        { l: "Eşya 2 libre, moral için istisna", d: "Lider önce kendi altın paralarını atar. Ama Hussey'nin bançosu “zihin ilacı” olarak gelir.", ok: "Altın paralarını kara ilk atan Shackleton oldu. Adamlar onu örnek aldı. Geceleri kampta banço sesi yankılandı.", ng: "Bazıları söylendi ama liderin kendi eşyalarını attığını görünce adamların çoğu uydu." },
        { l: "Her adamın kararına bırak", d: "Adamlara yetişkin gibi güven.", ok: "Kişisel eşya daha fazla oldu ama şikâyet az. Yük ağır.", ng: "Çok eşyası olanlarla az olanlar arasında haksızlık duygusu büyüdü ve tartışmalar çıktı.", tl: "Eşyayı her adamın kararına bırakıp ağır yük ve kırgınlıkla boğuşuyor" },
        { l: "Herkese asgari, hiçbir lüks yok", d: "İstisna yok. Adaletten ve yükün hafifliğinden taviz verme.", ok: "Yük hafifledi. Ama kamptaki uzun geceler sessizleşti, adamlar giderek daha az konuşur oldu.", ng: "Keyif alacakları hiçbir şey kalmayınca adamlar daha sinirli oldu ve daha çok kavga etti.", tl: "Tüm lüksleri yasaklıyor. Uzun sürüklenmede moral çöküyor" }
      ],
      hist: "Shackleton kişisel eşyaları yaklaşık 2 libreyle (yaklaşık 900 g) sınırladı ve örnek olmak için kendi altın paralarını ve bir Kutsal Kitap'tan sayfaları attı. Ama meteorolog Leonard Hussey'nin bançosunu “hayati bir zihin ilacı” olarak yanlarına aldırdı.",
      lesson: "Karar verirken moral ve güven gibi görünmez kaynakları da görünenlerle aynı deftere yaz.",
      histTl: "Kişisel eşyayı yaklaşık 2 libreyle sınırlıyor. Banço istisna"
    },
    {
      clock: "9 Nisan 1916",
      title: "Buz Parçalanıyor",
      sit: "Sürüklenme beş ay sürdü. Kampın altındaki buz parçalanmaya başladı. Üç filikayla, James Caird, Dudley Docker ve Stancomb Wills ile denize açılma vakti geldi. Hangi adaya yöneleceğine karar vermelisin.",
      rep: [
        { f: "Kaptan Frank Worsley", t: "Akıntılar ve rüzgârlar düşünülürse ulaşması en kolay yer kuzeydeki Fil Adası. Ama ıssız ve kurtarma gemileri neredeyse hiç geçmiyor." },
        { f: "İkinci komutan Frank Wild", t: "Batıdaki Deception Adası'nda balina avcıları için bir kulübe ve erzak olabilir. Ama uzak." },
        { f: "Mürettebattan biri", t: "Buzun üstünde hiç değilse batmayız. Denize açılmak daha tehlikeli.", why: "Ayağınızın altındaki buz giderek daha küçük parçalara ayrılıyordu. Üstünde kalmak, er ya da geç denize düşmek demekti." }
      ],
      inv: "Worsley ile akıntıları yeniden ölçüyorsun. Batıya giden akıntı zayıf. Deception Adası'na ulaşmak çok zor olacak.",
      adv: {
        c: "Kesin ulaşabileceğimiz karaya gitmeliyiz. Kurtarmayı sonra düşünürüz.",
        a: "Issız bir adaya ulaşmak bizi kurtarmaz. Erzak olabilecek Deception Adası'na oynayalım.",
        d: "Kurtarılma olasılığını hesaba katınca, balina avcılarının uğradığı Deception Adası'nın beklenen değeri daha yüksek."
      },
      flawWhy: "Laplace yalnızca filikalar ulaşırsa kurtarılma olasılığını karşılaştırdı. Adamların oraya varmadan tükenme olasılığını hesaba katmadı.",
      opt: [
        { l: "Yakındaki Fil Adası'na yönel", d: "Önce kesin biçimde karaya çık. Kurtarmayı oradan planla.", ok: "Denizde yedi günün ardından ekip Fil Adası'na çıktı. 497 gün sonra ilk kez karaya basmışlardı.", ng: "Dondurucu yolculukta adamların çoğunda soğuk yanığı oluştu. Yine de hepsi Fil Adası'na çıktı." },
        { l: "Uzaktaki Deception Adası'na yönel", d: "Erzaka ve kurtarılma şansına oyna.", ok: "Acımasız bir yolculuğun ardından adaya ulaştılar. Ama kulübede pek az şey vardı.", ng: "Akıntı onları geri itti ve filikalar günlerce hırçın denizde dolandı. Adamlar sınırlarına yaklaştı.", tl: "Deception Adası'na yöneliyor ama akıntı onu geri itiyor" },
        { l: "Buzun üstünde kal", d: "Denize açılmak yerine buzda daha iyi bir fırsat bekle.", ok: "Buz bir süre dayandı ama sonunda denize açılmaktan başka çare kalmadı.", ng: "Gece buz yarıldı ve adamlar neredeyse çadırlarıyla birlikte denize düşüyordu.", tl: "Buzda kalıyor ve buz parçalanınca güçlükle kurtuluyor" }
      ],
      hist: "Ekip 9 Nisan'da filikalara bindi. Denizde yedi günün ardından 15 Nisan'da Fil Adası'na çıktılar. 497 gün sonra ilk kez karaya basıyorlardı.",
      lesson: "Yalnızca en iyi sonucun olasılığını karşılaştırma. Oraya varamadan başarısız olma olasılığını da hesaba kat.",
      histTl: "Fil Adası'na çıkıyor. 497 gün sonra ilk kara"
    },
    {
      clock: "24 Nisan 1916",
      title: "Altı Kişiyi Seçmek",
      sit: "Fil Adası'na kurtarma gelmeyecek. Yaklaşık 1.300 km ötede, South Georgia'da bir balina istasyonu var. Tek yol, yaklaşık 7 m boyundaki James Caird filikasıyla dünyanın en hırçın denizini geçmek. Yanına beş kişi alabilirsin. Geride kalacak 22 kişinin hayatı da kimi seçtiğine bağlı.",
      rep: [
        { f: "İkinci komutan Frank Wild", t: "Geride kalan adamların sorumluluğunu ben alırım." },
        { f: "Kaptan Frank Worsley", t: "Yıldızlara bakarak seyredebilen tek kişi benim." },
        { f: "Mürettebattan biri", t: "Marangoz McNish bir keresinde Patron'un emrine karşı geldi. Gitmemeli.", why: "McNish usta bir marangozdu ve filikayı yeniden donatmak için vazgeçilmezdi. Shackleton'ın, geride kalanlar arasında sorun çıkmasın diye hoşnutsuz adamları gözünün önünde tutmak istediği düşünülür." }
      ],
      inv: "Adada kalacak adamları gözden geçiriyorsun. Homurdananlar bir arada kalırsa Wild'ın düzeni koruması zor görünüyor.",
      adv: {
        c: "Siz kalırsanız adadaki 22 kişi kendini güvende hisseder. Yolculuğu uzman olan Worsley'ye bırakın.",
        a: "Acımasız bir yolculuk. Yalnızca emre uyan güçlü adamları alın.",
        d: "Hem yolculuğun başarı olasılığını hem de geride kalanların istikrarını en üst düzeye çıkaran bileşim, hoşnutsuzları yanınıza almaktır."
      },
      flawWhy: "Minerva adadaki 22 kişinin iç rahatlığına odaklandı. Ama en güçlü iradeyi gerektiren en tehlikeli yolculuğa liderin katılmamasının riskini hafife aldı.",
      opt: [
        { l: "Ustaları ve homurdananları al", d: "Seyir subayı Worsley, sadık Tom Crean, marangoz McNish, Vincent ve McCarthy. Hoşnutsuzları gözünün önünde tut.", ok: "McNish filikaya güverte çakıp onu azgın dalgalara dayanacak hale getirdi. Adada 22 kişi Wild'ın yönetiminde düzeni korudu.", ng: "Yolculuk kelimelerin ötesinde acımasızdı. Buna rağmen homurdananlar herkes kadar çok çalıştı." },
        { l: "Yalnızca güçlü ve uysal adamları seç", d: "Tehlikeli bir yolculukta en önemlisi yönetilmesi kolay olmak.", ok: "Yolculuk iyi başladı. Ama adada kalan huzursuzlar grubun havasını bozuyor.", ng: "Filika doğru dürüst donatılmadı ve sürekli su baskınıyla boğuştular. Adada kavgalar patlak verdi.", tl: "Yalnızca uysal adamlarla açılıyor. Adada kalanlar arasında geçimsizlik yayılıyor" },
        { l: "Adada kal, yolculuğu devret", d: "Liderin yanlarında olması 22 adamın en büyük dayanağı olacak.", ok: "Worsley filikayı ustalıkla yönlendirdi. Ama kurtarmayı örgütlemek liderin ikna gücünü gerektiriyordu.", ng: "Filikadakiler her zor kararda bocaladı ve yanlış iniş yerini seçti.", tl: "Lider adada kalıyor, yolculuğu adamlarına emanet ediyor" }
      ],
      hist: "Shackleton yolculuğa bizzat çıktı. Yanında Worsley, Crean, McNish, Vincent ve McCarthy vardı. Hoşnutsuzluk göstermiş olan McNish ve Vincent'ı almasının bir nedeninin adada geçimsizliği önlemek olduğu düşünülür. Adada Wild, 22 kişiyi bir arada tuttu.",
      lesson: "İnsan seçerken yeteneğin ötesine bak. O kişiyi çıkarırsan geride kalan gruba ne olacağını düşün.",
      histTl: "James Caird yola çıkıyor. Altı kişi yaklaşık 1.300 km'lik yolculuğa başlıyor"
    },
    {
      clock: "10 Mayıs 1916",
      title: "Adanın Yanlış Tarafı",
      sit: "16 günlük bir yolculuğun ardından South Georgia'ya ulaştılar. Ama balina istasyonlarının bulunduğu kuzey kıyısının tam karşısında, güney kıyısındaki King Haakon Körfezi'ne çıktılar. Filika hırpalanmış, iki adam kıpırdayamayacak kadar zayıf. Onlarla Stromness'teki balina istasyonu arasında, daha önce kimsenin geçmediği buzullar ve dağlar yükseliyor.",
      rep: [
        { f: "Kaptan Frank Worsley", t: "Adayı denizden dolanmak yaklaşık 240 km. Bu filika artık bunu yapamaz." },
        { f: "Harita", t: "Adanın iç kesimi haritada neredeyse boş." },
        { f: "Mürettebattan biri", t: "Balina avcıları bu körfeze de geliyor olmalı. Beklersek bizi bulurlar.", why: "Güney kıyısı balina avcılarının rotalarının dışındaydı. Kış yaklaşıyordu ve bekleyerek bulunma şansı neredeyse sıfırdı." }
      ],
      inv: "Körfezin çevresini kontrol ediyorsun. Hiçbir insan izi yok, balina avcılarının buraya uğradığına dair de bir belirti yok.",
      adv: {
        c: "Bu bitkin halde bilinmeyen dağlara kalkışmak pervasızlık. Gücümüzü toplayıp kurtarma bekleyelim.",
        a: "Hareket edebilenlerin dağları aşması gerekecek. Başka yol yok.",
        d: "Bilinmeyen dağları aşma olasılığı tahmin edilemez. Bilinen deniz yolu ise hesaplayabildiğimiz bir risk."
      },
      flawWhy: "Laplace “hesaplanabilen riski” “küçük risk” sandı. Hırpalanmış bir filikayla azgın denizde adayı 240 km dolanmak hesaplanabilirdi ama son derece tehlikeliydi.",
      opt: [
        { l: "Üç kişiyle dağları aş", d: "Sen, Worsley ve Crean yalnızca en gerekli donanımla yola çıkın. Zayıf düşenler körfezde kalır.", ok: "36 saatlik yürüyüşün ardından Stromness balina istasyonunun buhar düdüğünü duydular. Üç adam istasyona ulaştı.", ng: "Yolda, karanlık çökmeden inmek için üçü sarılmış bir halatın üstüne oturup yamaçtan kaydı. Her yanları hırpalanmış halde istasyona vardılar." },
        { l: "Adayı denizden dolan", d: "Hırpalanmış filikayı onar ve denizden balina istasyonuna yönel.", ok: "Mucize eseri hava bozmadı ve birkaç günde balina istasyonuna ulaştılar.", ng: "Açık denize çıkar çıkmaz fırtına bastırdı ve körfeze dönmek zorunda kaldılar.", tl: "Hırpalanmış filikayla adayı dolanmayı deniyor, fırtına durduruyor" },
        { l: "Körfezde kurtarma bekle", d: "Geçen bir gemiyi beklerken dinlen ve toparlan.", ok: "Birkaç hafta sonra tesadüfen geçen bir gemi onları buldu. Ama Fil Adası'ndaki 22 kişi kışı beklemek zorunda kaldı.", ng: "Hiçbir gemi gelmedi. Kış bastırıyor ve yiyecek tükeniyor.", tl: "Körfezde kurtarma beklemeyi sürdürüyor. Kış bastırıyor" }
      ],
      hist: "19 Mayıs'ta Shackleton, Worsley ve Crean dağları aşmak üzere yola çıktı. 36 saat yürüyüp 20 Mayıs'ta Stromness balina istasyonuna ulaştılar. Buz kütleleri Fil Adası'ndaki 22 kişinin kurtarılmasını engelledi ve ancak dördüncü deneme başarılı oldu. 30 Ağustos 1916'da Şili Donanması'nın Yelcho gemisi hepsini kurtardı.",
      lesson: "Yerinde durmak da bir tercihtir. Beklemenin ve harekete geçmenin ihtimallerini aynı ölçüyle tart.",
      histTl: "Yelcho, Fil Adası'ndaki 22 kişiyi kurtarıyor. Herkes sağ salim eve dönüyor"
    }
  ]
};
