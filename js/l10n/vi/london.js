window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.london = {
  title: `Đại hỏa hoạn London`,
  sub: `Bốn ngày lửa cháy`,
  year: `Tháng 9 năm 1666`,
  place: `Cung điện Whitehall, London, Anh`,
  role: `Vua nước Anh`,
  roleNote: `Ở vị trí của Charles II. Bạn cũng có thể giao quyền chỉ huy chữa cháy cho em trai mình, James, Công tước xứ York.`,
  meters: [`Hạn chế thiệt hại`, `An toàn của dân chúng`, `Trật tự và lòng tin`],
  intro: [
    `Tháng 9 năm 1666. London vừa mới hồi phục sau trận Đại dịch hạch năm trước.`,
    `Bên trong tường thành cũ của khu City, những ngôi nhà gỗ trát vữa chen chúc dọc các ngõ hẹp. Sau một mùa hè khô hạn, cả thành phố khô như rơm.`,
    `Anh đang có chiến tranh với Hà Lan và Pháp, và người London ngày càng nghi kỵ người ngoại quốc.`,
    `Bạn là Vua Charles II. Chủ nhật, ngày 2 tháng 9, có tin báo một đám cháy đã bùng lên ở phía đông khu City.`
  ],
  endings: [
    { title: `Hồi sinh từ tro tàn`, text: `Nhiều nhà cửa đã mất. Nhưng lửa đã được chặn, và dân chúng, tin vào lời của Nhà vua, bắt đầu dựng lại từ đống đổ nát.` },
    { title: `Kinh đô thành tro`, text: `Lửa cuối cùng đã tắt. Nhưng tổn thất vô cùng lớn, nỗi sợ và cơn giận của dân chúng vẫn âm ỉ.` },
    { title: `Lòng tin cháy rụi`, text: `Ngọn lửa thiêu thành phố đến tận nền. Trong lòng những người sống sót chỉ còn lại sự ngờ vực đối với Nhà vua và hàng xóm.` }
  ],
  epilogue: `Trong lịch sử, đám cháy bùng lên rạng sáng ngày 2 tháng 9 và phần lớn được dập tắt khoảng ngày 6. Khoảng 13.000 ngôi nhà, 87 nhà thờ giáo xứ và Nhà thờ St Paul bị thiêu rụi. Tương truyền khoảng 70.000 người mất nhà cửa. Số người chết được ghi nhận rất ít, nhưng cái chết của người nghèo hiếm khi được ghi lại, nên con số thật không ai biết. Khi xây lại thành phố, quy định mới buộc nhà phải xây bằng gạch hoặc đá. Nhà thờ St Paul được xây lại theo thiết kế của Christopher Wren.`,
  turns: [
    {
      clock: `Chủ nhật 2 tháng 9, buổi sáng`,
      title: `Đám cháy ở Pudding Lane`,
      sit: `Khoảng 1 giờ sáng, lửa bùng lên tại tiệm của thợ làm bánh Thomas Farriner ở Pudding Lane, gần Cầu London. Thị trưởng London, Sir Thomas Bloodworth, đã đến hiện trường. Tương truyền ông coi nhẹ đám cháy và ngần ngại phá nhà để chặn lửa lan. Phá nhà có thể đồng nghĩa với việc phải đền cho chủ nhà. Được gió đông mạnh thổi, lửa đang lan vào các kho hàng dọc sông Thames. Theo lệ, cháy trong khu City là việc của Thị trưởng và quan chức khu City.`,
      rep: [
        { f: `Quan chức Hội đồng Hải quân`, t: `Lửa đã lan gần tới Cầu London. Nếu không phá nhà ở cuối gió để chặn đường, nó sẽ không dừng.` },
        { f: `Quan chức khu City`, t: `Thị trưởng nói chẳng có gì to tát. Cứ để việc của khu City cho khu City lo, đến trưa là tắt.`, why: `Tương truyền Thị trưởng Bloodworth đã coi nhẹ đám cháy. Nhưng giữa những căn nhà gỗ khô và trong gió đông mạnh, lửa đã quá mạnh để bơm tay và xô nước dập nổi.` },
        { f: `Sĩ quan Cận vệ`, t: `Nếu Bệ hạ cử đội Cận vệ, họ có thể giúp phá nhà. Nhưng thế là lấn vào quyền của khu City.` }
      ],
      inv: `Bạn cho người lên chỗ cao trong cung nhìn về bầu trời phía đông. Khói kéo dài dọc sông, lửa đã lan qua nhiều con phố. Đây không giống đám cháy sẽ tắt trước trưa.`,
      adv: {
        c: `Hãy tôn trọng quyền của khu City, nhưng với tư cách Nhà vua, hạ lệnh phá nhà. Tránh đụng độ với khu City là khôn ngoan.`,
        a: `Không thể trông cậy vào Thị trưởng. Giao ngay cho Công tước xứ York và đội Cận vệ lo chữa cháy.`,
        d: `Các quan chức tại hiện trường dự kiến trưa sẽ dập xong. Có vẻ Vương triều chưa cần ra tay.`
      },
      flawWhy: `Laplace dùng sự lạc quan của quan chức làm ước lượng của mình mà không nghi ngờ. Laplace bỏ qua điểm đặc biệt của đám cháy này: một thành phố nhà gỗ khô và gió mạnh.`,
      opt: [
        { l: `Lệnh Thị trưởng phá nhà, cho mượn quân`, d: `Cử người truyền lệnh phá nhà nhân danh Nhà vua. Cho binh lính đến giúp, nhưng để Thị trưởng chỉ huy.`,
          ok: `Lệnh của Nhà vua đến tay Thị trưởng. Nhà bắt đầu bị phá, nhưng thiếu người, công việc quá chậm.`,
          ng: `Thị trưởng than rằng dân không chịu nghe ông. Việc phá nhà không theo kịp ngọn lửa.` },
        { l: `Giao em trai, Công tước xứ York, chỉ huy ngay`, d: `Cử đội Cận vệ phá nhà trên đường lửa lan dưới quyền Công tước xứ York. Yêu cầu quan chức khu City hợp tác.`,
          ok: `Đội Cận vệ tham gia phá nhà, việc chặn đường lửa bắt đầu ngay từ ngày đầu.`,
          ng: `Quan chức khu City bất bình vì hoàng gia can thiệp. Quyền chỉ huy chia đôi, hiện trường rối loạn.`,
          tl: `Công tước xứ York nắm quyền chỉ huy ngay ngày đầu. Đội Cận vệ bắt đầu phá nhà.` },
        { l: `Để khu City lo, ở cung theo dõi`, d: `Cháy trong khu City là việc của khu City. Chờ báo cáo.`,
          ok: `Quá trưa lửa vẫn cháy. Vương triều chỉ ra tay sau khi lửa đã lan rộng.`,
          ng: `Qua đêm, lửa nuốt trọn phần phía đông khu City. Người ta bắt đầu thì thầm: “Nhà vua đang làm gì?”`,
          tl: `Nhà vua chỉ đứng nhìn khu City ứng phó. Lửa lan rộng qua đêm.` }
      ],
      hist: `Charles II biết tin cháy từ Samuel Pepys, một quan chức Hội đồng Hải quân vào cung. Qua Pepys, Nhà vua lệnh cho Thị trưởng phá nhà chặn lửa và nói sẽ cử binh lính. Nhưng trong ngày đầu, việc ứng phó được để cho Thị trưởng. Tương truyền Thị trưởng than rằng dân không chịu nghe, và việc phá nhà không theo kịp ngọn lửa.`,
      lesson: `Giữ khư khư địa hạt và tiền lệ có thể làm chậm phản ứng đầu tiên trước khủng hoảng. Hãy để tốc độ của lửa, chứ không phải ranh giới thẩm quyền, quyết định nhịp độ.`,
      histTl: `Lệnh Thị trưởng phá nhà, nhưng để khu City chỉ huy ngày đầu`
    },
    {
      clock: `Thứ Hai 3 tháng 9`,
      title: `Một đầu mối chỉ huy`,
      sit: `Lửa đã lan qua đêm. Dầu, mỡ và gỗ trong các kho dọc sông Thames đang cháy, gió đông mạnh cuốn tàn lửa về phía tây. Quyền chỉ huy của Thị trưởng đã sụp đổ, đường phố tắc nghẽn vì người ta tìm cách mang đồ đạc chạy. Bạn đã quyết định giao cho em trai mình, James, Công tước xứ York, phụ trách chữa cháy. Câu hỏi là chặn lửa bằng cách nào.`,
      rep: [
        { f: `Sĩ quan Cận vệ`, t: `Đường phố chật xe chở đồ. Người cần đi phá nhà không đến được hiện trường.` },
        { f: `Người lái đò`, t: `Sông đầy thuyền chở của cải. Giá thuê thuyền tăng vọt.` },
        { f: `Đại diện chủ nhà`, t: `Ai sẽ đền cho những căn nhà bị phá? Lửa sẽ dừng ngay trước đây thôi. Chỉ phá những nhà sắp cháy.`, why: `Lửa nhảy qua các ngõ hẹp. Khoảng trống mở ngay trước đám cháy thường bị lửa đuổi kịp trước khi phá xong.` }
      ],
      inv: `Bạn cho kiểm tra những chỗ phá hôm qua. Các khoảng trống mở ngay trước đám cháy đã bị tàn lửa vượt qua trước khi phá xong.`,
      adv: {
        c: `Phá nhà sẽ khiến người ở đó oán ta. Hãy chỉ giới hạn ở những nhà sắp cháy.`,
        a: `Nên thống nhất chỉ huy dưới Công tước xứ York, huy động nhân công và phá nhà cùng một lúc.`,
        d: `Đường phố đông đúc đang cản công việc. Nếu đưa dân ra trước, việc cũng sẽ nhanh hơn.`
      },
      flawWhy: `Minerva đặt việc tránh làm chủ nhà phẫn nộ lên đầu. Minerva bỏ sót nguy cơ việc phá nhà không theo kịp tốc độ của lửa.`,
      opt: [
        { l: `Lập trạm chữa cháy, huy động người phá nhà`, d: `Dưới quyền Công tước xứ York, lập các trạm cứu hỏa quanh thành phố. Cử cận thần và quan chức trấn giữ, thu hút nhân công bằng thức ăn và tiền công.`,
          ok: `Công tước xứ York liên tục cưỡi ngựa từ trạm này sang trạm khác. Những nỗ lực rời rạc của dân chúng bắt đầu hợp lại.`,
          ng: `Các trạm đã lập, nhưng lửa dữ đến mức nhảy qua hết khoảng trống này đến khoảng trống khác.` },
        { l: `Chỉ phá những nhà sắp cháy`, d: `Tránh làm chủ nhà tức giận và giới hạn ở những nhà ngay trước đám cháy.`,
          ok: `Chủ nhà ít kêu ca hơn. Nhưng lửa cứ liên tiếp vượt qua những khoảng trống hẹp.`,
          ng: `Lửa đuổi kịp trước khi mở xong khoảng trống. Nhà bị phá lẫn nhà còn đứng đều cháy.`,
          tl: `Phá nhà ở mức tối thiểu, nhưng lửa nhảy qua hết khoảng trống này đến khoảng trống khác.` },
        { l: `Sơ tán trước, phá nhà sau`, d: `Dùng binh lính và quan chức giải tỏa đường phố, đưa người và của ra ngoài tường thành.`,
          ok: `Đường hết tắc, nhiều người thoát an toàn. Nhưng trong lúc đó, lửa tiến xa hơn về phía tây.`,
          ng: `Sơ tán tiến hành được, nhưng việc phá nhà chậm trễ khiến lửa mạnh thêm.`,
          tl: `Ưu tiên sơ tán, hoãn phá nhà. Lửa lan xa hơn về phía tây.` }
      ],
      hist: `Ngày 3 tháng 9, Charles II giao James, Công tước xứ York, phụ trách chữa cháy. Các trạm cứu hỏa được lập quanh thành phố và nhân công được huy động. Tương truyền Công tước đích thân đi khắp hiện trường. Dù vậy, lửa vẫn không dừng, và Sở Giao dịch Hoàng gia cháy rụi trong ngày hôm đó.`,
      lesson: `Khi chỉ huy bị chia cắt, hãy thống nhất trước. Một cơ chế thu hút người làm thúc đẩy con người mạnh hơn mệnh lệnh.`,
      histTl: `Công tước xứ York nắm quyền chỉ huy chữa cháy và lập các trạm cứu hỏa`
    },
    {
      clock: `Thứ Ba 4 tháng 9`,
      title: `Thuốc súng`,
      sit: `Lửa đang tiến vào phần phía tây khu City và đe dọa lan tới Nhà thờ St Paul. Phá nhà bằng tay không đủ nhanh. Ở phía đông, lửa đang đến gần Tháp London, nơi cất giữ một kho thuốc súng lớn. Xuôi sông Thames, xưởng đóng tàu của Hải quân có những người thợ biết cách dùng thuốc súng.`,
      rep: [
        { f: `Đốc công xưởng Hải quân`, t: `Nếu dùng thuốc súng cho nổ nhà, ta mở được khoảng trống rộng nhanh gấp nhiều lần phá bằng tay.` },
        { f: `Quân đồn trú Tháp London`, t: `Nếu lửa bén đến kho thuốc súng của Tháp, cả khu vực xung quanh sẽ nổ tung.` },
        { f: `Ủy viên hội đồng khu City`, t: `Cho nổ nhà sẽ phá cả những căn chưa hề cháy. Tiền đền bù sẽ khổng lồ. Cứ tiếp tục phá bằng tay, lửa sẽ sớm dừng.`, why: `Hôm đó lửa mạnh thêm ở phía tây khu City, và đêm ấy Nhà thờ St Paul cháy rụi. Phá nhà bằng tay không còn theo kịp tốc độ của lửa.` }
      ],
      inv: `Bạn cho thợ xưởng đóng tàu nổ thử một căn nhà. Một khoảng trống phải mất nửa ngày dọn bằng tay đã mở ra trong chớp mắt.`,
      adv: {
        c: `Có lẽ ta không còn chặn được lửa nữa. Nên dốc toàn lực đưa dân ra ngoài.`,
        a: `Dùng thuốc súng. Nếu nổ khu quanh Tháp trước, ta còn bảo vệ được kho thuốc.`,
        d: `Nếu tính chi phí nổ mìn và tiền đền, phá nhà bằng tay cho tổn thất nhỏ hơn.`
      },
      flawWhy: `Laplace chỉ so sánh chi phí đền bù nhìn thấy được. Laplace không tính đến những ngôi nhà sẽ cháy vì phá quá muộn.`,
      opt: [
        { l: `Dùng thuốc súng Hải quân mở dải cản lửa rộng`, d: `Gọi thợ và thuốc súng từ xưởng Hải quân, cho nổ nhà quanh Tháp London và trên đường lửa lan. Nhà vua và Công tước xứ York đứng tại hiện trường.`,
          ok: `Lửa không vượt nổi những khoảng trống rộng do thuốc nổ tạo ra. Tháp London được cứu.`,
          ng: `Những đợt nổ đầu để lại khoảng trống quá hẹp, lửa vượt qua. Dù vậy, khu quanh Tháp vẫn trụ được.` },
        { l: `Tiếp tục phá nhà bằng tay`, d: `Giữ cách làm cũ để những nhà chưa cháy không bị phá hủy.`,
          ok: `Việc phá nhà tiếp diễn, nhưng chỉ vừa đủ bám theo ngọn lửa.`,
          ng: `Lửa đuổi kịp trước khi phá xong, các khoảng trống lần lượt bị chọc thủng.`,
          tl: `Không dùng thuốc súng, tiếp tục phá bằng tay. Lửa tiếp tục lan về phía tây.` },
        { l: `Bỏ thành, đưa dân ra ngoài tường`, d: `Từ bỏ việc chặn lửa, dùng binh lính và quan chức hướng dẫn sơ tán.`,
          ok: `Nhiều người thoát an toàn. Nhưng không ai ngăn, lửa tiến sâu vào thành phố.`,
          ng: `Dòng người sơ tán rối loạn, trong khi đó lửa lan tới ngoại ô phía tây.`,
          tl: `Bỏ chữa cháy, chỉ lo sơ tán. Lửa lan ra ngoài khu City.` }
      ],
      hist: `Khoảng thời gian này, người ta bắt đầu dùng thuốc súng để phá nhà. Quanh Tháp London, thợ từ xưởng Hải quân cho nổ nhà và cứu được kho thuốc súng. Tương truyền Charles II và Công tước xứ York đến hiện trường, tự tay chuyền xô nước và động viên người làm. Đêm đó, Nhà thờ St Paul cháy rụi. Sau đó gió đông lặng dần, và các dải cản lửa bắt đầu chặn được lửa.`,
      lesson: `Nếu chỉ so những tổn thất nhìn thấy được, bạn sẽ bỏ sót tổn thất của việc đứng yên. Hãy đặt nỗi đau phá bỏ và nỗi đau cháy rụi lên cùng một cán cân.`,
      histTl: `Dùng thuốc súng Hải quân nổ nhà làm dải cản lửa`
    },
    {
      clock: `Thứ Tư 5 tháng 9`,
      title: `Dân ngoài đồng`,
      sit: `Lửa bắt đầu yếu đi. Nhưng hàng vạn người mất nhà đang chen chúc ở Moorfields, ngay phía bắc tường thành, và những cánh đồng xa hơn về phía bắc ở Islington và Highgate. Không đủ lều và lương thực. Lò bánh và chợ cũng đã cháy. Đêm thu lạnh giá.`,
      rep: [
        { f: `Thẩm phán hòa giải`, t: `Nếu cho chở thực phẩm từ các làng và thị trấn lân cận, ta có thể mở chợ ngoài tường thành.` },
        { f: `Linh mục giáo xứ`, t: `Những nhà thờ còn lại đã đề nghị cất giữ đồ đạc cho dân.` },
        { f: `Sĩ quan Cận vệ`, t: `Đám đông ngoài đồng sắp nổi loạn. Cách duy nhất trấn áp là cho lính bao vây.`, why: `Phần lớn người ngoài đồng chỉ vừa đủ sức giữ đồ và co cụm bên nhau. Có sợ hãi và giận dữ, nhưng chủ yếu vì không có ăn và không có chỗ ngủ.` }
      ],
      inv: `Bạn cử người ra đồng xem tình hình. Người ta ngồi trên đất, kiệt sức. Họ bồn chồn vì không có ăn, không có chỗ ngủ.`,
      adv: {
        c: `Dân đang thiếu cái ăn. Hãy cho chở bánh mì từ các hạt lân cận và mở chợ.`,
        a: `Đám đông hỗn loạn có thể là mồi lửa cho tai họa kế tiếp. Cho lính canh trước và giữ trật tự.`,
        d: `Kho hoàng gia đủ cho vài ngày. Phát trực tiếp là cách nhanh nhất đưa lương thực đến tay họ.`
      },
      opt: [
        { l: `Mở chợ gần đó, cho chở bánh mì đến`, d: `Lệnh các hạt lân cận gửi bánh mì, mở chợ tạm ngoài tường thành. Yêu cầu các thị trấn khác nhận người mất nhà và cho họ hành nghề.`,
          ok: `Bánh mì từ thôn quê đến nơi, người xếp hàng ở chợ. Gương mặt dân chúng đã bớt căng thẳng.`,
          ng: `Lương thực đã tới, nhưng khâu phân phát không theo kịp, người ta giành giật ngoài đồng.` },
        { l: `Mở kho hoàng gia, phát lương trực tiếp`, d: `Cho quan chức phát lương thực từ kho trong cung cho người ngoài đồng.`,
          ok: `Dân biết ơn cơm của Nhà vua. Nhưng kho có hạn, chẳng được bao lâu.`,
          ng: `Đám đông ùa vào các điểm phát lương, có người bị thương. Cơn giận vì thiếu vẫn còn.`,
          tl: `Hoàng gia phát lương trực tiếp, nhưng không đủ, hỗn loạn xảy ra.` },
        { l: `Cho lính bao vây đám đông ngoài đồng`, d: `Để ngừa bạo loạn, cho lính vây các cánh đồng và hạn chế người ra vào.`,
          ok: `Không có bạo loạn. Nhưng ở những cánh đồng không có lương thực, người ta ngày càng yếu.`,
          ng: `Cơn giận của những người bị lính vây bùng lên, ẩu đả nổ ra đây đó.`,
          tl: `Người mất nhà bị lính rào kín. Phẫn nộ và bệnh tật lan ra.` }
      ],
      hist: `Nhà vua lệnh cho các hạt lân cận gửi bánh mì và mở chợ ngoài tường thành. Ông cũng cho phép dân cất đồ đạc trong nhà thờ và các tòa nhà khác. Ông yêu cầu các thị trấn khác nhận người mất nhà và cho họ hành nghề. Dù vậy, nhiều người vẫn sống lâu ngoài đồng hoặc trong lều tạm.`,
      lesson: `Khi rất đông người lâm cảnh thiếu thốn, hãy đưa đến thứ họ thiếu trước khi tìm cách kiểm soát họ. Phần lớn cơn giận sinh ra từ sự thiếu.`,
      histTl: `Cho chở bánh mì từ thôn quê về và mở chợ tạm`
    },
    {
      clock: `Thứ Tư 5 tháng 9 đến thứ Năm 6 tháng 9`,
      title: `Tin đồn`,
      sit: `Lửa gần như đã tắt. Nhưng tin đồn đang lan khắp thành: “Người Pháp và người Hà Lan phóng hỏa.” “Đây là âm mưu của phe Công giáo.” Người ngoại quốc bị đám đông tấn công ngoài phố, nghe nói có người suýt bị giết. Bạn sắp lên đường đến Moorfields, nơi những người mất nhà tụ tập.`,
      rep: [
        { f: `Thẩm phán hòa giải Westminster`, t: `Người ngoại quốc đang bị đám đông tấn công. Quan chức đã tạm giữ một số người để bảo vệ họ.` },
        { f: `Đại úy dân quân`, t: `Chắc chắn có một bọn ngoại quốc phóng hỏa. Bắt hết người ngoại quốc một lượt là chặn được đám cháy kế tiếp.`, why: `Không tìm thấy bằng chứng nào về việc phóng hỏa. Cuộc điều tra sau này của Nghị viện cũng không thấy bằng chứng âm mưu. Người ta tin lửa bắt đầu do tai nạn ở tiệm bánh.` },
        { f: `Sứ quán nước ngoài`, t: `Thương nhân của chúng tôi đang đóng cửa trốn trong nhà, run sợ. Xin Bệ hạ bảo hộ.` }
      ],
      inv: `Bạn cho kiểm tra lời khai của những người bị bắt vì nghi phóng hỏa. Trường hợp nào cũng không có bằng chứng. Tất cả đều suýt bị giao cho đám đông.`,
      adv: {
        c: `Chính Nhà vua nên đứng trước dân và nói rằng không hề có âm mưu. Hãy bảo vệ những người ngoại quốc bị tấn công.`,
        a: `Bắt hết người ngoại quốc một lượt. Nếu có thủ phạm, làm thế sẽ chặn được đám cháy tiếp theo.`,
        d: `Tin đồn thường tan trong vài ngày nếu để yên. Nhà vua ra tay chỉ làm tin đồn thêm sức nặng.`
      },
      flawWhy: `Ares coi chữ “chắc chắn” của viên đại úy dân quân như bằng chứng. Bắt người vô tội chỉ khiến tin đồn được đóng dấu chính thức.`,
      opt: [
        { l: `Đến trước dân mất nhà, khẳng định không có âm mưu`, d: `Tại Moorfields, nói với đám đông rằng đám cháy là bàn tay của Chúa chứ không phải âm mưu. Hứa Nhà vua sẽ bảo vệ họ, và đặt những người ngoại quốc bị tấn công dưới sự che chở.`,
          ok: `Lời Nhà vua làm không khí trong đám đông dịu lại. Các vụ tấn công người ngoại quốc giảm dần.`,
          ng: `Lời Nhà vua được lắng nghe, nhưng tin đồn không mất. Chuyện âm mưu còn kéo dài nhiều năm.` },
        { l: `Bắt hết người ngoại quốc một lượt`, d: `Để lôi ra kẻ phóng hỏa, tạm giữ và thẩm vấn người ngoại quốc trong thành.`,
          ok: `Đám đông lắng xuống một thời gian. Nhưng người vô tội bị tống giam, quan hệ với nước ngoài lạnh đi.`,
          ng: `Việc bắt giữ đóng dấu chính thức cho tin đồn, các vụ tấn công ngoài phố còn tăng.`,
          tl: `Mọi người ngoại quốc bị bắt một lượt. Người vô tội bị giam.` },
        { l: `Phớt lờ tin đồn, chờ nó tự tắt`, d: `Nhà vua im lặng, tập trung chữa cháy và tiếp tế lương thực.`,
          ok: `Tin đồn dần lắng. Nhưng vết thương của những người ngoại quốc bị tấn công vẫn còn.`,
          ng: `Sự im lặng bị hiểu là “đang giấu điều gì”, tin đồn càng phình to.`,
          tl: `Nhà vua im lặng. Các vụ tấn công người ngoại quốc tiếp diễn.` }
      ],
      hist: `Tương truyền ngày 5 tháng 9, Charles II nói chuyện với những người mất nhà ở Moorfields rằng đám cháy là bàn tay của Chúa, không phải âm mưu. Một số người ngoại quốc bị tấn công được quan chức tạm giữ để bảo vệ họ. Dù vậy, thuyết âm mưu vẫn sống. Robert Hubert, một thợ đồng hồ người Pháp, nhận đã phóng hỏa và bị treo cổ. Về sau người ta phát hiện ông còn chưa đến London khi đám cháy bùng lên.`,
      lesson: `Sau khủng hoảng, người ta gào đòi một kẻ để đổ lỗi. Đừng gắn tên ai cho cơn giận không có bằng chứng. Đó cũng là việc của người lãnh đạo.`,
      histTl: `Nói chuyện với dân mất nhà ở Moorfields và bác bỏ thuyết âm mưu`
    }
  ]
};
