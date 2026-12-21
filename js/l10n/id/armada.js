window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.armada = {
  title: `Armada Spanyol`,
  sub: `Sepuluh Hari di Selat Inggris`,
  year: `Juli 1588`,
  place: `Dari Plymouth, Inggris barat daya, menyusuri Selat Inggris`,
  role: `Laksamana Agung Inggris`,
  roleNote: `Dalam posisi Lord Howard of Effingham (Charles Howard)`,
  meters: [`Kekuatan Armada`, `Keamanan Inggris`, `Nyawa dan Moral Awak`],
  intro: [
    `1588. Raja Felipe II dari Spanyol telah memutuskan untuk menyerbu Inggris.`,
    `Sekitar 130 kapal Armada, membawa kira-kira 30.000 prajurit dan pelaut, sedang bergerak ke utara. Rencananya adalah bergabung dengan pasukan Adipati Parma di Flandria dan menyeberangkannya melintasi Selat Inggris.`,
    `Armada Inggris terdiri atas kapal-kapal perang Ratu Elizabeth I dan kapal-kapal dagang yang dikumpulkan untuk bertempur.`,
    `Anda adalah Lord Howard of Effingham, Laksamana Agung Inggris. Tanggal mengikuti kalender Julian yang dipakai di Inggris pada masa itu.`
  ],
  endings: [
    { title: `Selat Tetap Dikuasai`, text: `Armada tidak pernah lagi mendekati pantai Inggris. Tak satu pun kapal Anda tenggelam, dan tak seorang pun prajurit musuh mendarat di tanah Inggris.` },
    { title: `Pertahanan yang Tipis`, text: `Anda menghentikan invasi. Namun armada Anda babak belur, dan sebagian besar Armada berlayar pergi tanpa cedera. Ketakutan akan serangan berikutnya masih ada.` },
    { title: `Pasukan Menyeberangi Selat`, text: `Keputusan demi keputusan, Anda menyerahkan Selat Inggris kepada musuh. Pasukan Adipati Parma kian mendekati pantai Inggris.` }
  ],
  epilogue: `Dalam sejarah, Armada mencoba pulang dengan memutari Skotlandia dan Irlandia, dan kehilangan banyak kapal akibat badai dan karam. Konon hanya sekitar separuh kapal yang berangkat berhasil kembali ke Spanyol, dan ribuan prajurit serta pelaut tewas. Selain kapal api, Inggris tidak kehilangan satu kapal pun dalam pertempuran. Namun seusai pertempuran, banyak pelaut Inggris meninggal karena penyakit dan kelaparan. Howard konon terus mendesak pemerintah agar memperlakukan anak buahnya dengan lebih baik.`,
  turns: [
    {
      clock: `19 Juli, sore`,
      title: `Di Pelabuhan Plymouth`,
      sit: `Kabar datang bahwa Armada telah muncul di lepas Lizard, Cornwall. Suar dinyalakan satu demi satu di sepanjang pantai. Namun armada utama Inggris berada di dalam pelabuhan Plymouth. Angin bertiup dari barat daya langsung ke arah pelabuhan, dan arus pasang melawan Anda. Jika tetap di sini, musuh bisa mengurung Anda di dalam. Wakil laksamana Anda, Francis Drake, dan para kapten lain menunggu perintah Anda.`,
      rep: [
        { f: `Kapten kapal pengintai`, t: `Armada musuh sangat besar, dan berlayar ke timur dalam formasi yang sangat rapat.` },
        { f: `Pemandu pelabuhan`, t: `Jika malam ini kapal-kapal kita tarik keluar dengan menghela jangkar, kita bisa keluar dari pelabuhan meski melawan angin. Tapi itu kerja yang sangat berat.` },
        { f: `Pengamat pantai`, t: `Musuh langsung menuju Plymouth. Jika kita keluar, armada besar itu akan mengepung kita.`, why: `Armada Spanyol mempertahankan formasinya dan terus berlayar ke timur menyusuri Selat. Bergabung dengan Adipati Parma adalah prioritas utamanya. Seandainya armada Inggris tetap di pelabuhan, ia akan terjebak di bawah angin dan kehilangan kesempatan mengejar musuh dari belakang.` }
      ],
      inv: `Anda meminta pos pengamatan lain memeriksa. Musuh tidak menunjukkan tanda-tanda berbelok ke pelabuhan. Ia mempertahankan formasi dan menuju ke timur.`,
      adv: {
        c: `Jika armada besar itu mengepung kita di luar pelabuhan, kita tidak bisa menang. Kita sebaiknya bertahan di sini dan bertempur bersama meriam pelabuhan.`,
        a: `Kita harus keluar malam ini dan bergerak memutar ke atas angin mereka. Jika kita berada di belakang mereka, kitalah yang menyerang.`,
        d: `Musuh lebih banyak daripada armada utama kita. Bergabung dulu dengan skuadron timur memberi probabilitas kemenangan yang lebih tinggi.`
      },
      flawWhy: `Minerva memercayai laporan pengamat bahwa musuh akan menyerbu ke pelabuhan. Kenyataannya, musuh berlayar ke timur. Bertahan di pelabuhan akan membuat armada kehilangan posisi tempurnya.`,
      opt: [
        { l: `Bertahan di pelabuhan dengan meriam pelabuhan`, d: `Hadapi musuh di dalam teluk, dilindungi meriam pelabuhan.`,
          ok: `Musuh tidak pernah datang. Ia berlayar ke timur dalam formasi, dan armada Anda tertinggal jauh.`,
          ng: `Selagi Anda terjebak di bawah angin di pelabuhan, musuh bergerak jauh ke dalam Selat. Anda tak punya cara untuk menyusul.`,
          tl: `Armada Inggris tetap di Plymouth. Armada Spanyol berlayar ke timur tanpa perlawanan.` },
        { l: `Keluar malam ini dan rebut posisi atas angin`, d: `Tarik kapal-kapal keluar dari pelabuhan sepanjang malam. Berbelok di laut dan muncul di belakang musuh, di atas angin mereka.`,
          ok: `Pada pagi tanggal 21, sebagian besar armada sudah berada di atas angin musuh. Kini armada Andalah yang mengejar.`,
          ng: `Beberapa kapal kesulitan keluar dari pelabuhan. Meski begitu, armada utama berhasil memutar ke belakang musuh.` },
        { l: `Mundur ke timur dan bergabung dengan skuadron lain`, d: `Bergabunglah dengan skuadron yang menjaga Selat Dover, lalu bertempur dengan kekuatan penuh.`,
          ok: `Kekuatan Anda kini lengkap. Namun Anda telah menyerahkan separuh barat Selat kepada musuh.`,
          ng: `Karena bergegas ke timur, Anda malah berada di depan musuh. Mereka merebut angin dari Anda, dan posisi tempur Anda jadi buruk.`,
          tl: `Armada Inggris mundur ke timur. Armada Spanyol bergerak bebas di Selat bagian barat.` }
      ],
      hist: `Kapal-kapal Howard dan Drake ditarik keluar dari pelabuhan sepanjang malam tanggal 19 hingga keesokan harinya. Dengan memutar lebar di laut, mereka sudah berada di atas angin musuh pada pagi tanggal 21. Sebuah kisah terkenal menyebut bahwa ketika musuh terlihat, Drake menyelesaikan permainan bowls-nya dulu sebelum berlayar. Namun kisah itu baru menyebar di kemudian hari, dan tak ada yang tahu apakah itu benar.`,
      lesson: `Saat mendengar apa yang dilakukan musuh, pikirkan apa artinya bagi posisi Anda sendiri. Memilih bermain aman bisa berarti melepaskan medan yang Anda butuhkan untuk bertempur.`,
      histTl: `Ditarik keluar pelabuhan semalaman dan merebut posisi atas angin`
    },
    {
      clock: `23 Juli, di lepas Portland Bill`,
      title: `Merapat atau Menjaga Jarak?`,
      sit: `Pertempuran berlangsung di Selat sejak tanggal 21. Musuh tidak mau melepas formasinya yang rapat seperti bulan sabit. Kapal-kapal besar Spanyol menjulang tinggi di atas air dan membawa banyak prajurit. Jika sampai terjadi pertarungan kait-mengait dan naik ke kapal, mereka unggul. Kapal Anda lebih kecil dan lebih cepat, serta bisa menembakkan meriam dari jauh. Namun dari jarak jauh, meriam Anda belum cukup merusak untuk menenggelamkan apa pun. Amunisi pun mulai menipis.`,
      rep: [
        { f: `Kepala juru meriam`, t: `Dari jarak ini peluru kita sampai, tapi tak bisa menembus lambung setebal itu. Kita harus lebih dekat agar berhasil.` },
        { f: `Salah satu anak buah Drake`, t: `Dari malam tanggal 21 hingga pagi berikutnya, kami merebut Rosario, kapal besar Spanyol yang tertinggal dari barisan. Mesiu yang dibawanya juga kami dapatkan.` },
        { f: `Kapten regu penyerbu`, t: `Kapal-kapal Spanyol lamban, dan prajuritnya lemah karena mabuk laut. Naiki kapal mereka, dan mereka jadi rampasan yang mudah.`, why: `Kapal-kapal besar Spanyol membawa banyak prajurit yang terbiasa bertempur di darat. Menyerbu naik ke kapal justru jenis pertempuran yang paling dikuasai Spanyol.` }
      ],
      inv: `Anda menginterogasi awak Rosario yang tertawan. Mereka bilang setiap kapal besar membawa ratusan prajurit. Dalam pertarungan di atas kapal, Anda akan dirugikan.`,
      adv: {
        c: `Amunisi kita hampir habis. Mari mundur dulu dan menunggu pasokan sebelum bertempur lagi.`,
        a: `Musuh lemah. Merapat sekarang juga, naiki kapal mereka, dan rebut kapal benderanya.`,
        d: `Menjaga jarak meminimalkan kerugian yang diperkirakan. Jika kita hanya membidik kapal yang keluar dari barisan, jumlah mereka bisa kita kurangi sedikit demi sedikit.`
      },
      flawWhy: `Ares menelan mentah-mentah laporan bahwa “prajurit mereka lemah”. Di geladak kapal Spanyol, kerumunan prajurit sudah menunggu pertarungan di atas kapal.`,
      opt: [
        { l: `Merapat cepat dan serbu naik`, d: `Kaitkan kapal dan serbu naik untuk merebut kapal-kapal besar musuh.`,
          ok: `Anda merebut satu kapal, tetapi banyak awak penyerbu tewas atau terluka. Anda belajar dengan cara pahit betapa banyak prajurit mereka.`,
          ng: `Prajurit musuh balik menyerbu ke kapal Anda. Kapal itu direbut.`,
          tl: `Armada Inggris mencoba menyerbu naik dan kehilangan kapal ke tangan Spanyol.` },
        { l: `Jaga jarak dan buru kapal yang tercecer`, d: `Manfaatkan kecepatan untuk tetap di luar jangkauan, dan pusatkan tembakan pada kapal yang keluar dari barisan.`,
          ok: `Anda tidak menderita kerugian berarti. Formasi musuh bertahan, tetapi invasi mulai melambat.`,
          ng: `Formasi musuh kokoh, dan meriam Anda nyaris tak berdampak. Amunisi Anda makin menipis.` },
        { l: `Mundur dan tunggu amunisi`, d: `Hentikan pertempuran dan tunggu mesiu serta peluru tiba dari darat.`,
          ok: `Amunisi Anda terisi kembali. Namun sementara itu, musuh sudah bergerak jauh menyusuri Selat.`,
          ng: `Pasokan terlambat, dan Anda nyaris kehilangan jejak musuh. Ketakutan menyebar bahwa mereka akan mendarat di lepas Pulau Wight.`,
          tl: `Armada Inggris menghentikan pengejaran. Armada Spanyol mencapai Pulau Wight tanpa perlawanan.` }
      ],
      hist: `Armada Inggris bertempur di lepas Plymouth pada tanggal 21, di lepas Portland Bill pada tanggal 23, dan di lepas Pulau Wight pada tanggal 25. Ia terus bertempur dari jarak jauh dengan meriamnya. Ia tidak bisa menenggelamkan kapal-kapal besar musuh, tetapi terus menekan formasi mereka. Pada malam tanggal 21, Drake, yang seharusnya memimpin pengejaran, meninggalkan posnya, dan keesokan paginya ia merebut Rosario yang tertinggal.`,
      lesson: `Jangan bertempur di medan yang paling dikuasai lawan. Pertahankan jarak tempat keunggulan Anda sendiri berfungsi.`,
      histTl: `Terus menekan musuh dengan tembakan meriam jarak jauh`
    },
    {
      clock: `28 Juli, malam, di lepas Calais`,
      title: `Kapal Api`,
      sit: `Pada tanggal 27, Armada membuang sauh di lepas Calais, Prancis. Tampaknya mereka menunggu pasukan Adipati Parma di sana. Jika pasukan Parma selesai naik kapal dan berlayar, mereka akan menyeberangi Selat. Armada musuh berlabuh dan berdesakan rapat. Malam ini angin dan arus mengalir dari posisi Anda ke arah musuh.`,
      rep: [
        { f: `Drake`, t: `Isi beberapa kapal usang dengan bahan mudah terbakar, nyalakan, dan biarkan hanyut ke arah mereka. Saya akan menyerahkan salah satu kapal saya sendiri.` },
        { f: `Kabar dari Belanda`, t: `Sekelompok perahu kecil Belanda mengawasi perairan dangkal Flandria dan menutup jalan keluar bagi kapal-kapal Parma.` },
        { f: `Seorang mata-mata`, t: `Armada Spanyol telah menyiagakan perahu-perahu kecil untuk menghadapi kapal api. Setiap kapal api akan ditarik menjauh. Mengirimnya sia-sia.`, why: `Spanyol memang mencoba menarik sebagian kapal api dengan perahu kecil, tetapi tidak bisa menghentikan semuanya. Yang lebih penting, armada itu begitu takut pada kapal api sehingga kapal-kapal memutus tali jangkarnya dan tercerai-berai. Kekuatan sejati kapal api bukan terletak pada membakar kapal, melainkan pada memecah formasi.` }
      ],
      inv: `Anda mengirim perahu kecil untuk mengamati musuh. Mereka memang punya perahu penjaga, tetapi tidak banyak. Ada pula kabar bahwa, karena teringat kapal-kapal yang meledak di Antwerpen beberapa tahun lalu, prajurit Spanyol sangat takut pada kapal api.`,
      adv: {
        c: `Kapal api tidak membahayakan satu pun anak buah kita. Jangan sia-siakan angin malam ini.`,
        a: `Mereka sedang berlabuh. Sekaranglah saatnya menyerbu dengan semua kapal dan menuntaskannya di sini.`,
        d: `Menurut mata-mata itu, probabilitas kapal api mencapai musuh rendah. Kita akan rugi lebih banyak dengan membakar kapal sendiri. Mengawasi Parma adalah langkah yang rasional.`
      },
      flawWhy: `Laplace hanya menghitung peluang kapal api membakar kapal musuh. Ia tidak memperhitungkan efek musuh yang begitu takut sampai meninggalkan jangkarnya dan memecah formasi.`,
      opt: [
        { l: `Kirim kapal api malam ini`, d: `Isi sekitar delapan kapal dengan bahan mudah terbakar dan mesiu, bakar, lalu biarkan angin dan arus membawanya ke musuh.`,
          ok: `Saat kapal-kapal api yang menyala mendekat, armada musuh memutus tali jangkar dan melarikan diri. Dalam satu malam, formasi rapat itu buyar.`,
          ng: `Sebagian kapal api berhasil ditarik menjauh. Meski begitu, armada musuh kacau balau dan formasinya pecah.` },
        { l: `Serbu musuh yang berlabuh dengan semua kapal`, d: `Serang musuh selagi mereka berdesakan dan tak bisa bermanuver.`,
          ok: `Anda merusak beberapa kapal, tetapi meriam musuh yang terpusat juga menimbulkan kerugian besar bagi Anda.`,
          ng: `Kapal-kapal yang menyerbu dikepung kapal-kapal besar musuh dan diserbu naik.`,
          tl: `Armada Inggris menyerbu musuh di lepas Calais dan menderita kerugian besar.` },
        { l: `Tahan kapal api dan awasi Parma`, d: `Jangan bakar kapal apa pun. Tunggu musuh bergerak.`,
          ok: `Pasukan Parma tidak keluar. Namun di lepas Calais, armada musuh menyusun kembali barisannya.`,
          ng: `Armada musuh mempertahankan formasinya dan terus bersiap menyambut pasukan Parma.`,
          tl: `Kapal api tidak dikirim, dan Armada Spanyol mempertahankan formasinya di lepas Calais.` }
      ],
      hist: `Pada malam tanggal 28, armada Inggris mengirim delapan kapal api. Drake konon menyerahkan salah satu kapalnya sendiri. Spanyol mencoba menarik sebagian menjauh, tetapi banyak kapal memutus tali jangkar dan kabur ke laut lepas, sehingga armada tercerai-berai. Pasukan Parma diperkirakan saat itu masih belum siap berlayar.`,
      lesson: `Jangan menilai suatu alat hanya dari kerusakan langsung yang ditimbulkannya. Memancing ketakutan dan kekacauan di pihak lawan bisa menjadi efek terbesarnya.`,
      histTl: `Serangan kapal api di lepas Calais memecah formasi Armada`
    },
    {
      clock: `29 Juli, fajar`,
      title: `Galeas yang Kandas`,
      sit: `Malam kapal api telah berlalu. Armada musuh yang tercerai-berai sedang berusaha berkumpul kembali di lepas Gravelines. Jika menyerang sekarang, Anda bisa memukul mereka sebelum formasi terbentuk lagi. Sementara itu, di depan pelabuhan Calais, galeas musuh San Lorenzo kehilangan kemudinya dan kandas di perairan dangkal. Kapal itu besar, memiliki dayung besar sekaligus layar, dan konon membawa banyak prajurit serta uang. Kapal itulah yang paling dekat dengan kapal bendera Anda, Ark Royal.`,
      rep: [
        { f: `Pengintai`, t: `Armada utama musuh menuju timur laut ke arah Gravelines. Mereka belum menyusun formasi lagi.` },
        { f: `Kepala juru meriam`, t: `Amunisi kita menipis. Ada batas seberapa banyak kita bisa menembak.` },
        { f: `Seorang perwira di kapal bendera`, t: `Rebut galeas itu, dan Anda merobohkan salah satu pilar armada mereka. Sisanya akan patah semangat. Tak perlu mengejar armada utama.`, why: `San Lorenzo sudah kandas dan tidak lagi ikut bertempur. Merebutnya tidak berdampak apa pun pada armada utama musuh. Satu-satunya kesempatan memukul armada itu sebelum formasinya pulih adalah pagi ini.` }
      ],
      inv: `Anda meminta perahu kecil memeriksa galeas itu. Kapal itu miring parah dan tak bisa bergerak. Direbut atau tidak, ia tak akan pernah kembali ke pertempuran.`,
      adv: {
        c: `Kapal yang kandas adalah rampasan yang pasti. Lebih baik keuntungan pasti di depan mata daripada mengejar musuh yang tercerai-berai.`,
        a: `Serahkan galeas itu pada perahu kecil dan kerahkan semua kapal, termasuk kapal bendera, untuk mengejar armada utama. Pagi ini satu-satunya kesempatan kita.`,
        d: `Berdasarkan sisa amunisi kita, pengejaran hanya akan menenggelamkan sedikit kapal. Kita sebaiknya mengisi pasokan dulu.`
      },
      flawWhy: `Minerva mendahulukan “keuntungan pasti”. Merebut kapal yang sudah tak bisa bergerak tidak akan mengubah hasil akhir. Bahaya sebenarnya adalah armada utama musuh yang menyusun formasi kembali.`,
      opt: [
        { l: `Pimpin skuadron kapal bendera merebut galeas`, d: `Serahkan pengejaran armada utama kepada Drake dan yang lain, lalu pimpin skuadron kapal bendera Anda merebut San Lorenzo.`,
          ok: `Anda merebut galeas itu. Sementara itu, Drake dan yang lain menyusul armada utama musuh di lepas Gravelines, dan pertempuran meriam sengit pun pecah. Anda baru bergabung beberapa jam setelah pertempuran dimulai.`,
          ng: `Merebut galeas memakan waktu lebih lama dari perkiraan dan memicu masalah dengan meriam Prancis di darat. Anda tiba sangat terlambat di pertempuran utama.` },
        { l: `Serahkan galeas pada perahu kecil, kejar armada utama`, d: `Suruh beberapa perahu kecil mengawasi kapal yang tak bisa bergerak itu. Pimpin semua kapal, termasuk skuadron Anda sendiri, menghadapi musuh di lepas Gravelines.`,
          ok: `Seluruh armada menghantam musuh yang sedang berusaha menyusun formasi. Makin banyak kapal musuh yang terdorong ke perairan dangkal.`,
          ng: `Seluruh armada mengejar, tetapi amunisi cepat habis. Meski begitu, Anda menimbulkan kerusakan berat pada musuh.`,
          tl: `Kapal bendera Howard ikut mengejar sejak awal, dan kerugian Spanyol di Gravelines bertambah.` },
        { l: `Hentikan pengejaran dan tunggu pasokan`, d: `Jangan bertempur saat amunisi menipis. Isi pasokan dulu, baru mengejar.`,
          ok: `Pasokan tiba. Namun armada musuh telah menyusun formasi lagi dan kembali siap menunggu pasukan Parma.`,
          ng: `Selagi Anda menunggu pasokan, musuh membangun kembali formasinya. Formasi yang susah payah Anda pecahkan kini utuh lagi.`,
          tl: `Tidak ada pengejaran di Gravelines. Armada Spanyol membangun kembali formasinya.` }
      ],
      hist: `Howard lebih dulu menyerang San Lorenzo dengan skuadron kapal benderanya dan merebutnya. Sementara itu, Drake dan yang lain menyusul armada utama musuh di lepas Gravelines dan menembakinya dari jarak dekat. Howard bergabung dalam pertempuran beberapa jam kemudian. Beberapa kapal musuh tenggelam atau terdampar, tetapi cuaca memburuk menjelang petang dan pertempuran berhenti. Keputusannya menghabiskan waktu untuk galeas itu kemudian dikritik.`,
      lesson: `Rampasan pasti di depan mata memang menggoda. Tetapi tanyakan apakah itu menentukan hasil akhir. Momen yang menentukan biasanya singkat.`,
      histTl: `Merebut galeas lebih dulu, lalu bergabung dalam Pertempuran Gravelines`
    },
    {
      clock: `2 Agustus, Laut Utara`,
      title: `Kejar atau Kembali?`,
      sit: `Setelah Gravelines, angin berubah arah, dan Armada, yang nyaris terdorong ke perairan dangkal, lolos ke utara. Anda terus mengejar melintasi Laut Utara dan kini berada di sekitar lepas Firth of Forth, Skotlandia. Musuh tidak menunjukkan tanda-tanda kembali ke Selat dan terus bergerak ke utara. Amunisi Anda hampir habis, dan makanan serta air kurang. Penyakit mulai menyebar di kapal-kapal. Pasukan Adipati Parma masih berada di Flandria.`,
      rep: [
        { f: `Juru perbekalan`, t: `Makanan kita hanya cukup untuk beberapa hari. Birnya mulai basi.` },
        { f: `Dokter kapal`, t: `Makin banyak pelaut yang terserang demam dan disentri. Kalau begini terus, kita akan kehilangan orang sebelum sempat bertempur.` },
        { f: `Seorang kapten muda`, t: `Musuh sudah tamat. Kejar beberapa hari lagi, dan kita bisa menenggelamkan semuanya sampai yang terakhir.`, why: `Armada Inggris nyaris tak punya amunisi lagi. Kalaupun berhasil menyusul, ia tak punya daya untuk menenggelamkan kapal-kapal besar. Sebagian besar kapal musuh masih bisa bertempur, dan pengejaran yang lebih lama berisiko membuat kelaparan dan penyakit justru melumpuhkan armada Inggris lebih dulu.` }
      ],
      inv: `Anda meminta setiap kapal menghitung amunisi dan makanannya. Hampir tak ada kapal yang masih punya cukup mesiu untuk pertempuran sungguhan. Musuh terus berlayar ke utara.`,
      adv: {
        c: `Musuh tidak menunjukkan tanda-tanda kembali ke Selat. Mari hentikan pengejaran, kembali ke pelabuhan, istirahatkan awak, dan bersiap menghadapi Parma.`,
        a: `Musuh sudah tamat. Beberapa hari lagi pengejaran, dan kita bisa menenggelamkan sisanya.`,
        d: `Kekurangan ini bisa diatasi dengan pasokan. Isi pasokan, dan kita bisa terus mengejar. Tempat terdekat adalah pelabuhan Skotlandia.`
      },
      flawWhy: `Ares memercayai kapten muda yang bilang musuh sudah tamat. Armada yang sebenarnya kehabisan tenaga adalah armada Anda sendiri, yang kekurangan amunisi dan makanan.`,
      opt: [
        { l: `Kumpulkan sisa amunisi dan terus kejar`, d: `Kejar beberapa hari lagi dan tenggelamkan yang tersisa.`,
          ok: `Anda menyusul beberapa kapal, tetapi tak punya peluru untuk ditembakkan. Sementara itu, makin banyak awak jatuh sakit.`,
          ng: `Makanan habis dan penyakit menyebar ke seluruh armada. Armada terseok-seok masuk pelabuhan tanpa daya tempur.`,
          tl: `Armada Inggris terus mengejar di Laut Utara dan terkuras oleh penyakit dan kelaparan.` },
        { l: `Hentikan pengejaran dan kembali ke pelabuhan`, d: `Akhiri pengejaran di lepas Firth of Forth dan berbelok ke selatan. Bangun kembali armada untuk berjaga jika Parma bergerak.`,
          ok: `Armada berbelok ke selatan. Armada Spanyol berlayar memutari utara Skotlandia dan tak pernah kembali ke Selat.`,
          ng: `Armada berhasil pulang, tetapi banyak pelaut jatuh sakit di pelabuhan. Makanan dan gaji untuk awak lambat datang.` },
        { l: `Isi pasokan di pelabuhan Skotlandia dan terus kejar`, d: `Singgah di pelabuhan Skotlandia untuk makanan dan air, benahi armada, lalu kejar musuh.`,
          ok: `Anda mendapat air dan makanan. Namun sementara itu musuh sudah jauh, dan Selat di selatan hanya dijaga tipis.`,
          ng: `Raja Skotlandia tidak memberi jawaban jelas, dan pasokan tak kunjung datang. Makin banyak awak jatuh sakit, dan Anda berada jauh dari Selat.`,
          tl: `Armada Inggris mencoba mengisi pasokan di Skotlandia dan membiarkan Selat tak terjaga untuk waktu lama.` }
      ],
      hist: `Sekitar 2 Agustus, Howard menghentikan pengejaran di lepas Firth of Forth dan berbelok ke selatan. Armada Spanyol menempuh pelayaran panjang memutari Skotlandia dan Irlandia untuk pulang, dan banyak kapal hilang akibat badai dan karam di sepanjang jalan. Sekitar 9 Agustus, Ratu Elizabeth I konon berpidato di hadapan pasukannya di Tilbury: “Aku tahu tubuhku adalah tubuh perempuan yang lemah dan rapuh; tetapi aku memiliki hati dan keberanian seorang raja, dan raja Inggris pula.”`,
      lesson: `Saat kemenangan sudah terlihat, hitung kelemahan Anda sendiri. Mengetahui kapan menghentikan pengejaran juga tugas seorang panglima.`,
      histTl: `Menghentikan pengejaran di lepas Firth of Forth dan berbelok ke selatan`
    }
  ]
};
