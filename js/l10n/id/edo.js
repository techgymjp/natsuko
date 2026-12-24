window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.edo = {
  title: `Penyerahan Kastel Edo Tanpa Darah`,
  sub: `Selamatkan Kota Sejuta Jiwa dari Perang`,
  year: `1868`,
  place: `Edo: Kastel Edo dan kediaman Katsu`,
  role: `Komisaris Angkatan Darat Bekas Keshogunan`,
  roleNote: `Di posisi Katsu Kaishū`,
  meters: [`Kota dan Warganya`, `Kelangsungan Keluarga Tokugawa`, `Ruang Negosiasi`],
  intro: [
    `Januari 1868. Di Toba-Fushimi, selatan Kyoto, pasukan keshogunan dikalahkan oleh tentara pemerintah kekaisaran yang baru.`,
    `Mantan shogun, Tokugawa Yoshinobu, meninggalkan Kastel Osaka dan kembali ke Edo dengan kapal perang. Pemerintah baru telah mencapnya “musuh istana” dan sedang bergerak ke timur.`,
    `Lebih dari satu juta orang tinggal di Edo. Jika kota itu menjadi medan perang, ia akan terbakar.`,
    `Anda adalah Katsu Kaishū, Komisaris Angkatan Darat bekas keshogunan. Tanggal mengikuti kalender lunar Jepang lama yang berlaku saat itu.`
  ],
  endings: [
    { title: `Penyerahan Tanpa Darah`, text: `Kastel Edo diserahkan tanpa satu tembakan pun. Kota sejuta jiwa itu tidak terbakar, dan keluarga Tokugawa bertahan.` },
    { title: `Kota Selamat, Perang Berlanjut`, text: `Sebagian besar Edo luput dari pertempuran. Namun para bekas abdi yang tak punya apa-apa lagi untuk hilang terus bertempur di seluruh negeri untuk waktu yang lama.` },
    { title: `Edo dalam Kobaran Api`, text: `Keputusan demi keputusan, Anda mengubah Edo menjadi medan perang. Kota terbakar, dan banyak nyawa melayang.` }
  ],
  epilogue: `Dalam sejarah, Kastel Edo diserahkan kepada pemerintah baru tanpa pertempuran pada hari ke-11 bulan ke-4, 1868. Pada hari yang sama, Yoshinobu meninggalkan Edo untuk menjalani pengasingan diri di Mito. Pada bulan ke-5, pasukan Shōgitai yang bertahan di Ueno dikalahkan, dan perang bergeser ke timur laut serta ke Hakodate. Tayasu Kamenosuke, kelak Tokugawa Iesato, menjadi kepala keluarga Tokugawa, yang bertahan sebagai domain 700.000 koku di Sunpu. Pada tahun itu juga, Edo berganti nama menjadi Tokyo.`,
  turns: [
    {
      clock: `Akhir bulan ke-1, 1868`,
      title: `Melawan atau Tunduk?`,
      sit: `Hari demi hari, rapat digelar di Kastel Edo. Komisaris Keuangan Oguri Tadamasa dan yang lain mendesak agar tentara kekaisaran dihadang di Hakone lalu dijebak dengan armada keshogunan dari Teluk Suruga. Angkatan laut keshogunan dianggap lebih kuat daripada milik pemerintah baru. Namun Yoshinobu berkata ia tidak ingin menentang istana, dan Oguri telah dipecat. Anda baru saja menjadi Komisaris Angkatan Darat. Kini giliran Anda menentukan arah.`,
      rep: [
        { f: `Perwira angkatan laut`, t: `Dengan Kaiyō Maru dan kapal lainnya, kapal perang kita jauh mengungguli apa pun milik pemerintah baru. Di laut, kita tidak mungkin kalah.` },
        { f: `Abdi garis keras`, t: `Semua domain di timur berpihak pada Tokugawa. Tentara kekaisaran hanyalah gabungan orang Satsuma dan Chōshū. Mereka tak akan bisa melewati Hakone.`, why: `Setelah kekalahan di Toba-Fushimi, banyak domain beralih berpihak pada pemerintah baru. Tentara kekaisaran maju lewat tiga jalan raya, dan sebagian besar domain di sepanjang jalan membiarkannya lewat tanpa perlawanan.` },
        { f: `Juru bahasa kedutaan Prancis`, t: `Menteri Léon Roches mengatakan Prancis siap membantu jika keshogunan melawan.` }
      ],
      inv: `Anda menyuruh orang mengamati domain-domain itu. Sebagian besar domain di sepanjang Tōkaidō sudah bersiap membiarkan tentara kekaisaran lewat. “Seluruh timur di pihak kita” hanyalah angan-angan.`,
      adv: {
        c: `Jika kita berperang, Edo dan warganya yang pertama terbakar. Tunjukkan ketundukan dan buka jalan menuju perundingan.`,
        a: `Domain-domain timur bersama kita, dan kita menguasai laut. Jika kita hadang mereka di Hakone, kita masih bisa menang.`,
        d: `Dilihat dari perbandingan persenjataan, dukungan Prancis akan sangat menaikkan peluang menang bekas keshogunan.`
      },
      flawWhy: `Ares menganggap klaim sang abdi bahwa “seluruh timur di pihak kita” sebagai fakta. Kenyataannya, banyak domain sudah berpihak pada pemerintah baru.`,
      opt: [
        { l: `Sarankan perlawanan total`, d: `Angkatan darat mempertahankan Hakone sementara armada menyerang dari Teluk Suruga.`,
          ok: `Pertahanan di Hakone sudah terpasang. Namun pemerintah baru menyebutnya “pemberontakan musuh istana” dan mempercepat rencana serangan total.`,
          ng: `Domain demi domain bergabung dengan pemerintah baru, dan garis Hakone diserang dari samping. Perang kian mendekati Edo.`,
          tl: `Bekas keshogunan bertahan di Hakone. Tōkaidō menjadi medan perang.` },
        { l: `Sarankan tunduk dan cari jalan berunding`, d: `Umumkan ketundukan Yoshinobu dan beri tahu pemerintah baru bahwa ia tidak akan melawan. Lalu cari orang yang bisa diajak bicara.`,
          ok: `Pada bulan ke-2, Yoshinobu pindah ke kuil Kan'ei-ji di Ueno dan mengurung diri. Kaum garis keras geram, tetapi jalan menuju perundingan telah terbuka.`,
          ng: `Anda telah menunjukkan bahwa Anda tidak akan melawan. Namun tentara kekaisaran terus maju, dan kaum garis keras mencap Anda pengecut di belakang Anda.` },
        { l: `Melawan dengan dukungan Prancis`, d: `Terima penasihat militer dan senjata Prancis, lalu hadapi tentara kekaisaran.`,
          ok: `Senjata ada di tangan Anda. Namun Inggris makin condong kepada pemerintah baru, dan perang saudara berubah menjadi adu pengaruh antarkekuatan asing.`,
          ng: `Karena bergantung pada orang asing, bekas keshogunan kehilangan dukungan di dalam negeri. Pemerintah baru bersumpah menghancurkan “musuh istana yang berpihak pada orang asing.”`,
          tl: `Bekas keshogunan terus bertempur dengan bantuan Prancis. Persaingan Inggris dan Prancis merembet ke dalam perang saudara.` }
      ],
      hist: `Yoshinobu menolak seruan untuk berperang dan memecat Oguri Tadamasa. Ia juga dikabarkan menolak tawaran bantuan dari Menteri Prancis Roches. Pada bulan ke-2, ia pindah ke Kan'ei-ji di Ueno dan mengurung diri sebagai tanda tunduk. Sebagai Komisaris Angkatan Darat, Katsu mulai mencari jalan untuk berunding dengan pemerintah baru.`,
      lesson: `Saat menghitung sekutu, pisahkan harapan dari fakta. Makin keras seseorang berkata “semua orang bersama kita,” makin perlu hal itu diperiksa.`,
      histTl: `Yoshinobu memilih tunduk dan mengurung diri di Kan'ei-ji`
    },
    {
      clock: `Awal bulan ke-3, 1868`,
      title: `Utusan ke Sunpu`,
      sit: `Tentara kekaisaran telah mencapai Sunpu, kini Shizuoka. Serangan total ke Edo dikabarkan ditetapkan pada tanggal 15. Orang yang sebenarnya memimpin operasi di markas adalah Saigō Takamori dari Satsuma. Utusan-utusan lain sudah berangkat membawa permohonan, tetapi belum ada jawaban jelas. Yamaoka Tetsutarō (Tesshū), salah satu pengawal Yoshinobu, meminta dikirim ke Sunpu. Di rumah Anda, Anda menahan Masumitsu Kyūnosuke, samurai Satsuma yang ditangkap tahun sebelumnya.`,
      rep: [
        { f: `Dari istana dalam`, t: `Putri Kazu (Seikan'in-no-miya) juga memohon kepada istana agar keluarga Tokugawa dibiarkan bertahan.` },
        { f: `Seorang inspektur`, t: `Yamaoka pendekar pedang yang hebat, tetapi belum pernah berunding soal apa pun. Tak ada yang tahu apakah ia bahkan bisa menembus garis musuh sampai Sunpu.` },
        { f: `Kapten garis keras`, t: `Saigō tidak akan berhenti sebelum mendapat kepala Tuan Yoshinobu. Utusan apa pun yang kita kirim hanya akan ditebas.`, why: `Saigō menemui Yamaoka di Sunpu dan mengajukan syarat penyerahan. Ia siap berunding. Menolak mengirim utusan atas dasar anggapan itu akan membuang kesempatan tersebut.` }
      ],
      inv: `Anda menyuruh orang menyelidiki suasana di Sunpu. Sebagian orang di markas tampaknya ingin mengambil Edo tanpa pertempuran, asalkan syaratnya tepat. Tidak ada kabar pasti bahwa Saigō menolak berbicara.`,
      adv: {
        c: `Tekad Yamaoka sungguh-sungguh. Jika Masumitsu dari Satsuma pergi bersamanya, menembus kubu musuh akan lebih mudah.`,
        a: `Kirim utusan, dan mereka hanya akan melihat kelemahan kita. Perkuat pertahanan dan jangan beri mereka alasan menyerang.`,
        d: `Berdasarkan kekuatan dan laju tentara kekaisaran, kemungkinan perundingan berhasil rendah. Sumber daya sebaiknya dialihkan ke pertahanan.`
      },
      flawWhy: `Laplace menghitung peluang perundingan hanya dari selisih jumlah pasukan. Ia tidak memperhitungkan bahwa Saigō juga punya alasan untuk mengambil Edo tanpa pertempuran.`,
      opt: [
        { l: `Kirim Yamaoka dengan surat, bersama Masumitsu`, d: `Tulis surat untuk Saigō dan serahkan kepada Yamaoka. Sertakan Masumitsu, orang Satsuma, untuk membantunya menembus garis musuh.`,
          ok: `Pada tanggal 9, Yamaoka bertemu Saigō di Sunpu. Saigō mengajukan syarat penyerahan dan menyatakan bersedia menemui Anda.`,
          ng: `Yamaoka sampai di Sunpu, tetapi belum ada yang benar-benar diputuskan. Meski begitu, Anda kini punya jalan untuk menghubungi Saigō langsung.` },
        { l: `Kirim delegasi resmi pejabat tinggi`, d: `Tempatkan pejabat berpangkat tinggi sebagai pemimpinnya dan kirim ke markas sebagai delegasi resmi.`,
          ok: `Delegasi mencapai markas. Namun waktu habis untuk urusan tata cara, dan syaratnya sendiri tidak maju.`,
          ng: `Delegasi besar itu dihentikan di jalan dan kehilangan beberapa hari sebelum mencapai Sunpu.`,
          tl: `Delegasi resmi dihentikan di jalan dan kehilangan waktu berharga.` },
        { l: `Jangan kirim utusan, perkuat pertahanan`, d: `Jangan berharap apa pun dari perundingan. Bentengi Edo dan tunggu apa yang dilakukan pihak lawan.`,
          ok: `Pertahanan Edo lebih kuat. Namun markas mulai menganggap ketundukan itu hanya di bibir.`,
          ng: `Kabar pertahanan baru itu sampai ke pemerintah baru dan memperkeras tekadnya untuk menyerang.`,
          tl: `Tak ada utusan yang dikirim dan Edo dibentengi. Pemerintah baru makin bertekad menyerang.` }
      ],
      hist: `Katsu bertemu Yamaoka untuk pertama kalinya dan, karena percaya pada tekadnya, memberinya surat untuk Saigō. Didampingi Masumitsu Kyūnosuke, Yamaoka melewati perkemahan tentara kekaisaran dan mencapai Sunpu. Menurut tradisi, ia memperkenalkan diri dengan seruan, “Yamaoka Tetsutarō, abdi Tokugawa Yoshinobu, musuh istana, mau lewat.” Pada tanggal 9, Yamaoka bertemu Saigō.`,
      lesson: `Negosiasi dimulai dengan mencari tahu apakah pihak lawan mau mendengar. Memutuskan bahwa “percuma saja” itu sendiri sebuah pertaruhan.`,
      histTl: `Yamaoka Tesshū bertemu Saigō di Sunpu`
    },
    {
      clock: `Sekitar hari ke-10 bulan ke-3, 1868`,
      title: `Bersiap Menghadapi Kegagalan`,
      sit: `Yamaoka sudah kembali. Saigō mengajukan tujuh syarat, termasuk menyerahkan Yoshinobu kepada domain Bizen, menyerahkan Kastel Edo, serta melepaskan kapal perang dan senjata. Yamaoka bersikeras bahwa satu syarat, menyerahkan Yoshinobu kepada domain lain, tak mungkin diterima. Saigō setuju menundanya dan menemui Anda. Pertemuan dijadwalkan tanggal 13. Serangan ditetapkan tanggal 15. Jika perundingan gagal, Edo akan menjadi medan perang dua hari kemudian.`,
      rep: [
        { f: `Kepala pasukan pemadam`, t: `Regu pemadam Edo bergerak atas perintah kepalanya. Katakan apa yang Anda butuhkan, dan kami bisa segera bergerak.` },
        { f: `Kepala para tukang perahu`, t: `Jika kita mengumpulkan perahu di pelabuhan dan di sepanjang sungai, kita bisa membawa warga kota menyeberangi teluk ke Bōsō.` },
        { f: `Seorang abdi`, t: `Tentara kekaisaran sudah berjanji tidak akan mencelakai warga Edo. Anda tak perlu mencemaskan kota.`, why: `Janji semacam itu tidak pernah dipastikan. Serangan total akan berarti pertempuran jalanan dan kebakaran, dengan kerugian besar bagi warga kota.` }
      ],
      inv: `Anda menyuruh orang memeriksa maklumat pemerintah baru. Tidak ada janji di mana pun untuk tidak mencelakai warga kota. Sang abdi hanya mendengar desas-desus.`,
      adv: {
        c: `Saya dengar tentara kekaisaran tidak akan mencelakai warga kota. Menyiapkan api justru membahayakan orang. Mari pertaruhkan segalanya pada perundingan.`,
        a: `Umumkan ke seluruh Edo bahwa kita siap membakarnya, dan biarkan mereka tahu. Itu kartu terkuat yang bisa kita mainkan.`,
        d: `Kemungkinan perundingan gagal tidaklah nol. Bersiap membatasi kerusakan dalam kasus terburuk juga menguntungkan menurut nilai harapan.`
      },
      flawWhy: `Minerva mempercayai “janji” yang tak pernah dipastikan siapa pun. Karena peduli pada nyawa, ia siap melepaskan satu-satunya rencana yang akan melindungi warga jika perundingan gagal.`,
      opt: [
        { l: `Diam-diam siapkan bumi hangus dan evakuasi`, d: `Jika perundingan gagal, hadang jalan tentara kekaisaran dengan api dan bawa warga pergi dengan perahu. Diam-diam libatkan kepala pemadam dan para tukang perahu.`,
          ok: `Persiapan selesai tanpa ada yang menyadari. Dalam pertemuan nanti, Anda punya jalan terakhir.`,
          ng: `Persiapan sudah siap, tetapi kabarnya bocor ke sebagian kota dan keresahan menyebar.` },
        { l: `Tanpa persiapan, pertaruhkan semua pada perundingan`, d: `Tanpa api, tanpa perahu. Jangan ambil langkah apa pun yang membahayakan kota.`,
          ok: `Kota tetap tenang. Namun Anda memasuki pertemuan dengan sedikit kartu.`,
          ng: `Pemerintah baru melihat bekas keshogunan tak punya pilihan lagi. Anda sudah dirugikan bahkan sebelum perundingan dimulai.`,
          tl: `Tak ada rencana jika gagal, dan Katsu kehilangan daya tawar dalam perundingan.` },
        { l: `Umumkan terang-terangan siap membakar kota`, d: `Maklumkan ke seluruh Edo bahwa kota akan terbakar jika perundingan gagal, untuk menekan pemerintah baru.`,
          ok: `Pemerintah baru menjadi waspada. Namun kota jatuh dalam kekacauan, dan jalan-jalan dipenuhi orang yang mengungsi.`,
          ng: `Maklumat itu membuat kota panik, dan kebakaran pecah di tengah kekacauan. Pemerintah baru menuduh bekas keshogunan menyandera Edo.`,
          tl: `Bekas keshogunan mengumumkan akan membakar Edo. Kota dilanda kepanikan.` }
      ],
      hist: `Konon Katsu menyiapkan rencana untuk menghadapi serangan total: menyalakan api di jalur tentara kekaisaran untuk menahan lajunya, dan mengungsikan warga kota dengan perahu. Ia juga dikabarkan berbicara dengan kepala pemadam Shinmon Tatsugorō dan yang lain. Rencana itu tidak pernah diumumkan dan tidak pernah dipakai.`,
      lesson: `Masuklah ke meja perundingan dengan rencana tentang apa yang akan Anda lakukan jika gagal. Dengan cadangan di tangan, Anda tidak perlu menerima syarat yang tak sanggup Anda tanggung.`,
      histTl: `Diam-diam menyiapkan bumi hangus dan evakuasi jika perundingan gagal`
    },
    {
      clock: `Hari ke-14 bulan ke-3, 1868`,
      title: `Pertemuan di Kediaman Satsuma`,
      sit: `Kemarin Anda bertemu Saigō di kediaman domain Satsuma di Edo. Hari ini pertemuan kedua. Anda harus memberi jawaban atas ketujuh syarat. Banyak bekas abdi mengatakan lebih baik bertempur daripada menyerahkan kastel dan kapal perang. Serangan ditetapkan besok.`,
      rep: [
        { f: `Sumber dekat kedutaan Inggris`, t: `Menteri Harry Parkes dikabarkan sangat menentang penyerangan terhadap pihak yang sudah tunduk. Tampaknya ia sudah menyampaikan hal itu kepada utusan pemerintah baru.` },
        { f: `Pendamping Anda dalam pertemuan`, t: `Saigō berbicara seolah masih ada ruang untuk membahas bagaimana Tuan Yoshinobu sendiri akan diperlakukan.` },
        { f: `Kapten garis keras`, t: `Saigō tidak bisa membatalkan serangan di hadapan pasukannya. Perundingan ini jebakan untuk mengulur waktu. Satu-satunya langkah kita adalah mengancamnya dengan rencana pembakaran.`, why: `Setelah pertemuan ini, Saigō membatalkan serangan dan sendiri kembali ke Kyoto untuk membahas syarat-syaratnya. Perundingan itu bukan jebakan. Ancaman bisa menghancurkan kesepakatan yang hampir tercapai.` }
      ],
      inv: `Anda menjajaki seseorang yang tahu seluk-beluk markas. Ada kabar bahwa mereka siap menunda serangan. Tak ada yang menunjukkan adanya jebakan.`,
      adv: {
        c: `Jangan keluar dari sikap tunduk. Mintalah dengan sopan hanya hal yang tak bisa kita lepas, seperti perlakuan terhadap Tuan Yoshinobu. Saigō pasti punya alasan sendiri untuk menghindari pertempuran.`,
        a: `Perundingan ini jebakan. Ungkap rencana pembakaran dan paksa ia menarik setiap syarat.`,
        d: `Jika kita menerima semua syarat, kemungkinan gagal turun menjadi nol. Itu pilihan paling pasti.`
      },
      flawWhy: `Ares mendasarkan sarannya pada laporan bahwa perundingan itu jebakan. Saigō sebenarnya sudah siap membatalkan serangan.`,
      opt: [
        { l: `Terima ketujuh syarat apa adanya`, d: `Terima semuanya, termasuk menyerahkan Yoshinobu kepada domain Bizen.`,
          ok: `Serangan dihentikan. Namun ketika para abdi tahu tuan mereka akan diserahkan ke domain lain, mereka murka, dan banyak yang membelot.`,
          ng: `Penerimaan syarat itu menyulut kaum garis keras, dan perkelahian pecah di seluruh Edo.`,
          tl: `Bekas keshogunan menerima ketujuh syarat. Para abdi membelot besar-besaran.` },
        { l: `Tetap tunduk, minta keringanan bagi Yoshinobu`, d: `Tunjukkan bahwa Anda siap menyerahkan kastel dan senjata. Lalu mintalah kelonggaran, seperti membiarkan Yoshinobu mengurung diri di domain asalnya, Mito.`,
          ok: `Saigō membatalkan serangan esok hari. Ia berangkat ke Kyoto membawa jawaban Anda.`,
          ng: `Saigō menunda serangan, tetapi penanganan syarat kini bergantung pada pembicaraan di Kyoto. Hasilnya masih belum jelas.` },
        { l: `Ungkap rencana bakar, tuntut syarat dicabut`, d: `Katakan bahwa Anda siap membakar Edo, dan paksa ia menarik setiap syarat.`,
          ok: `Saigō menunda serangan. Namun suara di pemerintah baru yang menolak tunduk pada ancaman makin keras.`,
          ng: `Perundingan runtuh. Serangan dimulai, dan api berkobar di seluruh Edo.`,
          tl: `Katsu mengancam Saigō dengan rencana bumi hangus. Perundingan runtuh, dan serangan dimulai.` }
      ],
      hist: `Pada tanggal 13 dan 14, Katsu dan Saigō bertemu di kediaman Satsuma di Edo. Katsu dikabarkan meminta perlakuan yang lunak, seperti membiarkan Yoshinobu mengurung diri di Mito, dan mengangkat soal cara penyerahan kastel dan senjata. Saigō membatalkan serangan esok hari dan kembali ke Kyoto untuk bermusyawarah. Kabar bahwa Menteri Inggris Parkes menentang serangan itu juga dikabarkan sampai ke Saigō, tetapi para sejarawan memperdebatkan seberapa besar pengaruhnya pada keputusannya.`,
      lesson: `Persempit ke satu hal yang tak bisa Anda lepas, dan mengalahlah pada yang lain. Menerima semuanya maupun menolak semuanya sama-sama merusak negosiasi.`,
      histTl: `Katsu dan Saigō bertemu. Serangan ke Edo dibatalkan.`
    },
    {
      clock: `Awal bulan ke-4, 1868`,
      title: `Hari Penyerahan Kastel`,
      sit: `Setelah pembicaraan di Kyoto, pemerintah baru mengumumkan syaratnya. Yoshinobu akan mengurung diri di Mito. Kastel Edo akan diserahkan pada tanggal 11 bulan ke-4. Kapal perang dan senjata juga akan diserahkan. Namun beredar kabar bahwa sebagian tentara berencana meninggalkan kastel dan bertempur di tempat lain. Enomoto Takeaki dari angkatan laut enggan melepas kapal perang. Berapa banyak tanah yang akan dipertahankan keluarga Tokugawa belum diputuskan.`,
      rep: [
        { f: `Perwira angkatan darat`, t: `Prajurit yang ingin bertempur sedang berkumpul di sekitar Ōtori Keisuke, komisaris infanteri.` },
        { f: `Pejabat keuangan`, t: `Sebelum tanah Tokugawa dan masa depan para abdi ditetapkan, puluhan ribu bekas abdi tak punya cara mencari nafkah. Itulah akar kemarahan mereka.` },
        { f: `Kapten garis keras`, t: `Beri saya satu bulan lagi sebelum penyerahan, dan saya akan meyakinkan mereka semua.`, why: `Kapten ini tidak punya kuasa atas satuan lain. Nyatanya, Ōtori Keisuke dan yang lain membawa pasukan mereka keluar dari Edo sekitar saat penyerahan. Penundaan hanya akan memberi tahu pemerintah baru bahwa janji tidak akan ditepati.` }
      ],
      inv: `Anda menyuruh orang mengamati satuan-satuan itu. Rencana membelot sudah jauh berjalan, jauh melampaui apa yang bisa dihentikan seorang kapten. Para prajurit marah karena tak melihat masa depan bagi keluarga Tokugawa maupun diri mereka sendiri.`,
      adv: {
        c: `Tepati janji penyerahan, dan desak keras pemerintah baru agar segera menetapkan masa depan keluarga Tokugawa. Jika para abdi melihat jalan ke depan, amarah mereka akan mereda.`,
        a: `Serahkan kastel sesuai janji. Biarkan kaum garis keras mengurus diri sendiri.`,
        d: `Kaum garis keras banyak jumlahnya. Menunda penyerahan sampai mereka terbujuk akan meminimalkan kemungkinan bentrokan.`
      },
      flawWhy: `Laplace memperlakukan janji sang kapten bahwa penundaan akan meyakinkan semua orang seakan-akan itu data. Ia tidak memperhitungkan bahwa penundaan akan mengorbankan kepercayaan pemerintah baru, dan bahwa tak ada cara nyata untuk membujuk mereka.`,
      opt: [
        { l: `Serahkan kastel, terus bujuk garis keras`, d: `Serahkan kastel pada tanggal 11. Teruslah membujuk kaum garis keras, tetapi jangan memaksa.`,
          ok: `Kastel Edo diserahkan tanpa pertumpahan darah. Namun Ōtori Keisuke dan yang lain meninggalkan Edo bersama pasukannya, dan armada Enomoto mempertahankan sebagian besar kapalnya. Perang akan berlanjut di tempat lain.`,
          ng: `Kastel diserahkan, tetapi Shōgitai berkumpul di Ueno, dan percikan konflik tetap ada di dalam Edo.` },
        { l: `Tunda penyerahan, bujuk mereka dulu`, d: `Minta agar tanggal penyerahan diundur sampai kaum garis keras berhasil diyakinkan.`,
          ok: `Penundaan dikabulkan, tetapi kecurigaan pemerintah baru makin dalam. Upaya membujuk kaum garis keras tak membuahkan apa-apa.`,
          ng: `Pemerintah baru menganggap penundaan sebagai ingkar janji dan kembali menyiapkan serangan total.`,
          tl: `Katsu meminta penundaan penyerahan. Pemerintah baru kembali menyiapkan serangan total.` },
        { l: `Serahkan kastel, desak keputusan soal Tokugawa`, d: `Tepati janji penyerahan. Sekaligus desak pemerintah baru agar segera menetapkan kelangsungan dan tanah keluarga Tokugawa, lalu gunakan itu untuk menunjukkan jalan hidup bagi para abdi.`,
          ok: `Kastel diserahkan tanpa pertumpahan darah. Karena masa depan keluarga Tokugawa ditetapkan lebih awal, lebih sedikit bekas abdi yang ikut bertempur.`,
          ng: `Kastel diserahkan, tetapi pemerintah baru tidak terburu-buru memutuskan. Meski begitu, jalan bagi kelangsungan keluarga Tokugawa ditetapkan sejak awal.`,
          tl: `Setelah kastel diserahkan, penyelesaian soal Tokugawa diputuskan lebih awal, dan lebih sedikit abdi yang angkat senjata.` }
      ],
      hist: `Pada tanggal 11 bulan ke-4, Kastel Edo diserahkan kepada pemerintah baru, dan Yoshinobu berangkat ke Mito. Namun sekitar waktu yang sama, Ōtori Keisuke dan yang lain membawa pasukannya keluar dari Edo dan terus bertempur dari Kantō utara hingga ke timur laut. Enomoto Takeaki tidak menyerahkan sebagian besar kapal perang dan kemudian berlayar ke utara. Shōgitai yang berkumpul di Ueno diserang tentara kekaisaran pada tanggal 15 bulan ke-5 dan dikalahkan dalam satu hari. Tanah Tokugawa baru ditetapkan secara resmi sebesar 700.000 koku di Sunpu belakangan, pada akhir bulan ke-5.`,
      lesson: `Sekalipun Anda menepati janji besar, keresahan tetap ada jika mereka yang ditinggalkan tak melihat masa depannya. Kesepakatan baru lengkap jika mencakup bagaimana orang akan hidup setelahnya.`,
      histTl: `Kastel Edo diserahkan tanpa pertumpahan darah. Sebagian garis keras meninggalkan Edo.`
    }
  ]
};
