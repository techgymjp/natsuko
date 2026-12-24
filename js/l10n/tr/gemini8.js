window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.gemini8 = {
  title: `Gemini 8`,
  sub: `Durmak Bilmeyen Dönüş`,
  year: `Mart 1966`,
  place: `Dünya yörüngesi, Gemini 8'in içi`,
  role: `Gemini 8 Komutanı`,
  roleNote: `Neil Armstrong'un yerinde (yanında David Scott ile)`,
  meters: [`Mürettebat Güvenliği`, `Araç Kontrolü`, `Görev Sonuçları`],
  intro: [
    `Mart 1966. Apollo'nun Ay'a inişlerine giden yolda Amerika Birleşik Devletleri, iki kişilik Gemini uzay aracıyla yeni teknikleri deniyor.`,
    `Ay'a ulaşmak için iki uzay aracının uzayda birleşmesi gerekiyor. Buna kenetlenme deniyor. Bunu henüz kimse yapmadı.`,
    `16 Mart'ta önce insansız bir Agena hedef aracı fırlatıldı. Yaklaşık 1 saat 40 dakika sonra Gemini 8 onun ardından yörüngeye çıktı.`,
    `Sen Komutan Neil Armstrong'sun. Yanındaki koltukta pilotun David Scott oturuyor.`
  ],
  endings: [
    { title: `İkisi de Eve Döndü`, text: `Dönüş durdu ve ikiniz denizin üstünde güvenle kurtarılmayı beklediniz. Görev erken bitti ama öncelik sırasını hiç şaşırmadın.` },
    { title: `Kıl Payı Eve Dönüş`, text: `İkiniz de geri döndünüz. Ama gecikmeler ve tereddütler sizi defalarca sınıra itti.` },
    { title: `Hâlâ Dönüyor`, text: `Dönüşü durduracak araca çok geç başvuruldu.` }
  ],
  epilogue: `Tarihte Armstrong ve Scott sağ salim döndü. Gemini 8 uzaydaki ilk kenetlenmeyi başardı ama üç gün sürmesi planlanan uçuş yaklaşık 10 saat 40 dakika sonra yarıda kesildi. Arızanın nedeninin 8 numaralı iticinin sistemindeki bir elektrik kısa devresi olduğu düşünülüyor. Üç yıl sonra Armstrong, Apollo 11'in komutanı olarak Ay'a ayak bastı. Scott ise sonradan Apollo 9 ve Apollo 15'te uçtu.`,
  turns: [
    {
      clock: `16 Mart, fırlatmadan yaklaşık 6 saat sonra`,
      title: `İlk Kenetlenme`,
      sit: `Gemini 8, zaten yörüngede olan insansız Agena hedef aracını yakaladı. Aranızda yalnızca kısa bir mesafe var. Uzayda bugüne kadar hiçbir iki uzay aracı birleşmedi. Yer kontrol kenetlenme için onay verdi. Uçuşun ilerleyen bölümünde Scott'ın bir uzay yürüyüşü yapması planlanıyor.`,
      rep: [
        { f: `Agena Durumu`, t: `Agena yönelimini kararlı biçimde koruyor. Yerden yapılan kontrollerde büyük bir sorun bulunmadı.` },
        { f: `Uçuş Planı`, t: `Yavaşça kenetlenin. Sert çarpmak kenetlenme halkasına zarar verebilir.` },
        { f: `Yakıt Sorumlusu`, t: `OAMS yakıtı bol. Hızlı yaklaşıp zaman kazanırsanız programın geri kalanı rahatlar.`, why: `Hızlı yaklaşmak kenetlenme halkasına zarar verebilir ya da bir çarpışmayla aracı konumundan saptırabilirdi. Fazla yakıt beklenmedik durumlar içindi. Nitekim sonradan yaşanan sorun OAMS yakıtını büyük ölçüde tüketecekti.` }
      ],
      inv: `Agena'nın yanında uçup onu inceledin. Kenetlenme halkası sağlam, yönelimi kararlı. Yavaş bir yaklaşma sorun çıkarmamalı.`,
      adv: {
        c: `Bu bir ilk. Bugün yan yana uçmakla yetinip kenetlenmeyi başka sefere bırakabiliriz.`,
        a: `Yakıt da zaman da harcayamayız. Doğrudan girip kenetlen. Program sıkışık.`,
        d: `Önce inceleyip sonra yavaşça kenetlenmek, başarı oranı ile yakıt tüketimi arasında en iyi dengeyi sağlar.`
      },
      flawWhy: `Ares yalnızca önündeki programa baktı. İlk kenetlenmede acele etmek halkaya zarar verme riski taşır ve acil durumda gerekebilecek yakıtı harcar.`,
      opt: [
        { l: `Yanında uçup incele, sonra yavaşça kenetlen`, d: `Agena'nın yakınında biraz zaman geçirip durumunu ve yönelimini kontrol et. Ardından yavaşça yaklaşıp kenetlen.`,
          ok: `Burun Agena'nın kenetlenme halkasına oturdu ve iki araç birbirine kilitlendi. Uzaydaki ilk kenetlenmeydi. Görev Kontrol'de sevinç çığlıkları yükseldi.`,
          ng: `Kenetlenme başarılı oldu. Ama hizalanmak beklediğinden uzun sürdü.` },
        { l: `Zaman kazanmak için hemen kenetlen`, d: `Kontrolleri asgaride tut ve doğrudan gir.`,
          ok: `Kenetlendin. Ama sert çarptın ve kenetlenme halkası için endişelisin.`,
          ng: `Çok hızlı geldin ve halkadan sektin. Konuma dönmek yakıt harcattı.`,
          tl: `Kontrolsüz, aceleyle yapılan kenetlenme halkaya zarar veriyor ve yakıt harcatıyor.` },
        { l: `Kenetlenmeyi atla, yalnızca yan yana uçmayı dene`, d: `İlk denemeyi zorlama. Sadece kol uçuşunu test et.`,
          ok: `Güvenle yan yana uçtun. Ama en büyük hedef olan kenetlenme gerçekleşmedi.`,
          ng: `Uçuş yalnızca kol uçuşuyla bitti ve yer kontrol programın gerisinde kalmaktan endişelendi.`,
          tl: `Kenetlenme atlanıyor ve uzayda ilk birleşme erteleniyor.` }
      ],
      hist: `Armstrong bir süre Agena'nın yanında uçup onu inceledi. Fırlatmadan yaklaşık altı buçuk saat sonra yavaşça yaklaşıp kenetlendi. Uzayda iki uzay aracı ilk kez kenetlenmişti.`,
      lesson: `Bir iş ne kadar yeniyse, acele etme gerekçelerinden o kadar şüphe etmelisin. Elinde tuttuğun pay, sonradan kazandığın dakikalardan daha önemlidir.`,
      histTl: `Uzaydaki ilk kenetlenmeyi başardı`
    },
    {
      clock: `Kenetlenmeden yaklaşık 30 dakika sonra`,
      title: `Araç Dönmeye Başlıyor`,
      sit: `Araç, Agena'ya hâlâ kenetliyken yavaşça kendi ekseninde yuvarlanmaya başladı. Yer istasyonlarıyla temasın yok. OAMS (Yörünge Yönelim ve Manevra Sistemi) ile düzelttiğinde, biraz sonra yuvarlanma yeniden başlıyor. Kenetlenmeden sonra yer kontrol sana özetle şunu söylemişti: “Agena'nın kontrolleri sorun çıkarırsa kapatın ve Gemini ile uçun.”`,
      rep: [
        { f: `Yönelim Göstergesi`, t: `Yuvarlanma her durdurduğunda geri geliyor. Giderek biraz daha hızlanıyor.` },
        { f: `Haberleşme`, t: `Yer istasyonlarının menzili dışındasınız. Bir sonraki istasyonun üzerinden geçene kadar tavsiye alamazsınız.` },
        { f: `İlk İzlenim`, t: `Agena'nın komut sistemi çıldırdı. Şimdi ayrılmazsak bütün aracı savuracak.`, why: `O noktada nedenin Agena olduğuna dair hiçbir kanıt yoktu. Asıl neden Gemini'nin bir iticisiydi. Nedeni bilmeden, dönerken aceleyle ayrılmak iki aracın çarpışması riskini de taşıyordu.` }
      ],
      inv: `Agena'nın durum göstergesini kontrol ettin. Agena'nın komutlara tepki verdiğine dair net bir işaret yok. Nedenin hangi araçta olduğu hâlâ belli değil.`,
      adv: {
        c: `Önce yerin dediğini yap ve Agena'nın kontrollerini kapat. Ancak nedeni öğrendikten sonra ayrıl.`,
        a: `Agena'yı sustur ve Gemini'nin kontrolleriyle zapt et. Kumanda bizde.`,
        d: `Uçuş öncesinde Agena'nın kontrol sistemiyle ilgili endişeler vardı. En olası neden Agena olduğuna göre en iyi hamle şimdi ayrılmak.`
      },
      flawWhy: `Laplace “uçuş öncesinde endişeler vardı” bilgisini “neden olma olasılığı” ile karıştırdı. Kontrolleri atlamak, tahmin yanlışsa büyük kayıp demektir.`,
      opt: [
        { l: `Agena'nın kontrollerini kapat, Gemini ile toparla`, d: `Yerin tavsiye ettiği gibi Agena'nın yönelim kontrolünü kapat. Yuvarlanmayı Gemini'nin OAMS'ı ile gider.`,
          ok: `Agena'nın kontrollerini kapattığında yuvarlanma hafiflemeye başladı. Ama bir süre sonra yeniden başladı.`,
          ng: `Agena kapalıyken bile yuvarlanma durmuyor. Yalnızca OAMS yakıtı azalmayı sürdürüyor.` },
        { l: `Agena'dan hemen ayrıl`, d: `Nedenin Agena olduğunu varsay ve olabildiğince hızlı uzaklaş.`,
          ok: `Güvenle ayrıldın. Ama nedeni hâlâ bilmiyorsun ve yuvarlanma sürüyor.`,
          ng: `Dönerken ayrılınca iki araç neredeyse birbirine değdi. Yuvarlanma daha da hızlandı.`,
          tl: `Neden henüz bilinmezken mürettebat dönerek Agena'dan ayrılıyor.` },
        { l: `Yerle konuşana kadar bekle`, d: `Menzil dışında tavsiye alamazsın. Bir sonraki istasyona kadar kontrollerle dayan.`,
          ok: `Bir sonraki istasyona yaklaşana kadar yönelimini korumayı başardın. Ama çok yakıt harcadın.`,
          ng: `Sen beklerken yuvarlanma hızlandı ve yakıt azalmayı sürdürdü.`,
          tl: `Mürettebat yerden talimat beklerken yuvarlanma hızlanıyor.` }
      ],
      hist: `Mürettebat Agena'nın yönelim kontrolünü kapatıp aracı Gemini'nin OAMS'ı ile dengelemeye çalıştı. Yuvarlanma bir an hafifledi ama kısa süre sonra yeniden şiddetlendi.`,
      lesson: `Önceden yapılan bir uyarı, neyden önce şüphelenmen gerektiğine karar vermene yardım eder. Ama nedeni tek başına belirlemez.`,
      histTl: `Agena'nın kontrollerini kapatıp Gemini ile toparlamaya çalıştı`
    },
    {
      clock: `Yuvarlanma başladıktan birkaç dakika sonra`,
      title: `Ayrılmalı mı?`,
      sit: `Yuvarlanma durmuyor. Kenetli iki araç savruluyor ve kenetlenme halkasına yük biniyor. Agena büyük miktarda yakıt taşıyor. Kırılırsa neler olacağını kimse bilmiyor. Sonra Gemini'nin OAMS yakıtının yaklaşık yüzde 30'a düştüğünü fark ediyorsun.`,
      rep: [
        { f: `OAMS Yakıt Göstergesi`, t: `Yaklaşık yüzde 30 kaldı. Bu, planlanandan çok daha hızlı bir tüketim.` },
        { f: `Kenetlenme Halkası`, t: `Dönüşün yarattığı kuvvetler halkaya ya da uzay aracına zarar verebilir.` },
        { f: `Yer Tavsiyesi`, t: `Agena'nın kontrolleriyle ilgili endişeler var. Neden Agena olmalı. Ayrılın, yuvarlanma duracaktır.`, why: `Yakıtın azalma biçimi, Gemini'deki bir iticinin hâlâ ateşlediğini gösteriyordu. Neden, Gemini'nin açık takılı kalan 8 numaralı iticisiydi. Ayrıldıktan sonra Gemini hafifledi ve daha da hızlı dönmeye başladı.` }
      ],
      inv: `Agena'nın kontrolleri hâlâ kapalıyken yakıtı izledin. Yalnızca Gemini'nin yakıtı azalmayı sürdürüyor. Neden büyük olasılıkla Gemini'de.`,
      adv: {
        c: `Araç kırılmadan uzaklaşmalıyız. Agena yakıt dolu. Araya mesafe koymak en güvenli hamle.`,
        a: `Agena'nın kontrollerini yeniden aç ve yuvarlanmayı ikisiyle birden zorla bastır.`,
        d: `Yakıt tüketimi, Gemini'deki iticilerin ateşlediğine işaret ediyor. Kenetli kal, kendi iticilerimizi kapat ve kontrol et.`
      },
      flawWhy: `Minerva uzaklaşmanın güvenli olacağını düşündü. Ama yakıt değerleri nedenin Gemini'nin kendisi olduğunu gösteriyordu. Sorun araçtayken ayrılmak yuvarlanmayı durdurmazdı.`,
      opt: [
        { l: `Ayrıl ve Agena'dan uzaklaş`, d: `Yapı dayanamayıp kırılmadan Agena'dan uzaklaş.`,
          ok: `Ayrılma başarılı oldu ve iki araç çarpışmadı. Ama Gemini artık daha hafifti ve daha da hızlı dönmeye başladı.`,
          ng: `Geri çekildikten hemen sonra dönüş birden hızlandı. Göstergeleri okumak zorlaşıyor.` },
        { l: `Kenetli kal, Gemini'nin OAMS'ını kapatıp kontrol et`, d: `Gemini'nin iticilerinin gücünü kes. Yuvarlanmayı süren kuvvet kayboluyor mu, bak.`,
          ok: `OAMS kapatılınca yuvarlanmayı süren kuvvet kayboldu. Nedenin Gemini'de olduğunu öğrendin ve iki araç yavaşça duruldu.`,
          ng: `OAMS kapatılınca yuvarlanma hafifledi. Ama kenetlenme halkası çoktan ağır yük almıştı.`,
          tl: `OAMS kapatılıyor ve nedenin Gemini'de olduğu anlaşılıyor. Araçlar kenetliyken yuvarlanma diniyor.` },
        { l: `Agena'yı yeniden aç, yuvarlanmayı ikisiyle bastır`, d: `Agena'nın yönelim kontrolünü de kullan ve yuvarlanmayı iki araçla birden gider.`,
          ok: `Yuvarlanma bir an hafifledi. Ama neden hâlâ ortada ve yakıt azalmayı sürdürüyor.`,
          ng: `İki kontrol sistemi birbiriyle çekişti ve yuvarlanma daha da düzensizleşti.`,
          tl: `Mürettebat yuvarlanmayı bastırmak için Agena'nın kontrollerini yeniden açıyor ve yakıtsız kalıyor.` }
      ],
      hist: `Dönüşün aracı parçalayacağından korkan Armstrong ve Scott Agena'dan ayrıldı. Ama Gemini artık daha hafifti ve dönüş daha da hızlandı.`,
      lesson: `Bir tehlikeden uzaklaşmadan önce tehlikenin nerede olduğunu bildiğinden emin ol. Bazen ipucu, bir göstergenin ne kadar hızlı düştüğündedir.`,
      histTl: `Agena'dan ayrıldı. Dönüş daha da hızlandı.`
    },
    {
      clock: `Ayrılmanın hemen ardından`,
      title: `Saniyede Bir Tur`,
      sit: `Gemini artık saniyede bir tura yakın hızla dönüyor. Görüşün bulanıklaşıyor, göstergeler okunmaz hale geliyor. Böyle sürerse bayılabilirsin. Bir izleme gemisiyle temas yeniden kuruldu ve Scott bildiriyor: “Burada ciddi sorunlarımız var.” Elinin altındaki araç, atmosfere giriş için ayrılmış RCS (Atmosfere Giriş Kontrol Sistemi). Ama kurallara göre RCS bir kez kullanıldı mı görev sona ermeli ve mürettebat en kısa sürede eve dönmeli.`,
      rep: [
        { f: `Dönüş Hızı Göstergesi`, t: `Dönüş saniyede bir tura yakın. Hâlâ hızlanıyor.` },
        { f: `RCS`, t: `İki halka halindeki atmosfere giriş iticileri henüz kullanılmadı. Yakıtları dolu.` },
        { f: `Eğitim Varsayımları`, t: `Bir itici açık takılsa bile OAMS'ın geri kalanı onu dengeleyebilir. El kumandasıyla uğraşmayı sürdürürsen durdurabilirsin.`, why: `Takılan 8 numaralı itici ateşlemeyi sürdürdü ve geriye az OAMS yakıtı kaldı. Dönüş saniyede bir tura yaklaşmış, el kumandasının dengeleyebileceği sınırı aşmıştı.` }
      ],
      inv: `OAMS yakıt göstergesini kontrol ettin. Çok az yakıt kalmış ve el kumandasını sonuna kadar itsen de dönüş yavaşlamıyor. OAMS ile durdurmak için artık çok geç.`,
      adv: {
        c: `İkinizin de bilinci yerindeyken kesin olan yolu kullan. Görevden vazgeçmek sorun değil.`,
        a: `Arızalı iticiyi bulursak görevi sürdürebiliriz. Onları tek tek kapat.`,
        d: `RCS kullanmak kurallar gereği görevi bitirir. OAMS ile dayanırsan göreve devam etme olasılığının beklenen değeri daha yüksek.`
      },
      flawWhy: `Laplace'ın tek hedefi görevi sürdürmekti. En ağır değişkeni hesabın dışında bıraktı: mürettebatın bayılma olasılığını.`,
      opt: [
        { l: `OAMS'ı kapat, dönüşü RCS ile durdur`, d: `OAMS'ın gücünü kes ve RCS atmosfere giriş iticilerini devreye al. Görevin biteceğini kabul et.`,
          ok: `RCS devreye girince dönüş adım adım yavaşladı, sonra durdu. OAMS iticilerini tek tek deneyince 8 numaralı iticinin ateşleme konumunda takılı kaldığını buldun.`,
          ng: `Dönüş durdu. Ama RCS yakıtının büyük bir bölümünü harcadın.` },
        { l: `OAMS kumandalarıyla dayan`, d: `RCS kullanmak görevi bitirir. Dönüşle OAMS ile savaşmayı sürdür.`,
          ok: `Dönüş biraz yavaşladı. Ama OAMS yakıtı neredeyse tükendi.`,
          ng: `Her şey kararıyor. Önündeki düğmeleri artık göremiyorsun.`,
          tl: `OAMS ile dayanmaya çalışılırken dönüş hızlanıyor ve mürettebat bayılmanın eşiğine geliyor.` },
        { l: `Arızalıyı bulmak için iticileri tek tek kapat`, d: `Hangi iticinin takılı kaldığını bul ve yalnızca onu kapat.`,
          ok: `Şans eseri 8 numaralı iticiyi erken buldun. Dönüşü RCS kullanmadan durdurdun.`,
          ng: `Sen düğmeyi ararken dönüş daha da hızlandı ve bilincini yitirmeye başladın.`,
          tl: `Mürettebat dönerken arızalı iticiyi arıyor ve değerli zaman kaybediyor.` }
      ],
      hist: `Armstrong dönüşü durdurmak için OAMS'ı kapatıp RCS atmosfere giriş iticilerini devreye aldı. Ardından OAMS iticilerini tek tek deneyerek 8 numaralı iticinin ateşlemeyi kesmediğini buldu. Dönüşün en hızlı anında iki adamın bayılmanın eşiğinde olduğu söylenir.`,
      lesson: `Hayat kurtaran aracı kullanmak sana başka bir hedefe mal olabilir. Yine de öncelik sıranı doğru tut.`,
      histTl: `Dönüşü RCS ile durdurdu ve arızalı 8 numaralı iticiyi buldu`
    },
    {
      clock: `Dönüş durduktan sonra`,
      title: `Erken Dönüş`,
      sit: `Dönüş durdu. Ama RCS yakıtının büyük kısmı gitti. Görev kuralları, RCS bir kez kullanıldıysa mürettebatın en kısa sürede dönmesi gerektiğini söylüyor. Plan üç günlük bir uçuştu ve Scott'ın uzay yürüyüşü henüz yapılmamıştı. Şimdi inersen Atlantik'teki ana kurtarma bölgesine değil, Batı Pasifik'teki yedek kurtarma bölgesine ineceksin.`,
      rep: [
        { f: `Görev Kontrol`, t: `RCS'in kullanıldığını teyit ediyoruz. Kurallar gereği erken dönüş için hazırlanıyoruz.` },
        { f: `Kurtarma Kuvvetleri`, t: `Batı Pasifik'teki yedek bölgeye gemi ve uçak gönderebiliriz. Ama ana kurtarma bölgesine göre daha uzun sürecek.` },
        { f: `Uzay Yürüyüşü Planlamacısı`, t: `Hâlâ bol RCS yakıtı var. Biraz daha uçun, uzay yürüyüşünü yapın, sonra inin.`, why: `RCS, atmosfere giriş sırasında yönelimi korumanın can damarıydı. Yakıtının büyük bir bölümü gitmişti ve OAMS arızalanmıştı. Yedeksiz uçmayı sürdürmek atmosfere girişin başarısız olmasına yol açabilirdi.` }
      ],
      inv: `RCS yakıtını Görev Kontrol ile kontrol ettin. Atmosfere giriş için yeterli ama artacak neredeyse hiçbir şey yok. OAMS arızasının nedeni hâlâ bilinmiyor.`,
      adv: {
        c: `Kurallar tam da bunun için var. Şimdi inelim.`,
        a: `Arızanın yerini biliyoruz. Buraya kadar gelmişken uzay yürüyüşünden vazgeçmek yazık olur.`,
        d: `Kurtarma ana bölgede daha güvenilir. Kurtarma riskini azaltmak için biraz daha uçup Atlantik'e in.`
      },
      flawWhy: `Ares görevin sonuçlarını kaybetmek istemedi. Atmosfere giriş için gereken RCS yakıtının azaldığını ve OAMS'ın hâlâ arızalı olduğunu fazla hafife aldı.`,
      opt: [
        { l: `Kurallara uy, ilk fırsatta Batı Pasifik'e in`, d: `Görevi bitir ve yedek kurtarma bölgesine doğru atmosfere gir.`,
          ok: `Atmosfere giriş güvenle geçti. Bir kurtarma uçağı suda yüzen aracın üzerinden uçtu ve yüzücüler bir yüzdürme halkası taktı. Yaklaşık üç saat sonra bir muhrip ikinizi de aldı.`,
          ng: `Kurtarma uzun sürdü ve ikiniz dalgaların üstünde sallanarak beklediniz. Ama ikiniz de güvendeydiniz.` },
        { l: `Atlantik'e inebilene kadar uçmayı sürdür`, d: `Kurtarma kuvvetlerinin hazır beklediği ana kurtarma bölgesini hedefle.`,
          ok: `Atlantik'e güvenle indin. Ama arızalı bir araçla uçmayı sürdürmek yer kontrolü saatlerce diken üstünde tuttu.`,
          ng: `Uçuş uzadıkça RCS yakıtı daha da azaldı. Atmosfere giriş için neredeyse hiç pay kalmadı.`,
          tl: `Mürettebat yedek kurtarma bölgesini geçip arızalı araçla uçmayı sürdürüyor.` },
        { l: `Arızalı iticiyi kapalı tut ve uzay yürüyüşünü yap`, d: `Hangi iticinin bozulduğunu biliyorsun. Kalan planın yapabildiğin kadarını uygula.`,
          ok: `Uzay yürüyüşü kısa sürdü. Ama Görev Kontrol kuralların çiğnenmesine sert biçimde karşı çıktı.`,
          ng: `Uzay yürüyüşü sırasında aracın yönelimi kaydı. RCS yakıtı atmosfere girişe ancak yetecek düzeye indi.`,
          tl: `Mürettebat az RCS yakıtıyla devam edip uzay yürüyüşünü zorla yapıyor.` }
      ],
      hist: `Görev Kontrol erken dönüşe karar verdi. Fırlatmadan yaklaşık 10 saat 40 dakika sonra Gemini 8, Okinawa'nın doğusunda, Batı Pasifik'te denize indi. Yaklaşık üç saat sonra USS Leonard F. Mason muhribi ikisini de aldı. Üç günlük uçuş planı ve uzay yürüyüşü iptal edildi.`,
      lesson: `Kurallar, sakin zamanlarda enine boyuna düşünülmüş kararlardır. Kargaşanın hemen ardından onlara en çok güvenmek gerekir.`,
      histTl: `Kurallar gereği erken dönüp Batı Pasifik'e indi`
    }
  ]
};
