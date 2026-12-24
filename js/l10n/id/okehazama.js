window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.okehazama = {
  title: `Pertempuran Okehazama`,
  sub: `Hantam Jantung Pasukan`,
  year: `1560`,
  place: `Dari Kastel Kiyosu ke Okehazama, Provinsi Owari`,
  role: `Panglima Perang Owari`,
  roleNote: `Di posisi Oda Nobunaga`,
  meters: [`Kekuatan Pasukan`, `Semangat Para Pengikut`, `Pengetahuan tentang Musuh`],
  intro: [
    `Bulan ke-5 tahun 1560. Imagawa Yoshimoto, penguasa Suruga, Tōtōmi, dan Mikawa, menggerakkan pasukan besar memasuki Owari.`,
    `Tak ada yang tahu pasti besar pasukannya. Perkiraannya antara 20.000 sampai 40.000. Pihak Oda hanya punya sebagian kecil dari itu.`,
    `Di Owari timur, benteng-benteng Oda mengepung Kastel Narumi dan Ōdaka yang dikuasai Imagawa.`,
    `Anda adalah Oda Nobunaga dari Owari. Di Kastel Kiyosu, laporan demi laporan menyebut pasukan Imagawa kian mendekat.`
  ],
  endings: [
    { title: `Kepala Jenderal Musuh`, text: `Kepala Imagawa Yoshimoto dibawa ke hadapan Anda. Meski kalah jumlah, Anda mempertaruhkan segalanya pada satu titik penentu pertempuran, dan Anda menang.` },
    { title: `Owari Nyaris Tak Bertahan`, text: `Owari selamat, nyaris saja. Namun pasukan besar Imagawa masih utuh, dan perbatasan tetap tegang.` },
    { title: `Jatuhnya Owari`, text: `Pasukan besar Imagawa menelan Owari. Nama klan Oda tinggal catatan kecil di pinggiran sejarah.` }
  ],
  epilogue: `Dalam sejarah, Imagawa Yoshimoto terbunuh dalam pertempuran ini. Matsudaira Motoyasu, yang berada di Kastel Ōdaka dan kelak menjadi Tokugawa Ieyasu, kembali ke Kastel Okazaki dan memisahkan diri dari Imagawa. Sekitar 1562 ia membentuk aliansi dengan Nobunaga, yang dikenal sebagai Aliansi Kiyosu. Klan Imagawa cepat kehilangan kekuasaan setelahnya. Pertempuran Okehazama membuat nama Nobunaga dikenal luas. Para sejarawan masih berbeda pendapat tentang rincian pertempuran ini, terutama rute yang ditempuh Nobunaga untuk mencapai markas musuh.`,
  turns: [
    {
      clock: `Hari ke-18 bulan ke-5, malam`,
      title: `Malam di Kastel Kiyosu`,
      sit: `Pasukan besar Imagawa Yoshimoto telah memasuki Owari. Pasukan Imagawa sudah menempati Kastel Kutsukake, dan malam ini Matsudaira Motoyasu dikabarkan telah membawa perbekalan ke Kastel Ōdaka. Menjelang pagi, benteng Marune dan Washizu yang mengawasi Ōdaka kemungkinan akan diserang. Pihak Oda paling banyak bisa menurunkan beberapa ribu orang. Para pengikut senior yang berkumpul di Kastel Kiyosu mendesak Anda bertahan di dalam kastel.`,
      rep: [
        { f: `Pengikut Senior`, t: `Jika kita mempertahankan Kastel Kiyosu, kita bisa bertahan cukup lama. Pasukan Imagawa sangat besar. Kita tak punya peluang di pertempuran terbuka.` },
        { f: `Kepala Pengintai`, t: `Imagawa memakai Kastel Narumi dan Ōdaka sebagai pangkalan. Tampaknya mereka sudah selesai memindahkan perbekalan ke Ōdaka.` },
        { f: `Seorang Pengikut`, t: `Pasukan sejauh ini dari rumah tak bisa memberi makan dirinya. Jika kita bertahan di kastel, mereka akan pulang ke Suruga dalam beberapa hari.`, why: `Imagawa punya pijakan di dalam Owari di Narumi dan Ōdaka, dan perbekalan sudah masuk ke Ōdaka. Seandainya Nobunaga mengurung diri di kastelnya, tak ada sekutu yang akan datang menolong. Kemungkinan besar ia akan terputus saat benteng-benteng jatuh satu per satu.` }
      ],
      inv: `Anda mengirim pengintai untuk melihat Narumi dan Ōdaka. Kedua kastel berisi pasukan dan perbekalan Imagawa, siap untuk tinggal lama. Tidak ada tanda penguasa tetangga akan mengirim bantuan.`,
      adv: {
        c: `Saat kalah jumlah, langkah baku adalah mempertahankan kastel. Cepat atau lambat Imagawa akan kehabisan makanan dan mundur.`,
        a: `Mari berbaris dengan seluruh kekuatan malam ini dan hadang mereka di perbatasan. Kalau menunggu, benteng-benteng itu akan jatuh begitu saja.`,
        d: `Mereka mengungguli kita beberapa kali lipat. Peluang kita rendah di medan terbuka maupun dalam pengepungan. Nilai harapan terbaik adalah menyembunyikan kartu sampai musuh memperlihatkan celah.`
      },
      flawWhy: `Minerva mengandaikan pasukan yang jauh dari rumah akan segera mundur. Kenyataannya, Imagawa menguasai kastel dan perbekalan di dalam Owari dan bisa bertahan lama.`,
      opt: [
        { l: `Bertahan di Kastel Kiyosu`, d: `Perkuat pertahanan kastel dan tunggu pasukan Imagawa mundur.`,
          ok: `Pertahanan kastel kokoh. Namun orang-orang di benteng mulai merasa ditinggalkan.`,
          ng: `Pasukan Imagawa merebut benteng satu per satu dan mulai mengepung Kiyosu. Semangat di dalam kastel turun dari hari ke hari.`,
          tl: `Nobunaga bertahan di Kastel Kiyosu. Pasukan Imagawa merebut benteng-benteng Owari satu demi satu.` },
        { l: `Jangan ungkap apa pun, tunggu saatnya`, d: `Suruh para pengikut pulang tanpa keputusan. Bersiap bergerak begitu rencana musuh jelas.`,
          ok: `Rapat perang berakhir dengan obrolan ringan. Para pengikut senior pergi dengan gelisah, tetapi tak sedikit pun rencana Oda sampai ke Imagawa.`,
          ng: `Para pengikut senior berbisik, “Saat keberuntungan habis, cermin kebijaksanaan pun berkabut.” Keresahan menyebar di seluruh klan.` },
        { l: `Berbaris dengan seluruh pasukan malam ini`, d: `Kumpulkan setiap orang yang bisa dan berbaris semalaman menuju benteng perbatasan.`,
          ok: `Para prajurit berangkat dengan bersemangat, tetapi barisan mereka tercerai-berai di jalan gelap. Anda akan menghadapi pasukan besar dengan prajurit lelah.`,
          ng: `Pengintai Imagawa memergoki barisan malam itu. Pasukan besar sudah menunggu, dan Anda kehilangan banyak orang.`,
          tl: `Nobunaga berbaris di malam hari. Pasukan Imagawa yang menunggu menimbulkan korban besar.` }
      ],
      hist: `Menurut Shinchō Kōki, kronik kehidupan Nobunaga, malam itu Nobunaga tidak membicarakan perang. Ia mengobrol ringan lalu menyuruh para pengikutnya pulang. Para pengikut senior konon berkata dengan kecewa, “Saat keberuntungan habis, cermin kebijaksanaan pun berkabut.” Tak ada yang tahu apa yang dipikirkan Nobunaga malam itu tentang bertahan di kastel atau berbaris keluar.`,
      lesson: `Saat kalah jumlah, sembunyikan kartu agar Anda bisa memilih saat bertindak. Namun diam punya harga: keresahan orang-orang yang mengikuti Anda.`,
      histTl: `Tidak mengungkap rencana di rapat perang dan menyuruh para pengikut pulang`
    },
    {
      clock: `Hari ke-19 bulan ke-5, sebelum fajar`,
      title: `Benteng Diserang`,
      sit: `Sebelum fajar, utusan tiba dari benteng Marune dan Washizu. Serangan Imagawa telah dimulai. Pasukan Matsudaira Motoyasu menyerang Marune. Jarak Kiyosu ke Atsuta sekitar 12 km, dan benteng-benteng itu lebih jauh lagi. Para pengikut Anda belum semuanya berkumpul di kastel.`,
      rep: [
        { f: `Utusan Benteng Marune`, t: `Musuh menyerang sejak sebelum fajar. Orang-orang di benteng bertempur mati-matian.` },
        { f: `Perwira Jaga Kastel`, t: `Banyak pengikut masih di rumah masing-masing. Butuh waktu agar semua berkumpul.` },
        { f: `Seorang Kurir`, t: `Benteng-bentengnya kuat. Mereka akan bertahan paling tidak dua atau tiga hari. Tak perlu terburu-buru keluar.`, why: `Benteng Marune dan Washizu keduanya jatuh sebelum tengah hari pada tanggal 19. Sakuma Morishige dan panglima lain terbunuh. Menunggu tidak akan menyelamatkan mereka. Menunggu justru akan merenggut satu-satunya kesempatan Nobunaga untuk menyerang.` }
      ],
      inv: `Anda menanyai utusan itu lagi. Musuh berlipat-lipat lebih banyak daripada orang di benteng. Jawabannya: benteng tidak akan bertahan lama.`,
      adv: {
        c: `Kita tidak boleh meninggalkan orang-orang di benteng. Mari segera kirim pasukan bantuan.`,
        a: `Jika Anda sendiri yang berkuda keluar, prajurit akan menyusul. Tak ada waktu menunggu semua berkumpul.`,
        d: `Makin banyak orang, makin tinggi peluang kita. Satu laporan menyebut benteng akan bertahan dua atau tiga hari. Kita harus menunggu sampai seluruh pasukan siap.`
      },
      flawWhy: `Laplace memasukkan klaim tanpa dasar bahwa “benteng akan bertahan berhari-hari” ke dalam hitungannya. Setiap saat yang dipakai menunggu menyerahkan inisiatif kepada musuh.`,
      opt: [
        { l: `Berkuda dulu, kumpulkan pasukan di Atsuta`, d: `Jangan tunggu semua. Berangkatlah lebih dulu. Tetapkan Atsuta sebagai titik kumpul dan himpun yang menyusul di sana.`,
          ok: `Anda menarikan Atsumori, melahap semangkuk nasi sambil berdiri, lalu berkuda keluar. Saat Anda tiba di Atsuta, prajurit berdatangan satu demi satu.`,
          ng: `Anda berkuda keluar, tetapi orang di belakang lambat menyusul. Penantian di Atsuta berlarut.` },
        { l: `Tunggu di Kiyosu sampai pasukan lengkap`, d: `Berangkat hanya setelah semua berkumpul dan barisan tertata.`,
          ok: `Pasukan berkumpul, tetapi saat berangkat sudah hampir tengah hari. Benteng-benteng sudah jatuh.`,
          ng: `Selagi Anda menunggu, kedua benteng jatuh dan pasukan Imagawa melakukan langkah berikutnya. Kabar menyebar di klan: “Tuan kita tidak mau bergerak.”`,
          tl: `Nobunaga menunggu di Kiyosu sampai pasukannya berkumpul. Benteng jatuh, dan ia kehilangan kesempatan.` },
        { l: `Kirim pasukan yang ada untuk menolong`, d: `Kirim pasukan yang sudah ada di kastel lebih dulu untuk membantu mempertahankan benteng.`,
          ok: `Pasukan bantuan mencapai benteng tetapi dipukul mundur oleh jumlah musuh.`,
          ng: `Pasukan bantuan kecil itu dikepung Imagawa sebelum mencapai benteng.`,
          tl: `Nobunaga mengirim pasukan bantuan kecil ke benteng. Imagawa menghadangnya.` }
      ],
      hist: `Menurut Shinchō Kōki, saat Nobunaga mendengar benteng diserang, ia menarikan satu bagian drama balada Atsumori: “Lima puluh tahun hidup manusia, dibandingkan dengan alam surga, hanyalah mimpi dan bayangan.” Ia mengenakan zirah, makan sambil berdiri, lalu berkuda keluar. Konon mula-mula hanya segelintir penunggang yang menyertainya. Saat ia tiba di Atsuta, asap membubung dari arah Marune dan Washizu.`,
      lesson: `Menunggu semua orang berkumpul tidak selalu pilihan terbaik. Jika pemimpin bergerak, yang lain akan mengikuti. Jika Anda menetapkan titik kumpul, Anda bisa mendapat kecepatan sekaligus jumlah.`,
      histTl: `Menarikan Atsumori lalu berkuda keluar. Mengumpulkan pasukan di Atsuta.`
    },
    {
      clock: `Hari ke-19 bulan ke-5, pagi`,
      title: `Benteng Zenshōji`,
      sit: `Dari Atsuta Anda melewati Benteng Tange dan memasuki Benteng Zenshōji, yang berhadapan dengan Kastel Narumi. Kabar datang bahwa Marune dan Washizu sudah jatuh. Orang-orang yang menyusul Anda berkumpul di Zenshōji. Kastel Narumi, tepat di depan, dipegang pasukan Imagawa. Di mana pasukan utama Imagawa Yoshimoto berada, Anda masih belum tahu.`,
      rep: [
        { f: `Kepala Pengintai`, t: `Pasukan utama Imagawa tampaknya telah bergerak ke barat dari Kastel Kutsukake. Tujuannya belum jelas.` },
        { f: `Komandan Benteng`, t: `Kita di sini masih kurang dari 2.000 orang.` },
        { f: `Seorang Pengikut`, t: `Kastel Narumi dijaga tipis. Satu dorongan keras dan ia akan jatuh.`, why: `Kastel Narumi dipegang Okabe Motonobu, panglima senior Imagawa. Bahkan setelah Yoshimoto terbunuh, Okabe tidak menyerahkan kastel itu. Konon ia baru menyerahkannya sebagai ganti kepala Yoshimoto. Menyerang berarti Nobunaga kehilangan segelintir orangnya di tembok kastel.` }
      ],
      inv: `Anda mengirim pengintai untuk melihat Kastel Narumi. Pertahanannya kuat, dan komandannya Okabe Motonobu, sosok terkenal di kalangan Imagawa.`,
      adv: {
        c: `Selagi jumlah kita sedikit, kita harus tetap di sini dan menghimpun orang. Mari kirim pengintai mencari pasukan utama.`,
        a: `Kastel Narumi dijaga tipis. Rebut kastel di depan kita, dan kita mematahkan pijakan musuh.`,
        d: `Variabel terbesar, lokasi pasukan utama, tidak diketahui. Kita harus lebih dulu meningkatkan ketepatan informasi.`
      },
      flawWhy: `Ares menelan mentah-mentah laporan tak terverifikasi bahwa Narumi “dijaga tipis”. Jika segelintir orang Anda habis untuk pengepungan, tak ada lagi yang tersisa untuk melawan pasukan utama.`,
      opt: [
        { l: `Serang Kastel Narumi`, d: `Rebut kastel Imagawa di depan Anda dan patahkan pijakan musuh.`,
          ok: `Anda menembus pertahanan luar, tetapi kastel tidak jatuh. Prajurit Anda kelelahan.`,
          ng: `Banyak orang tumbang oleh tembakan dari kastel. Tak ada lagi tenaga untuk mencari pasukan utama Imagawa.`,
          tl: `Nobunaga menyerang Kastel Narumi tetapi tak bisa merebutnya, dan pasukannya terkuras.` },
        { l: `Himpun di Zenshōji, kirim pengintai`, d: `Kumpulkan orang di benteng untuk menambah jumlah. Sekaligus kirim pengintai mencari pasukan utama Imagawa.`,
          ok: `Orang-orang berkumpul di Benteng Zenshōji. Pengintai mulai melaporkan bahwa pasukan utama Imagawa tampaknya menuju Okehazama.`,
          ng: `Orang-orang berkumpul, tetapi laporan pengintai saling bertentangan. Anda masih belum bisa menentukan posisi pasukan utama.` },
        { l: `Kembali ke Kiyosu dan pertahankan kastel`, d: `Benteng sudah jatuh. Jangan ambil risiko. Bawa pasukan kembali ke Kiyosu.`,
          ok: `Pasukan kembali ke Kiyosu dengan aman. Namun suasana berat menyelimuti para pengikut yang kehilangan benteng.`,
          ng: `Di jalan pulang, desas-desus menyebar di Owari: “Nobunaga kabur.” Sebagian mulai berpikir membelot.`,
          tl: `Nobunaga kembali ke Kiyosu. Para tuan tanah setempat di Owari mulai goyah.` }
      ],
      hist: `Nobunaga bergerak dari Atsuta lewat Benteng Tange ke Benteng Zenshōji dan menghimpun pasukannya di sana. Shinchō Kōki mencatat ia memiliki kurang dari 2.000 orang saat itu. Kedua benteng sudah jatuh, dan Sakuma Morishige serta panglima lain telah terbunuh.`,
      lesson: `Sebelum menyambar hadiah di depan mata, periksa di mana sasaran sebenarnya. Simpan kekuatan terbatas Anda untuk satu titik yang paling penting.`,
      histTl: `Menghimpun pasukan di Benteng Zenshōji`
    },
    {
      clock: `Hari ke-19 bulan ke-5, sekitar tengah hari`,
      title: `Maju ke Benteng Nakajima`,
      sit: `Sassa Masatsugu dan Senshū Suetada menyerang barisan depan Imagawa dengan sekitar 300 orang. Mereka dipukul mundur, dan kabar datang bahwa keduanya terbunuh. Anda berpikir untuk maju ke Benteng Nakajima. Para pengikut senior berkata, “Jalan ke Nakajima hanya satu jalur setapak di tengah sawah berlumpur dalam. Musuh akan melihat betapa sedikitnya kita.” Mereka mencengkeram kekang kuda Anda untuk menahan.`,
      rep: [
        { f: `Pengikut Senior`, t: `Jalan ke Benteng Nakajima hanya jalur setapak di antara sawah dalam. Jika kita bergerak, musuh akan melihat betapa sedikit orang kita.` },
        { f: `Kepala Pengintai`, t: `Pasukan utama Imagawa tampaknya berhenti di sekitar Okehazama-yama.` },
        { f: `Prajurit yang Lari Kembali`, t: `Pasukan Imagawa yang membunuh Tuan Sassa sedang menyerbu kita dengan seluruh kekuatan!`, why: `Sassa dan Senshū terbunuh oleh sebagian barisan depan Imagawa. Pasukan utama Imagawa konon tetap berada di sekitar Okehazama-yama saat itu. Bagi prajurit yang kalah, musuh selalu tampak lebih besar daripada kenyataannya.` }
      ],
      inv: `Anda mengirim pengintai lain untuk memeriksa. Tidak ada pasukan besar yang menyerbu ke arah Anda. Pasukan utama Imagawa tampaknya masih di sekitar Okehazama-yama.`,
      adv: {
        c: `Tuan Sassa dan yang lain terbunuh, dan musuh mendekat. Kita harus mundur dan menyusun ulang di Kiyosu.`,
        a: `Makin jauh kita maju, makin cepat kita mencapai pasukan utama. Kalau ragu, kesempatan akan lenyap.`,
        d: `Bergerak ke Nakajima sangat mungkin membuka jumlah kita. Pilihan rasional adalah menunggu di sini sampai posisi pasukan utama pasti.`
      },
      flawWhy: `Minerva mempercayai laporan prajurit yang kalah apa adanya. Hanya sebagian barisan depan yang maju. Pasukan utama tidak bergerak.`,
      opt: [
        { l: `Lepaskan pengikut, maju ke Nakajima`, d: `Singkirkan tangan mereka, ambil jalur setapak di tengah sawah, dan masuk Benteng Nakajima. Pangkas jarak ke pasukan utama sekali gerak.`,
          ok: `Anda memasuki Benteng Nakajima. Imagawa tampaknya tak peduli pasukan sekecil itu bergerak. Anda kini lebih dekat ke pasukan utama.`,
          ng: `Pengintai Imagawa jelas melihat barisan Anda di jalur setapak. Barisan depan musuh berbalik dan mulai menggali pertahanan.` },
        { l: `Tetap di Zenshōji, cari posisi musuh`, d: `Sembunyikan jumlah Anda yang sedikit dan tunggu pengintai. Cari di mana pasukan utama dan bagaimana geraknya, lalu hantam sekaligus.`,
          ok: `Pengintai kembali satu demi satu, dan jelas pasukan utama Imagawa beristirahat di Okehazama-yama. Anda bisa memilih jalur serang tanpa membuka jumlah.`,
          ng: `Waktu berlalu selagi Anda menunggu. Para prajurit kesal karena tidak bisa maju.`,
          tl: `Nobunaga menunggu pengintai di Zenshōji dan baru bergerak setelah memastikan posisi pasukan utama Imagawa.` },
        { l: `Mundur dan susun ulang di Kiyosu`, d: `Sassa dan Senshū tewas, mustahil bertempur dengan orang yang Anda punya.`,
          ok: `Pasukan kembali ke Kiyosu. Namun dengan hilangnya benteng dan barisan depan, rasa kalah menyelimuti klan.`,
          ng: `Barisan depan Imagawa mengejar Anda di jalan pulang. Barisan belakang dibantai, dan sisanya tercerai-berai.`,
          tl: `Setelah Sassa dan Senshū terbunuh, Nobunaga menarik mundur pasukannya.` }
      ],
      hist: `Menurut Shinchō Kōki, para pengikut senior mencengkeram kekang kudanya, tetapi Nobunaga melepaskan diri dan bergerak ke Benteng Nakajima. Ia lalu mencoba mendesak maju dari Nakajima juga. Ia konon menyemangati prajuritnya dengan kata-kata kurang lebih, “Musuh semalaman mengangkut perbekalan ke Ōdaka dan sudah letih. Kita segar.” Pada akhirnya gerak maju itu membuahkan hasil, tetapi itu juga langkah berisiko yang memperlihatkan betapa sedikit orangnya.`,
      lesson: `Langkah berani yang berhasil belum tentu langkah terbaik. Saat menengok ke belakang, nilai hasil dan mutu keputusan secara terpisah.`,
      histTl: `Melepaskan diri dari para pengikut dan maju ke Benteng Nakajima`
    },
    {
      clock: `Hari ke-19 bulan ke-5, awal siang`,
      title: `Hujan Deras`,
      sit: `Langit tiba-tiba gelap, dan hujan dahsyat mulai turun, seakan batu dan es dilemparkan dari atas. Dalam hujan dan angin, kedua pihak sulit saling melihat. Pengintai melaporkan pasukan utama Imagawa Yoshimoto sedang beristirahat di sekitar Okehazama-yama. Anda punya kurang dari 2.000 orang. Begitu hujan berhenti, musuh juga akan bisa melihat Anda.`,
      rep: [
        { f: `Kepala Pengintai`, t: `Pasukan utama Imagawa berkemah di sekitar Okehazama-yama dan sedang beristirahat. Mereka tampak santai.` },
        { f: `Seorang Prajurit`, t: `Hujan menerpa wajah musuh. Mereka tidak akan bisa melihat kita dengan jelas.` },
        { f: `Seorang Pengikut`, t: `Pasukan utama Imagawa sudah meninggalkan Okehazama-yama dan masuk Kastel Ōdaka. Kalau menyerang sekarang, kita akan mengenai kekosongan.`, why: `Pasukan utama Yoshimoto konon masih berada di sekitar Okehazama-yama saat itu. Seandainya Nobunaga mempercayai laporan ini dan mundur, ia akan kehilangan kesempatan yang tak akan datang lagi.` }
      ],
      inv: `Anda mengirim pengintai kembali ke tengah hujan. Panji-panji pasukan utama Imagawa masih ada di sekitar Okehazama-yama.`,
      adv: {
        c: `Hantam sebagian barisan depan lalu mundur. Kita menjaga orang dan kehormatan. Menerobos jauh ke markas mereka terlalu berbahaya.`,
        a: `Begitu hujan berhenti, kita harus menyerbu lurus ke markas Yoshimoto.`,
        d: `Mereka mengungguli kita lebih dari sepuluh banding satu. Ada juga laporan bahwa pasukan utama sudah pindah ke Ōdaka. Menurut nilai harapan, mundur adalah pilihan rasional.`
      },
      flawWhy: `Laplace hanya membandingkan total besar kedua pasukan. Orang yang menjaga Yoshimoto di markas yang sedang beristirahat jauh lebih sedikit daripada seluruh pasukan. Dan laporan bahwa pasukan utama telah pindah tidak pernah diperiksa.`,
      opt: [
        { l: `Serbu markas Yoshimoto saat hujan reda`, d: `Satukan setiap orang, dan begitu hujan reda, serang markas itu saja.`,
          ok: `Saat hujan reda, pasukan Anda menyerbu. Markas Imagawa runtuh, dan Yoshimoto mencoba lolos dengan dikawal beberapa ratus orang. Hattori Koheita menyerangnya dengan tombak, dan Mōri Shinsuke mengambil kepalanya.`,
          ng: `Serbuan mencapai markas, tetapi para pengawal Yoshimoto bertempur sengit. Prajurit Anda tumbang satu demi satu.` },
        { l: `Hantam barisan depan Imagawa lalu mundur`, d: `Jangan menerobos ke markas. Kalahkan musuh terdekat dan jaga kehormatan.`,
          ok: `Anda memecah sebagian barisan depan lalu mundur. Namun pasukan besar Imagawa tetap tak tersentuh.`,
          ng: `Selagi Anda menyerang barisan depan, hujan berhenti dan pasukan utama Imagawa datang membantu. Anda mundur setelah kehilangan banyak orang.`,
          tl: `Nobunaga hanya menghantam barisan depan Imagawa lalu mundur. Pasukan utama tetap tak tersentuh.` },
        { l: `Mundur dan tunggu kesempatan lain`, d: `Pasukan utama mungkin sudah pindah ke Ōdaka. Pakai hujan untuk menutupi penarikan mundur.`,
          ok: `Pasukan kembali dengan aman. Namun pasukan Imagawa mendesak lebih dalam ke Owari, dan kesempatan seperti ini tak pernah datang lagi.`,
          ng: `Setelah mundur, Anda mengetahui pasukan utama ternyata masih di Okehazama-yama. Para pengikut Anda sangat patah semangat.`,
          tl: `Nobunaga mundur dengan berlindung pada hujan. Pasukan Imagawa mendesak lebih dalam ke Owari.` }
      ],
      hist: `Menurut Shinchō Kōki, saat hujan berhenti, Nobunaga sendiri mengangkat tombak dan menyerang dengan pekik keras. Markas Imagawa runtuh. Yoshimoto mencoba lolos dengan dikawal sekitar 300 penunggang kuda, tetapi Hattori Koheita menyerangnya dengan tombak dan Mōri Shinsuke mengambil kepalanya. Tidak jelas rute mana yang ditempuh Nobunaga menuju markas itu. Gagasan bahwa ia memutar ke belakang bukit untuk serangan mendadak menyebar lewat kajian pada zaman Meiji. Belakangan, pandangan berdasarkan Shinchō Kōki bahwa ia menyerang dari depan juga mendapat dukungan, dan pendapat masih terbelah. Ada pula kisah bahwa Yanada Masatsuna menerima hadiah tertinggi karena melaporkan posisi pasukan utama Imagawa, tetapi kisah itu hanya muncul dalam tulisan yang lebih belakangan.`,
      lesson: `Untuk mengalahkan pasukan besar, jangan lawan seluruh pasukannya. Temukan satu titik penentu pertempuran, dan curahkan seluruh kekuatan di sana.`,
      histTl: `Menyerbu markas setelah hujan deras dan membunuh Imagawa Yoshimoto`
    }
  ]
};
