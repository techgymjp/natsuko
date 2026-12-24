window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.britain = {
  title: `Britanya Muharebesi`,
  sub: `Britanya Semalarını Koru`,
  year: `Mayıs-Eylül 1940`,
  place: `Avcı Komutanlığı Karargâhı, Bentley Priory, İngiltere`,
  role: `RAF Avcı Komutanlığı Başkomutanı`,
  roleNote: `Hava Mareşali Hugh Dowding'in yerinde`,
  meters: [`Avcı Uçakları ve Pilotlar`, `Hava Savunma Ağı`, `Hükümet ve Halkın Güveni`],
  intro: [
    `Mayıs 1940. Alman kuvvetleri Hollanda, Belçika ve Fransa'yı aynı anda istila etti.`,
    `Britanya'nın semalarını RAF'ın Avcı Komutanlığı koruyor. Komutanı yaklaşık dört yıldır bu görevde ve avcı uçaklarını radar ve telefonla yönlendiren bir sistem kurdu.`,
    `Ama yeterli avcı uçağı yok. Yeni Spitfire ve Hurricane'ler yalnızca azar azar geliyor.`,
    `Sen Avcı Komutanlığı Başkomutanısın. Savaş Kabinesi toplantısına çağrı az önce ulaştı.`
  ],
  endings: [
    { title: `Gökler Tutuldu`, text: `Luftwaffe Britanya semalarını ele geçiremedi. Koruduğun avcı uçakları ve pilotlar istilanın yolunu kapattı.` },
    { title: `Kıl Payı Savunma`, text: `Britanya semaları güç bela savunuldu. Ama Avcı Komutanlığı ağır yara aldı ve hükümetin güveni sarsıldı.` },
    { title: `Yitirilen Gökler`, text: `Avcı Komutanlığı gücünü tüketti. Britanya semaları Luftwaffe'nin eline geçiyor.` }
  ],
  epilogue: `Tarihte Luftwaffe Britanya üzerinde hava hâkimiyetini hiç kazanamadı ve 17 Eylül'de Hitler, Britanya'nın istilasını süresiz erteledi. Ağustosta Başbakan Churchill avcı pilotlarını şöyle övdü: “İnsanlık çatışmaları tarihinde hiçbir zaman bu kadar çok kişi, bu kadar az kişiye bu kadar çok şey borçlu olmamıştı.” Dowding kasımda komutasından ayrıldı, ama sonradan muharebeyi kazanan adam olarak kabul gördü.`,
  turns: [
    {
      clock: `15 Mayıs 1940`,
      title: `Fransa Daha Fazlasını İstiyor`,
      sit: `10 Mayıs'ta Alman kuvvetleri batıda saldırıya geçti. Alman tankları Ardennes ormanından geçip Fransız savunmasını yardı. 15'inde Fransa Başbakanı Paul Reynaud, Başbakan Churchill'e telefon edip “Yenildik” dedi. Fransa, Britanya'dan çok daha fazla avcı uçağı istiyor. Kıtada pek çok Hurricane çoktan kaybedildi. Savaş Kabinesi evet demeye meyilli.`,
      rep: [
        { f: `Avcı Komutanlığı Harekât Dairesi`, t: `Anavatan savunması için tahminen 52 filo gerekiyor. Şu anda 36 filoya denk güce inmiş durumdayız.` },
        { f: `Fransız Ordusu İrtibat Subayı`, t: `10 avcı filosu daha gelirse Alman yarmasını durdurabiliriz.`, why: `Alman tankları Fransız hatlarını çoktan derinden yarmış, Manş'a doğru ilerliyordu. Avcı uçakları karadaki bir yarmayı durduramazdı. Fransa haziranda teslim oldu. Kıtada savaşan avcıların çoğu bir daha dönmedi. Ya düşürüldüler ya da geri çekilmede geride bırakıldılar.` },
        { f: `Dışişleri Bakanlığı`, t: `Şimdi yardımı reddedersek Fransa ile ittifak ayakta kalmayabilir.` }
      ],
      inv: `Cepheden gelen raporları topladın. Alman tankları Meuse'ü çoktan geçti ve Manş'a doğru ilerliyor. Hiçbir sayıda avcı filosu karadaki yarmayı durdurabilecek gibi görünmüyor.`,
      adv: {
        c: `Anavatan savunmasını zayıflatırsak sırada bu ülke var. Rakamları göster ve daha fazla filonun gitmesini durdur.`,
        a: `Fransa düşerse sırada biz varız. Burada her şeyimizi ortaya koyup onları Kıtada durduralım.`,
        d: `İstenenin yarısını göndermek hem ittifak hem anavatan savunması için beklenen kaybı düşük tutar.`
      },
      flawWhy: `Ares, avcı göndermenin yarmayı durdurabileceği raporuna güvendi. Karadaki muharebenin sonucu neredeyse belli olmuştu.`,
      opt: [
        { l: `Fransa'nın istediği 10 filoyu gönder`, d: `Müttefikini yarı yolda bırakma. Kıtada her şeyini ver.`,
          ok: `Fransa minnettar kaldı. Ama filolar Kıtada birbiri ardına yitirildi ve anavatan savunması gözle görülür biçimde inceldi.`,
          ng: `Filolar geri çekilmenin kargaşasında meydanlarıyla birlikte kaybedildi. Fransa'nın çöküşü durmadı.`,
          tl: `Britanya Fransa'ya 10 avcı filosu daha gönderiyor. Çoğu Kıtada kaybediliyor.` },
        { l: `Rakamları yazıya dök, avcı gönderiminin durmasını iste`, d: `Anavatan savunmasına kaç filo gerektiğini ve kaçının kaldığını yaz. Savunmanın kırılacağı sınırı göster. Spitfire'ları Fransa'dan uzak tut.`,
          ok: `Savaş Kabinesi gönderimi kıstı. Fransa'yı destekleyen avcıların çoğu Manş'ı İngiltere'deki üslerden aşıp uçacaktı.`,
          ng: `Akış kısıldı ama Fransızlar öfkelendi ve Başbakan ile bir miktar sürtüşme kaldı.` },
        { l: `Fransa'nın istediğinin yarısını gönder`, d: `Müttefikine karşı yüzünü koru, anavatanda da bir miktar savunma bırak.`,
          ok: `Fransa isteksizce kabul etti. Filoların bir kısmı geri çekilme sırasında yurda dönmeyi başardı.`,
          ng: `Filolar Fransa'yı kurtaramadı ve birçoğu hiç dönmedi. Anavatan savunması da zayıfladı.`,
          tl: `Britanya 5 avcı filosu daha gönderiyor. Fransa kurtarılamıyor ve anavatan savunması zayıflıyor.` }
      ],
      hist: `15 Mayıs'ta Dowding Savaş Kabinesi'ne katıldı ve daha fazla avcı gönderilmesine karşı çıktı. Ertesi gün, 16'sında, Hava Bakanlığı'na yazdı. Anavatan savunmasının 52 filo gerektirdiğine hükmedildiğini, kendisinin ise 36 filoya denk güce indiğini belirtti. Daha fazlası gönderilirse ülkenin savunmasının yitirileceği uyarısında bulundu. Bundan sonra Fransa'ya daha az yeni avcı gitti ve Kıtaya hiç Spitfire gönderilmedi.`,
      lesson: `Müttefikine yardım etme isteğini tutman gereken çizgiden ayrı tut. Neyin nerede kırılacağını rakamlarla gösterdiğinde tartışma duygudan uzaklaşır.`,
      histTl: `Fransa'ya daha fazla avcı gönderilmesine karşı Hava Bakanlığı'na yazdı`
    },
    {
      clock: `Temmuz 1940 ortası`,
      title: `Görünmez Ağ`,
      sit: `Fransa haziranda teslim oldu. Temmuzda Luftwaffe, Manş'tan geçen konvoylara saldırmaya başladı. Chain Home adlı radar istasyonları güney kıyısına dizili. 100 km'den uzaktaki uçak kollarını tespit edebiliyorlar, ama yükseklik ve sayı ölçümleri güvenilir değil. Raporlar Bentley Priory'deki karargâha akıyor, bir harita üzerinde ayıklanıyor ve grup ile sektör kontrol odalarına iletiliyor. Düşman uçakları kıyıyı geçtikten sonra Gözetleme Birliği onları gözle ve kulakla izliyor. Donanma, konvoyların üzerinde sürekli avcı bulundurulmasını istiyor.`,
      rep: [
        { f: `Radar İstasyonu`, t: `Düşman uçaklarının Fransa kıyısı üzerinde toplandığını görebiliyoruz. Bu bize avcıları havalandırmak için zaman veriyor.` },
        { f: `Donanma`, t: `Konvoyların üzerinde gün boyu avcı tutun, düşman onlara dokunamaz. Bunun için yeterli yakıtınız ve pilotunuz olmalı.`, why: `Sürekli devriye yakıtı, uçakları ve en çok da pilotları yıpratır. Avcı Komutanlığı'nın pilot sayısı sınırlıydı. Düşman da devriyenin yakıtı azalıp eve dönmesini bekleyebilirdi.` },
        { f: `11. Grup Karargâhı`, t: `Manş üzerinde savaşırsak düşürülen pilotlarımız denize iner. Denizden kurtarma gücümüz hâlâ zayıf.` }
      ],
      inv: `Pilot listelerini ve uçuş saatlerini kontrol ettin. Sürekli devriye devam ederse birçok filo bir aydan kısa sürede tükenecek. Gelen yeni pilotlar tam eğitimli değil.`,
      adv: {
        c: `Manş üzerinde kaybedilen genç pilotların yeri doldurulamaz. Radara güven ve onları yalnızca gerektiğinde havalandır.`,
        a: `Düşman Manş üzerine çıkıyor; onları güçlü biçimde vurmanın zamanı.`,
        d: `Sürekli devriyeyle konvoy üzerinde düşmanla karşılaşma olasılığı %100'e yakın.`
      },
      flawWhy: `Laplace yalnızca düşmanla karşılaşma olasılığını en yükseğe çıkardı. Her gün biraz daha yıpranan şeyleri, yakıtı, uçakları ve pilot yorgunluğunu dışarıda bıraktı.`,
      opt: [
        { l: `Konvoyların üzerinde sürekli devriye tut`, d: `Konvoyların üzerindeki gökyüzü hiç boş kalmasın diye avcıları nöbetleşe uçur.`,
          ok: `Konvoy kayıpları düştü ve Donanma memnun. Ama pilot yorgunluğu herkesin gözü önünde birikiyor.`,
          ng: `Düşman devriyeler arasındaki boşluklarda vurdu. Konvoylar isabet aldı ve elinde bitkin pilotlar kaldı.`,
          tl: `Avcı Komutanlığı konvoyların üzerinde sürekli devriyeye başlıyor. Pilotlar kısa sürede tükeniyor.` },
        { l: `Radar ve kontrole güven, yalnızca gerektiğinde havalan`, d: `Konvoylara yalnızca birkaç avcı ver. Radar düşmanı bulunca kalk ve ana kuvveti sakla.`,
          ok: `Kontrol odalarından telsizle yönlendirilen avcılar tekrar tekrar düşman kollarının önünde belirdi. Ana kuvvet korunuyor.`,
          ng: `Bazı konvoylar ağır kayıp verdi ve Donanma “RAF gemileri yüzüstü bıraktı” diye protesto etti.` },
        { l: `Düşmanı Manş üzerinde büyük kollarla karşıla`, d: `Düşman Manş üzerine çıktığında ana kuvvetle hepsini birden vur.`,
          ok: `Manş üzerinde düşmana darbe indirdin. Ama düşürülen pilotlarının çoğu denizden hiç dönmedi.`,
          ng: `Düşman avcıları pusudaydı. Manş üzerinde çok uçak ve pilot yitirdin.`,
          tl: `Büyük bir RAF kolu Manş üzerinde kesin sonuçlu muharebe arıyor. Pek çok pilot denizde kayboluyor.` }
      ],
      hist: `Dowding ana kuvvetini Manş konvoylarını korumaya bağlamayı reddetti. Radar, Gözetleme Birliği, karargâhın harekât odası ve sektör kontrolörlerinin hepsi telefon ve telsizle birbirine bağlanmıştı. Bu ağ sonradan “Dowding Sistemi” olarak anıldı. Avcılar ancak düşmanın yeri bilindiğinde kalktı; böylece sınırlı bir kuvvet geniş bir gökyüzünü koruyabildi.`,
      lesson: `Düşmanla kesin karşılaşmayı sağlayan bir savunma seni her gün biraz daha yıpratır. Düşmanı bulmanın bir yolu varsa gücünü ihtiyaç duyacağın ana sakla.`,
      histTl: `Önleme için radar ve yer kontrolünü kullanarak ana kuvveti korudu`
    },
    {
      clock: `Ağustos 1940 ortası`,
      title: `Rakam Tuzağı`,
      sit: `Ağustosta Luftwaffe güneydeki meydanlara ve radar istasyonlarına saldırılarını artırdı. Her gece filolar vurduklarını iddia ettikleri uçak sayılarını gönderiyor. Toplandığında Luftwaffe'nin çoktan muazzam kayıp vermiş olması gerekiyor. Güneydoğuyu koruyan 11. Grup bitkin. Öte yandan kuzey İngiltere ve İskoçya'yı koruyan 13. Grup oldukça sakin günler geçirdi.`,
      rep: [
        { f: `11. Grup Karargâhı`, t: `Çarpışmalar fazla ağır. Yorgun filolarımızı sakin bölgelerdeki filolarla değiştirmek istiyoruz.` },
        { f: `İstihbarat`, t: `İddialar toplanınca Luftwaffe'nin elinde pek bir şey kalmamış. Kuzeye saldıracak gücü yok. Kuzeydeki bütün filoları güneye gönderebiliriz.`, why: `Hava muharebesinde çoğu zaman birkaç pilot aynı düşman uçağını sahiplenir. İki taraf da gerçekte olandan çok daha fazla uçak düşürdüğünü saydı. 15 Ağustos'ta Luftwaffe, Norveç ve Danimarka'daki üslerinden kuzeydoğu İngiltere'ye saldırdı.` },
        { f: `Kuzey Hava Savunması`, t: `Kuzey Denizi'nin karşısında, Norveç ve Danimarka'da da Luftwaffe birlikleri var.` }
      ],
      inv: `İddiaları karada bulunan düşman enkazı sayısıyla karşılaştırdın. Bulunan enkaz iddia edilenden çok daha az. İddialar büyük olasılıkla fazla yüksek.`,
      adv: {
        c: `Güneydeki genç pilotlar sınırda. Sakin kuzeydeki filoları indirip onları dinlendir.`,
        a: `Düşman zaten zayıf. Daha çok sorti yap ve bu işi tek hamlede bitir.`,
        d: `İddialar enkazla karşılaştırıldığında birkaç kat yüksek olabilir. Rakamları iskontolu almalıyız.`
      },
      flawWhy: `Minerva güneydeki pilotları o kadar önemsedi ki “düşmanın kuzeye saldıracak gücü yok” raporunu olduğu gibi kabul etti. O rapor şişirilmiş iddialara dayanıyordu.`,
      opt: [
        { l: `Kuzeydeki bütün filoları güneye gönder`, d: `Sakin kuzeyden gücü çekip 11. Grup'ta topla.`,
          ok: `Güney filoları soluk aldı. Ama kuzey semaları boş kaldı; düşmanın gelmemesi yalnızca şansındı.`,
          ng: `15 Ağustos'ta Norveç ve Danimarka'dan gelen bombardıman uçakları zayıf savunulan kuzeydoğudaki fabrikaları ve meydanları vurdu.`,
          tl: `Kuzey filoları güneye kaydırılıyor. 15 Ağustos'ta zayıf savunulan kuzeydoğu bombalanıyor.` },
        { l: `Kuzeyi savunmalı tut, filoları dönüşümlü değiştir`, d: `Her bölgede belirli bir kuvvet bırak. Yorgun filoları kuzeye gönder, kuzeydekileri güneye getir. Düşürme iddialarını iskontolu al.`,
          ok: `15 Ağustos'ta Luftwaffe bombardıman uçakları Norveç ve Danimarka'dan kuzeydoğuya geldi. Kuzey filoları onları bekliyordu ve düşman ağır kayıplarla geri döndü.`,
          ng: `Kuzey savunması işe yaradı ama güneydeki 11. Grup daha da bitkin düştü.` },
        { l: `İddialara güven ve güneyde taarruza geç`, d: `Düşman zaten zayıf. Daha çok sorti yap ve tek hamlede bitir.`,
          ok: `Daha çok sorti yaptın ve düşmana zarar verdin. Ama ertesi gün düşman kolları aynı sayılarla geri geldi.`,
          ng: `Düşmanın gücü azalmamıştı. Art arda sorti yapan pilotlar birer birer yitirildi.`,
          tl: `Düşürme iddialarına güvenen RAF sorti sayısını artırıyor. Düşman yıpranmıyor ve iş bir yıpratma savaşına dönüyor.` }
      ],
      hist: `Dowding kuzeyde bir miktar kuvvet tuttu ve yorgun filoları sakin bölgelerin filolarıyla değiştirdi. 15 Ağustos'ta Luftwaffe, Norveç ve Danimarka'daki üslerinden kuzeydoğu İngiltere'ye saldırdı. Havada karşılandı ve ağır kayıp verdi. Muharebenin geri kalanında Luftwaffe kuzeye bir daha büyük bir gündüz akını yapmadı. İki taraf da gerçekte olandan çok daha fazla uçak düşürdüğünü iddia etmişti.`,
      lesson: `Bir rakam ne kadar hoşuna gidiyorsa onu başka rakamlarla o kadar kontrol etmelisin. Raporlar gerçekten büyük olabilirmiş gibi plan yap.`,
      histTl: `Kuzeyi savunmalı tuttu ve 15 Ağustos'ta kuzeydoğuya yapılan akını püskürttü`
    },
    {
      clock: `Eylül 1940 başı`,
      title: `Meydanlar Yanıyor`,
      sit: `Ağustos sonundan beri Luftwaffe, 11. Grup'un sektör meydanlarını dövüyor. Biggin Hill, Kenley, Hornchurch ve diğerleri tekrar tekrar bombalandı; harekât odaları ve telefon hatları hasar gördü. Fabrikalardan yeni uçaklar geliyor ama yeterli deneyimli pilot yok. Yeni pilotların çoğu cepheye yalnızca kısa bir eğitimden sonra ulaştı.`,
      rep: [
        { f: `11. Grup Karargâhı`, t: `Meydanlar hırpalandı, ama pistlerdeki kraterleri dolduruyor ve acil durum harekât odalarından çalışıyoruz.` },
        { f: `Avcı Komutanlığı Personel Dairesi`, t: `Pilot ne kadar deneyimsizse ilk birkaç sortisinde düşürülme olasılığı o kadar yüksek.` },
        { f: `Cephedeki Bir Filo Komutanı`, t: `Yeterince olurlarsa yeni pilotlar da savaşabilir. Eğitimi kısaltıp hepsini hemen güneye gönderin.`, why: `1940 yazında kısa eğitimli yeni pilotlar çoğu zaman ilk birkaç sortisinde düşürüldü. Deneyimsiz sayı bir savaş gücü etmiyordu.` }
      ],
      inv: `Kayıpları filo filo inceledin. Kayıpların çoğu cepheye yeni ulaşmış pilotlar. Eğitim ne kadar kısaysa o kadar çok pilot yitiriliyor.`,
      adv: {
        c: `Meydanlarla birlikte gençleri de kaybetmeyi sürdüremeyiz. Thames'in kuzeyine çekilip toparlan.`,
        a: `Belirleyici an bu. Eğitimdekiler dahil uçabilen herkesi güneye gönder.`,
        d: `Filo bazında kayıplar ve deneyim karşılaştırıldığında, deneyimli pilotlar cephede toplanınca kayıp en düşük oluyor.`
      },
      flawWhy: `Ares gücü yalnızca sayıyla ölçtü. Deneyimsiz pilotlar kâğıt üzerinde hattı dolduruyor ama çabucak yitiriliyordu.`,
      opt: [
        { l: `Eğitimi kısalt ve herkesi güneye gönder`, d: `Hâlâ eğitimdeki pilotlar dahil uçabilen herkesi güneydoğu cephesinde topla.`,
          ok: `Cephe filoları tam mevcuda ulaştı. Ama yeni pilotlar arasındaki kayıplar artmayı sürdürüyor.`,
          ng: `Yeni pilotlar birbiri ardına düşürüldü. Eğitilmesi gereken sonraki kuşak bile yitirildi.`,
          tl: `Hâlâ eğitimdeki yeni pilotlar cepheye yollanıyor. Kayıplar fırlıyor ve Avcı Komutanlığı neredeyse çöküyor.` },
        { l: `Filoları üç sınıfa ayır, deneyimi cepheye koy`, d: `Deneyimli pilotlarla dolu filolar güneydoğuyu tutsun. Diğer bölgelerdeki filolar yeni pilotları eğitsin ve hazır olunca ileri göndersin.`,
          ok: `Cephe filoları tutundu. 7 Eylül'de Luftwaffe ana hedefini Londra'ya çevirdi ve meydanlar toparlanmak için zaman kazandı.`,
          ng: `Deneyimli pilotların yükü daha da ağırlaştı. Yine de cephe kırılmadı.` },
        { l: `Thames'in kuzeyindeki meydanlara çekil`, d: `Hırpalanan güney meydanlarını bırak ve düşman avcılarının güç bela ulaştığı kuzeyde toparlan.`,
          ok: `Pilotlar biraz dinlendi. Ama güneydoğu üzerinde düşman bombardıman uçaklarına ulaşmak artık daha uzun sürüyor.`,
          ng: `Güneydoğudaki meydanlar ve radar istasyonları neredeyse savunmasız bombalandı.`,
          tl: `11. Grup Thames'in kuzeyine çekiliyor. Güneydoğu semaları ve meydanları Luftwaffe'ye kalıyor.` }
      ],
      hist: `Eylül başında Dowding, filoları A, B ve C olmak üzere üç sınıfa ayıran bir düzen kurdu. A filoları güneydoğu cephesini tuttu. C filoları daha sakin bölgelerde yeni pilot eğitti ve deneyimli pilotları cepheye gönderildi. 7 Eylül'de Luftwaffe ana hedefini Londra'ya çevirdi. Londralılar ağır bir bedel ödedi, ama 11. Grup'un meydanları toparlanmak için zaman kazandı.`,
      lesson: `İnsan sayısı yetmediğinde rakamları doldurmaktan çok deneyimlileri nereye yerleştireceğini düşün.`,
      histTl: `Filoları A, B ve C olarak ayırdı ve deneyimli pilotları cepheye koydu`
    },
    {
      clock: `Eylül 1940 ortası`,
      title: `Büyük Kanat`,
      sit: `Londra'nın bombalanması başladı. 11. Grup'tan Hava Tümgeneral Keith Park, bombalar düşmeden düşmanı vurmak için bir ya da iki filoluk küçük kolları hızla havalandırıyor. Hemen kuzeydeki 12. Grup'tan Hava Tümgeneral Trafford Leigh-Mallory ise Duxford'da üç ile beş filoluk büyük bir kanat, “Büyük Kanat”ı oluşturdu. Tek seferde büyük bir darbe indirmeyi savunuyor. Büyük Kanat'ın toplanması zaman alıyor ve 11. Grup meydanlarını korumasını istediğinde bazen çok geç vardı. İki adam arasındaki kavga Hava Bakanlığı'na ulaştı. Almanların Manş limanlarında istila hazırlığı yaptığına dair raporlar gelmeyi sürdürüyor.`,
      rep: [
        { f: `11. Grup Karargâhı`, t: `Düşman Fransa kıyısından Londra'ya kısa sürede ulaşabiliyor. Büyük bir kanat toplamaya zaman yok.` },
        { f: `12. Grup Karargâhı`, t: `Büyük Kanat küçük kollardan kat kat fazla düşman uçağı düşürüyor.`, why: `Büyük Kanat'ın iddiaları şişmeye özellikle yatkındı, çünkü pek çok pilot aynı düşman uçağını vurduğunu bildiriyordu. Sonraki incelemeler gerçek sonuçların iddia edilenden çok daha küçük olduğunu ortaya koydu.` },
        { f: `Hava Bakanlığı`, t: `Bakanlıkta kimileri Başkomutan'ın iki adam arasındaki kavganın sürmesine göz yumduğunu söylüyor.` }
      ],
      inv: `Büyük Kanat'ın muharebe raporlarını düşman enkazıyla karşılaştırdın. İddia edilen düşürmelerin çoğu doğrulanamadı. Büyük Kanat'ın toplanması uzun sürüyor ve düşmanı çoğu zaman ancak bombalar düştükten sonra dönüş yolunda yakalıyor.`,
      adv: {
        c: `11. Grup'un yöntemi cepheyi tutuyor. Büyük Kanat'ın görevinin 11. Grup'un istediği yerleri korumak olduğunu açıkça belirtmelisin.`,
        a: `En sert vuruşu büyük bir yumruk yapar. 11. Grup'u da büyük kanatlara geçir.`,
        d: `İki yöntem de sonuç veriyor. Karşılaştıracak veriye sahip olana kadar akılcı seçim hiçbir şeyi değiştirmemek.`
      },
      flawWhy: `Laplace “veriyi beklemeyi” tarafsız saydı. Ama karar vermemek de bir karardır ve kavga cephedeki iş birliğine zarar vermeyi sürdürdü.`,
      opt: [
        { l: `Büyük Kanat'ı her yerde benimse`, d: `11. Grup dahil bütün avcılar çarpışmadan önce büyük kanatlar oluştursun.`,
          ok: `Büyük kanatlar düşmana zarar verdi. Ama onlar toplanırken bombalar çoktan düşmüştü.`,
          ng: `Büyük kanatlar toplanamadan düşman bombardıman uçakları Londra'yı ve meydanları vurup evlerine döndü.`,
          tl: `Avcı Komutanlığı tümüyle büyük kanatlara geçiyor. Önlemeler gecikiyor ve bombardıman uçakları Londra'ya engelsiz ulaşıyor.` },
        { l: `İki adamı çağır ve görevlerini net biçimde belirle`, d: `Önlemeleri 11. Grup'un küçük kolları yürütsün. 12. Grup'un Büyük Kanat'ı, 11. Grup istediğinde meydanları ve kuzey Londra'yı korusun. Bunu yazılı emirle bildir.`,
          ok: `12. Grup, 11. Grup'un meydanlarının semalarını korumaya başladı. 15 Eylül'de iki grup düşmanı Londra üzerinde birlikte karşıladı.`,
          ng: `Leigh-Mallory emre uydu ama içerledi. Hava Bakanlığı'nda Başkomutan'a yönelik eleştiriler güçlendi.`,
          tl: `Başkomutan iki grubun görevlerini emirle belirliyor. İş birliği düzeliyor ve kavga yatışıyor.` },
        { l: `Herkesi kendi yöntemine bırak`, d: `Her grup komutanı kendi cephesini bilir. Herkes kendi bildiği gibi savaşsın.`,
          ok: `15 Eylül'de 11. Grup düşmanı ardı ardına küçük kollarla karşıladı ve öğleden sonra Duxford'un Büyük Kanat'ı da Londra üzerinde belirdi. Luftwaffe yaklaşık 60 uçak kaybetti ve Britanya semalarını alamayacağı anlaşıldı.`,
          ng: `15 Eylül muharebesi kazanıldı. Ama kavga için için sürdü ve Hava Bakanlığı Başkomutan'ın liderliğinden şüphe etmeye başladı.` }
      ],
      hist: `Dowding kavgayı çözmek için kararlı biçimde araya girmedi. 15 Eylül'de Luftwaffe Londra'ya iki büyük gündüz saldırısı düzenledi. 11. Grup'un küçük kolları onları tekrar tekrar karşıladı ve Duxford'un Büyük Kanat'ı da katıldı. O sırada Britanya 185 uçak düşürüldüğünü açıkladı, ama gerçek Alman kaybı yaklaşık 60 uçaktı. Yine de Luftwaffe'nin Britanya semalarını alamayacağı açıktı. O gün bugün “Britanya Muharebesi Günü” olarak anılıyor. Kavga sürdü ve Dowding kasımda komutasından ayrıldı. Park da aralıkta 11. Grup'tan ayrıldı.`,
      lesson: `Astlar arasındaki bir kavgayı “cepheye bırakarak” çözersen kazansan bile örgüt yara alır. Görevleri belirlemek komutanın işidir.`,
      histTl: `15 Eylül'de Londra üzerindeki büyük hava muharebesini kazandı`
    }
  ]
};
