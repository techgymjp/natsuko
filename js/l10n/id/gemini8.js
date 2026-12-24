window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.gemini8 = {
  title: `Gemini 8`,
  sub: `Putaran yang Tak Mau Berhenti`,
  year: `Maret 1966`,
  place: `Orbit Bumi, di dalam Gemini 8`,
  role: `Komandan Gemini 8`,
  roleNote: `Di posisi Neil Armstrong (bersama David Scott)`,
  meters: [`Keselamatan Awak`, `Kendali Wahana`, `Hasil Misi`],
  intro: [
    `Maret 1966. Di jalan menuju pendaratan Apollo di Bulan, Amerika Serikat sedang menguji teknik baru dengan wahana Gemini berawak dua orang.`,
    `Untuk mencapai Bulan, dua wahana harus bisa bersambung di angkasa. Ini disebut penambatan (docking). Belum pernah ada yang melakukannya.`,
    `Pada 16 Maret, wahana sasaran Agena tanpa awak diluncurkan lebih dulu. Sekitar 1 jam 40 menit kemudian, Gemini 8 menyusulnya ke orbit.`,
    `Anda adalah Komandan Neil Armstrong. Di kursi sebelah Anda duduk pilot Anda, David Scott.`
  ],
  endings: [
    { title: `Keduanya Pulang`, text: `Putaran berhenti, dan kalian berdua menunggu penyelamatan dengan aman di laut. Misi berakhir lebih awal, tetapi Anda tak pernah salah dalam urutan prioritas.` },
    { title: `Pulang, Nyaris Saja`, text: `Kalian berdua berhasil kembali. Namun penundaan dan keraguan berkali-kali mendorong kalian ke ambang batas.` },
    { title: `Masih Berputar`, text: `Cara menghentikan putaran datang terlambat.` }
  ],
  epilogue: `Dalam sejarah, Armstrong dan Scott kembali dengan selamat. Gemini 8 mencapai penambatan pertama di angkasa, tetapi penerbangan yang direncanakan tiga hari dipangkas setelah sekitar 10 jam 40 menit. Penyebab kegagalan diduga korsleting listrik pada sistem pendorong No. 8. Tiga tahun kemudian, Armstrong menjejakkan kaki di Bulan sebagai komandan Apollo 11. Scott kelak terbang dalam Apollo 9 dan Apollo 15.`,
  turns: [
    {
      clock: `16 Maret, sekitar 6 jam setelah peluncuran`,
      title: `Penambatan Pertama`,
      sit: `Gemini 8 telah menyusul wahana sasaran Agena tanpa awak yang sudah ada di orbit. Jaraknya tinggal sedikit. Belum pernah dua wahana bersambung di angkasa. Stasiun bumi sudah memberi izin menambat. Nanti dalam penerbangan, Scott dijadwalkan melakukan jalan angkasa.`,
      rep: [
        { f: `Status Agena`, t: `Agena mempertahankan sikap terbang yang stabil. Pemeriksaan dari bumi tidak menemukan masalah besar.` },
        { f: `Rencana Penerbangan`, t: `Tambatkan perlahan. Benturan keras bisa merusak cincin tambat.` },
        { f: `Petugas Propelan`, t: `Bahan bakar OAMS masih banyak. Jika Anda mendekat cepat dan menghemat waktu, jadwal selanjutnya jadi lebih mudah.`, why: `Mendekat terlalu cepat bisa merusak cincin tambat atau melontarkan wahana dari posisinya akibat tabrakan. Bahan bakar cadangan dimaksudkan untuk hal tak terduga. Nyatanya, masalah yang menyusul akan menguras bahan bakar OAMS dalam jumlah besar.` }
      ],
      inv: `Anda terbang berdampingan dengan Agena dan memeriksanya. Cincin tambat tidak rusak, dan sikap terbangnya stabil. Pendekatan perlahan seharusnya aman.`,
      adv: {
        c: `Ini yang pertama kalinya. Hari ini kita bisa berhenti di terbang berdampingan dan menyimpan penambatan untuk lain waktu.`,
        a: `Kita tak boleh membuang bahan bakar atau waktu. Langsung masuk dan tambatkan. Jadwalnya ketat.`,
        d: `Memeriksa dulu lalu menambat perlahan memberi keseimbangan terbaik antara peluang berhasil dan pemakaian bahan bakar.`
      },
      flawWhy: `Ares hanya melihat jadwal di depan mata. Terburu-buru pada penambatan pertama berisiko merusak cincin dan membakar bahan bakar yang mungkin Anda butuhkan saat darurat.`,
      opt: [
        { l: `Periksa dulu, lalu tambatkan perlahan`, d: `Luangkan waktu di dekat Agena untuk memeriksa kondisi dan sikap terbangnya. Lalu dekati perlahan dan tambatkan.`,
          ok: `Hidung wahana meluncur masuk ke cincin tambat Agena, dan kedua wahana terkunci. Itulah penambatan pertama di angkasa. Sorak pecah di Pusat Kendali Misi.`,
          ng: `Penambatan berhasil. Namun penyelarasan makan waktu lebih lama dari perkiraan.` },
        { l: `Tambatkan segera demi hemat waktu`, d: `Tekan pemeriksaan seminimal mungkin dan langsung masuk.`,
          ok: `Anda berhasil menambat. Namun benturannya keras, dan Anda mencemaskan cincin tambatnya.`,
          ng: `Anda datang terlalu cepat dan terpental dari cincin. Butuh bahan bakar untuk kembali ke posisi.`,
          tl: `Penambatan terburu-buru tanpa pemeriksaan merusak cincin dan memboroskan bahan bakar.` },
        { l: `Batal menambat, latih terbang berdampingan saja`, d: `Jangan memaksakan percobaan pertama. Cukup uji terbang formasi.`,
          ok: `Anda terbang berdampingan dengan aman. Namun tujuan terbesar, penambatan, tidak tercapai.`,
          ng: `Penerbangan berakhir dengan terbang formasi saja, dan stasiun bumi khawatir tertinggal jadwal.`,
          tl: `Penambatan dilewati, dan penyambungan wahana pertama di angkasa ditunda.` }
      ],
      hist: `Armstrong terbang berdampingan dengan Agena beberapa saat dan memeriksanya. Sekitar enam setengah jam setelah peluncuran, ia mendekat perlahan dan menambat. Itulah pertama kalinya dua wahana bersambung di angkasa.`,
      lesson: `Makin baru sebuah tugas, makin Anda perlu meragukan alasan untuk terburu-buru. Margin yang Anda simpan kelak lebih berharga daripada menit yang Anda hemat.`,
      histTl: `Mencapai penambatan pertama di angkasa`
    },
    {
      clock: `Sekitar 30 menit setelah penambatan`,
      title: `Wahana Mulai Berputar`,
      sit: `Masih tertambat pada Agena, wahana perlahan mulai berguling. Anda di luar jangkauan stasiun bumi. Saat Anda mengoreksinya dengan OAMS (Sistem Sikap dan Manuver Orbit), gulingan mulai lagi sebentar kemudian. Setelah penambatan, stasiun bumi sempat mengatakan, pada intinya, “Jika kendali Agena bertingkah, matikan dan terbang dengan Gemini.”`,
      rep: [
        { f: `Penunjuk Sikap`, t: `Gulingan kembali setiap kali Anda menghentikannya. Makin lama sedikit makin cepat.` },
        { f: `Komunikasi`, t: `Anda di luar jangkauan stasiun bumi. Anda tak bisa mendapat nasihat sampai melewati stasiun berikutnya.` },
        { f: `Kesan Pertama`, t: `Sistem perintah Agena menggila. Jika tidak dilepas sekarang, ia akan melempar-lempar seluruh wahana.`, why: `Pada titik ini, tidak ada bukti bahwa Agena penyebabnya. Penyebab sebenarnya adalah sebuah pendorong di Gemini. Melepas tambatan terburu-buru saat berputar tanpa mengetahui penyebabnya juga berisiko kedua wahana bertabrakan.` }
      ],
      inv: `Anda memeriksa tampilan status Agena. Tak ada tanda jelas bahwa Agena menanggapi perintah. Anda masih belum bisa memastikan wahana mana penyebabnya.`,
      adv: {
        c: `Pertama, lakukan yang dikatakan stasiun bumi dan matikan kendali Agena. Lepaskan tambatan hanya setelah penyebabnya diketahui.`,
        a: `Bungkam Agena dan tahan dengan kendali Gemini. Kitalah yang memegang kendali.`,
        d: `Ada kekhawatiran soal sistem kendali Agena sebelum penerbangan. Karena Agena penyebab paling mungkin, langkah terbaik adalah melepaskan tambatan sekarang.`
      },
      flawWhy: `Laplace mencampuradukkan “ada kekhawatiran sebelum penerbangan” dengan “peluang bahwa itu penyebabnya.” Melewatkan pemeriksaan berarti rugi besar jika tebakannya salah.`,
      opt: [
        { l: `Matikan kendali Agena, pulihkan dengan Gemini`, d: `Seperti saran stasiun bumi, matikan kendali sikap Agena. Gunakan OAMS Gemini untuk meniadakan gulingan.`,
          ok: `Saat kendali Agena dimatikan, gulingan mulai mereda. Namun tak lama kemudian, mulai lagi.`,
          ng: `Sekalipun Agena mati, gulingan tak berhenti. Hanya bahan bakar OAMS yang terus berkurang.` },
        { l: `Segera lepaskan diri dari Agena`, d: `Anggap Agena penyebabnya dan menjauh secepat mungkin.`,
          ok: `Anda lepas dengan selamat. Namun penyebabnya masih belum diketahui, dan gulingan berlanjut.`,
          ng: `Melepas tambatan saat berputar, kedua wahana nyaris bersentuhan. Gulingan makin cepat.`,
          tl: `Awak melepas diri dari Agena saat berputar, penyebabnya belum diketahui.` },
        { l: `Tunggu sampai bisa bicara dengan bumi`, d: `Tak ada nasihat di luar jangkauan. Tahan dengan kendali sampai stasiun berikutnya.`,
          ok: `Anda berhasil menjaga sikap sampai mendekati stasiun berikutnya. Namun banyak bahan bakar terpakai.`,
          ng: `Selagi menunggu, gulingan makin cepat dan bahan bakar terus turun.`,
          tl: `Gulingan makin cepat selagi awak menunggu instruksi dari bumi.` }
      ],
      hist: `Awak mematikan kendali sikap Agena dan mencoba menstabilkan wahana dengan OAMS Gemini. Gulingan sempat mereda, tetapi segera menguat lagi.`,
      lesson: `Peringatan sebelumnya membantu Anda menentukan apa yang dicurigai lebih dulu. Tetapi itu tidak dengan sendirinya menentukan penyebab.`,
      histTl: `Mematikan kendali Agena dan mencoba memulihkan dengan Gemini`
    },
    {
      clock: `Beberapa menit setelah gulingan dimulai`,
      title: `Lepas atau Tidak?`,
      sit: `Gulingan tak mau berhenti. Kedua wahana yang tertambat terlempar-lempar, membebani cincin tambat. Agena membawa bahan bakar dalam jumlah besar. Jika ia pecah, tak ada yang tahu apa yang bisa terjadi. Lalu Anda menyadari bahwa bahan bakar OAMS Gemini tinggal sekitar 30 persen.`,
      rep: [
        { f: `Pengukur Bahan Bakar OAMS`, t: `Tinggal sekitar 30 persen. Jauh lebih cepat habis daripada rencana.` },
        { f: `Cincin Tambat`, t: `Gaya akibat putaran bisa merusak cincin atau wahana.` },
        { f: `Saran Stasiun Bumi`, t: `Ada kekhawatiran soal kendali Agena. Penyebabnya pasti Agena. Lepaskan dan gulingan akan berhenti.`, why: `Cara bahan bakar berkurang menunjukkan bahwa sebuah pendorong Gemini masih menyala. Penyebabnya adalah pendorong No. 8 Gemini yang macet menyala. Setelah lepas, Gemini lebih ringan dan mulai berputar lebih cepat lagi.` }
      ],
      inv: `Dengan kendali Agena tetap mati, Anda mengamati bahan bakar. Hanya bahan bakar Gemini yang terus turun. Penyebabnya kemungkinan besar ada di Gemini.`,
      adv: {
        c: `Kita harus menjauh sebelum wahana pecah. Agena penuh bahan bakar. Menjaga jarak adalah langkah paling aman.`,
        a: `Nyalakan lagi kendali Agena dan gunakan keduanya untuk memaksa gulingan turun.`,
        d: `Pemakaian bahan bakar menunjuk pada pendorong Gemini yang menyala. Tetap tertambat, matikan pendorong kita, dan periksa.`
      },
      flawWhy: `Minerva mengira menjauh akan aman. Padahal pembacaan bahan bakar menunjukkan penyebabnya ada di Gemini sendiri. Melepas tambatan dengan masalah yang masih dibawa tidak akan menghentikan gulingan.`,
      opt: [
        { l: `Lepaskan tambatan, mundur dari Agena`, d: `Menjauh dari Agena sebelum strukturnya gagal.`,
          ok: `Pelepasan berhasil, dan kedua wahana tidak bertabrakan. Namun Gemini kini lebih ringan, dan mulai berputar lebih cepat lagi.`,
          ng: `Tepat setelah mundur, putaran mendadak makin cepat. Alat ukur mulai sulit dibaca.` },
        { l: `Tetap tertambat, matikan OAMS untuk memeriksa`, d: `Putus daya ke pendorong Gemini. Lihat apakah gaya penyebab gulingan hilang.`,
          ok: `Dengan OAMS mati, gaya penggerak gulingan lenyap. Anda tahu penyebabnya ada di Gemini, dan kedua wahana perlahan tenang.`,
          ng: `Dengan OAMS mati, gulingan mereda. Namun cincin tambat sudah menanggung banyak beban.`,
          tl: `OAMS dimatikan, menunjukkan penyebabnya di Gemini. Gulingan mereda selagi masih tertambat.` },
        { l: `Nyalakan Agena lagi, tekan putaran berdua`, d: `Gunakan juga kendali sikap Agena, dan tiadakan gulingan dengan kedua wahana.`,
          ok: `Gulingan mereda sejenak. Namun penyebabnya masih ada, dan bahan bakar terus berkurang.`,
          ng: `Kedua sistem kendali saling melawan, dan gulingan makin tak menentu.`,
          tl: `Awak menyalakan lagi kendali Agena untuk menekan gulingan dan kehabisan bahan bakar.` }
      ],
      hist: `Khawatir putaran akan menghancurkan wahana, Armstrong dan Scott melepaskan diri dari Agena. Namun Gemini kini lebih ringan, dan putarannya makin cepat.`,
      lesson: `Sebelum menjauhi bahaya, pastikan Anda tahu di mana bahayanya. Kadang petunjuknya ada pada seberapa cepat sebuah jarum turun.`,
      histTl: `Lepas dari Agena. Putaran makin cepat.`
    },
    {
      clock: `Sesaat setelah lepas tambatan`,
      title: `Satu Putaran per Detik`,
      sit: `Gemini kini berputar hampir satu putaran per detik. Pandangan Anda kabur, dan alat ukur mustahil dibaca. Jika ini berlanjut, Anda bisa pingsan. Kontak dengan kapal pelacak kembali, dan Scott melapor, “Kami punya masalah serius di sini.” Alat yang ada dalam jangkauan adalah RCS (Sistem Kendali Masuk Kembali), yang diperuntukkan untuk kembali ke atmosfer. Namun menurut aturan, sekali RCS dipakai, misi harus diakhiri dan awak pulang secepat mungkin.`,
      rep: [
        { f: `Pengukur Laju`, t: `Putaran mendekati satu putaran per detik. Masih terus bertambah cepat.` },
        { f: `RCS`, t: `Dua gelang pendorong masuk kembali belum dipakai. Bahan bakarnya penuh.` },
        { f: `Asumsi Latihan`, t: `Sekalipun satu pendorong macet menyala, sisa OAMS bisa meniadakannya. Teruslah mainkan tuas kendali dan Anda bisa menghentikannya.`, why: `Pendorong No. 8 yang macet terus menyala, dan bahan bakar OAMS tinggal sedikit. Putaran sudah mendekati satu putaran per detik, melewati titik yang bisa diatasi dengan tuas kendali.` }
      ],
      inv: `Anda memeriksa pengukur bahan bakar OAMS. Tinggal sangat sedikit, dan putaran tak melambat sekalipun tuas didorong penuh. Sudah terlambat menghentikannya dengan OAMS.`,
      adv: {
        c: `Pakai cara yang pasti selagi kalian berdua masih sadar. Tidak apa-apa melepaskan misi.`,
        a: `Asal kita temukan pendorong yang rusak, misi bisa diteruskan. Matikan satu per satu.`,
        d: `Menurut aturan, memakai RCS mengakhiri misi. Peluang harapan untuk meneruskan misi lebih tinggi jika Anda bertahan dengan OAMS.`
      },
      flawWhy: `Laplace hanya punya satu tujuan: misi terus berjalan. Ia melewatkan variabel terberat: peluang awak pingsan.`,
      opt: [
        { l: `Matikan OAMS, hentikan putaran dengan RCS`, d: `Putus daya OAMS dan nyalakan pendorong masuk kembali RCS. Terima bahwa misi akan berakhir.`,
          ok: `Dengan RCS menyala, putaran melambat sedikit demi sedikit, lalu berhenti. Menguji pendorong OAMS satu per satu, Anda menemukan bahwa pendorong No. 8 tadi macet menyala.`,
          ng: `Putaran berhenti. Namun banyak bahan bakar RCS terpakai.` },
        { l: `Bertahan dengan kendali OAMS`, d: `Memakai RCS berarti misi berakhir. Teruslah melawan putaran dengan OAMS.`,
          ok: `Putaran sedikit melambat. Namun bahan bakar OAMS hampir habis.`,
          ng: `Semuanya menjadi gelap. Anda tak lagi bisa melihat sakelar di depan Anda.`,
          tl: `Bertahan dengan OAMS, putaran makin cepat dan awak nyaris pingsan.` },
        { l: `Matikan pendorong satu per satu`, d: `Cari tahu pendorong mana yang macet menyala dan matikan hanya yang itu.`,
          ok: `Beruntung, Anda cepat menemukan pendorong No. 8. Anda menghentikan putaran tanpa memakai RCS.`,
          ng: `Selagi Anda mencari sakelar, putaran makin cepat, dan Anda mulai kehilangan kesadaran.`,
          tl: `Awak mencari pendorong rusak sambil berputar dan kehilangan waktu berharga.` }
      ],
      hist: `Armstrong mematikan OAMS dan menyalakan pendorong masuk kembali RCS untuk menghentikan putaran. Lalu ia menguji pendorong OAMS satu demi satu dan menemukan bahwa pendorong No. 8 tidak berhenti menyala. Pada putaran tercepat, kedua orang itu dikabarkan nyaris pingsan.`,
      lesson: `Memakai alat yang menyelamatkan nyawa bisa mengorbankan tujuan lain. Meski begitu, jaga urutan prioritas Anda tetap benar.`,
      histTl: `Menghentikan putaran dengan RCS dan menemukan pendorong No. 8 yang rusak`
    },
    {
      clock: `Setelah putaran berhenti`,
      title: `Pulang Lebih Awal`,
      sit: `Putaran telah berhenti. Namun banyak bahan bakar RCS sudah habis. Aturan misi menyatakan bahwa sekali RCS dipakai, awak harus pulang secepat mungkin. Rencananya penerbangan tiga hari, dengan jalan angkasa Scott yang belum dilakukan. Jika turun sekarang, Anda akan mendarat di daerah pemulihan cadangan di Pasifik barat, bukan daerah pemulihan utama di Atlantik.`,
      rep: [
        { f: `Pusat Kendali Misi`, t: `Kami mengonfirmasi RCS telah dipakai. Sesuai aturan, kami menyiapkan kepulangan lebih awal.` },
        { f: `Pasukan Pemulihan`, t: `Kami bisa mengirim kapal dan pesawat ke daerah cadangan di Pasifik barat. Tetapi akan lebih lama daripada di daerah utama.` },
        { f: `Perencana Jalan Angkasa`, t: `Bahan bakar RCS masih banyak. Terbang sedikit lebih lama, lakukan jalan angkasa, baru turun.`, why: `RCS adalah tali penyelamat untuk menjaga sikap saat masuk kembali. Banyak bahan bakarnya sudah habis, dan OAMS rusak. Terus terbang tanpa cadangan bisa berujung pada kegagalan masuk kembali.` }
      ],
      inv: `Anda memeriksa bahan bakar RCS bersama Pusat Kendali Misi. Cukup untuk masuk kembali, tetapi nyaris tanpa sisa. Penyebab kegagalan OAMS masih belum diketahui.`,
      adv: {
        c: `Inilah gunanya aturan. Mari turun sekarang.`,
        a: `Kita sudah tahu letak kerusakannya. Sayang melepas jalan angkasa setelah sejauh ini.`,
        d: `Pemulihan lebih andal di daerah utama. Terbang sedikit lebih lama dan mendarat di Atlantik untuk menekan risiko pemulihan.`
      },
      flawWhy: `Ares tak ingin kehilangan hasil misi. Ia terlalu meremehkan fakta bahwa bahan bakar RCS yang diperlukan untuk masuk kembali menipis dan OAMS masih rusak.`,
      opt: [
        { l: `Patuhi aturan, turun di Pasifik barat`, d: `Akhiri misi dan masuk kembali menuju daerah pemulihan cadangan pada kesempatan berikutnya.`,
          ok: `Masuk kembali berjalan aman. Pesawat penyelamat terbang di atas wahana yang terapung, dan penyelam memasang kerah pelampung. Sekitar tiga jam kemudian, sebuah kapal perusak menjemput kedua orang itu.`,
          ng: `Pemulihan makan waktu lama, dan kalian berdua menunggu terombang-ambing di ombak. Namun kalian berdua selamat.` },
        { l: `Terus terbang sampai bisa mendarat di Atlantik`, d: `Bidik daerah pemulihan utama, tempat pasukan pemulihan sudah siap.`,
          ok: `Anda mendarat dengan selamat di Atlantik. Namun terus terbang dengan kerusakan membuat stasiun bumi tegang berjam-jam.`,
          ng: `Selagi penerbangan berlanjut, bahan bakar RCS makin berkurang. Hampir tak tersisa margin untuk masuk kembali.`,
          tl: `Awak melewatkan daerah cadangan dan terus terbang dengan kerusakan di wahana.` },
        { l: `Matikan pendorong rusak, lakukan jalan angkasa`, d: `Anda tahu pendorong mana yang rusak. Jalankan sisa rencana sebanyak mungkin.`,
          ok: `Jalan angkasanya singkat. Namun Pusat Kendali Misi keras menentang pelanggaran aturan.`,
          ng: `Sikap wahana bergeser saat jalan angkasa. Bahan bakar RCS tinggal nyaris pas untuk masuk kembali.`,
          tl: `Awak terus lanjut dengan sisa bahan bakar RCS yang sedikit dan memaksakan jalan angkasa.` }
      ],
      hist: `Pusat Kendali Misi memutuskan kepulangan lebih awal. Sekitar 10 jam 40 menit setelah peluncuran, Gemini 8 mendarat di Pasifik barat, di timur Okinawa. Sekitar tiga jam kemudian, kapal perusak USS Leonard F. Mason menjemput kedua orang itu. Penerbangan tiga hari yang direncanakan dan jalan angkasa dibatalkan.`,
      lesson: `Aturan adalah keputusan yang dipikirkan matang di masa tenang. Tepat setelah kekacauan adalah saat aturan paling layak dipercaya.`,
      histTl: `Pulang lebih awal sesuai aturan dan mendarat di Pasifik barat`
    }
  ]
};
