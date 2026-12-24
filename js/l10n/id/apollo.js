window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.apollo = {
  title: `Apollo 13`,
  sub: `320.000 km dari Bumi`,
  year: `April 1970`,
  place: `Pusat Kendali Misi, Pusat Pesawat Antariksa Berawak, Houston`,
  role: `Direktur Penerbangan`,
  roleNote: `Di posisi Gene Kranz`,
  meters: [`Daya dan Perbekalan`, `Penunjang Hidup Awak`, `Lintasan Pulang`],
  intro: [
    `Pada 11 April 1970, Apollo 13 diluncurkan dalam misi mendarat di Bulan.`,
    `Awaknya tiga orang: Komandan Jim Lovell, Fred Haise, dan Jack Swigert.`,
    `Apollo 11 telah mendarat di Bulan setahun sebelumnya, dan minat publik memudar. Hanya segelintir jaringan yang menayangkan siarannya.`,
    `Anda adalah direktur penerbangan yang memimpin tim di Pusat Kendali Misi di Houston.`
  ],
  endings: [
    { title: `Kegagalan yang Sukses`, text: `Ketiganya pulang hidup-hidup. Mereka tidak pernah mendarat di Bulan, tetapi Kendali Misi berhasil mewujudkan kepulangan yang nyaris mustahil.` },
    { title: `Pulang, Nyaris Saja`, text: `Awak berhasil kembali. Namun hampir tak ada cadangan tersisa. Beberapa keputusan Anda telah menggerus peluang mereka untuk selamat.` },
    { title: `Sunyi di Saluran`, text: `Setelah masuk kembali ke atmosfer, tak pernah ada jawaban yang sampai ke Kendali Misi.` }
  ],
  epilogue: `Dalam sejarah, Apollo 13 mendarat di Samudra Pasifik Selatan pada 17 April, dan ketiga awaknya selamat. Pendaratan di Bulan batal, tetapi misi ini disebut “kegagalan yang sukses”. Penyebab kecelakaan adalah kabel di sekitar pemanas dalam tangki oksigen yang rusak saat pekerjaan sebelum peluncuran.`,
  turns: [
    {
      clock: `13 April, 21.08 (55 jam 55 menit penerbangan)`,
      title: `“Houston, Kami Punya Masalah”`,
      sit: `Sekitar 320.000 km dari Bumi, dengan Bulan tepat di depan, panggilan masuk dari Apollo 13: “Houston, kami punya masalah.” Seketika, instrumen di modul komando Odyssey mulai menunjukkan pembacaan abnormal. Tekanan tangki oksigen 2 nol. Dua dari tiga sel bahan bakar berhenti.`,
      rep: [
        { f: `Kelistrikan dan Lingkungan (EECOM)`, t: `Tekanan tangki oksigen 2 nol. Tangki 1 masih terus turun. Sel bahan bakar 1 dan 3 mati.` },
        { f: `Instrumentasi`, t: `Tidak wajar begitu banyak kegagalan muncul sekaligus. Kemungkinan besar instrumennya sendiri yang rusak.`, why: `Awalnya, banyak orang di Kendali Misi menduga kerusakan instrumen. Namun “gas yang menyembur” yang dilihat awak itu nyata, dan sebuah tangki oksigen memang telah pecah. Bila beberapa bukti independen sejalan, penjelasan “instrumen rusak” harus menjadi hal pertama yang Anda ragukan.` },
        { f: `Komunikator Pesawat Antariksa (CAPCOM)`, t: `Komandan Lovell: “Kami melihat sesuatu menyembur di luar jendela. Semacam gas bocor ke luar angkasa.”` }
      ],
      inv: `Anda membandingkan pengamatan awak sendiri, catatan akselerasi, dan beberapa pengukur tekanan. Semuanya berubah pada saat yang sama. Ini kerusakan nyata, bukan kegagalan instrumen.`,
      adv: {
        c: `Sebelum memburu penyebabnya, kita harus mengamankan tali penyelamat awak. Nyalakan modul bulan sekarang juga.`,
        a: `Kita tidak boleh membuang pendaratan di Bulan hanya karena gangguan instrumen. Tetap tenang dan terus pantau.`,
        d: `Sumber kebocoran yang paling mungkin adalah sistem sel bahan bakar. Menutup katup reaktan akan mengujinya.`
      },
      flawWhy: `Ares menerima laporan “kegagalan instrumen” sebagai fakta. Ia mengabaikan bukti independen: apa yang dilihat awak dengan mata sendiri.`,
      opt: [
        { l: `Anggap instrumen rusak dan terus pantau`, d: `Lanjutkan ke Bulan sesuai rencana sampai Anda bisa memastikan pembacaan abnormal itu nyata.`,
          ok: `Angka memburuk lebih lambat daripada yang ditakutkan. Namun waktu berharga telah hilang.`,
          ng: `Oksigen terus terkuras. Saat ada yang menyadarinya, daya modul komando hampir habis.`,
          tl: `Kendali Misi memutuskan ini kegagalan instrumen, dan respons sangat terlambat.` },
        { l: `Tutup katup reaktan untuk hentikan bocor`, d: `Coba putus sumber kebocoran. Sekali ditutup, sel bahan bakar tak bisa dipakai lagi, dan pendaratan di Bulan menjadi mustahil.`,
          ok: `Menutup katup tidak menghentikan kebocoran oksigen. Kini jelas sel bahan bakar bukan sumbernya. Selanjutnya modul bulan.`,
          ng: `Menutup katup tidak menghentikan kebocoran. Melacak penyebabnya memakan waktu terlalu lama dan menggerus cadangan daya.` },
        { l: `Segera nyalakan modul bulan Aquarius`, d: `Tunda urusan penyebab. Mulai siapkan modul bulan sebagai sekoci penyelamat sekarang juga.`,
          ok: `Modul bulan aktif lebih awal, dan waktu untuk memindahkan data pemandu dari modul komando sangat cukup.`,
          ng: `Karena tergesa, ada langkah yang terlewat, dan sebagian prosedur harus diulang.`,
          tl: `Tak lama setelah kegagalan, modul bulan mulai dinyalakan.` }
      ],
      hist: `Mula-mula, Kendali Misi menduga masalah instrumen. Kranz berkata kepada timnya, “Jangan memperburuk keadaan dengan menebak-nebak,” dan menyuruh mereka memastikan situasi. Katup reaktan sel bahan bakar ditutup untuk menghentikan kebocoran, tetapi tidak berhasil, dan pada titik itu pendaratan di Bulan ditinggalkan. Awak segera pindah ke modul bulan Aquarius.`,
      lesson: `Bila beberapa bukti independen menunjuk ke arah yang sama, curigai harapan bahwa “itu cuma instrumennya”.`,
      histTl: `Sebuah tangki oksigen pecah. Menutup katup reaktan tidak menghentikan kebocoran, dan awak mundur ke modul bulan.`
    },
    {
      clock: `13 April, 23.00 (57 jam penerbangan)`,
      title: `Jalan Pulang`,
      sit: `Ketiga awak telah pindah ke modul bulan Aquarius. Modul komando Odyssey dimatikan untuk menghemat baterainya demi masuk kembali ke atmosfer. Sekarang pertanyaannya cara pulang. Ada dua rencana. Satu adalah “abort langsung”: menyalakan mesin utama modul komando (mesin SPS) untuk berbalik sebelum mencapai Bulan. Yang lain adalah menempatkan pesawat pada “lintasan pulang bebas” yang mengayun mengitari sisi jauh Bulan lalu kembali ke Bumi.`,
      rep: [
        { f: `Dinamika Penerbangan (FIDO)`, t: `Abort langsung akan membuat pendaratan sekitar satu setengah hari lebih cepat.` },
        { f: `Propulsi`, t: `Mesin utama terpasang pada modul layanan, tempat ledakan terjadi. Kami belum memastikan apakah mesin itu rusak.` },
        { f: `Ruang Dukungan Teknik`, t: `Sistem tekanan mesin utama menunjukkan pembacaan normal. Menyalakannya tidak akan jadi masalah.`, why: `Tak ada yang tahu luas kerusakan modul layanan sampai modul itu dilepas dan difoto tepat sebelum masuk atmosfer. Satu panel luar utuh telah terlontar. Menyalakan mesin bisa menimbulkan kerusakan yang lebih parah lagi.` }
      ],
      inv: `Sebagian sensor di sekitar mesin utama tidak mengirim data apa pun. Pembacaan normal hanya berasal dari sensor yang masih berfungsi.`,
      adv: {
        c: `Kita tidak boleh mempertaruhkan tiga nyawa pada mesin yang mungkin rusak.`,
        a: `Kita harus membawa mereka ke Bumi secepat mungkin. Abort langsung menghemat satu setengah hari.`,
        d: `Berdasarkan sisa oksigen dan daya, waktu pulang lebih singkat memberi peluang selamat tertinggi. Mesin utama terbaca normal.`
      },
      flawWhy: `Perhitungan Laplace mengandaikan mesin utama akan bekerja normal. Ia memperlakukan sensor yang tidak mengirim data seakan menunjukkan “tidak ada masalah”.`,
      opt: [
        { l: `Pakai mesin utama untuk abort langsung`, d: `Pulang ke Bumi lewat rute tercepat. Namun itu berarti menyalakan mesin utama di modul layanan yang rusak.`,
          ok: `Mesin utama bertahan. Kepulangan jauh lebih cepat, tetapi ini pertaruhan di atas es yang sangat tipis.`,
          ng: `Sesaat setelah penyalaan, modul layanan berguncang hebat dan mesin mati. Lintasan melenceng jauh.`,
          tl: `Mereka mencoba abort langsung dengan mesin utama modul layanan yang rusak.` },
        { l: `Kitari Bulan, koreksi dengan mesin modul`, d: `Gunakan mesin pendarat modul bulan untuk kembali ke lintasan pulang bebas. Setelah melewati sisi jauh Bulan, nyalakan lagi (pembakaran PC+2) untuk mempercepat kepulangan.`,
          ok: `Pembakaran mesin pendarat berhasil. Pembakaran kedua setelah melewati sisi jauh Bulan memajukan pendaratan sekitar 10 jam.`,
          ng: `Pembakaran berhasil, tetapi masih ada sedikit kesalahan lintasan. Nanti perlu dikoreksi.` },
        { l: `Masuk orbit Bulan dan susun ulang`, d: `Kitari Bulan dan luangkan waktu menyusun rencana.`,
          ok: `Pesawat masuk orbit, tetapi keluar lagi akan menghabiskan bahan bakar dan daya yang berharga.`,
          ng: `Bahan bakar tidak cukup untuk lepas dari orbit Bulan. Keadaan memburuk.`,
          tl: `Mereka masuk orbit Bulan tetapi kekurangan bahan bakar untuk keluar.` }
      ],
      hist: `Kranz memutuskan tidak memakai mesin utama yang mungkin rusak. Mesin pendarat modul bulan menempatkan pesawat kembali pada lintasan pulang bebas, dan sekitar dua jam setelah melewati sisi jauh Bulan, pembakaran kedua (pembakaran PC+2) mempercepat kepulangan.`,
      lesson: `Bedakan pembacaan “normal” yang berasal dari benar-benar memastikan keadaan normal dengan yang hanya berarti masalah belum terdeteksi.`,
      histTl: `Mengambil lintasan pulang bebas mengitari Bulan. Pembakaran PC+2 mempersingkat kepulangan.`
    },
    {
      clock: `14 April (80 jam penerbangan)`,
      title: `Menjatah Daya`,
      sit: `Modul bulan Aquarius dibuat untuk dua orang selama sekitar dua hari. Kini tiga orang harus hidup di dalamnya hampir empat hari. Daya dan air pendingin jauh dari cukup. Baterai modul komando adalah satu-satunya sumber daya untuk masuk kembali ke atmosfer Bumi.`,
      rep: [
        { f: `Sistem Modul Bulan (TELMU)`, t: `Dengan laju sekarang, daya akan habis belasan jam sebelum pendaratan. Konsumsi harus dipangkas drastis.` },
        { f: `Kelistrikan dan Lingkungan`, t: `Baterai modul komando punya daya lebih. Kita bisa memindahkan sedikit ke modul bulan dan masih aman untuk masuk atmosfer.`, why: `Baterai modul komando hanya pas-pasan untuk masuk atmosfer. Kenyataannya, yang dibutuhkan justru sebaliknya: prosedur mengisi ulang baterai modul komando dari modul bulan.` },
        { f: `Tim Medis`, t: `Jika kabin terlalu dingin, tenaga awak akan turun dan daya pikir mereka terganggu.` }
      ],
      inv: `Anda membandingkan sisa daya baterai modul komando dengan kebutuhan prosedur masuk atmosfer. Hampir tak ada cadangan.`,
      adv: {
        c: `Tenaga dan daya pikir awak juga sumber daya. Jangan biarkan dingin menggerus mereka terlalu jauh.`,
        a: `Kalau mereka tak bisa pulang, yang lain tidak berarti. Matikan semua yang tidak dibutuhkan untuk bertahan hidup.`,
        d: `Jika kita menyeimbangkan sisa muatan di semua sumber daya, total waktu operasi menjadi maksimal.`
      },
      flawWhy: `Laplace mengoptimalkan daya sebagai “jumlah” semata. Ia mengabaikan batasan bahwa baterai modul komando dicadangkan untuk masuk atmosfer dan tak tergantikan.`,
      opt: [
        { l: `Matikan semua yang tak perlu`, d: `Matikan juga komputer pemandu dan pemanas. Kabin akan membeku, tetapi daya akan cukup sampai pulang.`,
          ok: `Pemakaian daya turun menjadi sekitar seperlima normal. Suhu kabin sekitar 3°C. Awak menggigil dan bertahan.`,
          ng: `Daya kini tampaknya akan cukup. Namun dingin dan kurang tidur menguras awak parah.` },
        { l: `Hemat daya sambil jaga sedikit kenyamanan`, d: `Biarkan pemanas minimum menyala untuk menjaga tenaga awak.`,
          ok: `Awak tetap dalam kondisi baik, tetapi cadangan daya tipis dan berbahaya.`,
          ng: `Konsumsi lebih tinggi dari hitungan. Daya kini diperkirakan habis sebelum pendaratan.`,
          tl: `Sebagian pemanas tetap menyala, dan daya diperkirakan akan kurang.` },
        { l: `Alihkan daya baterai komando ke modul bulan`, d: `Bagikan daya lebih dan beri modul bulan sedikit ruang bernapas.`,
          ok: `Modul bulan kini punya sedikit cadangan. Namun daya untuk masuk atmosfer tidak cukup.`,
          ng: `Baterai modul komando turun di bawah tingkat yang dibutuhkan untuk masuk atmosfer. Tahap akhir kepulangan terancam.`,
          tl: `Daya baterai modul komando dialihkan, menyisakan terlalu sedikit untuk masuk atmosfer.` }
      ],
      hist: `Kendali Misi memangkas pemakaian daya modul bulan menjadi sekitar seperlima normal. Suhu kabin turun hingga sekitar 3°C, dan embun membeku di jendela. Awak nyaris tidak tidur.`,
      lesson: `Kenali dulu sumber daya yang tak bisa diganti, dan jangan sentuh. Lakukan semua penyesuaian lain setelahnya.`,
      histTl: `Memangkas pemakaian daya menjadi sekitar seperlima. Kabin turun hingga sekitar 3°C.`
    },
    {
      clock: `14 April (85 jam penerbangan)`,
      title: `Karbon Dioksida`,
      sit: `Kini masalahnya karbon dioksida. Penyerap di modul bulan (litium hidroksida) hanya cukup untuk dua orang selama dua hari. Kadarnya mendekati tingkat berbahaya. Modul komando punya banyak tabung penyerap cadangan. Namun tabung modul komando berbentuk kotak, sedangkan sistem modul bulan hanya menerima yang bulat.`,
      rep: [
        { f: `Sistem Awak`, t: `Dengan laju ini, karbon dioksida akan mencapai tingkat berbahaya dalam sekitar satu hari.` },
        { f: `Teknik`, t: `Di dalam pesawat ada kantong plastik, lakban, sampul karton rencana penerbangan, kaus kaki, selang, dan sebagainya.` },
        { f: `Anggota Tim Medis`, t: `Menaikkan batas karbon dioksida yang diizinkan tidak akan menimbulkan bahaya serius bagi kesehatan awak.`, why: `Kadar karbon dioksida yang lebih tinggi menyebabkan sakit kepala, penilaian buruk, dan kebingungan. Selama kepulangan yang menuntut kerja tangan dan perhitungan presisi, itu bisa berakibat fatal.` }
      ],
      inv: `Anda memeriksa data kedokteran kedirgantaraan. Saat kadar naik, muncul sakit kepala, penilaian memburuk, dan pikiran kabur. Terlalu berbahaya bagi awak yang akan melakukan manuver presisi.`,
      adv: {
        c: `Kumpulkan di darat persis barang yang mereka punya di pesawat, dan minta orang kita mencari cara membuat sesuatu.`,
        a: `Kita harus memperpendek masalahnya sendiri. Kurangi waktu perjalanan pulang.`,
        d: `Menurut data tim medis, menaikkan batas membawa risiko kesehatan kecil. Dan itu menghindari risiko perbaikan darurat yang gagal.`
      },
      flawWhy: `Laplace memasukkan pernyataan satu anggota tim medis langsung ke dalam perhitungannya. Ia tidak pernah mengujinya dengan data lain.`,
      opt: [
        { l: `Rakit adaptor hanya dari barang di pesawat`, d: `Kumpulkan barang yang sama di darat dan minta insinyur mencari cara menyambung tabung kotak ke sistem bulat. Bacakan langkahnya lewat radio.`,
          ok: `Para insinyur menciptakan alat yang disebut “kotak surat”. Saat awak merakitnya langkah demi langkah, kadar karbon dioksida turun cepat.`,
          ng: `Percobaan pertama gagal karena udara bocor. Mengulanginya memakan waktu, tetapi akhirnya berhasil.` },
        { l: `Naikkan batas dan suruh awak bertahan`, d: `Hindari risiko perbaikan gagal dan minta awak menahan kadar tinggi.`,
          ok: `Awak bertahan. Namun mereka mengeluh sakit kepala, dan kesalahan hitung mulai bertambah.`,
          ng: `Penilaian awak menurun nyata, dan terjadi kesalahan saat koreksi lintasan.`,
          tl: `Batas karbon dioksida dinaikkan, dan penilaian awak terganggu.` },
        { l: `Pembakaran tak terjadwal agar cepat pulang`, d: `Persingkat waktu pulang agar penyerap cukup.`,
          ok: `Kepulangan lebih cepat beberapa jam. Namun itu memakai bahan bakar dan daya ekstra, dan lintasan melenceng.`,
          ng: `Kesalahan pada pembakaran membuat sudut masuk atmosfer terlalu dangkal. Kini ada risiko terpental dari atmosfer.`,
          tl: `Pembakaran tak terjadwal dilakukan, dan lintasan pulang melenceng.` }
      ],
      hist: `Hanya dengan barang yang juga ada di pesawat, para insinyur menciptakan “kotak surat”, yang menyambungkan tabung kotak ke sistem bulat. Kendali Misi menghabiskan sekitar satu jam membacakan langkah merakitnya dari kantong plastik, karton, lakban, dan kaus kaki. Kadar karbon dioksida mulai turun.`,
      lesson: `Bila Anda merumuskan batasan secara tepat sebagai “apa yang sudah ada di tangan”, pencarian solusi menjadi lebih jelas. Menciptakan ulang kondisi yang sama di darat adalah kuncinya.`,
      histTl: `“Kotak surat” buatan sendiri menyingkirkan karbon dioksida`
    },
    {
      clock: `16 April (125 jam penerbangan)`,
      title: `Modul Komando yang Membeku`,
      sit: `Satu hari menuju masuk atmosfer. Modul komando Odyssey yang sedingin es harus dinyalakan kembali. Belum pernah ada yang menghidupkan ulang modul komando setelah dimatikan di luar angkasa. Prosedur penyalaan standar membutuhkan daya lebih besar daripada sisa baterai. Dan embun pada peralatan bisa menimbulkan korsleting.`,
      rep: [
        { f: `Tim Simulator`, t: `Awak cadangan Mattingly bisa menguji prosedur penyalaan baru di simulator di darat. Namun itu butuh beberapa jam.` },
        { f: `Kelistrikan dan Lingkungan`, t: `Ada risiko korsleting akibat kondensasi. Namun sebagian besar peralatan sudah diberi pelindung lembap.` },
        { f: `Perencanaan Penerbangan`, t: `Memangkas sedikit prosedur standar sudah lebih dari cukup. Tidak perlu menyusunnya dari nol.`, why: `Prosedur penyalaan standar ditulis dengan anggapan daya berlimpah. Kecuali tiap langkah yang akan dipangkas diperiksa satu per satu, tak seorang pun bisa tahu di mana daya akan habis.` }
      ],
      inv: `Anda menjumlahkan daya yang dipakai tiap langkah prosedur standar. Memangkasnya sedikit tidak cukup. Baterai akan habis sebelum masuk atmosfer.`,
      adv: {
        c: `Awak sudah kelelahan. Biarkan mereka istirahat sekarang, dan lakukan seluruh penyalaan di saat paling akhir.`,
        a: `Tidak ada waktu. Memangkas prosedur standar sudah cukup.`,
        d: `Kita tidak bisa memperkirakan peluang gagal prosedur yang belum diuji. Prosedur itu harus diverifikasi di simulator.`
      },
      flawWhy: `Minerva mendahulukan kepedulian pada awak dan melewatkan risiko terbesar: awak yang kelelahan menjalankan prosedur yang belum diuji dengan hanya satu kesempatan.`,
      opt: [
        { l: `Kirim prosedur teruji di simulator`, d: `Mattingly menguji tiap langkah prosedur penyalaan baru di darat. Butuh waktu, tetapi Anda mengirimnya hanya setelah pasti sesuai anggaran daya.`,
          ok: `Prosedur baru tetap dalam anggaran daya. Modul komando Odyssey hidup kembali, dan instrumennya menyala lagi.`,
          ng: `Prosedur berhasil, tetapi pemeriksaannya lama, dan awak tak sempat beristirahat.` },
        { l: `Pangkas prosedur standar dan nyalakan dini`, d: `Andalkan pengalaman untuk memotong langkah yang tak perlu, dan segera nyalakan.`,
          ok: `Penyalaan berhasil. Namun daya hampir habis. Masuk atmosfer tinggal berdoa.`,
          ng: `Daya kurang di tengah penyalaan, dan menyiapkan komputer pemandu sangat sulit.`,
          tl: `Modul komando dinyalakan dengan prosedur singkat. Daya rendah membahayakan proses masuk atmosfer.` },
        { l: `Tunggu saat terakhir, nyalakan sekaligus`, d: `Biarkan awak istirahat, lalu nyalakan penuh tepat sebelum masuk atmosfer.`,
          ok: `Awak sempat sedikit beristirahat. Namun tak ada waktu menangkap kesalahan prosedur, dan masuk atmosfer sangat menegangkan.`,
          ng: `Penyalaan lebih lama dari perkiraan, dan persiapan masuk atmosfer mungkin tak selesai tepat waktu.`,
          tl: `Penyalaan modul komando ditunda sampai menit terakhir, dan persiapan tertinggal.` }
      ],
      hist: `Awak cadangan Ken Mattingly dan yang lain menguji prosedur penyalaan baru langkah demi langkah di simulator di darat. Prosedur itu tetap dalam anggaran daya, dan modul komando menyala dengan aman. Pada 17 April, Odyssey mendarat di Samudra Pasifik Selatan, dan ketiga awaknya selamat.`,
      lesson: `Makin sedikit waktu Anda, makin menggoda untuk memangkas waktu pemeriksaan. Namun prosedur yang hanya bisa dicoba sekali justru paling layak diuji lebih dulu.`,
      histTl: `Menyalakan modul komando dengan prosedur teruji. Mendarat di Samudra Pasifik Selatan dengan ketiganya selamat.`
    }
  ]
};
