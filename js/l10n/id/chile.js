window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.chile = {
  title: 'Runtuhnya Tambang di Cile',
  sub: '33 orang di kedalaman 700 m',
  year: 'Agustus 2010',
  place: 'Tambang San José, Gurun Atacama, Cile',
  role: 'Kepala operasi penyelamatan',
  roleNote: 'Di posisi Menteri Pertambangan Golborne dan komandan lapangan Sougarret',
  meters: ['Kesehatan para penambang', 'Kecepatan penyelamatan', 'Kepercayaan keluarga dan publik'],
  intro: [
    '5 Agustus 2010. Gurun Atacama di Cile utara.',
    'Tambang San José menambang emas dan tembaga. Keselamatannya sudah bertahun-tahun diperingatkan.',
    'Sore itu, runtuhan besar jauh di dalam terowongan menutup jalan ke permukaan.',
    'Anda memimpin operasi penyelamatan. Anda baru saja tiba di lokasi.'
  ],
  endings: [
    { title: 'Ke-33 orang pulang', text: 'Saat orang terakhir berdiri di permukaan, sorak-sorai pecah di mulut tambang. Seluruh dunia menyaksikan.' },
    { title: 'Jalan yang panjang', text: 'Para penambang berhasil diselamatkan. Namun waktunya terlalu lama, dan meninggalkan luka dalam pada jiwa dan raga mereka.' },
    { title: 'Pertolongan yang tak pernah tiba', text: 'Pada akhirnya, penyelamatan tidak pernah menjangkau semua orang di bawah tanah.' }
  ],
  epilogue: 'Dalam sejarah, ke-33 penambang diselamatkan pada 13 Oktober 2010, hari ke-69 sejak mereka terjebak. Penyelamatan itu disiarkan langsung ke seluruh dunia, dan ada yang menyebut lebih dari satu miliar orang menontonnya.',
  turns: [
    {
      clock: '6 Agustus 2010', title: 'Runtuhan',
      sit: '33 penambang terjebak sekitar 700 m di bawah tanah. Tak ada yang tahu apakah mereka masih hidup. Perusahaan pengelola tambang itu kecil. Teknologi penyelamatan dan uangnya terbatas. Para keluarga mulai berkumpul di mulut tambang.',
      rep: [
        { f: 'Perusahaan tambang', t: 'Kami ingin menjalankan penyelamatan sendiri. Pemerintah tidak perlu turun tangan.' },
        { f: 'Pakar pertambangan', t: 'Jauh di dalam terowongan ada ruang perlindungan dengan sedikit persediaan makanan darurat. Jika semua berhasil sampai di sana, mereka mungkin masih hidup.' },
        { f: 'Insinyur setempat', t: 'Melihat skala runtuhannya, peluang selamat sangat kecil.', why: 'Ke-33 orang itu berhasil mencapai ruang perlindungan dan terowongan di sekitarnya, dan mereka hidup. Pesimisme tanpa dasar kuat menguras kecepatan dan tekad penyelamatan.' }
      ],
      inv: 'Anda meminta peta tambang dibawa. Ruang perlindungan berada lebih dalam daripada titik runtuhan. Jika terowongan menuju ke sana masih utuh, ada peluang nyata mereka masih hidup.',
      adv: {
        c: 'Nyawa dipertaruhkan. Mereka yang punya tanggung jawab dan sumber daya harus maju.',
        a: 'Negara harus mengerahkan segalanya. Mari kumpulkan setiap teknologi yang bisa ditemukan, di dalam dan luar negeri.',
        d: 'Statistik runtuhan sebesar ini di masa lalu menunjukkan tingkat keselamatan yang sangat rendah. Kita harus berhati-hati mengalokasikan sumber daya.'
      },
      flawWhy: 'Laplace memakai angka rata-rata dari kecelakaan masa lalu. Ia melewatkan kondisi yang khas pada kasus ini: ruang perlindungan.',
      opt: [
        { l: 'Pemerintah memimpin penyelamatan', d: 'Menteri Pertambangan berangkat ke lokasi dan menyerahkan operasi kepada para insinyur perusahaan tembaga negara, Codelco. Negara menanggung biayanya.',
          ok: 'Insinyur Codelco, André Sougarret, mengambil alih komando di lokasi. Perkemahan tenda para keluarga mulai disebut "Camp Esperanza" (Kamp Harapan).',
          ng: 'Pemerintah maju, tetapi rantai komando kacau pada beberapa hari pertama.' },
        { l: 'Serahkan pada perusahaan, lalu dukung', d: 'Perusahaan bertanggung jawab atas kecelakaan ini. Pemerintah mendukung dari belakang.',
          ok: 'Perusahaan berusaha keras, tetapi kekurangan teknologi dan uangnya jelas terlihat.',
          ng: 'Perusahaan lamban bertindak, dan amarah para keluarga meluap.',
          tl: 'Penyelamatan diserahkan kepada perusahaan tambang, dan respons awal berjalan lambat' },
        { l: 'Maju hati-hati, siap mengambil jenazah', d: 'Gali perlahan agar tidak terjadi bencana kedua.',
          ok: 'Pekerjaan berjalan aman, tetapi jauh terlalu lambat. Para keluarga memprotes: "Apakah kalian meninggalkan mereka?"',
          ng: 'Di bawah tanah, para penambang mulai kehilangan harapan karena pertolongan tak kunjung datang.',
          tl: 'Pekerjaan berjalan lambat dengan anggapan akan mengambil jenazah. Penyelamatan baru dimulai sangat terlambat' }
      ],
      hist: 'Presiden Piñera memutuskan pemerintah yang memimpin penyelamatan, dan Menteri Pertambangan Golborne berangkat ke lokasi. Insinyur Codelco, André Sougarret, mengambil alih komando di lapangan.',
      lesson: 'Statistik masa lalu hanyalah titik awal. Kondisi yang khas pada suatu kasus (ruang perlindungan) bisa membalikkannya.',
      histTl: 'Pemerintah memimpin penyelamatan. Seorang insinyur Codelco memegang komando di lokasi'
    },
    {
      clock: '8 Agustus 2010', title: 'Runtuhan kedua',
      sit: 'Tim penyelamat mencoba turun lewat cerobong ventilasi, tetapi runtuhan kedua menutupnya. Jalur lewat terowongan sudah hilang. Satu-satunya pilihan adalah mengebor lubang sempit dari permukaan untuk mencari ke-33 orang itu. Namun mengenai ruang perlindungan sedalam 700 m dengan lubang bor sangatlah sulit.',
      rep: [
        { f: 'Juru bor A', t: 'Makin dalam lubang bor, makin jauh ia melenceng dari sasaran. Meleset beberapa meter saja, bor tidak akan mencapai ruang perlindungan.' },
        { f: 'Peta survei tambang', t: 'Peta yang menunjukkan ruang perlindungan sudah lama. Mungkin tidak akurat.' },
        { f: 'Juru bor B', t: 'Curahkan seluruh teknologi kita pada satu lubang, dan kita pasti mengenainya.', why: 'Dalam pencarian yang sebenarnya, banyak lubang meleset. Petanya pun mengandung kesalahan. Seandainya mereka bertaruh pada satu lubang, setiap kegagalan akan membuang berhari-hari.' }
      ],
      inv: 'Anda memeriksa catatan pengeboran sebelumnya. Melenceng beberapa meter pada kedalaman 700 m itu biasa. Rencana harus mengandaikan ada lubang yang meleset.',
      adv: {
        c: 'Kita harus mengandaikan sebagian akan meleset dan mengebor banyak lubang sekaligus.',
        a: 'Lupakan lubang. Buka terowongannya. Begitu bersih, kita bisa menyelamatkan semua sekaligus.',
        d: 'Juru bor B sangat yakin. Jika kita memusatkan sumber daya pada satu lubang, kita mencapai mereka dalam waktu tersingkat.'
      },
      flawWhy: 'Laplace memperlakukan "keyakinan" si juru bor seolah-olah itu probabilitas. Ia tidak menghitung waktu yang hilang jika lubang itu meleset.',
      opt: [
        { l: 'Bor banyak lubang pencari sekaligus', d: 'Andaikan sebagian akan meleset, dan bor banyak lubang secara paralel.',
          ok: 'Banyak lubang meleset. Namun pada 22 Agustus, satu akhirnya mencapai terowongan di dekat ruang perlindungan.',
          ng: 'Lubang demi lubang meleset, dan keputusasaan mulai menjalar di antara para keluarga. Meski begitu, pengeboran terus berjalan.' },
        { l: 'Pusatkan pada satu lubang yang presisi', d: 'Berikan peralatan terbaik kepada juru bor terbaik dan suruh mengebor satu lubang.',
          ok: 'Secara ajaib, satu lubang itu tepat mengenai sasaran. Membayangkan jika meleset masih membuat Anda berkeringat.',
          ng: 'Lubang itu meleset beberapa meter dari ruang perlindungan. Mengebor ulang membuang satu minggu.',
          tl: 'Pencarian dipersempit ke satu lubang, yang meleset. Satu minggu terbuang' },
        { l: 'Lanjutkan membersihkan terowongan runtuh', d: 'Jika terowongan terbuka, semua bisa diselamatkan sekaligus.',
          ok: 'Pembersihan maju sedikit demi sedikit. Namun batu masih berjatuhan, dan bahayanya tinggi.',
          ng: 'Runtuhan lain terjadi saat pembersihan, dan pekerjaan dihentikan.',
          tl: 'Pembersihan terowongan dilanjutkan, tetapi runtuhan terus terjadi' }
      ],
      hist: 'Tim penyelamat mengebor banyak lubang pencari sekaligus. Sebagian besar meleset, tetapi pada 22 Agustus, sebuah bor menembus terowongan. Saat ditarik ke atas, secarik catatan bertinta merah terikat pada mata bor: "Estamos bien en el refugio los 33" ("Kami baik-baik saja di ruang perlindungan, kami ber-33").',
      lesson: 'Saat ketidakpastian tinggi, mencoba lebih banyak kali bisa lebih pasti daripada membuat satu percobaan lebih presisi.',
      histTl: 'Sebuah lubang pencari tembus. "Kami baik-baik saja di ruang perlindungan, kami ber-33"'
    },
    {
      clock: '22 Agustus 2010', title: 'Makanan pertama dalam 17 hari',
      sit: 'Ke-33 orang dipastikan hidup. Ruang perlindungan hanya menyimpan makanan darurat untuk beberapa hari. Mereka membuatnya cukup selama 17 hari, berbagi beberapa sendok tuna kaleng setiap kalinya. Satu-satunya penghubung mereka dengan permukaan adalah lubang selebar sedikit di atas 10 cm. Pasokan bisa diturunkan lewat lubang itu dalam kapsul panjang dan ramping yang disebut "palomas" (merpati).',
      rep: [
        { f: 'Tim medis', t: 'Memberi banyak makanan secara tiba-tiba setelah kelaparan panjang dapat menyebabkan "sindrom pemberian makan kembali", yang bisa berakibat fatal.' },
        { f: 'Para keluarga', t: 'Tolong biarkan mereka makan sampai kenyang, secepat mungkin.' },
        { f: 'Kelompok penawar bantuan', t: 'Kirim banyak makanan padat sekarang juga dan tenaga mereka akan cepat pulih.', why: 'Asupan gizi berat yang tiba-tiba setelah kelaparan dapat menggeser elektrolit darah dan menyebabkan gagal jantung serta masalah lain. Tim medis memulai kembali pemberian makan secara bertahap.' }
      ],
      inv: 'Anda juga meminta saran para ahli NASA (NASA memang benar-benar membantu dukungan medis dan psikologis). Mereka sepakat: pemberian makan harus dimulai kembali secara bertahap.',
      adv: {
        c: 'Mereka bertahan 17 hari. Sesuai keinginan keluarga, mari kirim makanan yang layak sekarang juga.',
        a: 'Penyelamatan masih lama. Hemat pasokan dan biarkan mereka bertahan dengan jatah minimum.',
        d: 'Literatur medis menunjukkan bahwa memulai kembali secara bertahap membawa risiko komplikasi paling rendah.'
      },
      flawWhy: 'Minerva mendahulukan perasaan keluarga dan niat baik. Ia melewatkan bahaya medis yang tidak terlihat hanya dengan niat baik.',
      opt: [
        { l: 'Mulai pelan dengan glukosa dan air', d: 'Mulai dengan cairan, larutan glukosa, dan gel nutrisi. Beralih ke makanan padat selama beberapa hari.',
          ok: 'Berat badan para penambang perlahan naik kembali. Tak seorang pun mengalami komplikasi.',
          ng: 'Pemulihan berjalan lambat, tetapi komplikasi serius terhindar.' },
        { l: 'Kirim banyak makanan padat sekarang', d: 'Balas 17 hari kelaparan mereka.',
          ok: 'Sebagian besar pulih, tetapi beberapa jatuh sakit, dan tim medis bergegas membatasi makanan mereka.',
          ng: 'Beberapa orang sakit parah. Makanan yang tiba-tiba itulah penyebabnya.',
          tl: 'Banjir makanan mendadak membuat beberapa orang sakit parah' },
        { l: 'Jatah minimum sampai diselamatkan', d: 'Pasokan terbatas. Hemat.',
          ok: 'Para penambang bertahan, tetapi tenaga mereka lambat pulih.',
          ng: 'Di antara penambang yang melemah, penyakit dan kejengkelan menyebar.',
          tl: 'Pasokan dijaga minimum, dan para penambang tidak memulihkan tenaga' }
      ],
      hist: 'Tim medis mula-mula memberikan larutan glukosa dan cairan, lalu beralih ke makanan padat selama beberapa hari. Dokter dan psikolog NASA ikut memberi saran. Palomas membawa surat, obat, bahkan perangkat video kecil ke bawah tanah.',
      lesson: 'Keputusan yang lahir dari kebaikan hati paling mudah melewatkan pemeriksaan risiko oleh ahli.',
      histTl: 'Pemberian makan dimulai kembali secara bertahap. NASA membantu di sisi medis'
    },
    {
      clock: 'Akhir Agustus 2010', title: 'Tiga rencana penyelamatan',
      sit: 'Untuk mengeluarkan mereka, Anda harus mengebor lubang yang cukup lebar untuk satu orang. Ada tiga pilihan. Plan A memakai bor berdiameter besar untuk mengebor lurus ke bawah. Pasti, tetapi lambat. Plan B memperlebar lubang pencari yang ada dengan bor palu. Mungkin cepat. Plan C memakai rig raksasa pengeboran minyak. Mungkin paling cepat, tetapi perlu waktu untuk merakitnya. Semuanya menelan biaya sangat besar. Para keluarga ingin tahu: "Kapan mereka keluar?"',
      rep: [
        { f: 'Tim Plan A', t: 'Cara ini andal, tetapi paling cepat baru selesai pada November atau Desember.' },
        { f: 'Tim Plan B', t: 'Jika kami mengenai penyangga baja di bawah tanah, bor bisa patah.' },
        { f: 'Petugas keuangan', t: 'Menjalankan ketiga rencana sekaligus melipattigakan biaya. Satu rencana sudah cukup.', why: 'Kenyataannya, Plan B yang lebih dulu sampai, bahkan setelah bornya patah di tengah jalan. Seandainya mereka hanya memilih satu rencana, kegagalannya akan membuang berminggu-minggu atau berbulan-bulan.' }
      ],
      inv: 'Anda memeriksa dasar perkiraan tiap tim. Setiap rencana punya beberapa hal yang bisa menghentikannya di tengah jalan.',
      adv: {
        c: 'Tak ada yang tahu mana yang akan berhasil. Sebagai harga nyawa, tiga kali biaya tidaklah berlebihan.',
        a: 'Curahkan semuanya pada rencana tercepat, dan keluarkan mereka walau hanya sehari lebih awal.',
        d: 'Demi efektivitas biaya terbaik, kita harus fokus pada Plan A, yang peluang berhasilnya paling tinggi.'
      },
      flawWhy: 'Laplace mendahulukan pemangkasan biaya. Ia tidak mengalikan peluang tiap rencana terhenti dengan waktu yang akan hilang jika itu terjadi.',
      opt: [
        { l: 'Fokus pada Plan A, yang paling pasti', d: 'Tekan biaya dan bor dengan cara yang andal.',
          ok: 'Plan A maju dengan mantap. Namun penyelamatan kini tampaknya akan mundur ke Desember.',
          ng: 'Bahkan Plan A mengenai batuan yang keras di luar dugaan, menambah penundaan.',
          tl: 'Penyelamatan dipersempit ke satu rencana dan mundur ke akhir tahun' },
        { l: 'Jalankan ketiga rencana sekaligus', d: 'Biayanya tiga kali lipat, tetapi cukup satu yang berhasil. Katakan secara rendah hati kepada keluarga: "Mungkin butuh waktu sampai Natal."',
          ok: 'Bor Plan B mengenai penyangga baja dan patah di tengah jalan. Bor diperbaiki, terus bekerja, dan tembus pada 9 Oktober. Itu lebih dari dua bulan lebih awal daripada tanggal sederhana yang Anda berikan.',
          ng: 'Setiap rencana mengalami masalah. Namun karena berjalan paralel, pekerjaan tak pernah berhenti.' },
        { l: 'Pertaruhkan Plan C, mungkin tercepat', d: 'Curahkan semuanya untuk mengeluarkan mereka walau hanya sehari lebih awal.',
          ok: 'Plan C butuh waktu lama untuk dirakit, tetapi begitu mulai mengebor, cepat sekali.',
          ng: 'Merakit rig raksasa Plan C memakan waktu jauh lebih lama dari perkiraan.',
          tl: 'Taruhan pada Plan C berbalik. Keterlambatan perakitan menunda penyelamatan' }
      ],
      hist: 'Pemerintah menjalankan ketiga rencana sekaligus. Awalnya, keluarga diberi tahu bahwa penyelamatan "mungkin butuh waktu sampai Natal". Bor Plan B patah di tengah jalan, tetapi menjadi yang pertama tembus, pada 9 Oktober.',
      lesson: 'Saat kegagalan bukan pilihan, utamakan cadangan daripada efisiensi. Memberi perkiraan yang hati-hati juga pilihan yang menjaga kepercayaan.',
      histTl: 'Tiga rencana paralel. Plan B tembus lebih dulu'
    },
    {
      clock: '12 Oktober 2010', title: 'Siapa naik pertama?',
      sit: 'Kapsul penyelamat "Fénix" (Feniks) sudah siap. Lebarnya sekitar 53 cm. Kapsul akan mengangkat mereka satu per satu, tiap perjalanan lebih dari sepuluh menit. Pertama, seorang penyelamat turun. Pertanyaannya adalah urutan menaikkan ke-33 orang itu. Di bawah tanah, mandor giliran Luis Urzúa telah menjaga jatah makanan dan ketertiban kelompok selama 69 hari.',
      rep: [
        { f: 'Tim medis', t: 'Jika seseorang jatuh sakit di dalam kapsul, kita tidak bisa berbuat apa-apa. Beberapa yang pertama harus orang yang sanggup mengatasi masalah.' },
        { f: 'Tim teknis', t: 'Beberapa perjalanan pertama paling mungkin memunculkan masalah pada kapsul.' },
        { f: 'Opini publik', t: 'Seluruh dunia menonton siaran. Banyak yang bilang yang paling lemah harus keluar lebih dulu.', why: 'Beberapa perjalanan pertama juga merupakan uji coba kapsul. Jika terjadi masalah, orang yang lemah tidak akan sanggup mengatasinya. Tim medis memutuskan yang pertama naik haruslah yang kuat dan tenang.' }
      ],
      inv: 'Anda menelaah prosedurnya bersama tim teknis. Jika ada kerusakan pada beberapa perjalanan pertama, yang penting adalah apakah orang di dalamnya bisa melaporkan kejadiannya dan menanganinya sendiri.',
      adv: {
        c: 'Kita harus menyelamatkan yang paling lemah lebih dulu. Itu urutan yang wajar dan manusiawi.',
        a: 'Perjalanan pertama sekaligus menguji kapsul. Kirim dulu yang masih bisa bergerak dengan baik.',
        d: 'Dari segi keadilan, undian adalah pilihan yang paling kecil kemungkinan menuai keberatan.'
      },
      flawWhy: 'Naluri Minerva terasa benar. Namun ia melewatkan risiko teknis: beberapa perjalanan pertama juga merupakan uji coba kapsul.',
      opt: [
        { l: 'Kuat dan tenang dulu, pemimpin terakhir', d: 'Pertama, yang bugar dan bisa melapor dengan jelas. Lalu yang lebih lemah. Urzúa, sang pemimpin, naik terakhir.',
          ok: 'Florencio Ávalos menjadi orang pertama yang mencapai permukaan. Sekitar 22 jam kemudian, Urzúa, yang terakhir, berdiri di permukaan dan memeluk Presiden. Ke-33 orang diselamatkan.',
          ng: 'Kapsul perlu disetel di tengah proses. Meski begitu, semua sampai di permukaan dengan selamat.' },
        { l: 'Naikkan yang paling lemah lebih dulu', d: 'Selamatkan nyawa yang paling terancam, dan selamatkan dengan pasti.',
          ok: 'Kapsul bekerja tanpa masalah, dan yang lemah sampai di permukaan dengan selamat.',
          ng: 'Pada perjalanan pertama, kapsul berhenti di tengah jalan, dan penambang di dalamnya jatuh sakit.',
          tl: 'Yang paling lemah naik lebih dulu, dan kerusakan kapsul menimbulkan situasi berbahaya' },
        { l: 'Undi', d: 'Gunakan cara adil yang tak bisa diprotes siapa pun.',
          ok: 'Tak ada yang memprotes urutannya. Semua sampai di permukaan.',
          ng: 'Penambang yang terundi pertama sedang tidak sehat dan tidak sanggup mengatasi gangguan kecil pada kapsul.',
          tl: 'Urutan penyelamatan ditentukan dengan undian' }
      ],
      hist: 'Larut malam 12 Oktober, penyelamat Manuel González turun lebih dulu. Penambang pertama yang dinaikkan adalah Florencio Ávalos, yang bugar dan tenang. Yang terakhir adalah mandor giliran Luis Urzúa. Pada 13 Oktober, ke-33 orang diselamatkan dalam waktu sekitar 22 jam. Itu hari ke-69 sejak mereka terjebak.',
      lesson: '"Urutan yang benar" tidak ditentukan oleh nilai-nilai saja. Ia bergantung pada risiko terbesar saat itu.',
      histTl: 'Hari ke-69: ke-33 orang diselamatkan'
    }
  ]
};
