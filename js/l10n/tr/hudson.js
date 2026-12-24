window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.hudson = {
  title: `Hudson Mucizesi`,
  sub: `İnişe 208 saniye`,
  year: `Ocak 2009`,
  place: `US Airways 1549 sefer sayılı uçağın kokpiti`,
  role: `Kaptan Pilot`,
  roleNote: `Kaptan Chesley “Sully” Sullenberger'ın yerinde`,
  meters: [`İrtifa ve Hız Payı`, `Uçağın Kontrolü`, `Yolcu ve Mürettebatın Hayatta Kalması`],
  intro: [
    `15 Ocak 2009, 15.25. LaGuardia Havalimanı, New York.`,
    `Airbus A320 tipi US Airways 1549 sefer sayılı uçak, Kuzey Carolina'daki Charlotte'a gitmek üzere havalandı.`,
    `Kaptan Chesley Sullenberger. Yardımcı pilot Jeffrey Skiles. Uçakta 155 kişi var.`,
    `Kaptan koltuğunda sen oturuyorsun. Bu senaryoda her karar için yalnızca 30 saniyen var.`
  ],
  endings: [
    { title: `Hudson Mucizesi`, text: `155 kişinin tamamı soğuk nehirden çıkarıldı. 208 saniyelik kararlar hepsini hayatta tuttu.` },
    { title: `Kurtuluş, Ama...`, text: `Pek çok kişi kurtuldu. Ama hepsi değil.` },
    { title: `208 Saniyenin Sonu`, text: `Uçak güvenle inebileceği bir yere hiçbir zaman ulaşamadı.` }
  ],
  epilogue: `Tarihte 1549 sefer sayılı uçaktaki 155 yolcu ve mürettebatın tamamı hayatta kaldı. Motor arızasından suya inişe kadar yaklaşık 208 saniye geçti. ABD Ulusal Ulaştırma Güvenliği Kurulu (NTSB), herkesin kurtulmasını kaptan ve yardımcı pilotun kararlarına ve ekip çalışmasına, kabin ekibinin çalışmasına ve hızlı kurtarmaya bağladı.`,
  turns: [
    {
      clock: `15.27.11`, title: `Kuş Çarpması`,
      sit: `Kalkıştan yaklaşık iki dakika sonra, yaklaşık 850 m (2.800 ft) irtifada uçak bir Kanada kazı sürüsünün içine giriyor. Boğuk bir gümlemenin ardından iki motor da itkisini kaybediyor. Kabini yanık kokusu sarıyor. Uçağı Yardımcı Pilot Skiles uçuruyor.`,
      rep: [
        { f: `Motor göstergeleri`, t: `İki motorun da devri hızla düşüyor. İtki neredeyse sıfır.` },
        { f: `Kontrol listesi`, t: `Çift motor arızası kontrol listesi üç sayfa. Arızanın yüksek irtifada olduğunu varsayıyor.` },
        { f: `Bazı motor göstergeleri`, t: `Motorlar hâlâ dönüyor. Yeniden çalıştırma itkiyi geri getirebilir.`, why: `Motorlar çok sayıda kuş yutmuş ve içeriden hasar görmüştü. Yalnızca hava akımında serbest dönüyorlardı. Yeniden çalıştırma denemeleri başarısız oldu.` }
      ],
      inv: `Motor sesini ve titreşimini kontrol ettin. Motorlar yalnızca hava akımında serbest dönüyor. Hiç itki üretmiyorlar.`,
      adv: {
        c: `Prosedürdeki rollere bağlı kalın. O uçurmaya devam etsin. Kontrol listesini siz alın, Kaptan.`,
        a: `Dışarıdaki araziyi en iyi siz görüyorsunuz, Kaptan. Kontrolü hemen alın.`,
        d: `İtkiyi geri getirmek her sorunu çözer. Yeniden çalıştırma birinci öncelik.`
      },
      flawWhy: `Laplace sağlam bir mantıktan yola çıktı: “İtki geri gelirse sorun çözülür.” Ama yeniden çalıştırmanın gerçekten mümkün olup olmadığını hiç kontrol etmedi.`,
      opt: [
        { l: `Kontrolü al, APU'yu hemen çalıştır`, d: `“Uçak bende.” Elektrik gücünü ve uçuş kumandalarını güvenceye almak için kontrol listesini beklemeden yardımcı güç ünitesini (APU) çalıştır. Kontrol listesini yardımcı pilota bırak.`,
          ok: `APU devreye girdi; yedek güç ve uçuş kumandaları güvende. Uçak sağlam biçimde senin elinde.`,
          ng: `Devir birkaç saniyeye mal oldu. Ama uçağın kontrolü korunuyor.` },
        { l: `O uçursun, listeyi sen oku`, d: `Eğitimini aldığın görev dağılımını koru.`,
          ok: `Prosedür kitaba göre ilerledi. Ama uzun kontrol listesi zaman yiyor.`,
          ng: `Kontrol listesinin ortasında irtifa erimeye devam ediyor.`,
          tl: `Roller değişmiyor, kontrol listesi öne alınıyor. İrtifa payı kayboluyor` },
        { l: `Motorları çalıştırmaya yüklen`, d: `İtki geri gelirse havalimanına dönebilirsin.`,
          ok: `Yeniden çalıştırma başarısız oldu. Ama hızla bir sonraki karara geçtin.`,
          ng: `Tekrarlanan denemelerden sonra uçak 300 m'nin (1.000 ft) altına indi.`,
          tl: `Motorları yeniden çalıştırmaya takılan ekip irtifa kaybediyor` }
      ],
      hist: `Kaptan Sullenberger “Uçak bende” deyip kontrolü hemen aldı. Kontrol listesini beklemeden yardımcı güç ünitesini (APU) çalıştırdı. Bunun, uçağın kontrolünü korumada kilit rol oynadığı sonradan değerlendirildi.`,
      lesson: `Prosedürler, öngördükleri durumlar için yazılır. İşler bunun ötesine geçtiğinde prosedürün amacına dönmeli ve sırayı değiştirmeyi göze almalısın.`,
      histTl: `Kaptan kontrolü alıyor ve APU'yu hemen çalıştırıyor`
    },
    {
      clock: `15.28.05`, title: `Nereye İnmeli?`,
      sit: `Kontrolör soruyor: “LaGuardia 13 numaralı piste dönebilir misiniz?” Yaklaşık 500 m (1.600 ft) irtifadasın ve hâlâ alçalıyorsun. Altında Manhattan'ın kuleleri ve Hudson Nehri var. Teterboro Havalimanı New Jersey tarafında.`,
      rep: [
        { f: `Kontrolör`, t: `LaGuardia 13 numaralı pist müsait. Teterboro 1 numaralı pist de müsait.` },
        { f: `Kaptanın gözleri`, t: `LaGuardia ön camda yükseliyor. Bu, yeterli irtifan olmadığının işareti.` },
        { f: `Uçuş yönetim sistemi`, t: `Mevcut irtifa ve hızda rakamlar LaGuardia'ya dönebileceğini söylüyor.`, why: `Kazadan sonraki simülasyonlarda pilotlar ancak motorlar durur durmaz geri döndüklerinde bir havalimanına ulaşabildi. Durumu kavrama süresi (yaklaşık 35 saniye) eklendiğinde her deneme başarısız oldu.` }
      ],
      inv: `Havalimanının camdan nasıl göründüğüne baktın. Pist ön camda sürekli yükseliyor. Yetişemeyeceksin.`,
      adv: {
        c: `Şehre çakılmayı göze alamayız. Nehirde hiç değilse yerdeki insanları yanımızda götürmeyiz.`,
        a: `Pist bize en iyi hayatta kalma şansını verir. Geri dönelim.`,
        d: `Uçuş yönetim sistemine göre LaGuardia'ya dönüş mümkün.`
      },
      flawWhy: `Laplace'ın hesabı karar vermenin hiç zaman almadığını varsaydı. Bir insanın durumu kavraması için gereken onlarca saniyeyi hesaba katmadı.`,
      opt: [
        { l: `LaGuardia'ya dön`, d: `Pistte en güvenli şekilde durabilirsin.`,
          ok: `Hiç payın kalmadan pistin ucuna süzüldün. Bu bir mucizeydi.`,
          ng: `İrtifa yetmiyor. Pistin öncesinde evler ve bir otoyol var.`,
          tl: `LaGuardia'ya dönüş deneniyor. Uçak şehrin üzerinde, piste varamadan irtifasını tüketiyor` },
        { l: `Teterboro'ya yönel`, d: `New Jersey tarafındaki havalimanına dön.`,
          ok: `Mucize eseri piste ulaştın.`,
          ng: `Teterboro'ya kadar mahalleler uzanıyor. İrtifa yetmiyor.`,
          tl: `Uçak Teterboro'ya yöneliyor ve evlerin üzerinde irtifasını tüketiyor` },
        { l: `Hudson'a in`, d: `“Hudson'a ineceğiz.” Ulaşamayacağın bir pist için kumar oynamak yerine, kesin inebileceğin bir yer seç.`,
          ok: `Burnu güneye çevirdin. Gri Hudson Nehri önünde uzanıyor.`,
          ng: `Suya inmeye karar verdin ama nehir üzerindeki yüksekliği kestirmek güç.` }
      ],
      hist: `Kaptan kontrolöre “Yapamayacağız” dedi ve “Hudson'a ineceğiz” diye ekledi. NTSB soruşturması için yapılan simülasyonlarda pilotlar ancak motorlar durur durmaz geri döndüklerinde bir havalimanına ulaşabildi. Karar verme için yaklaşık 35 saniye eklenince her deneme başarısız oldu.`,
      lesson: `Kâğıt üzerinde mümkün olan bir şey, gerçekte yine de insanın tepki süresini ister. “İdeal koşullarda başarı” ile “şu an içinde bulunduğum koşullarda başarı”yı ayır.`,
      histTl: `“Hudson'a ineceğiz”`
    },
    {
      clock: `15.29`, title: `Kabine Bir Söz`,
      sit: `İnişe yaklaşık 90 saniye var. Yolcular neler olduğunu bilmiyor. Kabin ekibi kaptanın talimatını bekliyor. Bir şey söylemek için çok az zaman var.`,
      rep: [
        { f: `Yardımcı pilot`, t: `Suya iniş kontrol listesine gelecek zaman yok.` },
        { f: `Kabin ekibi`, t: `Darbe pozisyonu komutlarını eğitimde öğrendiğimiz kısa biçimde verebiliriz.` },
        { f: `Kafanın içindeki bir ses`, t: `Her şeyi ayrıntılı anlatırsan yolcular sakinleşir.`, why: `Aşırı stres altında uzun açıklamalar anlaşılmaz. Kısa, somut komutlar yolcuları ve mürettebatı çok daha güvenilir biçimde harekete geçirir.` }
      ],
      inv: `Kabin ekibinin eğitimini hatırladın. Tek bir komut, yolcuları darbe pozisyonuna sokmaya başlamaları için yeterli.`,
      adv: {
        c: `Yolcuların bilmeye hakkı var. Durumu dikkatle anlatıp onları rahatlatın.`,
        a: `Her saniye uçağı uçurmaya gitmeli. Anonsu atlayın.`,
        d: `Eğitimi alınmış bir komut, en az sözle en çok eylemi sağlar.`
      },
      flawWhy: `Minerva'nın kaygısı haklı. Ama uç bir durumda uzun açıklama anlaşılmaz ve uçurmaktan zaman çalar.`,
      opt: [
        { l: `Yalnızca “Darbeye hazırlanın” de`, d: `“Kaptanınız konuşuyor. Darbeye hazırlanın.” Başka bir şey söyleme.`,
          ok: `Kabin ekibi komutu hep birlikte tekrarlıyor: “Başlar aşağı! Eğik kalın!”`,
          ng: `Bazı yolcular paniğe kapıldı ama ekip komutları seslenince pozisyon aldılar.` },
        { l: `Durumu ayrıntılı anlat`, d: `Motorların durduğunu ve nehre ineceğini söyle.`,
          ok: `Yolcular anladı. Ama sen konuşurken uçuşa odağın dağıldı.`,
          ng: `Açıklama uzadı ve yardımcı pilotla iletişimin koptu.`,
          tl: `Kabin anonsu durumu açıklıyor, uçuşa odak dağılıyor` },
        { l: `Hiçbir şey demeden uçur`, d: `Her saniyeyi uçuşa ayır.`,
          ok: `Kabin ekibi bir terslik sezdi ve yolcuları kendiliğinden pozisyona soktu.`,
          ng: `Yolcuların çoğu darbeyi hazırlıksız karşılayacak.`,
          tl: `Anons yok. Yolcuların çoğu darbeye hazır değil` }
      ],
      hist: `Kaptan yalnızca “Kaptanınız konuşuyor. Darbeye hazırlanın” dedi. Kabin ekibi hemen “Başlar aşağı, eğik kalın” diye tekrarlamaya başladı.`,
      lesson: `Uç bir durumda mesajları kısa, somut ve doğrudan eyleme bağlı tut.`,
      histTl: `“Kaptanınız konuşuyor. Darbeye hazırlanın.”`
    },
    {
      clock: `15.30`, title: `Suya İniş Duruşu`,
      sit: `Nehir hızla yaklaşıyor. Hızını ve uçağın duruşunu ayarlamalısın. Fazla hızlı olursan uçak parçalanır. Fazla yavaş olursan tutunma kaybına girip düşer. Kanatlar yana yatıksa bir kanat suya önce değer ve uçak takla atar.`,
      rep: [
        { f: `Yardımcı pilot`, t: `Flaplar açık. Hızı sesli olarak bildiriyorum.` },
        { f: `Eğitim kayıtları`, t: `Bir yolcu uçağının suya başarıyla indiği vaka neredeyse hiç yok.` },
        { f: `İçgüdün`, t: `Hız kazanmak için burnu indir, uçak daha dengeli olur.`, why: `Burun aşağıdayken suya değmek burnu suya saplayıp uçağı parçalayabilir. İdeali kanatlar düz, burun hafif yukarıda ve tutunma kaybına girmeyen en düşük hızdı.` }
      ],
      inv: `Yardımcı pilotun bildirdiği hızı ve uçağın duruşunu kontrol ettin. Tutunma kaybı hızının üstünde hâlâ biraz pay var.`,
      adv: {
        c: `Kanatlar düz. Burun biraz yukarıda ve olabildiğince yavaş.`,
        a: `Her şeyden önce tutunma kaybından kaçınmalıyız. Hızınızı koruyun.`,
        d: `Düz duruş ile asgari hızın birleşimi, temas anında uçaktaki hasarı en düşük düzeyde tutar.`
      },
      flawWhy: ``,
      opt: [
        { l: `Kanat düz, burun hafif yukarı, az hız`, d: `Düz biçimde ve tutunma kaybına girmeden olabildiğince yavaş suya değ.`,
          ok: `15.31'de uçak suyun üzerinde kaydı. Tek parça kaldı ve yüzüyor.`,
          ng: `Darbe uçağın arkasına hasar verdi ve içeri su girmeye başladı. Yine de yüzüyor.` },
        { l: `Burnu indir, hızı koru`, d: `Tutunma kaybından kaçınmayı birinci öncelik yap.`,
          ok: `Uçak suya şiddetli bir sarsıntıyla çarptı. Ağır hasarlı ama yüzüyor.`,
          ng: `Burun suya saplandı ve uçağın önü ağır biçimde parçalandı.`,
          tl: `Uçak suya fazla hızlı çarpıyor ve ağır hasar görüyor` },
        { l: `Yavaşlamak için önce bir kanadı değdir`, d: `Hızı kesmek için kanadın sürtünmesinden yararlan.`,
          ok: `Uçak sertçe döndü ama mucize eseri su üstünde kaldı.`,
          ng: `Bir kanat suya değer değmez uçak takla attı ve parçalandı.`,
          tl: `Bir kanat suya önce değiyor ve uçak takla atıyor` }
      ],
      hist: `Kaptan kanatları düz tuttu, burnu hafifçe kaldırdı ve tutunma kaybına girmeyen en düşük hızla suya değdi. Saat 15.31'di; motorların durmasının üzerinden yaklaşık 208 saniye geçmişti.`,
      lesson: `İki tehlike (tutunma kaybı ve darbe) zıt yönlere çekiyorsa yalnızca birini en aza indirme. İkisinin de sınırlar içinde kaldığı o tek noktayı ara.`,
      histTl: `Hudson Nehri'ne iniş`
    },
    {
      clock: `15.31`, title: `Uçak Su Alıyor`,
      sit: `Uçak yüzüyor. Ama arkadan içeri su girmeye başladı. Kışın Hudson yaklaşık 2°C (36°F), hava ise donma noktasının altında. Sana doğru gelen bir yolcu vapuru görüyorsun.`,
      rep: [
        { f: `Kabin ekibi`, t: `Tahliye ön kapılardan ve kanat üstü çıkışlarından başladı.` },
        { f: `Kabinin arkası`, t: `Arka kapıların çevresinden su giriyor.` },
        { f: `Bir yolcu`, t: `Arka kapıları açarsak herkes daha hızlı çıkar.`, why: `Arka kapılar su hattına yakındı. Açılırlarsa içeri büyük miktarda su dolacaktı. Nitekim bir arka kapı aralandı ve su daha hızlı girdi.` }
      ],
      inv: `Kabinin arkasını kontrol ettin. Arka kapıların alt kenarı su hattına yakın. Açılırlarsa su baskını hızla artacak.`,
      adv: {
        c: `Herkesin çıktığından emin olmak kaptanın sorumluluğu.`,
        a: `Daha çok çıkış, daha hızlı tahliye demek. Hepsini açın.`,
        d: `Kurtarma teknelerini yönlendirmek toplam hayatta kalmayı en çok artırır. Kaptanın yeri dışarısı.`
      },
      flawWhy: `Ares tahliye süresini yalnızca çıkış sayısına göre hesapladı. Arka kapıların su hattına yakın olduğunu ve açılmalarının su baskınını hızlandıracağını kaçırdı.`,
      opt: [
        { l: `Önden ve kanattan tahliye, kabine son bak`, d: `Arka kapıları kapalı tut. Herkesin çıktığını kendi gözlerinle gör, uçağı en son sen terk et.`,
          ok: `Kaptan kimse kalmadığından emin olmak için su basan kabini iki kez dolaştı, sonra uçağı en son terk etti. 155 yolcu ve mürettebatın tamamı kurtarıldı.`,
          ng: `Bazı kişilerde hipotermi görüldü. Ama herkes kurtarıldı.` },
        { l: `Önce çık, kurtarma teknelerini yönet`, d: `Tüm olay yerinin komutasını dışarıdan al.`,
          ok: `Kurtarma sorunsuz ilerledi. Ama herkesin çıktığını kimse son kez kontrol etmedi.`,
          ng: `Hareket edemeyen bir yolcu kabinin arkasında kaldı.`,
          tl: `Önce kaptan çıkıyor, kabin son kez kontrol edilmiyor` },
        { l: `Arka kapıları da aç, herkesi acele ettir`, d: `Daha çok çıkış; herkes bir saniye bile erken çıksın.`,
          ok: `Tahliye hızlandı ama su baskını da hızlandı.`,
          ng: `Arka kapılardan su hücum etti ve kabinin arkası göğüs hizasına kadar doldu.`,
          tl: `Arka kapılar açılıyor, kabin hızla su doluyor` }
      ],
      hist: `Kaptan insanları ön kapılardan ve kanatların üzerinden tahliye ettirdi. Kimse kalmadığından emin olmak için su basan kabini iki kez dolaştı, sonra uçağı en son terk etti. Bir yolcu bir arka kapıyı araladı ve bu, su baskınını hızlandırdı. Yolcu vapurları ve diğer tekneler art arda olay yerine koştu ve 155 kişinin tamamı kurtuldu.`,
      lesson: `Bir krizin son adımında gardını indirme. Sorumluluğun, herkesin güvende olduğunu teyit edene kadar sürer.`,
      histTl: `155 kişinin tamamı kurtarıldı. “Hudson Mucizesi”`
    }
  ]
};
