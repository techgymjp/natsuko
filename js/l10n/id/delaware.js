window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.delaware = {
  title: `Menyeberangi Delaware`,
  sub: `Melintasi Sungai Beku`,
  year: `Desember 1776`,
  place: `Tepi Barat Sungai Delaware, Pennsylvania`,
  role: `Panglima Tertinggi Tentara Kontinental`,
  roleNote: `Di posisi George Washington`,
  meters: [`Keutuhan Pasukan`, `Semangat dan Opini Publik`, `Inisiatif`],
  intro: [
    `Desember 1776. Enam bulan setelah Deklarasi Kemerdekaan, Tentara Kontinental kalah dalam pertempuran demi pertempuran.`,
    `Mereka kehilangan New York, diusir dari New Jersey, dan lolos menyeberangi Sungai Delaware ke Pennsylvania.`,
    `Masa dinas banyak prajurit habis pada 31 Desember. Saat tahun baru tiba, tentara itu sendiri bisa lenyap.`,
    `Anda adalah Panglima Tertinggi Tentara Kontinental. Di seberang sungai, garnisun prajurit Hessia menduduki Trenton.`
  ],
  endings: [
    { title: `Api Kemerdekaan Tetap Menyala`, text: `Satu pukulan menyeberangi sungai beku menyalakan api pada tentara dan rakyat yang nyaris menyerah. Perang berlanjut, tetapi tak ada lagi yang berkata “sudah berakhir”.` },
    { title: `Tentara yang Bertahan`, text: `Tentara selamat melewati musim dingin. Namun kabar kemenangannya kecil, dan kampanye musim semi tampak berat.` },
    { title: `Di Tepi Sungai Beku`, text: `Para prajurit pulang, dan tentara itu layu. Harapan kemerdekaan membeku seperti sungai di musim dingin.` }
  ],
  epilogue: `Dalam sejarah, pada Pertempuran Trenton pagi 26 Desember, Tentara Kontinental menawan sekitar 900 prajurit Hessia. Kerugian Amerika sangat ringan. Pada akhir tahun, Washington menyeberangi sungai lagi, menjanjikan uang hadiah, dan meminta anak buahnya bertahan enam minggu lagi. Banyak yang bertahan. Ia kemudian menang di Assunpink Creek pada 2 Januari 1777 dan di Princeton pada 3 Januari, dan semangat perjuangan kemerdekaan hidup kembali.`,
  turns: [
    {
      clock: `Pertengahan Desember 1776`,
      title: `Ofensif Musim Dingin`,
      sit: `Di tepi Pennsylvania, Tentara Kontinental tinggal beberapa ribu orang yang layak tempur. Musim dingin adalah masa tentara beristirahat. Sebagian besar tentara Inggris sudah masuk markas musim dingin, menyisakan garnisun-garnisun kecil yang tersebar di New Jersey. Di seberang sungai, di Trenton, Kolonel Johann Rall memimpin sekitar 1.500 orang Hessia. Kongres Kontinental telah meninggalkan Philadelphia. Masa dinas prajurit hampir habis.`,
      rep: [
        { f: `Pengintai Milisi`, t: `Milisi New Jersey bertempur kecil-kecilan di sekitar Trenton hampir setiap malam. Orang Hessia selalu siaga dan nyaris tak tidur.` },
        { f: `Ajudan`, t: `Sebagian besar anak buah akan bertahan sampai musim semi sekalipun masa dinasnya habis. Tak perlu terburu-buru.`, why: `Prajurit zaman itu menganggap wajar bahwa mereka akan pulang saat masa dinas berakhir. Mereka tak punya banyak alasan bertahan dalam tentara yang terus kalah. Nyatanya, Washington baru bisa menahan banyak dari mereka dengan menjanjikan uang hadiah pada akhir tahun.` },
        { f: `Perwira Perbekalan`, t: `Sebagian anak buah tidak punya sepatu. Kami juga kekurangan selimut.` }
      ],
      inv: `Anda berbicara dengan komandan tiap resimen. Banyak prajurit terang-terangan berkata, “Begitu masa dinas saya habis, saya pulang.” Saat tahun baru tiba, sebagian besar tentara bisa lenyap.`,
      adv: {
        c: `Anak buah kelelahan. Kita sebaiknya mengistirahatkan tentara di markas musim dingin dan bersiap untuk musim semi. Sebagian besar akan bertahan sekalipun masa dinasnya habis.`,
        a: `Sekaranglah waktunya menyerang. Musuh di markas musim dingin lengah. Kita hantam Trenton, sasaran terdekat.`,
        d: `Pertempuran besar berpeluang kecil untuk berhasil. Menambah serbuan kecil milisi sambil menunggu musuh aus memberi kerugian harapan yang lebih kecil.`
      },
      flawWhy: `Minerva bergantung pada laporan optimistis bahwa “anak buah akan bertahan.” Ia melewatkan tenggatnya: setelah tahun baru, mungkin tak ada lagi tentara yang bisa diistirahatkan.`,
      opt: [
        { l: `Rencanakan serangan kejutan ke Trenton`, d: `Seberangi sungai di tiga titik dan hantam garnisun Trenton sebelum fajar. Bagikan rencana hanya kepada perwira Anda.`,
          ok: `Keputusan diambil: tentara akan menyeberang pada malam 25 Desember. Kata sandinya “Menang atau Mati.” Raut wajah anak buah sedikit berubah.`,
          ng: `Rencana sudah ditetapkan, tetapi persiapan perahu dan meriam tertinggal. Meski begitu, tak ada jalan mundur.` },
        { l: `Masuk markas musim dingin, tunggu musim semi`, d: `Istirahatkan anak buah dan pulihkan perbekalan. Tunggu es mencair sebelum bertempur lagi.`,
          ok: `Anak buah sempat beristirahat. Namun suasana kalah tidak berubah, dan tak ada rekrutan baru.`,
          ng: `Saat tahun baru tiba, prajurit yang masa dinasnya habis pulang satu demi satu. Tentara menyusut hingga sekitar separuh.`,
          tl: `Tentara Kontinental masuk markas musim dingin. Banyak prajurit pergi pada tahun baru.` },
        { l: `Biarkan milisi terus menyerbu`, d: `Tahan pasukan utama di tempat dan kikis musuh dengan serbuan kecil milisi.`,
          ok: `Musuh mulai letih, tetapi tak ada kabar kemenangan besar. Itu belum cukup untuk menahan hati anak buah.`,
          ng: `Serbuan milisi melempem. Inggris sedang menyiapkan ofensif musim semi.`,
          tl: `Pasukan utama diam di tempat. Hanya bentrokan kecil milisi yang berlanjut.` }
      ],
      hist: `Washington memutuskan ofensif musim dingin. Rencananya menyeberangi sungai di tiga titik dan menyerang garnisun Trenton. Kata sandinya “Menang atau Mati.” Sekitar masa ini terbit “The American Crisis” karya Thomas Paine. Konon bagian yang dimulai dengan “Inilah masa-masa yang menguji jiwa manusia” dibacakan kepada pasukan.`,
      lesson: `“Istirahat dan pulihkan diri” hanya berhasil jika waktu berpihak pada Anda. Hitung dulu biaya menunggu.`,
      histTl: `Memutuskan serangan kejutan musim dingin ke Trenton`
    },
    {
      clock: `25 Desember, 23.00`,
      title: `Sungai Beku`,
      sit: `Di McConkey's Ferry, pasukan utama berjumlah sekitar 2.400 orang mulai menyeberang. Sebuah resimen yang sebagian besar berisi nelayan dari Marblehead, Massachusetts, mendayung perahu Durham besar berlunas datar. Bongkahan es hanyut di sungai, dan seiring malam berlalu, salju bercampur hujan es bertiup. Rencananya penyeberangan selesai tengah malam, tetapi 18 meriam dan kuda memperlambat segalanya.`,
      rep: [
        { f: `Perwira Artileri`, t: `Butuh beberapa jam lagi untuk menyeberangkan semua meriam. Tetapi jika salju membasahi senapan, hanya meriam yang bisa kita andalkan.` },
        { f: `Tukang Perahu`, t: `Es terus menghantam perahu. Meski begitu, kami masih bisa menyeberangkan mereka.` },
        { f: `Warga Setempat`, t: `Katanya musuh di Trenton tahu soal penyeberangan malam ini dan sedang menunggu Anda.`, why: `Orang Hessia berulang kali disiagakan akibat serbuan milisi, tetapi mereka tidak tahu soal penyeberangan pasukan utama. Lebih awal malam itu terjadi serbuan kecil, dan konon orang Hessia mengiranya sebagai serangan yang didesas-desuskan lalu mengendurkan kewaspadaan.` }
      ],
      inv: `Anda mengirim pengintai ke seberang. Di sekitar Trenton, tak ada tanda musuh bersiap menghadapi pasukan besar. Salju juga membuat pandangan terhalang.`,
      adv: {
        c: `Tinggalkan meriam. Tanpa meriam, anak buah bisa menyeberang lebih cepat dan tiba sebelum fajar.`,
        a: `Kita harus terus maju sekalipun terlambat. Dalam salju ini, meriam satu-satunya senjata yang bisa diandalkan.`,
        d: `Ada laporan musuh sedang menunggu kita. Ditambah keterlambatan, peluang serangan kejutan berhasil turun di bawah 30%. Saya sarankan dibatalkan malam ini.`
      },
      flawWhy: `Laplace memasukkan desas-desus yang belum dipastikan langsung ke dalam perkiraan peluangnya. Ia juga tidak memperhitungkan biaya kehilangan tentara pada akhir tahun.`,
      opt: [
        { l: `Tuntaskan penyeberangan bersama meriam`, d: `Jadwal sudah berantakan, tetapi seberangkan seluruh tentara dan meriam sebelum bergerak.`,
          ok: `Sekitar pukul 03.00, seluruh tentara dan ke-18 meriamnya sudah di seberang. Terlambat sekitar tiga jam dari jadwal, tetapi salju juga membutakan musuh.`,
          ng: `Saat penyeberangan selesai, fajar sudah dekat. Anak buah kedinginan, dan beberapa nyaris jatuh ke sungai.` },
        { l: `Batalkan malam ini dan kembali`, d: `Serangan kejutan bergantung pada hal-hal yang sudah berantakan. Bawa tentara kembali dengan selamat dan tunggu kesempatan lain.`,
          ok: `Tentara kembali dengan selamat. Namun akhir tahun akan datang sebelum kesempatan lain.`,
          ng: `Dalam perjalanan kembali, es menghalangi perahu, dan tentara terpecah di kedua tepi.`,
          tl: `Penyeberangan dibatalkan di tengah jalan. Kesempatan serangan kejutan hilang.` },
        { l: `Tinggalkan meriam, seberangkan anak buah cepat`, d: `Tinggalkan meriam berat dan kuda, lalu usahakan tiba sebelum fajar hanya dengan anak buah.`,
          ok: `Anak buah menyeberang dengan cepat. Namun tak ada yang tahu berapa senapan basah salju yang akan menyalak.`,
          ng: `Salju membasahi senapan, dan banyak prajurit tak bisa menembak. Meriam yang bisa mereka andalkan tertinggal di seberang.`,
          tl: `Tentara menyeberang tanpa meriam. Senapan basah salju gagal dalam pertempuran.` }
      ],
      hist: `Penyeberangan terlambat sekitar tiga jam. Seluruh tentara tiba di seberang sekitar pukul 03.00 dan mulai bergerak sekitar pukul 04.00. Resimen Marblehead pimpinan Kolonel John Glover mendayung perahu, dan Kolonel Henry Knox dari artileri mengatur penyeberangan. Ke-18 meriam semuanya sampai di seberang.`,
      lesson: `Saat jadwal berantakan, kembalilah ke tujuan misi. Kadang berbalik lebih mahal daripada keterlambatan itu sendiri.`,
      histTl: `Menyeberangi Delaware bersama meriam, terlambat sekitar tiga jam`
    },
    {
      clock: `26 Desember, 04.00`,
      title: `Tak Ada Bantuan`,
      sit: `Tak lama setelah pergerakan dimulai, datang kabar. Pasukan Jenderal James Ewing, yang seharusnya menyeberang di depan Trenton, tidak bisa lewat karena es. Lebih ke selatan, pasukan Kolonel John Cadwalader tampaknya juga berbalik setelah gagal menyeberangkan meriam. Trenton berjarak sekitar 14 km (9 mil). Rencana tiba sebelum fajar sudah gagal. Anda harus menyerang saat terang.`,
      rep: [
        { f: `Utusan Kolom Kanan`, t: `Salju dan hujan es telah membasahi mesiu di banyak senapan.` },
        { f: `Pengintai`, t: `Tadi malam, patroli kita yang lain rupanya menyerang pos luar di pinggir Trenton. Musuh mungkin lebih siaga.` },
        { f: `Pemandu Setempat`, t: `Orang Hessia di Trenton teler karena pesta Natal. Mereka tak akan bangun sampai tengah hari.`, why: `Cerita bahwa “orang Hessia mabuk” menyebar di tahun-tahun kemudian, tetapi buktinya lemah. Sebagian besar sejarawan berpendapat para prajurit itu letih karena berhari-hari siaga, bukan teler. Nyatanya, orang Hessia cepat mencoba membentuk barisan dan melawan.` }
      ],
      inv: `Anda menanyai anggota milisi yang kembali dari Trenton. Orang Hessia lelah karena berhari-hari siaga, tetapi tak ada yang melihat mereka teler. Penjaga tetap ditempatkan.`,
      adv: {
        c: `Tak ada bala bantuan, senapan basah, dan fajar segera datang. Jika kita menghargai nyawa anak buah, kita harus berbalik sekarang.`,
        a: `Musuh sedang teler. Lupakan formasi. Kita serbu kota itu sekaligus.`,
        d: `Jika kita membagi menjadi dua kolom dan menutup jalan keluar kota, pelarian mereka bisa dipotong. Jika senapan tak bisa menembak, mengandalkan meriam dan bayonet memberi nilai harapan tertinggi.`
      },
      flawWhy: `Ares mendasarkan sarannya pada cerita pemandu bahwa “musuh sedang teler.” Legenda populer yang menyebar belakangan ini tidak didukung bukti kuat.`,
      opt: [
        { l: `Maju dua kolom dan serang dengan bayonet`, d: `Bagi tentara ke jalan utara dan jalan tepi sungai, lalu kepung kota dari dua sisi. Jika senapan tak menembak, bertempurlah dengan bayonet dan meriam.`,
          ok: `Kedua kolom terus bergerak diam-diam menembus salju. Sekitar pukul 08.00, keduanya mencapai pinggir kota hampir bersamaan.`,
          ng: `Pergerakan makin tertinggal, dan beberapa orang ambruk karena dingin. Meski begitu, kolom-kolom itu mendekati kota.` },
        { l: `Batalkan serangan karena tak ada bantuan`, d: `Dua pertiga rencana sudah berantakan. Bawa anak buah yang lelah kembali ke sungai.`,
          ok: `Tentara kembali tanpa cedera. Namun perjalanan yang membekukan itu tak menghasilkan apa-apa.`,
          ng: `Dalam perjalanan kembali, kavaleri musuh melihat tentara di jalan yang kini terang benderang.`,
          tl: `Serangan dibatalkan setelah penyeberangan lain gagal. Tentara yang lelah berbalik.` },
        { l: `Serbu kota beramai-ramai tanpa formasi`, d: `Hantam selagi musuh mabuk. Serbu seketika tanpa berhenti beristirahat.`,
          ok: `Tentara masuk ke kota. Namun musuh sama sekali tidak mabuk, dan satuan Amerika yang tercerai-berai terlibat baku tembak di gang-gang.`,
          ng: `Orang Hessia cepat membentuk barisan. Pasukan Amerika yang kacau terdesak mundur.`,
          tl: `Tentara menyerbu Trenton tanpa membentuk barisan. Orang Hessia membalas.` }
      ],
      hist: `Washington membagi tentara menjadi dua. Kolom Jenderal Nathanael Greene lewat jalan utara, dan kolom Jenderal John Sullivan lewat jalan tepi sungai. Ketika datang kabar bahwa senapan basah, Washington konon menjawab, pada intinya, bahwa mereka harus memakai bayonet, karena ia bertekad merebut Trenton. Dikatakan pula sebagian prajurit meninggal kedinginan dalam perjalanan.`,
      lesson: `Makin menguntungkan sebuah desas-desus, makin perlu ia diperiksa. Keinginan untuk percaya musuh lemah membuat perencanaan jadi serampangan.`,
      histTl: `Bergerak ke Trenton dalam dua kolom tanpa bala bantuan`
    },
    {
      clock: `26 Desember, 08.00`,
      title: `Trenton`,
      sit: `Sekitar pukul 08.00, kedua kolom mencapai pinggir kota hampir bersamaan. Penjaga Hessia berteriak, dan genderang mulai ditabuh. Jika Anda merebut dataran tinggi di utara kota, meriam Anda bisa membidik lurus sepanjang King Street dan Queen Street, jalan utama kota itu. Kolonel Rall sedang mengumpulkan anak buahnya untuk menyerang balik.`,
      rep: [
        { f: `Perwira Artileri`, t: `Jika meriam kita tempatkan di dataran tinggi utara, kita bisa menembaki kedua jalan dari ujung ke ujung.` },
        { f: `Pengintai Sayap Kiri`, t: `Pasukan musuh besar datang menyerang balik dari seberang jembatan di selatan. Jika kita merentangkan kepungan terlalu lebar, kita akan terjepit.`, why: `Karena pasukan Ewing tak bisa menyeberang, tidak ada bala bantuan musuh di balik jembatan. Orang-orang yang bergerak ke selatan adalah sebagian orang Hessia yang mencoba kabur dari kota.` },
        { f: `Kapten di Garis Depan`, t: `Orang Hessia keluar ke jalan dan mencoba membentuk barisan.` }
      ],
      inv: `Anda mengirim utusan berkuda ke arah jembatan di selatan. Tidak ada bala bantuan musuh di seberangnya. Yang terlihat hanya kelompok-kelompok kecil orang Hessia yang melarikan diri.`,
      adv: {
        c: `Ada laporan bala bantuan musuh datang dari selatan. Jangan rentangkan kepungan. Biarkan musuh yang lari dan tekan kerugian kita.`,
        a: `Kita serbu rumah satu per satu dan usir setiap musuh sampai habis dari kota.`,
        d: `Menembak dari dataran tinggi paling merusak musuh yang berdiri di jalan. Jika jalan keluar timur juga kita tutup, lebih sedikit yang bisa lolos.`
      },
      flawWhy: `Minerva terpengaruh laporan “bala bantuan” yang belum dipastikan. Setiap musuh yang Anda biarkan lolos di sini akan Anda hadapi lagi di hari lain.`,
      opt: [
        { l: `Pasang meriam di ketinggian, tutup jalan keluar`, d: `Tembaki jalan-jalan dari dataran tinggi utara, dan kirim pasukan memutar ke jalan keluar timur untuk memotong pelarian.`,
          ok: `Serangan balik Kolonel Rall buyar di bawah tembakan meriam. Ia terluka parah, dan orang Hessia menyerah di sebuah kebun buah di timur kota. Pertempuran selesai dalam sekitar satu jam.`,
          ng: `Anda merebut kota, tetapi beberapa ratus orang Hessia lolos lewat jembatan di selatan.` },
        { l: `Serbu rumah-rumah dan rebut satu per satu`, d: `Rebut bangunan satu demi satu untuk mengusir setiap musuh dari kota.`,
          ok: `Anda merebut kota, tetapi kehilangan banyak orang dalam pertempuran di gang-gang sempit.`,
          ng: `Pertempuran dari rumah ke rumah berlarut-larut, dan banyak orang Hessia lolos ke selatan.`,
          tl: `Pertempuran dari rumah ke rumah. Tentara Kontinental menderita banyak korban.` },
        { l: `Longgarkan kepungan, biarkan musuh lari`, d: `Jaga anak buah tetap rapat untuk menghadapi bala bantuan dari selatan, dan fokus merebut kota.`,
          ok: `Anda merebut kota dengan sedikit kerugian. Namun banyak orang Hessia lolos, dan tawanannya sedikit.`,
          ng: `Orang Hessia yang lolos bergabung dengan Inggris di Princeton dan bersiap menyerang balik.`,
          tl: `Kota direbut dengan jalur pelarian terbuka. Banyak orang Hessia lolos.` }
      ],
      hist: `Tentara Kontinental menempatkan meriam di dataran tinggi utara dan membuyarkan barisan yang coba dibentuk orang Hessia di jalan. Kolonel Rall terluka parah, dan orang Hessia menyerah di timur kota. Sekitar dua puluh orang Hessia tewas, dan kira-kira 900 ditawan. Korban di pihak Amerika sangat ringan. Di antara yang terluka ada James Monroe, kelak presiden. Sementara itu, beberapa ratus orang Hessia lolos lewat jembatan di selatan.`,
      lesson: `Jangan berasumsi soal apa yang akan dilakukan musuh. Halangi langkah yang ingin mereka ambil sebelum mereka mengambilnya. Memanfaatkan medan dan daya tembak bisa menekan kerugian Anda.`,
      histTl: `Mematahkan serangan balik dengan meriam di ketinggian dan menawan sekitar 900 orang`
    },
    {
      clock: `26 Desember, 12.00`,
      title: `Setelah Kemenangan`,
      sit: `Kota ini milik Anda. Ada sekitar 900 tawanan, beserta meriam dan perbekalan. Namun anak buah berjalan sepanjang malam, kedinginan, dan benar-benar kehabisan tenaga. Dua pasukan lain tak pernah menyeberang, jadi hanya tentara Anda yang ada di sisi sungai ini. Ada pasukan Inggris di Princeton. Anda juga harus memutuskan cara memperlakukan tawanan. Beredar cerita bahwa prajurit Kontinental yang menyerah sebelumnya diperlakukan kasar oleh musuh.`,
      rep: [
        { f: `Perwira Penjaga Tawanan`, t: `Sebagian anak buah ingin membalas tawanan atas apa yang telah dilakukan kepada kita.` },
        { f: `Dokter Tentara`, t: `Banyak orang kakinya terkena radang beku. Jika berjalan lebih jauh, sebagian bisa mati.` },
        { f: `Utusan`, t: `Katanya pasukan Kolonel Cadwalader dan Jenderal Ewing akan menyeberang dan bergabung dengan kita hari ini.`, why: `Kedua pasukan masih belum menyeberang hari itu. Pasukan Cadwalader menyeberang pada tanggal 27, dan saat itu pasukan utama Washington sudah kembali di Pennsylvania.` }
      ],
      inv: `Anda menelusuri asal kabar sang utusan. Kabar terakhir dari pasukan selatan adalah mereka masih belum menyeberang. Tak ada harapan bergabung hari ini.`,
      adv: {
        c: `Anak buah sudah di batasnya. Kita bawa tawanan kembali ke tepi yang aman. Jika tawanan kita perlakukan dengan layak, orang akan melihat bahwa perjuangan kita adil.`,
        a: `Kita rebut Princeton juga selagi ada momentum. Musuh masih belum tahu apa yang terjadi.`,
        d: `Jika bala bantuan bergabung hari ini, kekuatan kita hampir berlipat dua. Melepas kota yang baru direbut itu tidak efisien.`
      },
      flawWhy: `Laplace menghitung berdasarkan laporan “bala bantuan akan datang” tanpa memeriksanya. Ia juga mengabaikan kondisi anak buah yang kelelahan dan pergerakan pasukan Inggris di sekitar.`,
      opt: [
        { l: `Bawa tawanan menyeberang, perlakukan manusiawi`, d: `Mundur ke Pennsylvania pada hari yang sama. Larang segala balas dendam terhadap tawanan.`,
          ok: `Tentara kembali menyeberangi sungai bersama tawanan. Para tawanan diarak di jalan-jalan Philadelphia, dan rakyat melihat kemenangan untuk pertama kalinya setelah sekian lama.`,
          ng: `Penyeberangan kembali menjadi perjuangan lagi melawan es dan dingin, dan makin banyak orang tak bisa berjalan karena radang beku.` },
        { l: `Pertahankan Trenton, tunggu bala bantuan`, d: `Jadikan kota rebutan sebagai pijakan dan tunggu pasukan lain bergabung.`,
          ok: `Bala bantuan akhirnya menyeberang. Namun mempertahankan kota dengan orang-orang kelelahan ibarat berjalan di atas tali.`,
          ng: `Tak ada bala bantuan datang, dan Inggris mendekat dari Princeton. Orang-orang yang kelelahan tak sanggup mempertahankan kota.`,
          tl: `Tentara bertahan di Trenton, tetapi bala bantuan tak datang dan Inggris mendekat.` },
        { l: `Langsung bergerak ke Princeton`, d: `Manfaatkan momentum dan hantam garnisun berikutnya juga. Tinggalkan tawanan di garis belakang.`,
          ok: `Musuh di Princeton pun mundur. Namun orang-orang ambruk satu demi satu, dan tentara dipaksa melampaui batasnya.`,
          ng: `Anak buah yang kelelahan tak bisa melangkah lagi. Serangan balik Inggris menghapus hasil kemenangan.`,
          tl: `Tentara bergerak ke Princeton tanpa istirahat. Pasukan yang kelelahan diserang balik.` }
      ],
      hist: `Washington membawa para tawanan kembali ke Pennsylvania pada hari yang sama. Ia dikabarkan memerintahkan agar mereka diperlakukan secara manusiawi. Para tawanan diarak melewati Philadelphia, dan sebagian dari mereka kelak menetap di Amerika. Pada akhir tahun, Washington menyeberangi sungai lagi, dan pada 3 Januari ia meraih kemenangan di Princeton.`,
      lesson: `Tepat setelah menang adalah saat Anda paling perlu menghitung batas diri. Yang mengamankan kemenangan bukanlah langkah berikutnya, melainkan tidak kehilangan apa yang sudah diraih.`,
      histTl: `Mundur bersama tawanan dan memperlakukan mereka secara manusiawi`
    }
  ]
};
