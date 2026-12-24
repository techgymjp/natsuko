window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.kurofune = {
  title: `Kara Gemiler`,
  sub: `Uyuyan Ülkeyi Uyandıran Gemiler`,
  year: `1853-1854`,
  place: `Edo Kalesi, Uraga ve Yokohama`,
  role: `Tokugawa Şogunluğunun Kıdemli Meclis Üyesi`,
  roleNote: `Abe Masahiro'nun yerinde`,
  meters: [`Savaştan Kaçınma Payı`, `Şogunluğun Otoritesi`, `Kıyı Savunması`],
  intro: [
    `1853. Japonya 200 yılı aşkın süredir yalnızca birkaç yabancı ülkeyle temas kuruyor.`,
    `Şogunluk, Qing Çini'nin Afyon Savaşı'nı İngiltere'ye kaybettiğini biliyor.`,
    `Bir yıl önce Nagazaki'deki Hollanda ticaret merkezi, bir Amerikan filosunun Japonya'ya doğru yola çıktığını haber verdi.`,
    `Sen şogun meclisinin kıdemli üyesi Abe Masahiro'sun. 8 Temmuz 1853'te acil bir haber geliyor: Uraga açıklarında tuhaf kara gemiler görüldü.`
  ],
  endings: [
    { title: `Tek Kurşun Atmadan Korunan Ülke`, text: `Tek bir kurşun atılmadan ülke yeni bir çağın kapısına geldi. Zaman kazandın ve o zamanı hazırlanmak için kullandın.` },
    { title: `Sarsılan Otorite`, text: `Savaştan kaçınıldı. Ama pek çok kişi şogunluğun karar alma biçiminden şüphe etmeye başladı.` },
    { title: `Alevler İçinde Bir Körfez`, text: `Top sesleri Edo Körfezi'nde yankılandı. Hazırlıksız başlayan bir çatışma ülkede derin yaralar bıraktı.` }
  ],
  epilogue: `Tarihte Japonya, Kanagawa Antlaşması'ndan sonra İngiltere, Rusya ve Hollanda ile de benzer anlaşmalar yaptı. Abe Masahiro, Shinagawa deniz bataryalarını, yetenekli görevlilerin yükseltilmesini ve Nagazaki Deniz Eğitim Merkezi'nin kurulmasını hayata geçirdi. 1857'de, henüz otuzlu yaşlarındayken öldü. Ertesi yıl şogunluk, Başvezir Ii Naosuke döneminde Amerika Birleşik Devletleri ile ticarete izin veren Dostluk ve Ticaret Antlaşması'nı imzaladı.`,
  turns: [
    {
      clock: `8 Temmuz 1853, gece`,
      title: `Uraga Açıklarında Kara Gemiler`,
      sit: `Dört Amerikan savaş gemisi Uraga açıklarında demir attı. İkisi buharlı; kendi dumanlarını savurarak ilerliyorlar. Filoya Doğu Hint Filosu komutanı Komodor Perry komuta ediyor. Başkan'dan bir mektup getirdiğini söylüyor ve Nagazaki'ye gitmesi yönündeki istekleri reddediyor. Uraga valilik dairesi emir bekliyor. Şogunluk on bir yıl önce yabancı gemileri kovma emrinden vazgeçti. Yürürlükteki siyaset, onlara odun ve su verip barışçıl şekilde göndermek.`,
      rep: [
        { f: `Uraga Valilik Dairesi`, t: `Bir görevlimiz sancak gemisine yanaştı ama Perry yalnızca yüksek rütbeli bir yetkiliyle görüşeceğini söylüyor.` },
        { f: `Edo Körfezi'ni Koruyan Beylik`, t: `Kıyıyı korumak için asker gönderdik ama yeterli topumuz yok, olanlar da kalitesiz.` },
        { f: `Kıyı Savunma Görevlisi`, t: `Edo Körfezi bataryalarımızın topları onları kolayca kovar. Yabancı gemilerden korkacak bir şey yok.`, why: `O dönemin Edo Körfezi bataryaları hem menzil hem güç bakımından Amerikan gemilerinin toplarından çok zayıftı. Karşılıklı ateşte bataryalar ve kıyı kasabaları büyük olasılıkla tek taraflı hasar görürdü.` }
      ],
      inv: `Uraga bataryalarının toplarını kara gemilerinkilerle karşılaştırttın. Gemilerin topları daha uzun menzilli ve sayıca çok üstün. Yanıt şu: top düellosunda kazanma şansı yok.`,
      adv: {
        c: `İş savaşa varırsa ilk yanacak olan Edo Körfezi'ndeki kasabalardır. Bunu soğukkanlılıkla yönetip zaman kazanmalıyız.`,
        a: `Bataryalarımızın onları kolayca kovabileceğini duyuyorum. Şimdi zayıflık gösterirsek bundan yararlanırlar.`,
        d: `Emsallere göre yabancı gemiler Nagazaki'ye gitmeleri söylendiğinde uymuştur. Kurallara uymak en güvenli yol.`
      },
      flawWhy: `Ares, bataryaların onları “kolayca kovabileceği” iddiasına güvendi. Bataryaları kara gemilerin toplarıyla gerçekte kimse karşılaştırmamıştı.`,
      opt: [
        { l: `Gemilerin kovulmasını emret`, d: `Bataryalara kara gemilere ateş açıp onları gitmeye zorlamalarını emret.`,
          ok: `Top seslerinden irkilen filo bir süreliğine açığa çekildi. Ama Perry misilleme yapacağını açıkladı ve gemilerini Edo Körfezi'nin içlerine sürdü.`,
          ng: `Kara gemilerin karşı ateşi bataryaları susturdu ve kıyı köylerinde yangınlar çıktı.`,
          tl: `Şogunluk kara gemilere ateş açıyor. Amerikan karşı ateşi kıyıya hasar veriyor.` },
        { l: `Soğukkanlılıkla davran ve kıyı nöbetini güçlendir`, d: `Valilik dairesine her türlü çatışmadan kaçınmasını ve mektup konusunda ne yapılacağına karar vermek için zaman kazanmasını emret. Beyliklere Edo Körfezi boyunca nöbeti takviye ettir.`,
          ok: `Valilik dairesi Amerikalıları soğukkanlılıkla idare etti ve zaman kazandı. Edo Körfezi kıyıları nöbetçilerle doldu.`,
          ng: `Görüşmeler sakin geçti ama Edo'da “yabancı gemiler saldıracak” söylentisi yayıldı ve şehir ayağa kalktı.` },
        { l: `Nagazaki'ye gitmelerinde diret`, d: `Yabancı ülkelerle muhatap olunan tek limanın Nagazaki olduğunu anlat ve kurallar gereği oraya gitmelerini iste.`,
          ok: `Valilik dairesi gemilerin Nagazaki'ye gitmesi talebini yineledi. Perry reddetti ve ölçüm teknelerini Edo Körfezi'nin içlerine gönderdi.`,
          ng: `Perry tutumunu sertleştirdi; mektup kabul edilmezse onu kendisinin Edo'ya götüreceğini hissettirdi.`,
          tl: `Şogunluk Nagazaki'de diretiyor. Amerikan filosu Edo Körfezi'nin içlerine ilerliyor.` }
      ],
      hist: `Uraga valilik dairesinden bir görevli sancak gemisi Susquehanna'ya yanaştı, ancak Perry yalnızca yüksek rütbeli bir yetkiliyle görüşeceğini belirtti ve Nagazaki'ye gitmeyi reddetti. Şogunluk çatışmadan kaçınmayı seçti ve beyliklere kıyıyı korumalarını emretti.`,
      lesson: `Karşı tarafın gücünü ölçmeden sert bir çizgi izlersen kendini geri dönüşü olmayan bir yerde bulabilirsin. Önce onların gücüyle seninki arasındaki farkı ölç.`,
      histTl: `Çatışmadan kaçındı ve Edo Körfezi'ndeki nöbeti güçlendirdi`
    },
    {
      clock: `11 Temmuz 1853 dolayları`,
      title: `Mektup Kabul Edilsin mi?`,
      sit: `Perry, mektup kabul edilmezse Edo'ya doğru yelken açıp onu bizzat teslim edeceğini hissettiriyor. Gemileri Edo Körfezi'nin derinlerine girdi ve ölçüme başladı. Şogun Tokugawa Ieyoshi hasta yatağında. Şogunlukta kimileri, mektubu kabul etmenin bile ülkeyi açmaya razı olmak anlamına geleceğini söylüyor.`,
      rep: [
        { f: `Uraga Valilik Dairesi`, t: `Perry yanıtın hemen gelmesi gerekmediğini söylüyor. Önce istediği, mektubu kabul etmemiz.` },
        { f: `Edo Şehir Valiliği`, t: `Edo ayakta. Kimileri kara gemileri görmeye gidiyor, kimileri de şehirden kaçıyor.` },
        { f: `Emsalleri İnceleyen Görevli`, t: `Yedi yıl önce, hiçbir şey kabul etmeyince Biddle'ın gemileri çekip gitti. Kararlılıkla reddedersek bu da gider.`, why: `Biddle'dan farklı olarak Perry reddedilse bile kalmaya hazırdı. Buharlı gemilerle gelmişti ve Edo Körfezi'nin derinlerinde ölçüm yapıyordu. Şogunluk reddetmeyi sürdürseydi Edo'nun burnunun dibinde çatışma çıkabilirdi.` }
      ],
      inv: `Uraga valilik dairesinden Perry hakkında ayrıntı istedin. Biddle'dan farklı olarak, reddedilirse geri adım atacağına dair hiçbir belirti yok. Ölçüm tekneleri Edo Körfezi'nin içlerine ilerlemeyi sürdürüyor.`,
      adv: {
        c: `Mektubu kabul edip yanıt için acele etmeyeceğimizi söyleyelim. Şu anda çatışmadan kaçınmak önce gelir.`,
        a: `Kabul edeceksek taleplerini oracıkta yüzlerine çarpalım. Ne ticarete ne limanlara izin vereceğimizi açıkça söylemeliyiz.`,
        d: `Emsale göre Biddle'ın gemileri reddedilince gitti. Aynı şekilde karşılık verirsek bunun gitme olasılıklarını en yükseğe çıkaracağını düşünüyorum.`
      },
      flawWhy: `Laplace son örneği olduğu gibi uyguladı. Bu kez hem filonun niteliği hem komutanının kararlılığı farklıydı.`,
      opt: [
        { l: `Mektubu Kurihama'da kabul et, yanıtı gelecek yıl ver`, d: `Uraga yakınındaki Kurihama'da bir buluşma yeri hazırlayıp mektubu kabul et. Yanıtın sonra geleceğini söyle, oracıkta hiçbir söz verme.`,
          ok: `14 Temmuz'da Uraga valisi mektubu Kurihama'da kabul etti. Perry yanıt için gelecek yıl döneceğini söyledi ve filo yelken açıp gitti.`,
          ng: `Mektup kabul edildi ama Edo'da “Şogunluk yabancılara boyun eğdi” sesleri yükseldi.` },
        { l: `Mektubu reddet ve onları Nagazaki'ye gönder`, d: `Ülkenin kurallarına bağlı kal ve mektubu burada kabul etmeyi reddet.`,
          ok: `Perry hoşnutsuzluğunu gösterdi ama şimdilik açığa çekildi. Edo Körfezi'nin içlerine ilerleme planından vazgeçmiş değil.`,
          ng: `Filo körfezin içlerine, Edo'dan görülecek kadar yakına geldi. Şehir kaosa sürüklendi.`,
          tl: `Şogunluk mektubu reddediyor. Amerikan filosu Edo'ya yaklaşıyor.` },
        { l: `Mektubu al, talepleri oracıkta kesin dille reddet`, d: `Mektubu kabul et ama ne ticarete ne de limanların açılmasına izin vereceğini hemen orada söyle.`,
          ok: `Şogunluğun tutumu netti. Ama Perry “Gelecek sefer daha büyük bir filoyla geleceğim” diyerek ayrıldı.`,
          ng: `Perry redden sonra tavrını sertleştirdi ve Edo Körfezi'ndeki ölçümlerini genişletti.`,
          tl: `Şogunluk mektubu alırken talepleri reddediyor. Amerikalılar tutumlarını sertleştiriyor.` }
      ],
      hist: `Şogunluk mektubu kabul etmeye karar verdi. 14 Temmuz'da Uraga valileri Başkan Fillmore'un mektubunu Kurihama'da teslim aldı. Yanıt ertesi yıla bırakıldı ve Perry 17 Temmuz'da Edo Körfezi'nden ayrıldı. Kısa süre sonra, 27 Temmuz'da Şogun Ieyoshi öldü.`,
      lesson: `Daha önce işe yarayan her zaman yine işe yaramaz. Bir emsale güvenmeden önce karşı tarafın ve durumun geçen seferkiyle aynı olup olmadığını kontrol et.`,
      histTl: `Mektubu Kurihama'da kabul etti ve yanıtı ertesi yıla bıraktı`
    },
    {
      clock: `Ağustos 1853`,
      title: `Görüş Sorulsun mu?`,
      sit: `Şogun Ieyoshi öldü, halefi Iesada'nın sağlığı ise bozuk. Perry gelecek yıl yanıt almak için dönecek. Şogunluk tek başına mı karar vermeli, yoksa daimyoların ve kendi görevlilerinin görüşünü mü sormalı? Dış işleri bugüne dek şogun meclisi yürüttü. Tokugawa'nın iç çevresi dışında kalan dış daimyolara bile danışmak görülmemiş bir şey olurdu.`,
      rep: [
        { f: `Mito Beyliği Elçisi`, t: `Mito'nun eski beyi Tokugawa Nariaki yabancılara karşı sert bir tutum istiyor.` },
        { f: `Maliye Dairesi`, t: `Deniz bataryaları ve büyük gemiler yapmak muazzam paraya mal olacak. Beyliklerin yardımı olmadan yapılamaz.` },
        { f: `Yardımcılarından Biri`, t: `Daimyoların ezici çoğunluğu gemilerin gelecek yıl kovulmasını istiyor. Milletin iradesi bu.`, why: `Gerçekte gelen görüşler çeşitliydi. Birçoğu Japonya'nın yanıtı geciktirirken savaştan kaçınması gerektiğini söylüyor, yalnızca bir kısmı gemilerin hemen kovulmasını istiyordu. Görüşler daha toplanmadan “milletin iradesi”nden söz etmek acelecilikti.` }
      ],
      inv: `Daimyolardan gelmiş olan mektupları okuyup karşılaştırdın. Görüşleri dağınık; gemilerin kovulmasını açıkça isteyenlerin sayısı fazla değil.`,
      adv: {
        c: `Bu, ulusal önemde bir mesele. Daimyoların ve görevlilerimizin görüşünü sormalıyız. Karara herkes katkıda bulunursa herkes uyar.`,
        a: `Daimyoların ezici çoğunluğu gemilerin kovulmasını istiyor. Milletin iradesine uyup gelecek yıl onları kovmaya karar vermeliyiz.`,
        d: `Soru belirsizse yanıtlar da belirsiz olur. Bir siyaset taslağı sunup onun hakkında görüş istemek ve aynı anda savunmamızı hazırlamak daha verimli.`
      },
      flawWhy: `Ares henüz toplanmamış görüşlerin “milletin iradesi” olduğundan emindi. Bu varsayıma dayanan bir siyaset gelecek yıl doğrudan çatışmaya götürür.`,
      opt: [
        { l: `Daimyoların ve görevlilerin görüşünü sor`, d: `Onlara mektubun çevirisini göster; dış daimyolardan ve şogunluk görevlilerinden bile yazılı görüş kabul et.`,
          ok: `Birkaç yüz yazılı görüş geldi. Ulusal bir meselede söz sahibi olmak, birçok kişide şogunluğa yardım etme isteği uyandırdı.`,
          ng: `Görüşler bölündü ve belirleyici bir plan çıkmadı. Bu aynı zamanda dış daimyolara şogunluk siyasetinde söz hakkı yolunu açtı.` },
        { l: `Önce siyaset taslağı sun, sonra görüş al ve savunmayı hızlandır`, d: `Önce şogunluğun planını ortaya koy: “Savaştan kaçın ve yanıtı geciktir.” Bunun hakkında görüş iste. Aynı anda deniz bataryaları ve büyük gemiler yapmaya başla.`,
          ok: `Daimyolar görüşlerini şogunluğun planı üzerine kurdu ve tartışma daha kolay toparlandı. Deniz bataryalarının yapımı başladı.`,
          ng: `Bazı daimyolar “sonuç baştan belliymiş” diye söylendi. Yine de savunma işleri ilerledi.`,
          tl: `Şogunluk görüş istemeden önce bir siyaset taslağı sunuyor. Tartışma toparlanıyor ve kıyı savunması ilerliyor.` },
        { l: `Gemilerin gelecek yıl kovulacağını ilan et`, d: `Milletin iradesine uy ve Perry döndüğünde onu kovmaya karar ver.`,
          ok: `Yabancıları kovmak isteyenler sert siyaseti sevinçle karşıladı. Ama bunu yapacak gücün olmadığını en iyi kıyı savunma görevlileri biliyordu.`,
          ng: `Siyasetin haberi Amerikalılara ulaştı; bir sonraki gelişte daha büyük bir filo bekleniyor.`,
          tl: `Şogunluk gemileri gelecek yıl kovacağını ilan ediyor. Savaş tehlikesi artıyor.` }
      ],
      hist: `Abe Masahiro mektubun çevirisini daimyolara gösterdi ve dış daimyolar ile şogunluk görevlileri dahil geniş bir çevreden görüş istedi. Şehir halkından da görüş geldiği söylenir. Görüşlerin çoğu, Japonya'nın yanıtı geciktirirken savaştan kaçınması gerektiğini söylüyordu. Aynı yıl Abe, Shinagawa deniz bataryalarını yaptırmaya başladı ve büyük gemi yapma yasağını kaldırdı. Bu kadar geniş biçimde görüş sorulması, tepkinin ulusal bir çaba gibi görünmesini sağladı. Kimi tarihçiler bunu ulusal işlere yalnızca şogunluğun karar verdiği düzeni zayıflatan bir dönüm noktası olarak da görür.`,
      lesson: `Geniş çevrelerden görüş toplamak önemlidir. Ama üzerinde konuşulacak bir taslak olmadan sorulan soru yanıtları yalnızca dağıtabilir.`,
      histTl: `Daimyoların ve şogunluk görevlilerinin görüşünü geniş biçimde sordu`
    },
    {
      clock: `Şubat 1854`,
      title: `Perry Geri Dönüyor`,
      sit: `Perry söylediğinden erken döndü. Filosu yedi gemiye, sonra da dokuz gemiye çıktı. Bu kez Edo'ya eskisinden daha yakın olan Koshiba açıklarında demir attı. Şogunluk Uraga'da görüşmek istediğini bildirdi ama Perry Edo'ya daha yakın bir yerde diretiyor.`,
      rep: [
        { f: `Kabul Komiserleri`, t: `Perry Uraga'yı reddediyor ve Edo'ya daha yakın bir yerde müzakere etmek istiyor.` },
        { f: `Shinagawa Batarya İnşaat Görevlisi`, t: `Deniz bataryalarının yapımı ilerliyor ama henüz bitmedi.` },
        { f: `Uraga Valilik Görevlisi`, t: `Perry'ye kararlılıkla Uraga'ya dönmesini söylersek uyar. Geçen sefer sonunda mektubu bizim seçtiğimiz Kurihama'da teslim etti.`, why: `Perry bu kez Uraga'da müzakereyi reddetti ve Edo'ya daha yakın bir yerde diretti. Şogunluk Uraga'da ısrar etseydi filo doğrudan Edo'ya dayanabilirdi.` }
      ],
      inv: `Kabul komiserlerine Perry ile görüşmelerini ayrıntılı biçimde raporlattın. Perry, Uraga'ya dönmeye hiç niyeti olmadığını açıkça söyledi.`,
      adv: {
        c: `Geçen sefer teslim Uraga yakınında yapıldı. Usule uyup Uraga'da diretmeye devam etmeliyiz.`,
        a: `Onlara müzakere edecek bir yer vermeye hiç gerek yok. Yanıtın “hayır” olduğunu söyleyip hemen geri gönderelim.`,
        d: `Uraga ile Edo arasındaki Yokohama köyü iki tarafın koşullarını da karşılıyor. En uygun uzlaşma bu.`
      },
      flawWhy: `Minerva geçen seferki usule sarıldı. Karşı tarafın aynı usulü bir daha kabul edip etmeyeceğini hiç kontrol etmedi.`,
      opt: [
        { l: `Yokohama'da kabul salonu kur ve müzakereye razı ol`, d: `Uraga ile Edo arasındaki Yokohama köyünde bir kabul salonu yaptır. Görüşmelerin başına şogunluğun Konfüçyüs akademisinin başkanı Hayashi Fukusai'yi getir.`,
          ok: `Yokohama'da bir kabul salonu kuruldu ve görüşmeler martta başladı. Hayashi, Perry'nin karşısına soğukkanlılıkla çıktı.`,
          ng: `Görüşmeler Yokohama'da başladı ama yabancıların Edo'ya bu kadar yaklaşmasına izin verildiği için sert eleştiriler geldi.` },
        { l: `Uraga'da görüşmekte diret`, d: `Geçen seferki usulü izle ve Uraga'dan başka hiçbir yerde görüşmeyeceğini söyle.`,
          ok: `Mesajlar gidip gelirken filo demirde kaldı. Görüşmeler başlamadı ve zaman boşa geçti.`,
          ng: `Perry sabrını yitirdi ve filoyu doğrudan Edo'ya dayadı. Şehir altüst oldu.`,
          tl: `Şogunluk Uraga'da diretiyor. Amerikan filosu Edo'ya yaklaşıyor.` },
        { l: `Müzakereyi reddet, yalnızca bir ret mektubu ver`, d: `Ne ticarete ne limanların açılmasına izin vereceğini bildiren yazılı bir yanıt ver ve gitmelerini iste.`,
          ok: `Yanıtı uzattın ama Perry kabul etmeyi reddetti ve filoyu Edo Körfezi'nin içlerine sürdü.`,
          ng: `Perry, Edo Körfezi'ni kapatabileceğini hissettirdi. Deniz yolları kesilirse Edo'ya pirinç ve mal ulaşmaz.`,
          tl: `Şogunluk müzakereyi reddediyor. Amerikan filosu Edo Körfezi üzerindeki baskıyı artırıyor.` }
      ],
      hist: `Görüşmelerin Uraga ile Edo arasındaki Yokohama köyünde yapılmasına karar verildi. Şogunluk, Hayashi Fukusai başkanlığında bir kabul komiserleri heyeti atadı ve müzakereler martta başladı.`,
      lesson: `Aşamayacağın çizgileri vazgeçebileceğin noktalardan ayır. Yer ve usul konusunda yalnızca gururunu kurtarmak için asıl korumak istediğin şeyi tehlikeye atma.`,
      histTl: `Yokohama'da kabul salonu kurdu ve müzakereye razı oldu`
    },
    {
      clock: `Mart 1854`,
      title: `Antlaşmada Ne Yazacak`,
      sit: `Yokohama'daki görüşmeler sürüyor. Perry üç şey istiyor: kazazede Amerikan denizcilerinin korunması, gemilerine odun, su, yiyecek ve kömür ikmali ve ticaret. Baş müzakereci Hayashi ticarete karşı çizgiyi korumak istiyor. Ne kadar taviz vereceğine sen karar vermelisin.`,
      rep: [
        { f: `Kabul Komiserleri`, t: `Perry kazazede denizcilerin korunması ve ikmal konusunda çok kararlı. Ticaret konusunda ise açıklamamızı dinliyor.` },
        { f: `Nagazaki Valilik Dairesi`, t: `Qing Çini İngiltere ile savaşını kaybetti, Hong Kong'u verdi ve limanlarını açmak zorunda kaldı.` },
        { f: `Edo Körfezi Savunma Subayı`, t: `Ticarete de izin vermezsek Perry hemen savaş başlatmayı planlıyor.`, why: `Hayashi görüşmelerde ticareti reddedince Perry fazla üstelemedi ve ticaretsiz bir antlaşmaya razı oldu. Ticarete bir anda izin vermeye gerek yoktu.` }
      ],
      inv: `Kabul komiserlerinin tutanaklarını yeniden okudun. Ticaret reddedildikten sonra bile Perry masadan kalkmadı. En çok önemsediği şeyler ikmal ve kazazede denizcilerin korunması gibi görünüyor.`,
      adv: {
        c: `Kazazedelerin korunmasını ve ikmali sade bir insanlık gereği olarak verir, ticareti reddederiz. Bu çizgide ülkeyi de koruyabiliriz.`,
        a: `Hiçbir şey vermemize gerek yok. Onlara bir şey verirsen ardı ardına yenisini isterler.`,
        d: `Çin örneğinde sonuna kadar reddetmenin bedeli savaş ve toprak kaybı oldu. Çatışma olasılığını sıfıra indirmek için akılcı seçim ticarete de izin vermek.`
      },
      flawWhy: `Laplace, “ticareti reddetmek savaş demektir” raporunu doğrudan olasılık hesabına kattı. Karşı tarafın gerçekten neden vazgeçemeyeceğini hiç hesaplamadı.`,
      opt: [
        { l: `Shimoda ile Hakodate'yi aç, ticareti reddet`, d: `Kazazede denizcileri korumayı ve odun, su, yiyecek, kömür vermeyi kabul et. Bu amaçla Shimoda ve Hakodate limanlarını aç. Ticarete izin verme.`,
          ok: `31 Mart'ta Kanagawa Antlaşması imzalandı. Shimoda ve Hakodate açıldı, ticaret kapsam dışı kaldı.`,
          ng: `Antlaşma imzalandı. Ama yabancıları kovmak isteyenler “ülkeyi açtığı” için şogunluğu suçladı.` },
        { l: `Ticarete de izin ver`, d: `Savaştan kesin olarak kaçınmak için ticaret dahil her talebi kabul et.`,
          ok: `Savaştan kaçınıldı. Ama ticaret hazırlıksız başladı; fiyatlar ve ülkedeki kamuoyu fena sarsıldı.`,
          ng: `Daimyolar ticarete izin verilmesini protesto etti ve bazı beylikler şogunluğun emirlerini duymazdan gelmeye başladı.`,
          tl: `Şogunluk ticarete de izin veriyor. Ülkede sert protestolar patlak veriyor.` },
        { l: `Her talebi reddet`, d: `Onlara bir şey verirsen yenisini isterler. Hiçbir şey verme.`,
          ok: `Perry görüşmeleri kesti ve hükümetinden talimat isteyeceğini söyledi. Gelecek sefer savaşa hazır gelebilir.`,
          ng: `Görüşmeler çöktü. Filo Edo Körfezi'nin içlerine ilerledi ve toplarını Edo'ya çevirdi.`,
          tl: `Şogunluk her talebi reddediyor ve görüşmeler çöküyor.` }
      ],
      hist: `31 Mart 1854'te, resmî adıyla Japonya ile Amerika Birleşik Devletleri arasında Barış ve Dostluk Antlaşması olan Kanagawa Antlaşması Yokohama'da imzalandı. Antlaşma, gemilere odun, su, yiyecek, kömür ve başka mallar sağlanması için Shimoda ve Hakodate'yi açtı ve kazazede denizcilere yardım sözü verdi. Ticaret kapsam dışıydı. Antlaşma ayrıca Amerika Birleşik Devletleri'nin Shimoda'da bir konsolos bulundurmasına izin vererek sonraki ticaret antlaşmasının yolunu açtı.`,
      lesson: `Karşı tarafın en çok neyi istediğini ve senin en çok neyi korumak istediğini belirle. Meseleyi her şeyi reddetmek ile her şeyi kabul etmek arasında bir seçime indirgeme.`,
      histTl: `Ticarete izin vermeden Kanagawa Antlaşması'nı imzaladı`
    }
  ]
};
