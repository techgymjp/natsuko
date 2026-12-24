window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.okehazama = {
  title: `Okehazama Muharebesi`,
  sub: `Ordunun Kalbine Vur`,
  year: `1560`,
  place: `Kiyosu Kalesi'nden Okehazama'ya, Owari Eyaleti`,
  role: `Owari Savaş Beyi`,
  roleNote: `Oda Nobunaga'nın yerinde`,
  meters: [`Ordunun Gücü`, `Vasalların Morali`, `Düşman Bilgisi`],
  intro: [
    `1560 yılının 5. ayı. Suruga, Tōtōmi ve Mikawa'nın beyi Imagawa Yoshimoto büyük bir orduyla Owari'ye girdi.`,
    `Ordusunun tam büyüklüğünü kimse bilmiyor. Tahminler 20.000 ile 40.000 arasında. Oda tarafında bunun yalnızca küçük bir kısmı var.`,
    `Owari'nin doğusunda Oda kaleleri, Imagawa'nın elindeki Narumi ve Ōdaka kalelerini kuşatıyor.`,
    `Sen Owari'li Oda Nobunaga'sın. Kiyosu Kalesi'nde art arda gelen haberler Imagawa ordusunun yaklaştığını söylüyor.`
  ],
  endings: [
    { title: `Düşman Komutanının Başı`, text: `Imagawa Yoshimoto'nun başı önüne getirildi. Sayıca azdın, her şeyini muharebeyi belirleyen tek noktaya yatırdın ve kazandın.` },
    { title: `Owari Güçlükle Ayakta`, text: `Owari kıl payı hayatta kaldı. Ama büyük Imagawa ordusu hâlâ sapasağlam ve sınırda gerginlik sürüyor.` },
    { title: `Owari'nin Düşüşü`, text: `Büyük Imagawa ordusu Owari'yi yuttu. Oda klanının adı tarihin kenarında küçük bir not olarak kaldı.` }
  ],
  epilogue: `Tarihte Imagawa Yoshimoto bu muharebede öldürüldü. O sırada Ōdaka Kalesi'nde bulunan ve sonradan Tokugawa Ieyasu olan Matsudaira Motoyasu, Okazaki Kalesi'ne döndü ve Imagawa'dan ayrıldı. 1562 dolaylarında Nobunaga ile Kiyosu İttifakı olarak bilinen bir ittifak kurdu. Imagawa klanı bundan sonra hızla güç kaybetti. Okehazama Muharebesi Nobunaga'nın adını geniş çevrelere duyurdu. Tarihçiler muharebenin ayrıntıları, özellikle de Nobunaga'nın düşman karargâhına hangi yoldan ulaştığı konusunda hâlâ anlaşamıyor.`,
  turns: [
    {
      clock: `5. ayın 18. günü, gece`,
      title: `Kiyosu Kalesi'nde Gece`,
      sit: `Imagawa Yoshimoto'nun büyük ordusu Owari'ye girdi. Imagawa kuvvetleri çoktan Kutsukake Kalesi'ne yerleşti ve bu gece Matsudaira Motoyasu'nun Ōdaka Kalesi'ne erzak soktuğu söyleniyor. Sabaha karşı Ōdaka'yı gözetleyen Marune ve Washizu tabyaları büyük olasılıkla saldırıya uğrayacak. Oda tarafı en fazla birkaç bin kişi çıkarabilir. Kiyosu Kalesi'nde toplanan kıdemli vasallar kalede direnmeni istiyor.`,
      rep: [
        { f: `Kıdemli Vasal`, t: `Kiyosu Kalesi'ni tutarsak bir süre dayanabiliriz. Imagawa ordusu devasa. Meydan muharebesinde hiç şansımız yok.` },
        { f: `Gözcübaşı`, t: `Imagawa, Narumi ve Ōdaka kalelerini üs olarak kullanıyor. Ōdaka'ya erzak taşımayı bitirmiş görünüyorlar.` },
        { f: `Vasallardan Biri`, t: `Yurdundan bu kadar uzaktaki bir ordu karnını doyuramaz. Kaleyi tutarsak birkaç güne Suruga'ya dönerler.`, why: `Imagawa'nın Narumi ve Ōdaka'da, Owari'nin içinde bir dayanağı vardı ve Ōdaka'ya erzak çoktan sokulmuştu. Nobunaga kalesine kapansaydı yardımına gelecek hiçbir müttefiki yoktu. Tabyalar birer birer düşerken büyük olasılıkla yalnız kalacaktı.` }
      ],
      inv: `Narumi ve Ōdaka'ya bakmaları için gözcüler gönderdin. İki kalede de uzun süre kalmaya hazır Imagawa askerleri ve erzakı var. Komşu beylerden birinin yardım göndereceğine dair hiçbir işaret yok.`,
      adv: {
        c: `Sayıca azken alışılmış hamle kaleyi tutmaktır. Imagawa'nın erzakı tükenecek ve er geç geri çekilecek.`,
        a: `Bu gece her şeyimizle çıkalım ve onları sınırda karşılayalım. Beklersek tabyalar düşer gider.`,
        d: `Bizden kat kat kalabalıklar. Meydanda da kuşatmada da şansımız düşük. En yüksek beklenen değer, düşman bir zayıflık gösterene kadar elimizi gizli tutmak.`
      },
      flawWhy: `Minerva, yurdundan uzaktaki bir ordunun yakında geri çekileceğini varsaydı. Oysa Imagawa'nın Owari içinde kaleleri ve erzakı vardı; uzun süre kalabilirdi.`,
      opt: [
        { l: `Kiyosu Kalesi'nde diren`, d: `Kalenin savunmasını güçlendir ve Imagawa ordusunun çekilmesini bekle.`,
          ok: `Kalenin savunması sağlam. Ama tabyalardaki askerler terk edildiklerini hissetmeye başlıyor.`,
          ng: `Imagawa ordusu tabyaları birer birer aldı ve Kiyosu'nun etrafındaki çemberi daraltmaya başladı. Kaledeki moral her gün düşüyor.`,
          tl: `Nobunaga Kiyosu Kalesi'ne kapanıyor. Imagawa ordusu Owari tabyalarını art arda alıyor.` },
        { l: `Hiçbir şey belli etme, vuracağın anı bekle`, d: `Vasalları bir karar vermeden evlerine gönder. Düşmanın planı netleştiği anda harekete geçmeye hazır ol.`,
          ok: `Savaş meclisi havadan sudan konuşmayla bitti. Kıdemli vasallar huzursuz ayrıldı ama Oda planından Imagawa'ya hiçbir şey sızmadı.`,
          ng: `Kıdemli vasallar “Talih tükenince bilgeliğin aynası bile buğulanır” diye fısıldaştı. Klanda huzursuzluk yayılıyor.` },
        { l: `Bu gece bütün orduyla yürü`, d: `Toplayabildiğin herkesi topla ve gece boyunca sınır tabyalarına doğru yürü.`,
          ok: `Askerler hevesle yola çıktı ama karanlık yollarda saflar dağıldı. Büyük orduyu yorgun askerlerle karşılayacaksın.`,
          ng: `Imagawa gözcüleri gece yürüyüşünü fark etti. Büyük ordu bekliyordu ve çok adam kaybettin.`,
          tl: `Nobunaga gece yürüyüşe geçiyor. Pusuda bekleyen Imagawa ordusu ağır kayıp verdiriyor.` }
      ],
      hist: `Nobunaga'nın hayatını anlatan Shinchō Kōki vakayinamesine göre Nobunaga o gece savaştan söz etmedi. Havadan sudan konuştu ve vasallarını evlerine gönderdi. Kıdemli vasalların yeis içinde “Talih tükenince bilgeliğin aynası bile buğulanır” dediği anlatılır. Nobunaga'nın o gece kaleyi tutmak ya da sefere çıkmak konusunda ne düşündüğünü kimse bilmiyor.`,
      lesson: `Sayıca azsan kartlarını gizli tut ki harekete geçeceğin anı sen seçebilesin. Ama sessizliğin bir bedeli var: seni izleyenlerin huzursuzluğu.`,
      histTl: `Savaş meclisinde plan açıklamadı ve vasalları evlerine gönderdi`
    },
    {
      clock: `5. ayın 19. günü, şafaktan önce`,
      title: `Tabyalar Saldırı Altında`,
      sit: `Şafaktan önce Marune ve Washizu tabyalarından haberciler geliyor. Imagawa saldırısı başladı. Matsudaira Motoyasu'nun birlikleri Marune'ye saldırıyor. Kiyosu'dan Atsuta'ya yaklaşık 12 km var; tabyalar ise daha da uzakta. Vasallarının hepsi henüz kalede toplanmadı.`,
      rep: [
        { f: `Marune Tabyasından Haberci`, t: `Düşman şafaktan önceden beri saldırıyor. Tabyadaki askerler canla başla dövüşüyor.` },
        { f: `Kale Muhafız Subayı`, t: `Vasalların çoğu hâlâ evlerinde. Herkesin toplanması zaman alacak.` },
        { f: `Ulaklardan Biri`, t: `Tabyalar sağlam. En az iki üç gün dayanırlar. Aceleyle çıkmaya gerek yok.`, why: `Marune ve Washizu tabyalarının ikisi de 19'unda öğleden önce düştü. Sakuma Morishige ve başka komutanlar öldürüldü. Beklemek onları kurtarmazdı. Nobunaga'nın vurma şansını tümden elinden alırdı.` }
      ],
      inv: `Haberciyi yeniden sorguladın. Düşman, tabyadaki askerlerden kat kat kalabalık. Yanıtı şu: tabya uzun dayanmaz.`,
      adv: {
        c: `Tabyalardaki askerleri yüzüstü bırakamayız. Hemen onlara bir yardım kuvveti gönderelim.`,
        a: `Sen bizzat atını sürersen askerler peşinden gelir. Herkesin toplanmasını beklemeye zaman yok.`,
        d: `Adamımız ne kadar çoksa şansımız o kadar yüksek. Bir rapor tabyaların iki üç gün dayanacağını söylüyor. Bütün ordu hazır olana kadar beklemeliyiz.`
      },
      flawWhy: `Laplace, “tabyalar günlerce dayanır” diyen dayanaksız iddiayı hesabına kattı. Beklemeyle geçen her an inisiyatifi düşmana verir.`,
      opt: [
        { l: `Birkaç adamla yola çık, orduyu Atsuta'da topla`, d: `Herkesi bekleme. Önce sen git. Atsuta'yı toplanma yeri ilan et ve ardından gelenleri orada topla.`,
          ok: `Atsumori dansını yaptın, ayakta bir kâse pirinç yuttun ve atını sürdün. Atsuta'ya vardığında askerler birbiri ardına geliyordu.`,
          ng: `Yola çıktın ama arkandakiler yetişmekte ağır kalıyor. Atsuta'daki bekleyiş uzuyor.` },
        { l: `Bütün ordu hazır olana kadar Kiyosu'da bekle`, d: `Ancak herkes toplanıp saflar düzene girdikten sonra yola çık.`,
          ok: `Ordu toplandı ama yola çıktığında neredeyse öğle olmuştu. Tabyalar çoktan düşmüştü.`,
          ng: `Sen beklerken iki tabya da düştü ve Imagawa ordusu bir sonraki hamlesini yaptı. Klanda söz yayıldı: “Beyimiz kıpırdamayacak.”`,
          tl: `Nobunaga ordusunun toplanmasını Kiyosu'da bekliyor. Tabyalar düşüyor ve fırsatı kaçırıyor.` },
        { l: `Eldeki adamları tabyaların yardımına gönder`, d: `Kalede hazır bulunan birlikleri tabyaları savunmaya yardım için önden gönder.`,
          ok: `Yardım kuvveti tabyalara ulaştı ama düşmanın kalabalığı karşısında geri püskürtüldü.`,
          ng: `Küçük yardım kuvveti tabyalara varamadan Imagawa tarafından kuşatıldı.`,
          tl: `Nobunaga tabyalara küçük bir yardım kuvveti gönderiyor. Imagawa yolunu kesiyor.` }
      ],
      hist: `Shinchō Kōki'ye göre Nobunaga tabyaların saldırıya uğradığını duyunca Atsumori balad oyunundan bir bölümle dans etti: “İnsanın elli yıllık ömrü, göklerin âlemiyle kıyaslanınca bir rüya, bir hayaldir.” Zırhını kuşandı, ayakta yemek yedi ve atını sürdü. Başta yanında yalnızca bir avuç atlı olduğu söylenir. Atsuta'ya vardığında Marune ve Washizu yönünden duman yükseliyordu.`,
      lesson: `Herkesin toplanmasını beklemek her zaman en iyi seçenek değildir. Lider harekete geçerse diğerleri izler. Bir toplanma yeri belirlersen hem hıza hem sayıya sahip olabilirsin.`,
      histTl: `Atsumori dansını yapıp yola çıktı. Orduyu Atsuta'da topladı.`
    },
    {
      clock: `5. ayın 19. günü, sabah`,
      title: `Zenshōji Tabyası`,
      sit: `Atsuta'dan yola çıkıp Tange Tabyası'nı geçtin ve Narumi Kalesi'ne bakan Zenshōji Tabyası'na girdin. Marune ve Washizu'nun ikisinin de düştüğü haberi geldi. Peşinden gelen askerler Zenshōji'de toplanıyor. Hemen önündeki Narumi Kalesi Imagawa birliklerinin elinde. Imagawa Yoshimoto'nun ana kuvvetinin nerede olduğunu hâlâ bilmiyorsun.`,
      rep: [
        { f: `Gözcübaşı`, t: `Imagawa ana kuvveti Kutsukake Kalesi'nden batıya doğru yola çıkmış görünüyor. Nereye gittiği belli değil.` },
        { f: `Tabya Komutanı`, t: `Burada hâlâ 2.000'den az adamımız var.` },
        { f: `Vasallardan Biri`, t: `Narumi Kalesi zayıf savunuluyor. Sert bir yüklenmeyle düşer.`, why: `Narumi Kalesi, kıdemli Imagawa komutanı Okabe Motonobu'nun elindeydi. Okabe, Yoshimoto öldürüldükten sonra bile kaleyi bırakmadı. Kaleyi ancak Yoshimoto'nun başı karşılığında teslim ettiği anlatılır. Bir saldırı, Nobunaga'nın az sayıdaki askerini kale surlarında harcardı.` }
      ],
      inv: `Narumi Kalesi'ne bakmaları için gözcü gönderdin. Savunması güçlü, komutanı da Imagawa saflarında iyi tanınan Okabe Motonobu.`,
      adv: {
        c: `Sayımız azken yerimizde kalıp burada adam toplamalıyız. Ana kuvveti bulmak için gözcü çıkaralım.`,
        a: `Narumi Kalesi zayıf tutuluyor. Önümüzdeki kaleyi alırsak düşmanın dayanağını kırarız.`,
        d: `En büyük değişken, yani ana kuvvetin yeri bilinmiyor. Önce bilgimizin doğruluğunu artırmalıyız.`
      },
      flawWhy: `Ares, Narumi'nin “zayıf savunulduğu” yolundaki teyit edilmemiş raporu olduğu gibi yuttu. Elindeki az sayıda adam kuşatmada harcanırsa ana kuvvetle savaşacak kimse kalmaz.`,
      opt: [
        { l: `Narumi Kalesi'ne saldır`, d: `Önündeki Imagawa kalesini al ve düşmanın dayanağını kır.`,
          ok: `Dış savunmaları aştın ama kale düşmedi. Askerlerin bitkin.`,
          ng: `Kaleden açılan ateşle çok adam düştü. Imagawa ana kuvvetini arayacak güç kalmadı.`,
          tl: `Nobunaga Narumi Kalesi'ne saldırıyor ama alamıyor; ordusu yıpranıyor.` },
        { l: `Zenshōji'de adam topla ve gözcü çıkar`, d: `Sayını artırmak için askerleri tabyada topla. Aynı anda Imagawa ana kuvvetini bulmak için gözcüler gönder.`,
          ok: `Askerler Zenshōji Tabyası'nda toplandı. Gözcüler, Imagawa ana kuvvetinin Okehazama'ya doğru gidiyor gibi göründüğünü bildirmeye başladı.`,
          ng: `Askerler toplandı ama gözcülerin raporları çelişiyor. Ana kuvvetin yerini hâlâ belirleyemiyorsun.` },
        { l: `Kiyosu'ya dön ve kaleyi savun`, d: `Tabyalar düştü. Risk alma. Adamları Kiyosu'ya geri götür.`,
          ok: `Askerler Kiyosu'ya sağ salim döndü. Ama tabyaları kaybeden vasalların üzerine ağır bir hava çöktü.`,
          ng: `Dönüş yolunda Owari'ye bir söylenti yayıldı: “Nobunaga kaçtı.” Kimileri taraf değiştirmeyi düşünmeye başlıyor.`,
          tl: `Nobunaga Kiyosu'ya dönüyor. Owari'nin yerel beyleri tereddüde düşmeye başlıyor.` }
      ],
      hist: `Nobunaga Atsuta'dan Tange Tabyası üzerinden Zenshōji Tabyası'na gitti ve ordusunu orada topladı. Shinchō Kōki, o sırada 2.000'den az adamı olduğunu kaydeder. İki tabya da çoktan düşmüş, Sakuma Morishige ve başka komutanlar öldürülmüştü.`,
      lesson: `Önündeki ödüle atılmadan önce asıl hedefinin nerede olduğunu kontrol et. Sınırlı gücünü en önemli olan o tek noktaya sakla.`,
      histTl: `Orduyu Zenshōji Tabyası'nda topladı`
    },
    {
      clock: `5. ayın 19. günü, öğle sularında`,
      title: `Nakajima Tabyası'na`,
      sit: `Sassa Masatsugu ile Senshū Suetada yaklaşık 300 adamla Imagawa öncüsüne saldırdı. Geri püskürtüldüler ve ikisinin de öldürüldüğü haberi geldi. İleriye, Nakajima Tabyası'na geçmeyi düşünüyorsun. Kıdemli vasalların “Nakajima yolu derin çeltik tarlaları arasından geçen tek bir patika. Düşman ne kadar az olduğumuzu görecek” diyor. Seni durdurmak için atının dizginlerine yapışmışlar.`,
      rep: [
        { f: `Kıdemli Vasal`, t: `Nakajima Tabyası'na giden yol derin çeltikler arasında tek bir patika. Harekete geçersek düşman adamımızın ne kadar az olduğunu görür.` },
        { f: `Gözcübaşı`, t: `Imagawa ana kuvveti Okehazama-yama dolaylarında durmuş görünüyor.` },
        { f: `Kaçıp Dönen Asker`, t: `Sassa Bey'i öldüren Imagawa birlikleri bütün ordularıyla üstümüze geliyor!`, why: `Sassa ile Senshū, Imagawa öncüsünün bir bölümü tarafından öldürüldü. Imagawa ana kuvvetinin o sırada Okehazama-yama dolaylarında kaldığı söylenir. Bozguna uğramış askerlere düşman her zaman olduğundan büyük görünür.` }
      ],
      inv: `Kontrol için bir gözcü daha gönderdin. Üzerine gelen büyük bir ordu yok. Imagawa ana kuvveti hâlâ Okehazama-yama dolaylarında görünüyor.`,
      adv: {
        c: `Sassa Bey ve diğerleri öldürüldü, düşman da yaklaşıyor. Geri çekilip Kiyosu'da yeniden toparlanmalıyız.`,
        a: `Ne kadar ileri gidersek ana kuvvete o kadar çabuk ulaşırız. Tereddüt edersek fırsat kaçar.`,
        d: `Nakajima'ya geçmek büyük olasılıkla sayımızı açığa vurur. Akılcı seçim, ana kuvvetin yeri kesinleşene kadar burada beklemek.`
      },
      flawWhy: `Minerva bozguna uğramış askerlerin raporuna olduğu gibi inandı. İlerleyen yalnızca öncünün bir bölümüydü. Ana kuvvet yerinden kıpırdamamıştı.`,
      opt: [
        { l: `Vasalları silkip Nakajima Tabyası'na ilerle`, d: `Ellerini it, çeltiklerin arasındaki tek patikadan geçip Nakajima Tabyası'na gir. Ana kuvvetle aradaki mesafeyi tek hamlede kapat.`,
          ok: `Nakajima Tabyası'na girdin. Imagawa bu kadar küçük bir kuvvetin hareketini umursamıyor gibi. Artık ana kuvvete daha yakınsın.`,
          ng: `Imagawa gözcüleri tek patikadaki kolunu açıkça gördü. Düşman öncüsü döndü ve mevzilenmeye başladı.` },
        { l: `Zenshōji'de kal ve ana kuvvetin yerini kesinleştir`, d: `Az sayını gizli tut ve gözcüleri bekle. Ana kuvvetin nerede olduğunu, nasıl hareket ettiğini öğren, sonra bir anda vur.`,
          ok: `Gözcüler birbiri ardına döndü ve Imagawa ana kuvvetinin Okehazama-yama'da dinlendiği netleşti. Saldırı yönünü sayını belli etmeden seçebilirsin.`,
          ng: `Beklerken zaman akıp gitti. Askerler ileri gidememekten huzursuz.`,
          tl: `Nobunaga Zenshōji'de gözcüleri bekliyor ve ancak Imagawa ana kuvvetinin yerini kesinleştirdikten sonra harekete geçiyor.` },
        { l: `Geri çekil ve Kiyosu'da yeniden toparlan`, d: `Sassa ile Senshū öldüğüne göre eldeki adamlarla savaşmanın yolu yok.`,
          ok: `Askerler Kiyosu'ya döndü. Ama tabyalar ve öncü kaybedilince klanın üzerine yenilgi duygusu çöktü.`,
          ng: `Imagawa öncüsü dönüş yolunda sana yetişti. Artçılar kılıçtan geçirildi, kalan askerler dağıldı.`,
          tl: `Sassa ile Senshū öldürülünce Nobunaga ordusunu geri çekiyor.` }
      ],
      hist: `Shinchō Kōki'ye göre kıdemli vasallar atının dizginlerine yapıştı ama Nobunaga onları silkip Nakajima Tabyası'na geçti. Ardından Nakajima'dan da ileri atılmaya çalıştı. Askerlerini şu anlama gelen sözlerle yüreklendirdiği söylenir: “Düşman bütün gece Ōdaka'ya erzak taşıdı ve bitkin. Biz ise dinciz.” Sonunda bu ilerleyiş işe yaradı ama düşmana ne kadar az adamı olduğunu gösteren riskli bir hamleydi de.`,
      lesson: `Başarıya ulaşan cüretli bir hamle mutlaka en iyi hamle değildir. Geriye bakarken sonucu ve kararın niteliğini ayrı ayrı değerlendir.`,
      histTl: `Vasallarını silkip Nakajima Tabyası'na ilerledi`
    },
    {
      clock: `5. ayın 19. günü, öğleden hemen sonra`,
      title: `Sağanak`,
      sit: `Gökyüzü birden kararıyor ve sanki taş ve buz yağdırılıyormuş gibi şiddetli bir yağmur başlıyor. Yağmur ve rüzgârda iki taraf da birbirini iyi göremiyor. Gözcüler Imagawa Yoshimoto'nun ana kuvvetinin Okehazama-yama dolaylarında dinlendiğini bildiriyor. 2.000'den az adamın var. Yağmur dinince düşman seni de görebilecek.`,
      rep: [
        { f: `Gözcübaşı`, t: `Imagawa ana kuvveti Okehazama-yama dolaylarında ordugâh kurmuş, dinleniyor. Rahat görünüyorlar.` },
        { f: `Askerlerden Biri`, t: `Yağmur düşmanın yüzüne vuruyor. Bizi pek göremiyor olmalılar.` },
        { f: `Vasallardan Biri`, t: `Imagawa ana kuvveti çoktan Okehazama-yama'dan ayrılıp Ōdaka Kalesi'ne girdi. Şimdi saldırırsak boşa vururuz.`, why: `Yoshimoto'nun ana kuvvetinin o sırada hâlâ Okehazama-yama dolaylarında olduğu söylenir. Nobunaga bu rapora inanıp geri çekilseydi bir daha asla gelmeyecek bir fırsatı kaçırırdı.` }
      ],
      inv: `Gözcüleri yağmurda yeniden dışarı gönderdin. Imagawa ana kuvvetinin sancakları hâlâ Okehazama-yama dolaylarında.`,
      adv: {
        c: `Öncünün bir bölümüne vurup çekilelim. Adamlarımızı korur, onurumuzu kurtarırız. Karargâhlarına doğru derine gitmek fazla tehlikeli.`,
        a: `Yağmur dindiği an doğrudan Yoshimoto'nun karargâhına hücum etmeliyiz.`,
        d: `Bizden ondan fazla kat kalabalıklar. Ana kuvvetin Ōdaka'ya geçtiğini söyleyen bir rapor da var. Beklenen değere göre akılcı seçim geri çekilmek.`
      },
      flawWhy: `Laplace yalnızca orduların toplam büyüklüğünü karşılaştırdı. Dinlenme karargâhında Yoshimoto'yu koruyanlar bütün ordudan çok daha azdı. Ana kuvvetin yer değiştirdiği raporu da hiç teyit edilmemişti.`,
      opt: [
        { l: `Yağmur diner dinmez Yoshimoto'nun karargâhına hücum et`, d: `Herkesi bir araya getir ve yağmur kalktığı an yalnızca karargâha saldır.`,
          ok: `Yağmur kalkarken askerlerin hücuma geçti. Imagawa karargâhı çöktü ve Yoshimoto birkaç yüz adamın koruması altında kaçmaya çalıştı. Hattori Koheita mızrağıyla ona saldırdı, Mōri Shinsuke de başını aldı.`,
          ng: `Hücum karargâha ulaştı ama Yoshimoto'yu koruyanlar kıyasıya dövüşüyor. Askerlerin birbiri ardına düşüyor.` },
        { l: `Imagawa öncüsünün bir bölümüne vur ve çekil`, d: `Karargâha doğru derine gitme. En yakındaki düşmanı yen ve onurunu kurtar.`,
          ok: `Öncünün bir bölümünü bozup çekildin. Ama büyük Imagawa ordusuna dokunulmadı.`,
          ng: `Sen öncüye saldırırken yağmur dindi ve Imagawa ana kuvveti yardıma geldi. Çok adam kaybedip çekildin.`,
          tl: `Nobunaga yalnızca Imagawa öncüsüne vurup çekiliyor. Ana kuvvet sapasağlam kalıyor.` },
        { l: `Geri çekil ve başka bir fırsat bekle`, d: `Ana kuvvet çoktan Ōdaka'ya geçmiş olabilir. Geri çekilişini yağmurun örtüsünde yap.`,
          ok: `Askerler sağ salim döndü. Ama Imagawa ordusu Owari'nin içlerine ilerledi ve böyle bir fırsat bir daha gelmedi.`,
          ng: `Çekildikten sonra ana kuvvetin hâlâ Okehazama-yama'da olduğunu öğrendin. Vasalların büyük bir yılgınlık içinde.`,
          tl: `Nobunaga yağmurun örtüsünde çekiliyor. Imagawa ordusu Owari'nin içlerine ilerliyor.` }
      ],
      hist: `Shinchō Kōki'ye göre yağmur dinince Nobunaga bizzat mızrak kuşandı ve büyük bir naarayla saldırdı. Imagawa karargâhı çöktü. Yoshimoto yaklaşık 300 atlının koruması altında kaçmaya çalıştı, ama Hattori Koheita mızrağıyla ona saldırdı ve Mōri Shinsuke başını aldı. Nobunaga'nın karargâha hangi yoldan ulaştığı belli değil. Baskın için tepenin arkasından dolaştığı görüşü Meiji dönemindeki araştırmalarla yayıldı. Son yıllarda Shinchō Kōki'ye dayanarak cepheden saldırdığını savunan görüş de destek kazandı ve fikirler hâlâ bölünmüş durumda. En büyük ödülü, Imagawa ana kuvvetinin yerini bildirdiği için Yanada Masatsuna'nın aldığı da anlatılır, ama bu yalnızca sonraki yazılarda geçer.`,
      lesson: `Büyük bir orduyu yenmek için bütün orduyla savaşma. Muharebeyi belirleyen tek noktayı bul ve bütün gücünü oraya koy.`,
      histTl: `Sağanaktan sonra karargâha hücum etti ve Imagawa Yoshimoto'yu öldürdü`
    }
  ]
};
