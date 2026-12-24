window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.qf32 = {
  title: `Qantas Penerbangan 32`,
  sub: `Raksasa yang Rusak dan 469 Orang`,
  year: `November 2010`,
  place: `Kokpit Qantas Penerbangan 32 (Airbus A380)`,
  role: `Kapten`,
  roleNote: `Di posisi Kapten Richard de Crespigny`,
  meters: [`Margin Pesawat`, `Kerja Sama di Kokpit`, `Keselamatan dan Ketenangan Penumpang`],
  intro: [
    `Pagi 4 November 2010. Bandara Changi, Singapura.`,
    `Qantas Penerbangan 32, yang terbang dari London ke Sydney, lepas landas dari Singapura. Pesawatnya adalah jet penumpang terbesar di dunia, Airbus A380.`,
    `Ada 469 penumpang dan awak di dalamnya. Di kokpit duduk lima pilot, termasuk para kapten yang ikut untuk pemeriksaan rutin.`,
    `Anda adalah kapten. Beberapa menit setelah mulai menanjak, dua dentuman keras terdengar dari arah sayap kiri.`
  ],
  endings: [
    { title: `Seluruh 469 Selamat`, text: `Setiap penumpang dan awak turun dari pesawat dengan kaki sendiri. Satu keputusan tenang demi satu keputusan membawa raksasa yang rusak itu kembali ke tanah.` },
    { title: `Pendaratan yang Babak Belur`, text: `Setiap nyawa selamat. Namun keraguan menggerogoti margin Anda, dan keadaan nyaris melewati titik tanpa kembali.` },
    { title: `Tak Tersisa Margin`, text: `Keputusan demi keputusan, Anda menghabiskan margin yang tersisa. Pesawat dan penumpangnya berakhir di ambang bencana.` }
  ],
  epilogue: `Dalam sejarah, Penerbangan 32 kembali ke Bandara Changi sekitar dua jam setelah lepas landas, dan seluruh 469 penumpang serta awak selamat. Biro Keselamatan Transportasi Australia (ATSB) menemukan bahwa sebuah pipa oli tipis di dalam mesin dibuat dengan dinding terlalu tipis akibat kesalahan produksi, dan pipa itu retak. Oli yang bocor terbakar, dan sebuah cakram turbin pecah serta terlontar keluar dari mesin. Qantas sempat menghentikan operasi armada A380-nya, dan produsen mesin, Rolls-Royce, memeriksa mesin sejenis serta mengganti suku cadang.`,
  turns: [
    {
      clock: `Sekitar 4 menit setelah lepas landas`,
      title: `Dua Dentuman`,
      sit: `Saat menanjak melewati sekitar 7.000 kaki, dua dentuman keras terdengar dari arah sayap kiri. Peringatan untuk mesin No. 2 (mesin dalam di sayap kiri) berbunyi, dan peringatan lain mulai bermunculan satu demi satu di layar kokpit. Pesawat masih terbang normal. Bahan bakarnya masih cukup untuk mencapai Sydney.`,
      rep: [
        { f: `Kopilot`, t: `Mesin No. 2 gagal. Peringatan hidraulis, listrik, dan bahan bakar bermunculan satu demi satu.` },
        { f: `Pramugari`, t: `Seorang penumpang di kursi jendela kiri mengatakan ada lubang di sayap dan sesuatu menyembur keluar.` },
        { f: `Aturan Umum di Buku Panduan`, t: `A380 dirancang terbang aman dengan tiga mesin tersisa setelah kehilangan satu. Begitu prosedur kegagalan mesin selesai, kita bisa berbalik dan langsung mendarat.`, why: `Serpihan dari mesin menembus sayap kiri serta merusak tangki bahan bakar, hidraulis, dan kabel listrik. Kerusakannya jauh melampaui satu mesin.` }
      ],
      inv: `Anda menyuruh seorang awak ke kabin untuk melihat sayap kiri lewat jendela. Ada lubang di permukaan atas sayap, dan sesuatu yang tampak seperti bahan bakar mengalir keluar. Kerusakannya tidak terbatas pada mesin.`,
      adv: {
        c: `Pesawat masih stabil. Tahan ketinggian, berputar-putar, dan minta semua orang mencari tahu apa yang rusak.`,
        a: `Jika cuma satu mesin, yang terbaik adalah langsung kembali dan mendarat. Makin lama di udara, makin besar bahayanya.`,
        d: `Berat pendaratan kita jauh melampaui batas. Menurut angka, langkah pertama paling aman adalah membuang bahan bakar dan mengurangi berat.`
      },
      flawWhy: `Ares berasumsi bahwa “hanya satu mesin yang rusak.” Kenyataannya, sayap, bahan bakar, hidraulis, dan kelistrikan semuanya rusak. Mendarat tanpa lebih dulu mencari tahu apa yang masih berfungsi dan apa yang tidak adalah berbahaya.`,
      opt: [
        { l: `Berbalik dan segera mendarat`, d: `Putar balik, kembali ke Bandara Changi, dan langsung mendarat.`,
          ok: `Pesawat mengarah ke landasan. Namun pendekatan dilakukan tanpa tahu apa yang sudah tidak berfungsi, dan kokpit meraba-raba sepanjang jalan.`,
          ng: `Di tengah pendekatan, awak sadar bahwa mereka mengandalkan peralatan yang sudah tak berfungsi. Mereka harus go-around, dan kehilangan margin lebih banyak lagi.`,
          tl: `Awak berbalik tanpa memeriksa kerusakan dan melakukan pendekatan tanpa mengetahui kondisi pesawat.` },
        { l: `Tahan ketinggian, periksa dalam pola tunggu`, d: `Berhenti menanjak, terbang datar, dan beri tahu pengatur lalu lintas udara bahwa ada keadaan darurat. Terbang dalam pola tunggu dekat bandara dan tangani peringatan satu per satu.`,
          ok: `Pengatur lalu lintas udara menyediakan ruang udara untuk Anda menunggu. Dengan waktu di tangan, kokpit membagi tugas dan mulai menangani peringatan.`,
          ng: `Anda masuk pola tunggu, tetapi peringatan terus bertambah. Dengan bahan bakar bocor, waktu Anda terbatas.` },
        { l: `Buang bahan bakar dulu, pikirkan nanti`, d: `Jadikan pengurangan berat pendaratan prioritas utama dan mulai membuang bahan bakar.`,
          ok: `Sebagian bahan bakar terbuang. Namun gambaran utuh kerusakan jadi tertunda.`,
          ng: `Sistem bahan bakar juga rusak, dan pembuangan tidak berjalan sesuai rencana. Anda kehilangan waktu.`,
          tl: `Awak mulai membuang bahan bakar sebelum memeriksa kerusakan dan kehilangan waktu.` }
      ],
      hist: `Kapten de Crespigny menghentikan tanjakan, terbang datar, dan menyatakan “PAN PAN” (panggilan mendesak, satu tingkat di bawah panggilan bahaya) kepada pengatur lalu lintas udara. Pesawat masuk pola tunggu dekat Singapura, dan kelima pilot membagi tugas untuk mencari tahu kerusakannya.`,
      lesson: `Laporan pertama biasanya hanya menunjukkan sebagian kerusakan. Jika Anda punya waktu untuk bertindak, lihat dulu gambaran utuhnya.`,
      histTl: `Terbang datar dan mulai memeriksa kerusakan sambil menunggu`
    },
    {
      clock: `Sekitar 10 menit setelah lepas landas`,
      title: `Peringatan Tanpa Henti`,
      sit: `Daftar periksa terus muncul di layar kokpit (ECAM). Jumlahnya puluhan. Kebocoran bahan bakar, hilangnya satu sistem hidraulis, kegagalan sebagian sistem listrik, masalah pada rem dan roda pendarat. Kopilot membacakannya dan menanganinya satu per satu. Menyelesaikan semuanya tampaknya akan makan waktu lama.`,
      rep: [
        { f: `Kopilot`, t: `Begitu satu daftar periksa selesai, muncul yang baru. Tak tampak ujungnya.` },
        { f: `Kepala Awak Kabin`, t: `Penumpang tenang. Namun orang-orang yang melihat sayap lewat jendela cemas.` },
        { f: `Peringatan Ketidakseimbangan`, t: `Ada ketidakseimbangan bahan bakar antara sisi kiri dan kanan. Untuk memperbaikinya, pindahkan bahan bakar dari sayap kanan ke sayap kiri.`, why: `Tangki sayap kiri telah berlubang dan membocorkan bahan bakar. Mengirim bahan bakar ke sisi yang bocor bisa berarti kehilangan lebih banyak lagi. Tampilan dan prosedur harus dicocokkan dengan kondisi nyata pesawat.` }
      ],
      inv: `Anda memeriksa seberapa cepat angka bahan bakar turun. Sisi kiri jelas turun lebih cepat. Penjelasan paling wajar untuk ketidakseimbangan itu adalah kebocoran dari sayap kiri.`,
      adv: {
        c: `Prosedur tak boleh dilewati. Kerjakan satu per satu dengan cermat dan konfirmasikan bersama.`,
        a: `Kita tak bisa menunggu sampai yang terakhir selesai. Periksa dulu yang dibutuhkan untuk mendarat.`,
        d: `Jika ketidakseimbangan dibiarkan, pusat gravitasi akan bergeser. Langkah terbaik adalah memindahkan bahan bakar sesuai layar dan menihilkan selisihnya.`
      },
      flawWhy: `Laplace hanya mengoptimalkan “selisih nol.” Ia melewatkan fakta yang tidak ditampilkan layar: bahan bakar bocor dari sayap kiri.`,
      opt: [
        { l: `Pindahkan bahan bakar sesuai layar`, d: `Demi menjaga pusat gravitasi, kirim bahan bakar dari sayap kanan ke kiri.`,
          ok: `Selisih mengecil. Namun kebocoran dari sayap kiri membesar, dan sisa bahan bakar mulai mencemaskan.`,
          ng: `Bahan bakar yang dikirim menyembur keluar lewat lubang di sayap kiri. Ketidakseimbangan makin parah.`,
          tl: `Awak memindahkan bahan bakar ke sayap kiri yang bocor dan kehilangan bahan bakar tambahan.` },
        { l: `Kerjakan tiap daftar periksa sesuai urutan`, d: `Jangan lewati apa pun. Jalankan instruksi di layar sesuai urutan dan konfirmasikan satu per satu.`,
          ok: `Setelah lama, semua daftar periksa selesai. Prosedur dipatuhi, tetapi awak masih belum punya gambaran utuh tentang pesawat.`,
          ng: `Pekerjaan maju, tetapi banyaknya peringatan menguras tenaga kokpit.` },
        { l: `Lanjut daftar periksa, satu pilot susun gambaran`, d: `Serahkan daftar periksa kepada kopilot. Pilot lain menyusun daftar “apa yang berfungsi dan apa yang tidak” dan memeriksa dulu hal yang penting untuk pendaratan.`,
          ok: `Bersamaan dengan daftar periksa, gambaran utuh pesawat mulai muncul. Informasi untuk merencanakan pendaratan mulai terkumpul.`,
          ng: `Pembagian tugas menambah pemeriksaan. Meski begitu, gambaran utuh perlahan terlihat.`,
          tl: `Awak mulai mendata sistem yang berfungsi sambil tetap menangani peringatan.` }
      ],
      hist: `Awak mengerjakan daftar periksa yang ditampilkan satu per satu. Dilaporkan bahwa menyelesaikan semuanya memakan sekitar 50 menit. Para kapten yang ikut untuk pemeriksaan juga membantu dengan berbagi pekerjaan memeriksa dan menghitung.`,
      lesson: `Setia pada prosedur adalah kekuatan. Namun saat prosedur terlalu banyak, menugasi seseorang khusus mengawasi gambaran utuh membuat Anda lebih cepat mendapat fakta yang dibutuhkan.`,
      histTl: `Mengerjakan puluhan daftar periksa satu per satu`
    },
    {
      clock: `Sekitar 1 jam setelah lepas landas`,
      title: `Menghitung yang Tersisa`,
      sit: `Daftar periksa hampir selesai. Namun daftar kerusakan begitu panjang sehingga tak ada yang bisa membayangkan bagaimana pesawat ini akan berperilaku. Satu sistem hidraulis, sebagian sistem listrik, dan sebagian rem mati. Sebagian roda pendarat harus diturunkan dengan gravitasi. Bahan bakar masih bocor dari sayap kiri.`,
      rep: [
        { f: `Kopilot`, t: `Kita punya tiga mesin tersisa. Namun mesin No. 1 dan 4 pun tidak sepenuhnya menanggapi sebagian kendalinya.` },
        { f: `Pengatur Lalu Lintas Udara`, t: `Anda boleh menunggu selama yang dibutuhkan. Beri tahu kami saat siap mendarat.` },
        { f: `Daftar Kerusakan`, t: `Terlalu banyak sistem gagal. Hampir mustahil menerbangkan pesawat ini dengan benar dalam kondisi seperti ini.`, why: `Menghitung yang rusak membuat pesawat tampak tak bisa diterbangkan. Namun menghitung yang tersisa menunjukkan bahwa semua yang dibutuhkan untuk menerbangkannya masih ada.` }
      ],
      inv: `Anda menyuruh awak menuliskan setiap sistem yang masih berfungsi. Mesin yang hidup, sistem hidraulis yang tersisa, kendali terbang untuk mengemudi, sebagian rem. Hampir semua yang dibutuhkan untuk terbang dan mendarat ada.`,
      adv: {
        c: `Banyak sekali yang rusak. Jangan terburu-buru. Tetap menunggu dan terus bahas dengan para insinyur di darat.`,
        a: `Setiap menit kita menunggu, makin banyak bahan bakar bocor. Pesawat masih terbang, jadi langsung saja mendarat.`,
        d: `Menghitung sistem yang masih ada, sebagian besar yang dibutuhkan untuk terbang masih utuh. Layak dipastikan di udara.`
      },
      flawWhy: `Minerva terpengaruh oleh banyaknya kerusakan. Ia meremehkan biaya menunggu: bahan bakar terus bocor dan awak makin lelah.`,
      opt: [
        { l: `Tetap menunggu, terus konsultasi dengan darat`, d: `Periksa dampak tiap kerusakan bersama darat sebelum memikirkan pendaratan.`,
          ok: `Pembicaraan memunculkan beberapa fakta berguna. Namun bahan bakar terus turun, dan kokpit makin lelah.`,
          ng: `Makin lama berbicara, makin menumpuk kekhawatiran. Keputusan justru makin jauh.`,
          tl: `Awak terlalu lama dalam pola tunggu dan kehilangan margin karena kebocoran dan kelelahan.` },
        { l: `Susun dari yang berfungsi, uji kendali di udara`, d: `Ubah cara berpikir dan bangun kembali pesawat dari sistem yang berfungsi. Sebelum mendarat, atur seperti hendak mendarat pada ketinggian aman dan uji pengendaliannya.`,
          ok: `Pesawat berat dan lambat menanggapi, tetapi uji itu membuktikan ia bisa diterbangkan. Keyakinan bahwa Anda bisa mendaratkannya menguat di kokpit.`,
          ng: `Uji itu menunjukkan pesawat menanggapi lebih lambat daripada perkiraan. Meski begitu, menjadi jelas apa yang bisa Anda lakukan.` },
        { l: `Lewati uji dan langsung lakukan pendekatan`, d: `Percayai autopilot yang tersisa dan menuju landasan sekarang.`,
          ok: `Pendekatan dimulai. Namun baru pada ketinggian rendah Anda menyadari betapa lambat pesawat menanggapi.`,
          ng: `Di tengah pendekatan, pengendalian yang buruk mengejutkan Anda, dan Anda harus go-around.`,
          tl: `Awak memulai pendekatan tanpa uji kendali dan baru tahu di ketinggian rendah betapa lambat pesawat menanggapi.` }
      ],
      hist: `Kapten de Crespigny kemudian mengatakan ia mengubah cara berpikirnya. Ia berhenti menghitung yang rusak dan mulai menghitung yang tersisa. Ia menyebut bahwa jika hanya melihat yang masih berfungsi, itu tak beda dengan menerbangkan Cessna kecil. Sebelum mendarat, awak mengatur pesawat seperti hendak mendarat selagi masih tinggi di udara, dan menguji pengendaliannya.`,
      lesson: `Daftar apa yang hilang bisa membekukan Anda. Hitung apa yang masih Anda punya, dan langkah yang terbuka akan terlihat.`,
      histTl: `Menghitung ulang sistem yang berfungsi dan menguji kendali di udara`
    },
    {
      clock: `Sekitar 1 jam 30 menit setelah lepas landas`,
      title: `Jauh Terlalu Berat`,
      sit: `Pesawat masih membawa banyak bahan bakar yang dibutuhkan untuk mencapai Sydney, dan beratnya sekitar 50 ton di atas berat pendaratan maksimum. Perhitungan kinerja pendaratan menunjukkan bahwa sekalipun di landasan terpanjang Changi, sekitar 4.000 m, margin untuk berhenti hanya sekitar 100 m. Kecepatan sentuh akan jauh lebih tinggi dari normal.`,
      rep: [
        { f: `Perhitungan Kinerja`, t: `Di atas kertas, kita bisa berhenti. Namun marginnya sekitar 100 m. Sebagian kerusakan tak bisa sepenuhnya dimasukkan ke perhitungan.` },
        { f: `Pengatur Lalu Lintas Udara`, t: `Landasan 20C kosong dan menunggu Anda. Pemadam akan siaga di samping landasan.` },
        { f: `Perkiraan Bahan Bakar`, t: `Jika berputar beberapa jam lagi dan membakar bahan bakar, kita bisa turun ke berat yang diizinkan. Itu lebih aman.`, why: `Bahan bakar terus bocor dari sayap kiri, dan ketidakseimbangan kedua sisi membesar. Lebih banyak sistem bisa gagal. Terus terbang berjam-jam membawa bahaya tersendiri, terlepas dari soal berat.` }
      ],
      inv: `Anda memeriksa perubahan angka bahan bakar. Kebocoran dari sayap kiri berlanjut, dan ketidakseimbangan terus membesar. Berputar berjam-jam akan sulit.`,
      adv: {
        c: `Mendaratlah selagi angkanya masih memberi margin. Makin lama menunggu, makin sulit membaca kondisi pesawat.`,
        a: `Jika kita melambat, jarak berhenti makin pendek. Sisanya bisa ditutup dengan keterampilan.`,
        d: `Tetap dalam berat pendaratan maksimum adalah jalan paling pasti. Beberapa jam lagi, angkanya akan masuk batas.`
      },
      flawWhy: `Laplace hanya berusaha memenuhi satu angka: batas berat. Ia tidak memperhitungkan bahaya bahwa bahan bakar terus bocor dan lebih banyak sistem bisa gagal selagi pesawat berputar.`,
      opt: [
        { l: `Mendarat berat di landasan terpanjang`, d: `Lakukan pendekatan cepat, sekitar 50 ton di atas batas. Gunakan rem sekuat mungkin untuk berhenti.`,
          ok: `Pesawat menyentuh landasan jauh lebih cepat dari normal. Dengan pengereman maksimum, ia berhenti dengan sisa landasan sekitar 150 m.`,
          ng: `Sentuhannya keras, dan rem panas sampai batasnya. Meski begitu, pesawat berhenti di landasan.` },
        { l: `Berputar sampai berat masuk batas`, d: `Mendarat hanya setelah berat masuk batas.`,
          ok: `Berat turun. Namun selagi berputar, ketidakseimbangan bahan bakar membesar, dan awak hampir mencapai batas tenaganya.`,
          ng: `Peringatan baru muncul selagi berputar. Dengan bahan bakar yang bocor, margin Anda justru menyusut.`,
          tl: `Awak berputar berjam-jam demi batas berat dan kehilangan margin karena kebocoran dan kelelahan.` },
        { l: `Dekati lebih lambat daripada perhitungan`, d: `Kurangi kecepatan untuk memperpendek jarak berhenti.`,
          ok: `Pesawat berhenti. Namun saat pendekatan, peringatan stall nyaris berbunyi.`,
          ng: `Dengan kecepatan terlalu rendah, pesawat merosot, dan sentuhan keras merusak roda pendarat.`,
          tl: `Awak melakukan pendekatan terlalu lambat dan nyaris stall.` }
      ],
      hist: `Awak memilih mendarat dalam keadaan berat. Pesawat menyentuh Landasan 20C jauh lebih cepat dari normal dan berhenti dengan sisa landasan sekitar 150 m. Saat itu sekitar dua jam setelah lepas landas.`,
      lesson: `Angka dalam aturan adalah panduan untuk menjaga keselamatan pada hari normal. Dalam keadaan darurat, timbanglah bahaya menunggu demi memenuhi aturan melawan bahaya bertindak melampauinya.`,
      histTl: `Mendarat di landasan terpanjang dengan kelebihan berat sekitar 50 ton`
    },
    {
      clock: `Sesaat setelah mendarat`,
      title: `Mesin yang Tak Mau Mati`,
      sit: `Pesawat sudah berhenti. Namun mesin No. 1 (mesin luar di sayap kiri) tetap menyala sekalipun sudah diperintahkan mati. Bahan bakar bocor dari sayap kiri, dan rem sangat panas. Beberapa ban pecah. Mobil pemadam mengelilingi pesawat. Ada 440 penumpang di kabin.`,
      rep: [
        { f: `Petugas Pemadam`, t: `Kebocoran bahan bakar berasal dari sayap kiri. Kami khawatir dengan panas rem. Kami mulai mendinginkan dengan busa.` },
        { f: `Kepala Awak Kabin`, t: `Penumpang tenang. Memakai seluncur darurat saja bisa melukai orang.` },
        { f: `Seorang Penumpang`, t: `Sebelum kebakaran terjadi, semua orang harus keluar lewat seluncur dari setiap pintu sekaligus.`, why: `Di sisi kiri ada bahan bakar yang bocor dan mesin No. 1 yang masih menyala. Mengembangkan seluncur di sana akan menempatkan penumpang tepat di tengah bahaya. Evakuasi lewat seluncur juga cenderung menimbulkan cedera dengan sendirinya.` }
      ],
      inv: `Anda menghubungi petugas pemadam untuk memeriksa keadaan. Sejauh ini tidak ada api. Bahan bakar bocor dan mesin No. 1 ada di sisi kiri. Tangga bisa didatangkan ke pintu sisi kanan.`,
      adv: {
        c: `Tidak ada api. Menahan penumpang di dalam dan menurunkan mereka lewat tangga di kanan adalah cara dengan cedera paling sedikit.`,
        a: `Bahan bakar dan rem panas ada tepat di sana. Keluarkan semua orang lewat setiap pintu. Setiap detik berharga.`,
        d: `Jika semua orang menunggu di dalam sampai mesin berhenti, peluang kecelakaan di luar paling rendah.`
      },
      flawWhy: `Ares hanya melihat kecepatan. Ia luput bahwa seluncur sisi kiri akan menurunkan orang tepat di samping bahan bakar bocor dan mesin yang menyala, dan bahwa seluncur itu sendiri menimbulkan cedera.`,
      opt: [
        { l: `Evakuasi lewat seluncur dari semua pintu`, d: `Keluarkan semua orang dari pesawat secepat mungkin, sebelum ada api.`,
          ok: `Semua orang keluar dalam waktu singkat. Namun penumpang sisi kiri berlari melewati bahan bakar, dan sebagian terluka di seluncur.`,
          ng: `Banyak orang terluka di seluncur. Di sisi kiri, penumpang mendarat tepat di samping bahan bakar yang bocor.`,
          tl: `Penumpang dievakuasi lewat seluncur dari semua pintu, dan sebagian terluka.` },
        { l: `Tahan di dalam, lalu turun lewat tangga kanan`, d: `Jangan pakai seluncur. Dengan pemadam siaga, datangkan tangga ke pintu sisi kanan, jauh dari kebocoran, dan turunkan penumpang. Terus beri tahu penumpang apa yang terjadi.`,
          ok: `Penumpang turun lewat tangga di kanan dan naik bus ke terminal. Seluruh 469 orang selamat.`,
          ng: `Menyiapkan tangga memakan waktu, dan penumpang menunggu lama di dalam. Kecemasan menyebar, tetapi tak ada yang terluka.` },
        { l: `Tahan semua sampai mesin No. 1 berhenti`, d: `Tak seorang pun meninggalkan pesawat sampai sumber bahaya hilang.`,
          ok: `Bahaya terhindar. Namun penumpang menunggu lama di kabin sempit sampai mesin berhenti.`,
          ng: `Selagi menunggu, ketakutan akan bahan bakar bocor dan rem panas menyebar di kabin.`,
          tl: `Penumpang ditahan di dalam berjam-jam sampai mesin No. 1 berhenti.` }
      ],
      hist: `Kapten de Crespigny memutuskan tidak melakukan evakuasi darurat lewat seluncur. Penumpang meninggalkan pesawat lewat tangga yang dipasang di sisi kanan. Dilaporkan mereka mulai turun sekitar satu jam setelah mendarat. Perintah mati tak bisa mencapai mesin No. 1, dan mesin itu akhirnya berhenti berjam-jam setelah pendaratan, setelah petugas pemadam menyiramkan air dan busa dalam jumlah sangat besar ke dalamnya.`,
      lesson: `“Keluar cepat-cepat” tidak selalu pilihan paling aman. Bandingkan di mana bahayanya dengan bahaya dari pelarian itu sendiri.`,
      histTl: `Semua turun lewat tangga di sisi kanan, tanpa memakai seluncur`
    }
  ]
};
