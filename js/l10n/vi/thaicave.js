window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.thaicave = {
  title: `Cuộc giải cứu hang Tham Luang`,
  sub: `13 người mắc kẹt trong hang ngập nước`,
  year: `Tháng 6 đến tháng 7 năm 2018`,
  place: `Hang Tham Luang, tỉnh Chiang Rai, Thái Lan`,
  role: `Chỉ huy chiến dịch giải cứu`,
  roleNote: `Ở vị trí của Tỉnh trưởng Chiang Rai Narongsak Osottanakorn`,
  meters: [`13 sinh mạng`, `Thời gian trước khi mưa và cạn khí`, `An toàn của lực lượng cứu hộ`],
  intro: [
    `Ngày 23 tháng 6 năm 2018. Tỉnh Chiang Rai ở miền bắc Thái Lan. Hang Tham Luang nằm trong dãy núi gần biên giới với Myanmar.`,
    `Sau buổi tập, 12 cậu bé của đội bóng đá thiếu niên Wild Boars (Lợn Rừng) và huấn luyện viên 25 tuổi đã vào hang.`,
    `Khi họ còn ở bên trong, mưa lớn đổ xuống và các lối đi ngập đầy nước. 13 người không thể ra ngoài nữa.`,
    `Bạn là tỉnh trưởng Chiang Rai. Những chiếc xe đạp và túi xách bỏ lại ở cửa hang là dấu hiệu duy nhất cho thấy họ vẫn còn ở bên trong.`
  ],
  endings: [
    { title: `Cả 13 người trở về`, text: `Khi những cậu bé cuối cùng và huấn luyện viên bước ra, tiếng reo hò vang lên trước cửa hang. Những người từ khắp thế giới đổ về đã đưa 13 người trở lại với gia đình.` },
    { title: `Cái giá đắt`, text: `Các cậu bé đã được cứu. Nhưng chậm trễ và những bước đi liều lĩnh chồng chất, và lực lượng cứu hộ phải trả giá đắt.` },
    { title: `Ngoài tầm với`, text: `Bạn không theo kịp nước lũ và thời gian. Cuộc giải cứu không đến được với tất cả mọi người.` }
  ],
  epilogue: `Trong lịch sử, cả 12 cậu bé và huấn luyện viên được cứu ra trong ba ngày, từ 8 đến 10 tháng 7. Đó là ngày thứ 18 kể từ khi họ vào hang. Theo các nguồn tin, hơn 10.000 người đã tham gia, gồm lực lượng SEAL Hải quân Thái Lan, thợ lặn từ nhiều nước, bác sĩ và tình nguyện viên. Saman Kunan, người hy sinh khi vận chuyển bình khí, được vinh danh là anh hùng. Năm 2019, có tin một lính SEAL Hải quân Thái Lan cũng qua đời vì nhiễm trùng mắc phải trong cuộc giải cứu.`,
  turns: [
    {
      clock: `24 tháng 6 năm 2018`,
      title: `Cửa hang ngập nước`,
      sit: `Cuộc tìm kiếm bắt đầu từ đêm qua. Hang dài khoảng 10 km. Càng vào sâu càng hẹp, hết đoạn ngập này đến đoạn ngập khác. Đội cứu hộ địa phương và thợ lặn SEAL Hải quân Thái Lan đã vào trong, nhưng nước đặc bùn, thợ lặn không nhìn thấy cả bàn tay mình. Mưa vẫn rơi, và nước đang dâng.`,
      rep: [
        { f: `Đội cứu hộ địa phương`, t: `Nước đã lên tới một buồng hang lớn cách cửa vào không xa. Chúng tôi không thể đi xa hơn.` },
        { f: `Nhà thám hiểm thông thuộc hang`, t: `Sâu bên trong có một chỗ cao gọi là “Bãi biển Pattaya”. Nếu đến được đó, họ có thể còn sống.` },
        { f: `Cư dân lâu năm`, t: `Mưa mùa này chẳng kéo dài đâu. Chờ vài ngày là nước tự rút.`, why: `Mùa mưa ở miền bắc Thái Lan mới chỉ bắt đầu, và mưa cứ rơi từng đợt. Nếu lực lượng cứu hộ chờ nước tự rút, cuộc tìm kiếm sẽ chẳng bao giờ tiến được.` }
      ],
      inv: `Bạn xem dự báo của cơ quan khí tượng. Mùa mưa mới chỉ bắt đầu, và dự báo còn mưa lớn.`,
      adv: {
        c: `Nên đưa mọi thứ về một đầu mối chỉ huy và mời chuyên gia lặn hang từ khắp thế giới. Nếu ép quá mức, người cứu hộ sẽ chết.`,
        a: `Từng phút đều quý. Hãy cử thợ lặn vào sâu bằng tất cả những gì ta có.`,
        d: `Trong các trường hợp trước đây, nước trong hang rút sau vài ngày tạnh mưa. Lựa chọn hiệu quả là giữ nguồn lực và chờ mực nước hạ.`
      },
      flawWhy: `Laplace áp dụng một trung bình trong quá khứ: “tạnh mưa thì nước rút”. Ông bỏ qua điều kiện hiện tại là mùa mưa mới chỉ bắt đầu.`,
      opt: [
        { l: `Chờ nước rút`, d: `Đưa người xuống nước đục rất nguy hiểm. Đẩy mạnh tìm kiếm khi mực nước hạ.`,
          ok: `Lực lượng cứu hộ được giữ an toàn. Nhưng nước không rút, và thời gian trôi mất.`,
          ng: `Mưa tiếp diễn, và nước còn dâng cao hơn. Cuộc tìm kiếm quay về vạch xuất phát.`,
          tl: `Lực lượng cứu hộ chờ nước rút, và cuộc tìm kiếm tụt lại rất xa.` },
        { l: `Thống nhất chỉ huy, mời chuyên gia trong và ngoài nước`, d: `Lập sở chỉ huy trước cửa hang, đưa hải quân, lục quân, tỉnh và tình nguyện viên vào một kế hoạch chung. Mời chuyên gia lặn hang từ trong và ngoài Thái Lan.`,
          ok: `Ngoài lính SEAL Hải quân, người và thiết bị bắt đầu đổ về từ trong và ngoài Thái Lan. Một sở chỉ huy lớn mọc lên trước cửa hang.`,
          ng: `Người đã đến, nhưng mấy ngày đầu còn lúng túng về việc ai làm gì.` },
        { l: `Để thợ lặn hải quân tiếp tục lao vào nước đục`, d: `Dù không thấy gì, vẫn dùng số thợ lặn đang có để tiến sâu thêm chút.`,
          ok: `Thợ lặn nhích sâu vào. Nhưng giữa dòng nước xiết, đã nhiều lần suýt gặp nạn.`,
          ng: `Dòng chảy mạnh đẩy thợ lặn lùi lại, và một người suýt mất tích.`,
          tl: `Thợ lặn bị ép tiến qua nước lũ và suýt gặp thảm họa.` }
      ],
      hist: `Tỉnh trưởng Narongsak lập sở chỉ huy trước cửa hang và đảm nhận việc điều hành cứu hộ. Lính SEAL Hải quân Thái Lan lặn về phía lòng hang sâu, và chính phủ Thái Lan đề nghị các nước giúp đỡ. Cuối tháng 6, thợ lặn hang người Anh, một đội cứu hộ quân đội Mỹ và nhiều lực lượng khác đến hiện trường.`,
      lesson: `Trước khi quyết định chờ đợi, hãy kiểm tra xem lý do để chờ có đúng không. Ở giai đoạn đầu khủng hoảng, tập hợp người và thông tin về một chỗ mới tạo ra tốc độ.`,
      histTl: `Lập sở chỉ huy tại cửa hang, kêu gọi giúp đỡ trong và ngoài nước`
    },
    {
      clock: `Cuối tháng 6 năm 2018`,
      title: `Cuộc chiến với nước`,
      sit: `Các chuyên gia lặn hang từ Anh đã đến. Nhưng mưa vẫn tiếp diễn, và quãng đường thợ lặn đi được chỉ tăng từng chút một. Cách duy nhất để hạ mực nước là bơm nước ra khỏi hang và giảm lượng mưa chảy vào hang từ trên núi. Trên núi phía trên, các đội cũng đang tìm những giếng đá có thể dẫn vào hang.`,
      rep: [
        { f: `Đội thoát nước`, t: `Nếu đưa về nhiều máy bơm lớn, nước sẽ rút dần. Nhưng nước bơm ra sẽ chảy xuống ruộng lúa ở hạ lưu.` },
        { f: `Đội tìm kiếm trên núi`, t: `Chúng tôi tìm được vài giếng đá trên núi. Nhưng không biết có cái nào thông với lòng hang sâu không.` },
        { f: `Nhà thầu khoan`, t: `Nếu khoan từ đỉnh núi, ta có thể tới chỗ các cậu bé trong vài ngày.`, why: `Lúc đó chưa ai biết các cậu bé ở đâu. Trên hang là một khối đá dày, và khoan khi không biết chính xác vị trí hay độ sâu thì không có cơ hội tới được họ trong vài ngày.` }
      ],
      inv: `Bạn so bản đồ khảo sát hang với địa hình núi. Chừng nào chưa biết các cậu bé ở đâu, không có cách nào quyết định khoan chỗ nào.`,
      adv: {
        c: `Hãy bơm nước, lặn và tìm kiếm cùng lúc. Và hãy giải thích cẩn thận cho người dân hạ lưu sẽ bị ngập.`,
        a: `Lặn quá chậm. Đưa máy móc hạng nặng lên và khoan thẳng từ trên xuống.`,
        d: `Phương pháp đã được kiểm chứng nhất là thợ lặn lành nghề. Tốt nhất là dồn nguồn lực cho việc lặn.`
      },
      flawWhy: `Ares coi sự lạc quan của nhà thầu khoan là điều hiển nhiên. Khi chưa ai biết các cậu bé ở đâu, thậm chí không thể quyết định khoan chỗ nào.`,
      opt: [
        { l: `Cùng lúc bơm nước, chuyển dòng, lặn và tìm giếng đá`, d: `Bơm nước ra khỏi hang, và đổi dòng nước trên núi để bớt nước chảy vào hang. Thợ lặn mỗi lần kéo dây dẫn đường xa thêm chút. Giải thích tình hình cho nông dân hạ lưu.`,
          ok: `Nước rút dần, thợ lặn kéo được dây và tiến sâu hơn. Những nông dân bị ngập ruộng đã chấp nhận kế hoạch.`,
          ng: `Máy bơm chạy liên tục, nhưng cứ mưa lớn là nước lại dâng. Dù vậy, thợ lặn vẫn nhích dần lên.` },
        { l: `Dồn toàn lực cho thợ lặn tiến sâu vào`, d: `Chuyển người và thiết bị từ bơm nước và tìm kiếm sang lặn.`,
          ok: `Thợ lặn vào được sâu hơn. Nhưng mực nước không hạ, và mỗi lần lặn vẫn nguy hiểm.`,
          ng: `Nước dâng lên, và ở cuối dây dẫn đường sâu bên trong, một thợ lặn suýt không về được.`,
          tl: `Mọi nguồn lực dồn cho việc lặn, nước vẫn cao, và những chuyến lặn nguy hiểm tiếp diễn.` },
        { l: `Khoan từ núi xuống để tới thẳng chỗ họ`, d: `Đưa máy móc hạng nặng lên núi và khoan về phía lòng hang sâu.`,
          ok: `Việc khoan bắt đầu. Nhưng vẫn chưa ai biết các cậu bé ở đâu.`,
          ng: `Lỗ khoan không bao giờ chạm tới hang. Việc di chuyển máy móc nặng còn làm chậm các công việc khác.`,
          tl: `Khoan trước khi biết các cậu bé ở đâu, và mất thời gian.` }
      ],
      hist: `Đội cứu hộ bơm nước ra khỏi hang bằng máy bơm lớn và làm việc trên núi để đổi dòng chảy. Thợ lặn hang người Anh Rick Stanton và John Volanthen tiến sâu hơn, kéo dây dẫn đường qua làn nước đục. Nước bơm ra làm ngập ruộng lúa ở hạ lưu, và theo các nguồn tin, nông dân đã chấp nhận điều này.`,
      lesson: `Khi không thể đặt cược vào một nước đi duy nhất, hãy làm song song các việc mua thời gian và các việc tiến lên. Giải thích với những người gánh chịu cái giá cũng là một phần của chiến dịch.`,
      histTl: `Bơm nước, chuyển dòng trong khi thợ lặn kéo dây vào sâu hơn`
    },
    {
      clock: `2 tháng 7 năm 2018`,
      title: `Tìm thấy`,
      sit: `Trong đêm, hai thợ lặn người Anh tìm thấy 13 người trên một gờ đá cách cửa hang khoảng 4 km. Đã khoảng mười ngày kể từ khi họ vào hang. Tất cả đều còn sống. Nhưng đường đến đó đi qua hết đoạn ngập này đến đoạn ngập khác, ngay cả thợ lặn lành nghề cũng mất hàng giờ cho một lượt đi. Các cậu bé không có kinh nghiệm lặn, một số em bơi không giỏi.`,
      rep: [
        { f: `Báo cáo từ hiện trường`, t: `Xác nhận cả 13 người còn sống. Họ gầy đi, nhưng có vẻ không ai nguy kịch.` },
        { f: `Đội y tế`, t: `Trước hết họ cần thức ăn, nước và thứ gì đó giữ ấm. Cần có một bác sĩ ở cùng họ.` },
        { f: `Đánh giá không khí trong hang`, t: `Buồng hang rất rộng. Không khí đủ dùng nhiều tháng.`, why: `Về sau, khi lực lượng cứu hộ ra vào, lượng oxy trong buồng hang giảm. Theo các nguồn tin, đến đầu tháng 7 nó đã tụt còn khoảng 15%.` }
      ],
      inv: `Bạn cho đưa thiết bị vào đo không khí trong buồng hang. Hiện tại đủ oxy, nhưng giảm dần khi có thêm người vào. Không ai dám nói là đủ cho nhiều tháng.`,
      adv: {
        c: `Vội đưa họ ra quá nguy hiểm. Cứ tiếp tế thức ăn và chờ mùa khô khi nước rút.`,
        a: `Ta đã biết họ ở đâu. Phải đưa họ ra ngay bây giờ, trước cơn mưa kế tiếp.`,
        d: `Chúng ta chưa đủ thông tin. Lựa chọn có giá trị kỳ vọng cao nhất là chuẩn bị cả phương án chờ lẫn lặn cùng lúc, đồng thời đo đạc điều kiện.`
      },
      flawWhy: `Minerva chọn chờ vì một trực giác đúng: lặn là nguy hiểm. Nhưng bà bỏ sót mối nguy của chính việc chờ đợi. Oxy sẽ giảm, và mưa sẽ làm nước dâng.`,
      opt: [
        { l: `Để bác sĩ và đội ở lại, chuẩn bị song song mọi phương án`, d: `Để một bác sĩ hải quân và các thành viên đội ở lại với 13 người. Đưa thức ăn, thuốc men vào, tiếp tục bơm nước và tìm giếng đá, và tính cách đưa họ ra.`,
          ok: `Một bác sĩ hải quân và các thành viên đội ở lại với 13 người. Thư bắt đầu được chuyển giữa các cậu bé và gia đình, và các em bắt đầu cười trở lại.`,
          ng: `Tiếp tế đã đến nơi. Nhưng mỗi chuyến đi về buồng hang đều bào mòn sức thợ lặn.` },
        { l: `Chờ hàng tháng đến khi hết mùa mưa`, d: `Tiếp tục tiếp tế và chờ mùa khô, khi nước tự rút.`,
          ok: `Các cậu bé có đồ tiếp tế và bình tĩnh. Nhưng oxy trong buồng hang đang từ từ giảm.`,
          ng: `Mưa làm nước dâng, ngay cả chuyến lặn tiếp tế cũng trở nên nguy hiểm. Oxy tiếp tục giảm.`,
          tl: `Lực lượng cứu hộ quyết định chờ hàng tháng đến mùa khô và chạy đua với lượng oxy đang giảm.` },
        { l: `Cho thợ lặn đưa họ ra ngay`, d: `Hành động trước cơn mưa kế tiếp, không chờ chuẩn bị.`,
          ok: `Cậu bé đầu tiên được đưa ra. Nhưng thiếu dụng cụ và quy trình, thợ lặn bị đẩy đến giới hạn.`,
          ng: `Một cậu bé xuống nước mà không được chuẩn bị đã cứng người giữa đường. Một thợ lặn phải vật lộn đưa em quay lại.`,
          tl: `Lực lượng cứu hộ cố đưa các cậu bé ra khi chưa chuẩn bị và gặp nguy dưới nước.` }
      ],
      hist: `Ngày 2 tháng 7, thợ lặn người Anh John Volanthen và Rick Stanton tìm thấy 13 người. Đoạn video ghi cuộc đối đáp “Các cháu có bao nhiêu người?” “Mười ba.” được lan truyền khắp thế giới. Sau đó, một bác sĩ hải quân Thái Lan và các thành viên đội ở lại với các cậu bé, mang theo thức ăn và thuốc men. Phương án chờ, lặn và khoan đều được nghiên cứu song song.`,
      lesson: `Tìm thấy chưa phải là vạch đích. Đúng lúc bạn thấy nhẹ nhõm, hãy tiếp tục đo những điều kiện xấu đi theo thời gian, như oxy và thời tiết.`,
      histTl: `Thợ lặn Anh tìm thấy 13 người. Bác sĩ và đội ở lại cùng họ.`
    },
    {
      clock: `6 tháng 7 năm 2018`,
      title: `Một người hy sinh`,
      sit: `Sáng sớm nay, Saman Kunan, cựu lính SEAL Hải quân Thái Lan, đã qua đời. Theo các nguồn tin, anh bất tỉnh dưới nước trên đường về sau khi đưa bình khí vào sâu trong hang. Giờ đã rõ ngay cả thợ lặn lành nghề cũng có thể mất mạng trên tuyến đường này. Oxy trong buồng hang tiếp tục giảm. Cơ quan dự báo cho biết vài ngày nữa mưa lớn sẽ trở lại.`,
      rep: [
        { f: `Cơ quan khí tượng`, t: `Dự báo mưa lớn trong vài ngày tới. Nếu mưa đến, nước sẽ dâng trở lại.` },
        { f: `Đội y tế`, t: `Oxy trong buồng hang đang giảm. Nếu ở lại lâu hơn nhiều, sức khỏe các cậu bé sẽ bị ảnh hưởng.` },
        { f: `Huấn luyện viên lặn`, t: `Tập vài ngày là các cậu bé có thể tự lặn ra.`, why: `Một số đoạn hẹp đến mức thợ lặn phải tháo bình khỏi người mới qua được, và gần như không nhìn thấy gì. Với trẻ chưa từng lặn, giữ bình tĩnh khi lặn hàng giờ trong làn nước tối và chật là cực kỳ khó.` }
      ],
      inv: `Bạn yêu cầu thợ lặn mô tả chi tiết tuyến đường. Những lối ngập hẹp, không nhìn thấy gì, nối tiếp nhau. Họ nói nó khiến cả thợ lặn người lớn lành nghề cũng sợ.`,
      adv: {
        c: `Một người giỏi như Saman đã hy sinh. Không thể đưa trẻ con xuống tuyến đường đó. Hãy chờ.`,
        a: `Nếu tập luyện, bọn trẻ tự ra được. Nên hành động trước khi mưa đến.`,
        d: `Kết hợp dự báo mưa với xu hướng oxy, chờ càng lâu cơ hội thành công càng giảm. Để chuyên gia bế các em ra có giá trị kỳ vọng cao nhất.`
      },
      flawWhy: `Ares đúng khi cho rằng phải hành động trước khi mưa. Nhưng ông bỏ sót mối nguy khi để các cậu bé tự lặn ra.`,
      opt: [
        { l: `Chờ đến hết mùa mưa`, d: `Tiếp tục đưa đồ tiếp tế và oxy vào, chờ nước rút.`,
          ok: `Các cậu bé vẫn trụ được. Nhưng mưa đang đến gần, và gánh nặng cho thợ lặn chở oxy cứ tăng.`,
          ng: `Mưa lớn làm nước dâng. Đường vào buồng hang càng khó, và oxy tiếp tục giảm.`,
          tl: `Lực lượng cứu hộ quyết định chờ, nhưng mưa làm nước dâng và oxy tiếp tục giảm.` },
        { l: `Lên kế hoạch cho thợ lặn lành nghề hộ tống từng em ra`, d: `Trước khi mưa đến, mỗi cậu bé có một thợ lặn đi cùng và đưa em qua nước. Đặt dây dẫn và bình khí dọc đường, và bố trí người ở các điểm then chốt.`,
          ok: `Quyết định bắt đầu giải cứu đã được đưa ra. Thợ lặn bắt đầu đặt bình khí và bố trí người ở các điểm then chốt dọc đường.`,
          ng: `Kế hoạch đã chốt. Nhưng ngay trong số thợ lặn, vẫn có người sợ rằng không phải ai cũng qua được.` },
        { l: `Tập cho các em vài ngày rồi để tự lặn ra`, d: `Dạy các em kiến thức lặn cơ bản, rồi để các em tự lặn ra, có thợ lặn đi trước và sau.`,
          ok: `Một số em học được cách lặn. Nhưng trước những lối đi hẹp, nhiều em sợ cứng người.`,
          ng: `Trong lúc tập, một cậu bé hoảng loạn và suýt giật tung mặt nạ. Kế hoạch phải dừng.`,
          tl: `Sau khi tập ngắn ngủi, các cậu bé cố tự lặn ra và gặp nguy dưới nước.` }
      ],
      hist: `Cái chết của Saman Kunan mang đến nỗi đau sâu sắc cho Thái Lan và thế giới. Cân dự báo mưa với lượng oxy đang giảm, ban chỉ huy cứu hộ quyết định để thợ lặn đưa các cậu bé ra. Cuộc giải cứu bắt đầu ngày 8 tháng 7.`,
      lesson: `Một sự hy sinh quý giá cho thấy mối nguy thật sự của chiến dịch. Ngay trong đau buồn, hãy bình tĩnh so sánh mối nguy của việc chờ với mối nguy của việc hành động.`,
      histTl: `Saman Kunan hy sinh khi làm nhiệm vụ. Quyết định giải cứu bằng cách lặn.`
    },
    {
      clock: `7 tháng 7 năm 2018`,
      title: `Đưa ra trong giấc ngủ`,
      sit: `Richard Harris, bác sĩ gây mê người Úc đồng thời là thợ lặn hang giàu kinh nghiệm, đã khám cho các cậu bé sâu trong hang. Nếu một đứa trẻ hoảng loạn trong làn nước tối và hẹp, thợ lặn hộ tống em cũng gặp nguy. Bác sĩ Harris và các cộng sự nghĩ ra một kế hoạch: gây mê các cậu bé, đeo cho các em mặt nạ che kín cả khuôn mặt, và để thợ lặn đưa các em ra. Chưa từng có ai làm như vậy.`,
      rep: [
        { f: `Đội y tế`, t: `Nếu các em ngủ thì sẽ không hoảng loạn. Nhưng nhịp thở có thể yếu đi dưới nước, và phải tiêm thêm thuốc dọc đường.` },
        { f: `Lính SEAL Hải quân`, t: `Các thành viên đội Thái đã sẵn sàng tại các điểm dọc đường để tiếp nhận các cậu bé từ thợ lặn.` },
        { f: `Ý kiến bên ngoài hang`, t: `Các cậu bé đang bình tĩnh. Không cần gây mê, có người đi cùng thì các em sẽ không hoảng.`, why: `Bình tĩnh trong buồng hang là một chuyện. Được đưa đi hàng giờ qua làn nước hẹp không nhìn thấy gì là chuyện khác. Tháo mặt nạ dưới nước có thể chết người.` }
      ],
      inv: `Bạn hỏi lại các thợ lặn. Ở những chỗ hẹp, họ phải đẩy bình khí lên phía trước mới qua được. Nếu một đứa trẻ hoảng loạn ở đó, ngay cả thợ lặn hộ tống cũng không giữ nổi.`,
      adv: {
        c: `Chưa từng ai làm, nhưng đây là cách duy nhất loại bỏ nguy cơ hoảng loạn. Mỗi ngày đưa ra vài em, đừng ép quá.`,
        a: `Mưa sắp đến rồi. Đưa hết mọi người ra trong một ngày.`,
        d: `Gây mê có nguy cơ ngừng thở. Phương pháp không dùng thuốc hẳn có khả năng biến chứng thấp hơn.`
      },
      flawWhy: `Laplace chỉ tính khả năng biến chứng do gây mê. Ông không đưa vào mối nguy một đứa trẻ hoảng loạn trong nước không nhìn thấy gì.`,
      opt: [
        { l: `Đưa ra không gây mê, có thợ lặn hộ tống`, d: `Để các cậu bé tỉnh, và thợ lặn nắm tay dẫn các em qua nước.`,
          ok: `Cậu bé đầu tiên đã ra được. Nhưng em hoảng loạn và vùng vẫy ở một chỗ hẹp, và thợ lặn cũng suýt gặp nạn.`,
          ng: `Một cậu bé hoảng loạn trong lối hẹp. Thợ lặn hộ tống vật lộn giữ em và suýt không quay về được.`,
          tl: `Các cậu bé được đưa ra không gây mê, và một em hoảng loạn trong lối hẹp.` },
        { l: `Gây mê, để thợ lặn đưa vài em ra mỗi ngày`, d: `Cho các cậu bé ngủ, đeo mặt nạ kín mặt, và để thợ lặn lành nghề đưa đi. Bố trí người ở các điểm then chốt dọc đường, mỗi ngày đưa ra vài em mà không ép quá.`,
          ok: `Bốn em ra ngày 8 tháng 7, bốn em ngày 9 tháng 7, bốn em cuối cùng và huấn luyện viên ngày 10 tháng 7. Cả 13 người được cứu, và cuối cùng thợ lặn cùng bác sĩ cũng ra khỏi hang.`,
          ng: `Có lúc việc đưa các em ra mất lâu hơn dự kiến. Dù vậy, từng người một, tất cả đã được đưa ra.` },
        { l: `Đưa tất cả ra trong một ngày`, d: `Trước khi mưa đến, huy động mọi thợ lặn và đưa cả 13 người ra cùng lúc.`,
          ok: `Mọi người ra hết trong một ngày. Nhưng thợ lặn kiệt sức, và nhiều lần suýt gặp nạn.`,
          ng: `Một thợ lặn lặn liên tục không nghỉ đổ bệnh giữa đường và mắc kẹt cùng cậu bé đang đưa đi.`,
          tl: `Lực lượng cứu hộ cố đưa tất cả ra trong một ngày, và thợ lặn kiệt sức làm tăng nguy cơ tai nạn.` }
      ],
      hist: `Theo đề xuất của bác sĩ Harris, các cậu bé được gây mê và thợ lặn đưa ra ngoài. Cuộc giải cứu chia làm ba ngày: bốn em ngày 8 tháng 7, bốn em ngày 9 tháng 7, bốn em cuối cùng và huấn luyện viên ngày 10 tháng 7. Bác sĩ hải quân và các thành viên đội đã ở cùng các cậu bé cũng ra ngoài an toàn sau cùng.`,
      lesson: `Ngay cả một kế hoạch chưa có tiền lệ cũng nên được cân với mối nguy của các kế hoạch khác. Phương pháp loại bỏ được mối nguy lớn nhất có thể hóa ra an toàn nhất.`,
      histTl: `Đưa ra khi đang gây mê. Cả 13 người được cứu trong ba ngày.`
    }
  ]
};
