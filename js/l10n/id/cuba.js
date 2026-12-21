window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.cuba = {
  title: `Krisis Rudal Kuba`,
  sub: `13 Hari Menuju Perang Nuklir`,
  year: `Oktober 1962`,
  place: `Gedung Putih, Washington, D.C.`,
  role: `Presiden Amerika Serikat`,
  roleNote: `Di posisi John F. Kennedy`,
  meters: [`Ruang untuk Perdamaian`, `Dukungan Dalam dan Luar Negeri`, `Ruang Negosiasi`],
  intro: [
    `Oktober 1962. Perang Dingin antara Amerika Serikat dan Uni Soviet telah menjadi perlombaan membangun senjata nuklir.`,
    `Setahun sebelumnya, invasi oleh orang-orang Kuba di pengasingan yang didukung Amerika Serikat, Teluk Babi, berakhir dengan kegagalan.`,
    `Pemerintahan Fidel Castro di Kuba semakin dekat dengan Uni Soviet. Moskwa mengatakan hanya mengirim senjata “defensif”.`,
    `Anda adalah Presiden Amerika Serikat. Sebuah foto pengintaian baru saja diletakkan di meja Anda.`
  ],
  endings: [
    { title: `Krisis Telah Berlalu`, text: `Dunia mundur dari tepi jurang perang nuklir. Keputusan Anda juga memberi pihak lawan jalan untuk mundur.` },
    { title: `Perdamaian yang Rapuh`, text: `Hal terburuk berhasil dihindari. Namun harganya adalah rusaknya kepercayaan sekutu dan rakyat Anda sendiri.` },
    { title: `Melewati Batas`, text: `Keputusan demi keputusan, Anda mendorong dunia ke ambang perang nuklir.` }
  ],
  epilogue: `Dalam sejarah, Uni Soviet mengumumkan penarikan rudalnya pada 28 Oktober. Tahun berikutnya, 1963, Amerika Serikat menarik rudal Jupiter-nya dari Turki. Krisis ini melahirkan saluran langsung (hotline) antara pemimpin Amerika dan Soviet, dan Traktat Pelarangan Uji Coba Nuklir Terbatas ditandatangani pada tahun yang sama. Setelah Perang Dingin, terungkap bahwa banyak hulu ledak nuklir, termasuk senjata nuklir taktis, telah dibawa masuk ke Kuba.`,
  turns: [
    {
      clock: `16 Oktober, 08.45`,
      title: `Foto Pengintaian`,
      sit: `Foto yang diambil pesawat mata-mata U-2 menunjukkan lokasi rudal balistik jarak menengah (MRBM) di dekat San Cristóbal, Kuba bagian barat. Jangkauannya sekitar 1.800 km. Sebagian besar wilayah timur Amerika Serikat, termasuk Washington, berada dalam jangkauan. Soviet selama ini bersikeras tidak membawa senjata ofensif apa pun. Pemilu sela tinggal tiga minggu lagi.`,
      rep: [
        { f: `Pusat Interpretasi Foto CIA`, t: `Yang sudah kami pastikan adalah fasilitas peluncuran rudal SS-4. Fasilitas itu bisa siap menembak dalam waktu 10 hari hingga dua minggu. Lokasi hulu ledak nuklirnya belum dipastikan.` },
        { f: `Kepala Staf Gabungan`, t: `Serangan udara mendadak dapat menghancurkan semua lokasi rudal yang terkonfirmasi dengan pasti. Makin cepat, makin baik.`, why: `Komandan Komando Udara Taktis Angkatan Udara kemudian berkata kepada Presiden, “Kami bisa memastikan hancurnya sekitar 90% rudal yang diketahui. Kami tidak bisa menjamin semuanya.” Satu rudal saja yang selamat masih bisa diluncurkan ke kota Amerika.` },
        { f: `Departemen Luar Negeri`, t: `Duta Besar Soviet Dobrynin tampaknya belum sadar bahwa kita memiliki foto-foto itu.` }
      ],
      inv: `Anda menghubungi langsung Komando Udara Taktis Angkatan Udara. Jawabannya: “Kami bisa menghancurkan sebagian besar lokasi yang terkonfirmasi, tetapi tidak bisa menjamin semuanya. Mungkin juga ada lokasi yang belum kami temukan.”`,
      adv: {
        c: `Mereka belum tahu kita punya foto-foto itu. Diam itu adalah senjata. Kita sebaiknya meluangkan beberapa hari untuk menimbang setiap pilihan.`,
        a: `Kita harus menyerang sebelum rudal-rudal itu siap dipakai. Kepala Staf Gabungan bilang mereka bisa menghancurkan setiap lokasi dengan pasti.`,
        d: `Dalam krisis internasional sebelumnya, pihak yang lebih dulu memenangkan opini dunia cenderung lebih berhasil bernegosiasi. Saya merekomendasikan untuk mengumumkannya ke publik.`
      },
      flawWhy: `Ares mendasarkan sarannya pada laporan yang menjanjikan “menghancurkan setiap lokasi dengan pasti”. Laporan itu jauh terlalu optimistis.`,
      opt: [
        { l: `Perintahkan serangan udara segera`, d: `Lancarkan serangan mendadak ke lokasi rudal, sesuai rencana Kepala Staf Gabungan.`,
          ok: `Serangan udara menghancurkan sebagian besar lokasi. Namun Soviet mengisyaratkan pembalasan di Berlin, dan dunia berdiri di tepi rantai aksi balasan.`,
          ng: `Serangan udara gagal menghancurkan semua lokasi. Banyak tentara Soviet tewas, dan Moskwa secara terbuka bersumpah akan membalas.`,
          tl: `Pasukan AS mengebom lokasi rudal di Kuba tanpa peringatan. Tentara Soviet tewas.` },
        { l: `Bentuk kelompok kerja rahasia`, d: `Kumpulkan belasan penasihat tepercaya untuk mengkaji pilihan tanpa mengumumkan atau menyerang. Jaga jadwal Presiden tetap normal agar tak ada yang curiga.`,
          ok: `Komite Eksekutif Dewan Keamanan Nasional (ExComm) mulai bersidang secara rahasia. Serangan udara, blokade, invasi, diplomasi: kini ada waktu untuk memperdebatkan setiap pilihan.`,
          ng: `Pekerjaan berjalan, tetapi wartawan mulai mencium ada sesuatu yang terjadi. Waktu yang tersisa tidak banyak.` },
        { l: `Umumkan sekarang dan bawa ke PBB`, d: `Tunjukkan foto-foto itu kepada dunia dan bongkar kebohongan Soviet di hadapan komunitas internasional.`,
          ok: `Opini dunia memihak Amerika Serikat. Namun dengan membuka kartu, Anda mendorong Soviet untuk bergegas memasang rudal-rudalnya.`,
          ng: `Soviet menyebut foto-foto itu “rekayasa” dan mempercepat penempatan rudal. Pilihan langkah Anda berikutnya kian sempit.`,
          tl: `Amerika Serikat segera merilis foto-foto itu. Soviet mempercepat penempatan rudal.` }
      ],
      hist: `Pada 16 Oktober, Kennedy diam-diam membentuk Komite Eksekutif Dewan Keamanan Nasional (ExComm). Awalnya banyak yang mendukung serangan udara, tetapi kelompok itu menghabiskan sekitar seminggu untuk menimbang pilihan. Sementara itu, Presiden tetap berkampanye sesuai jadwal agar tak ada yang curiga.`,
      lesson: `Jika Anda punya sedikit saja waktu, gunakan untuk memperluas pilihan sebelum bertindak. Gagasan pertama yang muncul belum tentu yang terbaik.`,
      histTl: `Membentuk ExComm rahasia untuk menimbang pilihan`
    },
    {
      clock: `20 Oktober, 14.30`,
      title: `Serangan Udara atau Blokade?`,
      sit: `Pilihan telah menyempit menjadi dua: serangan udara ke lokasi rudal, atau blokade yang menghentikan kapal-kapal menuju Kuba di laut. Kepala Staf Gabungan juga punya rencana invasi skala penuh setelah serangan udara. Foto-foto baru menunjukkan pembangunan di lokasi rudal berlangsung siang dan malam.`,
      rep: [
        { f: `Penasihat Hukum Deplu`, t: `Menurut hukum internasional, “blokade” adalah tindakan perang. Jika kita menyebutnya “karantina” dan hanya menghentikan pengiriman senjata ofensif, kita bisa menjaga posisi hukum dan diplomatik kita.` },
        { f: `CIA`, t: `Kami memperkirakan ada sekitar 10.000 tentara Soviet di Kuba. Tidak ditemukan senjata nuklir taktis. Invasi bisa diselesaikan dengan cepat.`, why: `Kenyataannya, ada sekitar 40.000 tentara Soviet di Kuba. Senjata nuklir taktis jarak pendek juga telah dibawa masuk, dan mungkin akan digunakan jika pasukan AS mendarat. Fakta ini baru terungkap setelah Perang Dingin.` },
        { f: `Menteri Pertahanan`, t: `Blokade tidak akan menyingkirkan rudal yang sudah ada di Kuba. Tetapi blokade memberi pihak lawan waktu untuk berpikir.` }
      ],
      inv: `Anda meminta sumber-sumbernya diperiksa ulang. Perkiraan jumlah tentara hanyalah angka kasar dari foto pengintaian, tanpa konfirmasi di lapangan. Tak seorang pun tahu seberapa banyak senjata yang telah dibawa masuk.`,
      adv: {
        c: `Karantina memberi mereka jalan untuk mundur. Jangan pojokkan mereka sejak langkah pertama.`,
        a: `Cuma 10.000 tentara dan tanpa nuklir taktis. Ini kesempatan kita untuk menyerbu dan mencabut masalah sampai ke akarnya.`,
        d: `Dinilai dari efek militer saja, serangan udara memiliki probabilitas tertinggi untuk melenyapkan rudal.`
      },
      flawWhy: `Ares menganggap perkiraan CIA sebagai fakta. Kenyataannya, empat kali lipat tentara Soviet dan senjata nuklir taktis sudah menunggu.`,
      opt: [
        { l: `Umumkan “karantina” dan siagakan militer`, d: `Hentikan hanya kapal yang membawa senjata ofensif. Tetap siapkan serangan udara dan invasi, dan ulur waktu untuk bernegosiasi.`,
          ok: `Pada 22 Oktober, Anda mengumumkan karantina lewat pidato di televisi. Organisasi Negara-Negara Amerika mendukungnya dengan suara bulat, dan dunia menahan napas menanti apa yang terjadi selanjutnya.`,
          ng: `Anda mengumumkan karantina, tetapi kelompok garis keras di dalam negeri meledak, menyebutnya “lemah”.` },
        { l: `Bom lokasi rudal`, d: `Singkirkan rudal dengan serangan yang terbatas pada sasaran militer.`,
          ok: `Serangan udara menghancurkan sebagian besar lokasi. Soviet mengisyaratkan pembalasan terhadap pangkalan AS di Turki.`,
          ng: `Sebagian landasan peluncuran selamat dari serangan udara. Soviet menyatakan akan membalas, dan militer AS menaikkan tingkat siaga.`,
          tl: `Pasukan AS mengebom Kuba. Soviet mengisyaratkan pembalasan di Turki.` },
        { l: `Lanjutkan serangan udara dengan invasi penuh`, d: `Singkirkan rudal sekaligus pemerintahan Castro.`,
          ok: `Pendaratan berjalan, tetapi empat kali lipat tentara Soviet dari perkiraan sudah menunggu. Korban terus bertambah.`,
          ng: `Senjata nuklir taktis yang seharusnya tidak ada digunakan terhadap pasukan pendarat. Dunia berdiri di ambang perang nuklir.`,
          tl: `Pasukan AS mendarat di Kuba. Senjata nuklir taktis Soviet mungkin digunakan.` }
      ],
      hist: `Kennedy memilih kata “karantina” alih-alih “blokade” dan mengumumkannya lewat pidato di televisi pada 22 Oktober. Ia menjaga militer siap menyerang dan menyerbu kapan saja, sambil memberi pihak lawan waktu untuk berpikir.`,
      lesson: `Sebelum mengambil langkah keras, pertanyakan asumsi Anda sendiri. Timbang rencana terbaik jika informasi Anda benar dengan kerugian jika informasi itu salah.`,
      histTl: `Mengumumkan “karantina” laut lewat pidato di televisi`
    },
    {
      clock: `25 Oktober, 07.00`,
      title: `Garis Karantina`,
      sit: `Karantina berlaku sejak tanggal 24. Sebagian besar kapal kargo Soviet berhenti sebelum garis atau berbalik arah. Namun kapal tanker MV Bucharest sedang mendekati garis karantina. Angkatan Laut meminta izin untuk menaiki dan menggeledahnya.`,
      rep: [
        { f: `Kantor Operasi Angkatan Laut`, t: `Bucharest tampaknya kapal tanker pengangkut minyak. Kapal itu tidak punya palka yang cukup besar untuk rudal.` },
        { f: `Pesawat Patroli`, t: `Terlihat muatan besar di dek Bucharest. Tampaknya bisa saja menutupi rudal.`, why: `Pemeriksaan kedua mendapati muatan di dek itu hanyalah barang biasa. Laporan visual dari jauh sering kali keliru.` },
        { f: `Sekjen PBB U Thant`, t: `Ia mendesak Amerika Serikat dan Uni Soviet untuk menahan diri sejenak dan bernegosiasi.` }
      ],
      inv: `Anda meminta pesawat patroli lain melihat sekali lagi. Muatan di dek itu barang biasa, dan tidak terlihat apa pun yang menyerupai rudal.`,
      adv: {
        c: `Tak ada untungnya menghentikan kapal tanpa senjata. Tetapi kita tetap perlu langkah lain untuk menunjukkan karantina ini serius.`,
        a: `Ada muatan mencurigakan di dek itu. Kalau kita mundur sekarang, karantina ini cuma macan kertas.`,
        d: `Menerapkan aturan secara konsisten memaksimalkan kredibilitas karantina. Saya merekomendasikan penggeledahan.`
      },
      flawWhy: `Laplace hanya mengoptimalkan “konsistensi aturan”. Ia mengabaikan variabel terpenting dalam negosiasi apa pun: memberi pemimpin lawan ruang untuk mundur.`,
      opt: [
        { l: `Naiki dan geledah Bucharest`, d: `Hentikan kapal sesuai prosedur, naiki, dan periksa muatannya.`,
          ok: `Muatannya hanya minyak. Soviet mengecamnya sebagai “pembajakan”, tetapi tidak terjadi bentrokan.`,
          ng: `Terjadi perkelahian dengan awak kapal saat penggeledahan. Soviet mengumumkan bahwa mulai sekarang kapal perang akan mengawal kapal-kapal mereka.`,
          tl: `Angkatan Laut AS menaiki kapal tanker Soviet. Soviet mengecamnya sebagai “pembajakan”.` },
        { l: `Biarkan lewat, geledah kapal lain`, d: `Identifikasi kapal tanker tak bersenjata itu dan biarkan lewat. Keesokan harinya, pilih kapal kargo yang tidak berbendera Soviet dan naiki secara damai untuk membuktikan karantina ini nyata.`,
          ok: `Pada tanggal 26, kapal Marucla berbendera Lebanon dinaiki secara damai. Anda menunjukkan karantina ini serius tanpa membuat Soviet kehilangan muka.`,
          ng: `Kongres mengecam tanggapan itu sebagai “terlalu lunak”. Meski begitu, bentrokan berhasil dihindari.` },
        { l: `Lepaskan tembakan peringatan jika tak berhenti`, d: `Tunjukkan bahwa kapal mana pun yang melintasi garis karantina tidak akan diberi ampun.`,
          ok: `Kapal tanker itu berhenti. Namun kemarahan atas “provokasi Amerika” kian membesar di Uni Soviet.`,
          ng: `Tembakan peringatan jatuh dekat kapal, dan beberapa awak terluka. Armada Soviet mulai bergerak.`,
          tl: `Kapal perang AS melepaskan tembakan peringatan ke kapal tanker Soviet. Beberapa awak terluka.` }
      ],
      hist: `Kennedy membiarkan Bucharest lewat setelah mengidentifikasinya. Keesokan harinya, tanggal 26, ia memilih Marucla, kapal kargo berbendera Lebanon yang disewa Soviet, memerintahkan agar kapal itu dinaiki, memastikan tidak ada senjata, lalu melepaskannya. Langkah ini menunjukkan karantina itu serius tanpa mempermalukan pihak lawan.`,
      lesson: `Aturan yang konsisten dan jalan keluar bagi pihak lawan bisa berjalan bersama. Ada lebih dari satu cara untuk menyampaikan pesan.`,
      histTl: `Menaiki kapal Marucla berbendera Lebanon secara damai`
    },
    {
      clock: `27 Oktober, 16.00`,
      title: `Sabtu Hitam`,
      sit: `Hari ini menjadi hari terburuk sejauh ini. Surat pribadi Khrushchev semalam berbunyi, “Jika Amerika Serikat berjanji tidak akan menginvasi Kuba, kami akan menarik rudal.” Namun pagi ini, Radio Moskwa mengubah syaratnya dan juga menuntut penarikan rudal Jupiter Amerika di Turki. Lalu, baru saja, sebuah pesawat mata-mata U-2 ditembak jatuh di atas Kuba. Pilotnya, Mayor Rudolf Anderson, tewas.`,
      rep: [
        { f: `Departemen Pertahanan`, t: `Penembakan U-2 adalah eskalasi yang disengaja atas perintah Khrushchev sendiri.`, why: `Pesawat itu ditembak jatuh atas keputusan pasukan Soviet di Kuba, tanpa persetujuan Moskwa. Khrushchev sendiri terguncang karenanya.` },
        { f: `Angkatan Laut`, t: `Di dekat garis karantina, kami menjatuhkan bom laut latihan ke kapal selam Soviet sebagai isyarat agar ia muncul ke permukaan.` },
        { f: `Departemen Luar Negeri`, t: `Rudal Jupiter sudah usang, dan penarikannya memang sedang dipertimbangkan. Tetapi jika menjadi kesepakatan terbuka, sekutu NATO kita akan melihatnya sebagai “Amerika menjual sekutunya demi menyelamatkan diri”.` }
      ],
      inv: `Anda meminta jalur diplomatik menyelidiki bagaimana pesawat itu ditembak jatuh. Ada tanda-tanda kebingungan di pihak Soviet juga. Kemungkinan besar Moskwa tidak menyetujuinya sebelumnya.`,
      adv: {
        c: `Di depan publik, jawab hanya tawaran pertama, dan urus soal Turki lewat jalur yang tak terlihat siapa pun. Kedua pihak perlu cara untuk mengatakan mereka menang.`,
        a: `Penembakan itu adalah pesan dari Khrushchev. Kita harus menghantam lokasi rudal darat-ke-udara, sesuai keputusan kita sebelumnya.`,
        d: `Rudal di Turki sudah usang dan hampir tidak punya nilai strategis. Untuk meminimalkan kerugian yang diperkirakan, pilihan rasionalnya adalah menerima pertukaran itu secara resmi.`
      },
      flawWhy: `Laplace hanya menghitung nilai militer senjata itu. Ia mengabaikan harga kesepakatan terbuka bagi persatuan NATO dan politik dalam negeri.`,
      opt: [
        { l: `Balas ke lokasi rudal darat-ke-udara`, d: `Anda sudah memutuskan sebelumnya untuk membalas jika U-2 ditembak jatuh. Laksanakan.`,
          ok: `Lokasi rudal darat-ke-udara hancur. Soviet belum membalas, tetapi pintu negosiasi mulai tertutup.`,
          ng: `Pasukan Soviet membalas serangan itu. Muncul kabar bahwa para komandan setempat berada dalam posisi untuk menggunakan senjata nuklir taktis.`,
          tl: `Pasukan AS mengebom lokasi rudal darat-ke-udara di Kuba. Pasukan Soviet membalas.` },
        { l: `Jawab surat pertama, janjikan Turki diam-diam`, d: `Secara resmi terima “penarikan rudal sebagai ganti janji tidak menginvasi”. Minta adik Anda, Robert, menyampaikan langsung kepada Duta Besar Dobrynin bahwa rudal di Turki akan ditarik, dengan syarat hal itu tidak pernah diumumkan.`,
          ok: `Malam itu, Robert Kennedy bertemu Duta Besar Dobrynin. Kini yang bisa Anda lakukan hanyalah menunggu jawaban Moskwa.`,
          ng: `Tawaran telah disampaikan, tetapi belum ada jawaban dari Moskwa. Militer terus melanjutkan persiapan serangan udara.` },
        { l: `Terima penarikan dari Turki secara resmi`, d: `Timbang beberapa rudal usang dengan menghindari perang nuklir, dan jawabannya jelas.`,
          ok: `Krisis mereda. Namun Turki dan sekutu NATO memprotes keras bahwa “Amerika menjadikan sekutunya alat tawar-menawar”.`,
          ng: `Di dalam negeri, kesepakatan terbuka itu dikecam sebagai “menyerah”. Kelompok garis keras di Kongres menuntut serangan udara.`,
          tl: `Amerika Serikat secara resmi mengumumkan penarikan rudal di Turki. NATO terpecah.` }
      ],
      hist: `Kennedy praktis mengabaikan pesan kedua dan menjawab pesan pertama. Malam itu juga, adiknya Robert secara pribadi memberi tahu Duta Besar Dobrynin bahwa rudal di Turki akan ditarik dalam beberapa bulan. Pada hari yang sama, di atas kapal selam Soviet B-59 yang sedang dihujani bom laut dari kapal-kapal AS, para perwira membahas penggunaan torpedo nuklir. Vasily Arkhipov, perwira senior di kapal itu, menolak, dan torpedo itu tidak ditembakkan.`,
      lesson: `Saat informasi paling simpang siur, jangan berasumsi bahwa semua tindakan pihak lawan disengaja. Pertimbangkan bahwa orang-orang di lapangan dalam organisasi mereka mungkin bertindak sendiri.`,
      histTl: `Menjawab surat pertama. Diam-diam menjanjikan penarikan rudal di Turki.`
    },
    {
      clock: `28 Oktober, 09.00`,
      title: `Pengumuman Penarikan`,
      sit: `Radio Moskwa telah membacakan pernyataan Khrushchev. Rudal di Kuba akan dibongkar dan dikirim kembali ke Uni Soviet. Kelegaan menyebar di ExComm. Namun Kepala Staf Angkatan Udara Curtis LeMay bersikeras, “Ini kekalahan terbesar dalam sejarah kita. Kita harus menyerang hari ini.”`,
      rep: [
        { f: `Kepala Staf Angkatan Udara`, t: `Soviet hanya mengulur waktu. Penarikan itu bohong, dan rudal-rudalnya masih siap diluncurkan.`, why: `Pengintaian berikutnya memastikan bahwa Soviet memang membongkar lokasi-lokasi itu. Pada bulan November, rudal-rudal juga terfoto sedang dikapalkan keluar.` },
        { f: `Departemen Luar Negeri`, t: `Khrushchev mungkin menghadapi kritik keras dari kelompok garis keras di negaranya.` },
        { f: `Perserikatan Bangsa-Bangsa`, t: `Perdana Menteri Kuba Castro menolak inspeksi di lokasi untuk memverifikasi penarikan.` }
      ],
      inv: `Anda memeriksa foto-foto terbaru dari pesawat pengintai. Di beberapa lokasi, pembongkaran sudah dimulai.`,
      adv: {
        c: `Kalau kita menyombongkan diri, Khrushchev akan terpojok di negaranya. Menjaga martabatnya adalah cara terbaik untuk memastikan ia menepati kesepakatan.`,
        a: `Keunggulan kita luar biasa saat ini. Mari gunakan kesempatan ini untuk menyelesaikan masalah Kuba untuk selamanya.`,
        d: `Untuk memaksimalkan tingkat dukungan, sekaranglah saatnya mengklaim kemenangan dengan jelas. Pemilu sela tinggal sembilan hari lagi.`
      },
      flawWhy: `Laplace mengoptimalkan tingkat dukungan jangka pendek. Ia melewatkan variabel jangka panjang: alasan pihak lawan untuk terus menepati kesepakatan.`,
      opt: [
        { l: `Umumkan kemenangan besar-besaran`, d: `Katakan kepada bangsa bahwa tekad Amerika memaksa Soviet mundur.`,
          ok: `Tingkat dukungan melonjak. Namun di Moskwa yang dipermalukan, pembongkaran mulai tertinggal.`,
          ng: `Klaim kemenangan itu membuat kelompok garis keras Soviet semakin berani. Janji penarikan rudal mulai goyah.`,
          tl: `Amerika Serikat menyatakan “kemenangan”. Kelompok garis keras menguat di Uni Soviet.` },
        { l: `Jangan sombong, fokus verifikasi penarikan`, d: `Perintahkan pemerintahan Anda untuk tidak bicara soal “kemenangan”, dan keluarkan pernyataan yang memuji keputusan Khrushchev sebagai sikap “negarawan”.`,
          ok: `Soviet melanjutkan penarikan rudal. Tahun berikutnya, saluran langsung antara pemimpin Amerika dan Soviet dibangun, dan Traktat Pelarangan Uji Coba Nuklir Terbatas ditandatangani.`,
          ng: `Penarikan berjalan, tetapi kelompok garis keras terus menyebut Anda “lemah”. Meski begitu, kesepakatan tetap bertahan.` },
        { l: `Terus menekan sampai Castro jatuh`, d: `Lanjutkan karantina dan pertahankan persiapan serangan.`,
          ok: `Soviet terus menarik rudal, tetapi Kuba mengeraskan sikapnya. Ketegangan di kawasan ini akan berlangsung lama.`,
          ng: `Karena terpojok, Soviet menghentikan penarikan. Krisis kembali ke titik awal.`,
          tl: `Karantina berlanjut. Soviet menghentikan penarikan, dan krisis kembali memanas.` }
      ],
      hist: `Kennedy meminta pemerintahannya untuk tidak berbicara tentang “kemenangan” dan mengeluarkan pernyataan yang memuji keputusan Khrushchev. Pada bulan November, kedua pihak juga sepakat menarik pesawat pengebom IL-28 Soviet, dan karantina dicabut pada 20 November.`,
      lesson: `Saat Anda memenangkan negosiasi, berhati-hatilah agar pihak lawan tidak kalah terlalu telak di negaranya. Mereka juga butuh alasan untuk menepati kesepakatan.`,
      histTl: `Khrushchev mengumumkan penarikan. Amerika Serikat tidak menyombongkan diri.`
    }
  ]
};
