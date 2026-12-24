window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.midway = {
  title: "Trận Midway",
  sub: "Buổi sáng định mệnh",
  year: "Tháng 6 năm 1942",
  place: "Bắc Thái Bình Dương, đài chỉ huy tàu sân bay Akagi",
  role: "Tư lệnh Không hạm đội 1",
  roleNote: "Ở vị trí của Phó Đô đốc Nagumo Chuichi",
  meters: ["Sức mạnh tàu sân bay", "Mục tiêu nhiệm vụ", "Hiểu biết về địch"],
  intro: [
    "Tháng 6 năm 1942. Sáu tháng sau Trân Châu Cảng, Hải quân Đế quốc Nhật Bản đang chiếm thế thượng phong ở Thái Bình Dương.",
    "Hạm đội Liên hợp đã vạch kế hoạch chiếm đảo Midway. Mục tiêu là nhử tàu sân bay Mỹ ra và tiêu diệt chúng.",
    "Kido Butai, lực lượng tấn công gồm bốn tàu sân bay, phải đánh căn cứ trên đảo và đánh cả tàu sân bay Mỹ nào xuất hiện. Nó mang hai mục tiêu cùng lúc.",
    "Bạn là Tư lệnh Không hạm đội 1. Bạn đứng trên đài chỉ huy kỳ hạm Akagi. Mọi giờ đều là giờ địa phương."
  ],
  endings: [
    { title: "Bảo toàn lực lượng", text: "Mục tiêu nhiệm vụ không đạt được. Nhưng bạn đã đưa được phần lớn tàu sân bay và phi công kỳ cựu về. Chiến tranh vẫn tiếp diễn." },
    { title: "Thế hòa đắt giá", text: "Bạn chịu tổn thất nặng, nhưng cũng giáng đòn mạnh vào quân Mỹ. Dù vậy, những người kỳ cựu đã mất sẽ không dễ thay thế." },
    { title: "Lực lượng tàu sân bay tan vỡ", text: "Lực lượng tàu sân bay hứng đòn chí mạng. Từ ngày này, cục diện cuộc chiến Thái Bình Dương bắt đầu đảo chiều." }
  ],
  epilogue: "Trong lịch sử, Hải quân Nhật mất bốn tàu sân bay (Akagi, Kaga, Soryu, Hiryu), một tuần dương hạm hạng nặng và nhiều phi công cùng thợ máy kỳ cựu. Phía Mỹ mất tàu sân bay Yorktown và một khu trục hạm. Sau trận này, thế chủ động trong Chiến tranh Thái Bình Dương chuyển sang Hoa Kỳ.",
  turns: [
    {
      clock: "4 tháng 6, 4:30 sáng",
      title: "Mạng lưới trinh sát",
      sit: "Bạn chỉ huy bốn tàu sân bay (Akagi, Kaga, Hiryu, Soryu) tấn công Midway. Đợt tấn công đầu tiên gồm 108 máy bay đã bắt đầu cất cánh. Bộ Tư lệnh Hạm đội Liên hợp tin rằng không có tàu sân bay Mỹ gần Midway. Kế hoạch là mỗi trong bảy tuyến tìm kiếm cử một máy bay trinh sát. Nhưng thủy phi cơ số 4 của tuần dương hạm hạng nặng Tone bị trễ vì máy phóng trục trặc.",
      rep: [
        { f: "BTL Hạm đội Liên hợp", t: "Lực lượng tàu sân bay Mỹ đang ở gần Trân Châu Cảng và dự kiến sẽ xuất kích sau khi Midway bị tấn công.", why: "Quân Mỹ đã phá được mã hải quân Nhật, JN-25, và biết nét chính của kế hoạch. Ba tàu sân bay Mỹ (Enterprise, Hornet, Yorktown) đã mai phục sẵn ở phía đông bắc Midway." },
        { f: "Tham mưu Không quân", t: "Mỗi máy bay đem đi trinh sát là bớt một chiếc cho đợt đánh Midway." },
        { f: "Tuần dương hạm Tone", t: "Thủy phi cơ số 4 trễ khoảng 30 phút vì máy phóng trục trặc." }
      ],
      inv: "Bạn cho kiểm tra lưu lượng vô tuyến của địch. Liên lạc dày đặc hơn thường lệ quanh Midway và phía đông bắc.",
      adv: {
        c: "Mạng tìm kiếm quá mỏng. Dù phải hy sinh một phần sức tấn công, ta nên xác nhận không có tàu sân bay địch.",
        a: "Bộ tư lệnh nói không có tàu sân bay địch. Nên dồn hết cho đợt tấn công.",
        d: "Kế hoạch hiện hành được tối ưu từ các chiến dịch trước. Cái giá của rối loạn khi đổi nó còn lớn hơn."
      },
      flawWhy: "Ares coi niềm tin của bộ tư lệnh rằng “không có tàu sân bay địch” là sự thật đã xác nhận.",
      opt: [
        { l: "Phóng bảy máy bay trinh sát như kế hoạch", d: "Mỗi tuyến một chiếc. Chờ máy bay số 4 của Tone bị trễ.", ok: "Máy bay trinh sát lên đường theo tuyến được giao. Mạng lưới mỏng, nhưng sức tấn công còn nguyên.", ng: "Mạng tìm kiếm mỏng, và khu vực giao cho máy bay số 4 bị trễ của Tone bị bỏ trống." },
        { l: "Bay hai đợt so le để giăng mạng dày hơn", d: "Rút vài máy bay khỏi lực lượng tấn công và phóng đợt trinh sát thứ hai sau. Xác nhận không có tàu sân bay địch.", ok: "Đợt thứ hai sớm phát hiện dấu hiệu hạm đội Mỹ ở phía đông bắc.", ng: "Mạng dày hơn, nhưng mây dày làm chậm phát hiện. Dù vậy, bạn đã thu hẹp được nơi địch không có.", tl: "Trinh sát hai giai đoạn tìm ra hạm đội Mỹ sớm" },
        { l: "Cắt bớt trinh sát, dồn cho đợt đánh", d: "Cho là không có tàu sân bay địch và dốc hết vào Midway.", ok: "Đòn đánh vào căn cứ Midway nặng hơn. Nhưng vùng biển quanh bạn không ai canh.", ng: "Máy bay tấn công Mỹ xuất hiện từ khoảng trống trong trinh sát.", tl: "Trinh sát thu nhỏ làm chậm nặng việc tìm ra hạm đội Mỹ" }
      ],
      hist: "Nagumo phóng bảy máy bay trinh sát như kế hoạch. Máy bay số 4 của Tone cất cánh trễ khoảng 30 phút. Lực lượng tàu sân bay Mỹ nằm đúng khu vực của nó.",
      lesson: "Nếu lập kế hoạch dựa trên giả định “địch không thể ở đó”, hãy cài sẵn cách để nhận ra sớm nhất khi giả định ấy sai.",
      histTl: "Phóng bảy máy bay trinh sát. Máy bay số 4 của Tone trễ khoảng 30 phút"
    },
    {
      clock: "4 tháng 6, 7:00 sáng",
      title: "Cần đợt tấn công thứ hai",
      sit: "Đại úy Tomonaga Joichi, chỉ huy đợt đánh Midway, báo về: “Cần đợt tấn công thứ hai.” Đường băng trên đảo vẫn còn dùng được. Máy bay Mỹ từ đảo liên tục tấn công. Trên boong tàu, máy bay tấn công mang ngư lôi và bom xuyên giáp đang sẵn sàng phòng khi tàu sân bay địch xuất hiện.",
      rep: [
        { f: "Đại úy Tomonaga", t: "“Cần đợt tấn công thứ hai.”" },
        { f: "Quan sát viên", t: "Máy bay ngư lôi và ném bom Mỹ từ Midway liên tục tấn công hạm đội. Đến giờ chưa trúng quả nào." },
        { f: "Máy bay trinh sát", t: "“Đến giờ chưa thấy địch trên tuyến tìm kiếm nào.”", why: "“Chưa thấy” không có nghĩa là “không có”. Lúc này máy bay số 4 của Tone, cất cánh trễ, chưa tới đầu xa của khu vực mình." }
      ],
      inv: "Bạn kiểm tra vị trí từng máy bay trinh sát. Máy bay số 4 của Tone chưa tới cuối tuyến tìm kiếm. Vùng đông bắc đơn giản là chưa được nhìn tới.",
      adv: {
        c: "Không nên tháo vũ khí chống hạm khi trinh sát chưa xong. Đó là con át chủ bài nếu tàu sân bay địch xuất hiện.",
        a: "Đợt tấn công sẽ không dừng cho đến khi ta dứt điểm căn cứ trên đảo. Đổi vũ khí ngay và phóng đợt hai.",
        d: "Khi bất định cao, chia lực lượng là lựa chọn đúng xét theo giá trị kỳ vọng."
      },
      flawWhy: "Laplace áp dụng quy tắc chung “chia ra thì giảm rủi ro”. Nhưng trong chiến tranh tàu sân bay, một nửa đợt đánh không giáng đòn quyết định vào mục tiêu nào cả.",
      opt: [
        { l: "Đổi vũ khí máy bay dự bị sang bom đánh đất", d: "Ưu tiên đợt đánh thứ hai vào căn cứ Midway. Đổi vũ khí mất hơn một giờ.", ok: "Việc đổi vũ khí bắt đầu trong khoang chứa. Dưới boong, bom và ngư lôi la liệt.", ng: "Công việc kéo dài, sự lộn xộn bắt đầu lan khắp các tàu." },
        { l: "Giữ nguyên vũ khí chống hạm", d: "Giữ thế phòng bị trước tàu sân bay địch cho đến khi có kết quả trinh sát.", ok: "Khi có tin về hạm đội địch, lực lượng tấn công sẵn sàng xuất kích ngay.", ng: "Đòn tấn công từ đảo tiếp diễn, nhưng lực lượng đánh tàu của bạn vẫn trong tay.", tl: "Giữ vũ khí chống hạm. Sẵn sàng đáp trả ngay khi tìm ra tàu sân bay địch" },
        { l: "Chỉ đổi một nửa sang bom đánh đất", d: "Chuẩn bị nửa vời cho cả hai khả năng.", ok: "Bạn chuẩn bị cho cả hai, nhưng mỗi nhóm đánh đều quá nhỏ để có tác dụng.", ng: "Trong cảnh lộn xộn, cả hai nhóm đánh đều không thể xuất kích trong thời gian dài.", tl: "Lực lượng bị chia đôi, và không đợt đánh nào đủ mạnh" }
      ],
      hist: "Khoảng 7:15 sáng, Nagumo ra lệnh đổi vũ khí cho máy bay dự bị sang bom đánh đất.",
      lesson: "Hãy phân biệt “chưa tìm thấy” với “không có ở đó”. Luôn biết những nơi nào bạn chưa tìm xong.",
      histTl: "Ra lệnh đổi vũ khí máy bay dự bị sang bom đánh đất"
    },
    {
      clock: "4 tháng 6, 7:40 sáng",
      title: "Mười tàu địch",
      sit: "Đang giữa chừng đổi vũ khí thì máy bay số 4 của Tone báo về: “Phát hiện khoảng mười tàu có vẻ là tàu địch.” Chưa rõ loại tàu. Có tàu sân bay hay không? Công việc mới xong một nửa. Khoang chứa ngổn ngang ngư lôi vừa tháo và bom đánh đất.",
      rep: [
        { f: "Máy bay số 4 của Tone", t: "“Phát hiện khoảng mười tàu có vẻ là tàu địch. Phương vị 10 độ từ Midway, cách 240 hải lý.”" },
        { f: "Tham mưu Không quân", t: "Khó tin một hạm đội mười tàu ra khơi mà không có tàu sân bay." },
        { f: "Sĩ quan Thông tin", t: "Hẳn là lực lượng tàu mặt nước gồm tuần dương và khu trục. Nếu có tàu sân bay, họ đã báo trước tiên.", why: "Máy bay trinh sát đang chật vật nhận dạng loại tàu. Khoảng 40 phút sau, báo cáo được sửa thành “một tàu có vẻ là tàu sân bay”. Thực ra có ba tàu sân bay." }
      ],
      inv: "Bạn lệnh cho máy bay số 4 của Tone: “Xác nhận loại tàu và giữ tiếp xúc.” Thời gian cứ trôi trong lúc bạn chờ trả lời.",
      adv: {
        c: "Nên hành động như thể có tàu sân bay. Nếu sai, ta chỉ mất thời gian. Nếu đúng, ta cứu được hạm đội.",
        a: "Không nên để một lực lượng tàu mặt nước chưa rõ loại làm rối. Đánh đảo như kế hoạch.",
        d: "Quyết định dựa trên quá ít thông tin dễ sai. Cách hợp lý là chờ thêm thông tin."
      },
      flawWhy: "Laplace bỏ cái giá của việc chờ ra khỏi tính toán. Trong khi ta chờ, máy bay tấn công Mỹ đang trên đường tới.",
      opt: [
        { l: "Dừng lại, quay về vũ khí chống hạm", d: "Chuẩn bị cho tình huống xấu nhất, rằng có tàu sân bay. Lắp lại ngư lôi đã tháo.", ok: "Việc lắp lại vũ khí đánh tàu bắt đầu. Sự chuẩn bị của bạn giờ hướng tới tình huống xấu nhất.", ng: "Lệnh đổi qua đổi lại khiến khoang chứa càng hỗn loạn. Bom đánh đất vừa tháo nằm la liệt trên sàn." },
        { l: "Tiếp tục đổi vũ khí, ưu tiên Midway", d: "Xử lý lực lượng chưa rõ sau.", ok: "Việc chuẩn bị đánh Midway tiến triển. Nhưng hạm đội ở đông bắc vẫn chưa rõ.", ng: "Bạn bỏ qua một hạm đội địch có tàu sân bay, và lực lượng tấn công chỉ mang bom đánh đất.", tl: "Gạt báo cáo về hạm đội địch và ưu tiên đánh Midway lần nữa" },
        { l: "Chờ đến khi rõ loại tàu", d: "Đổi lệnh liên tục theo thông tin chưa chắc chỉ thêm rối. Chờ xác nhận.", ok: "Khoảng 40 phút sau có báo cáo: “một tàu có vẻ là tàu sân bay.” Nhưng trong lúc đó công việc đã ngừng.", ng: "Công việc ngừng trong lúc chờ, và cả hai sự chuẩn bị đều không tiến triển.", tl: "Chờ xác nhận loại tàu. Công việc ngừng 40 phút" }
      ],
      hist: "Khoảng 7:45 sáng, Nagumo dừng việc đổi vũ khí và ra lệnh chuẩn bị đánh tàu. Khoảng 8:20 sáng, máy bay số 4 của Tone báo: “Địch có kèm theo một tàu có vẻ là tàu sân bay ở phía sau.”",
      lesson: "Khi thông tin chưa đầy đủ, hãy chuẩn bị cho khả năng mà nếu bạn sai thì phải trả giá đắt nhất. Chờ đợi cũng có cái giá của nó.",
      histTl: "Dừng đổi vũ khí. Ngay sau đó: “một tàu có vẻ là tàu sân bay”"
    },
    {
      clock: "4 tháng 6, 8:30 sáng",
      title: "Đánh ngay hay chờ sẵn sàng?",
      sit: "Không còn nghi ngờ gì: tàu sân bay Mỹ đang ở ngoài đó. Trên đầu, lực lượng đánh Midway trở về đang bay vòng, gần cạn nhiên liệu. Máy bay Mỹ từ đảo vẫn tấn công, và tiêm kích hộ vệ hạm đội đang cạn nhiên liệu và đạn. Một tín hiệu đến từ Chuẩn Đô đốc Yamaguchi Tamon trên tàu Hiryu: “Đề nghị cho lực lượng tấn công xuất kích ngay.”",
      sitIf: [
        "Sự chuẩn bị của bạn đã được đền đáp. Lực lượng mang vũ khí chống hạm đã xếp hàng trên boong. Nhưng trên đầu, lực lượng đánh Midway trở về đang bay vòng, gần cạn nhiên liệu. Máy bay Mỹ từ đảo vẫn tấn công. Một tín hiệu đến từ Chuẩn Đô đốc Yamaguchi Tamon trên tàu Hiryu: “Đề nghị cho lực lượng tấn công xuất kích ngay.”"
      ],
      rep: [
        { f: "Chuẩn ĐĐ Yamaguchi (Hiryu)", t: "“Đề nghị cho lực lượng tấn công xuất kích ngay.”" },
        { f: "Sĩ quan Phi hành", t: "Lúc này chỉ phóng được một phần máy bay ném bom bổ nhào. Hầu như không có tiêm kích hộ tống. Việc thu hồi máy bay trở về sẽ bị trễ, và một số sẽ phải đáp xuống biển khi hết nhiên liệu." },
        { f: "Sĩ quan Hàng hải", t: "Dù tàu sân bay Mỹ có phóng đợt đánh, cũng còn hai giờ nữa mới tới.", why: "Tàu sân bay Mỹ đã phóng máy bay rồi. Các nhóm tấn công từ Hornet và Enterprise đã cất cánh từ ngay sau 7:00 sáng." }
      ],
      inv: "Bạn lệnh cho quan sát viên và đội thu vô tuyến tăng cường theo dõi. Nhiều bức điện từ máy bay Mỹ đang đến. Rất có thể tàu sân bay Mỹ đã phóng máy bay.",
      adv: {
        c: "Đợt đánh không hộ tống có thể bị tiêu diệt, như máy bay Mỹ sáng nay. Thu hồi máy bay trước, rồi đánh một lượt bằng toàn lực.",
        a: "Đô đốc Yamaguchi nói đúng. Nếu chờ thế trận hoàn hảo, họ sẽ đánh trước.",
        d: "Sĩ quan Hàng hải ước tính đợt đánh của địch còn hai giờ nữa. Nước đi tốt nhất là giãn khoảng cách và tổ chức lại."
      },
      flawWhy: "Laplace đưa thẳng ước tính của Sĩ quan Hàng hải vào tính toán. Ông không hề kiểm tra biến số quan trọng nhất: địch đã phóng máy bay hay chưa.",
      opt: [
        { l: "Thu hồi máy bay, rồi đánh toàn lực", d: "Thu hồi lực lượng đang bay trên đầu và tổ chức đợt đánh đàng hoàng có tiêm kích hộ tống.", ok: "Thu hồi xong, việc chuẩn bị đợt đánh tiến triển. Bạn quay lên bắc để áp sát tàu sân bay Mỹ.", ng: "Ngay sau 10:20 sáng, máy bay ném bom bổ nhào Mỹ xuất hiện qua khe mây. Akagi, Kaga và Soryu lần lượt trúng bom và chìm trong lửa." },
        { l: "Phóng những gì đang có, ngay lập tức", d: "Giành thế chủ động dù ít hộ tống. Chấp nhận một số máy bay trở về phải đáp xuống biển.", ok: "Một lực lượng tấn công chưa đầy đủ đã cất cánh. Giờ có cơ hội giáng đòn vào tàu sân bay Mỹ.", ng: "Lực lượng nhỏ bị tiêm kích Mỹ chặn lại. Trên boong, người ta bận thu hồi máy bay, và hạm đội bị bỏ ngỏ.", tl: "Phóng ngay một đợt đánh không hộ tống" },
        { l: "Tạm rút lên bắc và tập hợp lại", d: "Giãn khoảng cách với địch và câu giờ để thu hồi, tổ chức lại.", ok: "Đợt đầu của Mỹ đánh vào biển trống. Nhưng lịch trình Midway vỡ nghiêm trọng.", ng: "Rút quá muộn. Máy bay ném bom bổ nhào Mỹ bắt trúng hạm đội giữa lúc thu hồi.", tl: "Kéo hạm đội lên bắc, và lịch trình chiến dịch sụp đổ" }
      ],
      hist: "Nagumo chọn thu hồi máy bay trước rồi đánh khi đã sẵn sàng. Ngay sau 10:20 sáng, máy bay ném bom bổ nhào Mỹ tấn công Akagi, Kaga và Soryu, và cả ba bốc cháy chỉ trong vài phút. Sự việc này được gọi là “Năm phút định mệnh”, nhưng nghiên cứu gần đây bác bỏ thuyết rằng lực lượng tấn công sắp cất cánh. Dù chọn đường nào, cơ hội của ông có lẽ cũng mong manh.",
      lesson: "Có những tình huống mà cả hai phía đều có lý do chính đáng. Khi đó điều quan trọng không phải kết cục, mà là bạn có giải thích được mình đã giả định gì và ưu tiên điều gì.",
      histTl: "Akagi, Kaga và Soryu bị máy bay bổ nhào đánh trúng và bốc cháy"
    },
    {
      clock: "4 tháng 6, 11:00 sáng",
      title: "Tàu sân bay cuối cùng",
      sit: "Akagi, Kaga và Soryu đang cháy. Chỉ còn Hiryu nguyên vẹn. Bạn đã chuyển cờ sang tuần dương hạm hạng nhẹ Nagara. Chuẩn Đô đốc Yamaguchi trên Hiryu báo: “Tôi đang nắm quyền chỉ huy không chiến.”",
      sitIf: [
        "Máy bay ném bom bổ nhào Mỹ đã làm cháy một số tàu sân bay của bạn. Quyết định của bạn giữ thiệt hại dưới mức trong lịch sử, nhưng hạm đội bị tổn thương nặng. Chuẩn Đô đốc Yamaguchi trên Hiryu báo: “Tôi đang nắm quyền chỉ huy không chiến.” Bạn phản công bằng những tàu sân bay còn lại, hay rút lui?"
      ],
      rep: [
        { f: "Chuẩn ĐĐ Yamaguchi", t: "“Tôi đang nắm quyền chỉ huy không chiến.”" },
        { f: "Trinh sát", t: "Ít nhất một tàu sân bay Mỹ. Có thể còn những tàu khác." },
        { f: "Tham mưu hạm đội", t: "Quân Mỹ chỉ còn một tàu sân bay. Hiryu phản công có thể gỡ hòa.", why: "Có ba tàu sân bay Mỹ. Các đợt đánh của Hiryu làm Yorktown hư hại nặng, nhưng sau đó Hiryu bị mất dưới đòn của Enterprise và Hornet." }
      ],
      inv: "Bạn kiểm tra lời khai của phi công Mỹ bị bắt. Họ nói có ba tàu sân bay Mỹ.",
      adv: {
        c: "Thêm bất cứ tổn thất nào sẽ đe dọa cả cuộc chiến. Nên đưa các tàu và người còn lại về.",
        a: "Chỉ còn một tàu sân bay địch. Nếu Hiryu đổi đòn với nó, ta lại ngang ngửa.",
        d: "Hải quân ta trội về kỹ năng đánh đêm. Áp sát bằng tàu mặt nước ban đêm cho giá trị kỳ vọng cao nhất."
      },
      flawWhy: "Ares giả định báo cáo chưa xác nhận rằng “chỉ còn một tàu sân bay địch”. Ham muốn giành lại những gì đã mất cũng che mờ phán đoán.",
      opt: [
        { l: "Phản công bằng Hiryu", d: "Giao việc không chiến cho Đô đốc Yamaguchi và đánh trả tàu sân bay Mỹ bằng chiếc còn lại.", ok: "Lực lượng tấn công của Hiryu đánh trúng Yorktown. Nhưng các tàu sân bay Mỹ còn lại nguyên vẹn, và Hiryu đang bị săn đuổi.", ng: "Lực lượng tấn công của Hiryu làm hư hại Yorktown. Nhưng đến tối, Hiryu cũng bị máy bay bổ nhào đánh trúng và bốc cháy." },
        { l: "Ra lệnh toàn hạm đội rút lui", d: "Đưa các tàu và người còn lại về.", ok: "Hiryu, nhiều tàu khác và phi công của họ về được. Giữ được những người kỳ cựu này sẽ rất quan trọng cho các trận sau.", ng: "Bạn bị truy đuổi khi rút, nhưng chủ lực thoát được.", tl: "Rút lui cùng Hiryu. Phần lớn phi công kỳ cựu sống sót" },
        { l: "Tìm trận đêm bằng tàu mặt nước", d: "Áp sát tàu sân bay Mỹ ban đêm và đánh cự ly gần.", ok: "Biển đêm không thấy bóng hạm đội Mỹ. Họ đã giữ khoảng cách và tránh đánh đêm.", ng: "Rạng sáng, hạm đội đã tiến quá sâu và phơi mình trước máy bay Mỹ.", tl: "Tàu mặt nước lao lên tìm trận đêm, nhưng hạm đội Mỹ rút xa" }
      ],
      hist: "Hai đợt đánh của Hiryu khiến Yorktown hư hại nặng. Nhưng khoảng 5:00 chiều, Hiryu cũng bị máy bay bổ nhào đánh trúng và bốc cháy. Chuẩn Đô đốc Yamaguchi chìm theo tàu. Trước rạng sáng hôm sau, Đô đốc Yamamoto Isoroku, Tổng Tư lệnh Hạm đội Liên hợp, hủy chiến dịch.",
      lesson: "Những quyết định nhằm gỡ lại tổn thất thường làm tổn thất lớn hơn. Chỉ nghĩ đến nước đi tốt nhất tiếp theo từ đây.",
      histTl: "Hiryu cũng bốc cháy. Hôm sau, Đô đốc Yamamoto hủy chiến dịch"
    }
  ]
};
