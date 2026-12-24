window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.edo = {
  title: `Edo Kalesi'nin Kansız Teslimi`,
  sub: `Bir Milyonluk Şehri Savaştan Kurtar`,
  year: `1868`,
  place: `Edo: Edo Kalesi ve Katsu'nun konağı`,
  role: `Eski Şogunluğun Ordu Komiseri`,
  roleNote: `Katsu Kaishū'nun yerinde`,
  meters: [`Şehir ve Halkı`, `Tokugawa Hanedanının Bekası`, `Müzakere Alanı`],
  intro: [
    `Ocak 1868. Kyoto'nun güneyindeki Toba-Fushimi'de şogunluk ordusu yeni imparatorluk hükümetinin kuvvetlerine yenildi.`,
    `Eski şogun Tokugawa Yoshinobu, Osaka Kalesi'nden ayrılıp savaş gemisiyle Edo'ya döndü. Yeni hükümet onu “saray düşmanı” ilan etti ve doğuya yürüyor.`,
    `Edo'da bir milyondan fazla insan yaşıyor. Şehir savaş alanına dönerse yanacak.`,
    `Sen eski şogunluğun Ordu Komiseri Katsu Kaishū'sun. Tarihler, dönemin eski Japon ay takvimine göredir.`
  ],
  endings: [
    { title: `Kansız Teslim`, text: `Edo Kalesi tek kurşun atılmadan teslim edildi. Bir milyonluk şehir yanmadı ve Tokugawa hanedanı ayakta kaldı.` },
    { title: `Şehir Kurtuldu, Savaş Sürüyor`, text: `Edo'nun büyük bölümü çarpışmalardan kurtuldu. Ama kaybedecek bir şeyi kalmayan eski vasallar ülkenin dört bir yanında uzun süre savaşmayı sürdürdü.` },
    { title: `Edo Alevler İçinde`, text: `Aldığın her kararla Edo'yu bir savaş alanına çevirdin. Şehir yandı ve çok can yitirildi.` }
  ],
  epilogue: `Tarihte Edo Kalesi 1868'in 4. ayının 11. günü yeni hükümete çatışmasız teslim edildi. Yoshinobu aynı gün Mito'da göz hapsine gitmek üzere Edo'dan ayrıldı. 5. ayda Ueno'ya barikat kuran Shōgitai bozguna uğratıldı ve savaş kuzeydoğuya ve Hakodate'ye kaydı. Sonradan Tokugawa Iesato adını alan Tayasu Kamenosuke, Sunpu'da 700.000 koku'luk bir beylik olarak varlığını sürdüren Tokugawa hanedanının başına geçti. O yılın ilerleyen aylarında Edo'nun adı Tokyo olarak değiştirildi.`,
  turns: [
    {
      clock: `1. ayın sonları, 1868`,
      title: `Savaşmak mı, Boyun Eğmek mi?`,
      sit: `Edo Kalesi'nde her gün meclis toplanıyor. Maliye Komiseri Oguri Tadamasa ve başkaları, imparatorluk ordusunu Hakone'de karşılayıp şogunluk filosuyla Suruga Körfezi'nden tuzağa düşürmeyi savunuyor. Şogunluk donanmasının yeni hükümetinkinden güçlü olduğu düşünülüyor. Ama Yoshinobu saraya karşı gelmek gibi bir isteği olmadığını söylüyor ve Oguri görevden alındı. Sen az önce Ordu Komiseri oldun. Artık yolu çizmek sana düşüyor.`,
      rep: [
        { f: `Bir donanma subayı`, t: `Kaiyō Maru ve diğerleriyle savaş gemilerimiz yeni hükümetin elindeki her şeyden üstün. Denizde yenilmemiz imkânsız.` },
        { f: `Şahin bir vasal`, t: `Doğudaki bütün beylikler Tokugawa'nın yanında. İmparatorluk ordusu Satsuma ve Chōshū adamlarından derme çatma bir yığın. Hakone'yi geçemez.`, why: `Toba-Fushimi yenilgisinden sonra pek çok beylik yeni hükümetin yanına geçmeye yöneldi. İmparatorluk ordusu üç ana yoldan ilerledi ve yol üstündeki beyliklerin çoğu çarpışmadan geçmesine izin verdi.` },
        { f: `Fransız elçiliğinde bir tercüman`, t: `Elçi Léon Roches, şogunluk savaşırsa Fransa'nın yardıma hazır olduğunu söylüyor.` }
      ],
      inv: `Beylikleri gözetlettin. Tōkaidō boyundaki beyliklerin çoğu imparatorluk ordusuna yol vermeye çoktan hazırlanıyor. “Doğunun tamamı bizim yanımızda” sözü yalnızca bir temenniymiş.`,
      adv: {
        c: `Savaşırsak ilk yanacak olan Edo ve halkı olacak. Boyun eğdiğimizi göster ve görüşmelerin yolunu aç.`,
        a: `Doğu beylikleri bizimle ve deniz bizim elimizde. Onları Hakone'de karşılarsak hâlâ kazanabiliriz.`,
        d: `Silahlar karşılaştırıldığında, Fransız desteği eski şogunluğun kazanma olasılığını büyük ölçüde artırır.`
      },
      flawWhy: `Ares, vasalın “doğunun tamamı bizim yanımızda” iddiasını gerçek saydı. Oysa pek çok beylik çoktan yeni hükümetin yanına geçiyordu.`,
      opt: [
        { l: `Topyekûn direnişi öner`, d: `Ordu Hakone'yi tutarken filo Suruga Körfezi'nden vursun.`,
          ok: `Hakone'deki savunma kuruldu. Ama yeni hükümet buna “saray düşmanının isyanı” diyor ve topyekûn saldırı planlarını hızlandırıyor.`,
          ng: `Beylikler birbiri ardına yeni hükümete katılıyor ve Hakone hattı yandan dolanılıyor. Savaş Edo'ya yaklaşıyor.`,
          tl: `Eski şogunluk Hakone'de direniyor. Tōkaidō savaş alanına dönüyor.` },
        { l: `Boyun eğmeyi öner ve müzakere yolu ara`, d: `Yoshinobu'nun boyun eğdiğini duyur ve yeni hükümete savaşmayacağını bildir. Sonra konuşacak birini ara.`,
          ok: `2. ayda Yoshinobu, Ueno'daki Kan'ei-ji tapınağına çekilip kendini göz hapsine aldı. Şahinler öfkeyle kaynadı ama görüşmelere giden bir yol açıldı.`,
          ng: `Savaşmayacağını gösterdin. Ama imparatorluk ordusu yürümeyi sürdürüyor ve şahinler arkandan sana korkak diyor.` },
        { l: `Fransız desteğiyle karşılık ver`, d: `Fransız askerî danışmanlarını ve silahlarını kabul edip imparatorluk ordusuyla savaş.`,
          ok: `Silahların var. Ama İngiltere yeni hükümete daha fazla yaslanıyor ve iç savaş yabancı güçler arasında bir yarışa dönüşüyor.`,
          ng: `Yabancılara yaslanan eski şogunluk ülkede destek kaybetti. Yeni hükümet “yabancıların tarafını tutan saray düşmanı”nı ezeceğine ant içti.`,
          tl: `Eski şogunluk Fransız yardımıyla savaşıyor. İngiltere-Fransa rekabeti iç savaşa sıçrıyor.` }
      ],
      hist: `Yoshinobu savaş çağrısını reddetti ve Oguri Tadamasa'yı görevden aldı. Fransız elçisi Roches'un yardım teklifini de geri çevirdiği söylenir. 2. ayda Ueno'daki Kan'ei-ji'ye çekildi ve boyun eğme nişanesi olarak kendini göz hapsine aldı. Katsu ise Ordu Komiseri olarak yeni hükümetle müzakere etmenin bir yolunu bulmaya girişti.`,
      lesson: `Müttefiklerini sayarken umudu gerçekten ayır. Biri “herkes bizimle” dediğinde sesi ne kadar yüksekse o kadar kontrol etmeye değer.`,
      histTl: `Yoshinobu boyun eğmeyi seçti ve Kan'ei-ji'de göz hapsine girdi`
    },
    {
      clock: `3. ayın başları, 1868`,
      title: `Sunpu'ya Bir Elçi`,
      sit: `İmparatorluk ordusu, bugünkü Shizuoka olan Sunpu'ya ulaştı. Edo'ya topyekûn saldırının 15'ine kararlaştırıldığı söyleniyor. Karargâhta harekâtı asıl yürüten adam Satsuma'dan Saigō Takamori. Daha önce başka elçiler yalvarmaya gitti ama net bir yanıt gelmedi. Yoshinobu'nun muhafızlarından Yamaoka Tetsutarō (Tesshū), Sunpu'ya gönderilmek istiyor. Konağında, bir yıl önce yakalanan Satsuma samurayı Masumitsu Kyūnosuke'yi tutuyorsun.`,
      rep: [
        { f: `İç saraydan`, t: `Prenses Kazu (Seikan'in-no-miya) da Tokugawa hanedanının yaşatılması için saraya yalvarıyor.` },
        { f: `Bir müfettiş`, t: `Yamaoka usta bir kılıç adamı ama hayatında hiç müzakere yürütmedi. Düşman hatlarını aşıp Sunpu'ya varabilir mi, kimse bilmiyor.` },
        { f: `Şahin bir bölük komutanı`, t: `Saigō, Yoshinobu Bey'in başını almadan durmaz. Göndereceğimiz her elçi kılıçtan geçirilir.`, why: `Saigō Sunpu'da Yamaoka ile görüştü ve teslim şartlarını ortaya koydu. Müzakereye hazırdı. Bu varsayımla elçi göndermeyi reddetmek fırsatı tepmek olurdu.` }
      ],
      inv: `Sunpu'daki havayı araştırttın. Karargâhta kimileri, şartlar uygun olursa Edo'yu savaşmadan almak istiyor gibi. Saigō'nun konuşmayı reddettiğine dair sağlam bir haber yok.`,
      adv: {
        c: `Yamaoka'nın kararlılığı gerçek. Satsumalı Masumitsu onunla giderse düşman ordugâhından geçmek kolaylaşır.`,
        a: `Elçi gönderirsen yalnızca zayıflığımızı görürler. Savunmamızı güçlendir ve saldırmaları için neden bırakma.`,
        d: `İmparatorluk ordusunun gücü ve ilerleme hızına bakılırsa görüşmelerin başarı olasılığı düşük. Kaynaklar savunmaya ayrılmalı.`
      },
      flawWhy: `Laplace görüşme şansını yalnızca asker farkından hesapladı. Saigō'nun da Edo'yu savaşmadan almak için nedenleri olduğunu dışarıda bıraktı.`,
      opt: [
        { l: `Yamaoka'yı mektupla, yanında Masumitsu ile gönder`, d: `Saigō'ya bir mektup yazıp Yamaoka'ya ver. Düşman hatlarından geçmesine yardım etsin diye Satsumalı Masumitsu'yu da yanına kat.`,
          ok: `9'unda Yamaoka, Sunpu'da Saigō ile görüştü. Saigō teslim şartlarını ortaya koydu ve seninle buluşmaya istekli olduğunu gösterdi.`,
          ng: `Yamaoka Sunpu'ya ulaştı ama hiçbir şey tam olarak karara bağlanmadı. Yine de artık Saigō'ya doğrudan ulaşacak bir yolun var.` },
        { l: `Üst düzey görevlilerden resmî bir heyet gönder`, d: `Başına yüksek rütbeli görevlileri koy ve karargâha resmî heyet olarak yolla.`,
          ok: `Heyet karargâha ulaştı. Ama zaman protokol meselelerine gitti ve şartların kendisinde hiç ilerleme olmadı.`,
          ng: `Kalabalık heyet yolda durduruldu ve Sunpu'ya varamadan günler yitirdi.`,
          tl: `Resmî heyet yolda durduruluyor ve değerli zaman kaybediliyor.` },
        { l: `Elçi gönderme, savunmayı güçlendir`, d: `Görüşmelerden bir şey bekleme. Edo'yu tahkim et ve karşı tarafın ne yapacağını bekle.`,
          ok: `Edo'nun savunması güçlendi. Ama karargâh boyun eğmenin yalnızca lafta olduğunu düşünmeye başlıyor.`,
          ng: `Yeni tahkimat haberi yeni hükümete ulaştı ve saldırma kararlılığını pekiştirdi.`,
          tl: `Elçi gönderilmiyor ve Edo tahkim ediliyor. Yeni hükümet saldırmaya daha da kararlı hale geliyor.` }
      ],
      hist: `Katsu, Yamaoka ile ilk kez karşılaştı ve kararlılığına güvenerek Saigō'ya iletmesi için ona bir mektup verdi. Yamaoka, yanında Masumitsu Kyūnosuke ile imparatorluk ordusunun ordugâhlarından geçip Sunpu'ya ulaştı. Rivayete göre kendini “Saray düşmanı Tokugawa Yoshinobu'nun vasalı Yamaoka Tetsutarō geçiyor” diye tanıttı. 9'unda Yamaoka, Saigō ile buluştu.`,
      lesson: `Müzakere, karşı tarafın dinlemeye istekli olup olmadığını öğrenmekle başlar. “Faydası yok” diye karar vermek de başlı başına bir kumardır.`,
      histTl: `Yamaoka Tesshū, Sunpu'da Saigō ile görüştü`
    },
    {
      clock: `3. ayın 10. günü dolayları, 1868`,
      title: `Başarısızlığa Hazırlık`,
      sit: `Yamaoka döndü. Saigō, Yoshinobu'nun Bizen beyliğine teslim edilmesi, Edo Kalesi'nin bırakılması, savaş gemileri ve silahlardan vazgeçilmesi dahil yedi şart koştu. Yamaoka, tek bir şartın, yani Yoshinobu'nun başka bir beyliğe verilmesinin asla kabul edilemeyeceğini ısrarla savundu. Saigō bunu açık tutmaya ve seninle buluşmaya razı oldu. Buluşma 13'ünde. Saldırı 15'ine kararlaştırılmış. Görüşmeler başarısız olursa iki gün sonra Edo savaş alanı olacak.`,
      rep: [
        { f: `Bir itfaiye reisi`, t: `Edo'nun itfaiye takımları reislerinin sözüyle hareket eder. Ne istediğini söyle, hemen harekete geçelim.` },
        { f: `Kayıkçıbaşı`, t: `Limandaki ve nehirlerdeki kayıkları toplarsak halkı körfezin karşısına, Bōsō'ya taşıyabiliriz.` },
        { f: `Bir vasal`, t: `İmparatorluk ordusu Edo halkına zarar vermeyeceğine söz verdi. Şehir için kaygılanmana gerek yok.`, why: `Böyle bir söz teyit edilmemişti. Topyekûn saldırı, halka ağır zarar verecek sokak çarpışmaları ve yangınlar demek olurdu.` }
      ],
      inv: `Yeni hükümetin bildirilerini incelettin. Hiçbirinde halka zarar verilmeyeceğine dair bir söz yok. Vasal yalnızca bir söylenti duymuş.`,
      adv: {
        c: `İmparatorluk ordusunun halka zarar vermeyeceğini duyuyorum. Yangın hazırlamak yalnızca insanları tehlikeye atar. Her şeyi görüşmelere bağlayalım.`,
        a: `Edo'yu yakmaya hazır olduğumuzu her yere duyur ve onlar da bilsin. Oynayabileceğimiz en güçlü koz bu.`,
        d: `Görüşmelerin başarısız olma ihtimali sıfır değil. En kötü durumda hasarı sınırlamaya hazırlanmak beklenen değer açısından da kazandırır.`
      },
      flawWhy: `Minerva kimsenin teyit etmediği bir “söz”e güvendi. Can kaygısıyla, görüşmeler başarısız olursa halkı koruyacak tek plandan vazgeçmeye razıydı.`,
      opt: [
        { l: `Sessizce yakıp yıkma planı ve tahliye hazırla`, d: `Görüşmeler başarısız olursa imparatorluk ordusunun yolunu ateşle kes ve halkı kayıklarla uzaklaştır. İtfaiye reislerini ve kayıkçıları sessizce plana dahil et.`,
          ok: `Hazırlıklar kimse fark etmeden yapıldı. Buluşmada elinde son bir çare olacak.`,
          ng: `Hazırlıklar tamam ama haber şehrin bazı kesimlerine sızdı ve huzursuzluk yayılıyor.` },
        { l: `Hiç hazırlık yapma, her şeyi görüşmelere bağla`, d: `Ne yangın ne kayık. Şehri riske atacak hiçbir adım atma.`,
          ok: `Şehir sakin kaldı. Ama buluşmaya elinde az kozla gidiyorsun.`,
          ng: `Yeni hükümet eski şogunluğun hiç seçeneği kalmadığını gördü. Görüşmeler başlamadan dezavantajlısın.`,
          tl: `Başarısızlık için plan yapılmıyor ve Katsu görüşmelerdeki kozunu yitiriyor.` },
        { l: `Şehri yakmaya hazır olduğunu açıkça ilan et`, d: `Yeni hükümete baskı yapmak için görüşmeler başarısız olursa şehrin yanacağını bütün Edo'ya duyur.`,
          ok: `Yeni hükümet temkinli davranmaya başladı. Ama şehir kaosa sürüklendi ve yollar kaçan insanlarla doldu.`,
          ng: `Duyuru şehri paniğe boğdu ve karışıklıkta yangınlar çıktı. Yeni hükümet eski şogunluğu Edo'yu rehin almakla suçladı.`,
          tl: `Eski şogunluk Edo'yu yakacağını ilan ediyor. Şehir paniğe kapılıyor.` }
      ],
      hist: `Katsu'nun topyekûn saldırıya karşı bir plan hazırladığı söylenir: imparatorluk ordusunun ilerleyişini durdurmak için yoluna yangın çıkarmak ve halkı kayıklarla güvenli yere taşımak. İtfaiye reisi Shinmon Tatsugorō ve başkalarıyla görüştüğü de anlatılır. Plan hiç açıklanmadı ve hiç kullanılmadı.`,
      lesson: `Müzakereye, başarısız olursa ne yapacağına dair bir planla gir. Elinde bir yedek varsa katlanamayacağın şartları kabul etmek zorunda kalmazsın.`,
      histTl: `Görüşmeler başarısız olursa diye sessizce yakıp yıkma planı ve tahliye hazırladı`
    },
    {
      clock: `3. ayın 14. günü, 1868`,
      title: `Satsuma Konağındaki Buluşma`,
      sit: `Dün Satsuma beyliğinin Edo'daki konağında Saigō ile buluştun. Bugün ikinci görüşme. Yedi şarta yanıtını vermek zorundasın. Pek çok eski vasal, kaleyi ve savaş gemilerini bırakmaktansa savaşacağını söylüyor. Saldırı yarına kararlaştırılmış.`,
      rep: [
        { f: `İngiliz elçiliğine yakın bir kaynak`, t: `Elçi Harry Parkes'ın, zaten boyun eğmiş bir tarafa saldırılmasına şiddetle karşı olduğu söyleniyor. Bunu yeni hükümetin bir temsilcisine de söylemiş gibi görünüyor.` },
        { f: `Görüşmedeki refakatçilerinden biri`, t: `Saigō, Yoshinobu Bey'in kendisine nasıl davranılacağının hâlâ konuşulabileceğini ima eder gibi konuştu.` },
        { f: `Şahin bir bölük komutanı`, t: `Saigō ordusunun önünde saldırıyı iptal edemez. Görüşmeler zaman kazanmak için bir tuzak. Tek çaremiz onu yangın planıyla tehdit etmek.`, why: `Saigō bu buluşmadan sonra saldırıyı iptal etti ve şartları görüşmek üzere bizzat Kyoto'ya döndü. Görüşmeler tuzak değildi. Bir tehdit neredeyse tamamlanmış bir anlaşmayı batırabilirdi.` }
      ],
      inv: `Karargâhın içini bilen birinin ağzını yokladın. Saldırıyı ertelemeye hazır oldukları konuşuluyor. Tuzağa işaret eden bir şey yok.`,
      adv: {
        c: `Boyun eğme çizgisinden ayrılma. Yalnızca Yoshinobu Bey'e nasıl davranılacağı gibi vazgeçemeyeceğimiz noktaları nazikçe iste. Saigō'nun da savaştan kaçınmak için kendi nedenleri olmalı.`,
        a: `Görüşmeler tuzak. Yangın planını açığa vur ve bütün şartları geri çektir.`,
        d: `Her şartı kabul edersek başarısızlık olasılığı sıfıra iner. En kesin seçim bu.`
      },
      flawWhy: `Ares tavsiyesini görüşmelerin tuzak olduğu yolundaki rapora dayandırdı. Saigō saldırıyı iptal etmeye çoktan hazırdı.`,
      opt: [
        { l: `Yedi şartın hepsini olduğu gibi kabul et`, d: `Yoshinobu'nun Bizen beyliğine teslim edilmesi dahil her şeyi kabul et.`,
          ok: `Saldırı durduruldu. Ama vasallar beylerinin başka bir beyliğe verileceğini öğrenince öfkeden köpürdü ve birçoğu firar etti.`,
          ng: `Şartların kabulü şahinleri ateşledi ve Edo'nun dört bir yanında arbedeler çıktı.`,
          tl: `Eski şogunluk yedi şartın hepsini kabul ediyor. Vasallar kitleler halinde firar ediyor.` },
        { l: `Boyun eğmeyi sürdür, Yoshinobu için daha yumuşak muamele iste`, d: `Kaleyi ve silahları teslim etmeye hazır olduğunu göster. Sonra Yoshinobu'nun kendi beyliği Mito'da göz hapsinde yaşamasına izin verilmesi gibi bir merhamet iste.`,
          ok: `Saigō ertesi günün saldırısını iptal etti. Yanıtını alıp Kyoto'ya doğru yola çıktı.`,
          ng: `Saigō saldırıyı erteledi ama şartların nasıl ele alınacağı artık Kyoto'daki görüşmelere bağlı. Sonuç hâlâ belirsiz.` },
        { l: `Yangın planını açığa vur ve şartların geri çekilmesini iste`, d: `Edo'yu yakmaya hazır olduğunu söyle ve her şartı geri almasını sağla.`,
          ok: `Saigō saldırıyı erteledi. Ama yeni hükümette tehditlere boyun eğilmemesi gerektiği yolundaki sesler yükseldi.`,
          ng: `Görüşmeler koptu. Saldırı başladı ve Edo'nun dört bir yanında alevler yükseldi.`,
          tl: `Katsu, Saigō'yu yakıp yıkma planıyla tehdit ediyor. Görüşmeler çöküyor ve saldırı başlıyor.` }
      ],
      hist: `13 ve 14'ünde Katsu ile Saigō, Edo'daki Satsuma konaklarında buluştu. Katsu'nun, Yoshinobu'nun Mito'da göz hapsinde yaşaması gibi yumuşak bir muamele istediği ve kale ile silahların nasıl devredileceğini gündeme getirdiği söylenir. Saigō ertesi günün saldırısını iptal etti ve danışmak üzere Kyoto'ya döndü. İngiliz elçisi Parkes'ın saldırıya karşı olduğu haberinin de Saigō'ya ulaştığı anlatılır, ancak bunun kararını ne ölçüde etkilediği tarihçiler arasında tartışmalıdır.`,
      lesson: `Vazgeçemeyeceğin tek noktayı belirle, gerisinde taviz ver. Her şeyi kabul etmek de her şeyi reddetmek de müzakereyi batırır.`,
      histTl: `Katsu ile Saigō buluştu. Edo'ya saldırı iptal edildi.`
    },
    {
      clock: `4. ayın başları, 1868`,
      title: `Kalenin Teslim Edildiği Gün`,
      sit: `Kyoto'daki görüşmelerin ardından yeni hükümet şartlarını açıkladı. Yoshinobu Mito'da göz hapsinde yaşayacak. Edo Kalesi 4. ayın 11'inde teslim edilecek. Savaş gemileri ve silahlar da devredilecek. Ama ordunun bir bölümünün kaleden ayrılıp başka bir yerde savaşmayı planladığı söylentisi dolaşıyor. Donanmadan Enomoto Takeaki savaş gemilerini vermeye yanaşmıyor. Tokugawa hanedanının ne kadar toprak tutacağı henüz karara bağlanmadı.`,
      rep: [
        { f: `Bir ordu subayı`, t: `Savaşmak isteyen askerler piyade komiseri Ōtori Keisuke'nin çevresinde toplanıyor.` },
        { f: `Bir maliye görevlisi`, t: `Tokugawa toprakları ve vasalların geleceği belli olana kadar on binlerce eski vasalın geçim yolu yok. Öfkenin kökü bu.` },
        { f: `Şahin bir bölük komutanı`, t: `Teslimden önce bana bir ay daha ver, hepsini tek tek yola getiririm.`, why: `Bu komutanın diğer birlikler üzerinde hiçbir yetkisi yoktu. Nitekim Ōtori Keisuke ve başkaları, teslim sıralarında birliklerini Edo'dan çıkardı. Gecikme yeni hükümete yalnızca sözün tutulmayacağını söylerdi.` }
      ],
      inv: `Birlikleri gözetlettin. Firar planları çoktan ilerlemiş; tek bir bölük komutanının durdurabileceği noktayı çok aşmış. Askerler, Tokugawa hanedanı ve kendileri için bir gelecek göremedikleri için öfkeli.`,
      adv: {
        c: `Teslim sözünü tut ve Tokugawa hanedanının geleceğinin bir an önce karara bağlanması için yeni hükümete sıkıca bastır. Vasallar önlerinde bir yol görürse öfkeleri soğur.`,
        a: `Kaleyi söz verdiğin gibi teslim et. Şahinleri kendi hallerine bırak.`,
        d: `Şahinler kalabalık. Onlar ikna edilene kadar teslimi ertelemek çatışma olasılığını en aza indirir.`
      },
      flawWhy: `Laplace, komutanın gecikmenin herkesi yola getireceği yolundaki vaadini veri gibi ele aldı. Gecikmenin yeni hükümetin güvenine mal olacağını ve onları ikna etmenin gerçek bir yolu olmadığını dışarıda bıraktı.`,
      opt: [
        { l: `Kaleyi sözünde teslim et, şahinlerle konuşmayı sürdür`, d: `Kaleyi 11'inde teslim et. Şahinleri ikna etmeye çalışmayı sürdür ama zorlama.`,
          ok: `Edo Kalesi kan dökülmeden teslim edildi. Ama Ōtori Keisuke ve başkaları birlikleriyle Edo'dan ayrıldı, Enomoto'nun filosu da gemilerinin çoğunu elinde tuttu. Savaş başka bir yerde sürecek.`,
          ng: `Kale teslim edildi ama Shōgitai Ueno'da toplandı ve Edo'nun içinde çatışma kıvılcımları kaldı.` },
        { l: `Teslimi ertele ve önce onları ikna et`, d: `Şahinler kazanılana kadar teslim tarihinin ileri alınmasını iste.`,
          ok: `Erteleme verildi ama yeni hükümetin güvensizliği derinleşti. Şahinleri ikna çabası bir yere varmıyor.`,
          ng: `Yeni hükümet gecikmeyi sözden dönme saydı ve yeniden topyekûn saldırıya hazırlandı.`,
          tl: `Katsu teslimin ertelenmesini istiyor. Yeni hükümet yeniden topyekûn saldırıya hazırlanıyor.` },
        { l: `Kaleyi teslim et ve Tokugawa hanedanı için erken karar iste`, d: `Teslim sözünü tut. Aynı zamanda Tokugawa hanedanının bekasını ve topraklarını bir an önce karara bağlaması için yeni hükümete bastır ve bunu vasallara bir yaşam yolu göstermek için kullan.`,
          ok: `Kale kan dökülmeden teslim edildi. Tokugawa hanedanının geleceği erken belirlendiği için savaşa katılan eski vasalların sayısı azaldı.`,
          ng: `Kale teslim edildi ama yeni hükümet karar vermekte acele etmedi. Yine de Tokugawa hanedanının yaşayacağı yol erkenden çizildi.`,
          tl: `Kale teslim ediliyor, Tokugawa meselesi erken karara bağlanıyor ve daha az vasal silaha sarılıyor.` }
      ],
      hist: `4. ayın 11'inde Edo Kalesi yeni hükümete teslim edildi ve Yoshinobu Mito'ya doğru yola çıktı. Ama aynı sıralarda Ōtori Keisuke ve başkaları birliklerini Edo'dan çıkardı ve kuzey Kantō'dan kuzeydoğuya uzanan bölgede savaşmayı sürdürdü. Enomoto Takeaki savaş gemilerinin çoğunu teslim etmedi ve sonradan kuzeye yelken açtı. Ueno'da toplanan Shōgitai, 5. ayın 15'inde imparatorluk ordusunun saldırısına uğradı ve tek günde yenildi. Tokugawa toprakları ancak sonradan, 5. ayın sonunda, Sunpu'da 700.000 koku olarak resmen belirlendi.`,
      lesson: `Büyük bir sözü tutsan bile geride kalanlar geleceklerini göremiyorsa huzursuzluk sürer. Bir anlaşma ancak insanların sonrasında nasıl yaşayacağını da kapsadığında tamamdır.`,
      histTl: `Edo Kalesi kan dökülmeden teslim edildi. Bazı şahinler Edo'dan ayrıldı.`
    }
  ]
};
