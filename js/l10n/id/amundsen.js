window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.amundsen = {
  title: `Perlombaan ke Kutub Selatan`,
  sub: `Dengan kereta luncur anjing ke kutub`,
  year: `1910 sampai 1912`,
  place: `Framheim, Teluk Paus, Lapisan Es Ross, Antarktika`,
  role: `Pemimpin ekspedisi Antarktika`,
  roleNote: `Di posisi Roald Amundsen`,
  meters: [`Nyawa Regu`, `Anjing dan Perbekalan`, `Jalan ke Kutub`],
  intro: [
    `1909. Penjelajah Amerika mengumumkan, satu demi satu, bahwa mereka telah mencapai Kutub Utara.`,
    `Penjelajah Norwegia Amundsen sudah bersiap membidik Kutub Utara dengan Fram, kapal pinjaman dari Fridtjof Nansen.`,
    `Jika Kutub Utara tak lagi bisa menjadi “yang pertama,” tujuan besar yang tersisa hanya Kutub Selatan. Ekspedisi Britania pimpinan Robert Falcon Scott juga akan segera berangkat ke sana.`,
    `Anda adalah pemimpin ekspedisi. Fram telah meninggalkan Norwegia dan berlayar ke selatan.`
  ],
  endings: [
    { title: `Sampai di Kutub, Semua Pulang`, text: `Lima orang berdiri di Kutub Selatan, dan semuanya berhasil kembali ke Framheim. Perencanaan cermat menjaga mereka tetap hidup di benua terdingin.` },
    { title: `Kedatangan yang Mahal`, text: `Anda mencapai kutub. Namun persatuan regu dan banyak perbekalan hilang, dan tersisa kenangan pahit.` },
    { title: `Mimpi yang Hilang di Es`, text: `Regu tak pernah mencapai kutub dan terpaksa berbalik menembus dingin yang menggigit.` }
  ],
  epilogue: `Dalam sejarah, Amundsen dan empat rekannya mencapai Kutub Selatan pada 14 Desember 1911, manusia pertama yang melakukannya. Setelah perjalanan sekitar tiga bulan, kelimanya kembali ke Framheim pada 25 Januari 1912. Regu Scott yang berlima mencapai kutub pada 17 Januari 1912 dan menemukan bendera serta tenda Norwegia. Kelimanya meninggal dalam perjalanan pulang, dan jasad mereka ditemukan pada November tahun itu. Scott terus menulis buku hariannya sampai hari-hari terakhirnya.`,
  turns: [
    {
      clock: `September 1910, Madeira`,
      title: `Mengungkap Tujuan`,
      sit: `Fram singgah di Madeira di Atlantik. Sebagian besar awak yakin mereka menuju Arktika. Namun Anda diam-diam memutuskan menuju Kutub Selatan. Hanya segelintir orang yang tahu rencana itu. Dana yang dikumpulkan untuk ekspedisi Arktika dan kapal pinjaman dari Nansen dimaksudkan untuk Arktika. Di Antarktika, ekspedisi Britania pimpinan Scott sudah lebih maju persiapannya.`,
      rep: [
        { f: `Wakil Pemimpin`, t: `Jika kita terus ke selatan, cepat atau lambat awak akan menyadarinya. Jika terus disembunyikan, kita tak bisa menjaga kepercayaan mereka di atas es.` },
        { f: `Seorang Awak`, t: `Jangan katakan apa pun kepada Scott. Kalau ia tidak tahu, ia tak akan terburu-buru.`, why: `Mengejar tujuan yang sama tanpa memberi tahu pihak lain kelak akan dikecam sebagai serangan diam-diam. Kabar bahwa Fram menuju selatan pasti akhirnya tersiar.` },
        { f: `Penghubung di Norwegia`, t: `Banyak orang yang menyumbang dana yakin ini rencana ke Arktika.` }
      ],
      inv: `Anda memeriksa rencana perbekalan dan pelabuhan. Menuju selatan berarti singgah di pelabuhan Australia atau Selandia Baru, tempat kabar akan bocor. Tak ada cara menyembunyikannya.`,
      adv: {
        c: `Janji kita kepada penyandang dana adalah Arktika. Sebaiknya kita beri tahu Norwegia dulu dan minta izin sebelum meneruskan.`,
        a: `Katakan kepada seluruh awak di sini juga, dan beri tahu Scott. Mari bersaing terang-terangan.`,
        d: `Makin sedikit yang kita ungkap, makin lambat pihak lawan bereaksi. Tidak memberi tahu Scott menaikkan peluang kita tiba lebih dulu.`
      },
      flawWhy: `Laplace hanya menghitung seberapa jauh pesaing akan tertinggal. Ia melewatkan kehormatan dan dukungan yang akan hilang jika kelak ini dipandang sebagai serangan diam-diam.`,
      opt: [
        { l: `Beri tahu awak dan kirim telegram ke Scott`, d: `Di Madeira, katakan kepada seluruh awak bahwa Anda menuju Antarktika, dan siapa pun yang ingin pergi boleh pergi. Kirim telegram singkat kepada Scott.`,
          ok: `Semua awak setuju pergi ke Antarktika. Telegramnya hanya mengatakan bahwa Fram sedang menuju Antarktika. Perlombaan kini terbuka.`,
          ng: `Awak setuju, tetapi di tanah air perubahan rencana menuai keheranan dan kritik.` },
        { l: `Lanjutkan tanpa memberi tahu Scott`, d: `Beri tahu hanya awak soal Antarktika, dan rahasiakan dari dunia luar.`,
          ok: `Rencana tetap tersembunyi selagi Anda berlayar ke selatan. Namun Anda cemas akan reaksi begitu terbongkar.`,
          ng: `Rencana bocor di sebuah pelabuhan di perjalanan. Di Britania, teriakan “serangan diam-diam” menyebar.`,
          tl: `Menuju Antarktika tanpa memberi tahu Scott. Kelak dikecam sebagai serangan diam-diam.` },
        { l: `Kembali ke Norwegia untuk minta izin`, d: `Jelaskan perubahan rencana kepada penyandang dana, dapatkan persetujuan mereka, lalu berangkat lagi.`,
          ok: `Sebagian besar penyandang dana setuju. Namun keberangkatan mundur setahun, dan Anda kehilangan satu musim panas Antarktika penuh.`,
          ng: `Penolakan keras atas perubahan rencana membuat sebagian dana ditarik.`,
          tl: `Pulang untuk menjelaskan perubahan rencana. Perjalanan ke Antarktika tertunda setahun.` }
      ],
      hist: `Di Madeira, Amundsen memberi tahu awak bahwa mereka menuju Antarktika. Konon semuanya setuju. Ia mengirim telegram singkat kepada Scott: “Dengan hormat memberi tahu Anda, Fram menuju Antarktika.” Scott menerimanya di Australia.`,
      lesson: `Jujur kepada pesaing juga menjaga kehormatan Anda sendiri. Jika sesuatu tak bisa disembunyikan, jadilah yang pertama mengungkapnya.`,
      histTl: `Memberi tahu awak soal Antarktika dan mengirim telegram kepada Scott`
    },
    {
      clock: `Januari 1911, Teluk Paus`,
      title: `Anjing atau Kuda Poni?`,
      sit: `Fram tiba di Teluk Paus di Lapisan Es Ross. Di sini Anda akan membangun pangkalan musim dingin, Framheim. Kutub berjarak lebih dari 1.300 km. Cara Anda mengangkut muatan akan menentukan segalanya. Kapal membawa sekitar 100 anjing Greenland. Regu Scott dilaporkan merencanakan campuran kuda poni, kereta luncur bermotor, dan anjing, dengan orang-orang menarik sendiri kereta luncur di tahap akhir. Sebelum musim dingin, Anda juga perlu menempatkan depot perbekalan di sepanjang rute ke kutub.`,
      rep: [
        { f: `Pawang Anjing`, t: `Anjing bisa berlari jauh dengan sedikit makanan. Anjing yang melemah juga bisa menjadi makanan bagi anjing lain dan orang.` },
        { f: `Seorang Awak`, t: `Anjing tak sanggup menempuh jarak jauh di lapisan es. Kuda poni, seperti yang dipakai orang Britania, bisa menarik muatan lebih berat.`, why: `Kuda poni berkeringat dan menderita dalam dingin dan salju. Pakannya juga harus diangkut. Dalam ekspedisi Jalur Barat Laut, Amundsen telah belajar memakai kereta anjing dari suku-suku di ujung utara.` },
        { f: `Juru Ukur`, t: `Jika tiap depot ditandai dengan deretan bendera yang membentang beberapa kilometer ke kedua sisi, kita bisa menemukannya sekalipun sedikit menyimpang dari jalur.` }
      ],
      inv: `Anda menelaah ulang catatan dari Arktika. Anjing tidak kedinginan di salju dan butuh sedikit makanan. Kuda poni lemah dalam dingin dan salju dalam.`,
      adv: {
        c: `Rencana menjadikan anjing makanan memang berat, tetapi itu demi melindungi nyawa manusia. Susun rencana berdasarkan angka.`,
        a: `Kejar kecepatan dengan anjing dan ski. Kita harus menempatkan depot sejauh mungkin ke selatan sebelum musim dingin.`,
        d: `Dari berat yang diangkut per hewan, kuda poni jauh mengungguli anjing. Memakai poni memaksimalkan muatan.`
      },
      flawWhy: `Laplace hanya membandingkan berapa berat yang bisa ditarik satu hewan. Ia melewatkan daya tahan terhadap dingin dan berat pakan.`,
      opt: [
        { l: `Pakai kereta anjing dan ski, anjing jadi pangan`, d: `Angkut muatan dengan kereta anjing sementara orang meluncur dengan ski. Saat muatan makin ringan, kurangi jumlah anjing dan jadikan makanan. Tempatkan depot sebelum musim dingin.`,
          ok: `Menjelang musim gugur, depot sudah ditempatkan dari 80 hingga 82 derajat lintang selatan. Deretan bendera akan menandai jalan pulang.`,
          ng: `Beberapa anjing melemah saat menempatkan depot. Meski begitu, depot sudah terpasang.` },
        { l: `Pakai kuda poni dan kereta luncur bermotor`, d: `Angkut muatan berat sekali jalan, dengan anjing sebagai pendukung.`,
          ok: `Kuda poni menarik muatan berat. Namun mereka mulai melemah dalam dingin, dan beban jerami terasa berat.`,
          ng: `Kuda poni melemah satu demi satu dalam dingin, dan kereta bermotor rusak. Muatan tertinggal di lapisan es.`,
          tl: `Berangkat dengan poni dan kereta bermotor. Poni melemah dalam dingin, dan muatan tak bisa dipindahkan.` },
        { l: `Suruh orang menarik kereta luncur`, d: `Andalkan tenaga sendiri, bukan hewan.`,
          ok: `Regu maju sedikit demi sedikit. Namun orang-orang sangat terkuras.`,
          ng: `Menarik kereta berat hari demi hari, orang-orang nyaris ambruk karena lapar dan radang beku.`,
          tl: `Orang menarik sendiri kereta luncur dan kehabisan tenaga.` }
      ],
      hist: `Amundsen merencanakan bepergian dengan kereta anjing dan ski. Sejak awal, ia memperhitungkan akan mengurangi jumlah anjing seiring muatan makin ringan dan menjadikannya makanan. Sebelum musim dingin, ia menempatkan depot dari 80 hingga 82 derajat lintang selatan dan menandainya dengan deretan bendera.`,
      lesson: `Saat memilih alat, lihat apa yang berhasil di lingkungan nyata, bukan kinerja di atas kertas. Pengetahuan orang yang mengenal medan bisa mengalahkan angka.`,
      histTl: `Memilih kereta anjing dan ski, serta menempatkan depot hingga 82 derajat selatan`
    },
    {
      clock: `Awal September 1911`,
      title: `Waktunya Berangkat`,
      sit: `Musim dingin panjang segera berakhir. Musim semi Antarktika masih muda, dan pada sebagian hari suhu turun hingga sekitar minus 50 derajat Celsius. Anda tak bisa berhenti memikirkan kereta bermotor Scott. Anda tak ingin kalah. Anjing-anjing sudah mengumpulkan tenaga sepanjang musim dingin. Sebagian orang mengatakan masih terlalu dini.`,
      rep: [
        { f: `Pengamat Cuaca`, t: `Beberapa hari terakhir sedikit menghangat. Namun awal musim semi sering mendadak dingin lagi.` },
        { f: `Seorang Awak`, t: `Sekarang sudah lebih hangat. Musim semi sudah tiba. Jika berangkat sekarang, kita pasti mengalahkan Scott.`, why: `Masa hangat itu hanya sementara. Beberapa hari setelah berangkat, dingin kembali, di bawah minus 50 derajat, dan anjing maupun orang terkena radang beku.` },
        { f: `Johansen`, t: `Anjing maupun orang tak bisa berjalan jauh dalam dingin ini. Sebaiknya tunggu sedikit lagi.` }
      ],
      inv: `Anda menelaah catatan suhu selama musim dingin. Dalam banyak tahun, masa hangat pada waktu ini segera disusul dingin yang ekstrem.`,
      adv: {
        c: `Kita tak bisa mengubah apa yang dilakukan Scott. Yang bisa kita ubah adalah kesiapan kita sendiri. Tunggu sampai dingin mereda.`,
        a: `Cuaca menghangat. Kita harus berangkat sekarang, sebelum kereta bermotor mendahului kita.`,
        d: `Daripada mengirim semua orang, lebih efisien mengirim regu kecil lebih dulu untuk memeriksa cuaca.`
      },
      flawWhy: `Ares hanya takut dikalahkan Scott. Ia mengira masa hangat singkat sebagai datangnya musim semi dan mengabaikan bahaya dingin yang kembali.`,
      opt: [
        { l: `Berangkat sekarang dengan delapan orang`, d: `Karena sudah hangat, seluruh regu menuju kutub.`,
          ok: `Tak lama setelah berangkat, dingin kembali. Anjing dan orang terkena radang beku, dan Anda meninggalkan muatan di depot 80 derajat lalu berbalik.`,
          ng: `Beberapa anjing ambruk karena dingin. Dalam perjalanan pulang barisan terpecah, dan orang-orang tiba di pangkalan berkelompok-kelompok.` },
        { l: `Tunggu sampai dingin mereda`, d: `Tunggu hingga Oktober, saat musim semi benar-benar tiba, dan jaga tenaga anjing serta orang.`,
          ok: `Pada Oktober, dingin mereda. Anjing dan orang dalam kondisi prima saat tiba waktu berangkat.`,
          ng: `Selagi menunggu, kecemasan soal Scott membuat regu tegang. Meski begitu, semuanya sudah siap.`,
          tl: `Menunda keberangkatan hingga Oktober dan menjaga tenaga anjing serta orang.` },
        { l: `Kirim regu kecil untuk memeriksa dulu`, d: `Kirim dua atau tiga orang saja ke depot untuk memeriksa cuaca dan salju.`,
          ok: `Regu pendahulu kembali, tetapi terkena radang beku. Yang mereka pelajari hanyalah bahwa masih terlalu dingin.`,
          ng: `Regu pendahulu kecil terjebak dingin, dan orang yang dikirim menyelamatkan mereka juga terkena radang beku.`,
          tl: `Regu pendahulu kecil terjebak dingin.` }
      ],
      hist: `Amundsen berangkat dengan delapan orang sekitar 8 September 1911. Namun dalam beberapa hari dingin kembali, di bawah minus 50 derajat, dan anjing serta orang terkena radang beku. Regu meninggalkan muatan di depot 80 derajat dan berbalik. Dalam perjalanan ke pangkalan barisan terpecah, dan Johansen serta Prestrud tiba jauh di belakang yang lain.`,
      lesson: `Kecemasan terhadap pesaing membengkokkan penilaian. Sebelum melihat apa yang dilakukan pihak lain, periksa apakah kondisi Anda sendiri sudah siap.`,
      histTl: `Berangkat terlalu dini pada September dan berbalik karena dingin`
    },
    {
      clock: `Pertengahan September 1911, Framheim`,
      title: `Konflik di Dalam Regu`,
      sit: `Regu yang berbalik tiba di pangkalan berkelompok-kelompok. Johansen datang paling akhir, membawa Prestrud yang terkena radang beku, berjam-jam setelah orang pertama tiba. Di depan semua orang, Johansen mengecam keras keberangkatan terlalu dini dan keputusan pemimpin untuk jalan terus meninggalkan yang tertinggal. Johansen penjelajah berpengalaman yang pernah berkelana di Arktika bersama Nansen. Suasana regu terasa berat.`,
      rep: [
        { f: `Seorang Awak`, t: `Johansen ada benarnya. Namun jika wibawa pemimpin runtuh, perjalanan ke kutub tak akan utuh.` },
        { f: `Petugas Medis`, t: `Beberapa orang terkena radang beku. Kita tak bisa berangkat lagi sebelum semua pulih.` },
        { f: `Awak Lain`, t: `Jika kedelapan orang berangkat, tenaga kita banyak dan akan aman. Mulai lagi saja dengan regu apa adanya.`, why: `Makin banyak orang, makin banyak makanan dan anjing yang dibutuhkan. Dengan konflik di dalam regu, penilaian dalam dingin ekstrem tidak akan lagi selaras.` }
      ],
      inv: `Anda menghitung ulang makanan dan jumlah anjing. Regu menuju kutub akan punya lebih banyak kelonggaran jika dipangkas menjadi sekitar lima orang.`,
      adv: {
        c: `Akui kesalahan, dan bicaralah dengan Johansen juga. Lalu bagi menjadi regu kutub dan regu survei terpisah.`,
        a: `Anda perlu menunjukkan wibawa. Keluarkan Johansen dari regu kutub dan beri dia tugas lain.`,
        d: `Makin banyak orang, makin banyak bantuan saat kecelakaan. Membawa kedelapan orang adalah pilihan aman.`
      },
      flawWhy: `Laplace hanya melihat regu yang lebih besar sebagai “aman.” Ia melewatkan tambahan makanan dan anjing yang dibutuhkan, serta bahaya maju dengan konflik yang belum selesai.`,
      opt: [
        { l: `Akui salah, bicarakan, lalu bagi regu`, d: `Akui bahwa keberangkatan dini adalah kesalahan Anda. Dengarkan Johansen juga, lalu pangkas regu kutub menjadi lima dan kirim sisanya menyurvei tanah di timur.`,
          ok: `Regu terbagi, tetapi dengan sedikit dendam. Tim survei berangkat bangga dengan misinya sendiri.`,
          ng: `Pembicaraan berlarut-larut, tetapi akhirnya semua menerima rencana baru.`,
          tl: `Pemimpin mengakui kesalahannya, dan regu ditata ulang setelah bicara terus terang.` },
        { l: `Keluarkan Johansen, ke kutub berlima`, d: `Keluarkan Johansen dari regu kutub dan kirim dia bersama Prestrud dan yang lain menyurvei tanah di timur. Lima orang akan menuju kutub.`,
          ok: `Dengan regu kutub dipangkas menjadi lima, geraknya lebih ringan. Namun Johansen terluka mendalam.`,
          ng: `Regu terbagi, tetapi suasana berat masih menggantung di pangkalan.` },
        { l: `Mulai lagi dengan kedelapan orang`, d: `Biarkan konflik, dan menuju kutub lagi bersama semuanya.`,
          ok: `Regu berangkat lagi. Namun dalam setiap keputusan, pemimpin dan Johansen berselisih.`,
          ng: `Pendapat terbelah di jalan, dan regu ragu-ragu. Makanan dan anjing juga lebih cepat habis.`,
          tl: `Berangkat lagi berdelapan dengan konflik terbuka. Makanan dan anjing lebih cepat menipis.` }
      ],
      hist: `Amundsen mengeluarkan Johansen dari regu kutub. Johansen dikirim bersama Prestrud dan Stubberud menyurvei Tanah Raja Edward VII di timur. Lima orang akan menuju kutub. Perlakuan ini konon meninggalkan rasa sakit hati yang lama antara Johansen dan Amundsen.`,
      lesson: `Nilai sejati pemimpin paling tampak saat ia dikritik. Mengakui kesalahan dan merapatkan tim lebih kuat dalam jangka panjang daripada membungkam orang dengan wibawa.`,
      histTl: `Mengeluarkan Johansen. Lima orang berangkat ke kutub.`
    },
    {
      clock: `Desember 1911`,
      title: `Kutub`,
      sit: `Sekitar 20 Oktober, lima orang berangkat dengan empat kereta luncur dan 52 anjing. Mereka menyeberangi Lapisan Es Ross, mendaki gletser menembus pegunungan, dan mencapai dataran tinggi kutub. Di sana, sesuai rencana, mereka membunuh 24 anjing dan menamai tempat itu “Toko Jagal.” Kini pertengahan Desember, dan menurut perhitungan posisi duga, kutub ada tepat di depan. Namun jika Anda tak bisa menunjukkan bahwa ini benar-benar kutub, klaim Anda bisa diragukan kelak, seperti yang terjadi dengan Kutub Utara.`,
      rep: [
        { f: `Navigator`, t: `Jika tinggi matahari diukur dengan sekstan beberapa kali, galat posisi bisa diperkecil. Jika beberapa orang meluncur ski mengelilingi daerah itu, kita bisa memastikan kutub terkurung di dalamnya.` },
        { f: `Seorang Awak`, t: `Kita tak perlu pengamatan. Perhitungan posisi duga sudah cukup. Kita harus cepat pulang dan memberi tahu dunia.`, why: `Klaim pencapaian Kutub Utara pernah dipertanyakan. Tanpa catatan pengamatan, klaim Kutub Selatan juga bisa diragukan.` },
        { f: `Pawang Anjing`, t: `Anjing yang tersisa dalam kondisi baik. Makanan kita cukup untuk mencapai depot dalam perjalanan pulang.` }
      ],
      inv: `Anda memeriksa sisa makanan dan bahan bakar. Sekalipun setelah beberapa hari pengamatan, masih cukup banyak untuk mencapai depot di perjalanan pulang.`,
      adv: {
        c: `Lakukan pengamatan berulang dan tinggalkan catatan yang kokoh. Kita juga sebaiknya meninggalkan tenda dan surat untuk regu Scott.`,
        a: `Kita sudah mencapai tujuan. Segera berbalik dan sebarkan kabarnya sehari lebih cepat.`,
        d: `Untuk menekan galat sampai seminimal mungkin, kita harus menunggu selama yang dibutuhkan sampai cuaca terbaik, lalu mengamati.`
      },
      flawWhy: `Ares hanya melihat seberapa cepat kabar akan tersebar. Klaim tanpa bukti tak berarti apa-apa jika kelak diragukan.`,
      opt: [
        { l: `Amati berulang, tinggalkan tenda, lalu pulang`, d: `Suruh beberapa orang meluncur ski mengelilingi daerah itu, dan ulangi pengamatan matahari. Dirikan tenda, kibarkan bendera, dan tinggalkan surat untuk Scott. Saat pulang, ikuti bendera penanda.`,
          ok: `Pada 14 Desember, lima orang berdiri di Kutub Selatan. Mereka meninggalkan bendera dan surat di tenda “Polheim,” dan di perjalanan pulang menemukan setiap depot tanpa gagal.`,
          ng: `Pengamatan memakan waktu lebih lama dari rencana. Meski begitu, setiap depot di perjalanan pulang ditemukan.` },
        { l: `Tancapkan bendera di titik duga, lalu pulang`, d: `Lewati pengamatan dan sebarkan kabar secepat mungkin.`,
          ok: `Regu kembali dengan cepat. Namun bukti kedatangan minim, dan muncul keraguan.`,
          ng: `Setelah pulang, tak adanya catatan pengamatan menjadi persoalan. Kedatangan itu sendiri diragukan.`,
          tl: `Melewatkan pengamatan lalu berbalik. Kedatangannya diragukan.` },
        { l: `Tunggu cuaca terbaik`, d: `Tetap di kutub selama yang dibutuhkan untuk menghilangkan semua galat.`,
          ok: `Catatannya sempurna. Namun sisa makanan mulai tampak tipis.`,
          ng: `Cuaca memburuk, dan makanan serta bahan bakar menipis selagi Anda menunggu. Perjalanan pulang menjadi pertarungan melawan lapar.`,
          tl: `Menunggu di kutub berhari-hari, dan makanan serta bahan bakar nyaris habis.` }
      ],
      hist: `Pada 14 Desember 1911, Amundsen dan empat rekannya mencapai Kutub Selatan. Mereka meluncur ski mengelilingi daerah itu dan mengulang pengamatan untuk memastikan posisi. Mereka mengibarkan bendera di tenda “Polheim” dan meninggalkan surat untuk Scott dan untuk Raja Norwegia. Pada 25 Januari 1912, kelimanya kembali bersama ke Framheim. Regu Scott yang berlima, yang mencapai kutub sekitar sebulan kemudian, semuanya meninggal dalam perjalanan pulang.`,
      lesson: `Saat mencapai tujuan adalah saat Anda harus mengamankan bukti dan jalan pulang. Keberhasilan baru lengkap jika Anda kembali hidup-hidup dan kabarnya bisa dipercaya.`,
      histTl: `Mencapai Kutub Selatan pada 14 Desember. Semua kembali ke pangkalan.`
    }
  ]
};
