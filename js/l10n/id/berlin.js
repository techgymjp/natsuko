window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.berlin = {
  title: `Jembatan Udara Berlin`,
  sub: `Memberi Makan Dua Juta Orang dari Udara`,
  year: `1948 sampai 1949`,
  place: `Markas Pemerintahan Militer AS, Berlin, Jerman`,
  role: `Gubernur Militer AS di Jerman`,
  roleNote: `Di posisi Jenderal Lucius D. Clay dan Mayor Jenderal William H. Tunner, yang menjalankan jembatan udara`,
  meters: [`Pasokan di Berlin Barat`, `Kepercayaan Warga Berlin`, `Ruang Menghindari Perang`],
  intro: [
    `Pada 1945, Jerman yang kalah dibagi menjadi empat zona, diduduki Amerika Serikat, Britania, Prancis, dan Uni Soviet.`,
    `Ibu kota, Berlin, berada jauh di dalam zona Soviet, dan kota itu sendiri terbagi di antara empat kekuatan. Sekitar dua juta orang tinggal di Berlin Barat, bagian yang dikuasai tiga kekuatan Barat.`,
    `Pada Juni 1948, kekuatan Barat memperkenalkan mata uang baru di zona mereka. Soviet bereaksi dengan murka.`,
    `Anda adalah Gubernur Militer AS di Jerman. Baru saja datang kabar bahwa kereta api ke Berlin berhenti.`
  ],
  endings: [
    { title: `Blokade Dipatahkan`, text: `Blokade berakhir tanpa satu tembakan pun. Hari-hari menopang sebuah kota dari udara mengikat erat warga Berlin Barat dengan Barat.` },
    { title: `Kemenangan yang Membeku`, text: `Berlin Barat terselamatkan. Namun musim dingin dengan pasokan langka terasa panjang dan meninggalkan luka dalam pada warga dan kehidupan mereka.` },
    { title: `Kota yang Dilepaskan`, text: `Anda tak mampu menopang Berlin Barat. Warganya berhenti percaya pada janji-janji Barat.` }
  ],
  epilogue: `Dalam sejarah, Uni Soviet mencabut blokade pada 12 Mei 1949. Jembatan udara berlanjut hingga akhir September untuk menimbun persediaan, dan seluruhnya sekitar 2,3 juta ton pasokan diterbangkan. Sekitar 100 orang, termasuk awak pesawat Amerika dan Britania serta pekerja Jerman, tewas dalam kecelakaan terkait jembatan udara. Pada 1949 juga, Barat mendirikan Pakta Pertahanan Atlantik Utara (NATO), dan Jerman terbelah menjadi dua negara, Timur dan Barat.`,
  turns: [
    {
      clock: `24 Juni 1948`,
      title: `Blokade`,
      sit: `Dengan alasan “kesulitan teknis,” Soviet memutus semua jalur kereta, jalan, dan kanal dari zona Barat ke Berlin Barat. Listrik dari pembangkit di sektor Soviet juga diputus. Berlin Barat hanya punya persediaan makanan sekitar sebulan dan batu bara sekitar satu setengah bulan. Dengan jalur darat tertutup, yang tersisa hanya tiga koridor udara yang menghubungkan zona Barat dan Berlin. Penggunaannya diatur secara tertulis dalam perjanjian yang dibuat empat kekuatan setelah perang.`,
      rep: [
        { f: `Angkatan Udara AS di Eropa`, t: `Kami punya sekitar 100 pesawat angkut bermesin ganda C-47 di Eropa. Masing-masing bisa membawa sekitar 3 ton.` },
        { f: `Pejabat Senior di Washington`, t: `Mustahil memberi makan kota berpenduduk dua juta orang dari udara, berapa pun pesawat yang dikumpulkan. Kita harus keluar dari Berlin Barat selagi bisa.`, why: `Jembatan udara mendatangkan pesawat angkut besar C-54 dan memperbaiki metodenya. Menjelang musim semi berikutnya, rata-rata sekitar 8.000 ton diterbangkan per hari. Pejabat itu menilai batasnya hanya dari kapasitas awal.` },
        { f: `Pemerintah Kota Berlin Barat`, t: `Kota ini membutuhkan beberapa ribu ton makanan dan batu bara per hari.` }
      ],
      inv: `Anda menyuruh pakar angkutan menghitung ulang. Pesawat besar bermesin empat C-54 bisa membawa sekitar 10 ton. Jika pesawat dikumpulkan dari seluruh dunia dan diterbangkan siang malam, kebutuhan kota mungkin bisa nyaris terpenuhi.`,
      adv: {
        c: `Mundur berarti menyerahkan dua juta orang kepada Soviet, dan mengirim tank berisiko perang. Di udara, tak ada bentrokan kecuali mereka menembak.`,
        a: `Kita berhak memakai jalan. Terobos dengan konvoi bersenjata dan tunjukkan bahwa blokade itu sia-sia.`,
        d: `Dibandingkan kebutuhan kota, kapasitas kita sekarang hanya bisa menutup kurang dari 10% lewat udara. Pilihan rasional adalah bersiap mundur.`
      },
      flawWhy: `Laplace memasukkan jumlah pesawat angkut yang ada saat ini. Ia tidak mempertimbangkan bahwa mengumpulkan pesawat dan mengubah metode bisa melipatgandakan kapasitas berkali-kali.`,
      opt: [
        { l: `Bersiap mundur dari Berlin Barat`, d: `Jembatan udara tak mungkin berhasil. Hindari perang dan tarik staf serta pasokan Barat.`,
          ok: `Pertempuran terhindar. Namun warga Berlin Barat merasa ditinggalkan.`,
          ng: `Desas-desus penarikan menyebar, dan Berlin Barat jatuh dalam kekacauan. Negara-negara di Eropa Barat mulai meragukan janji Amerika.`,
          tl: `Barat mengumumkan akan meninggalkan Berlin Barat. Seluruh Berlin jatuh ke bawah kendali Soviet.` },
        { l: `Mulai jembatan udara`, d: `Segera terbangkan pesawat angkut yang ada. Bersamaan itu, kumpulkan pesawat yang lebih besar dari seluruh dunia.`,
          ok: `Pada 26 Juni, pesawat angkut Amerika mulai terbang ke Berlin. Britania juga memulai jembatan udaranya sendiri. Deru pesawat angkut di atas Berlin Barat tak pernah berhenti.`,
          ng: `Jembatan udara dimulai, tetapi pada hari-hari pertama hanya membawa sebagian kecil kebutuhan kota.` },
        { l: `Terobos lewat jalan dengan konvoi bersenjata`, d: `Kirim iring-iringan truk di jalan, dikawal pasukan tempur.`,
          ok: `Konvoi mencapai Berlin. Namun Soviet memusatkan pasukan di perbatasan zona dan menegaskan konvoi berikutnya tidak akan lolos.`,
          ng: `Pasukan Soviet menutup jalan, dan konvoi tertahan dengan senjata teracung di kedua pihak.`,
          tl: `Konvoi bersenjata AS masuk zona Soviet. Berhadapan dengan pasukan Soviet, ketegangan melonjak.` }
      ],
      hist: `Clay memutuskan mulai menerbangkan pasokan. Pada 26 Juni, pesawat angkut Amerika mulai terbang ke Berlin, dan Britania memulai jembatan udaranya sendiri. Konon ketika Clay menelepon Jenderal Curtis LeMay dari Angkatan Udara dan bertanya, “Bisakah Anda mengangkut batu bara?”, LeMay menjawab, “Kami bisa mengangkut apa saja.”`,
      lesson: `Jangan menilai hanya dari apakah kekuatan Anda sekarang cukup. Tanyakan dulu apakah ada cara untuk melipatgandakannya.`,
      histTl: `Memulai jembatan udara ke Berlin pada 26 Juni`
    },
    {
      clock: `Juli 1948`,
      title: `Tank atau Sayap?`,
      sit: `Jembatan udara berlanjut, tetapi masih belum mampu membawa kebutuhan kota. Clay sudah lama yakin bahwa jika konvoi melaju di jalan dengan pasukan tempur sebagai pengawal, Soviet tidak akan mengganggu. Di Washington, perdebatan apakah hal itu patut dicoba masih berlanjut. Rapat dengan Presiden sudah dekat.`,
      rep: [
        { f: `Kepala Staf Gabungan`, t: `Pasukan Soviet di sekitar Jerman jauh melebihi pasukan Barat. Jika terjadi bentrokan di darat, pasukan AS di Berlin tak akan bertahan.` },
        { f: `Intelijen Setempat`, t: `Soviet tak akan pernah menembaki konvoi. Mereka hanya akan sedikit menutup jalan untuk pamer.`, why: `Tak ada yang tahu sejauh mana Soviet akan bertindak. Konvoi yang terhenti di jembatan atau jalan yang ditutup harus memilih antara menerobos atau berbalik. Menerobos berarti bertempur. Berbalik akan menunjukkan kelemahan Barat.` },
        { f: `Angkatan Udara`, t: `Jika kita mendatangkan C-54 besar dari Pasifik dan dari dalam negeri, kita bisa membawa jauh lebih banyak. Tetapi pangkalan harus diperluas dan awaknya harus dicari.` }
      ],
      inv: `Anda menyuruh orang memeriksa pergerakan Soviet. Ada satuan zeni di sepanjang jalan. Mereka bisa menutup jembatan dengan menyatakannya “sedang diperbaiki.” Tak ada yang bisa memastikan apakah mereka akan menembak.`,
      adv: {
        c: `Sekali konvoi berangkat, tak bisa ditarik lagi. Jembatan udara bisa diteruskan atau dihentikan.`,
        a: `Tunjukkan kekuatan dan mereka akan mundur. Patahkan blokade dengan konvoi.`,
        d: `Menurut perkiraan saya, jika C-54 dikumpulkan, peluang kita mendekati tonase yang dibutuhkan menjelang musim dingin cukup besar.`
      },
      flawWhy: `Ares berasumsi Soviet tidak akan menembak. Asumsi itu hanya harapan, dan jika keliru, harganya adalah perang.`,
      opt: [
        { l: `Desak Washington mengirim konvoi bersenjata`, d: `Tegaskan bahwa konvoi bukan pengganti jembatan udara. Itu langkah untuk mematahkan blokade secara frontal.`,
          ok: `Dalam rapat di Washington, Presiden Truman menolak konvoi. Sebagai gantinya, ia memutuskan mengirim lebih banyak pesawat angkut besar C-54 dan memperluas jembatan udara sungguh-sungguh.`,
          ng: `Perdebatan konvoi menegangkan hubungan dengan Washington. Meski begitu, perluasan jembatan udara disetujui.` },
        { l: `Perluas jembatan udara, minta pesawat besar`, d: `Buang gagasan konvoi. Minta Washington mengirim C-54 dalam jumlah besar dan pangkalan yang lebih besar.`,
          ok: `Washington segera memutuskan mengirim lebih banyak C-54. Waktu yang seharusnya habis untuk berdebat dipakai memperbaiki pangkalan.`,
          ng: `Tambahan pesawat disetujui, tetapi pesawat dan awaknya butuh waktu untuk tiba.`,
          tl: `Gubernur Militer membuang gagasan konvoi dan hanya meminta lebih banyak pesawat angkut.` },
        { l: `Berunding dan tarik mata uang baru di Berlin`, d: `Hilangkan penyebab blokade dan buat mereka membuka kembali jalan.`,
          ok: `Sebagian pasokan mulai tiba lewat darat. Namun warga Berlin Barat memandangnya sebagai Barat menyerah pada tekanan.`,
          ng: `Penarikan mata uang tidak memuaskan Soviet. Mereka menuntut pembentukan negara Jerman Barat dihentikan sama sekali.`,
          tl: `Barat menarik mata uang baru di Berlin. Soviet mengajukan tuntutan berikutnya.` }
      ],
      hist: `Pada Juli, Clay mendesak keras Washington untuk mengirim konvoi bersenjata lewat jalan. Dalam rapat akhir Juli, Presiden Truman menolaknya. Sebagai gantinya, ia memutuskan mengirim jauh lebih banyak pesawat angkut besar C-54 ke Eropa dan memperluas jembatan udara sungguh-sungguh. Kebijakan bertahan di Berlin tidak berubah.`,
      lesson: `Makin keras langkahnya, makin sedikit Anda boleh berasumsi tentang reaksi pihak lawan. Bandingkan apakah Anda bisa mundur jika ternyata keliru.`,
      histTl: `Konvoi ditolak, dan jembatan udara diperluas dengan lebih banyak C-54`
    },
    {
      clock: `13 Agustus 1948`,
      title: `Jumat Kelam`,
      sit: `Pada akhir Juli, Mayor Jenderal William Tunner datang untuk menata ulang jembatan udara. Semasa perang, ia menjalankan jembatan udara melintasi Himalaya, yang dikenal sebagai “the Hump.” Kini Jumat, 13 Agustus. Awan rendah dan hujan menutupi Bandara Tempelhof. Sebuah C-54 melewati ujung landasan dan terbakar, dan pesawat lain jatuh saat mendarat. Pesawat angkut terus berdatangan di atas Berlin, berputar bertingkat pada ketinggian berbeda. Tunner sendiri berada di salah satunya.`,
      rep: [
        { f: `Menara Kendali Tempelhof`, t: `Jika kita tahan mereka di atas, awan akan segera tersibak. Kita bisa menurunkan mereka satu per satu.`, why: `Cuaca tidak segera membaik. Pesawat angkut dengan bahan bakar terbatas, berputar bertumpuk di langit sempit, hanya memperbesar peluang tabrakan di udara.` },
        { f: `Kantor Cuaca`, t: `Awan rendah diperkirakan bertahan cukup lama.` },
        { f: `Pilot Pesawat Angkut`, t: `Langit penuh sesak. Radio dipenuhi pesawat yang menunggu instruksi menara.` }
      ],
      inv: `Anda memeriksa laporan cuaca terbaru. Tak ada tanda awan akan tersibak. Pesawat yang menunggu di atas hanya punya bahan bakar terbatas.`,
      adv: {
        c: `Sudah ada kecelakaan. Hentikan seluruh jembatan udara sampai kita yakin aman.`,
        a: `Kita harus mendaratkan sebanyak mungkin pesawat. Tahan di atas dan turunkan bergiliran.`,
        d: `Makin banyak pesawat menunggu di atas, makin cepat risiko tabrakan naik. Pulangkan semuanya ke pangkalan dan tata ulang alirannya.`
      },
      flawWhy: `Minerva terpaku pada kecelakaannya. Bahaya sebenarnya adalah sistem yang membiarkan pesawat menumpuk di atas saat cuaca buruk. Menghentikan jembatan udara akan membuat Berlin kehabisan pasokan.`,
      opt: [
        { l: `Tahan di udara dan daratkan bergiliran`, d: `Tunggu awan tersibak, lalu daratkan satu per satu.`,
          ok: `Sebagian pesawat berhasil mendarat, tetapi kekacauan di atas berlanjut. Hanya keberuntungan tak ada kecelakaan besar.`,
          ng: `Nyaris tabrakan menumpuk di antara pesawat yang menunggu, dan pesawat yang kehabisan bahan bakar harus dialihkan ke bandara lain.`,
          tl: `Pesawat angkut menumpuk di atas Berlin, dan risiko kecelakaan memuncak.` },
        { l: `Pulangkan semua dan tulis ulang aturan terbang`, d: `Pulangkan setiap pesawat yang tak bisa mendarat ke pangkalannya di Barat. Mulai sekarang, terbang dengan jeda tetap dan tak pernah mencoba mendarat dua kali. Pesawat yang tak bisa mendarat langsung pulang.`,
          ok: `Tunner memulangkan semua pesawat di atas. Sejak itu, pesawat angkut terbang berjarak beberapa menit dengan kecepatan sama dan mendarat dengan instrumen dalam cuaca apa pun. Saat bongkar muat, awak tetap di dekat pesawat, dan truk mengantarkan camilan.`,
          ng: `Sampai semua terbiasa dengan aturan baru, tonase turun untuk sementara.` },
        { l: `Hentikan penerbangan saat cuaca buruk`, d: `Utamakan keselamatan. Terbangkan muatan pada hari cerah.`,
          ok: `Kecelakaan berkurang. Namun hari cerah saja tak cukup membawa pasokan.`,
          ng: `Pada musim gugur, hari berkabut terus beruntun, dan pesawat angkut tak terbang berhari-hari.`,
          tl: `Jembatan udara berhenti saat cuaca buruk. Kabut musim gugur memangkas tajam hari terbang.` }
      ],
      hist: `Pada 13 Agustus, Tunner memulangkan semua pesawat angkut yang menunggu di atas. Lalu ia menetapkan aturan bahwa setiap pesawat hanya mencoba mendarat sekali dan kembali ke pangkalan jika gagal. Pesawat angkut terbang dalam aliran tak terputus dengan jeda tetap dan mendarat dengan instrumen dalam cuaca apa pun. Waktu bongkar juga dipangkas, dan tonase naik tajam.`,
      lesson: `Saat terjadi kecelakaan, jangan hanya berpikir antara berhenti atau lanjut. Bangun ulang sistem yang menimbulkan bahaya.`,
      histTl: `Memulangkan semua pesawat yang menunggu dan menata ulang prosedur jembatan udara`
    },
    {
      clock: `November 1948`,
      title: `Batu Bara untuk Musim Dingin`,
      sit: `Musim dingin tiba, dan Berlin makin sering diselimuti kabut tebal. Tonase menurun. Sebagian besar muatan jembatan udara adalah batu bara. Jika batu bara untuk pemanas, listrik, dan pabrik tidak cukup, orang bukan hanya kedinginan tetapi juga kehilangan pekerjaan. Pada September, politisi Berlin Barat Ernst Reuter berbicara di hadapan rapat akbar ratusan ribu orang: “Bangsa-bangsa di dunia, pandanglah kota ini.” Soviet mendesak warga Berlin Barat datang ke sektor timur untuk mengambil jatah.`,
      rep: [
        { f: `Pemerintah Kota Berlin Barat`, t: `Kami membangun bandara baru di Tegel. Banyak warga bekerja dengan tangan, dan akan segera siap.` },
        { f: `Pengumuman Soviet`, t: `Warga Berlin Barat dalam jumlah besar mendaftar jatah di Timur.`, why: `Hanya sebagian kecil warga Berlin Barat yang mendaftar jatah di Timur. Kebanyakan memilih bertahan menghadapi dingin dan makanan yang seadanya.` },
        { f: `Kantor Pasokan Listrik`, t: `Jika batu bara menipis, listrik ke rumah harus dibatasi hanya beberapa jam sehari.` }
      ],
      inv: `Anda menanyai pejabat di tiap distrik. Hanya sebagian kecil warga Berlin Barat yang mendaftar jatah di Timur.`,
      adv: {
        c: `Orang mulai beralih ke jatah Soviet. Sekalipun hanya untuk musim dingin, kita harus menerima syarat Soviet dan membuka kembali jalan.`,
        a: `Datangkan lebih banyak pesawat angkut dan terbangkan batu bara, dan kita bisa melewati musim dingin. Tak ada alasan mundur sekarang.`,
        d: `Per ton, makanan paling banyak menjaga orang tetap hidup. Potong batu bara dan utamakan makanan.`
      },
      flawWhy: `Laplace hanya membandingkan kalori dalam makanan. Jika batu bara berhenti, listrik, air, saluran limbah, dan pabrik juga berhenti, dan seluruh kehidupan kota runtuh.`,
      opt: [
        { l: `Utamakan makanan, batu bara seminimal mungkin`, d: `Pastikan tak ada yang kelaparan. Minta warga bertahan dalam dingin.`,
          ok: `Makanan cukup. Namun pemadaman bertambah, pabrik berhenti, dan makin banyak orang kehilangan pekerjaan.`,
          ng: `Pembangkit nyaris kehabisan batu bara, bahkan rumah sakit dan sistem air hampir berhenti.`,
          tl: `Penerbangan batu bara dipangkas. Listrik padam, serta pabrik dan rumah sakit menderita dalam dingin.` },
        { l: `Tambah pesawat angkut, dahulukan batu bara`, d: `Minta Washington mengirim lebih banyak C-54 lagi. Berikan sebagian besar muatan untuk batu bara dan batasi listrik rumah beberapa jam sehari. Kebut bandara baru hingga rampung.`,
          ok: `Bandara baru di Tegel mulai dipakai. Rumah hanya mendapat listrik beberapa jam sehari, tetapi warga menahan dingin dan mulai melewati musim dingin.`,
          ng: `Hari berkabut terus berlanjut, dan tonase di bawah rencana. Warga menjalani musim dingin yang gelap dan dingin.` },
        { l: `Terima syarat Soviet, buka jalan musim dingin`, d: `Izinkan mata uang zona Soviet di Berlin Barat, dan buat jalan dibuka kembali.`,
          ok: `Truk mulai melaju lagi. Namun ekonomi Berlin Barat tergelincir ke tangan Soviet.`,
          ng: `Jalan hanya dibuka sedikit, dan Soviet membatasi lalu lintas dengan ketat. Warga merasa Barat mengkhianati mereka.`,
          tl: `Barat menerima syarat Soviet. Mata uang zona Soviet menyebar di Berlin Barat.` }
      ],
      hist: `Sepanjang musim dingin, sebagian besar muatan jembatan udara adalah batu bara. Listrik rumah dibatasi beberapa jam sehari, dan warga menahan dingin dengan sedikit pemanas. Di Tegel, warga membangun bandara baru dengan tangan dan merampungkannya dalam sekitar tiga bulan. Pemerintahan Truman menyetujui lebih banyak lagi C-54. Hanya sebagian kecil warga Berlin Barat mendaftar jatah di Timur.`,
      lesson: `Yang harus Anda topang bukan tiap angka secara terpisah, melainkan seluruh sistem kehidupan sehari-hari. Cari dulu bagian yang, jika berhenti, merobohkan semuanya.`,
      histTl: `Mengutamakan batu bara dan membangun bandara baru di Tegel`
    },
    {
      clock: `April 1949`,
      title: `Akhir Blokade`,
      sit: `Menjelang musim semi, jembatan udara rata-rata membawa sekitar 8.000 ton per hari. Pada 16 April, sekitar 13.000 ton diterbangkan dalam sehari. Barat juga mempertahankan blokade balasan yang menghentikan barang menuju zona Soviet. Di Perserikatan Bangsa-Bangsa, wakil Soviet mulai memberi isyarat akan mencabut blokade. Sebagian orang menduga Soviet akan menuntut penghentian rencana Barat membentuk negara Jerman Barat.`,
      rep: [
        { f: `Departemen Luar Negeri`, t: `Tampaknya, sebagai imbalan pencabutan blokade, Soviet hanya meminta pertemuan empat menteri luar negeri.` },
        { f: `Pejabat Senior di Washington`, t: `Soviet tak akan pernah mencabut blokade kecuali kita menghentikan pembentukan negara Jerman Barat.`, why: `Pada akhirnya, Soviet mencabut blokade tanpa pembentukan Jerman Barat dihentikan. Kesepakatannya: kedua pihak mencabut blokade dan para menteri luar negeri bertemu.` },
        { f: `Angkatan Udara`, t: `Sekalipun blokade dicabut, tak ada jaminan jalur darat segera berjalan normal.` }
      ],
      inv: `Anda menyuruh saluran diplomatik menjajaki Soviet. Wakil mereka tampaknya tidak menjadikan penghentian negara Jerman Barat sebagai syarat pencabutan blokade.`,
      adv: {
        c: `Menghilangkan risiko perang yang utama. Tunda negara Jerman Barat jika terpaksa, dan pastikan blokade berakhir.`,
        a: `Jembatan udara sedang menang. Kita tak perlu berunding. Cukup tunggu blokade runtuh.`,
        d: `Tak banyak ruginya berunding. Namun untuk berjaga jika jalan ditutup lagi, sebaiknya jembatan udara diteruskan dulu.`
      },
      flawWhy: `Minerva bergantung pada laporan bahwa “blokade tak akan dicabut kecuali negara itu dihentikan.” Kenyataannya, blokade berakhir dengan konsesi yang jauh lebih kecil.`,
      opt: [
        { l: `Tunda negara Jerman Barat demi akhiri blokade`, d: `Buat konsesi besar jika perlu, tetapi pastikan blokade berakhir.`,
          ok: `Blokade dicabut. Namun warga Jerman Barat memandangnya sebagai Barat menyerah pada tekanan.`,
          ng: `Melihat konsesi itu, Soviet mengajukan tuntutan lagi. Perundingan berlarut-larut.`,
          tl: `Barat menunda negara Jerman Barat. Soviet menuntut lebih, dan perundingan berlarut.` },
        { l: `Setuju ditukar rapat menlu, jalur udara terus`, d: `Sepakati bahwa kedua pihak mencabut blokade dan empat menteri luar negeri bertemu. Teruslah menimbun persediaan lewat udara sampai jalur darat jelas berjalan.`,
          ok: `Tepat lewat tengah malam 12 Mei, blokade dicabut. Saat kendaraan pertama menuju Berlin melewati pos pemeriksaan, kerumunan bersorak. Jembatan udara berlanjut hingga akhir September untuk menimbun persediaan.`,
          ng: `Blokade dicabut, tetapi Soviet memperlambat lalu lintas jalan dengan prosedur remeh. Meneruskan jembatan udara terbukti berguna.` },
        { l: `Tolak berunding, tunggu blokade runtuh`, d: `Jembatan udara berjalan cukup baik. Tak perlu bertemu mereka di tengah jalan.`,
          ok: `Jembatan udara berlanjut. Namun tak ada lagi yang bisa mengatakan kapan blokade akan berakhir.`,
          ng: `Tak ingin kehilangan muka, Soviet mengeraskan sikap. Blokade berlarut makin lama.`,
          tl: `Barat menolak berunding. Blokade dan jembatan udara berlanjut makin lama.` }
      ],
      hist: `Pada awal Mei 1949, Amerika Serikat dan Uni Soviet sepakat mengakhiri blokade. Pada 12 Mei, Soviet mencabut blokade, dan Barat mencabut blokade balasannya. Kesepakatannya: kedua blokade berakhir dan empat menteri luar negeri bertemu. Pembentukan Jerman Barat tidak dihentikan, dan pada akhir Mei Undang-Undang Dasar Republik Federal Jerman diumumkan. Jembatan udara berlanjut hingga akhir September untuk menimbun persediaan. Clay mundur sebagai Gubernur Militer tak lama setelah blokade berakhir.`,
      lesson: `Saat kemenangan sudah di depan mata, itulah saatnya menawarkan jalan keluar yang bisa diterima pihak lawan. Tetapi jangan percaya penuh pada kesepakatan itu. Tetaplah waspada.`,
      histTl: `Blokade dicabut pada 12 Mei`
    }
  ]
};
