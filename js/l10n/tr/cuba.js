window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.cuba = {
  title: `Küba Füze Krizi`,
  sub: `Nükleer Savaşa 13 Gün`,
  year: `Ekim 1962`,
  place: `Beyaz Saray, Washington, D.C.`,
  role: `Amerika Birleşik Devletleri Başkanı`,
  roleNote: `John F. Kennedy'nin yerinde`,
  meters: [`Barış Payı`, `İç ve Dış Destek`, `Müzakere Alanı`],
  intro: [
    `Ekim 1962. Amerika Birleşik Devletleri ile Sovyetler Birliği arasındaki Soğuk Savaş, bir nükleer silah yarışına dönüşmüş durumda.`,
    `Bir yıl önce, ABD destekli Kübalı sürgünlerin düzenlediği Domuzlar Körfezi çıkarması hezimetle sonuçlandı.`,
    `Fidel Castro'nun Küba hükümeti Sovyetler Birliği'ne yakınlaştı. Moskova yalnızca “savunma amaçlı” silah gönderdiğini söylüyor.`,
    `Sen Amerika Birleşik Devletleri Başkanısın. Masana az önce tek bir keşif fotoğrafı bırakıldı.`
  ],
  endings: [
    { title: `Kriz Atlatıldı`, text: `Dünya nükleer savaşın eşiğinden geri döndü. Kararların, karşı tarafa da geri adım atabileceği bir yol bıraktı.` },
    { title: `Kırılgan Bir Barış`, text: `En kötüsü önlendi. Ama bedeli, müttefiklerinin ve kendi halkının güveninde açılan derin bir yara oldu.` },
    { title: `Eşiğin Ötesinde`, text: `Verdiğin her kararla dünyayı nükleer savaşın eşiğine biraz daha ittin.` }
  ],
  epilogue: `Tarihte Sovyetler Birliği, 28 Ekim'de füzelerini geri çekeceğini açıkladı. Ertesi yıl, 1963'te, ABD de Jüpiter füzelerini Türkiye'den çekti. Kriz, Amerikan ve Sovyet liderleri arasında bir “kırmızı hat” kurulmasına yol açtı ve aynı yıl Kısmi Test Yasağı Antlaşması imzalandı. Soğuk Savaş'tan sonra, taktik nükleer silahlar da dahil olmak üzere çok sayıda nükleer savaş başlığının Küba'ya getirilmiş olduğu ortaya çıktı.`,
  turns: [
    {
      clock: `16 Ekim, 08.45`,
      title: `Keşif Fotoğrafları`,
      sit: `Bir U-2 casus uçağının çektiği fotoğraflar, Küba'nın batısında San Cristóbal yakınlarında bir orta menzilli balistik füze (MRBM) mevzisi gösteriyor. Menzil yaklaşık 1.800 km. Washington dahil ABD'nin doğusunun büyük bölümü erişim alanında. Sovyetler baştan beri hiçbir saldırı silahı getirmediklerinde ısrar ediyor. Ara seçimlere üç hafta var.`,
      rep: [
        { f: `CIA Fotoğraf Yorumlama Merkezi`, t: `Doğruladığımız şey SS-4 füzelerine ait fırlatma tesisleri. En erken 10 gün ila iki hafta içinde ateşe hazır olabilirler. Nükleer savaş başlıklarının yeri doğrulanmadı.` },
        { f: `Genelkurmay Başkanları`, t: `Ani bir hava saldırısı, doğrulanan tüm füze mevzilerini kesin olarak yok edebilir. Ne kadar erken, o kadar iyi.`, why: `Hava Kuvvetleri Taktik Hava Komutanlığı komutanı daha sonra Başkan'a şöyle dedi: “Bilinen füzelerin yaklaşık %90'ını yok edeceğimizden emin olabiliriz. Hepsini garanti edemeyiz.” Hayatta kalan tek bir füze bile bir Amerikan şehrine fırlatılabilirdi.` },
        { f: `Dışişleri Bakanlığı`, t: `Sovyet Büyükelçisi Dobrinin fotoğrafların elimizde olduğunun henüz farkında değil gibi görünüyor.` }
      ],
      inv: `Hava Kuvvetleri Taktik Hava Komutanlığı ile doğrudan görüştün. Yanıt şu: “Doğrulanan mevzilerin çoğunu yok edebiliriz ama hepsini garanti edemeyiz. Bulamadığımız mevziler de olabilir.”`,
      adv: {
        c: `Fotoğrafların elimizde olduğunu henüz bilmiyorlar. Bu sessizlik bir silah. Tüm seçenekleri incelemek için birkaç gün almalıyız.`,
        a: `Füzeler faal hale gelmeden vurmalıyız. Genelkurmay her mevziyi kesin olarak yok edebileceğini söylüyor.`,
        d: `Geçmiş uluslararası krizlerde dünya kamuoyunu erkenden kazanan taraf müzakerelerde genellikle daha başarılı oldu. Kamuoyuna açıklamayı öneriyorum.`
      },
      flawWhy: `Ares tavsiyesini, “her mevziyi kesin olarak yok etmeyi” vaat eden rapora dayandırdı. O rapor fazlasıyla iyimserdi.`,
      opt: [
        { l: `Derhal hava saldırısı emri ver`, d: `Genelkurmayın planladığı gibi füze mevzilerine ani bir saldırı başlat.`,
          ok: `Hava saldırısı mevzilerin çoğunu yok etti. Ama Sovyetler Berlin'de misilleme imasında bulundu ve dünya bir karşılıklı misilleme zincirinin kıyısına geldi.`,
          ng: `Hava saldırısı tüm mevzileri yok edemedi. Çok sayıda Sovyet askeri öldü ve Moskova açıkça misilleme sözü verdi.`,
          tl: `ABD kuvvetleri Küba'daki füze mevzilerini uyarısız bombalıyor. Sovyet askerleri hayatını kaybediyor.` },
        { l: `Gizli bir çalışma grubu kur`, d: `Kamuoyuna açıklamadan ya da saldırmadan seçenekleri incelemek için güvendiğin bir düzine kadar danışmanı topla. Kimse bir şeyden şüphelenmesin diye Başkan'ın programını olağan sürdür.`,
          ok: `Ulusal Güvenlik Konseyi Yürütme Komitesi (ExComm) gizlice toplanmaya başladı. Hava saldırısı, abluka, çıkarma, diplomasi: artık her seçeneği tartışmak için zaman vardı.`,
          ng: `Çalışmalar ilerledi ama gazeteciler bir şeyler döndüğünü sezmeye başladı. Fazla zaman kalmadı.` },
        { l: `Hemen açıkla ve BM'ye başvur`, d: `Fotoğrafları dünyaya göster ve Sovyet yalanını uluslararası topluma ifşa et.`,
          ok: `Dünya kamuoyu ABD'nin yanında yer aldı. Ama elini açık ederek Sovyetleri füzeleri aceleyle yerleştirmeye ittin.`,
          ng: `Sovyetler fotoğrafları “uydurma” diye reddetti ve konuşlandırmayı hızlandırdı. Bir sonraki hamle için seçeneklerin daraldı.`,
          tl: `ABD fotoğrafları hemen yayımlıyor. Sovyetler konuşlandırmayı hızlandırıyor.` }
      ],
      hist: `Kennedy 16 Ekim'de Ulusal Güvenlik Konseyi Yürütme Komitesi'ni (ExComm) gizlice topladı. Başta pek çok kişi hava saldırısından yanaydı, ancak grup seçenekleri yaklaşık bir hafta boyunca tarttı. Bu sırada Başkan, kimse şüphelenmesin diye seçim kampanyasını programa uygun şekilde sürdürdü.`,
      lesson: `Biraz bile zamanın varsa, harekete geçmeden önce seçeneklerini genişletmek için kullan. Masaya gelen ilk fikir her zaman en iyisi değildir.`,
      histTl: `Seçenekleri tartmak için gizli ExComm'u kurdu`
    },
    {
      clock: `20 Ekim, 14.30`,
      title: `Hava Saldırısı mı, Abluka mı?`,
      sit: `Seçenekler ikiye indi: füze mevzilerine hava saldırısı ya da Küba'ya giden gemileri denizde durduracak bir abluka. Genelkurmayın hava saldırısının ardından tam ölçekli bir çıkarma planı da var. Yeni fotoğraflar füze mevzilerindeki inşaatın gece gündüz sürdüğünü gösteriyor.`,
      rep: [
        { f: `Dışişleri Bakanlığı Hukuk Müşaviri`, t: `Uluslararası hukuka göre “abluka” bir savaş eylemidir. Buna “karantina” der ve yalnızca saldırı silahlarının sevkiyatını durdurursak, hukuki ve diplomatik konumumuzu koruyabiliriz.` },
        { f: `CIA`, t: `Küba'da yaklaşık 10.000 Sovyet askeri olduğunu tahmin ediyoruz. Taktik nükleer silah bulunmadı. Bir çıkarma hızla tamamlanabilir.`, why: `Aslında Küba'da yaklaşık 40.000 Sovyet askeri vardı. Kısa menzilli taktik nükleer silahlar da getirilmişti ve ABD kuvvetleri karaya çıksaydı kullanılabilirlerdi. Bu gerçekler ancak Soğuk Savaş'tan sonra ortaya çıktı.` },
        { f: `Savunma Bakanı`, t: `Abluka, Küba'daki mevcut füzeleri kaldırmaz. Ama karşı tarafa düşünmek için zaman tanır.` }
      ],
      inv: `Kaynakları yeniden kontrol ettirdin. Asker tahmini, keşif fotoğraflarından çıkarılmış kaba bir rakamdı; sahada hiçbir doğrulaması yoktu. Getirilen silahların tam kapsamını kimse bilmiyor.`,
      adv: {
        c: `Karantina onlara geri adım atabilecekleri bir yol bırakır. Daha ilk hamlende onları köşeye sıkıştırma.`,
        a: `Sadece 10.000 asker var ve taktik nükleer silah yok. Bu, çıkarma yapıp sorunu kökünden sökmek için fırsatımız.`,
        d: `Yalnızca askeri etkiye göre değerlendirildiğinde, füzeleri ortadan kaldırma olasılığı en yüksek seçenek hava saldırısıdır.`
      },
      flawWhy: `Ares CIA tahminini kesin gerçek kabul etti. Gerçekte dört kat fazla Sovyet askeri ve taktik nükleer silahlar bekliyordu.`,
      opt: [
        { l: `“Karantina” ilan et, orduyu hazır tut`, d: `Yalnızca saldırı silahı taşıyan gemileri durdur. Hava saldırısı ve çıkarma hazırlıklarını sürdür, müzakere için zaman kazan.`,
          ok: `22 Ekim'de televizyondan yaptığın konuşmada karantinayı ilan ettin. Amerikan Devletleri Örgütü oybirliğiyle destek verdi ve dünya nefesini tutarak ne olacağını beklemeye başladı.`,
          ng: `Karantinayı ilan ettin ama ülkedeki şahinler “zayıflık” diye ayağa kalktı.` },
        { l: `Füze mevzilerini bombala`, d: `Füzeleri yalnızca askeri hedeflerle sınırlı bir saldırıyla ortadan kaldır.`,
          ok: `Hava saldırısı mevzilerin çoğunu yok etti. Sovyetler Türkiye'deki ABD üslerine misilleme imasında bulunuyor.`,
          ng: `Bazı fırlatma rampaları hava saldırısından sağ çıktı. Sovyetler misilleme yapacaklarını açıkladı ve ABD ordusu alarm seviyesini yükseltti.`,
          tl: `ABD kuvvetleri Küba'yı bombalıyor. Sovyetler Türkiye'de misilleme imasında bulunuyor.` },
        { l: `Hava saldırısının ardından tam çıkarma yap`, d: `Füzeleri ve Castro hükümetini birlikte ortadan kaldır.`,
          ok: `Çıkarma gerçekleşti ama beklenenin dört katı Sovyet askeri bekliyordu. Kayıplar artmaya devam ediyor.`,
          ng: `Var olmaması gereken taktik nükleer silahlar çıkarma kuvvetine karşı kullanıldı. Dünya nükleer savaşın eşiğine geldi.`,
          tl: `ABD kuvvetleri Küba'ya çıkıyor. Sovyet taktik nükleer silahları kullanılabilir.` }
      ],
      hist: `Kennedy “abluka” yerine “karantina” kelimesini seçti ve 22 Ekim'de televizyondan yaptığı konuşmada bunu ilan etti. Orduyu her an saldırıya ve çıkarmaya hazır tutarken karşı tarafa düşünmek için zaman bıraktı.`,
      lesson: `Güçlü bir hamle yapmadan önce kendi varsayımlarını sorgula. Bilgin doğruysa en iyi planı, yanlışsa doğacak zararla birlikte tart.`,
      histTl: `Televizyon konuşmasıyla deniz “karantinası” ilan etti`
    },
    {
      clock: `25 Ekim, 07.00`,
      title: `Karantina Hattı`,
      sit: `Karantina 24'ünde yürürlüğe girdi. Sovyet yük gemilerinin çoğu hattın önünde durdu ya da geri döndü. Ancak Bucharest adlı tanker karantina hattına yaklaşıyor. Donanma gemiye çıkıp arama yapmak için izin istiyor.`,
      rep: [
        { f: `Deniz Harekâtı Başkanlığı`, t: `Bucharest petrol taşıyan bir tanker gibi görünüyor. Füze alacak büyüklükte bir ambarı yok.` },
        { f: `Devriye Uçağı`, t: `Bucharest'in güvertesinde büyük bir yük görünüyor. Füzeleri örtüyor olabilir.`, why: `İkinci bir kontrol, güverte yükünün sıradan yük olduğunu ortaya koydu. Uzaktan yapılan gözlem raporları sık sık yanılır.` },
        { f: `BM Genel Sekreteri U Thant`, t: `Hem ABD'yi hem Sovyetler Birliği'ni bir süre itidalli davranıp müzakere etmeye çağırıyor.` }
      ],
      inv: `Bir başka devriye uçağına ikinci kez baktırdın. Güvertedeki yük sıradan kargo; füzeye benzer hiçbir şey görünmüyor.`,
      adv: {
        c: `Silah taşımayan bir gemiyi durdurmanın hiçbir kazancı yok. Ama karantinanın ciddi olduğunu göstermek için yine de başka bir hamle gerekiyor.`,
        a: `O güvertede şüpheli bir yük var. Şimdi geri çekilirsek karantina kâğıttan bir kaplan olur.`,
        d: `Kuralları tutarlı uygulamak karantinanın inandırıcılığını en üst düzeye çıkarır. Gemiye çıkılmasını öneriyorum.`
      },
      flawWhy: `Laplace yalnızca “kuralların tutarlılığı” için optimizasyon yaptı. Her müzakerenin en önemli değişkenini, karşı taraf liderine geri adım atma alanı bırakmayı hesaba katmadı.`,
      opt: [
        { l: `Bucharest'e çık ve ara`, d: `Gemiyi kurallara uygun şekilde durdur, gemiye çık ve yükü denetle.`,
          ok: `Yük petrolden ibaretti. Sovyetler bunu “korsanlık” diye kınadı ama çatışma çıkmadı.`,
          ng: `Gemiye çıkış sırasında mürettebatla arbede yaşandı. Sovyetler bundan sonra gemilerine savaş gemilerinin eşlik edeceğini açıkladı.`,
          tl: `ABD Donanması bir Sovyet tankerine çıkıyor. Sovyetler bunu “korsanlık” diye kınıyor.` },
        { l: `Geçmesine izin ver, başka bir gemiye göstererek çık`, d: `Silahsız tankeri tespit edip geçmesine izin ver. Ertesi gün Sovyet bayraklı olmayan bir yük gemisi seç ve karantinanın gerçek olduğunu kanıtlamak için ona barışçıl şekilde çık.`,
          ok: `26'sında Lübnan bayraklı Marucla'ya barışçıl şekilde çıkıldı. Sovyetlerin itibarını zedelemeden karantinanın ciddi olduğunu gösterdin.`,
          ng: `Kongre bu tepkiyi “fazla yumuşak” diye eleştirdi. Yine de bir çatışma önlendi.` },
        { l: `Durmazsa uyarı ateşi aç`, d: `Karantina hattını geçen hiçbir gemiye göz yumulmayacağını göster.`,
          ok: `Tanker durdu. Ama Sovyetler Birliği içinde “Amerikan provokasyonuna” karşı öfke büyüyor.`,
          ng: `Bir uyarı atışı geminin çok yakınına düştü ve mürettebattan yaralananlar oldu. Sovyet filosu harekete geçti.`,
          tl: `Bir ABD savaş gemisi Sovyet tankerine uyarı ateşi açıyor. Mürettebattan yaralananlar var.` }
      ],
      hist: `Kennedy, Bucharest'i tespit ettikten sonra geçmesine izin verdi. Ertesi gün, 26'sında, Sovyetlerin kiraladığı Lübnan bayraklı yük gemisi Marucla'yı seçti, gemiye çıkılmasını sağladı, silah olmadığını doğruladı ve serbest bıraktı. Bu, karşı tarafı küçük düşürmeden karantinanın ciddi olduğunu gösterdi.`,
      lesson: `Tutarlı kurallar ile karşı tarafa bir çıkış yolu bırakmak bir arada olabilir. Mesaj vermenin birden fazla yolu vardır.`,
      histTl: `Lübnan bayraklı Marucla'ya barışçıl şekilde çıkıldı`
    },
    {
      clock: `27 Ekim, 16.00`,
      title: `Kara Cumartesi`,
      sit: `Bugün şimdiye kadarki en kötü gün oldu. Kruşçev'in dün geceki özel mektubu şöyle diyordu: “ABD Küba'yı işgal etmeyeceğine söz verirse füzeleri kaldıracağız.” Ama bu sabah Moskova Radyosu koşulları değiştirdi ve Türkiye'deki Amerikan Jüpiter füzelerinin de kaldırılmasını talep etti. Ardından, az önce, bir U-2 casus uçağı Küba üzerinde düşürüldü. Pilot Binbaşı Rudolf Anderson hayatını kaybetti.`,
      rep: [
        { f: `Savunma Bakanlığı`, t: `U-2'nin düşürülmesi, bizzat Kruşçev'in emrettiği kasıtlı bir tırmandırmadır.`, why: `Uçak, Moskova'nın onayı olmadan Küba'daki Sovyet kuvvetlerinin kararıyla düşürüldü. Kruşçev'in kendisi de bundan sarsıldı.` },
        { f: `Donanma`, t: `Karantina hattı yakınında, bir Sovyet denizaltısına yüzeye çıkması için işaret olarak tatbikat derinlik bombaları atıyoruz.` },
        { f: `Dışişleri Bakanlığı`, t: `Jüpiter füzeleri eskimiş durumda ve kaldırılmaları zaten değerlendiriliyordu. Ama bu açık bir pazarlığa dönüşürse NATO müttefiklerimiz bunu “Amerika'nın kendini kurtarmak için müttefiklerini satması” olarak görür.` }
      ],
      inv: `Diplomatik kanallara uçağın nasıl düşürüldüğünü araştırttın. Sovyet tarafında da karışıklık belirtileri var. Moskova büyük ihtimalle bunu önceden onaylamadı.`,
      adv: {
        c: `Kamuoyu önünde yalnızca ilk teklife yanıt ver, Türkiye meselesini ise kimsenin görmediği bir kanaldan hallet. İki tarafın da kazandığını söyleyebileceği bir yola ihtiyacı var.`,
        a: `Uçağın düşürülmesi Kruşçev'in verdiği bir mesaj. Önceden kararlaştırdığımız gibi karadan havaya füze mevzilerini vurmalıyız.`,
        d: `Türkiye'deki füzeler eskimiş ve stratejik değerleri neredeyse yok. Beklenen kayıpları en aza indirmek için rasyonel seçim, takası resmen kabul etmektir.`
      },
      flawWhy: `Laplace yalnızca silahların askeri değerini hesapladı. Açık bir pazarlığın NATO birliğine ve iç siyasete maliyetini hesaba katmadı.`,
      opt: [
        { l: `Karadan havaya füze mevzilerine misilleme yap`, d: `Bir U-2 düşürülürse misilleme yapmaya önceden karar vermiştin. Kararı uygula.`,
          ok: `Karadan havaya füze mevzileri yok edildi. Sovyetler henüz karşılık vermedi ama müzakere kapısı kapanıyor.`,
          ng: `Sovyet kuvvetleri misilleme saldırısına ateşle karşılık verdi. Yerel komutanların taktik nükleer silah kullanabilecek durumda olduğu haberi geldi.`,
          tl: `ABD kuvvetleri Küba'daki karadan havaya füze mevzilerini bombalıyor. Sovyet kuvvetleri karşılık veriyor.` },
        { l: `Resmen yalnızca ilk mektuba yanıt ver, Türkiye için gizlice söz ver`, d: `“İşgal etmeme sözü karşılığında kaldırma”yı resmen kabul et. Kardeşin Robert'ın Büyükelçi Dobrinin'e, asla kamuoyuna açıklanmaması şartıyla Türkiye'deki füzelerin kaldırılacağını yüz yüze söylemesini sağla.`,
          ok: `O gece Robert Kennedy Büyükelçi Dobrinin ile görüştü. Artık yapabileceğin tek şey Moskova'nın yanıtını beklemek.`,
          ng: `Teklif iletildi ama Moskova'dan yanıt yok. Ordu hava saldırısı hazırlıklarını sürdürüyor.` },
        { l: `Türkiye'den çekilmeyi resmen kabul et`, d: `Birkaç eskimiş füzeyi nükleer savaştan kaçınmakla karşılaştır; yanıt ortada.`,
          ok: `Kriz yatıştı. Ama Türkiye ve NATO müttefikleri “Amerika müttefiklerini pazarlık kozu olarak kullandı” diyerek sert biçimde protesto etti.`,
          ng: `Ülke içinde açık pazarlık “teslimiyet” diye eleştirildi. Kongre'deki şahinler hava saldırısı talep ediyor.`,
          tl: `ABD, Türkiye'deki füzelerin kaldırılacağını resmen açıklıyor. NATO bölünüyor.` }
      ],
      hist: `Kennedy ikinci mesajı fiilen görmezden gelip ilkine yanıt verdi. Aynı gece kardeşi Robert, Büyükelçi Dobrinin'e Türkiye'deki füzelerin birkaç ay içinde kaldırılacağını gizlice söyledi. Aynı gün, ABD gemilerinin derinlik bombası attığı Sovyet denizaltısı B-59'da subaylar nükleer torpido kullanmayı tartıştı. Gemideki kıdemli subaylardan Vasili Arhipov itiraz etti ve torpido ateşlenmedi.`,
      lesson: `Bilgi en karışık olduğunda, karşı tarafın yaptığı her şeyin kasıtlı olduğunu varsayma. Örgütlerindeki sahadaki kişilerin kendi başlarına hareket ediyor olabileceğini göz önünde bulundur.`,
      histTl: `İlk mektuba yanıt verdi. Türkiye'deki füzelerin kaldırılmasına gizlice söz verdi.`
    },
    {
      clock: `28 Ekim, 09.00`,
      title: `Kaldırma Açıklaması`,
      sit: `Moskova Radyosu, Kruşçev'in bir açıklamasını okudu. Küba'daki füzeler sökülüp Sovyetler Birliği'ne geri gönderilecek. ExComm'da rahatlama yayılıyor. Ama Hava Kuvvetleri Kurmay Başkanı Curtis LeMay ısrar ediyor: “Bu, tarihimizin en büyük yenilgisi. Bugün saldırmalıyız.”`,
      rep: [
        { f: `Hava Kuvvetleri Kurmay Başkanı`, t: `Sovyetler sadece zaman kazanıyor. Kaldırma bir yalan; füzeler hâlâ fırlatılmaya hazır.`, why: `Sonraki keşifler Sovyetlerin mevzileri gerçekten söktüğünü doğruladı. Kasım ayında füzelerin gemilerle götürülüşü de fotoğraflandı.` },
        { f: `Dışişleri Bakanlığı`, t: `Kruşçev ülkesindeki şahinlerden sert eleştiri alabilir.` },
        { f: `Birleşmiş Milletler`, t: `Küba Başbakanı Castro, kaldırmayı doğrulamak için yerinde denetimi reddediyor.` }
      ],
      inv: `Keşif uçaklarının en son fotoğraflarını inceledin. Birçok mevzide söküm çoktan başlamış.`,
      adv: {
        c: `Zafer naraları atarsak Kruşçev ülkesinde köşeye sıkışır. Onurunu korumak, anlaşmaya uymasını sağlamanın en iyi yolu.`,
        a: `Şu anda üstünlüğümüz ezici. Bu fırsatı Küba sorununu kesin olarak çözmek için kullanalım.`,
        d: `Destek oranlarını en üst düzeye çıkarmak için şimdi açıkça zafer ilan etme zamanı. Ara seçimlere dokuz gün var.`
      },
      flawWhy: `Laplace kısa vadeli destek oranları için optimizasyon yaptı. Uzun vadeli değişkeni, karşı tarafın anlaşmaya sadık kalması için bir nedeni olması gerektiğini gözden kaçırdı.`,
      opt: [
        { l: `Görkemli bir açıklamayla zafer ilan et`, d: `Ulusa, Amerikan kararlılığının Sovyetleri geri adım atmaya zorladığını söyle.`,
          ok: `Destek oranları fırladı. Ama küçük düşürülen Moskova'da söküm işi aksamaya başladı.`,
          ng: `Zafer ilanı Sovyet şahinlerini cesaretlendirdi. Füzeleri kaldırma sözü sallanmaya başladı.`,
          tl: `ABD “zafer” ilan ediyor. Sovyetler Birliği'nde şahinler güç kazanıyor.` },
        { l: `Zafer naraları atma, kaldırmanın doğrulanmasına odaklan`, d: `Yönetimine “zafer”den söz etmemesini emret ve Kruşçev'in kararını “devlet adamlığına yakışır” diye öven bir açıklama yayımla.`,
          ok: `Sovyetler füzeleri kaldırmayı sürdürdü. Ertesi yıl Amerikan ve Sovyet liderleri arasında bir kırmızı hat kuruldu ve Kısmi Test Yasağı Antlaşması imzalandı.`,
          ng: `Kaldırma ilerledi ama şahinler seni “zayıf” diye nitelemeyi sürdürdü. Yine de anlaşma ayakta kaldı.` },
        { l: `Castro düşene kadar baskıyı sürdür`, d: `Karantinaya devam et ve saldırı hazırlıklarını yerinde tut.`,
          ok: `Sovyetler füzeleri kaldırmayı sürdürdü ama Küba tutumunu sertleştirdi. Bölgedeki gerginlik uzun süre devam edecek.`,
          ng: `Köşeye sıkışan Sovyetler kaldırmayı durdurdu. Kriz başladığı yere döndü.`,
          tl: `Karantina sürüyor. Sovyetler kaldırmayı durduruyor ve kriz yeniden alevleniyor.` }
      ],
      hist: `Kennedy yönetimine “zafer”den söz etmemesini söyledi ve Kruşçev'in kararını öven bir açıklama yayımladı. Kasım ayında iki taraf Sovyet IL-28 bombardıman uçaklarının kaldırılması konusunda da anlaştı ve karantina 20 Kasım'da kaldırıldı.`,
      lesson: `Bir müzakereyi kazandığında, karşı tarafın kendi ülkesinde fazla ağır kaybetmemesine özellikle dikkat et. Anlaşmaya uymak için onların da bir nedeni olmalı.`,
      histTl: `Kruşçev kaldırmayı açıkladı. ABD zafer naraları atmadı.`
    }
  ]
};
