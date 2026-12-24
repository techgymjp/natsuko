window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.amundsen = {
  title: `Güney Kutbu Yarışı`,
  sub: `Köpek Kızağıyla Kutba`,
  year: `1910–1912`,
  place: `Framheim, Balinalar Koyu, Ross Buz Sahanlığı, Antarktika`,
  role: `Antarktika keşif ekibinin lideri`,
  roleNote: `Roald Amundsen'in yerinde`,
  meters: [`Ekibin Canı`, `Köpek ve Erzak`, `Kutba Giden Yol`],
  intro: [
    `1909. Amerikalı kâşifler art arda Kuzey Kutbu'na ulaştıklarını duyuruyor.`,
    `Norveçli kâşif Amundsen, Fridtjof Nansen'den ödünç aldığı Fram gemisiyle Kuzey Kutbu'nu hedeflemek üzere hazırlanıyordu.`,
    `Kuzey Kutbu artık bir “ilk” olamayacaksa, geriye kalan tek büyük hedef Güney Kutbu. Robert Falcon Scott komutasındaki İngiliz keşif ekibi de oraya doğru yola çıkmak üzere.`,
    `Keşif ekibinin lideri sensin. Fram Norveç'ten ayrıldı ve güneye gidiyor.`
  ],
  endings: [
    { title: `Kutupta ve Herkes Evde`, text: `Beş adam Güney Kutbu'na ayak bastı ve hepsi Framheim'a geri döndü. Özenli planlama, en soğuk kıtada insanları hayatta tuttu.` },
    { title: `Bedeli Ağır Bir Varış`, text: `Kutba ulaştın. Ama ekibinin birliğini ve erzakının büyük bölümünü yitirdin; geriye acı hatıralar kaldı.` },
    { title: `Buzda Yitirilen Hayal`, text: `Ekip kutba hiç ulaşamadı ve dondurucu soğukta geri dönmekten başka çaresi kalmadı.` }
  ],
  epilogue: `Tarihte Amundsen ve dört arkadaşı 14 Aralık 1911'de Güney Kutbu'na ulaşan ilk insanlar oldu. Yaklaşık üç aylık bir yolculuğun ardından beşi de 25 Ocak 1912'de Framheim'a döndü. Scott'ın beş kişilik ekibi kutba 17 Ocak 1912'de vardı ve Norveç bayrağı ile çadırını buldu. Beşi de dönüş yolunda hayatını kaybetti; cesetleri o yılın kasım ayında bulundu. Scott son günlerine kadar günlüğünü yazmayı sürdürdü.`,
  turns: [
    {
      clock: `Eylül 1910, Madeira`,
      title: `Hedefi Açıklamak`,
      sit: `Fram, Atlantik'teki Madeira'ya uğradı. Mürettebatın çoğu Kuzey Kutbu'na gittiklerini sanıyor. Ama sen gizlice Güney Kutbu'na gitmeye karar verdin. Planı yalnızca birkaç kişi biliyor. Kuzey Kutbu seferi için toplanan para da Nansen'den ödünç alınan gemi de Kuzey Kutbu için verilmişti. Antarktika'da Scott'ın İngiliz ekibi hazırlıklarda çoktan önde.`,
      rep: [
        { f: `İkinci Kaptan`, t: `Güneye gitmeyi sürdürürsek mürettebat er geç anlayacak. Gizlemeye devam edersek buzun üstünde güvenlerini koruyamayız.` },
        { f: `Mürettebattan Biri`, t: `Scott'a hiçbir şey söylemeyin, yeter. Bilmezse acele etmez.`, why: `Karşı tarafa haber vermeden aynı hedefin peşine düşmek sonradan sinsi bir baskın diye kınanacaktı. Fram'ın güneye gittiği eninde sonunda ortaya çıkacaktı.` },
        { f: `Norveç'teki İrtibat`, t: `Para verenlerin pek çoğu bunun Kuzey Kutbu için bir plan olduğuna inanıyor.` }
      ],
      inv: `İkmal ve liman planlarını kontrol ettin. Güneye gitmek, Avustralya ya da Yeni Zelanda limanlarına uğramak demek; oralarda haber duyulacak. Gizli tutmanın yolu yok.`,
      adv: {
        c: `Destekçilere verdiğimiz söz Kuzey Kutbu'ydu. Önce Norveç'e haber verip izin almalı, sonra yola devam etmeliyiz.`,
        a: `Bütün mürettebata hemen burada söyle, Scott'a da söyle. Açıkça yarışalım.`,
        d: `Ne kadar az şey açıklarsak karşı taraf o kadar yavaş tepki verir. Scott'a söylememek oraya önce varma şansımızı artırır.`
      },
      flawWhy: `Laplace yalnızca rakibin ne kadar geride kalacağını hesapladı. Bunun sonradan sinsi bir baskın sayılması halinde yitireceğin onuru ve desteği dışarıda bıraktı.`,
      opt: [
        { l: `Mürettebata söyle ve Scott'a telgraf çek`, d: `Madeira'da bütün mürettebata Antarktika'ya gittiğini söyle ve ayrılmak isteyenin ayrılabileceğini belirt. Scott'a kısa bir telgraf gönder.`,
          ok: `Mürettebatın tamamı Antarktika'ya gitmeyi kabul etti. Telgrafta yalnızca Fram'ın Antarktika'ya yol aldığı yazıyordu. Yarış artık açıktaydı.`,
          ng: `Mürettebat kabul etti ama ülkede plan değişikliği şaşkınlık ve eleştiriyle karşılandı.` },
        { l: `Scott'a söylemeden yola devam et`, d: `Antarktika'yı yalnızca mürettebata söyle, dış dünyadan gizle.`,
          ok: `Güneye giderken plan gizli kaldı. Ama ortaya çıktığında gelecek tepkiden endişelisin.`,
          ng: `Plan yol üstündeki bir limanda sızdı. İngiltere'de “sinsi baskın” sesleri yayıldı.`,
          tl: `Scott'a haber vermeden Antarktika'ya yöneliyor. Sonradan sinsi bir baskın diye kınanıyor.` },
        { l: `İzin almak için Norveç'e dön`, d: `Plan değişikliğini destekçilere anlat, onaylarını al ve sonra yeniden yola çık.`,
          ok: `Destekçilerin çoğu onayladı. Ama kalkış bir yıl ertelendi ve koca bir Antarktika yazını kaybettin.`,
          ng: `Plan değişikliğine gelen sert itirazlar yüzünden paranın bir kısmı geri çekildi.`,
          tl: `Plan değişikliğini anlatmak için ülkeye dönüyor. Antarktika yolculuğu bir yıl erteleniyor.` }
      ],
      hist: `Amundsen Madeira'da mürettebata Antarktika'ya gideceklerini söyledi. Hepsinin kabul ettiği anlatılır. Scott'a kısa bir telgraf gönderdi: “Fram'ın Antarktika'ya yol aldığını bildirmekten onur duyarım.” Scott bunu Avustralya'da aldı.`,
      lesson: `Rakibine karşı dürüst olmak kendi onurunu da korur. Bir şey gizli kalamayacaksa onu ilk açıklayan sen ol.`,
      histTl: `Mürettebata Antarktika'yı söyledi ve Scott'a telgraf çekti`
    },
    {
      clock: `Ocak 1911, Balinalar Koyu`,
      title: `Köpek mi, Midilli mi?`,
      sit: `Fram, Ross Buz Sahanlığı'ndaki Balinalar Koyu'na vardı. Kış üssün Framheim'ı burada kuracaksın. Kutup 1.300 km'den uzakta. Yükleri nasıl çekeceğin her şeyi belirleyecek. Gemi yaklaşık 100 Grönland köpeği getirdi. Scott'ın ekibinin midilli, motorlu kızak ve köpek karışımı kullanmayı, son bölümde ise kızakları adamlara çektirmeyi planladığı bildiriliyor. Kıştan önce kutba giden yol üzerine erzak depoları da kurman gerekiyor.`,
      rep: [
        { f: `Köpek Sorumlusu`, t: `Köpekler az yiyecekle uzun yol koşabilir. Güçten düşen bir köpek de diğer köpeklere ve adamlara yiyecek olabilir.` },
        { f: `Mürettebattan Biri`, t: `Köpekler buz sahanlığında uzun mesafe gidemez. İngilizlerin kullandığı gibi midilliler daha ağır yük çeker.`, why: `Midilliler soğukta ve karda terler, zorlanır. Yemlerinin de taşınması gerekir. Amundsen, Kuzeybatı Geçidi seferinde köpek kızağı kullanmayı uzak kuzey halklarından öğrenmişti.` },
        { f: `Harita Ölçümcüsü`, t: `Her deponun iki yanına birkaç kilometre uzanan bir bayrak dizisiyle işaret koyarsak, rotadan biraz sapsak bile depoyu bulabiliriz.` }
      ],
      inv: `Kuzey Kutbu bölgesinden kalan kayıtları yeniden inceledin. Köpekler karda üşütmüyor ve az yiyeceğe ihtiyaç duyuyor. Midilliler soğukta ve derin karda zayıf.`,
      adv: {
        c: `Köpekleri yiyecek olarak kullanma planı ağır ama insan hayatını korumak için. Planı rakamlar üzerine kuralım.`,
        a: `Köpek ve kayakla hıza yüklen. Kıştan önce depoları olabildiğince güneye kurmalıyız.`,
        d: `Hayvan başına çekilen ağırlıkta midilliler köpeklerden çok üstün. Midilli kullanmak yükü en üst düzeye çıkarır.`
      },
      flawWhy: `Laplace yalnızca bir hayvanın ne kadar ağırlık çekebileceğini karşılaştırdı. Soğuğa dayanıklılığı ve yemin ağırlığını dışarıda bıraktı.`,
      opt: [
        { l: `Köpek kızağı ve kayakla git, köpekleri yiyecek yap`, d: `Adamlar kayakla giderken yükü köpek kızaklarıyla çek. Yük hafifledikçe köpek sayısını azalt ve onları yiyecek olarak kullan. Kıştan önce depoları kur.`,
          ok: `Sonbahara gelindiğinde 80 ile 82 derece güney arasına depolar kurulmuştu. Bayrak dizileri dönüş yolunu gösterecekti.`,
          ng: `Depolar kurulurken birkaç köpek güçten düştü. Yine de depolar yerindeydi.` },
        { l: `Midilli ve motorlu kızak kullan`, d: `Ağır yükleri bir seferde çek, köpekler destek olsun.`,
          ok: `Midilliler ağır yük çekti. Ama soğukta güçten düşmeye başladılar ve samanın ağırlığı kendini hissettiriyor.`,
          ng: `Midilliler soğukta birbiri ardına güçten düştü ve motorlu kızaklar bozuldu. Yükler buz sahanlığında kaldı.`,
          tl: `Midilli ve motorlu kızakla yola çıkıyor. Midilliler soğukta güçten düşüyor ve yükler yerinden kımıldamıyor.` },
        { l: `Kızakları adamlara çektir`, d: `Hayvanlara değil kendi gücünüze güvenin.`,
          ok: `Ekip azar azar ilerledi. Ama adamlar fena halde yıprandı.`,
          ng: `Günlerce ağır kızak çeken adamlar açlık ve donma yüzünden neredeyse yığıldı.`,
          tl: `Adamlar kızakları kendileri çekiyor ve tükeniyor.` }
      ],
      hist: `Amundsen köpek kızağı ve kayakla yolculuk etmeyi planladı. Yük hafifledikçe köpek sayısını azaltıp onları yiyecek olarak kullanmayı en baştan hesaba kattı. Kıştan önce 80 ile 82 derece güney arasına depolar kurdu ve bunları bayrak dizileriyle işaretledi.`,
      lesson: `Araçlarını seçerken kâğıt üstündeki performansa değil, gerçek ortamda neyin işe yaradığına bak. O toprağı bilenlerin bilgisi rakamlardan üstün gelebilir.`,
      histTl: `Köpek kızağı ve kayağı seçti, 82 derece güneye kadar depo kurdu`
    },
    {
      clock: `Eylül 1911 başı`,
      title: `Yola Çıkma Zamanı`,
      sit: `Uzun kış bitiyor. Antarktika baharı henüz çok yeni ve bazı günler sıcaklık yaklaşık eksi 50 santigrat dereceye düşüyor. Scott'ın motorlu kızaklarını aklından çıkaramıyorsun. Geçilmek istemiyorsun. Köpekler kış boyunca güç topladı. Bazı adamlar henüz çok erken olduğunu söylüyor.`,
      rep: [
        { f: `Hava Gözlemcisi`, t: `Son birkaç günde hava biraz ısındı. Ama ilkbahar başında sıklıkla birden yeniden soğur.` },
        { f: `Mürettebattan Biri`, t: `Artık daha sıcak. Bahar geldi. Hemen yola çıkarsak Scott'ı kesin geçeriz.`, why: `Ilık hava yalnızca geçiciydi. Yola çıktıktan birkaç gün sonra soğuk eksi 50 derecenin altına döndü ve hem köpeklerde hem adamlarda donmalar oldu.` },
        { f: `Johansen`, t: `Bu soğukta ne köpekler ne adamlar uzağa gidebilir. Biraz daha beklemeliyiz.` }
      ],
      inv: `Kış boyunca tutulan sıcaklık kayıtlarını gözden geçirdin. Pek çok yıl, bu mevsimdeki ılık bir dönemi hızla şiddetli soğuk izliyor.`,
      adv: {
        c: `Scott'ın ne yaptığını değiştiremeyiz. Değiştirebileceğimiz kendi hazırlığımız. Soğuk hafifleyene kadar bekleyelim.`,
        a: `Hava ısınıyor. Motorlu kızaklar önümüze geçmeden hemen yola çıkmalıyız.`,
        d: `Herkesi göndermek yerine, havayı yoklaması için önce küçük bir grup yollamak daha verimli.`
      },
      flawWhy: `Ares yalnızca Scott'a geçilmekten korktu. Kısa bir ılık dönemi baharın gelişi sandı ve soğuğun geri dönme tehlikesini göz ardı etti.`,
      opt: [
        { l: `Sekiz adamın hepsiyle şimdi yola çık`, d: `Hava ısındığına göre bütün ekip kutba doğru gitsin.`,
          ok: `Yola çıktıktan kısa süre sonra soğuk geri döndü. Köpeklerde ve adamlarda donmalar oldu; yükleri 80 derece deposunda bırakıp geri döndün.`,
          ng: `Soğukta birkaç köpek yığıldı. Dönüş yolunda kol dağıldı ve adamlar üsse dağınık gruplar halinde vardı.` },
        { l: `Soğuk hafifleyene kadar bekle`, d: `Baharın tam olarak geleceği ekime kadar bekle, köpeklerin ve adamların gücünü koru.`,
          ok: `Ekimde soğuk hafifledi. Yola çıkma zamanı geldiğinde köpekler de adamlar da en iyi durumdaydı.`,
          ng: `Sen beklerken Scott kaygısı ekibi gerdi. Yine de her şey hazırdı.`,
          tl: `Kalkışı ekime erteliyor ve köpeklerle adamların gücünü koruyor.` },
        { l: `Yoklamak için önden küçük bir grup gönder`, d: `Havayı ve karı kontrol etmeleri için depoya yalnızca iki üç adam yolla.`,
          ok: `Öncü grup geri döndü ama donmalarla. Öğrendikleri tek şey, havanın hâlâ çok soğuk olduğuydu.`,
          ng: `Küçük öncü grup soğukta mahsur kaldı; onları kurtarmaya giden adamlarda da donmalar oldu.`,
          tl: `Küçük bir öncü grup soğukta mahsur kalıyor.` }
      ],
      hist: `Amundsen 8 Eylül 1911 dolaylarında sekiz adamla yola çıktı. Ama birkaç gün içinde soğuk eksi 50 derecenin altına döndü; köpeklerde ve adamlarda donmalar oldu. Ekip yüklerini 80 derece deposunda bırakıp geri döndü. Üsse dönüşte kol dağıldı; Johansen ile Prestrud diğerlerinden çok sonra vardı.`,
      lesson: `Rakip kaygısı muhakemeni büker. Karşı tarafın ne yaptığına bakmadan önce kendi koşullarının hazır olup olmadığını kontrol et.`,
      histTl: `Eylülde fazla erken yola çıktı ve soğukta geri döndü`
    },
    {
      clock: `Eylül 1911 ortası, Framheim`,
      title: `Ekipte Çatışma`,
      sit: `Geri dönen ekip üsse dağınık gruplar halinde ulaştı. Johansen, donma geçiren Prestrud'u getirerek ilk gelenlerden saatler sonra, en son vardı. Johansen herkesin önünde erken yola çıkışı ve liderin geride kalanları bırakıp öne geçme kararını sert biçimde eleştirdi. Johansen, Nansen'le Kuzey Kutbu bölgesinde yolculuk etmiş deneyimli bir kâşif. Ekipte hava ağır.`,
      rep: [
        { f: `Mürettebattan Biri`, t: `Johansen haklı bir noktaya değiniyor. Ama liderin otoritesi çökerse kutup yolculuğu dağılır.` },
        { f: `Sağlık Sorumlusu`, t: `Birkaç adamda donma var. Herkes iyileşene kadar yeniden yola çıkamayız.` },
        { f: `Başka Bir Mürettebat`, t: `Sekizimiz birden gidersek el çok olur, güvenli olur. Ekibi olduğu gibi alıp baştan başlayın.`, why: `Kişi sayısı arttıkça daha fazla yiyecek ve köpek gerekir. Ekip içinde çatışma varken aşırı soğukta kararlar artık birbirini tutmazdı.` }
      ],
      inv: `Yiyeceği ve köpek sayısını yeniden hesapladın. Kutba giden ekip yaklaşık beş kişiye indirilirse daha fazla payı olacak.`,
      adv: {
        c: `Hatayı kabul et, Johansen'le de konuş. Sonra bir kutup ekibi ve ayrı bir araştırma ekibi olarak ayrıl.`,
        a: `Otoriteni göstermelisin. Johansen'i kutup ekibinden çıkar ve ona başka bir görev ver.`,
        d: `Kişi sayısı ne kadar çoksa kaza anında yardım o kadar çok olur. Sekizini de götürmek güvenli seçim.`
      },
      flawWhy: `Laplace daha kalabalık bir ekibi yalnızca “güvenli” diye gördü. Gerektirdiği fazladan yiyecek ve köpeği, çözülmemiş bir çatışmayla yola devam etmenin tehlikesini dışarıda bıraktı.`,
      opt: [
        { l: `Hatayı kabul et, konuşup çöz ve ekibi böl`, d: `Erken yola çıkışın kendi hatan olduğunu kabul et. Johansen'i de dinle, sonra kutup ekibini beş kişiye indir ve kalanları doğudaki toprakları araştırmaya gönder.`,
          ok: `Ekip bölündü ama pek az kırgınlık kaldı. Araştırma ekibi kendi göreviyle gurur duyarak yola çıktı.`,
          ng: `Konuşmalar uzadı ama sonunda herkes yeni planı kabul etti.`,
          tl: `Lider hatasını kabul ediyor ve açık bir konuşmanın ardından ekip yeniden düzenleniyor.` },
        { l: `Johansen'i çıkar, beş kişiyle kutba git`, d: `Johansen'i kutup ekibinden çıkar, Prestrud ve diğerleriyle doğudaki toprakları araştırmaya gönder. Kutba beş adam gidecek.`,
          ok: `Kutup ekibi beşe inince daha hafif ilerledi. Ama Johansen derinden yaralandı.`,
          ng: `Ekip bölündü ama üste ağır bir hava kaldı.` },
        { l: `Sekiz kişiyle baştan başla`, d: `Çatışmayı olduğu gibi bırak ve herkesle yeniden kutba yönel.`,
          ok: `Ekip yeniden yola çıktı. Ama her kararda lider ile Johansen anlaşmazlığa düştü.`,
          ng: `Yolda görüşler ayrıldı ve ekip bocaladı. Yiyecek ve köpekler de daha hızlı tükendi.`,
          tl: `Sekiz adam ve açık bir çatışmayla yeniden yola çıkıyor. Yiyecek ve köpekler daha hızlı azalıyor.` }
      ],
      hist: `Amundsen Johansen'i kutup ekibinden çıkardı. Johansen, Prestrud ve Stubberud ile birlikte doğudaki VII. Edward Toprakları'nı araştırmaya gönderildi. Kutba beş adam gidecekti. Bu muamelenin Johansen ile Amundsen arasında kalıcı bir kırgınlık bıraktığı söylenir.`,
      lesson: `Bir liderin gerçek değeri en çok eleştirildiğinde ortaya çıkar. Hatayı kabul edip ekibi toparlamak, uzun vadede insanları otoriteyle susturmaktan daha güçlüdür.`,
      histTl: `Johansen'i çıkardı. Kutba beş adam yola çıktı.`
    },
    {
      clock: `Aralık 1911`,
      title: `Kutup`,
      sit: `20 Ekim dolaylarında beş adam dört kızak ve 52 köpekle yola çıktı. Ross Buz Sahanlığı'nı geçtiler, dağların arasından bir buzulu tırmandılar ve kutup platosuna ulaştılar. Orada, planlandığı gibi 24 köpeği kestiler ve yere “Kasap Dükkânı” adını verdiler. Şimdi aralık ortası ve parakete hesabına göre kutup hemen ileride. Ama buranın gerçekten kutup olduğunu gösteremezsen, Kuzey Kutbu'nda olduğu gibi iddian sonradan şüpheyle karşılanabilir.`,
      rep: [
        { f: `Seyir Sorumlusu`, t: `Sekstantla güneşin yüksekliğini birkaç kez ölçersek konumumuzdaki hatayı küçültebiliriz. Birkaç adam çevrede kayakla dolaşırsa kutbu mutlaka kuşatmış oluruz.` },
        { f: `Mürettebattan Biri`, t: `Gözleme ihtiyacımız yok. Parakete hesabı yeter. Hemen dönüp dünyaya duyurmalıyız.`, why: `Kuzey Kutbu'na ulaşma iddiaları sorgulanmıştı. Gözlem kaydı olmazsa Güney Kutbu iddiasından da şüphe edilebilirdi.` },
        { f: `Köpek Sorumlusu`, t: `Kalan köpekler iyi durumda. Dönüşte depolara ulaşmaya yetecek yiyeceğimiz var.` }
      ],
      inv: `Kalan yiyecek ve yakıtı kontrol ettin. Birkaç gün gözlem yapsan bile dönüşte depolara ulaşmaya fazlasıyla yetiyor.`,
      adv: {
        c: `Tekrar tekrar gözlem yap ve sağlam bir kayıt bırak. Scott'ın ekibi için de bir çadır ve mektup bırakmalıyız.`,
        a: `Hedefimize ulaştık. Haberi bir gün erken duyurmak için hemen geri dönelim.`,
        d: `Hatayı mutlak en aza indirmek için en iyi havayı kaç gün gerekirse beklemeli ve gözlemi o zaman yapmalıyız.`
      },
      flawWhy: `Ares yalnızca haberin ne kadar hızlı yayılacağına baktı. Kanıtsız bir iddia, sonradan şüpheyle karşılanırsa hiçbir anlam taşımaz.`,
      opt: [
        { l: `Tekrar tekrar gözlem yap, çadır ve mektup bırak, eve dön`, d: `Birkaç adam çevrede kayakla dolaşsın, güneş gözlemlerini tekrarla. Bir çadır kur, bayrağı dik ve Scott'a bir mektup bırak. Dönüşte bayrak işaretlerini izle.`,
          ok: `14 Aralık'ta beş adam Güney Kutbu'ndaydı. Bayrağı ve mektupları “Polheim” çadırında bıraktılar ve dönüşte her depoyu eksiksiz buldular.`,
          ng: `Gözlemler planlanandan uzun sürdü. Yine de dönüş yolundaki her depo bulundu.` },
        { l: `Bayrağı tahmini noktaya dik ve dön`, d: `Gözlemleri atla ve haberi olabildiğince hızlı duyur.`,
          ok: `Ekip hızla döndü. Ama varışın kanıtı azdı ve şüpheler dile getirildi.`,
          ng: `Eve döndükten sonra gözlem kaydının olmaması sorun oldu. Varışın kendisinden şüphe edildi.`,
          tl: `Gözlemleri atlayıp geri dönüyor. Varıştan şüphe ediliyor.` },
        { l: `Mümkün olan en iyi havayı bekle`, d: `Tüm hatayı gidermek için kutupta kaç gün gerekirse kal.`,
          ok: `Kayıt kusursuzdu. Ama kalan yiyecek az görünmeye başladı.`,
          ng: `Hava döndü; sen beklerken yiyecek ve yakıt azaldı. Dönüş yolu açlıkla bir savaşa dönüştü.`,
          tl: `Kutupta günlerce bekliyor; yiyecek ve yakıt neredeyse tükeniyor.` }
      ],
      hist: `14 Aralık 1911'de Amundsen ve dört arkadaşı Güney Kutbu'na ulaştı. Adamlar konumu doğrulamak için çevrede kayakla dolaştı ve gözlemlerini tekrarladı. “Polheim” çadırında bayrağı çektiler, Scott'a ve Norveç Kralı'na mektuplar bıraktılar. 25 Ocak 1912'de beşi birlikte Framheim'a döndü. Kutba yaklaşık bir ay sonra ulaşan Scott'ın beş kişilik ekibinin tamamı dönüş yolunda öldü.`,
      lesson: `Hedefe ulaştığın an, kanıtı ve dönüş yolunu güvenceye alman gereken andır. Başarı ancak sağ döndüğünde ve haberine güvenildiğinde tamamlanır.`,
      histTl: `14 Aralık'ta Güney Kutbu'na ulaştı. Herkes üsse döndü.`
    }
  ]
};
