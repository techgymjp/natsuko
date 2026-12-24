window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.apollo = {
  title: `Apollo 13`,
  sub: `Cách Trái Đất 320.000 km`,
  year: `Tháng 4 năm 1970`,
  place: `Trung tâm Điều khiển, Trung tâm Tàu vũ trụ có người lái, Houston`,
  role: `Giám đốc bay`,
  roleNote: `Ở vị trí của Gene Kranz`,
  meters: [`Điện và vật tư`, `Duy trì sự sống phi hành đoàn`, `Quỹ đạo trở về`],
  intro: [
    `Ngày 11 tháng 4 năm 1970, Apollo 13 phóng đi với nhiệm vụ đổ bộ lên Mặt Trăng.`,
    `Phi hành đoàn gồm ba người: Chỉ huy Jim Lovell, Fred Haise và Jack Swigert.`,
    `Apollo 11 đã đáp xuống Mặt Trăng năm trước, và sự quan tâm của công chúng đang nguội dần. Chỉ vài đài truyền hình phát sóng chuyến bay.`,
    `Bạn là giám đốc bay chỉ huy đội ngũ tại Trung tâm Điều khiển ở Houston.`
  ],
  endings: [
    { title: `Một thất bại thành công`, text: `Cả ba người sống sót trở về. Họ không đặt chân lên Mặt Trăng, nhưng Trung tâm Điều khiển đã thực hiện một cuộc trở về gần như bất khả.` },
    { title: `Về được, trong gang tấc`, text: `Phi hành đoàn đã trở về. Nhưng gần như không còn chút dư địa nào. Vài quyết định của bạn đã bào mòn cơ hội sống của họ.` },
    { title: `Im lặng trên đường truyền`, text: `Sau khi tái nhập khí quyển, không có hồi đáp nào trở lại Trung tâm Điều khiển.` }
  ],
  epilogue: `Trong lịch sử, Apollo 13 đáp xuống Nam Thái Bình Dương ngày 17 tháng 4, và cả ba thành viên phi hành đoàn sống sót. Cuộc đổ bộ lên Mặt Trăng đã mất, nhưng chuyến bay được gọi là “một thất bại thành công”. Nguyên nhân tai nạn là dây điện quanh bộ sưởi trong một bình oxy đã bị hư hại trong công đoạn trước khi phóng.`,
  turns: [
    {
      clock: `13 tháng 4, 9:08 tối (bay được 55 giờ 55 phút)`,
      title: `“Houston, chúng tôi gặp sự cố”`,
      sit: `Cách Trái Đất khoảng 320.000 km, Mặt Trăng ngay phía trước, một cuộc gọi đến từ Apollo 13: “Houston, chúng tôi gặp sự cố.” Ngay lập tức, các đồng hồ trên mô-đun chỉ huy Odyssey bắt đầu hiện số bất thường. Bình oxy số 2 chỉ áp suất bằng không. Hai trong ba pin nhiên liệu đã ngừng.`,
      rep: [
        { f: `Điện và Môi trường (EECOM)`, t: `Áp suất bình oxy số 2 bằng không. Bình số 1 vẫn đang giảm. Pin nhiên liệu 1 và 3 đã ngừng.` },
        { f: `Thiết bị đo`, t: `Nhiều hỏng hóc cùng lúc như vậy là không tự nhiên. Rất có thể chính thiết bị đo bị hỏng.`, why: `Lúc đầu, nhiều người ở Trung tâm Điều khiển nghi thiết bị đo hỏng. Nhưng “khí thoát ra” mà phi hành đoàn thấy là thật, và một bình oxy quả thực đã vỡ. Khi nhiều bằng chứng độc lập khớp nhau, lời giải thích “thiết bị đo hỏng” phải là thứ bạn nghi ngờ đầu tiên.` },
        { f: `Liên lạc viên (CAPCOM)`, t: `Chỉ huy Lovell: “Qua cửa sổ chúng tôi thấy có thứ gì đang thoát ra. Một loại khí nào đó đang rò vào không gian.”` }
      ],
      inv: `Bạn đối chiếu quan sát của phi hành đoàn, dữ liệu gia tốc và nhiều đồng hồ áp suất. Tất cả thay đổi cùng một thời điểm. Đây là hư hại thật, không phải lỗi thiết bị đo.`,
      adv: {
        c: `Trước khi tìm nguyên nhân, phải bảo đảm đường sống cho phi hành đoàn. Cấp điện cho mô-đun Mặt Trăng ngay.`,
        a: `Không thể vứt bỏ cuộc đổ bộ vì một lỗi thiết bị đo. Bình tĩnh và tiếp tục theo dõi.`,
        d: `Nguồn rò khả dĩ nhất là hệ thống pin nhiên liệu. Đóng van chất phản ứng sẽ kiểm chứng được điều đó.`
      },
      flawWhy: `Ares coi báo cáo “thiết bị đo hỏng” là sự thật. Ông bỏ qua bằng chứng độc lập: những gì phi hành đoàn tận mắt nhìn thấy.`,
      opt: [
        { l: `Coi là lỗi thiết bị đo, tiếp tục theo dõi`, d: `Bay tiếp đến Mặt Trăng như kế hoạch cho đến khi xác nhận được số bất thường là thật.`,
          ok: `Con số xấu đi chậm hơn lo ngại. Nhưng đã mất thời gian quý báu.`,
          ng: `Oxy cứ rò dần. Đến khi có người nhận ra thì điện của mô-đun chỉ huy đã gần cạn.`,
          tl: `Trung tâm Điều khiển kết luận là lỗi thiết bị đo, và phản ứng bị chậm trễ nghiêm trọng.` },
        { l: `Đóng van pin nhiên liệu để chặn rò`, d: `Thử cắt nguồn rò. Đã đóng thì pin nhiên liệu không bao giờ dùng lại được, và đổ bộ Mặt Trăng thành bất khả.`,
          ok: `Đóng van không chặn được rò oxy. Giờ đã rõ pin nhiên liệu không phải nguồn rò. Tiếp theo là mô-đun Mặt Trăng.`,
          ng: `Đóng van không chặn được rò. Lần tìm nguyên nhân mất quá lâu và ăn vào dư địa điện.` },
        { l: `Cấp điện mô-đun Mặt Trăng Aquarius ngay`, d: `Để nguyên nhân sau. Bắt đầu chuẩn bị mô-đun Mặt Trăng làm xuồng cứu sinh ngay.`,
          ok: `Mô-đun Mặt Trăng hoạt động sớm, và có nhiều thời gian chuyển dữ liệu dẫn đường từ mô-đun chỉ huy.`,
          ng: `Trong lúc vội, có bước bị bỏ qua, và một phần quy trình phải làm lại.`,
          tl: `Ngay sau sự cố, mô-đun Mặt Trăng bắt đầu được cấp điện.` }
      ],
      hist: `Lúc đầu, Trung tâm Điều khiển nghi có trục trặc thiết bị đo. Kranz bảo đội của mình: “Đừng làm mọi chuyện tệ hơn vì đoán mò”, và yêu cầu xác nhận tình hình. Van chất phản ứng của pin nhiên liệu được đóng để chặn rò nhưng không hiệu quả, và từ lúc đó việc đổ bộ Mặt Trăng bị hủy. Phi hành đoàn sớm chuyển sang mô-đun Mặt Trăng Aquarius.`,
      lesson: `Khi nhiều bằng chứng độc lập cùng chỉ một hướng, hãy nghi ngờ niềm hy vọng rằng “chỉ là lỗi đồng hồ”.`,
      histTl: `Một bình oxy vỡ. Đóng van chất phản ứng không chặn được rò, và phi hành đoàn rút sang mô-đun Mặt Trăng.`
    },
    {
      clock: `13 tháng 4, 11:00 tối (bay được 57 giờ)`,
      title: `Đường về nhà`,
      sit: `Ba thành viên đã chuyển sang mô-đun Mặt Trăng Aquarius. Mô-đun chỉ huy Odyssey đã tắt điện để giữ pin cho lúc tái nhập khí quyển. Giờ câu hỏi là làm sao về nhà. Có hai phương án. Một là “hủy chuyến trực tiếp”: đốt động cơ chính (động cơ SPS) của mô-đun chỉ huy để quay đầu trước khi tới Mặt Trăng. Hai là đưa tàu vào “quỹ đạo trở về tự do”, vòng qua phía xa Mặt Trăng rồi về Trái Đất.`,
      rep: [
        { f: `Động lực bay (FIDO)`, t: `Hủy chuyến trực tiếp sẽ đáp xuống biển sớm hơn khoảng một ngày rưỡi.` },
        { f: `Hệ thống đẩy`, t: `Động cơ chính gắn với mô-đun dịch vụ, nơi xảy ra vụ nổ. Chúng tôi chưa xác nhận nó có bị hư hại hay không.` },
        { f: `Phòng Hỗ trợ Kỹ thuật`, t: `Hệ thống áp suất của động cơ chính cho số đo bình thường. Đốt động cơ chắc không vấn đề gì.`, why: `Không ai biết hết mức hư hại của mô-đun dịch vụ cho đến khi nó được tách bỏ và chụp ảnh ngay trước khi tái nhập. Nguyên một tấm vỏ ngoài đã bị thổi bay. Đốt động cơ có thể đã gây hư hại lớn hơn.` }
      ],
      inv: `Một số cảm biến quanh động cơ chính không trả về dữ liệu nào. Số đo bình thường chỉ đến từ những cảm biến còn hoạt động.`,
      adv: {
        c: `Không nên đem ba mạng người cược vào một động cơ có thể đã hỏng.`,
        a: `Phải đưa họ về Trái Đất nhanh nhất có thể. Hủy trực tiếp tiết kiệm một ngày rưỡi.`,
        d: `Dựa trên oxy và điện còn lại, thời gian trở về ngắn hơn cho xác suất sống sót cao nhất. Động cơ chính đọc bình thường.`
      },
      flawWhy: `Tính toán của Laplace giả định động cơ chính hoạt động bình thường. Ông coi các cảm biến không trả dữ liệu như thể chúng báo “không có vấn đề”.`,
      opt: [
        { l: `Dùng động cơ chính hủy chuyến trực tiếp`, d: `Về Trái Đất bằng đường nhanh nhất. Nhưng phải đốt động cơ chính trên mô-đun dịch vụ đã hư hại.`,
          ok: `Động cơ chính trụ được. Đường về nhanh hơn nhiều, nhưng đó là canh bạc trên lớp băng mỏng.`,
          ng: `Ngay sau khi điểm hỏa, mô-đun dịch vụ rung dữ dội và động cơ tắt. Quỹ đạo lệch nghiêm trọng.`,
          tl: `Họ thử hủy chuyến trực tiếp bằng động cơ chính của mô-đun dịch vụ đã hư hại.` },
        { l: `Vòng qua Mặt Trăng, chỉnh bằng động cơ LM`, d: `Dùng động cơ hạ cánh của mô-đun Mặt Trăng (LM) để trở lại quỹ đạo trở về tự do. Sau khi vòng qua phía xa Mặt Trăng, đốt thêm lần nữa (đốt PC+2) để về nhanh hơn.`,
          ok: `Lần đốt động cơ hạ cánh thành công. Lần đốt thứ hai sau khi qua phía xa Mặt Trăng giúp đáp biển sớm hơn khoảng 10 giờ.`,
          ng: `Lần đốt thành công, nhưng quỹ đạo vẫn còn sai lệch nhỏ. Sau này sẽ phải chỉnh.` },
        { l: `Vào quỹ đạo Mặt Trăng để tính lại`, d: `Bay quanh Mặt Trăng và dành thời gian lập kế hoạch.`,
          ok: `Tàu vào được quỹ đạo, nhưng muốn thoát ra sẽ ngốn nhiên liệu và điện quý giá.`,
          ng: `Không đủ nhiên liệu để thoát quỹ đạo Mặt Trăng. Tình hình đã tệ hơn.`,
          tl: `Họ vào quỹ đạo Mặt Trăng nhưng thiếu nhiên liệu để rời đi.` }
      ],
      hist: `Kranz quyết định không dùng động cơ chính có thể đã hỏng. Động cơ hạ cánh của mô-đun Mặt Trăng đưa tàu trở lại quỹ đạo trở về tự do, và khoảng hai giờ sau khi qua phía xa Mặt Trăng, lần đốt thứ hai (đốt PC+2) giúp về nhanh hơn.`,
      lesson: `Hãy phân biệt số đo “bình thường” do đã thật sự xác nhận với số đo chỉ có nghĩa là chưa phát hiện ra vấn đề.`,
      histTl: `Theo quỹ đạo trở về tự do quanh Mặt Trăng. Đốt PC+2 rút ngắn đường về.`
    },
    {
      clock: `14 tháng 4 (bay được 80 giờ)`,
      title: `Chia khẩu phần điện`,
      sit: `Mô-đun Mặt Trăng Aquarius được chế tạo cho hai người trong khoảng hai ngày. Giờ ba người phải sống trong đó gần bốn ngày. Điện và nước làm mát còn xa mới đủ. Pin của mô-đun chỉ huy là nguồn điện duy nhất cho lúc tái nhập khí quyển Trái Đất.`,
      rep: [
        { f: `Hệ thống mô-đun Mặt Trăng (TELMU)`, t: `Với tốc độ tiêu thụ hiện tại, điện sẽ cạn khoảng mười mấy giờ trước khi đáp biển. Phải cắt giảm mạnh.` },
        { f: `Điện và Môi trường`, t: `Pin mô-đun chỉ huy còn dư điện. Ta có thể chuyển một ít sang mô-đun Mặt Trăng mà vẫn ổn khi tái nhập.`, why: `Pin mô-đun chỉ huy chỉ vừa đủ cho tái nhập. Thực tế, điều cần làm lại ngược hẳn: một quy trình sạc pin mô-đun chỉ huy từ mô-đun Mặt Trăng.` },
        { f: `Đội Y tế`, t: `Nếu khoang quá lạnh, thể lực phi hành đoàn sẽ sụt và khả năng phán đoán suy giảm.` }
      ],
      inv: `Bạn so lượng điện còn lại trong pin mô-đun chỉ huy với nhu cầu của quy trình tái nhập. Gần như không còn dư.`,
      adv: {
        c: `Thể lực và phán đoán của phi hành đoàn cũng là nguồn lực. Không thể để cái lạnh bào mòn họ quá mức.`,
        a: `Không về được thì mọi thứ khác vô nghĩa. Tắt hết những gì không cần để sống.`,
        d: `Nếu cân bằng điện tích còn lại giữa mọi nguồn, tổng thời gian hoạt động được tối đa hóa.`
      },
      flawWhy: `Laplace tối ưu điện như một “số lượng” đơn thuần. Ông bỏ sót ràng buộc rằng pin mô-đun chỉ huy dành riêng cho tái nhập và không thể thay thế.`,
      opt: [
        { l: `Tắt mọi hệ thống không cần cho sự sống`, d: `Tắt cả máy tính dẫn đường và bộ sưởi. Khoang sẽ lạnh cóng, nhưng điện sẽ đủ đến lúc về.`,
          ok: `Mức tiêu thụ điện giảm còn khoảng một phần năm bình thường. Nhiệt độ khoang khoảng 3°C. Phi hành đoàn run rẩy và cầm cự.`,
          ng: `Điện giờ có vẻ đủ. Nhưng cái lạnh và mất ngủ đang bào mòn phi hành đoàn nghiêm trọng.` },
        { l: `Tiết kiệm điện nhưng giữ chút tiện nghi`, d: `Để lại tối thiểu bộ sưởi hoạt động để giữ sức cho phi hành đoàn.`,
          ok: `Phi hành đoàn vẫn khỏe, nhưng dư địa điện mỏng đến nguy hiểm.`,
          ng: `Tiêu thụ cao hơn tính toán. Giờ điện được dự đoán sẽ cạn trước khi đáp biển.`,
          tl: `Một số bộ sưởi vẫn bật, và điện được dự đoán sẽ thiếu.` },
        { l: `Chuyển điện pin chỉ huy sang mô-đun Mặt Trăng`, d: `Chia phần điện dư và cho mô-đun Mặt Trăng chút dễ thở.`,
          ok: `Mô-đun Mặt Trăng giờ có chút dư địa. Nhưng không còn đủ điện cho tái nhập.`,
          ng: `Pin mô-đun chỉ huy tụt dưới mức cần cho tái nhập. Chặng cuối của đường về đang lâm nguy.`,
          tl: `Điện pin mô-đun chỉ huy bị chuyển đi, còn lại quá ít cho tái nhập.` }
      ],
      hist: `Trung tâm Điều khiển cắt mức dùng điện của mô-đun Mặt Trăng còn khoảng một phần năm bình thường. Nhiệt độ khoang xuống khoảng 3°C, hơi nước đóng băng trên cửa sổ. Phi hành đoàn hầu như không ngủ.`,
      lesson: `Trước hết hãy xác định những nguồn lực không thể thay thế và đừng đụng vào. Mọi điều chỉnh khác làm sau đó.`,
      histTl: `Cắt điện còn khoảng một phần năm. Khoang lạnh xuống khoảng 3°C.`
    },
    {
      clock: `14 tháng 4 (bay được 85 giờ)`,
      title: `Khí CO2`,
      sit: `Giờ vấn đề là khí carbon dioxide. Chất hấp thụ (lithium hydroxide) của mô-đun Mặt Trăng chỉ đủ cho hai người trong hai ngày. Nồng độ đang gần mức nguy hiểm. Mô-đun chỉ huy còn nhiều hộp hấp thụ dự phòng. Nhưng hộp của mô-đun chỉ huy hình vuông, còn hệ thống của mô-đun Mặt Trăng chỉ nhận hộp tròn.`,
      rep: [
        { f: `Hệ thống phi hành đoàn`, t: `Với đà này, carbon dioxide sẽ đạt mức nguy hiểm sau khoảng một ngày.` },
        { f: `Kỹ thuật`, t: `Trên tàu có túi nhựa, băng keo vải, bìa cứng của kế hoạch bay, tất, ống dẫn, v.v.` },
        { f: `Một thành viên Đội Y tế`, t: `Nâng giới hạn carbon dioxide cho phép sẽ không gây hại nghiêm trọng cho sức khỏe phi hành đoàn.`, why: `Nồng độ carbon dioxide cao gây đau đầu, phán đoán kém và lú lẫn. Trong chuyến về đòi hỏi thao tác tay và tính toán chính xác, điều đó có thể gây chết người.` }
      ],
      inv: `Bạn tra dữ liệu y học hàng không vũ trụ. Khi nồng độ tăng, đau đầu, phán đoán kém và đầu óc mờ đục theo sau. Quá nguy hiểm cho phi hành đoàn sắp thực hiện thao tác chính xác.`,
      adv: {
        c: `Gom dưới đất đúng những vật họ có trên tàu, và để người của ta tìm cách chế ra thứ gì đó.`,
        a: `Nên rút ngắn chính vấn đề. Giảm thời gian về nhà.`,
        d: `Theo dữ liệu của đội y tế, nâng giới hạn ít rủi ro cho sức khỏe. Và tránh được rủi ro chế tạm thất bại.`
      },
      flawWhy: `Laplace đưa thẳng phát biểu của một thành viên đội y tế vào tính toán. Ông không hề đối chiếu với dữ liệu khác.`,
      opt: [
        { l: `Cho họ chế bộ nối chỉ từ đồ trên tàu`, d: `Gom cùng những vật đó dưới đất và để kỹ sư tìm cách nối hộp vuông vào hệ thống tròn. Đọc từng bước qua vô tuyến.`,
          ok: `Các kỹ sư nghĩ ra thiết bị gọi là “hộp thư”. Khi phi hành đoàn lắp từng bước, nồng độ carbon dioxide giảm nhanh.`,
          ng: `Lần thử đầu thất bại vì rò khí. Làm lại tốn thời gian, nhưng cuối cùng đã được.` },
        { l: `Nâng giới hạn và để họ chịu đựng`, d: `Tránh rủi ro chế tạm thất bại và để phi hành đoàn chịu nồng độ cao.`,
          ok: `Phi hành đoàn trụ được. Nhưng họ kêu đau đầu, và lỗi tính toán bắt đầu tăng.`,
          ng: `Khả năng phán đoán của phi hành đoàn giảm rõ rệt, và đã có sai sót khi chỉnh hướng.`,
          tl: `Giới hạn carbon dioxide được nâng lên, và phán đoán của phi hành đoàn suy giảm.` },
        { l: `Đốt động cơ ngoài kế hoạch để về nhanh`, d: `Rút ngắn thời gian về để chất hấp thụ đủ dùng.`,
          ok: `Đường về sớm hơn vài giờ. Nhưng tốn thêm nhiên liệu và điện, và quỹ đạo lệch hướng.`,
          ng: `Sai lệch trong lần đốt làm góc tái nhập quá nông. Giờ có nguy cơ bị bật khỏi khí quyển.`,
          tl: `Đốt động cơ ngoài kế hoạch, và quỹ đạo trở về lệch hướng.` }
      ],
      hist: `Chỉ dùng những vật cũng có trên tàu, các kỹ sư nghĩ ra “hộp thư”, nối hộp vuông vào hệ thống tròn. Trung tâm Điều khiển mất khoảng một giờ đọc các bước lắp nó từ túi nhựa, bìa cứng, băng keo vải và tất. Nồng độ carbon dioxide bắt đầu giảm.`,
      lesson: `Khi bạn xác định ràng buộc chính xác là “những gì đã có trong tay”, việc tìm giải pháp trở nên rõ ràng hơn. Tái tạo cùng điều kiện dưới mặt đất là chìa khóa.`,
      histTl: `“Hộp thư” tự chế đã loại bỏ carbon dioxide`
    },
    {
      clock: `16 tháng 4 (bay được 125 giờ)`,
      title: `Mô-đun chỉ huy đóng băng`,
      sit: `Còn một ngày đến lúc tái nhập. Mô-đun chỉ huy Odyssey lạnh cóng phải được cấp điện trở lại. Chưa ai từng khởi động lại mô-đun chỉ huy sau khi tắt nó giữa không gian. Quy trình khởi động tiêu chuẩn cần nhiều điện hơn lượng pin còn lại. Và hơi ẩm trên thiết bị có thể gây chập mạch.`,
      rep: [
        { f: `Đội Mô phỏng`, t: `Phi hành gia dự bị Mattingly có thể thử quy trình khởi động mới trên thiết bị mô phỏng dưới đất. Nhưng sẽ mất vài giờ.` },
        { f: `Điện và Môi trường`, t: `Có nguy cơ chập mạch do hơi nước ngưng tụ. Nhưng phần lớn thiết bị đã được chống ẩm.` },
        { f: `Kế hoạch Bay`, t: `Cắt bớt quy trình tiêu chuẩn một chút là quá đủ. Không cần xây lại từ đầu.`, why: `Quy trình khởi động tiêu chuẩn được viết với giả định là điện dư dả. Trừ khi kiểm từng bước định cắt, không ai biết điện sẽ cạn ở đâu.` }
      ],
      inv: `Bạn cộng điện năng mỗi bước của quy trình tiêu chuẩn. Cắt một chút là không đủ. Pin sẽ cạn trước khi tái nhập.`,
      adv: {
        c: `Phi hành đoàn kiệt sức. Cho họ nghỉ bây giờ, và khởi động toàn bộ vào phút cuối.`,
        a: `Không còn thời gian. Cắt bớt quy trình tiêu chuẩn là đủ.`,
        d: `Không thể ước tính xác suất thất bại của quy trình chưa thử. Nên kiểm chứng trên mô phỏng.`
      },
      flawWhy: `Minerva đặt sự quan tâm đến phi hành đoàn lên đầu và bỏ sót rủi ro lớn nhất: phi hành đoàn kiệt sức chạy một quy trình chưa thử, chỉ có một cơ hội làm đúng.`,
      opt: [
        { l: `Gửi quy trình mới đã kiểm trên mô phỏng`, d: `Mattingly thử từng bước quy trình khởi động mới dưới đất. Mất thời gian, nhưng chỉ gửi lên sau khi xác nhận nó nằm trong ngân sách điện.`,
          ok: `Quy trình mới nằm trong ngân sách điện. Mô-đun chỉ huy Odyssey sống lại, và đồng hồ sáng trở lại.`,
          ng: `Quy trình hiệu quả, nhưng kiểm tra mất nhiều thời gian, và phi hành đoàn không được nghỉ.` },
        { l: `Cắt quy trình chuẩn và khởi động sớm`, d: `Dựa vào kinh nghiệm cắt các bước thừa và khởi động ngay.`,
          ok: `Khởi động thành công. Nhưng gần như hết điện. Tái nhập chỉ còn biết cầu nguyện.`,
          ng: `Giữa chừng khởi động thì thiếu điện, và thiết lập máy tính dẫn đường rất chật vật.`,
          tl: `Mô-đun chỉ huy được khởi động bằng quy trình rút gọn. Điện thấp khiến tái nhập gặp nguy.` },
        { l: `Đợi phút chót rồi khởi động một lượt`, d: `Cho phi hành đoàn nghỉ, và khởi động đầy đủ ngay trước tái nhập.`,
          ok: `Phi hành đoàn được nghỉ một chút. Nhưng không còn thời gian bắt lỗi trong quy trình, và tái nhập căng như dây đàn.`,
          ng: `Khởi động lâu hơn dự kiến, và có thể không kịp chuẩn bị tái nhập.`,
          tl: `Việc khởi động mô-đun chỉ huy bị hoãn đến phút chót, và chuẩn bị bị chậm.` }
      ],
      hist: `Phi hành gia dự bị Ken Mattingly và những người khác thử từng bước quy trình khởi động mới trên mô phỏng dưới đất. Nó nằm trong ngân sách điện, và mô-đun chỉ huy khởi động an toàn. Ngày 17 tháng 4, Odyssey đáp xuống Nam Thái Bình Dương, và cả ba thành viên sống sót.`,
      lesson: `Càng ít thời gian, càng dễ muốn cắt khâu kiểm tra. Nhưng quy trình chỉ có một lần thử lại chính là thứ đáng thử trước nhất.`,
      histTl: `Khởi động mô-đun chỉ huy bằng quy trình đã kiểm chứng. Đáp xuống Nam Thái Bình Dương, cả ba còn sống.`
    }
  ]
};
