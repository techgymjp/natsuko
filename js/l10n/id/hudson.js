window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.hudson = {
  title: 'Keajaiban di Sungai Hudson',
  sub: '208 detik menuju pendaratan',
  year: 'Januari 2009',
  place: 'Kokpit US Airways Penerbangan 1549',
  role: 'Kapten',
  roleNote: 'Di posisi Kapten Chesley "Sully" Sullenberger',
  meters: ['Cadangan ketinggian dan kecepatan', 'Kendali pesawat', 'Keselamatan penumpang dan awak'],
  intro: [
    '15 Januari 2009, pukul 15.25. Bandara LaGuardia, New York.',
    'US Airways Penerbangan 1549, sebuah Airbus A320, lepas landas menuju Charlotte, Carolina Utara.',
    'Kaptennya Chesley Sullenberger. Kopilotnya Jeffrey Skiles. Ada 155 orang di dalam pesawat.',
    'Anda duduk di kursi kapten. Dalam skenario ini, Anda hanya punya 30 detik untuk tiap keputusan.'
  ],
  endings: [
    { title: 'Keajaiban di Sungai Hudson', text: 'Ke-155 orang diangkat dari sungai yang dingin. Keputusan selama 208 detik menjaga mereka semua tetap hidup.' },
    { title: 'Selamat, tetapi...', text: 'Banyak orang terselamatkan. Namun tidak semuanya.' },
    { title: 'Akhir dari 208 detik', text: 'Pesawat tidak pernah mencapai tempat di mana ia bisa turun dengan aman.' }
  ],
  epilogue: 'Dalam sejarah, seluruh 155 penumpang dan awak Penerbangan 1549 selamat. Sekitar 208 detik berlalu sejak mesin mati hingga menyentuh air. Dewan Keselamatan Transportasi Nasional AS (NTSB) memuji keputusan dan kerja sama kapten dan kopilot, kerja para pramugari, serta penyelamatan yang cepat sehingga semua orang terselamatkan.',
  turns: [
    {
      clock: '15.27.11', title: 'Tabrakan burung',
      sit: 'Sekitar dua menit setelah lepas landas, pada ketinggian sekitar 850 m (2.800 kaki), pesawat menerjang kawanan angsa Kanada. Setelah bunyi benturan tumpul, kedua mesin kehilangan daya dorong. Bau terbakar memenuhi kabin. Kopilot Skiles sedang menerbangkan pesawat.',
      rep: [
        { f: 'Instrumen mesin', t: 'Putaran kedua mesin turun cepat. Daya dorong hampir nol.' },
        { f: 'Daftar periksa', t: 'Daftar periksa kegagalan dua mesin panjangnya tiga halaman. Daftar itu mengandaikan kegagalan terjadi di ketinggian tinggi.' },
        { f: 'Sebagian instrumen', t: 'Mesin masih berputar. Menyalakan ulang mungkin mengembalikan daya dorong.', why: 'Mesin telah menelan banyak burung dan rusak di dalam. Mesin hanya berputar karena aliran udara. Upaya menyalakan ulang gagal.' }
      ],
      inv: 'Anda memeriksa suara dan getaran mesin. Mesin hanya berputar terbawa aliran udara. Tidak ada daya dorong sama sekali.',
      adv: {
        c: 'Patuhi pembagian tugas dalam prosedur. Biarkan dia terus menerbangkan. Anda pegang daftar periksanya, Kapten.',
        a: 'Andalah yang paling jelas melihat daratan di luar, Kapten. Ambil alih kemudi sekarang.',
        d: 'Memulihkan daya dorong menyelesaikan semua masalah. Menyalakan ulang adalah prioritas utama.'
      },
      flawWhy: 'Laplace berangkat dari logika yang masuk akal: "Jika daya dorong kembali, masalah selesai." Namun ia tidak pernah memeriksa apakah penyalaan ulang benar-benar mungkin.',
      opt: [
        { l: 'Ambil kemudi dan nyalakan APU', d: '"My aircraft." Nyalakan unit daya pembantu (APU) tanpa menunggu daftar periksa, untuk mengamankan daya listrik dan kendali terbang. Serahkan daftar periksa kepada kopilot.',
          ok: 'APU menyala, mengamankan daya cadangan dan kendali terbang. Pesawat kini kokoh di tangan Anda.',
          ng: 'Serah terima kemudi memakan beberapa detik. Namun kendali pesawat tetap terjaga.' },
        { l: 'Biarkan ia terbang, Anda baca daftar', d: 'Pertahankan pembagian tugas seperti saat latihan.',
          ok: 'Prosedur dijalankan sesuai buku. Namun daftar yang panjang itu menghabiskan waktu.',
          ng: 'Di tengah daftar periksa, ketinggian terus melorot.',
          tl: 'Pembagian tugas tidak berubah dan daftar periksa didahulukan. Cadangan ketinggian hilang' },
        { l: 'Kerahkan semua untuk menyalakan mesin', d: 'Jika daya dorong kembali, Anda bisa pulang ke bandara.',
          ok: 'Penyalaan ulang gagal. Namun Anda cepat beralih ke keputusan berikutnya.',
          ng: 'Setelah berkali-kali mencoba menyalakan, pesawat turun di bawah 300 m (1.000 kaki).',
          tl: 'Terpaku menyalakan ulang mesin, awak kehilangan ketinggian' }
      ],
      hist: 'Kapten Sullenberger berkata "My aircraft" dan segera mengambil alih kemudi. Ia menyalakan unit daya pembantu (APU) tanpa menunggu daftar periksa. Hal ini kemudian dinilai sebagai kunci terjaganya kendali pesawat.',
      lesson: 'Prosedur ditulis untuk situasi yang diperkirakannya. Saat keadaan melampaui itu, Anda harus kembali ke tujuan prosedur dan berani mengubah urutannya.',
      histTl: 'Kapten mengambil alih kemudi dan segera menyalakan APU'
    },
    {
      clock: '15.28.05', title: 'Mendarat di mana?',
      sit: 'Pengatur lalu lintas udara bertanya: "Bisakah Anda kembali ke LaGuardia, landasan 13?" Anda berada di sekitar 500 m (1.600 kaki) dan masih turun. Di bawah ada menara-menara Manhattan dan Sungai Hudson. Bandara Teterboro terletak di sisi New Jersey.',
      rep: [
        { f: 'Pengatur udara', t: 'Landasan 13 LaGuardia tersedia. Landasan 1 Teterboro juga tersedia.' },
        { f: 'Mata kapten', t: 'LaGuardia tampak naik di kaca depan. Itu tanda ketinggian Anda tidak cukup.' },
        { f: 'Sistem manajemen terbang', t: 'Pada ketinggian dan kecepatan saat ini, angkanya menunjukkan Anda bisa kembali ke LaGuardia.', why: 'Dalam simulasi setelah kecelakaan, pilot hanya berhasil kembali ke bandara jika berbalik tepat saat mesin mati. Ketika waktu untuk memahami situasi (sekitar 35 detik) ditambahkan, setiap percobaan gagal.' }
      ],
      inv: 'Anda memeriksa bagaimana bandara terlihat dari jendela. Landasan terus naik di kaca depan. Anda tidak akan sampai.',
      adv: {
        c: 'Kita tidak boleh mengambil risiko jatuh di kota. Di sungai, setidaknya kita tidak menimpa orang di darat.',
        a: 'Landasan memberi peluang selamat terbaik. Mari kembali.',
        d: 'Menurut sistem manajemen terbang, kembali ke LaGuardia mungkin dilakukan.'
      },
      flawWhy: 'Perhitungan Laplace mengandaikan bahwa memutuskan tidak memakan waktu sama sekali. Ia mengabaikan puluhan detik yang dibutuhkan manusia untuk memahami situasi.',
      opt: [
        { l: 'Kembali ke LaGuardia', d: 'Di landasan, Anda bisa berhenti paling aman.',
          ok: 'Anda meluncur ke ujung landasan tanpa sisa sedikit pun. Sebuah keajaiban.',
          ng: 'Ketinggian tidak cukup. Sebelum landasan terbentang rumah-rumah dan jalan raya.',
          tl: 'Upaya kembali ke LaGuardia. Pesawat kehabisan ketinggian sebelum sampai, di atas kota' },
        { l: 'Menuju Teterboro', d: 'Berbelok ke bandara di sisi New Jersey.',
          ok: 'Secara ajaib, Anda mencapai landasan.',
          ng: 'Permukiman membentang sampai ke Teterboro. Ketinggian tidak cukup.',
          tl: 'Pesawat menuju Teterboro dan kehabisan ketinggian di atas permukiman' },
        { l: 'Mendarat di Sungai Hudson', d: '"We\'re gonna be in the Hudson." Daripada berjudi pada landasan yang tak terjangkau, pilih tempat yang pasti bisa Anda darati.',
          ok: 'Anda membelokkan hidung pesawat ke selatan. Sungai Hudson yang kelabu terbentang di depan.',
          ng: 'Anda sudah memutuskan mendarat di air, tetapi sulit menaksir ketinggian di atas sungai.' }
      ],
      hist: 'Kapten menjawab pengatur udara "We\'re unable" (Kami tidak bisa) dan berkata, "We\'re gonna be in the Hudson" (Kami akan turun di Hudson). Dalam simulasi untuk penyelidikan NTSB, pilot hanya berhasil kembali ke bandara jika berbalik tepat saat mesin mati. Setelah ditambahkan sekitar 35 detik untuk mengambil keputusan, setiap percobaan gagal.',
      lesson: 'Sesuatu yang mungkin di atas kertas tetap memerlukan waktu reaksi manusia dalam kenyataan. Bedakan "berhasil dalam kondisi ideal" dari "berhasil dalam kondisi saya sekarang".',
      histTl: '"We\'re gonna be in the Hudson"'
    },
    {
      clock: '15.29', title: 'Sepatah kata untuk kabin',
      sit: 'Sekitar 90 detik sebelum menyentuh air. Para penumpang tidak tahu apa yang terjadi. Para pramugari menunggu perintah kapten. Waktu untuk berbicara sangat sempit.',
      rep: [
        { f: 'Kopilot', t: 'Tidak ada waktu untuk sampai ke daftar periksa pendaratan di air.' },
        { f: 'Pramugari', t: 'Kami bisa memberi perintah posisi benturan dengan cara singkat yang kami latih.' },
        { f: 'Suara di kepala', t: 'Jika Anda menjelaskan secara rinci, penumpang akan tenang.', why: 'Di bawah tekanan ekstrem, penjelasan panjang tidak tertangkap. Perintah singkat dan konkret menggerakkan penumpang dan awak jauh lebih andal.' }
      ],
      inv: 'Anda mengingat pelatihan pramugari. Satu perintah sudah cukup bagi mereka untuk mulai mengatur penumpang dalam posisi benturan.',
      adv: {
        c: 'Penumpang berhak tahu. Jelaskan situasinya dengan saksama dan tenangkan mereka.',
        a: 'Setiap detik harus untuk menerbangkan pesawat. Lewati pengumuman.',
        d: 'Perintah yang sudah dilatih menghasilkan tindakan terbanyak dengan kata paling sedikit.'
      },
      flawWhy: 'Kepedulian Minerva benar. Namun dalam situasi ekstrem, penjelasan panjang tidak tertangkap, dan merampas waktu untuk menerbangkan pesawat.',
      opt: [
        { l: 'Cukup katakan "Brace for impact"', d: '"Ini kapten. Bersiap untuk benturan." Tidak lebih.',
          ok: 'Para pramugari serempak mengulang perintah: "Kepala menunduk! Tetap menunduk!"',
          ng: 'Sebagian penumpang panik, tetapi mereka mengambil posisi saat awak meneriakkan perintah.' },
        { l: 'Jelaskan situasinya secara rinci', d: 'Beri tahu mereka bahwa mesin mati dan Anda akan mendarat di sungai.',
          ok: 'Penumpang mengerti. Namun selagi Anda berbicara, fokus terbang Anda buyar.',
          ng: 'Penjelasan berlarut-larut, dan komunikasi Anda dengan kopilot terputus.',
          tl: 'Pengumuman kabin menjelaskan situasi, dan fokus terbang buyar' },
        { l: 'Diam dan terbangkan saja', d: 'Gunakan setiap detik untuk terbang.',
          ok: 'Para pramugari merasakan ada yang tidak beres dan mengatur posisi penumpang atas inisiatif sendiri.',
          ng: 'Sebagian besar penumpang akan menghadapi benturan tanpa bersiap.',
          tl: 'Tanpa pengumuman. Sebagian besar penumpang tidak bersiap menghadapi benturan' }
      ],
      hist: 'Kapten hanya berkata, "Ini kapten. Bersiap untuk benturan." Para pramugari langsung mulai mengulang, "Kepala menunduk, tetap menunduk."',
      lesson: 'Dalam situasi ekstrem, jaga pesan tetap singkat, konkret, dan langsung mengarah ke tindakan.',
      histTl: '"Ini kapten. Bersiap untuk benturan."'
    },
    {
      clock: '15.30', title: 'Sikap saat mendarat di air',
      sit: 'Sungai mendekat dengan cepat. Anda harus menentukan kecepatan dan sikap pesawat. Terlalu cepat, pesawat hancur. Terlalu lambat, pesawat stall dan jatuh. Jika sayap miring, satu sayap akan lebih dulu menyentuh air dan pesawat akan terguling.',
      rep: [
        { f: 'Kopilot', t: 'Flap sudah turun. Saya akan membacakan kecepatan udara.' },
        { f: 'Catatan pelatihan', t: 'Hampir tidak ada kasus pesawat penumpang yang berhasil mendarat di air.' },
        { f: 'Naluri Anda', t: 'Turunkan hidung untuk menambah kecepatan, dan pesawat akan lebih stabil.', why: 'Menyentuh air dengan hidung rendah bisa menghunjamkan hidung ke air dan memecah pesawat. Yang ideal adalah sayap rata, hidung sedikit naik, pada kecepatan terendah yang menghindari stall.' }
      ],
      inv: 'Anda memeriksa kecepatan dan sikap yang dibacakan kopilot. Masih ada sedikit cadangan di atas batas stall.',
      adv: {
        c: 'Sayap rata. Hidung sedikit naik, dan sepelan mungkin.',
        a: 'Yang terpenting, kita harus menghindari stall. Pertahankan kecepatan.',
        d: 'Sikap rata dipadukan dengan kecepatan minimum menghasilkan kerusakan paling kecil saat menyentuh air.'
      },
      flawWhy: '',
      opt: [
        { l: 'Sayap rata, hidung naik, secepat minimum', d: 'Sentuh air dengan rata dan sepelan mungkin tanpa stall.',
          ok: 'Pukul 15.31, pesawat meluncur di atas air. Badannya tetap utuh dan mengapung.',
          ng: 'Benturan merusak bagian belakang pesawat, dan air mulai masuk. Meski begitu, pesawat mengapung.' },
        { l: 'Turunkan hidung, jaga kecepatan', d: 'Jadikan menghindari stall prioritas utama.',
          ok: 'Pesawat menghantam air dengan guncangan dahsyat. Rusak parah, tetapi mengapung.',
          ng: 'Hidung pesawat menghunjam air, dan bagian depan pesawat hancur parah.',
          tl: 'Pesawat menghantam air terlalu cepat dan rusak parah' },
        { l: 'Sentuhkan satu sayap dulu untuk mengerem', d: 'Gunakan hambatan sayap untuk mengurangi kecepatan.',
          ok: 'Pesawat berputar keras, tetapi secara ajaib tetap mengapung.',
          ng: 'Begitu satu sayap menyentuh air, pesawat terguling dan pecah.',
          tl: 'Satu sayap menyentuh air lebih dulu, dan pesawat terguling' }
      ],
      hist: 'Kapten menjaga sayap tetap rata, menaikkan hidung sedikit, dan menyentuh air pada kecepatan terendah yang menghindari stall. Saat itu pukul 15.31, sekitar 208 detik setelah mesin mati.',
      lesson: 'Saat dua bahaya (stall dan benturan) menarik ke arah berlawanan, jangan hanya meminimalkan salah satunya. Cari satu titik tempat keduanya tetap dalam batas.',
      histTl: 'Mendarat di Sungai Hudson'
    },
    {
      clock: '15.31', title: 'Air masuk',
      sit: 'Pesawat mengapung. Namun air sudah mulai masuk di bagian belakang. Suhu Sungai Hudson pada musim dingin sekitar 2°C (36°F), dan udaranya di bawah titik beku. Anda melihat sebuah feri komuter mendekat.',
      rep: [
        { f: 'Pramugari', t: 'Evakuasi sudah dimulai lewat pintu depan dan pintu darurat di atas sayap.' },
        { f: 'Belakang kabin', t: 'Air masuk di sekitar pintu belakang.' },
        { f: 'Seorang penumpang', t: 'Kalau pintu belakang dibuka, semua bisa keluar lebih cepat.', why: 'Pintu belakang berada dekat garis air. Membukanya akan membuat air membanjir masuk. Kenyataannya, satu pintu belakang sempat dibuka sebagian, dan air masuk lebih deras.' }
      ],
      inv: 'Anda memeriksa bagian belakang kabin. Tepi bawah pintu belakang dekat dengan garis air. Jika dibuka, banjir akan cepat sekali bertambah.',
      adv: {
        c: 'Memastikan semua orang keluar adalah tanggung jawab kapten.',
        a: 'Makin banyak pintu keluar, makin cepat evakuasi. Buka semuanya.',
        d: 'Mengarahkan perahu penyelamat paling meningkatkan peluang selamat secara keseluruhan. Kapten seharusnya di luar.'
      },
      flawWhy: 'Ares menghitung waktu evakuasi hanya dari jumlah pintu keluar. Ia melewatkan bahwa pintu belakang dekat garis air, dan membukanya akan mempercepat banjir.',
      opt: [
        { l: 'Keluar lewat depan dan sayap, cek kabin', d: 'Biarkan pintu belakang tertutup. Pastikan dengan mata sendiri semua sudah keluar, lalu tinggalkan pesawat paling akhir.',
          ok: 'Kapten menyusuri kabin yang tergenang dua kali untuk memastikan tak ada yang tertinggal, lalu meninggalkan pesawat paling akhir. Seluruh 155 penumpang dan awak diselamatkan.',
          ng: 'Sebagian orang mengalami hipotermia. Namun semua diselamatkan.' },
        { l: 'Keluar dulu dan arahkan perahu', d: 'Pimpin seluruh kejadian dari luar.',
          ok: 'Penyelamatan berjalan lancar. Namun tak ada yang memeriksa terakhir apakah semua sudah keluar.',
          ng: 'Seorang penumpang yang tidak bisa bergerak tertinggal di belakang kabin.',
          tl: 'Kapten keluar lebih dulu, dan tak ada yang memeriksa kabin terakhir kali' },
        { l: 'Buka pintu belakang juga, segera keluar', d: 'Lebih banyak pintu, agar semua keluar walau sedetik lebih cepat.',
          ok: 'Evakuasi jadi lebih cepat, tetapi banjirnya juga.',
          ng: 'Air membanjir lewat pintu belakang, dan bagian belakang kabin terisi setinggi dada.',
          tl: 'Pintu belakang dibuka, dan kabin cepat kebanjiran' }
      ],
      hist: 'Kapten menyuruh orang keluar lewat pintu depan dan atas sayap. Ia menyusuri kabin yang tergenang dua kali untuk memastikan tak ada yang tertinggal, lalu meninggalkan pesawat paling akhir. Seorang penumpang sempat membuka sebagian pintu belakang, yang mempercepat masuknya air. Feri komuter dan kapal lain bergegas ke lokasi satu demi satu, dan seluruh 155 orang diselamatkan.',
      lesson: 'Jangan lengah pada langkah terakhir sebuah krisis. Tanggung jawab Anda berlangsung sampai Anda memastikan semua orang aman.',
      histTl: 'Ke-155 orang diselamatkan. "Keajaiban di Sungai Hudson"'
    }
  ]
};
