window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.qf32 = {
  title: `Chuyến bay Qantas 32`,
  sub: `Gã khổng lồ bị thương và 469 con người`,
  year: `Tháng 11 năm 2010`,
  place: `Buồng lái chuyến bay Qantas 32 (Airbus A380)`,
  role: `Cơ trưởng`,
  roleNote: `Ở vị trí của Cơ trưởng Richard de Crespigny`,
  meters: [`Dự phòng của máy bay`, `Phối hợp trong buồng lái`, `An toàn và bình tĩnh của hành khách`],
  intro: [
    `Sáng ngày 4 tháng 11 năm 2010. Sân bay Changi, Singapore.`,
    `Chuyến bay Qantas 32, bay từ London đến Sydney, cất cánh từ Singapore. Máy bay là Airbus A380, máy bay chở khách phản lực lớn nhất thế giới.`,
    `Trên máy bay có 469 hành khách và phi hành đoàn. Trong buồng lái có năm phi công, gồm cả các cơ trưởng đi cùng để kiểm tra định kỳ.`,
    `Bạn là cơ trưởng. Vài phút sau khi bắt đầu lấy độ cao, hai tiếng nổ lớn vang lên từ phía cánh trái.`
  ],
  endings: [
    { title: `Cả 469 người an toàn`, text: `Mọi hành khách và phi hành đoàn đều tự bước ra khỏi máy bay. Từng quyết định bình tĩnh đã đưa gã khổng lồ bị thương trở về mặt đất.` },
    { title: `Cú hạ cánh chật vật`, text: `Mọi sinh mạng đều được cứu. Nhưng sự do dự đã bào mòn dự phòng, và tình hình suýt vượt quá điểm không thể quay lại.` },
    { title: `Không còn dự phòng`, text: `Qua từng quyết định, bạn đã dùng hết dự phòng còn lại. Máy bay và hành khách rơi vào bờ vực thảm họa.` }
  ],
  epilogue: `Trong lịch sử, chuyến bay 32 quay về sân bay Changi khoảng hai giờ sau khi cất cánh, và cả 469 hành khách cùng phi hành đoàn đều an toàn. Cục An toàn Giao thông Úc (ATSB) kết luận rằng một ống dẫn dầu mỏng bên trong động cơ có thành quá mỏng do lỗi chế tạo, và đã bị nứt. Dầu rò rỉ bốc cháy, một đĩa tua-bin vỡ tung và văng ra khỏi động cơ. Qantas tạm thời cho đội bay A380 ngừng hoạt động, và hãng sản xuất động cơ Rolls-Royce kiểm tra các động cơ cùng loại và thay thế linh kiện.`,
  turns: [
    {
      clock: `Khoảng 4 phút sau khi cất cánh`,
      title: `Hai tiếng nổ`,
      sit: `Khi đang lấy độ cao qua khoảng 7.000 feet, hai tiếng nổ lớn vang lên từ phía cánh trái. Cảnh báo cho động cơ số 2 (động cơ phía trong của cánh trái) bật lên, và các cảnh báo khác bắt đầu lần lượt xuất hiện trên màn hình buồng lái. Máy bay vẫn đang bay bình thường. Nó vẫn còn đủ nhiên liệu để đến Sydney.`,
      rep: [
        { f: `Cơ phó`, t: `Động cơ số 2 đã hỏng. Cảnh báo thủy lực, điện và nhiên liệu đang lần lượt hiện lên.` },
        { f: `Tiếp viên`, t: `Một hành khách ngồi cạnh cửa sổ bên trái nói trên cánh có một lỗ thủng và có thứ gì đó đang phun ra.` },
        { f: `Quy tắc chung trong sổ tay vận hành`, t: `A380 được thiết kế để bay an toàn với ba động cơ còn lại khi mất một động cơ. Làm xong quy trình hỏng động cơ là có thể quay về hạ cánh ngay.`, why: `Mảnh vỡ từ động cơ đã xuyên thủng cánh trái và làm hỏng các thùng nhiên liệu, hệ thống thủy lực và dây điện. Thiệt hại lớn hơn nhiều so với một động cơ.` }
      ],
      inv: `Bạn cử một thành viên tổ bay ra khoang khách nhìn cánh trái qua cửa sổ. Trên mặt cánh có một lỗ thủng, và thứ gì đó trông như nhiên liệu đang tuôn ra. Thiệt hại không chỉ ở động cơ.`,
      adv: {
        c: `Máy bay vẫn ổn định. Hãy giữ độ cao, bay vòng, và để mọi người xác định cái gì đã hỏng.`,
        a: `Nếu chỉ hỏng một động cơ, tốt nhất là quay thẳng về hạ cánh. Càng ở lâu trên không, nguy hiểm càng lớn.`,
        d: `Trọng lượng hạ cánh vượt xa giới hạn. Theo con số, bước đầu an toàn nhất là xả nhiên liệu để giảm trọng lượng.`
      },
      flawWhy: `Ares giả định rằng “chỉ có một động cơ hỏng”. Thực tế cánh, nhiên liệu, thủy lực và điện đều bị hư hại. Hạ cánh mà chưa biết cái gì còn hoạt động, cái gì không, là nguy hiểm.`,
      opt: [
        { l: `Quay về và hạ cánh ngay`, d: `Quay đầu, trở về sân bay Changi và hạ cánh luôn.`,
          ok: `Máy bay hướng về đường băng. Nhưng việc tiếp cận diễn ra khi chưa biết cái gì đã ngừng hoạt động, và buồng lái phải dò dẫm suốt.`,
          ng: `Giữa chừng tiếp cận, tổ bay nhận ra họ đã trông cậy vào những thiết bị không còn hoạt động. Họ phải bay vọt lên, và mất thêm dự phòng.`,
          tl: `Tổ bay quay về mà chưa kiểm tra hư hại và tiếp cận khi mù mờ về tình trạng máy bay.` },
        { l: `Giữ độ cao, bay chờ và kiểm tra hư hại`, d: `Ngừng lấy độ cao, bay bằng và báo cho kiểm soát không lưu có tình huống khẩn. Bay vòng chờ gần sân bay và xử lý từng cảnh báo một.`,
          ok: `Kiểm soát không lưu dành riêng một vùng trời cho bạn bay chờ. Có thời gian trong tay, buồng lái chia vai và bắt đầu xử lý cảnh báo.`,
          ng: `Bạn vào vòng chờ, nhưng cảnh báo cứ tăng thêm. Nhiên liệu đang rò rỉ, thời gian của bạn có hạn.` },
        { l: `Xả nhiên liệu trước, tính sau`, d: `Ưu tiên hàng đầu là giảm trọng lượng hạ cánh và bắt đầu xả nhiên liệu.`,
          ok: `Đã xả được một phần nhiên liệu. Nhưng việc nắm toàn cảnh hư hại bị chậm lại.`,
          ng: `Hệ thống nhiên liệu cũng bị hỏng, và việc xả không diễn ra như kế hoạch. Bạn mất thời gian.`,
          tl: `Tổ bay bắt đầu xả nhiên liệu trước khi kiểm tra hư hại và mất thời gian.` }
      ],
      hist: `Cơ trưởng de Crespigny ngừng lấy độ cao, bay bằng và phát “PAN PAN” (tín hiệu khẩn cấp thấp hơn một bậc so với tín hiệu cấp cứu) cho kiểm soát không lưu. Máy bay vào vòng chờ gần Singapore, và năm phi công chia vai để xác định mức hư hại.`,
      lesson: `Báo cáo đầu tiên thường chỉ cho thấy một phần thiệt hại. Nếu còn thời gian để hành động, hãy nhìn toàn cảnh trước.`,
      histTl: `Bay bằng và bắt đầu kiểm tra hư hại trong vòng chờ`
    },
    {
      clock: `Khoảng 10 phút sau khi cất cánh`,
      title: `Cảnh báo không dứt`,
      sit: `Các danh mục kiểm tra liên tục hiện lên trên màn hình buồng lái (ECAM). Có đến hàng chục mục. Rò rỉ nhiên liệu, mất một hệ thống thủy lực, hệ thống điện hỏng một phần, trục trặc phanh và càng đáp. Cơ phó đọc to và xử lý từng mục một. Có vẻ phải mất rất lâu mới làm xong hết.`,
      rep: [
        { f: `Cơ phó`, t: `Tôi vừa xử lý xong một danh mục thì cái mới lại hiện ra. Chưa thấy điểm kết thúc.` },
        { f: `Tiếp viên trưởng`, t: `Hành khách đang bình tĩnh. Nhưng những người nhìn thấy cánh qua cửa sổ thì lo lắng.` },
        { f: `Cảnh báo lệch nhiên liệu`, t: `Nhiên liệu bên trái và bên phải không cân bằng. Để khắc phục, hãy chuyển nhiên liệu từ cánh phải sang cánh trái.`, why: `Các thùng ở cánh trái đã bị thủng và đang rò rỉ. Bơm nhiên liệu sang bên bị rò có thể khiến mất thêm nhiều hơn. Màn hình và quy trình phải được đối chiếu với tình trạng thực của máy bay.` }
      ],
      inv: `Bạn kiểm tra tốc độ tụt của đồng hồ nhiên liệu. Bên trái rõ ràng giảm nhanh hơn. Lời giải thích tự nhiên nhất cho sự lệch là cánh trái đang rò rỉ.`,
      adv: {
        c: `Không thể bỏ qua quy trình. Hãy xử lý cẩn thận từng mục và cùng nhau xác nhận.`,
        a: `Không thể chờ xong hết tất cả. Nên kiểm tra trước những thứ cần cho việc hạ cánh.`,
        d: `Để lệch thì trọng tâm sẽ dịch. Nước đi tốt nhất là chuyển nhiên liệu theo màn hình và đưa độ lệch về bằng không.`
      },
      flawWhy: `Laplace chỉ tối ưu cho “độ lệch bằng không”. Ông bỏ qua một sự thật màn hình không hiển thị: nhiên liệu đang rò từ cánh trái.`,
      opt: [
        { l: `Chuyển nhiên liệu theo màn hình để cân bằng`, d: `Để bảo vệ trọng tâm, bơm nhiên liệu từ cánh phải sang cánh trái.`,
          ok: `Độ lệch giảm bớt. Nhưng chỗ rò ở cánh trái lớn lên, và lượng nhiên liệu còn lại trở thành mối lo.`,
          ng: `Nhiên liệu bạn bơm sang tuôn ra qua lỗ thủng ở cánh trái. Độ lệch còn tệ hơn.`,
          tl: `Tổ bay bơm nhiên liệu vào cánh trái đang rò và mất thêm nhiên liệu.` },
        { l: `Xử lý mọi danh mục theo thứ tự hiển thị`, d: `Không bỏ qua gì. Thực hiện lần lượt chỉ dẫn trên màn hình và xác nhận từng mục.`,
          ok: `Sau một thời gian dài, mọi danh mục đã xong. Quy trình được tuân thủ, nhưng tổ bay vẫn chưa có toàn cảnh về máy bay.`,
          ng: `Công việc tiến triển, nhưng số cảnh báo khổng lồ khiến buồng lái mệt rã rời.` },
        { l: `Vẫn làm danh mục, cử người khác dựng toàn cảnh`, d: `Giao danh mục cho cơ phó. Một phi công khác lập bảng “cái gì còn hoạt động, cái gì không” và kiểm tra trước những mục quan trọng cho hạ cánh.`,
          ok: `Song song với các danh mục, toàn cảnh máy bay bắt đầu hiện ra. Thông tin cần để lập kế hoạch hạ cánh dần hội đủ.`,
          ng: `Chia vai làm phát sinh thêm việc kiểm tra. Dù vậy, toàn cảnh cũng dần hiện rõ.`,
          tl: `Tổ bay bắt đầu lập danh sách hệ thống còn hoạt động trong khi vẫn xử lý cảnh báo.` }
      ],
      hist: `Tổ bay xử lý lần lượt từng danh mục hiển thị. Nghe nói làm xong tất cả mất khoảng 50 phút. Các cơ trưởng đi cùng để kiểm tra cũng giúp bằng cách chia nhau việc kiểm tra và tính toán.`,
      lesson: `Trung thành với quy trình là một thế mạnh. Nhưng khi quy trình quá nhiều, giao cho ai đó việc riêng là theo dõi toàn cảnh sẽ giúp bạn sớm có được những sự thật cần thiết.`,
      histTl: `Xử lý lần lượt hàng chục danh mục kiểm tra`
    },
    {
      clock: `Khoảng 1 giờ sau khi cất cánh`,
      title: `Đếm những gì còn lại`,
      sit: `Các danh mục gần xong. Nhưng danh sách những thứ hỏng dài đến mức không ai hình dung được máy bay này sẽ hành xử ra sao. Một hệ thống thủy lực, một phần hệ thống điện và một số phanh đã mất. Một phần càng đáp sẽ phải hạ bằng trọng lực. Nhiên liệu vẫn đang rò từ cánh trái.`,
      rep: [
        { f: `Cơ phó`, t: `Chúng ta còn ba động cơ. Nhưng số 1 và số 4 cũng không phản ứng đầy đủ với một số điều khiển.` },
        { f: `Kiểm soát không lưu`, t: `Anh cứ bay chờ bao lâu tùy cần. Báo cho chúng tôi khi sẵn sàng hạ cánh.` },
        { f: `Danh sách hỏng hóc`, t: `Quá nhiều hệ thống đã hỏng. Gần như không có cơ hội điều khiển máy bay này cho đàng hoàng trong tình trạng này.`, why: `Đếm những thứ hỏng khiến máy bay trông như không bay nổi. Nhưng đếm những thứ còn lại cho thấy mọi thứ cần để lái nó vẫn còn đó.` }
      ],
      inv: `Bạn cho tổ bay ghi lại mọi hệ thống còn hoạt động. Các động cơ còn chạy, hệ thống thủy lực còn lại, các điều khiển bay cần để lái, một số phanh. Gần như mọi thứ cần để bay và hạ cánh đều còn.`,
      adv: {
        c: `Hỏng nhiều quá. Đừng vội. Cứ tiếp tục bay chờ và trao đổi kỹ với các kỹ sư dưới đất.`,
        a: `Mỗi phút chờ đợi, thêm nhiên liệu rò mất. Máy bay vẫn đang bay, cứ đi hạ cánh thôi.`,
        d: `Đếm các hệ thống còn lại, phần lớn những gì cần để bay vẫn nguyên vẹn. Đáng để xác nhận điều đó ngay trên không.`
      },
      flawWhy: `Minerva bị chi phối bởi số lượng thứ đã hỏng. Bà đánh giá thấp cái giá của việc chờ đợi: nhiên liệu vẫn rò và tổ bay ngày càng mệt.`,
      opt: [
        { l: `Tiếp tục bay chờ và hỏi ý kiến kỹ sư dưới đất`, d: `Kiểm tra ảnh hưởng của từng hỏng hóc với mặt đất trước khi nghĩ đến hạ cánh.`,
          ok: `Các cuộc trao đổi đưa ra vài thông tin hữu ích. Nhưng nhiên liệu vẫn giảm, và buồng lái mệt hơn.`,
          ng: `Càng trao đổi, lo ngại càng chồng chất. Quyết định chỉ càng xa vời.`,
          tl: `Tổ bay bay chờ quá lâu và mất dự phòng vì rò nhiên liệu và mệt mỏi.` },
        { l: `Tính lại từ thứ còn chạy, thử điều khiển trên không`, d: `Đổi cách nghĩ và dựng lại máy bay từ những hệ thống còn hoạt động. Trước khi hạ cánh, đặt cấu hình như hạ cánh ở độ cao an toàn và thử khả năng điều khiển.`,
          ok: `Máy bay nặng và phản ứng chậm, nhưng phép thử chứng minh nó lái được. Trong buồng lái hình thành niềm tin rằng bạn có thể hạ cánh nó.`,
          ng: `Phép thử cho thấy máy bay phản ứng còn chậm hơn bạn nghĩ. Dù vậy, đã rõ bạn có thể làm được gì.` },
        { l: `Bỏ phép thử và vào tiếp cận ngay`, d: `Tin vào phần lái tự động còn lại và hướng ra đường băng ngay.`,
          ok: `Việc tiếp cận bắt đầu. Nhưng phải đến độ cao thấp bạn mới nhận ra máy bay phản ứng chậm đến thế nào.`,
          ng: `Giữa chừng tiếp cận, khả năng điều khiển kém làm bạn bất ngờ, và bạn phải bay vọt lên.`,
          tl: `Tổ bay tiếp cận mà không thử điều khiển và đến độ cao thấp mới biết máy bay phản ứng chậm ra sao.` }
      ],
      hist: `Sau này Cơ trưởng de Crespigny nói ông đã đổi cách nghĩ. Ông thôi đếm những thứ hỏng và bắt đầu đếm những thứ còn lại. Ông nói rằng nếu chỉ nhìn những gì còn hoạt động, nó chẳng khác gì lái một chiếc Cessna nhỏ. Trước khi hạ cánh, tổ bay đặt cấu hình hạ cánh khi còn ở trên cao và thử khả năng điều khiển.`,
      lesson: `Danh sách những gì đã mất có thể làm bạn đông cứng. Hãy đếm những gì còn lại, và các nước đi khả dĩ sẽ hiện ra.`,
      histTl: `Đếm lại các hệ thống còn chạy và thử điều khiển trên không`
    },
    {
      clock: `Khoảng 1 giờ 30 phút sau khi cất cánh`,
      title: `Quá nặng`,
      sit: `Máy bay vẫn còn phần lớn số nhiên liệu cần để đến Sydney, và nặng hơn trọng lượng hạ cánh tối đa khoảng 50 tấn. Phép tính tính năng hạ cánh cho thấy ngay cả trên đường băng dài nhất ở Changi, dài khoảng 4.000 m, khoảng dư để dừng chỉ chừng 100 m. Tốc độ chạm đất sẽ nhanh hơn bình thường rất nhiều.`,
      rep: [
        { f: `Tính toán tính năng`, t: `Trên giấy thì ta dừng được. Nhưng khoảng dư chỉ chừng 100 m. Một số hỏng hóc không thể đưa đầy đủ vào phép tính.` },
        { f: `Kiểm soát không lưu`, t: `Đường băng 20C đã được dọn trống chờ anh. Đội cứu hỏa sẽ túc trực cạnh đường băng.` },
        { f: `Ước tính nhiên liệu`, t: `Nếu bay vòng thêm vài giờ để đốt nhiên liệu, ta có thể giảm xuống trọng lượng cho phép. Như thế an toàn hơn.`, why: `Nhiên liệu vẫn rò từ cánh trái, và độ lệch giữa hai bên ngày càng lớn. Có thể thêm hệ thống hỏng. Bay tiếp nhiều giờ có những mối nguy riêng, tách biệt với vấn đề trọng lượng.` }
      ],
      inv: `Bạn kiểm tra đồng hồ nhiên liệu thay đổi ra sao. Chỗ rò ở cánh trái vẫn tiếp diễn, và độ lệch cứ tăng. Bay vòng nhiều giờ sẽ rất khó.`,
      adv: {
        c: `Hãy hạ cánh khi con số còn cho ta khoảng dư. Càng chờ lâu, càng khó đoán tình trạng máy bay.`,
        a: `Giảm tốc thì quãng dừng ngắn lại. Phần còn lại ta bù bằng tay nghề.`,
        d: `Ở trong giới hạn trọng lượng hạ cánh tối đa là con đường chắc chắn nhất. Vài giờ nữa, con số sẽ nằm trong giới hạn.`
      },
      flawWhy: `Laplace chỉ cố đạt một con số: giới hạn trọng lượng. Ông không tính đến nguy cơ nhiên liệu tiếp tục rò và thêm hệ thống hỏng trong khi máy bay bay vòng.`,
      opt: [
        { l: `Hạ cánh quá tải trên đường băng dài nhất`, d: `Tiếp cận nhanh, nặng hơn giới hạn khoảng 50 tấn. Dùng phanh hết mức để dừng.`,
          ok: `Máy bay chạm đất nhanh hơn bình thường rất nhiều. Phanh hết cỡ, nó dừng lại khi đường băng còn dư khoảng 150 m.`,
          ng: `Cú chạm đất mạnh, và phanh nóng đến cực hạn. Dù vậy, máy bay đã dừng trên đường băng.` },
        { l: `Bay vòng nhiều giờ để đốt đến trọng lượng cho phép`, d: `Chỉ hạ cánh khi trọng lượng đã trong giới hạn.`,
          ok: `Trọng lượng đã giảm. Nhưng trong lúc bay vòng, độ lệch nhiên liệu lớn dần, và tổ bay gần đến giới hạn sức lực.`,
          ng: `Một cảnh báo mới bật lên khi đang bay vòng. Với lượng nhiên liệu rò mất, khoảng dư của bạn thực ra còn co lại.`,
          tl: `Tổ bay bay vòng nhiều giờ để đạt giới hạn trọng lượng và mất dự phòng vì rò rỉ và mệt mỏi.` },
        { l: `Tiếp cận chậm hơn tốc độ đã tính`, d: `Giảm tốc để rút ngắn quãng dừng.`,
          ok: `Máy bay đã dừng. Nhưng khi tiếp cận, cảnh báo thất tốc suýt kêu.`,
          ng: `Tốc độ quá chậm, máy bay sụt xuống, và cú chạm đất mạnh làm hỏng càng đáp.`,
          tl: `Tổ bay tiếp cận quá chậm và suýt thất tốc.` }
      ],
      hist: `Tổ bay chọn hạ cánh quá tải. Máy bay chạm đường băng 20C nhanh hơn bình thường rất nhiều và dừng lại khi còn dư khoảng 150 m đường băng. Lúc đó là khoảng hai giờ sau khi cất cánh.`,
      lesson: `Những con số trong quy định là kim chỉ nam giữ an toàn trong ngày bình thường. Trong tình huống khẩn cấp, hãy cân mối nguy của việc chờ để đúng quy định với mối nguy của việc hành động vượt quá nó.`,
      histTl: `Hạ cánh trên đường băng dài nhất, quá tải khoảng 50 tấn`
    },
    {
      clock: `Ngay sau khi hạ cánh`,
      title: `Động cơ không chịu tắt`,
      sit: `Máy bay đã dừng. Nhưng động cơ số 1 (động cơ phía ngoài của cánh trái) vẫn chạy dù đã ra lệnh tắt. Nhiên liệu đang rò từ cánh trái, và phanh cực kỳ nóng. Một số lốp đã nổ. Xe cứu hỏa bao quanh máy bay. Trong khoang có 440 hành khách.`,
      rep: [
        { f: `Đội cứu hỏa`, t: `Nhiên liệu rò từ cánh trái. Chúng tôi lo nhiệt từ phanh. Chúng tôi bắt đầu làm mát bằng bọt.` },
        { f: `Tiếp viên trưởng`, t: `Hành khách đang bình tĩnh. Riêng việc dùng cầu trượt thoát hiểm cũng có thể làm người ta bị thương.` },
        { f: `Một hành khách`, t: `Trước khi lửa bùng lên, mọi người nên trượt xuống qua tất cả các cửa cùng lúc.`, why: `Bên trái là nhiên liệu đang rò và động cơ số 1 vẫn đang chạy. Bung cầu trượt ở đó sẽ đưa hành khách vào ngay giữa vùng nguy hiểm. Sơ tán bằng cầu trượt bản thân nó cũng dễ gây thương tích.` }
      ],
      inv: `Bạn liên lạc với đội cứu hỏa để nắm tình hình. Đến giờ chưa có lửa. Nhiên liệu rò và động cơ số 1 đều ở bên trái. Có thể đưa thang đến một cửa bên phải.`,
      adv: {
        c: `Không có lửa. Giữ hành khách trên máy bay và đưa họ xuống bằng thang bên phải là cách ít thương tích nhất.`,
        a: `Nhiên liệu và phanh nóng ngay đó. Nên đưa mọi người ra qua mọi cửa. Từng giây đều quý.`,
        d: `Nếu mọi người chờ trên máy bay đến khi động cơ dừng, khả năng xảy ra tai nạn bên ngoài là thấp nhất.`
      },
      flawWhy: `Ares chỉ nhìn tốc độ. Ông bỏ sót rằng cầu trượt bên trái sẽ đưa người ta xuống ngay cạnh nhiên liệu rò và động cơ đang chạy, và chính cầu trượt cũng gây thương tích.`,
      opt: [
        { l: `Sơ tán bằng cầu trượt ở mọi cửa`, d: `Đưa mọi người ra khỏi máy bay nhanh nhất có thể, trước khi lửa bùng lên.`,
          ok: `Mọi người ra hết trong thời gian ngắn. Nhưng hành khách bên trái chạy qua chỗ nhiên liệu, và một số bị thương trên cầu trượt.`,
          ng: `Nhiều người bị thương trên cầu trượt. Bên trái, hành khách đáp xuống ngay cạnh nhiên liệu đang rò.`,
          tl: `Hành khách sơ tán bằng cầu trượt ở mọi cửa, và một số bị thương.` },
        { l: `Giữ khách trên máy bay, rồi cho xuống thang bên phải`, d: `Không dùng cầu trượt. Trong khi cứu hỏa túc trực, đưa thang đến một cửa bên phải, xa chỗ rò, rồi cho hành khách xuống. Liên tục thông báo cho họ tình hình.`,
          ok: `Hành khách đi xuống thang bên phải và đi xe buýt về nhà ga. Cả 469 người đều an toàn.`,
          ng: `Chuẩn bị thang mất thời gian, hành khách phải chờ rất lâu trên máy bay. Lo lắng lan ra, nhưng không ai bị thương.` },
        { l: `Bắt mọi người chờ đến khi động cơ số 1 dừng`, d: `Không ai rời máy bay cho đến khi nguồn nguy hiểm không còn.`,
          ok: `Mối nguy đã được tránh. Nhưng hành khách phải chờ rất lâu trong khoang chật hẹp đến khi động cơ dừng.`,
          ng: `Trong lúc chờ, nỗi sợ về nhiên liệu rò và phanh nóng lan khắp khoang.`,
          tl: `Hành khách bị giữ trên máy bay nhiều giờ cho đến khi động cơ số 1 dừng.` }
      ],
      hist: `Cơ trưởng de Crespigny quyết định không sơ tán khẩn cấp bằng cầu trượt. Hành khách rời máy bay bằng thang đặt ở bên phải. Nghe nói họ bắt đầu xuống khoảng một giờ sau khi hạ cánh. Lệnh tắt không tới được động cơ số 1, và nó chỉ dừng hẳn nhiều giờ sau khi hạ cánh, sau khi đội cứu hỏa phun vào đó một lượng nước và bọt khổng lồ.`,
      lesson: `“Thoát ra cho nhanh” không phải lúc nào cũng là lựa chọn an toàn nhất. Hãy so sánh nơi đang nguy hiểm với mối nguy của chính việc thoát ra.`,
      histTl: `Mọi người rời máy bay bằng thang bên phải, không dùng cầu trượt`
    }
  ]
};
