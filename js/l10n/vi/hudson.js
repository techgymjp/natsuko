window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.hudson = {
  title: `Phép màu trên sông Hudson`,
  sub: `208 giây đến lúc chạm nước`,
  year: `Tháng 1 năm 2009`,
  place: `Buồng lái chuyến bay 1549 của US Airways`,
  role: `Cơ trưởng`,
  roleNote: `Ở vị trí của Cơ trưởng Chesley “Sully” Sullenberger`,
  meters: [`Dư địa độ cao và tốc độ`, `Khả năng điều khiển máy bay`, `Sự sống của hành khách và phi hành đoàn`],
  intro: [
    `Ngày 15 tháng 1 năm 2009, 3:25 chiều. Sân bay LaGuardia, New York.`,
    `Chuyến bay 1549 của US Airways, một chiếc Airbus A320, cất cánh đi Charlotte, Bắc Carolina.`,
    `Cơ trưởng là Chesley Sullenberger. Cơ phó là Jeffrey Skiles. Trên máy bay có 155 người.`,
    `Bạn đang ngồi ở ghế cơ trưởng. Trong kịch bản này, mỗi quyết định bạn chỉ có 30 giây.`
  ],
  endings: [
    { title: `Phép màu trên sông Hudson`, text: `Cả 155 người được đưa lên khỏi dòng sông lạnh giá. 208 giây quyết định đã giữ mạng sống cho tất cả.` },
    { title: `Sống sót, nhưng...`, text: `Nhiều người đã được cứu. Nhưng không phải tất cả.` },
    { title: `Kết thúc của 208 giây`, text: `Máy bay đã không bao giờ đến được nơi có thể hạ xuống an toàn.` }
  ],
  epilogue: `Trong lịch sử, cả 155 hành khách và phi hành đoàn chuyến bay 1549 đều sống sót. Từ lúc hỏng động cơ đến khi chạm nước khoảng 208 giây. Ủy ban An toàn Giao thông Quốc gia Hoa Kỳ (NTSB) ghi nhận quyết định và sự phối hợp của cơ trưởng và cơ phó, công việc của tiếp viên và cuộc cứu hộ nhanh chóng đã cứu tất cả mọi người.`,
  turns: [
    {
      clock: `3:27:11 chiều`, title: `Đâm phải chim`,
      sit: `Khoảng hai phút sau khi cất cánh, ở độ cao khoảng 850 m (2.800 ft), máy bay lao vào một đàn ngỗng Canada. Sau một tiếng uỵch trầm đục, cả hai động cơ mất lực đẩy. Mùi khét tràn vào khoang. Cơ phó Skiles đang lái máy bay.`,
      rep: [
        { f: `Đồng hồ động cơ`, t: `Cả hai động cơ đang giảm vòng quay nhanh. Lực đẩy gần bằng không.` },
        { f: `Bảng kiểm`, t: `Bảng kiểm khi hỏng cả hai động cơ dài ba trang. Nó giả định sự cố xảy ra ở độ cao lớn.` },
        { f: `Một số đồng hồ động cơ`, t: `Động cơ vẫn đang quay. Khởi động lại có thể lấy lại lực đẩy.`, why: `Động cơ đã hút vào nhiều chim và hư hại bên trong. Chúng chỉ quay tự do trong luồng khí. Các lần thử khởi động lại đều thất bại.` }
      ],
      inv: `Bạn kiểm tra tiếng và độ rung của động cơ. Chúng chỉ đang quay tự do trong luồng khí. Không tạo ra chút lực đẩy nào.`,
      adv: {
        c: `Hãy giữ đúng phân công trong quy trình. Để anh ấy tiếp tục lái. Cơ trưởng cầm bảng kiểm.`,
        a: `Cơ trưởng nhìn mặt đất bên ngoài rõ nhất. Cầm lái ngay.`,
        d: `Khôi phục lực đẩy sẽ giải quyết mọi vấn đề. Khởi động lại là ưu tiên hàng đầu.`
      },
      flawWhy: `Laplace xuất phát từ logic hợp lý: “Nếu lực đẩy trở lại, vấn đề được giải quyết.” Nhưng ông không hề kiểm tra xem khởi động lại có thật sự khả thi hay không.`,
      opt: [
        { l: `Cầm lái và bật APU ngay`, d: `“Tôi lái.” Khởi động nguồn điện phụ (APU) mà không đợi bảng kiểm, để bảo đảm điện và điều khiển bay. Giao bảng kiểm cho cơ phó.`,
          ok: `APU đã bật, bảo đảm nguồn dự phòng và điều khiển bay. Máy bay nằm chắc trong tay bạn.`,
          ng: `Việc chuyển tay lái tốn vài giây. Nhưng vẫn giữ được quyền điều khiển máy bay.` },
        { l: `Để anh ấy lái, tự đọc bảng kiểm`, d: `Giữ phân công như đã huấn luyện.`,
          ok: `Quy trình được làm đúng sách. Nhưng bảng kiểm dài đang ngốn thời gian.`,
          ng: `Giữa chừng bảng kiểm, độ cao cứ tụt dần.`,
          tl: `Giữ nguyên phân công và ưu tiên bảng kiểm. Mất dư địa độ cao` },
        { l: `Dồn hết sức khởi động lại động cơ`, d: `Nếu lực đẩy trở lại, có thể quay về sân bay.`,
          ok: `Khởi động lại thất bại. Nhưng bạn nhanh chóng chuyển sang quyết định tiếp theo.`,
          ng: `Sau nhiều lần thử khởi động lại, máy bay đã xuống dưới 300 m (1.000 ft).`,
          tl: `Mải khởi động lại động cơ, phi hành đoàn mất độ cao` }
      ],
      hist: `Cơ trưởng Sullenberger nói “Tôi lái” và nhận quyền điều khiển ngay. Ông khởi động nguồn điện phụ (APU) mà không đợi bảng kiểm. Sau này, đây được đánh giá là mấu chốt để giữ quyền điều khiển máy bay.`,
      lesson: `Quy trình được viết cho những tình huống đã dự liệu. Khi mọi việc vượt ra ngoài, bạn phải quay về mục đích của quy trình và sẵn sàng đổi thứ tự.`,
      histTl: `Cơ trưởng cầm lái và bật APU ngay`
    },
    {
      clock: `3:28:05 chiều`, title: `Hạ cánh ở đâu?`,
      sit: `Kiểm soát viên hỏi: “Các anh có thể quay lại LaGuardia, đường băng 13 không?” Bạn đang ở khoảng 500 m (1.600 ft) và vẫn đang hạ xuống. Bên dưới là những tòa tháp Manhattan và sông Hudson. Sân bay Teterboro nằm bên phía New Jersey.`,
      rep: [
        { f: `Kiểm soát viên`, t: `Đường băng 13 LaGuardia sẵn sàng. Đường băng 1 Teterboro cũng sẵn sàng.` },
        { f: `Mắt cơ trưởng`, t: `LaGuardia đang dâng lên trong kính chắn gió. Đó là dấu hiệu bạn không đủ độ cao.` },
        { f: `Hệ thống quản lý bay`, t: `Với độ cao và tốc độ hiện tại, các con số cho thấy có thể quay về LaGuardia.`, why: `Trong các mô phỏng sau tai nạn, phi công chỉ về được sân bay nếu quay đầu ngay khoảnh khắc động cơ hỏng. Khi cộng thêm thời gian để hiểu tình hình (khoảng 35 giây), mọi lần thử đều thất bại.` }
      ],
      inv: `Bạn quan sát sân bay qua cửa sổ. Đường băng cứ dâng lên trong kính chắn gió. Bạn sẽ không tới được.`,
      adv: {
        c: `Không thể liều lao xuống thành phố. Xuống sông thì ít ra ta không kéo theo người dưới đất.`,
        a: `Đường băng cho cơ hội sống cao nhất. Hãy quay về.`,
        d: `Theo hệ thống quản lý bay, có thể quay về LaGuardia.`
      },
      flawWhy: `Tính toán của Laplace giả định việc quyết định không tốn chút thời gian nào. Nó bỏ sót hàng chục giây con người cần để hiểu tình hình.`,
      opt: [
        { l: `Quay về LaGuardia`, d: `Trên đường băng, có thể dừng lại an toàn nhất.`,
          ok: `Bạn lướt vào đầu đường băng mà không còn chút dư nào. Đó là phép màu.`,
          ng: `Không đủ độ cao. Trước đường băng là nhà cửa và xa lộ.`,
          tl: `Cố quay về LaGuardia. Máy bay hết độ cao trước khi tới, ngay trên thành phố` },
        { l: `Bay đến Teterboro`, d: `Quẹo về sân bay bên phía New Jersey.`,
          ok: `Nhờ phép màu nào đó, bạn tới được đường băng.`,
          ng: `Khu dân cư kéo dài đến tận Teterboro. Không đủ độ cao.`,
          tl: `Máy bay hướng về Teterboro và hết độ cao trên khu nhà dân` },
        { l: `Đáp xuống sông Hudson`, d: `“Chúng tôi sẽ xuống sông Hudson.” Thay vì đánh cược vào đường băng không tới được, hãy chọn nơi chắc chắn hạ được.`,
          ok: `Bạn hướng mũi về phía nam. Sông Hudson xám xịt trải ra phía trước.`,
          ng: `Bạn đã quyết định xuống nước, nhưng khó ước lượng độ cao so với mặt sông.` }
      ],
      hist: `Cơ trưởng báo với kiểm soát viên “Chúng tôi không thể” và nói: “Chúng tôi sẽ xuống sông Hudson.” Trong các mô phỏng cho cuộc điều tra của NTSB, phi công chỉ về được sân bay nếu quay đầu ngay khoảnh khắc động cơ hỏng. Khi cộng thêm khoảng 35 giây ra quyết định, mọi lần thử đều thất bại.`,
      lesson: `Điều khả thi trên giấy vẫn cần thời gian phản ứng của con người trong thực tế. Hãy phân biệt “thành công trong điều kiện lý tưởng” với “thành công trong điều kiện tôi đang gặp”.`,
      histTl: `“Chúng tôi sẽ xuống sông Hudson”`
    },
    {
      clock: `3:29 chiều`, title: `Lời nhắn đến khoang khách`,
      sit: `Còn khoảng 90 giây nữa chạm nước. Hành khách không biết chuyện gì đang xảy ra. Tiếp viên đang chờ lệnh của cơ trưởng. Còn rất ít thời gian để nói bất cứ điều gì.`,
      rep: [
        { f: `Cơ phó`, t: `Không kịp làm đến bảng kiểm đáp xuống nước.` },
        { f: `Tiếp viên`, t: `Chúng tôi có thể hô khẩu lệnh tư thế chống va chạm theo kiểu ngắn đã tập.` },
        { f: `Một giọng trong đầu`, t: `Nếu giải thích cặn kẽ, hành khách sẽ bình tĩnh.`, why: `Khi căng thẳng cực độ, lời giải thích dài không lọt được vào đầu. Khẩu lệnh ngắn, cụ thể thúc đẩy hành khách và phi hành đoàn đáng tin cậy hơn nhiều.` }
      ],
      inv: `Bạn nhớ lại huấn luyện của tiếp viên. Chỉ một khẩu lệnh là đủ để họ bắt đầu đưa hành khách vào tư thế chống va chạm.`,
      adv: {
        c: `Hành khách có quyền được biết. Hãy giải thích tình hình cẩn thận và trấn an họ.`,
        a: `Từng giây nên dành cho việc lái. Bỏ thông báo đi.`,
        d: `Một khẩu lệnh đã được tập luyện đem lại nhiều hành động nhất với ít lời nhất.`
      },
      flawWhy: `Mối lo của Minerva là đúng. Nhưng trong tình huống cực đoan, lời giải thích dài không lọt được, lại lấy mất thời gian lái.`,
      opt: [
        { l: `Chỉ nói “Chuẩn bị va chạm”`, d: `“Cơ trưởng đây. Chuẩn bị va chạm.” Không nói thêm gì.`,
          ok: `Tiếp viên đồng thanh lặp lại khẩu lệnh: “Cúi đầu! Ở yên tư thế!”`,
          ng: `Một số hành khách hoảng loạn, nhưng đã vào tư thế khi tiếp viên hô khẩu lệnh.` },
        { l: `Giải thích chi tiết tình hình`, d: `Báo họ biết động cơ đã hỏng và máy bay sẽ đáp xuống sông.`,
          ok: `Hành khách đã hiểu. Nhưng khi bạn nói, sự tập trung lái bị sút.`,
          ng: `Lời giải thích kéo dài, và cuộc trao đổi của bạn với cơ phó bị đứt quãng.`,
          tl: `Thông báo cho khoang giải thích tình hình, và sự tập trung lái bị sút` },
        { l: `Không nói gì, chỉ lái`, d: `Dành mọi giây cho việc lái.`,
          ok: `Tiếp viên cảm thấy có gì bất thường và tự đưa hành khách vào tư thế.`,
          ng: `Phần lớn hành khách sẽ chịu va chạm mà không chuẩn bị tư thế.`,
          tl: `Không thông báo. Phần lớn hành khách không chuẩn bị chống va chạm` }
      ],
      hist: `Cơ trưởng chỉ nói: “Cơ trưởng đây. Chuẩn bị va chạm.” Tiếp viên lập tức bắt đầu lặp lại: “Cúi đầu, ở yên tư thế.”`,
      lesson: `Trong tình huống cực đoan, hãy giữ thông điệp ngắn, cụ thể và gắn thẳng với hành động.`,
      histTl: `“Cơ trưởng đây. Chuẩn bị va chạm.”`
    },
    {
      clock: `3:30 chiều`, title: `Tư thế đáp nước`,
      sit: `Mặt sông đang lao tới. Bạn phải chỉnh tốc độ và tư thế. Quá nhanh, máy bay vỡ tan. Quá chậm, máy bay mất lực nâng và rơi. Nếu cánh nghiêng, một cánh sẽ chạm nước trước và máy bay lộn nhào.`,
      rep: [
        { f: `Cơ phó`, t: `Đã hạ cánh tà. Tôi đang đọc tốc độ.` },
        { f: `Hồ sơ huấn luyện`, t: `Hầu như không có trường hợp máy bay chở khách đáp xuống nước thành công.` },
        { f: `Linh cảm`, t: `Chúc mũi xuống để tăng tốc thì máy bay sẽ ổn định hơn.`, why: `Chạm nước khi mũi chúc xuống có thể khiến mũi cắm xuống nước và xé máy bay. Lý tưởng là cánh cân bằng, mũi hơi ngẩng, ở tốc độ thấp nhất mà không mất lực nâng.` }
      ],
      inv: `Bạn kiểm tra tốc độ và tư thế mà cơ phó đang đọc. Vẫn còn một chút dư địa trên tốc độ mất lực nâng.`,
      adv: {
        c: `Cánh cân bằng. Mũi ngẩng một chút, và chậm hết mức có thể.`,
        a: `Trên hết, phải tránh mất lực nâng. Giữ tốc độ.`,
        d: `Tư thế cân bằng kết hợp tốc độ tối thiểu giúp hư hại thân máy bay thấp nhất khi chạm nước.`
      },
      flawWhy: ``,
      opt: [
        { l: `Cánh cân bằng, mũi hơi ngẩng, tốc độ thấp nhất`, d: `Chạm nước cân bằng và chậm hết mức mà không mất lực nâng.`,
          ok: `3:31 chiều, máy bay trượt lên mặt nước. Thân máy bay còn nguyên và đang nổi.`,
          ng: `Va chạm làm hỏng phần đuôi, và nước bắt đầu tràn vào. Dù vậy, máy bay vẫn nổi.` },
        { l: `Chúc mũi và giữ tốc độ`, d: `Đặt việc tránh mất lực nâng lên hàng đầu.`,
          ok: `Máy bay đập xuống nước với cú xóc dữ dội. Hư hại nặng, nhưng vẫn nổi.`,
          ng: `Mũi máy bay cắm xuống nước, và phần trước bị vỡ nặng.`,
          tl: `Máy bay chạm nước quá nhanh và hư hại nặng` },
        { l: `Cho một cánh chạm trước để giảm tốc`, d: `Dùng lực cản của cánh để hãm tốc độ.`,
          ok: `Máy bay xoay mạnh, nhưng nhờ phép màu vẫn nổi.`,
          ng: `Ngay khi một cánh chạm nước, máy bay lộn nhào và vỡ tan.`,
          tl: `Một cánh chạm nước trước, và máy bay lộn nhào` }
      ],
      hist: `Cơ trưởng giữ cánh cân bằng, ngẩng mũi nhẹ và chạm nước ở tốc độ thấp nhất mà không mất lực nâng. Lúc đó là 3:31 chiều, khoảng 208 giây sau khi động cơ hỏng.`,
      lesson: `Khi hai mối nguy (mất lực nâng và va đập) kéo về hai phía ngược nhau, đừng chỉ giảm một. Hãy tìm điểm duy nhất nơi cả hai đều trong giới hạn.`,
      histTl: `Đáp xuống sông Hudson`
    },
    {
      clock: `3:31 chiều`, title: `Nước tràn vào`,
      sit: `Máy bay đang nổi. Nhưng nước đã bắt đầu tràn vào ở phía sau. Sông Hudson mùa đông khoảng 2°C (36°F), và không khí dưới mức đóng băng. Bạn thấy một chiếc phà chở khách đang tiến về phía mình.`,
      rep: [
        { f: `Tiếp viên`, t: `Việc sơ tán đã bắt đầu qua các cửa phía trước và lối thoát trên cánh.` },
        { f: `Cuối khoang`, t: `Nước đang tràn vào quanh các cửa sau.` },
        { f: `Một hành khách`, t: `Mở cửa sau thì mọi người ra nhanh hơn.`, why: `Cửa sau nằm sát mực nước. Mở ra sẽ để nước ồ ạt tràn vào. Thực tế, một cửa sau đã bị mở hé, và nước vào nhanh hơn.` }
      ],
      inv: `Bạn kiểm tra cuối khoang. Mép dưới cửa sau sát mực nước. Mở ra thì ngập sẽ tăng rất nhanh.`,
      adv: {
        c: `Bảo đảm mọi người đã ra hết là trách nhiệm của cơ trưởng.`,
        a: `Càng nhiều lối ra, sơ tán càng nhanh. Mở hết.`,
        d: `Chỉ huy thuyền cứu hộ nâng tỷ lệ sống sót chung nhiều nhất. Cơ trưởng nên ở bên ngoài.`
      },
      flawWhy: `Ares chỉ tính thời gian sơ tán theo số lối ra. Ông không thấy cửa sau sát mực nước, và mở ra sẽ làm ngập nhanh hơn.`,
      opt: [
        { l: `Sơ tán phía trước và qua cánh, kiểm khoang cuối`, d: `Giữ cửa sau đóng. Tận mắt xác nhận mọi người đã ra hết, rồi rời máy bay cuối cùng.`,
          ok: `Cơ trưởng đi hai lượt khắp khoang ngập nước để chắc không còn ai, rồi rời máy bay cuối cùng. Cả 155 hành khách và phi hành đoàn được cứu.`,
          ng: `Một số người bị hạ thân nhiệt. Nhưng mọi người đều được cứu.` },
        { l: `Ra trước để chỉ huy thuyền cứu hộ`, d: `Chỉ huy toàn bộ hiện trường từ bên ngoài.`,
          ok: `Cứu hộ diễn ra suôn sẻ. Nhưng không ai kiểm tra lần cuối xem mọi người đã ra hết chưa.`,
          ng: `Một hành khách không thể di chuyển bị bỏ lại ở cuối khoang.`,
          tl: `Cơ trưởng ra trước, và không ai kiểm tra lần cuối trong khoang` },
        { l: `Mở cả cửa sau và giục mọi người ra`, d: `Nhiều lối ra hơn, để mọi người thoát sớm dù chỉ một giây.`,
          ok: `Sơ tán nhanh hơn, nhưng ngập cũng nhanh hơn.`,
          ng: `Nước ào vào qua cửa sau, và cuối khoang ngập đến ngang ngực.`,
          tl: `Cửa sau bị mở, và khoang ngập rất nhanh` }
      ],
      hist: `Cơ trưởng cho sơ tán qua các cửa phía trước và trên cánh. Ông đi hai lượt khắp khoang ngập nước để chắc không còn ai, rồi rời máy bay cuối cùng. Một hành khách mở hé một cửa sau, làm ngập nhanh hơn. Phà chở khách và các tàu thuyền khác lần lượt lao đến, và cả 155 người được cứu.`,
      lesson: `Đừng lơi cảnh giác ở bước cuối của khủng hoảng. Trách nhiệm của bạn kéo dài đến khi xác nhận mọi người đã an toàn.`,
      histTl: `Cả 155 người được cứu. “Phép màu trên sông Hudson”`
    }
  ]
};
