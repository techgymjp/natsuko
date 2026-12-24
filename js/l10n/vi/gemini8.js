window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.gemini8 = {
  title: `Gemini 8`,
  sub: `Vòng quay không chịu dừng`,
  year: `Tháng 3 năm 1966`,
  place: `Quỹ đạo Trái Đất, trên tàu Gemini 8`,
  role: `Chỉ huy trưởng tàu Gemini 8`,
  roleNote: `Ở vị trí của Neil Armstrong (cùng David Scott trên tàu)`,
  meters: [`An toàn phi hành đoàn`, `Kiểm soát con tàu`, `Kết quả sứ mệnh`],
  intro: [
    `Tháng 3 năm 1966. Trên con đường tiến tới các chuyến đổ bộ Mặt Trăng của chương trình Apollo, Hoa Kỳ đang thử nghiệm những kỹ thuật mới bằng tàu vũ trụ Gemini hai chỗ ngồi.`,
    `Để tới được Mặt Trăng, hai tàu vũ trụ phải nối lại với nhau trong không gian. Việc này gọi là ghép nối. Chưa ai từng làm được.`,
    `Ngày 16 tháng 3, phương tiện mục tiêu không người lái Agena được phóng trước. Khoảng 1 giờ 40 phút sau, Gemini 8 bay theo nó lên quỹ đạo.`,
    `Bạn là Chỉ huy trưởng Neil Armstrong. Ngồi ghế bên cạnh là phi công của bạn, David Scott.`
  ],
  endings: [
    { title: `Cả hai trở về`, text: `Con tàu đã ngừng quay, và hai người an toàn chờ cứu hộ trên biển. Sứ mệnh kết thúc sớm, nhưng bạn không bao giờ đặt sai thứ tự ưu tiên.` },
    { title: `Về được, trong gang tấc`, text: `Cả hai đã trở về. Nhưng sự chậm trễ và do dự đã hết lần này đến lần khác đẩy các bạn đến sát giới hạn.` },
    { title: `Vẫn đang quay`, text: `Cách làm ngừng vòng quay đã đến quá muộn.` }
  ],
  epilogue: `Trong lịch sử, Armstrong và Scott đã trở về an toàn. Gemini 8 thực hiện cuộc ghép nối đầu tiên trong không gian, nhưng chuyến bay dự kiến ba ngày bị rút ngắn sau khoảng 10 giờ 40 phút. Nguyên nhân sự cố được cho là chập điện trong hệ thống của động cơ đẩy số 8. Ba năm sau, Armstrong đặt chân lên Mặt Trăng với tư cách chỉ huy Apollo 11. Scott sau đó bay trên Apollo 9 và Apollo 15.`,
  turns: [
    {
      clock: `16 tháng 3, khoảng 6 giờ sau khi phóng`,
      title: `Cuộc ghép nối đầu tiên`,
      sit: `Gemini 8 đã đuổi kịp phương tiện mục tiêu không người lái Agena đang ở sẵn trên quỹ đạo. Chỉ còn cách một quãng ngắn. Chưa từng có hai tàu vũ trụ nào ghép nối trong không gian. Mặt đất đã cho phép bạn ghép nối. Sau đó trong chuyến bay, Scott dự kiến sẽ đi bộ ngoài không gian.`,
      rep: [
        { f: `Trạng thái Agena`, t: `Agena đang giữ tư thế ổn định. Kiểm tra từ mặt đất không phát hiện vấn đề lớn nào.` },
        { f: `Kế hoạch bay`, t: `Ghép nối chậm rãi. Va mạnh có thể làm hỏng vòng ghép nối.` },
        { f: `Sĩ quan nhiên liệu`, t: `Nhiên liệu OAMS còn rất nhiều. Nếu tiếp cận nhanh để tiết kiệm thời gian, phần còn lại của lịch trình sẽ dễ thở hơn.`, why: `Tiếp cận nhanh có thể làm hỏng vòng ghép nối hoặc khiến con tàu bị lệch vị trí khi va chạm. Nhiên liệu dư là để dành cho tình huống bất ngờ. Thực tế, sự cố xảy ra sau đó đã ngốn rất nhiều nhiên liệu OAMS.` }
      ],
      inv: `Bạn bay song song với Agena và kiểm tra nó. Vòng ghép nối không hư hại, tư thế ổn định. Tiếp cận chậm chắc sẽ ổn.`,
      adv: {
        c: `Đây là lần đầu tiên trong lịch sử. Hôm nay ta có thể dừng ở việc bay song song và để việc ghép nối cho dịp khác.`,
        a: `Không thể phí nhiên liệu hay thời gian. Lao thẳng vào ghép nối đi. Lịch trình rất sít sao.`,
        d: `Kiểm tra trước rồi ghép nối chậm là cách cân bằng tốt nhất giữa tỷ lệ thành công và lượng nhiên liệu tiêu thụ.`
      },
      flawWhy: `Ares chỉ nhìn vào lịch trình trước mắt. Vội vàng trong lần ghép nối đầu tiên có nguy cơ làm hỏng vòng ghép nối và đốt mất nhiên liệu mà bạn có thể cần khi khẩn cấp.`,
      opt: [
        { l: `Bay song song kiểm tra, rồi ghép nối chậm`, d: `Dành chút thời gian ở gần Agena để kiểm tra tình trạng và tư thế. Sau đó tiếp cận từ từ và ghép nối.`,
          ok: `Mũi tàu trượt vào vòng ghép nối của Agena, và hai phương tiện khóa chặt vào nhau. Đó là cuộc ghép nối đầu tiên trong không gian. Trung tâm Điều khiển vỡ òa tiếng reo hò.`,
          ng: `Ghép nối thành công. Nhưng việc căn chỉnh mất nhiều thời gian hơn bạn tưởng.` },
        { l: `Ghép nối ngay để tiết kiệm thời gian`, d: `Kiểm tra ở mức tối thiểu rồi lao thẳng vào.`,
          ok: `Bạn đã ghép nối được. Nhưng cú va khá mạnh, và bạn lo cho vòng ghép nối.`,
          ng: `Bạn lao vào quá nhanh và bị bật ra khỏi vòng ghép nối. Phải tốn nhiên liệu để trở lại vị trí.`,
          tl: `Ghép nối vội vàng không kiểm tra làm hỏng vòng ghép nối và phí nhiên liệu.` },
        { l: `Bỏ ghép nối, chỉ tập bay song song`, d: `Đừng gượng ép trong lần thử đầu tiên. Chỉ thử bay đội hình.`,
          ok: `Bạn bay song song an toàn. Nhưng mục tiêu lớn nhất là ghép nối đã không đạt được.`,
          ng: `Chuyến bay kết thúc chỉ với bay đội hình, và mặt đất lo bị chậm tiến độ.`,
          tl: `Việc ghép nối bị bỏ qua, và lần nối đầu tiên giữa các tàu vũ trụ trong không gian bị hoãn lại.` }
      ],
      hist: `Armstrong bay song song với Agena một lúc để kiểm tra nó. Khoảng sáu tiếng rưỡi sau khi phóng, anh tiếp cận từ từ và ghép nối. Đó là lần đầu tiên hai tàu vũ trụ ghép nối trong không gian.`,
      lesson: `Việc càng mới, bạn càng phải nghi ngờ những lý do để vội vàng. Khoản dự phòng bạn giữ lại về sau quan trọng hơn mấy phút tiết kiệm được.`,
      histTl: `Thực hiện cuộc ghép nối đầu tiên trong không gian`
    },
    {
      clock: `Khoảng 30 phút sau khi ghép nối`,
      title: `Con tàu bắt đầu xoay`,
      sit: `Vẫn đang ghép với Agena, con tàu từ từ bắt đầu lăn. Bạn mất liên lạc với các trạm mặt đất. Khi bạn dùng OAMS (Hệ thống điều động và tư thế quỹ đạo) để chỉnh lại, một lúc sau nó lại lăn. Sau khi ghép nối, mặt đất đã dặn đại ý: “Nếu hệ điều khiển của Agena trục trặc, hãy tắt nó và bay bằng Gemini.”`,
      rep: [
        { f: `Đồng hồ tư thế`, t: `Cứ dừng được thì vòng lăn lại quay trở lại. Nó đang nhanh dần lên.` },
        { f: `Liên lạc`, t: `Bạn đang ngoài tầm liên lạc với mặt đất. Không thể xin ý kiến cho tới khi bay qua trạm tiếp theo.` },
        { f: `Ấn tượng ban đầu`, t: `Hệ thống lệnh của Agena đã loạn. Không tách ra ngay thì nó sẽ quật cả con tàu.`, why: `Lúc này chưa có bằng chứng nào cho thấy Agena là nguyên nhân. Nguyên nhân thật là một động cơ đẩy trên Gemini. Vội tách ra khi đang quay mà chưa rõ nguyên nhân còn có nguy cơ khiến hai phương tiện va nhau.` }
      ],
      inv: `Bạn xem màn hình trạng thái của Agena. Không có dấu hiệu rõ ràng nào cho thấy Agena đang phản ứng với lệnh. Bạn vẫn chưa biết phương tiện nào gây ra chuyện.`,
      adv: {
        c: `Trước hết làm đúng như mặt đất dặn: tắt hệ điều khiển của Agena. Chỉ tách ra khi đã biết nguyên nhân.`,
        a: `Cho Agena im đi và ghìm nó bằng hệ điều khiển của Gemini. Người cầm lái là chúng ta.`,
        d: `Trước chuyến bay đã có lo ngại về hệ điều khiển của Agena. Vì Agena là nguyên nhân khả dĩ nhất, nước đi tốt nhất là tách ra ngay.`
      },
      flawWhy: `Laplace đã nhầm “trước chuyến bay có lo ngại” với “xác suất nó là nguyên nhân”. Bỏ qua khâu kiểm tra nghĩa là tổn thất lớn nếu đoán sai.`,
      opt: [
        { l: `Tắt hệ điều khiển Agena, chỉnh bằng Gemini`, d: `Theo lời khuyên của mặt đất, tắt hệ điều khiển tư thế của Agena. Dùng OAMS của Gemini để triệt tiêu vòng lăn.`,
          ok: `Khi bạn tắt hệ điều khiển của Agena, vòng lăn bắt đầu dịu lại. Nhưng một lúc sau, nó lại bắt đầu.`,
          ng: `Dù đã tắt Agena, vòng lăn không dừng. Chỉ có nhiên liệu OAMS là cứ giảm dần.` },
        { l: `Tách khỏi Agena ngay lập tức`, d: `Coi Agena là nguyên nhân và rời xa càng nhanh càng tốt.`,
          ok: `Bạn tách ra an toàn. Nhưng vẫn chưa biết nguyên nhân, và vòng quay vẫn tiếp diễn.`,
          ng: `Tách ra khi đang quay, hai phương tiện suýt chạm nhau. Vòng quay còn nhanh hơn.`,
          tl: `Phi hành đoàn tách khỏi Agena khi đang quay, trong lúc nguyên nhân vẫn chưa rõ.` },
        { l: `Chờ đến khi liên lạc được với mặt đất`, d: `Ngoài tầm liên lạc thì không xin ý kiến được. Cầm cự bằng hệ điều khiển cho tới trạm tiếp theo.`,
          ok: `Bạn giữ được tư thế cho tới gần trạm tiếp theo. Nhưng đã tốn rất nhiều nhiên liệu.`,
          ng: `Trong lúc bạn chờ, vòng lăn nhanh dần và nhiên liệu cứ cạn dần.`,
          tl: `Vòng lăn tăng tốc trong khi phi hành đoàn chờ chỉ dẫn từ mặt đất.` }
      ],
      hist: `Phi hành đoàn tắt hệ điều khiển tư thế của Agena và thử ổn định con tàu bằng OAMS của Gemini. Vòng lăn dịu đi trong chốc lát, nhưng chẳng bao lâu lại mạnh lên.`,
      lesson: `Một lời cảnh báo trước giúp bạn quyết định nên nghi ngờ điều gì đầu tiên. Nhưng tự nó không xác định được nguyên nhân.`,
      histTl: `Tắt hệ điều khiển Agena và thử chỉnh bằng Gemini`
    },
    {
      clock: `Vài phút sau khi vòng lăn bắt đầu`,
      title: `Tách hay không tách?`,
      sit: `Vòng lăn không chịu dừng. Hai phương tiện đang ghép bị quật qua quật lại, gây sức ép lên vòng ghép nối. Agena chở rất nhiều nhiên liệu. Nếu nó vỡ, không ai biết điều gì sẽ xảy ra. Rồi bạn nhận thấy nhiên liệu OAMS của Gemini đã tụt xuống còn khoảng 30 phần trăm.`,
      rep: [
        { f: `Đồng hồ nhiên liệu OAMS`, t: `Còn khoảng 30 phần trăm. Nhanh hơn kế hoạch rất nhiều.` },
        { f: `Vòng ghép nối`, t: `Lực do quay có thể làm hỏng vòng ghép nối hoặc con tàu.` },
        { f: `Lời khuyên từ mặt đất`, t: `Đã có lo ngại về hệ điều khiển của Agena. Nguyên nhân chắc chắn là Agena. Tách ra là vòng lăn sẽ dừng.`, why: `Cách nhiên liệu sụt giảm cho thấy một động cơ đẩy trên Gemini vẫn đang phụt. Nguyên nhân là động cơ đẩy số 8 của Gemini bị kẹt ở trạng thái phụt. Sau khi tách ra, Gemini nhẹ hơn và bắt đầu quay còn nhanh hơn.` }
      ],
      inv: `Vẫn để hệ điều khiển Agena tắt, bạn theo dõi nhiên liệu. Chỉ nhiên liệu của Gemini tiếp tục giảm. Nguyên nhân rất có thể nằm ở Gemini.`,
      adv: {
        c: `Nên rời ra trước khi con tàu vỡ. Agena đầy nhiên liệu. Giữ khoảng cách là nước đi an toàn nhất.`,
        a: `Bật lại hệ điều khiển của Agena và dùng cả hai để ép vòng lăn dừng lại.`,
        d: `Lượng nhiên liệu tiêu hao cho thấy động cơ đẩy trên Gemini đang phụt. Cứ giữ nguyên ghép nối, tắt động cơ đẩy của ta rồi kiểm tra.`
      },
      flawWhy: `Minerva nghĩ rời ra sẽ an toàn. Nhưng số đo nhiên liệu cho thấy nguyên nhân là chính Gemini. Tách ra khi sự cố vẫn còn trên tàu sẽ không làm vòng lăn dừng.`,
      opt: [
        { l: `Tách ra và lùi xa khỏi Agena`, d: `Rời khỏi Agena trước khi kết cấu bị phá vỡ.`,
          ok: `Việc tách ra thành công, hai phương tiện không va nhau. Nhưng Gemini giờ nhẹ hơn, và bắt đầu quay còn nhanh hơn.`,
          ng: `Ngay sau khi bạn lùi ra, vòng quay đột ngột tăng tốc. Các đồng hồ ngày càng khó đọc.` },
        { l: `Giữ ghép nối, tắt OAMS của Gemini để kiểm tra`, d: `Cắt điện các động cơ đẩy của Gemini. Xem lực gây lăn có biến mất không.`,
          ok: `Khi tắt OAMS, lực gây lăn biến mất. Bạn biết nguyên nhân nằm ở Gemini, và hai phương tiện từ từ ổn định lại.`,
          ng: `Tắt OAMS thì vòng lăn dịu đi. Nhưng vòng ghép nối đã phải chịu sức ép lớn.`,
          tl: `OAMS được tắt, cho thấy nguyên nhân nằm ở Gemini. Vòng lăn lắng xuống khi vẫn đang ghép nối.` },
        { l: `Bật lại Agena, ép vòng lăn bằng cả hai`, d: `Dùng cả hệ điều khiển tư thế của Agena, triệt tiêu vòng lăn bằng cả hai phương tiện.`,
          ok: `Vòng lăn dịu đi trong chốc lát. Nhưng nguyên nhân vẫn còn đó, và nhiên liệu cứ giảm.`,
          ng: `Hai hệ điều khiển chống nhau, và vòng lăn càng thất thường.`,
          tl: `Phi hành đoàn bật lại hệ điều khiển Agena để ép vòng lăn dừng và cạn sạch nhiên liệu.` }
      ],
      hist: `Sợ vòng quay làm con tàu vỡ tung, Armstrong và Scott tách khỏi Agena. Nhưng Gemini giờ nhẹ hơn, và vòng quay còn nhanh hơn.`,
      lesson: `Trước khi tránh xa một mối nguy, hãy chắc rằng bạn biết mối nguy ở đâu. Đôi khi manh mối nằm ở tốc độ tụt của một chiếc đồng hồ.`,
      histTl: `Tách khỏi Agena. Vòng quay còn nhanh hơn.`
    },
    {
      clock: `Ngay sau khi tách ra`,
      title: `Mỗi giây một vòng`,
      sit: `Gemini giờ đang quay gần một vòng mỗi giây. Mắt bạn nhòe đi, các đồng hồ gần như không đọc nổi. Nếu cứ thế này, bạn có thể ngất. Liên lạc với một tàu theo dõi đã trở lại, và Scott báo cáo: “Chúng tôi đang gặp vấn đề nghiêm trọng.” Công cụ trong tầm tay là RCS (Hệ thống điều khiển hồi quyển), vốn dành cho lúc trở về khí quyển. Nhưng theo quy định, một khi đã dùng RCS, sứ mệnh phải kết thúc và phi hành đoàn phải về nhà sớm nhất có thể.`,
      rep: [
        { f: `Đồng hồ tốc độ quay`, t: `Vòng quay gần một vòng mỗi giây. Vẫn đang tăng tốc.` },
        { f: `RCS`, t: `Hai vòng động cơ đẩy hồi quyển chưa được sử dụng. Nhiên liệu còn đầy.` },
        { f: `Giả định khi huấn luyện`, t: `Dù một động cơ đẩy bị kẹt ở trạng thái bật, phần còn lại của OAMS vẫn triệt tiêu được. Cứ điều khiển bằng cần tay là dừng được.`, why: `Động cơ đẩy số 8 bị kẹt vẫn tiếp tục phụt, và nhiên liệu OAMS còn rất ít. Vòng quay đã gần một vòng mỗi giây, vượt quá mức cần điều khiển tay có thể triệt tiêu.` }
      ],
      inv: `Bạn xem đồng hồ nhiên liệu OAMS. Còn rất ít, và vòng quay không chậm lại dù cần điều khiển đã đẩy hết cỡ. Đã quá muộn để dừng nó bằng OAMS.`,
      adv: {
        c: `Dùng cách chắc chắn khi cả hai còn tỉnh táo. Bỏ sứ mệnh cũng không sao.`,
        a: `Chỉ cần tìm ra động cơ hỏng là giữ được sứ mệnh. Tắt từng cái một.`,
        d: `Dùng RCS thì theo quy định, sứ mệnh chấm dứt. Cơ hội kỳ vọng để tiếp tục sứ mệnh sẽ cao hơn nếu ta cầm cự bằng OAMS.`
      },
      flawWhy: `Mục tiêu duy nhất của Laplace là giữ cho sứ mệnh tiếp diễn. Ông đã bỏ qua biến số nặng ký nhất: khả năng phi hành đoàn bị ngất.`,
      opt: [
        { l: `Tắt OAMS, dừng vòng quay bằng RCS`, d: `Cắt điện OAMS và bật các động cơ đẩy hồi quyển RCS. Chấp nhận sứ mệnh sẽ kết thúc.`,
          ok: `Khi bật RCS, vòng quay chậm dần rồi dừng hẳn. Thử lần lượt từng động cơ OAMS, bạn phát hiện động cơ đẩy số 8 đã bị kẹt ở trạng thái phụt.`,
          ng: `Vòng quay đã dừng. Nhưng bạn đã dùng mất một phần lớn nhiên liệu RCS.` },
        { l: `Cầm cự bằng hệ điều khiển OAMS`, d: `Dùng RCS là chấm dứt sứ mệnh. Tiếp tục chống vòng quay bằng OAMS.`,
          ok: `Vòng quay chậm lại đôi chút. Nhưng nhiên liệu OAMS gần cạn.`,
          ng: `Mọi thứ tối sầm lại. Bạn không còn nhìn thấy các công tắc trước mặt.`,
          tl: `Cầm cự bằng OAMS, vòng quay tăng tốc và phi hành đoàn suýt ngất.` },
        { l: `Tắt từng động cơ để tìm cái hỏng`, d: `Tìm ra động cơ đẩy nào bị kẹt ở trạng thái phụt và chỉ tắt cái đó.`,
          ok: `Nhờ may mắn, bạn sớm tìm ra động cơ đẩy số 8. Bạn dừng được vòng quay mà không cần RCS.`,
          ng: `Trong lúc bạn mò tìm công tắc, vòng quay còn nhanh hơn, và bạn bắt đầu mất ý thức.`,
          tl: `Phi hành đoàn tìm động cơ hỏng khi đang quay và mất thời gian quý giá.` }
      ],
      hist: `Armstrong tắt OAMS và bật các động cơ đẩy hồi quyển RCS để dừng vòng quay. Sau đó anh thử từng động cơ OAMS một và phát hiện động cơ đẩy số 8 đã không ngừng phụt. Vào lúc quay nhanh nhất, được cho là cả hai đã suýt ngất.`,
      lesson: `Dùng công cụ cứu mạng có thể khiến bạn mất một mục tiêu khác. Dù vậy, hãy giữ đúng thứ tự ưu tiên.`,
      histTl: `Dừng vòng quay bằng RCS và tìm ra động cơ đẩy số 8 bị hỏng`
    },
    {
      clock: `Sau khi vòng quay dừng lại`,
      title: `Về sớm`,
      sit: `Vòng quay đã dừng. Nhưng phần lớn nhiên liệu RCS đã mất. Quy định sứ mệnh yêu cầu: một khi đã dùng RCS, phi hành đoàn phải trở về sớm nhất có thể. Kế hoạch là bay ba ngày, và Scott vẫn còn phải đi bộ ngoài không gian. Nếu hạ xuống bây giờ, bạn sẽ đáp ở vùng thu hồi dự phòng tại Tây Thái Bình Dương, không phải vùng thu hồi chính ở Đại Tây Dương.`,
      rep: [
        { f: `Trung tâm Điều khiển`, t: `Chúng tôi xác nhận RCS đã được sử dụng. Theo quy định, chúng tôi đang chuẩn bị cho việc trở về sớm.` },
        { f: `Lực lượng thu hồi`, t: `Chúng tôi có thể điều tàu và máy bay đến vùng dự phòng ở Tây Thái Bình Dương. Nhưng sẽ lâu hơn so với ở vùng thu hồi chính.` },
        { f: `Người lập kế hoạch đi bộ không gian`, t: `Nhiên liệu RCS vẫn còn nhiều. Bay thêm một chút, thực hiện đi bộ không gian rồi hãy xuống.`, why: `RCS là phao cứu sinh để giữ tư thế khi trở về khí quyển. Một phần lớn nhiên liệu của nó đã mất, còn OAMS thì đã hỏng. Bay tiếp mà không có dự phòng có thể khiến việc hồi quyển thất bại.` }
      ],
      inv: `Bạn kiểm tra nhiên liệu RCS cùng Trung tâm Điều khiển. Đủ để hồi quyển, nhưng gần như không dư chút nào. Nguyên nhân hỏng OAMS vẫn chưa rõ.`,
      adv: {
        c: `Quy định sinh ra chính là cho lúc này. Ta xuống ngay thôi.`,
        a: `Ta đã biết hỏng ở đâu. Đi đến tận đây mà bỏ đi bộ không gian thì phí quá.`,
        d: `Thu hồi ở vùng chính đáng tin cậy hơn. Bay thêm một chút rồi đáp xuống Đại Tây Dương để giảm rủi ro thu hồi.`
      },
      flawWhy: `Ares không muốn mất thành quả của sứ mệnh. Ông xem quá nhẹ việc nhiên liệu RCS cần cho hồi quyển đang thấp và OAMS vẫn hỏng.`,
      opt: [
        { l: `Theo quy định, đáp xuống Tây Thái Bình Dương ngay khi có thể`, d: `Kết thúc sứ mệnh và hồi quyển hướng về vùng thu hồi dự phòng.`,
          ok: `Quá trình hồi quyển diễn ra an toàn. Một máy bay cứu hộ bay qua con tàu đang nổi, và người nhái gắn phao vòng cho nó. Khoảng ba giờ sau, một tàu khu trục vớt cả hai người.`,
          ng: `Việc thu hồi mất nhiều thời gian, hai người chờ đợi, chòng chành trên sóng. Nhưng cả hai đều an toàn.` },
        { l: `Bay tiếp đến khi đáp được ở Đại Tây Dương`, d: `Nhắm tới vùng thu hồi chính, nơi lực lượng thu hồi đã sẵn sàng.`,
          ok: `Bạn đáp an toàn xuống Đại Tây Dương. Nhưng việc bay tiếp với sự cố trên tàu khiến mặt đất căng thẳng suốt nhiều giờ.`,
          ng: `Chuyến bay càng kéo dài, nhiên liệu RCS càng giảm. Gần như không còn dư cho việc hồi quyển.`,
          tl: `Phi hành đoàn bỏ qua vùng thu hồi dự phòng và tiếp tục bay với sự cố trên tàu.` },
        { l: `Giữ động cơ hỏng tắt và đi bộ không gian`, d: `Bạn biết động cơ nào hỏng. Thực hiện càng nhiều phần kế hoạch còn lại càng tốt.`,
          ok: `Chuyến đi bộ không gian ngắn ngủi. Nhưng Trung tâm Điều khiển phản đối gay gắt việc phá quy định.`,
          ng: `Tư thế con tàu bị lệch trong lúc đi bộ không gian. Nhiên liệu RCS tụt xuống chỉ vừa đủ để hồi quyển.`,
          tl: `Phi hành đoàn tiếp tục khi nhiên liệu RCS còn ít và cố thực hiện bằng được chuyến đi bộ không gian.` }
      ],
      hist: `Trung tâm Điều khiển quyết định cho về sớm. Khoảng 10 giờ 40 phút sau khi phóng, Gemini 8 đáp xuống Tây Thái Bình Dương, phía đông Okinawa. Khoảng ba giờ sau, tàu khu trục USS Leonard F. Mason vớt cả hai người. Chuyến bay ba ngày theo kế hoạch và việc đi bộ không gian bị hủy.`,
      lesson: `Quy định là những quyết định đã được suy tính trong lúc bình tĩnh. Ngay sau cơn hỗn loạn là lúc chúng đáng tin nhất.`,
      histTl: `Về sớm theo quy định và đáp xuống Tây Thái Bình Dương`
    }
  ]
};
