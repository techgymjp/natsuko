window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.apollo = {
  title: `Apollo 13`,
  sub: `Dünya'dan 320.000 km uzakta`,
  year: `Nisan 1970`,
  place: `Görev Kontrol, İnsanlı Uzay Aracı Merkezi, Houston`,
  role: `Uçuş Direktörü`,
  roleNote: `Gene Kranz'ın yerinde`,
  meters: [`Güç ve Malzeme`, `Mürettebatın Yaşam Desteği`, `Dönüş Yörüngesi`],
  intro: [
    `11 Nisan 1970'te Apollo 13, Ay'a iniş görevi için fırlatıldı.`,
    `Mürettebat üç kişiydi: Komutan Jim Lovell, Fred Haise ve Jack Swigert.`,
    `Apollo 11 bir önceki yıl Ay'a inmişti ve kamuoyunun ilgisi sönüyordu. Yayınları yalnızca birkaç kanal veriyordu.`,
    `Houston'daki Görev Kontrol'de ekibi yöneten uçuş direktörü sensin.`
  ],
  endings: [
    { title: `Başarılı Bir Başarısızlık`, text: `Üçü de sağ salim eve döndü. Ay'a hiç inmediler ama Görev Kontrol neredeyse imkânsız bir dönüşü başardı.` },
    { title: `Evde, Ama Kıl Payı`, text: `Mürettebat geri döndü. Ama neredeyse hiç pay kalmamıştı. Kararlarının birkaçı hayatta kalma şanslarını azaltmıştı.` },
    { title: `Hatta Sessizlik`, text: `Atmosfere girişten sonra Görev Kontrol'e hiçbir yanıt gelmedi.` }
  ],
  epilogue: `Tarihte Apollo 13, 17 Nisan'da Güney Pasifik'e indi ve üç mürettebat üyesi de hayatta kaldı. Ay'a iniş kaybedildi ama görev “başarılı bir başarısızlık” olarak anıldı. Kazanın nedeni, fırlatma öncesi yapılan çalışma sırasında hasar gören, bir oksijen tankının içindeki ısıtıcının çevresindeki kablolardı.`,
  turns: [
    {
      clock: `13 Nisan, 21.08 (uçuşun 55. saat 55. dakikası)`,
      title: `“Houston, Bir Sorunumuz Oldu”`,
      sit: `Dünya'dan yaklaşık 320.000 km uzakta, Ay hemen ileride, Apollo 13'ten bir çağrı geliyor: “Houston, bir sorunumuz oldu.” Hemen ardından komuta modülü Odyssey'in göstergeleri anormal değerler vermeye başlıyor. 2 numaralı oksijen tankı sıfır basınç gösteriyor. Üç yakıt hücresinden ikisi durmuş.`,
      rep: [
        { f: `Elektrik ve Çevre (EECOM)`, t: `2 numaralı oksijen tankının basıncı sıfır. 1 numaralı tank hâlâ düşüyor. 1 ve 3 numaralı yakıt hücreleri devre dışı.` },
        { f: `Ölçüm Sistemleri`, t: `Bu kadar arızanın aynı anda ortaya çıkması doğal değil. Büyük olasılıkla cihazların kendisi arızalı.`, why: `Başlangıçta Görev Kontrol'de pek çok kişi cihaz arızasından şüphelendi. Ama mürettebatın gördüğü “gaz kaçağı” gerçekti ve bir oksijen tankı gerçekten patlamıştı. Birbirinden bağımsız birkaç kanıt uyuşuyorsa, ilk kuşku duyman gereken açıklama “cihazlar bozuk” olmalı.` },
        { f: `Kapsül İletişimcisi (CAPCOM)`, t: `Komutan Lovell: “Pencereden dışarı bir şeyin püskürdüğünü görüyoruz. Bir tür gaz uzaya sızıyor.”` }
      ],
      inv: `Mürettebatın kendi gözlemlerini, ivme kayıtlarını ve birkaç basınç göstergesini karşılaştırdın. Hepsi aynı anda değişmiş. Bu gerçek bir hasar, cihaz arızası değil.`,
      adv: {
        c: `Nedeni aramadan önce mürettebatın can damarını güvenceye almalıyız. Ay modülünü hemen şimdi çalıştırın.`,
        a: `Bir cihaz arızası yüzünden Ay'a inişi çöpe atamayız. Sakin olun ve izlemeye devam edin.`,
        d: `Sızıntının en olası kaynağı yakıt hücresi sistemi. Reaktan vanalarını kapatmak bunu sınar.`
      },
      flawWhy: `Ares “cihaz arızası” raporunu gerçek saydı. Bağımsız kanıtı, yani mürettebatın kendi gözleriyle gördüğünü görmezden geldi.`,
      opt: [
        { l: `Cihaz arızası say, izlemeyi sürdür`, d: `Anormal değerlerin gerçek olduğunu doğrulayana kadar plana uygun şekilde Ay'a devam et.`,
          ok: `Değerler korkulandan daha yavaş kötüleşti. Ama değerli zaman kaybedildi.`,
          ng: `Oksijen akıp gitmeye devam etti. Kimse fark ettiğinde komuta modülünün gücü neredeyse tükenmişti.`,
          tl: `Görev Kontrol bunun cihaz arızası olduğuna karar veriyor ve müdahale çok gecikiyor.` },
        { l: `Sızıntıya karşı reaktan vanalarını kapat`, d: `Sızıntının kaynağını kesmeyi dene. Bir kez kapatılınca yakıt hücreleri bir daha kullanılamaz ve Ay'a iniş imkânsız olur.`,
          ok: `Vanaları kapatmak oksijen kaçağını durdurmadı. Artık kaynağın yakıt hücreleri olmadığı açık. Sırada ay modülü var.`,
          ng: `Vanaları kapatmak sızıntıyı durdurmadı. Nedeni bulmak çok uzun sürdü ve güç payından yedi.` },
        { l: `Ay modülü Aquarius'u hemen çalıştır`, d: `Nedeni sonraya bırak. Ay modülünü hemen cankurtaran filikası olarak hazırlamaya başla.`,
          ok: `Ay modülü erkenden devreye girdi ve seyrüsefer verilerini komuta modülünden aktarmak için bol bol zaman oldu.`,
          ng: `Aceleyle bazı adımlar atlandı ve prosedürün bir kısmı yeniden yapılmak zorunda kaldı.`,
          tl: `Arızadan kısa süre sonra ay modülü çalıştırılmaya başlanıyor.` }
      ],
      hist: `Görev Kontrol başlangıçta bir cihaz sorunundan şüphelendi. Kranz ekibine “Tahmin yürüterek işleri daha kötü yapmayalım” dedi ve durumu doğrulattı. Sızıntıyı durdurmak için yakıt hücresi reaktan vanaları kapatıldı ama işe yaramadı ve o noktada Ay'a inişten vazgeçildi. Mürettebat kısa süre sonra ay modülü Aquarius'a geçti.`,
      lesson: `Birbirinden bağımsız birkaç kanıt aynı yönü gösteriyorsa, “sadece cihazlardır” umuduna kuşkuyla bak.`,
      histTl: `Bir oksijen tankı patladı. Reaktan vanalarını kapatmak sızıntıyı durdurmadı ve mürettebat ay modülüne çekildi.`
    },
    {
      clock: `13 Nisan, 23.00 (uçuşun 57. saati)`,
      title: `Eve Giden Yol`,
      sit: `Üç mürettebat üyesi ay modülü Aquarius'a geçti. Komuta modülü Odyssey, atmosfere giriş için pillerini korumak üzere kapatıldı. Şimdi soru, eve nasıl dönüleceği. İki plan var. Biri “doğrudan iptal”: Ay'a varmadan geri dönmek için komuta modülünün ana motorunu (SPS motoru) ateşlemek. Diğeri, gemiyi Ay'ın arka yüzünü dolanıp Dünya'ya dönen “serbest dönüş yörüngesi”ne oturtmak.`,
      rep: [
        { f: `Uçuş Dinamiği (FIDO)`, t: `Doğrudan iptal, inişi yaklaşık bir buçuk gün öne çeker.` },
        { f: `İtki Sistemi`, t: `Ana motor, patlamanın olduğu servis modülüne bağlı. Hasar görüp görmediğini doğrulayamadık.` },
        { f: `Mühendislik Destek Odası`, t: `Ana motorun basınç sistemi normal değerler gösteriyor. Ateşlemekte sorun olmamalı.`, why: `Servis modülündeki hasarın tam boyutunu, atmosfere girişten hemen önce ayrılıp fotoğraflanana kadar kimse bilmiyordu. Dış panellerden biri tümüyle uçup gitmişti. Motoru ateşlemek daha da fazla hasara yol açabilirdi.` }
      ],
      inv: `Ana motor çevresindeki algılayıcıların bir kısmı hiç veri göndermiyor. Normal değerler yalnızca hâlâ çalışan algılayıcılardan geliyor.`,
      adv: {
        c: `Üç hayatı hasarlı olabilecek bir motora bağlamamalıyız.`,
        a: `Onları mümkün olduğunca çabuk Dünya'ya döndürmeliyiz. Doğrudan iptal bir buçuk gün kazandırır.`,
        d: `Kalan oksijen ve güce göre, daha kısa dönüş süresi en yüksek hayatta kalma olasılığını verir. Ana motor normal gösteriyor.`
      },
      flawWhy: `Laplace'ın hesabı ana motorun normal çalışacağını varsaydı. Veri göndermeyen algılayıcıları “sorun yok” diyormuş gibi ele aldı.`,
      opt: [
        { l: `Ana motorla doğrudan iptal yap`, d: `Dünya'ya en hızlı yoldan dön. Ama bu, hasarlı servis modülündeki ana motoru ateşlemek demek.`,
          ok: `Ana motor dayandı. Dönüş çok hızlandı ama bu, pamuk ipliğine bağlı bir kumardı.`,
          ng: `Ateşlemeden hemen sonra servis modülü şiddetle sarsıldı ve motor durdu. Yörünge fena halde saptı.`,
          tl: `Hasarlı servis modülünün ana motoruyla doğrudan iptal deneniyor.` },
        { l: `Ay'ı dolan, ay modülü motoruyla düzelt`, d: `Ay modülünün iniş motorunu kullanarak serbest dönüş yörüngesine dön. Ay'ın arka yüzünü geçtikten sonra dönüşü hızlandırmak için yeniden ateşle (PC+2 ateşlemesi).`,
          ok: `İniş motorunun ateşlemesi işe yaradı. Ay'ın arka yüzünü geçtikten sonraki ikinci ateşleme inişi yaklaşık 10 saat öne çekti.`,
          ng: `Ateşleme işe yaradı ama yörüngede küçük bir hata kaldı. Sonradan düzeltilmesi gerekecek.` },
        { l: `Ay yörüngesine gir ve toparlan`, d: `Ay'ın çevresinde dön ve bir plan çıkarmak için zaman kazan.`,
          ok: `Gemi yörüngeye girdi ama yeniden çıkmak değerli yakıt ve güç tüketecek.`,
          ng: `Ay yörüngesinden çıkacak yakıt yok. Durum daha da kötüleşti.`,
          tl: `Ay yörüngesine giriyorlar ama ayrılacak yakıtları yetmiyor.` }
      ],
      hist: `Kranz, hasarlı olabilecek ana motoru kullanmamaya karar verdi. Ay modülünün iniş motoru gemiyi yeniden serbest dönüş yörüngesine oturttu ve Ay'ın arka yüzü geçildikten yaklaşık iki saat sonra ikinci bir ateşleme (PC+2 ateşlemesi) dönüşü hızlandırdı.`,
      lesson: `Gerçekten doğrulanarak elde edilen “normal” değer ile yalnızca bir sorunun henüz saptanmadığını gösteren değeri ayırt et.`,
      histTl: `Ay'ı dolanan serbest dönüş yörüngesi seçildi. PC+2 ateşlemesi dönüşü kısalttı.`
    },
    {
      clock: `14 Nisan (uçuşun 80. saati)`,
      title: `Gücü Karneye Bağlamak`,
      sit: `Ay modülü Aquarius iki kişiyi yaklaşık iki gün barındırmak için yapıldı. Şimdi üç kişi neredeyse dört gün içinde yaşamak zorunda. Güç de soğutma suyu da yetmekten çok uzak. Komuta modülünün pilleri, Dünya atmosferine giriş için tek güç kaynağı.`,
      rep: [
        { f: `Ay Modülü Sistemleri (TELMU)`, t: `Bu hızla güç, inişten on küsur saat önce tükenecek. Tüketimi ciddi biçimde kısmalıyız.` },
        { f: `Elektrik ve Çevre`, t: `Komuta modülünün pillerinde yedek güç var. Biraz ay modülüne aktarsak da atmosfere giriş için sorun olmaz.`, why: `Komuta modülünün pilleri atmosfere giriş için ancak yetiyordu. Gerçekte tam tersi gerekti: komuta modülünün pillerini ay modülünden yeniden şarj etme prosedürü.` },
        { f: `Sağlık Ekibi`, t: `Kabin fazla soğursa mürettebatın gücü düşer ve muhakemesi zayıflar.` }
      ],
      inv: `Komuta modülünün pillerinde kalanı atmosfere giriş prosedürünün gerektirdiğiyle karşılaştırdın. Neredeyse hiç pay yok.`,
      adv: {
        c: `Mürettebatın gücü ve muhakemesi de birer kaynak. Soğuğun onları fazla yıpratmasına izin veremeyiz.`,
        a: `Eve dönemezlerse başka hiçbir şeyin önemi yok. Hayatta kalmak için gerekmeyen her şeyi kapatın.`,
        d: `Kalan şarjı tüm güç kaynakları arasında dengelersek toplam çalışma süresi en yükseğe çıkar.`
      },
      flawWhy: `Laplace gücü basit bir “miktar” olarak optimize etti. Komuta modülü pillerinin atmosfere girişe ayrılmış olduğu ve yerine konamayacağı kısıtını dışarıda bıraktı.`,
      opt: [
        { l: `Hayati olmayan tüm sistemleri kapat`, d: `Seyrüsefer bilgisayarını ve ısıtıcıları da kapat. Kabin buz gibi olacak ama güç dönüşe kadar yetecek.`,
          ok: `Güç tüketimi normalin yaklaşık beşte birine indi. Kabin sıcaklığı 3°C civarında. Mürettebat titreyerek dayanıyor.`,
          ng: `Güç artık yetecek gibi. Ama soğuk ve uykusuzluk mürettebatı ağır biçimde yıpratıyor.` },
        { l: `Biraz konfor bırakarak güç tasarrufu yap`, d: `Mürettebatın gücünü korumak için ısıtıcıları asgari düzeyde açık bırak.`,
          ok: `Mürettebat iyi durumda kaldı ama güç payı tehlikeli derecede ince.`,
          ng: `Tüketim hesaplanandan yüksek çıktı. Gücün artık inişten önce tükenmesi bekleniyor.`,
          tl: `Bazı ısıtıcılar açık kalıyor ve gücün yetmeyeceği görülüyor.` },
        { l: `Komuta modülü pil gücünü aktar`, d: `Yedek gücü paylaştır ve ay modülüne biraz nefes aldır.`,
          ok: `Ay modülünün artık biraz payı var. Ama atmosfere giriş için yeterli güç kalmadı.`,
          ng: `Komuta modülünün pilleri atmosfere giriş için gereken düzeyin altına düştü. Dönüşün son aşaması tehlikede.`,
          tl: `Komuta modülünün pil gücü başka yere aktarılıyor, atmosfere girişe az güç kalıyor.` }
      ],
      hist: `Görev Kontrol ay modülünün güç tüketimini normalin yaklaşık beşte birine indirdi. Kabin sıcaklığı 3°C civarına düştü ve pencerelerde yoğuşan nem dondu. Mürettebat neredeyse hiç uyuyamadı.`,
      lesson: `Önce yerine konamayacak kaynakları belirle ve onlara dokunma. Diğer tüm ayarlamaları ondan sonra yap.`,
      histTl: `Güç tüketimi yaklaşık beşte bire indirildi. Kabin 3°C civarına düştü.`
    },
    {
      clock: `14 Nisan (uçuşun 85. saati)`,
      title: `Karbondioksit`,
      sit: `Şimdi sorun karbondioksit. Ay modülünün emicisi (lityum hidroksit) yalnızca iki kişiye iki gün yetiyor. Düzey tehlike sınırına yaklaşıyor. Komuta modülünde bol miktarda yedek emici kartuş var. Ama komuta modülünün kartuşları kare, ay modülünün sistemi ise yalnızca yuvarlak olanları alıyor.`,
      rep: [
        { f: `Mürettebat Sistemleri`, t: `Bu hızla karbondioksit yaklaşık bir gün içinde tehlikeli düzeye ulaşacak.` },
        { f: `Mühendislik`, t: `Gemide plastik torbalar, koli bandı, uçuş planının karton kapakları, çoraplar, hortumlar ve benzeri şeyler var.` },
        { f: `Sağlık Ekibinden Bir Üye`, t: `İzin verilen karbondioksit sınırını yükseltmek mürettebatın sağlığına ciddi bir zarar vermez.`, why: `Yüksek karbondioksit düzeyi baş ağrısına, muhakeme bozukluğuna ve kafa karışıklığına yol açar. Hassas el işi ve hesap gerektiren bir dönüşte bu ölümcül olabilirdi.` }
      ],
      inv: `Havacılık ve uzay tıbbı verilerini kontrol ettin. Düzey yükseldikçe baş ağrısı, muhakeme bozukluğu ve bulanık düşünce geliyor. Hassas manevralar yapacak bir mürettebat için fazla tehlikeli.`,
      adv: {
        c: `Gemide ne varsa aynısını yerde toplayın ve bizimkiler nasıl bir şey yapılacağını bulsun.`,
        a: `Sorunun kendisini kısaltmalıyız. Eve dönüş süresini azaltın.`,
        d: `Sağlık ekibinin verilerine göre sınırı yükseltmek az sağlık riski taşıyor. Üstelik uydurma bir çözümün başarısız olma riskini de önlüyor.`
      },
      flawWhy: `Laplace sağlık ekibinden tek bir üyenin sözünü doğrudan hesabına kattı. Onu başka verilerle hiç karşılaştırmadı.`,
      opt: [
        { l: `Gemideki malzemeyle adaptör yaptır`, d: `Aynı malzemeleri yerde topla ve mühendislere kare kartuşun yuvarlak sisteme nasıl bağlanacağını buldur. Adımları telsizle yukarı oku.`,
          ok: `Mühendisler “posta kutusu” denen bir düzenek geliştirdi. Mürettebat adım adım kurunca karbondioksit düzeyi hızla düştü.`,
          ng: `İlk deneme hava kaçağı yüzünden başarısız oldu. Yeniden yapmak zaman aldı ama sonunda işe yaradı.` },
        { l: `Sınırı yükselt, dayanmalarını iste`, d: `Başarısız bir onarımın riskinden kaçın ve mürettebatın yüksek düzeylere katlanmasını sağla.`,
          ok: `Mürettebat dayandı. Ama baş ağrısından yakındılar ve hesap hataları artmaya başladı.`,
          ng: `Mürettebatın muhakemesi gözle görülür biçimde zayıfladı ve bir rota düzeltmesinde hata yapıldı.`,
          tl: `Karbondioksit sınırı yükseltiliyor ve mürettebatın muhakemesi zayıflıyor.` },
        { l: `Plansız ateşlemeyle dönüşü hızlandır`, d: `Emici yetsin diye eve dönüş süresini kısalt.`,
          ok: `Dönüş birkaç saat erkene geldi. Ama fazladan yakıt ve güç harcandı, yörünge rotadan saptı.`,
          ng: `Ateşlemedeki bir hata atmosfere giriş açısını fazla sığlaştırdı. Artık atmosferden sekme riski var.`,
          tl: `Plansız bir ateşleme yapılıyor ve dönüş yörüngesi rotadan sapıyor.` }
      ],
      hist: `Mühendisler yalnızca gemide de bulunan malzemeleri kullanarak kare kartuşları yuvarlak sisteme bağlayan “posta kutusu”nu geliştirdi. Görev Kontrol, onu plastik torba, karton, koli bandı ve çoraplardan kurma adımlarını yaklaşık bir saat boyunca yukarı okudu. Karbondioksit düzeyi düşmeye başladı.`,
      lesson: `Kısıtlarını tam olarak “elde hazır olan” diye tanımladığında çözüm arayışı netleşir. İşin anahtarı, aynı koşulları yerde yeniden kurmaktı.`,
      histTl: `Elde yapılan “posta kutusu” karbondioksiti giderdi`
    },
    {
      clock: `16 Nisan (uçuşun 125. saati)`,
      title: `Donmuş Komuta Modülü`,
      sit: `Atmosfere girişe bir gün var. Buz gibi soğumuş komuta modülü Odyssey yeniden çalıştırılmalı. Uzayda kapatılmış bir komuta modülünü daha önce kimse yeniden başlatmadı. Standart çalıştırma prosedürü, pillerde kalandan fazla güç istiyor. Üstelik cihazların üzerindeki nem kısa devreye yol açabilir.`,
      rep: [
        { f: `Simülatör Ekibi`, t: `Yedek mürettebat üyesi Mattingly yeni bir çalıştırma prosedürünü yerdeki simülatörde deneyebilir. Ama birkaç saat sürer.` },
        { f: `Elektrik ve Çevre`, t: `Yoğuşma yüzünden kısa devre riski var. Ama cihazların çoğu neme karşı korumalı.` },
        { f: `Uçuş Planlama`, t: `Standart prosedürü biraz kırpmak fazlasıyla yeter. Baştan kurmaya gerek yok.`, why: `Standart çalıştırma prosedürü, bol güç olduğu varsayımıyla yazılmıştı. Kesilecek her adım tek tek kontrol edilmedikçe gücün nerede biteceğini kimse bilemezdi.` }
      ],
      inv: `Standart prosedürün her adımının harcadığı gücü topladın. Biraz kırpmak yetmiyor. Piller atmosfere girişten önce tükenirdi.`,
      adv: {
        c: `Mürettebat bitkin. Şimdi dinlensinler, tüm çalıştırmayı en sonda yapsınlar.`,
        a: `Zaman yok. Standart prosedürü kırpmak yeter.`,
        d: `Denenmemiş bir prosedürün başarısızlık olasılığını tahmin edemeyiz. Simülatörde doğrulanmalı.`
      },
      flawWhy: `Minerva mürettebat kaygısını öne koydu ve en büyük riski kaçırdı: bitkin bir mürettebatın, tek şansı olan denenmemiş bir prosedürü uygulaması.`,
      opt: [
        { l: `Simülatörde doğrulanmış prosedür gönder`, d: `Mattingly yeni çalıştırma prosedürünün her adımını yerde dener. Zaman alır ama güç bütçesine sığdığını doğruladıktan sonra yukarı gönderirsin.`,
          ok: `Yeni prosedür güç bütçesinin içinde kaldı. Komuta modülü Odyssey yeniden canlandı ve göstergeleri yine ışıdı.`,
          ng: `Prosedür işe yaradı ama doğrulaması uzun sürdü ve mürettebat hiç dinlenemedi.` },
        { l: `Standart prosedürü kırp, erken başlat`, d: `Gereksiz adımları deneyime güvenerek at ve hemen çalıştır.`,
          ok: `Çalıştırma başarılı oldu. Ama güç neredeyse hiç kalmadı. Atmosfere giriş duaya kalacak.`,
          ng: `Çalıştırmanın ortasında güç yetmedi ve seyrüsefer bilgisayarını ayarlamak çok zorlaştı.`,
          tl: `Komuta modülü kısaltılmış prosedürle çalıştırılıyor. Düşük güç atmosfere girişi riske atıyor.` },
        { l: `Son ana kadar bekle, birden çalıştır`, d: `Mürettebat dinlensin, tam çalıştırmayı atmosfere girişten hemen önce yap.`,
          ok: `Mürettebat biraz dinlendi. Ama prosedürdeki hataları yakalayacak zaman olmadı ve atmosfere giriş sinirleri gerdi.`,
          ng: `Çalıştırma beklenenden uzun sürdü; atmosfere giriş hazırlıkları yetişmeyebilir.`,
          tl: `Komuta modülünü çalıştırma son dakikaya bırakılıyor ve hazırlıklar geri kalıyor.` }
      ],
      hist: `Yedek mürettebat üyesi Ken Mattingly ve diğerleri yeni çalıştırma prosedürünü yerdeki simülatörde adım adım denedi. Prosedür güç bütçesinin içinde kaldı ve komuta modülü güvenle çalıştı. 17 Nisan'da Odyssey Güney Pasifik'e indi ve üç mürettebat üyesi de hayatta kaldı.`,
      lesson: `Zaman azaldıkça doğrulamaya ayrılan süreyi kısmak cazip gelir. Ama yalnızca bir kez şansın olan prosedür, tam da önceden denenmeye en çok değer olandır.`,
      histTl: `Doğrulanmış prosedürle komuta modülü çalıştırıldı. Üçü de sağ olarak Güney Pasifik'e indi.`
    }
  ]
};
