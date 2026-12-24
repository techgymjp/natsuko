window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.chile = {
  title: `Vụ sập mỏ ở Chile`,
  sub: `33 người dưới lòng đất 700 m`,
  year: `Tháng 8 năm 2010`,
  place: `Mỏ San José, sa mạc Atacama, Chile`,
  role: `Chỉ huy chiến dịch cứu hộ`,
  roleNote: `Ở vị trí của Bộ trưởng Khai khoáng Golborne và chỉ huy hiện trường Sougarret`,
  meters: [`Sức khỏe thợ mỏ`, `Tốc độ cứu hộ`, `Niềm tin của gia đình và công chúng`],
  intro: [
    `Ngày 5 tháng 8 năm 2010. Sa mạc Atacama ở miền bắc Chile.`,
    `Mỏ San José khai thác vàng và đồng. Nhiều năm qua đã có người cảnh báo về độ an toàn của mỏ.`,
    `Chiều hôm đó, một vụ sập lớn sâu trong đường hầm đã bít lối lên mặt đất.`,
    `Bạn chỉ huy chiến dịch cứu hộ. Bạn vừa đến hiện trường.`
  ],
  endings: [
    { title: `Cả 33 người trở về`, text: `Khi người cuối cùng đứng trên mặt đất, tiếng reo hò vang dậy ở cửa mỏ. Cả thế giới đang dõi theo.` },
    { title: `Chặng đường dài`, text: `Các thợ mỏ đã được cứu. Nhưng việc đó mất quá nhiều thời gian, để lại những vết thương sâu trong tâm trí và cơ thể họ.` },
    { title: `Cứu viện không bao giờ tới`, text: `Cuối cùng, đội cứu hộ đã không thể đến được với tất cả những người dưới lòng đất.` }
  ],
  epilogue: `Trong lịch sử, cả 33 thợ mỏ được cứu vào ngày 13 tháng 10 năm 2010, ngày thứ 69 kể từ khi bị kẹt. Cuộc cứu hộ được truyền hình trực tiếp khắp thế giới, và có người nói hơn một tỷ người đã theo dõi.`,
  turns: [
    {
      clock: `6 tháng 8 năm 2010`, title: `Vụ sập`,
      sit: `33 thợ mỏ bị kẹt ở độ sâu khoảng 700 m dưới lòng đất. Không ai biết họ còn sống hay không. Công ty điều hành mỏ quy mô nhỏ, ít công nghệ cứu hộ và ít tiền. Gia đình bắt đầu tụ tập ở cửa mỏ.`,
      rep: [
        { f: `Công ty khai mỏ`, t: `Chúng tôi muốn tự điều hành việc cứu hộ. Chính phủ không cần phải can thiệp.` },
        { f: `Chuyên gia khai mỏ`, t: `Sâu trong đường hầm có một hầm trú ẩn với một ít lương thực khẩn cấp. Nếu mọi người đến được đó, họ có thể còn sống.` },
        { f: `Kỹ sư địa phương`, t: `Với quy mô vụ sập, khả năng sống sót cực kỳ thấp.`, why: `Cả 33 người đã đến được hầm trú ẩn và các đường hầm xung quanh, và họ còn sống. Sự bi quan không có căn cứ vững chắc làm cuộc cứu hộ mất tốc độ và quyết tâm.` }
      ],
      inv: `Bạn cho mang bản đồ mỏ tới. Hầm trú ẩn nằm sâu hơn điểm sập. Nếu các đường hầm xuống đó còn nguyên, rất có thể các thợ mỏ còn sống.`,
      adv: {
        c: `Đây là chuyện mạng người. Ai có trách nhiệm và nguồn lực thì phải đứng ra.`,
        a: `Nhà nước nên dốc toàn lực. Hãy gom mọi công nghệ tìm được, cả trong lẫn ngoài nước.`,
        d: `Số liệu từ các vụ sập cỡ này trong quá khứ cho thấy tỷ lệ sống sót rất thấp. Ta nên cẩn trọng khi phân bổ nguồn lực.`
      },
      flawWhy: `Laplace áp dụng mức trung bình từ các tai nạn trước. Ông bỏ sót điều kiện riêng của vụ này: hầm trú ẩn.`,
      opt: [
        { l: `Để chính phủ chỉ huy cứu hộ`, d: `Bộ trưởng Khai khoáng đến hiện trường và giao chiến dịch cho kỹ sư của công ty đồng quốc doanh Codelco. Nhà nước chịu chi phí.`,
          ok: `Kỹ sư André Sougarret của Codelco nắm quyền chỉ huy tại hiện trường. Làng lều của gia đình bắt đầu được gọi là “Trại Esperanza” (Trại Hy vọng).`,
          ng: `Chính phủ đã đứng ra, nhưng hệ thống chỉ huy lộn xộn trong vài ngày đầu.` },
        { l: `Để công ty lo, chính phủ hỗ trợ`, d: `Công ty chịu trách nhiệm về tai nạn. Chính phủ hỗ trợ từ phía sau.`,
          ok: `Công ty đã cố hết sức, nhưng việc thiếu công nghệ và tiền bạc lộ rõ.`,
          ng: `Công ty chậm hành động, và sự phẫn nộ của gia đình bùng lên.`,
          tl: `Việc cứu hộ được giao cho công ty khai mỏ, và phản ứng ban đầu chậm chạp` },
        { l: `Làm thận trọng, chuẩn bị tìm thi thể`, d: `Đào chậm để tránh thảm họa thứ hai.`,
          ok: `Công việc diễn ra an toàn nhưng quá chậm. Gia đình phản đối: “Các người định bỏ mặc họ sao?”`,
          ng: `Dưới lòng đất, các thợ mỏ dần mất hy vọng vì cứu viện mãi không tới.`,
          tl: `Công việc tiến hành chậm rãi với giả định là tìm thi thể. Cứu hộ bắt đầu rất muộn` }
      ],
      hist: `Tổng thống Piñera quyết định chính phủ sẽ chỉ huy cứu hộ, và Bộ trưởng Khai khoáng Golborne đến hiện trường. Kỹ sư André Sougarret của Codelco chỉ huy tại chỗ.`,
      lesson: `Số liệu quá khứ chỉ là điểm khởi đầu. Một điều kiện riêng của vụ này (hầm trú ẩn) có thể lật ngược chúng.`,
      histTl: `Chính phủ chỉ huy cứu hộ. Một kỹ sư Codelco điều hành hiện trường`
    },
    {
      clock: `8 tháng 8 năm 2010`, title: `Vụ sập thứ hai`,
      sit: `Một đội cứu hộ cố leo xuống qua giếng thông gió, nhưng vụ sập thứ hai đã chặn mất. Đường đi qua hầm mỏ không còn. Cách duy nhất là khoan những lỗ hẹp từ mặt đất để tìm 33 người. Nhưng khoan trúng một hầm trú ẩn ở độ sâu 700 m cực kỳ khó.`,
      rep: [
        { f: `Thợ khoan A`, t: `Lỗ khoan càng sâu càng lệch khỏi mục tiêu. Chỉ trượt vài mét là không tới được hầm trú ẩn.` },
        { f: `Bản đồ trắc địa mỏ`, t: `Bản đồ thể hiện hầm trú ẩn đã cũ. Có thể không chính xác.` },
        { f: `Thợ khoan B`, t: `Dồn hết công nghệ vào một lỗ thì chắc chắn trúng.`, why: `Trong cuộc tìm kiếm thật, nhiều lỗ khoan đã trượt. Bản đồ cũng có sai sót. Nếu đặt cược vào một lỗ duy nhất, mỗi lần trượt là mất vài ngày.` }
      ],
      inv: `Bạn kiểm tra hồ sơ khoan trước đây. Ở độ sâu 700 m, lệch vài mét là chuyện thường. Kế hoạch nên tính trước là sẽ có lỗ trượt.`,
      adv: {
        c: `Nên tính là sẽ có lỗ trượt và khoan nhiều lỗ cùng lúc.`,
        a: `Bỏ lỗ khoan đi. Mở đường hầm. Thông được là cứu được tất cả một lượt.`,
        d: `Thợ khoan B rất tự tin. Nếu dồn nguồn lực vào một lỗ, ta sẽ đến được họ trong thời gian ngắn nhất.`
      },
      flawWhy: `Laplace coi “sự tự tin” của thợ khoan như thể là xác suất. Ông không tính thời gian mất đi nếu lỗ khoan trượt.`,
      opt: [
        { l: `Khoan nhiều lỗ thăm dò cùng lúc`, d: `Tính trước là sẽ có lỗ trượt, khoan song song nhiều lỗ.`,
          ok: `Nhiều lỗ đã trượt. Nhưng ngày 22 tháng 8, một lỗ cuối cùng đã tới được đường hầm gần hầm trú ẩn.`,
          ng: `Lỗ này đến lỗ khác đều trượt, và tuyệt vọng bắt đầu lan trong các gia đình. Dù vậy, việc khoan vẫn tiếp tục.` },
        { l: `Dồn vào một lỗ, khoan thật chính xác`, d: `Giao thiết bị tốt nhất cho thợ khoan giỏi nhất và để họ khoan một lỗ.`,
          ok: `Nhờ phép màu nào đó, lỗ duy nhất đã trúng. Nghĩ đến chuyện trượt vẫn khiến bạn toát mồ hôi.`,
          ng: `Lỗ khoan trượt hầm trú ẩn vài mét. Khoan lại mất một tuần.`,
          tl: `Cuộc tìm kiếm thu về một lỗ, và lỗ đó trượt. Mất một tuần` },
        { l: `Tiếp tục dọn đường hầm bị sập`, d: `Nếu đường hầm thông, có thể cứu tất cả cùng lúc.`,
          ok: `Việc dọn dẹp nhích từng chút. Nhưng đá vẫn đang rơi, và nguy hiểm cao.`,
          ng: `Một vụ sập nữa ập xuống trong lúc dọn, và công việc bị hủy.`,
          tl: `Việc dọn đường hầm được nối lại, nhưng đất đá vẫn tiếp tục sập` }
      ],
      hist: `Đội cứu hộ khoan nhiều lỗ thăm dò cùng lúc. Phần lớn đều trượt, nhưng ngày 22 tháng 8, một mũi khoan đã xuyên vào đường hầm. Khi kéo lên, có một mẩu giấy viết mực đỏ buộc vào mũi khoan: “Estamos bien en el refugio los 33” (“Chúng tôi 33 người đều ổn trong hầm trú ẩn”).`,
      lesson: `Khi độ bất định cao, thử nhiều lần hơn có thể chắc ăn hơn là làm một lần cho thật chính xác.`,
      histTl: `Một lỗ thăm dò xuyên tới. “Chúng tôi 33 người đều ổn trong hầm trú ẩn”`
    },
    {
      clock: `22 tháng 8 năm 2010`, title: `Bữa ăn đầu tiên sau 17 ngày`,
      sit: `Đã xác nhận cả 33 người còn sống. Hầm trú ẩn chỉ có lương thực khẩn cấp cho vài ngày. Họ đã kéo dài được 17 ngày, chia nhau mỗi lần vài thìa cá ngừ đóng hộp. Liên lạc duy nhất với mặt đất là một lỗ rộng hơn 10 cm một chút. Đồ tiếp tế có thể thả xuống qua đó trong những ống dài và mảnh gọi là “paloma” (bồ câu).`,
      rep: [
        { f: `Đội y tế`, t: `Cho ăn nhiều đột ngột sau thời gian đói dài có thể gây “hội chứng nuôi ăn lại”, có thể tử vong.` },
        { f: `Gia đình`, t: `Xin hãy cho họ ăn no, càng sớm càng tốt.` },
        { f: `Nhóm đề nghị viện trợ`, t: `Gửi thật nhiều đồ ăn đặc ngay, họ sẽ nhanh lấy lại sức.`, why: `Nạp dinh dưỡng nhiều đột ngột sau khi đói có thể làm xáo trộn điện giải trong máu, gây suy tim và các vấn đề khác. Đội y tế đã cho ăn lại theo từng giai đoạn.` }
      ],
      inv: `Bạn cũng hỏi ý kiến chuyên gia NASA (NASA thật sự đã giúp về y tế và tâm lý). Họ đồng tình: nên cho ăn lại theo từng giai đoạn.`,
      adv: {
        c: `Họ đã trụ được 17 ngày. Theo nguyện vọng gia đình, hãy gửi cho họ một bữa ăn đàng hoàng ngay.`,
        a: `Còn lâu mới cứu được. Hãy tiết kiệm đồ tiếp tế và để họ sống bằng mức tối thiểu.`,
        d: `Tài liệu y khoa cho thấy cho ăn lại theo giai đoạn có nguy cơ biến chứng thấp nhất.`
      },
      flawWhy: `Minerva đặt tình cảm gia đình và thiện ý lên đầu. Bà bỏ lỡ một mối nguy y khoa mà chỉ thiện ý thì không nhìn thấy.`,
      opt: [
        { l: `Cho ăn lại từ từ bằng glucose và nước`, d: `Bắt đầu bằng nước, dung dịch glucose và gel dinh dưỡng. Chuyển dần sang đồ ăn đặc trong vài ngày.`,
          ok: `Các thợ mỏ bắt đầu tăng cân dần. Không ai bị biến chứng.`,
          ng: `Hồi phục chậm, nhưng tránh được biến chứng nghiêm trọng.` },
        { l: `Gửi ngay thật nhiều đồ ăn đặc`, d: `Đền bù cho 17 ngày đói.`,
          ok: `Phần lớn hồi phục, nhưng vài người đổ bệnh, và đội y tế vội hạn chế khẩu phần của họ.`,
          ng: `Vài người bệnh nặng. Nguyên nhân là những bữa ăn đột ngột.`,
          tl: `Đồ ăn ồ ạt đột ngột khiến vài người bệnh nặng` },
        { l: `Giữ khẩu phần tối thiểu đến lúc cứu`, d: `Đồ tiếp tế có hạn. Hãy tiết kiệm.`,
          ok: `Các thợ mỏ trụ được, nhưng sức lực phục hồi chậm.`,
          ng: `Trong nhóm thợ mỏ suy yếu, bệnh tật và cáu gắt lan ra.`,
          tl: `Tiếp tế giữ ở mức tối thiểu, và các thợ mỏ không lấy lại được sức` }
      ],
      hist: `Đội y tế cho dùng dung dịch glucose và nước trước, rồi chuyển sang đồ ăn đặc trong vài ngày. Bác sĩ và nhà tâm lý của NASA cũng tham gia tư vấn. Các ống paloma đưa thư, thuốc, thậm chí thiết bị video cỡ nhỏ xuống lòng đất.`,
      lesson: `Những quyết định xuất phát từ lòng tốt dễ bỏ qua khâu kiểm tra rủi ro chuyên môn nhất.`,
      histTl: `Cho ăn lại theo từng giai đoạn. NASA hỗ trợ về y tế`
    },
    {
      clock: `Cuối tháng 8 năm 2010`, title: `Ba phương án cứu hộ`,
      sit: `Muốn đưa họ lên, phải khoan một lỗ đủ rộng cho một người. Có ba phương án. Phương án A dùng mũi khoan đường kính lớn khoan thẳng xuống. Chắc chắn nhưng chậm. Phương án B mở rộng một lỗ thăm dò sẵn có bằng khoan búa. Có thể nhanh. Phương án C dùng giàn khoan dầu khổng lồ. Có thể nhanh nhất, nhưng lắp ráp mất thời gian. Phương án nào cũng tốn khoản tiền khổng lồ. Gia đình muốn biết: “Bao giờ họ ra được?”`,
      rep: [
        { f: `Đội Phương án A`, t: `Đáng tin cậy, nhưng sớm nhất cũng phải tháng 11 hoặc tháng 12 mới xong.` },
        { f: `Đội Phương án B`, t: `Nếu chạm phải thanh chống thép dưới lòng đất, mũi khoan có thể gãy.` },
        { f: `Cán bộ tài chính`, t: `Chạy cả ba phương án cùng lúc thì chi phí gấp ba. Một phương án là đủ.`, why: `Thực tế, Phương án B đến đích trước, dù giữa đường mũi khoan bị gãy. Nếu chỉ chọn một phương án, mất nó sẽ tốn hàng tuần hoặc hàng tháng.` }
      ],
      inv: `Bạn kiểm tra cơ sở ước tính của từng đội. Mỗi phương án đều có vài điều có thể làm nó dừng giữa chừng.`,
      adv: {
        c: `Không ai biết phương án nào sẽ thành công. Đổi lấy mạng người, chi phí gấp ba không phải quá đắt.`,
        a: `Dồn hết vào phương án nhanh nhất, đưa họ lên sớm dù chỉ một ngày.`,
        d: `Để hiệu quả chi phí tốt nhất, nên tập trung vào Phương án A, có xác suất thành công cao nhất.`
      },
      flawWhy: `Laplace đặt cắt giảm chi phí lên đầu. Ông không nhân xác suất mỗi phương án bị kẹt với thời gian sẽ mất nếu điều đó xảy ra.`,
      opt: [
        { l: `Tập trung Phương án A, chắc nhất`, d: `Tiết kiệm chi phí và khoan theo cách đáng tin cậy.`,
          ok: `Phương án A tiến đều. Nhưng giờ việc cứu hộ nhiều khả năng lùi sang tháng 12.`,
          ng: `Ngay cả Phương án A cũng gặp đá cứng ngoài dự kiến, gây thêm chậm trễ.`,
          tl: `Cứu hộ thu về một phương án và trượt đến cuối năm` },
        { l: `Chạy cả ba phương án cùng lúc`, d: `Chi phí gấp ba, nhưng chỉ cần một phương án thành công. Nói với gia đình một cách dè dặt: “Có thể phải đến Giáng sinh.”`,
          ok: `Mũi khoan của Phương án B chạm thanh chống thép và gãy giữa đường. Nó được sửa, khoan tiếp, và xuyên tới vào ngày 9 tháng 10. Sớm hơn hai tháng so với mốc dè dặt bạn đã đưa ra.`,
          ng: `Phương án nào cũng gặp trục trặc. Nhưng nhờ chạy song song, công việc không bao giờ ngừng.` },
        { l: `Cược vào Phương án C, có thể nhanh nhất`, d: `Dồn hết để đưa họ lên sớm dù chỉ một ngày.`,
          ok: `Phương án C lắp ráp rất lâu, nhưng khi đã khoan thì nhanh.`,
          ng: `Lắp giàn khoan khổng lồ của Phương án C mất thời gian hơn dự kiến rất nhiều.`,
          tl: `Cược vào Phương án C phản tác dụng. Lắp ráp chậm làm đình trệ cứu hộ` }
      ],
      hist: `Chính phủ chạy cả ba phương án cùng lúc. Lúc đầu, họ nói với gia đình rằng cứu hộ “có thể phải đến Giáng sinh”. Mũi khoan của Phương án B gãy giữa đường, nhưng nó là cái xuyên tới đầu tiên, vào ngày 9 tháng 10.`,
      lesson: `Khi không được phép thất bại, hãy chọn phương án dự phòng thay vì hiệu quả. Đưa ra dự báo dè dặt cũng là một lựa chọn bảo vệ niềm tin.`,
      histTl: `Ba phương án song song. Phương án B xuyên tới trước`
    },
    {
      clock: `12 tháng 10 năm 2010`, title: `Ai lên trước?`,
      sit: `Khoang cứu hộ “Fénix” (Phượng hoàng) đã sẵn sàng. Nó rộng khoảng 53 cm. Nó sẽ kéo từng người lên, mỗi chuyến hơn mười phút. Đầu tiên, một nhân viên cứu hộ xuống trước. Câu hỏi là thứ tự đưa 33 người lên. Dưới lòng đất, trưởng ca Luis Urzúa đã giữ khẩu phần và trật tự của cả nhóm suốt 69 ngày.`,
      rep: [
        { f: `Đội y tế`, t: `Nếu ai đó đổ bệnh trong khoang, chúng ta không làm gì được. Vài người đầu tiên nên là người có thể xử lý sự cố.` },
        { f: `Đội kỹ thuật`, t: `Vài chuyến đầu dễ lộ ra trục trặc của khoang nhất.` },
        { f: `Dư luận`, t: `Cả thế giới đang xem truyền hình trực tiếp. Nhiều người nói người yếu nhất nên lên trước.`, why: `Vài chuyến đầu cũng là chạy thử khoang cứu hộ. Nếu có sự cố, người đã suy yếu không xử lý nổi. Đội y tế quyết định những người đầu tiên phải khỏe và bình tĩnh.` }
      ],
      inv: `Bạn rà lại quy trình với đội kỹ thuật. Nếu có gì hỏng trong vài chuyến đầu, điều quan trọng là người bên trong có thể báo cáo tình hình và tự xử lý hay không.`,
      adv: {
        c: `Nên cứu người yếu nhất trước. Đó là thứ tự tự nhiên, nhân đạo.`,
        a: `Những chuyến đầu cũng là thử khoang. Đưa người còn đi lại tốt lên trước.`,
        d: `Xét về công bằng, bốc thăm là lựa chọn ít bị phản đối nhất.`
      },
      flawWhy: `Trực giác của Minerva nghe có vẻ đúng. Nhưng bà bỏ sót rủi ro kỹ thuật: vài chuyến đầu cũng là chạy thử khoang.`,
      opt: [
        { l: `Người khỏe, bình tĩnh trước; trưởng nhóm cuối`, d: `Đầu tiên là những người khỏe, báo cáo rõ ràng được. Sau đó là người yếu hơn. Trưởng nhóm Urzúa lên cuối cùng.`,
          ok: `Florencio Ávalos là người đầu tiên lên tới mặt đất. Khoảng 22 tiếng sau, Urzúa, người cuối cùng, đứng trên mặt đất và ôm Tổng thống. Cả 33 người đã được cứu.`,
          ng: `Khoang cứu hộ phải chỉnh lại giữa chừng. Dù vậy, mọi người đều lên mặt đất an toàn.` },
        { l: `Đưa người yếu nhất lên trước`, d: `Cứu những mạng sống nguy cấp nhất, cứu cho chắc.`,
          ok: `Khoang cứu hộ hoạt động không trục trặc, và những người yếu hơn lên mặt đất an toàn.`,
          ng: `Ở chuyến đầu, khoang dừng giữa đường, và người thợ mỏ bên trong đổ bệnh.`,
          tl: `Người yếu nhất lên trước, và khoang trục trặc tạo ra tình huống nguy hiểm` },
        { l: `Bốc thăm`, d: `Dùng cách công bằng mà không ai phàn nàn được.`,
          ok: `Không ai phàn nàn về thứ tự. Mọi người đều lên tới mặt đất.`,
          ng: `Người thợ mỏ bốc trúng đầu tiên đang không khỏe và không xử lý nổi một trục trặc nhỏ của khoang.`,
          tl: `Thứ tự cứu hộ được quyết định bằng bốc thăm` }
      ],
      hist: `Khuya đêm 12 tháng 10, nhân viên cứu hộ Manuel González xuống trước. Người thợ mỏ đầu tiên được đưa lên là Florencio Ávalos, khỏe và bình tĩnh. Người cuối cùng là trưởng ca Luis Urzúa. Ngày 13 tháng 10, cả 33 người được cứu trong khoảng 22 tiếng. Đó là ngày thứ 69 kể từ khi họ bị kẹt.`,
      lesson: `“Thứ tự đúng” không chỉ do giá trị quyết định. Nó tùy thuộc vào rủi ro lớn nhất lúc đó là gì.`,
      histTl: `Ngày thứ 69: cả 33 người được cứu`
    }
  ]
};
