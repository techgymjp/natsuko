window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.okehazama = {
  title: `Trận Okehazama`,
  sub: `Đánh vào tim đại quân`,
  year: `Năm 1560`,
  place: `Từ thành Kiyosu đến Okehazama, tỉnh Owari`,
  role: `Lãnh chúa xứ Owari`,
  roleNote: `Ở vị trí của Oda Nobunaga`,
  meters: [`Binh lực`, `Sĩ khí của gia thần`, `Hiểu biết về địch`],
  intro: [
    `Tháng 5 âm lịch năm 1560. Imagawa Yoshimoto, lãnh chúa Suruga, Tōtōmi và Mikawa, đã đưa đại quân tiến vào Owari.`,
    `Không ai biết chính xác quân số của ông ta. Ước tính từ 20.000 đến 40.000. Phe Oda chỉ có một phần nhỏ con số đó.`,
    `Ở phía đông Owari, các đồn lũy của Oda vây quanh hai thành Narumi và Ōdaka do nhà Imagawa nắm giữ.`,
    `Bạn là Oda Nobunaga xứ Owari. Tại thành Kiyosu, tin báo dồn dập cho hay quân Imagawa đang áp sát.`
  ],
  endings: [
    { title: `Thủ cấp chủ tướng địch`, text: `Thủ cấp của Imagawa Yoshimoto được đưa đến trước mặt bạn. Quân ít hơn, bạn dồn tất cả vào đúng một điểm quyết định trận đánh, và đã thắng.` },
    { title: `Owari giữ được trong gang tấc`, text: `Owari còn tồn tại, vừa đủ. Nhưng đại quân Imagawa vẫn nguyên vẹn, và biên giới vẫn căng thẳng.` },
    { title: `Owari sụp đổ`, text: `Đại quân Imagawa nuốt chửng Owari. Tên tuổi họ Oda chỉ còn là một ghi chú nhỏ bên lề lịch sử.` }
  ],
  epilogue: `Trong lịch sử, Imagawa Yoshimoto tử trận trong trận này. Matsudaira Motoyasu, người lúc đó ở thành Ōdaka và sau này trở thành Tokugawa Ieyasu, trở về thành Okazaki và tách khỏi nhà Imagawa. Khoảng năm 1562, ông lập liên minh với Nobunaga, gọi là Liên minh Kiyosu. Họ Imagawa sa sút nhanh chóng sau đó. Trận Okehazama khiến tên tuổi Nobunaga vang xa. Giới sử học vẫn còn bất đồng về chi tiết trận đánh, nhất là con đường Nobunaga đi để tới được bản doanh địch.`,
  turns: [
    {
      clock: `Ngày 18 tháng 5, ban đêm`,
      title: `Đêm ở thành Kiyosu`,
      sit: `Đại quân của Imagawa Yoshimoto đã vào Owari. Quân Imagawa đã đóng ở thành Kutsukake, và nghe nói đêm nay Matsudaira Motoyasu đã đưa lương thảo vào thành Ōdaka. Đến sáng, hai đồn Marune và Washizu canh chừng Ōdaka nhiều khả năng sẽ bị tấn công. Phe Oda cùng lắm chỉ huy động được vài nghìn người. Các trọng thần tụ tập ở thành Kiyosu đang giục bạn cố thủ trong thành.`,
      rep: [
        { f: `Trọng thần`, t: `Nếu giữ thành Kiyosu, ta trụ được một thời gian. Quân Imagawa đông vô kể. Đánh ngoài đồng trống thì ta không có cửa nào.` },
        { f: `Trưởng nhóm do thám`, t: `Quân Imagawa đang lấy thành Narumi và Ōdaka làm căn cứ. Có vẻ họ đã chở xong lương thảo vào Ōdaka.` },
        { f: `Một gia thần`, t: `Đại quân xa nhà thế này không thể tự nuôi sống lâu. Ta cứ giữ thành, vài ngày nữa họ sẽ về Suruga.`, why: `Quân Imagawa đã có chỗ đứng ngay trong Owari ở Narumi và Ōdaka, và lương thảo đã được đưa vào Ōdaka. Nếu Nobunaga đóng cửa thành, không có đồng minh nào đến cứu. Rất có thể ông bị cô lập khi các đồn lũy lần lượt thất thủ.` }
      ],
      inv: `Bạn cho do thám đến xem Narumi và Ōdaka. Cả hai thành đều có quân Imagawa và lương thảo, sẵn sàng ở lâu dài. Không có dấu hiệu lãnh chúa láng giềng nào sẽ gửi viện binh.`,
      adv: {
        c: `Khi quân ít hơn, nước đi chuẩn là giữ thành. Quân Imagawa sớm muộn gì cũng cạn lương và rút.`,
        a: `Đêm nay hãy xuất quân toàn lực và đón đánh ở biên giới. Nếu chờ, các đồn chỉ có mà thất thủ.`,
        d: `Họ đông gấp nhiều lần. Đánh ngoài đồng hay bị vây thành, cơ hội của ta đều thấp. Giá trị kỳ vọng tốt nhất là giấu kín bài cho đến khi địch lộ sơ hở.`
      },
      flawWhy: `Minerva giả định rằng đại quân xa nhà sẽ sớm rút. Thực tế, quân Imagawa nắm thành và lương thảo ngay trong Owari nên có thể ở lại rất lâu.`,
      opt: [
        { l: `Cố thủ trong thành Kiyosu`, d: `Củng cố phòng ngự và chờ quân Imagawa rút.`,
          ok: `Thành phòng ngự vững chắc. Nhưng quân trong các đồn bắt đầu cảm thấy bị bỏ rơi.`,
          ng: `Quân Imagawa chiếm từng đồn một và bắt đầu siết vòng quanh Kiyosu. Sĩ khí trong thành sụt từng ngày.`,
          tl: `Nobunaga cố thủ thành Kiyosu. Quân Imagawa lần lượt chiếm các đồn lũy Owari.` },
        { l: `Không lộ gì, chờ thời cơ ra tay`, d: `Cho gia thần về mà không quyết định gì. Sẵn sàng hành động ngay khi ý đồ địch lộ ra.`,
          ok: `Cuộc họp quân sự kết thúc bằng chuyện phiếm. Các trọng thần ra về bất an, nhưng kế hoạch của nhà Oda không lọt đến tai Imagawa.`,
          ng: `Các trọng thần thì thầm: “Vận đã hết thì gương trí tuệ cũng mờ.” Bất an lan khắp gia tộc.` },
        { l: `Xuất toàn quân ngay đêm nay`, d: `Gom hết người có thể và hành quân suốt đêm đến các đồn biên giới.`,
          ok: `Quân lính hăng hái lên đường, nhưng đội hình rối loạn trên những con đường tối. Bạn sẽ đối đầu đại quân với binh lính mệt mỏi.`,
          ng: `Do thám Imagawa phát hiện cuộc hành quân đêm. Đại quân đã chờ sẵn, và bạn mất nhiều người.`,
          tl: `Nobunaga xuất quân ban đêm. Quân Imagawa chờ sẵn gây tổn thất nặng.` }
      ],
      hist: `Theo Shinchō Kōki, biên niên sử về đời Nobunaga, đêm đó Nobunaga không bàn chuyện chiến trận. Ông nói chuyện phiếm rồi cho gia thần về. Người ta kể rằng các trọng thần ngán ngẩm nhận xét: “Vận đã hết thì gương trí tuệ cũng mờ.” Không ai biết đêm đó Nobunaga nghĩ gì về việc giữ thành hay xuất quân.`,
      lesson: `Khi quân ít hơn, hãy giấu bài để có thể tự chọn thời điểm ra tay. Nhưng im lặng có cái giá: nỗi bất an của những người theo bạn.`,
      histTl: `Không tiết lộ kế hoạch ở cuộc họp quân sự và cho gia thần về`
    },
    {
      clock: `Ngày 19 tháng 5, trước rạng sáng`,
      title: `Các đồn lũy bị tấn công`,
      sit: `Trước rạng sáng, sứ giả từ hai đồn Marune và Washizu tới. Quân Imagawa đã bắt đầu tấn công. Quân của Matsudaira Motoyasu đang đánh Marune. Từ Kiyosu đến Atsuta khoảng 12 km, còn các đồn thì xa hơn. Gia thần của bạn chưa tụ tập đủ ở thành.`,
      rep: [
        { f: `Sứ giả từ đồn Marune`, t: `Địch đánh từ trước rạng sáng. Quân trong đồn đang chiến đấu quyết liệt.` },
        { f: `Sĩ quan giữ thành`, t: `Nhiều gia thần vẫn đang ở nhà. Phải mất thời gian mọi người mới tụ đủ.` },
        { f: `Một lính truyền tin`, t: `Các đồn rất kiên cố. Ít nhất trụ được hai ba ngày. Không cần vội xuất quân.`, why: `Cả đồn Marune và Washizu đều thất thủ trước trưa ngày 19. Sakuma Morishige cùng các tướng khác tử trận. Chờ đợi không cứu được họ. Nó sẽ khiến Nobunaga mất luôn cơ hội ra đòn.` }
      ],
      inv: `Bạn hỏi lại sứ giả. Địch đông hơn quân trong đồn nhiều lần. Câu trả lời: đồn không trụ được lâu.`,
      adv: {
        c: `Không thể bỏ rơi người trong đồn. Gửi viện binh ngay.`,
        a: `Nếu đích thân ngài cưỡi ngựa ra, quân sĩ sẽ theo. Không còn thời gian chờ mọi người tụ đủ.`,
        d: `Càng đông người, xác suất thắng càng cao. Có tin các đồn trụ được hai ba ngày. Nên chờ đủ toàn quân.`
      },
      flawWhy: `Laplace đưa khẳng định vô căn cứ rằng “các đồn trụ được vài ngày” vào phép tính. Mỗi phút chờ đợi là trao thế chủ động cho địch.`,
      opt: [
        { l: `Cưỡi ngựa đi ngay, gom quân ở Atsuta`, d: `Đừng đợi mọi người. Tự mình đi trước. Chọn Atsuta làm điểm hẹn và gom những người theo sau.`,
          ok: `Bạn múa bài Atsumori, đứng ăn vội bát cơm rồi phi ngựa đi. Khi tới Atsuta, quân sĩ lần lượt kéo đến.`,
          ng: `Bạn đã phi đi, nhưng những người phía sau đuổi theo chậm. Thời gian chờ ở Atsuta kéo dài.` },
        { l: `Chờ toàn quân ở Kiyosu`, d: `Chỉ xuất phát khi mọi người đã tụ đủ và đội ngũ chỉnh tề.`,
          ok: `Quân đã tụ đủ, nhưng khi bạn lên đường thì gần trưa. Các đồn đã thất thủ.`,
          ng: `Trong lúc bạn chờ, cả hai đồn thất thủ và quân Imagawa đã đi nước tiếp theo. Lời đồn lan trong gia tộc: “Chúa công ta không chịu động.”`,
          tl: `Nobunaga chờ quân tụ ở Kiyosu. Các đồn thất thủ, và ông lỡ thời cơ.` },
        { l: `Gửi quân đang có đi cứu các đồn`, d: `Cho quân đã ở thành đi trước để giúp giữ các đồn.`,
          ok: `Viện binh đến được đồn nhưng bị quân địch đông đảo đẩy lùi.`,
          ng: `Đội viện binh nhỏ bị quân Imagawa bao vây trước khi đến đồn.`,
          tl: `Nobunaga gửi một đội viện binh nhỏ tới các đồn. Quân Imagawa chặn lại.` }
      ],
      hist: `Theo Shinchō Kōki, khi nghe tin các đồn bị đánh, Nobunaga múa một đoạn trong vở kịch hát Atsumori: “Đời người năm mươi năm, so với cõi trời, chỉ là giấc mộng và ảo ảnh.” Ông mặc giáp, đứng ăn rồi phi ngựa đi. Nghe nói lúc đầu chỉ có vài kỵ binh theo ông. Khi đến Atsuta, khói đang bốc lên từ phía Marune và Washizu.`,
      lesson: `Chờ mọi người tụ đủ không phải lúc nào cũng tốt nhất. Người lãnh đạo hành động thì người khác sẽ theo. Đặt điểm hẹn, bạn có được cả tốc độ lẫn quân số.`,
      histTl: `Múa Atsumori rồi phi ngựa đi. Gom quân ở Atsuta.`
    },
    {
      clock: `Ngày 19 tháng 5, buổi sáng`,
      title: `Đồn Zenshōji`,
      sit: `Từ Atsuta, bạn đi qua đồn Tange và vào đồn Zenshōji, đối diện thành Narumi. Có tin cả Marune và Washizu đã thất thủ. Những người theo bạn đang tụ về Zenshōji. Thành Narumi ngay trước mặt do quân Imagawa nắm giữ. Chủ lực của Imagawa Yoshimoto ở đâu, bạn vẫn chưa biết.`,
      rep: [
        { f: `Trưởng nhóm do thám`, t: `Chủ lực Imagawa có vẻ đã rời thành Kutsukake tiến về phía tây. Đi đâu thì chưa rõ.` },
        { f: `Chỉ huy đồn`, t: `Ở đây ta vẫn chưa tới 2.000 người.` },
        { f: `Một gia thần`, t: `Thành Narumi phòng thủ sơ sài. Đánh mạnh một đợt là đổ.`, why: `Thành Narumi do Okabe Motonobu, một tướng lớn của Imagawa, trấn giữ. Ngay cả sau khi Yoshimoto tử trận, Okabe vẫn không bỏ thành. Nghe nói ông chỉ giao thành để đổi lấy thủ cấp Yoshimoto. Đánh vào đó, Nobunaga sẽ nướng hết số quân ít ỏi dưới chân thành.` }
      ],
      inv: `Bạn cho do thám xem thành Narumi. Phòng thủ vững, chủ tướng là Okabe Motonobu, người nổi tiếng trong quân Imagawa.`,
      adv: {
        c: `Khi quân còn ít, nên đứng yên và gom thêm người ở đây. Cử do thám tìm chủ lực.`,
        a: `Thành Narumi phòng thủ mỏng. Chiếm thành trước mặt là phá chỗ đứng của địch.`,
        d: `Biến số lớn nhất, vị trí của chủ lực, chưa biết. Trước hết nên nâng độ chính xác của thông tin.`
      },
      flawWhy: `Ares nuốt trọn báo cáo chưa kiểm chứng rằng Narumi “phòng thủ sơ sài”. Nếu số quân ít ỏi bị tiêu vào việc vây thành, sẽ chẳng còn gì để đánh chủ lực.`,
      opt: [
        { l: `Tấn công thành Narumi`, d: `Chiếm thành của Imagawa trước mặt và phá chỗ đứng của địch.`,
          ok: `Bạn phá được lớp phòng ngự ngoài, nhưng thành không đổ. Quân sĩ kiệt sức.`,
          ng: `Nhiều người ngã vì hỏa lực từ trong thành. Không còn sức để tìm chủ lực Imagawa.`,
          tl: `Nobunaga đánh thành Narumi nhưng không chiếm được, và quân bị hao mòn.` },
        { l: `Gom quân ở Zenshōji, cử do thám`, d: `Tụ người ở đồn để tăng quân số. Đồng thời cử do thám tìm chủ lực Imagawa.`,
          ok: `Quân tụ về đồn Zenshōji. Do thám bắt đầu báo rằng chủ lực Imagawa có vẻ đang tiến về Okehazama.`,
          ng: `Quân đã tụ, nhưng tin do thám mâu thuẫn nhau. Bạn vẫn chưa xác định được chủ lực.` },
        { l: `Về Kiyosu và giữ thành`, d: `Các đồn đã thất thủ. Đừng liều. Dẫn quân về Kiyosu.`,
          ok: `Quân về Kiyosu an toàn. Nhưng không khí nặng nề đè lên những gia thần đã mất đồn.`,
          ng: `Trên đường về, lời đồn lan khắp Owari: “Nobunaga bỏ chạy.” Vài kẻ bắt đầu tính chuyện đổi phe.`,
          tl: `Nobunaga về Kiyosu. Các hào tộc Owari bắt đầu dao động.` }
      ],
      hist: `Nobunaga đi từ Atsuta qua đồn Tange đến đồn Zenshōji và tập hợp quân ở đó. Shinchō Kōki ghi rằng lúc này ông có chưa tới 2.000 người. Cả hai đồn đã thất thủ, và Sakuma Morishige cùng các tướng khác đã tử trận.`,
      lesson: `Trước khi vồ lấy phần thưởng trước mắt, hãy xem mục tiêu thật sự của mình ở đâu. Để dành sức lực có hạn cho đúng một điểm quan trọng nhất.`,
      histTl: `Tập hợp quân ở đồn Zenshōji`
    },
    {
      clock: `Ngày 19 tháng 5, khoảng giữa trưa`,
      title: `Tiến đến đồn Nakajima`,
      sit: `Sassa Masatsugu và Senshū Suetada tấn công tiền quân Imagawa với khoảng 300 người. Họ bị đánh bật, và có tin cả hai đã tử trận. Bạn đang nghĩ đến việc tiến lên đồn Nakajima. Các trọng thần nói: “Đường đến Nakajima chỉ là một lối độc đạo giữa ruộng sâu. Địch sẽ thấy ta ít đến mức nào.” Họ đã níu cương ngựa để ngăn bạn.`,
      rep: [
        { f: `Trọng thần`, t: `Đường đến đồn Nakajima là một lối độc đạo giữa ruộng sâu. Ta mà động, địch sẽ thấy ta ít quân thế nào.` },
        { f: `Trưởng nhóm do thám`, t: `Chủ lực Imagawa có vẻ đã dừng lại quanh Okehazama-yama.` },
        { f: `Lính chạy về`, t: `Quân Imagawa giết ngài Sassa đang dốc toàn lực đánh tới!`, why: `Sassa và Senshū bị một bộ phận tiền quân Imagawa giết. Chủ lực Imagawa được cho là vẫn ở quanh Okehazama-yama lúc này. Với lính bại trận, kẻ địch luôn trông to hơn thực tế.` }
      ],
      inv: `Bạn cử thêm một do thám đi kiểm tra. Không có đại quân nào đang ập tới. Chủ lực Imagawa có vẻ vẫn ở quanh Okehazama-yama.`,
      adv: {
        c: `Ngài Sassa và những người khác đã tử trận, địch đang áp sát. Nên rút về Kiyosu chỉnh đốn.`,
        a: `Càng tiến xa, càng sớm chạm chủ lực. Chần chừ là thời cơ tan biến.`,
        d: `Tiến đến Nakajima có xác suất cao làm lộ quân số. Lựa chọn hợp lý là chờ ở đây đến khi chắc chắn vị trí chủ lực.`
      },
      flawWhy: `Minerva tin nguyên văn lời lính bại trận. Chỉ một phần tiền quân đang tiến. Chủ lực không hề nhúc nhích.`,
      opt: [
        { l: `Gạt gia thần và tiến đến đồn Nakajima`, d: `Gạt tay họ ra, đi con đường độc đạo giữa ruộng và vào đồn Nakajima. Áp sát chủ lực trong một nước.`,
          ok: `Bạn vào được đồn Nakajima. Quân Imagawa có vẻ chẳng bận tâm đến một lực lượng nhỏ đang di chuyển. Giờ bạn đã gần chủ lực hơn.`,
          ng: `Do thám Imagawa thấy rõ đoàn quân trên lối độc đạo. Tiền quân địch quay lại và bắt đầu đào hào cố thủ.` },
        { l: `Ở lại Zenshōji, xác định vị trí chủ lực`, d: `Giấu quân số ít ỏi và chờ do thám. Tìm ra chủ lực ở đâu, di chuyển thế nào, rồi đánh một lượt.`,
          ok: `Do thám lần lượt trở về, và đã rõ chủ lực Imagawa đang nghỉ ở Okehazama-yama. Bạn có thể chọn hướng tấn công mà không lộ quân số.`,
          ng: `Thời gian trôi qua trong lúc chờ. Quân sĩ bực bội vì không được tiến lên.`,
          tl: `Nobunaga chờ do thám ở Zenshōji và chỉ hành động sau khi xác định được chủ lực Imagawa.` },
        { l: `Rút lui và chỉnh đốn ở Kiyosu`, d: `Sassa và Senshū đã chết, không thể đánh bằng số quân đang có.`,
          ok: `Quân về Kiyosu. Nhưng mất các đồn lẫn đội tiên phong, cảm giác thất bại đè lên gia tộc.`,
          ng: `Tiền quân Imagawa đuổi kịp bạn trên đường về. Hậu quân bị chém hạ, số còn lại tan tác.`,
          tl: `Sau khi Sassa và Senshū tử trận, Nobunaga kéo quân về.` }
      ],
      hist: `Theo Shinchō Kōki, các trọng thần nắm cương ngựa của ông, nhưng Nobunaga gạt họ ra và tiến đến đồn Nakajima. Rồi ông còn muốn từ Nakajima tiến tiếp. Nghe nói ông động viên quân sĩ bằng những lời đại ý: “Địch đã thức trắng đêm chở lương vào Ōdaka nên đã mỏi mệt. Ta thì còn sung sức.” Cuối cùng bước tiến đó có kết quả, nhưng cũng là nước đi mạo hiểm làm địch thấy ông có ít quân đến mức nào.`,
      lesson: `Một nước đi táo bạo thành công chưa chắc đã là nước đi tốt nhất. Khi nhìn lại, hãy đánh giá kết quả và chất lượng quyết định một cách tách biệt.`,
      histTl: `Gạt gia thần và tiến đến đồn Nakajima`
    },
    {
      clock: `Ngày 19 tháng 5, đầu giờ chiều`,
      title: `Cơn mưa như trút`,
      sit: `Trời bỗng tối sầm, và một trận mưa dữ dội đổ xuống, như thể đá và băng bị ném từ trên cao. Trong mưa gió, hai bên khó nhìn rõ nhau. Do thám báo chủ lực của Imagawa Yoshimoto đang nghỉ quanh Okehazama-yama. Bạn có chưa tới 2.000 người. Mưa tạnh thì địch cũng sẽ thấy bạn.`,
      rep: [
        { f: `Trưởng nhóm do thám`, t: `Chủ lực Imagawa đã đóng trại quanh Okehazama-yama và đang nghỉ. Trông họ khá thảnh thơi.` },
        { f: `Một binh sĩ`, t: `Mưa đang tạt thẳng vào mặt địch. Chắc họ không nhìn rõ ta.` },
        { f: `Một gia thần`, t: `Chủ lực Imagawa đã rời Okehazama-yama và vào thành Ōdaka rồi. Đánh bây giờ là đánh vào khoảng không.`, why: `Chủ lực của Yoshimoto được cho là vẫn ở quanh Okehazama-yama lúc này. Nếu Nobunaga tin báo cáo này mà rút, ông đã bỏ lỡ một cơ hội không bao giờ trở lại.` }
      ],
      inv: `Bạn cho do thám quay lại giữa mưa. Cờ hiệu của chủ lực Imagawa vẫn ở quanh Okehazama-yama.`,
      adv: {
        c: `Đánh một phần tiền quân rồi rút. Ta giữ được quân và giữ được thể diện. Đánh sâu vào bản doanh quá nguy hiểm.`,
        a: `Mưa vừa tạnh, ta nên xông thẳng vào bản doanh của Yoshimoto.`,
        d: `Họ đông hơn ta hơn mười lần. Lại có tin chủ lực đã chuyển về Ōdaka. Xét giá trị kỳ vọng, rút lui là hợp lý.`
      },
      flawWhy: `Laplace chỉ so tổng quân số hai bên. Số người bảo vệ Yoshimoto ở bản doanh đang nghỉ ít hơn toàn quân rất nhiều. Còn tin chủ lực đã di chuyển thì chưa hề được kiểm chứng.`,
      opt: [
        { l: `Xông vào bản doanh Yoshimoto khi mưa tạnh`, d: `Tập trung toàn bộ người, và ngay khi mưa dứt, tấn công bản doanh và chỉ bản doanh.`,
          ok: `Mưa vừa tạnh, quân bạn xông lên. Bản doanh Imagawa sụp đổ, và Yoshimoto tìm cách thoát với vài trăm người hộ vệ. Hattori Koheita đâm giáo vào ông ta, và Mōri Shinsuke lấy được thủ cấp.`,
          ng: `Cuộc xung phong tới được bản doanh, nhưng đội hộ vệ Yoshimoto chiến đấu quyết liệt. Binh sĩ của bạn lần lượt ngã xuống.` },
        { l: `Đánh một phần tiền quân rồi rút`, d: `Đừng đánh sâu vào bản doanh. Hạ kẻ địch gần nhất và giữ thể diện.`,
          ok: `Bạn phá được một phần tiền quân rồi rút. Nhưng đại quân Imagawa vẫn nguyên vẹn.`,
          ng: `Trong lúc đang đánh tiền quân, mưa tạnh và chủ lực Imagawa đến tiếp viện. Bạn rút sau khi mất nhiều người.`,
          tl: `Nobunaga chỉ đánh tiền quân Imagawa rồi rút. Chủ lực vẫn nguyên vẹn.` },
        { l: `Rút lui và chờ cơ hội khác`, d: `Chủ lực có thể đã chuyển về Ōdaka. Dùng màn mưa che đường rút.`,
          ok: `Quân về an toàn. Nhưng quân Imagawa tiến sâu hơn vào Owari, và cơ hội như thế không bao giờ trở lại.`,
          ng: `Sau khi rút, bạn mới biết chủ lực vẫn ở Okehazama-yama. Gia thần vô cùng chán nản.`,
          tl: `Nobunaga rút quân dưới màn mưa. Quân Imagawa tiến sâu hơn vào Owari.` }
      ],
      hist: `Theo Shinchō Kōki, khi mưa tạnh, Nobunaga đích thân cầm giáo và tấn công với một tiếng thét lớn. Bản doanh Imagawa sụp đổ. Yoshimoto tìm cách thoát với khoảng 300 kỵ binh hộ vệ, nhưng Hattori Koheita đâm giáo vào ông ta và Mōri Shinsuke lấy thủ cấp. Không rõ Nobunaga đi đường nào tới bản doanh. Thuyết cho rằng ông vòng ra sau đồi để đánh úp được lan truyền qua các nghiên cứu thời Minh Trị. Những năm gần đây, quan điểm dựa trên Shinchō Kōki rằng ông tấn công trực diện cũng được ủng hộ nhiều hơn, và ý kiến vẫn còn chia rẽ. Lại có chuyện Yanada Masatsuna được thưởng cao nhất vì báo vị trí chủ lực Imagawa, nhưng chuyện này chỉ thấy trong các sách đời sau.`,
      lesson: `Muốn thắng đại quân, đừng đánh cả đại quân. Tìm ra một điểm quyết định trận đánh, và dồn toàn lực vào đó.`,
      histTl: `Xông vào bản doanh sau cơn mưa và hạ Imagawa Yoshimoto`
    }
  ]
};
