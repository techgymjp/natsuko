window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.berlin = {
  title: `Cầu hàng không Berlin`,
  sub: `Nuôi hai triệu người từ trên không`,
  year: `1948 đến 1949`,
  place: `Sở chỉ huy Chính quyền Quân sự Mỹ, Berlin, Đức`,
  role: `Thống đốc Quân sự Mỹ tại Đức`,
  roleNote: `Ở vị trí của Đại tướng Lucius D. Clay và Thiếu tướng William H. Tunner, người điều hành cầu hàng không`,
  meters: [`Tiếp tế cho Tây Berlin`, `Lòng tin của người Berlin`, `Dư địa tránh chiến tranh`],
  intro: [
    `Năm 1945, nước Đức bại trận bị chia thành bốn khu vực, do Hoa Kỳ, Anh, Pháp và Liên Xô chiếm đóng.`,
    `Thủ đô Berlin nằm sâu trong khu vực Liên Xô, và bản thân thành phố cũng bị bốn cường quốc chia nhau. Khoảng hai triệu người sống ở Tây Berlin, phần do ba cường quốc phương Tây nắm giữ.`,
    `Tháng 6 năm 1948, các cường quốc phương Tây đưa đồng tiền mới vào khu vực của mình. Liên Xô phản ứng giận dữ.`,
    `Bạn là Thống đốc Quân sự Mỹ tại Đức. Tin vừa báo về: đường sắt đến Berlin đã ngừng chạy.`
  ],
  endings: [
    { title: `Phong tỏa bị phá vỡ`, text: `Phong tỏa kết thúc mà không một tiếng súng. Những ngày chống đỡ cả thành phố từ trên không đã gắn chặt người Tây Berlin với phương Tây.` },
    { title: `Chiến thắng đóng băng`, text: `Tây Berlin đã được cứu. Nhưng mùa đông thiếu thốn kéo dài, để lại vết sẹo sâu trong con người và đời sống của họ.` },
    { title: `Một thành phố bị buông tay`, text: `Bạn không chống đỡ nổi Tây Berlin. Người dân nơi đó không còn tin vào lời hứa của phương Tây.` }
  ],
  epilogue: `Trong lịch sử, Liên Xô dỡ bỏ phong tỏa ngày 12 tháng 5 năm 1949. Cầu hàng không tiếp tục đến cuối tháng 9 để tích trữ, tổng cộng chở khoảng 2,3 triệu tấn hàng. Khoảng 100 người, gồm phi hành đoàn Mỹ, Anh và công nhân Đức, thiệt mạng trong các tai nạn liên quan đến cầu hàng không. Ngay trong năm 1949, phương Tây lập Tổ chức Hiệp ước Bắc Đại Tây Dương (NATO), và nước Đức bị chia thành hai nhà nước Đông và Tây.`,
  turns: [
    {
      clock: `24 tháng 6 năm 1948`,
      title: `Phong tỏa`,
      sit: `Viện cớ “trục trặc kỹ thuật”, Liên Xô đã cắt mọi đường sắt, đường bộ và kênh đào từ các khu vực phương Tây đến Tây Berlin. Điện từ các nhà máy trong khu vực Liên Xô cũng bị cắt. Tây Berlin chỉ còn lương thực đủ khoảng một tháng và than đủ khoảng một tháng rưỡi. Đường bộ đã đóng, chỉ còn ba hành lang hàng không nối các khu vực phương Tây với Berlin. Quyền sử dụng chúng được ghi rõ bằng văn bản trong thỏa thuận bốn cường quốc ký sau chiến tranh.`,
      rep: [
        { f: `Không quân Mỹ tại châu Âu`, t: `Chúng ta có khoảng 100 máy bay vận tải C-47 hai động cơ ở châu Âu. Mỗi chiếc chở được khoảng 3 tấn.` },
        { f: `Một quan chức cấp cao ở Washington`, t: `Nuôi một thành phố hai triệu dân bằng đường không là bất khả thi, dù có gom bao nhiêu máy bay. Ta nên rút khỏi Tây Berlin khi còn kịp.`, why: `Cầu hàng không đã đưa vào các máy bay vận tải lớn C-54 và cải tiến phương pháp. Đến mùa xuân năm sau, trung bình mỗi ngày chở khoảng 8.000 tấn. Viên quan chức đã đánh giá giới hạn chỉ dựa trên năng lực ban đầu.` },
        { f: `Chính quyền thành phố Tây Berlin`, t: `Thành phố cần vài nghìn tấn lương thực và than mỗi ngày.` }
      ],
      inv: `Bạn cho chuyên gia vận tải tính lại. Một chiếc C-54 bốn động cơ cỡ lớn chở được khoảng 10 tấn. Nếu gom máy bay khắp thế giới và bay ngày đêm, có thể tiến gần đến mức thành phố cần.`,
      adv: {
        c: `Rút đi là trao hai triệu người cho Liên Xô, còn đưa xe tăng là liều chiến tranh. Trên không, không có va chạm trừ khi họ nổ súng.`,
        a: `Ta có quyền dùng đường bộ. Cho đoàn xe vũ trang xông qua và cho thấy phong tỏa là vô ích.`,
        d: `So với nhu cầu của thành phố, năng lực hiện tại bằng đường không chỉ đáp ứng chưa tới 10%. Lựa chọn hợp lý là chuẩn bị rút lui.`
      },
      flawWhy: `Laplace chỉ đưa vào phép tính số máy bay vận tải đang có trong tay. Laplace không tính đến việc gom máy bay và đổi phương pháp có thể nhân năng lực lên nhiều lần.`,
      opt: [
        { l: `Chuẩn bị rút khỏi Tây Berlin`, d: `Cầu hàng không không thể thành. Tránh chiến tranh và rút nhân viên cùng quân nhu phương Tây.`,
          ok: `Giao tranh đã tránh được. Nhưng người dân Tây Berlin cảm thấy bị bỏ rơi.`,
          ng: `Tin đồn rút lui lan ra, Tây Berlin hỗn loạn. Các nước khắp Tây Âu bắt đầu nghi ngờ lời hứa của Mỹ.`,
          tl: `Phương Tây tuyên bố rời Tây Berlin. Toàn bộ Berlin rơi vào tay Liên Xô.` },
        { l: `Mở cầu hàng không`, d: `Cho ngay các máy bay vận tải hiện có cất cánh. Đồng thời gom máy bay lớn hơn từ khắp thế giới.`,
          ok: `Ngày 26 tháng 6, máy bay vận tải Mỹ bắt đầu bay đến Berlin. Anh cũng mở cầu hàng không riêng. Tiếng động cơ máy bay vận tải trên bầu trời Tây Berlin không bao giờ dứt.`,
          ng: `Cầu hàng không đã bắt đầu, nhưng mấy ngày đầu chỉ chở được một phần nhỏ những gì thành phố cần.` },
        { l: `Đưa đoàn xe vũ trang đột phá đường bộ`, d: `Cử một đoàn xe tải theo đường bộ, có quân chiến đấu hộ tống.`,
          ok: `Đoàn xe đến được Berlin. Nhưng Liên Xô dồn quân ở ranh giới khu vực và tỏ rõ đoàn xe sau sẽ không qua được.`,
          ng: `Quân Liên Xô chặn đường, đoàn xe mắc kẹt, hai bên chĩa súng vào nhau.`,
          tl: `Đoàn xe vũ trang Mỹ tiến vào khu vực Liên Xô. Nó đối mặt quân Liên Xô, căng thẳng tăng vọt.` }
      ],
      hist: `Clay quyết định bắt đầu chở hàng bằng đường không. Ngày 26 tháng 6, máy bay vận tải Mỹ bắt đầu bay đến Berlin, và Anh mở cầu hàng không riêng. Tương truyền khi Clay gọi Tướng Không quân Curtis LeMay và hỏi “Ông chở được than không?”, LeMay đáp: “Cái gì chúng tôi cũng chở được.”`,
      lesson: `Đừng chỉ xét xem sức hiện có đã đủ chưa. Trước hết hãy hỏi có cách nào nhân sức đó lên không.`,
      histTl: `Mở cầu hàng không đến Berlin ngày 26 tháng 6`
    },
    {
      clock: `Tháng 7 năm 1948`,
      title: `Xe tăng hay đôi cánh?`,
      sit: `Cầu hàng không tiếp diễn, nhưng vẫn chưa chở đủ những gì thành phố cần. Clay từ lâu tin rằng nếu một đoàn xe đi theo đường bộ có quân chiến đấu hộ tống, Liên Xô sẽ không can thiệp. Ở Washington, cuộc tranh luận có nên thử hay không vẫn tiếp tục. Sắp có cuộc họp với Tổng thống.`,
      rep: [
        { f: `Hội đồng Tham mưu trưởng Liên quân`, t: `Lực lượng Liên Xô quanh Đức đông hơn hẳn phương Tây. Nếu xung đột trên bộ, quân Mỹ ở Berlin không trụ nổi.` },
        { f: `Tình báo địa phương`, t: `Liên Xô sẽ không bao giờ bắn vào đoàn xe. Họ chỉ chặn đường chút ít cho có.`, why: `Không ai biết Liên Xô sẽ đi xa đến đâu. Đoàn xe bị chặn ở cầu hay đường sẽ phải chọn giữa xông qua hoặc quay về. Xông qua nghĩa là giao chiến. Quay về là phơi bày sự yếu đuối của phương Tây.` },
        { f: `Không quân`, t: `Nếu đưa các máy bay C-54 lớn từ Thái Bình Dương và trong nước sang, ta chở được nhiều hơn hẳn. Nhưng cần mở rộng căn cứ và tìm đủ phi hành đoàn.` }
      ],
      inv: `Bạn cho kiểm tra động thái của Liên Xô. Dọc đường có các đơn vị công binh. Họ có thể đóng một cây cầu bằng cách tuyên bố “đang sửa chữa”. Không ai dám chắc họ có nổ súng hay không.`,
      adv: {
        c: `Đoàn xe đã đi thì không quay đầu được. Còn cầu hàng không thì tiếp tục hay dừng đều được.`,
        a: `Tỏ sức mạnh thì họ sẽ lùi. Phá phong tỏa bằng đoàn xe.`,
        d: `Theo ước tính của tôi, nếu gom được C-54, ta có khả năng cao đạt gần mức vận tải cần thiết vào mùa đông.`
      },
      flawWhy: `Ares cho rằng Liên Xô sẽ không bắn. Giả định đó chỉ là hy vọng, và nếu sai, cái giá là chiến tranh.`,
      opt: [
        { l: `Ép mạnh Washington cho gửi đoàn xe vũ trang`, d: `Lập luận rằng đoàn xe không thay cho cầu hàng không. Đó là nước đi phá thẳng phong tỏa.`,
          ok: `Tại cuộc họp ở Washington, Tổng thống Truman bác phương án đoàn xe. Thay vào đó, ông quyết định gửi thêm máy bay vận tải lớn C-54 và mở rộng cầu hàng không thực sự.`,
          ng: `Cuộc tranh luận về đoàn xe làm quan hệ với Washington căng thẳng. Dù vậy, việc mở rộng cầu hàng không được phê duyệt.` },
        { l: `Tập trung mở rộng cầu hàng không, xin máy bay lớn`, d: `Bỏ ý định đoàn xe. Xin Washington nhiều C-54 và căn cứ lớn hơn.`,
          ok: `Washington nhanh chóng quyết định gửi thêm C-54. Thời gian lẽ ra tốn cho tranh luận được dành để nâng cấp căn cứ.`,
          ng: `Thêm máy bay được phê duyệt, nhưng phải mất thời gian máy bay và phi hành đoàn mới đến.`,
          tl: `Thống đốc Quân sự bỏ ý định đoàn xe và chỉ xin thêm máy bay vận tải.` },
        { l: `Đàm phán với Liên Xô, rút đồng tiền mới ở Berlin`, d: `Xóa bỏ nguyên cớ phong tỏa và khiến họ mở lại đường.`,
          ok: `Một số hàng hóa bắt đầu đến bằng đường bộ. Nhưng người dân Tây Berlin coi đó là phương Tây khuất phục trước sức ép.`,
          ng: `Rút đồng tiền không làm Liên Xô thỏa mãn. Họ đòi phải dừng hẳn việc dựng nhà nước Tây Đức.`,
          tl: `Phương Tây rút đồng tiền mới ở Berlin. Liên Xô đưa ra đòi hỏi tiếp theo.` }
      ],
      hist: `Tháng 7, Clay ép mạnh Washington cho gửi đoàn xe vũ trang theo đường bộ. Trong cuộc họp cuối tháng 7, Tổng thống Truman bác bỏ. Thay vào đó, ông quyết định gửi thêm nhiều máy bay vận tải lớn C-54 sang châu Âu và mở rộng cầu hàng không thực sự. Chính sách trụ lại Berlin không thay đổi.`,
      lesson: `Nước đi càng mạnh, càng không nên đoán trước phản ứng của đối phương. Hãy so xem nếu sai thì có quay đầu được không.`,
      histTl: `Đoàn xe bị bác, cầu hàng không mở rộng với thêm C-54`
    },
    {
      clock: `13 tháng 8 năm 1948`,
      title: `Thứ Sáu đen tối`,
      sit: `Cuối tháng 7, Thiếu tướng William Tunner đến để tổ chức lại cầu hàng không. Trong chiến tranh, ông từng điều hành cầu hàng không vượt Himalaya, gọi là “the Hump”. Hôm nay là thứ Sáu ngày 13 tháng 8. Mây thấp và mưa bao phủ sân bay Tempelhof. Một chiếc C-54 trượt quá đường băng và bốc cháy, một chiếc khác gặp nạn khi hạ cánh. Thêm máy bay vận tải cứ đến Berlin, lượn vòng chồng lên nhau ở các độ cao khác nhau. Chính Tunner đang ở trên một chiếc trong số đó.`,
      rep: [
        { f: `Đài điều hành Tempelhof`, t: `Nếu giữ họ trên cao, mây sẽ sớm tan. Ta có thể cho xuống từng chiếc.`, why: `Thời tiết không sớm khá lên. Máy bay vận tải ít nhiên liệu, lượn chồng tầng trong khoảng trời hẹp, chỉ làm tăng khả năng va chạm trên không.` },
        { f: `Phòng Khí tượng`, t: `Mây thấp dự báo còn kéo dài một thời gian.` },
        { f: `Một phi công vận tải`, t: `Bầu trời chật kín. Vô tuyến đầy những máy bay chờ chỉ thị của đài điều hành.` }
      ],
      inv: `Bạn xem báo cáo thời tiết mới nhất. Không có dấu hiệu mây sẽ tan. Các máy bay đang chờ trên cao chỉ có lượng nhiên liệu nhất định.`,
      adv: {
        c: `Đã có tai nạn. Hãy dừng toàn bộ cầu hàng không cho đến khi biết chắc là an toàn.`,
        a: `Phải cho hạ cánh càng nhiều càng tốt. Giữ họ trên cao và lần lượt đưa xuống.`,
        d: `Càng nhiều máy bay chờ trên không, nguy cơ va chạm càng tăng nhanh. Cho tất cả về căn cứ và tổ chức lại luồng bay.`
      },
      flawWhy: `Minerva chú vào bản thân các tai nạn. Mối nguy thật là một hệ thống để máy bay vận tải dồn ứ trên cao khi thời tiết xấu. Dừng cầu hàng không sẽ khiến Berlin cạn hàng.`,
      opt: [
        { l: `Giữ trên cao, lần lượt cho hạ cánh`, d: `Chờ mây tan rồi cho xuống từng chiếc.`,
          ok: `Một số máy bay xuống được, nhưng hỗn loạn trên cao vẫn tiếp diễn. Không xảy ra tai nạn lớn là nhờ may.`,
          ng: `Nhiều lần suýt đụng nhau giữa các máy bay đang chờ, máy bay sắp cạn nhiên liệu phải chuyển sang sân bay khác.`,
          tl: `Máy bay vận tải dồn ứ trên Berlin, nguy cơ tai nạn lên đến tột độ.` },
        { l: `Cho mọi máy bay chờ về căn cứ, viết lại quy tắc bay`, d: `Đưa mọi máy bay không hạ cánh được về căn cứ ở phía tây. Từ nay bay theo khoảng cách thời gian cố định và không thử hạ cánh lần hai. Máy bay không xuống được thì bay thẳng về.`,
          ok: `Tunner cho mọi máy bay trên cao về căn cứ. Từ đó, máy bay bay cách nhau vài phút với cùng tốc độ và hạ cánh bằng thiết bị trong mọi thời tiết. Khi dỡ hàng, phi hành đoàn ở lại bên máy bay, xe tải mang đồ ăn nhẹ đến cho họ.`,
          ng: `Trong khi mọi người chưa quen quy tắc mới, khối lượng vận chuyển giảm một thời gian.` },
        { l: `Ngừng bay những ngày thời tiết xấu`, d: `An toàn là trên hết. Chở hàng vào những ngày trời quang.`,
          ok: `Tai nạn ít đi. Nhưng chỉ ngày quang thì không chở đủ.`,
          ng: `Sang thu, ngày sương mù kéo dài liên miên, máy bay vận tải không bay nhiều ngày liền.`,
          tl: `Cầu hàng không ngừng vào ngày thời tiết xấu. Sương mù mùa thu cắt giảm mạnh số ngày bay.` }
      ],
      hist: `Ngày 13 tháng 8, Tunner cho mọi máy bay vận tải đang chờ trên cao về căn cứ. Sau đó ông đặt quy tắc mỗi máy bay chỉ thử hạ cánh một lần, không được thì quay về. Máy bay bay thành dòng liên tục theo khoảng cách cố định và hạ cánh bằng thiết bị trong mọi thời tiết. Thời gian dỡ hàng cũng được rút ngắn, khối lượng vận chuyển tăng mạnh.`,
      lesson: `Khi xảy ra tai nạn, đừng chỉ nghĩ dừng hay tiếp tục. Hãy xây lại chính hệ thống đang gây ra nguy hiểm.`,
      histTl: `Cho mọi máy bay chờ về và xây lại quy trình cầu hàng không`
    },
    {
      clock: `Tháng 11 năm 1948`,
      title: `Than cho mùa đông`,
      sit: `Mùa đông đang đến, Berlin ngày càng thường chìm trong sương mù dày. Khối lượng vận chuyển đang giảm. Phần lớn hàng cầu hàng không chở là than. Nếu không đủ than để sưởi, phát điện và chạy nhà máy, người dân không chỉ chịu rét mà còn mất việc. Tháng 9, chính khách Tây Berlin Ernst Reuter đã nói trước hàng trăm nghìn người: “Hỡi nhân dân thế giới, hãy nhìn thành phố này.” Liên Xô đang kêu gọi người Tây Berlin sang khu vực phía đông nhận khẩu phần.`,
      rep: [
        { f: `Chính quyền thành phố Tây Berlin`, t: `Chúng tôi đang xây sân bay mới ở Tegel. Nhiều công dân làm bằng tay, sắp xong rồi.` },
        { f: `Thông báo của Liên Xô`, t: `Rất đông người Tây Berlin đang đăng ký nhận khẩu phần ở phía đông.`, why: `Chỉ một phần nhỏ người Tây Berlin đăng ký nhận khẩu phần ở phía đông. Phần lớn chọn chịu rét và ăn uống đạm bạc.` },
        { f: `Sở Điện lực`, t: `Nếu thiếu than, ta sẽ phải giới hạn điện cho các hộ xuống vài giờ mỗi ngày.` }
      ],
      inv: `Bạn hỏi quan chức từng quận. Chỉ một phần nhỏ người Tây Berlin đã đăng ký nhận khẩu phần ở phía đông.`,
      adv: {
        c: `Người dân bắt đầu quay sang khẩu phần Liên Xô. Dù chỉ cho mùa đông, ta nên chấp nhận điều kiện của Liên Xô và mở lại đường.`,
        a: `Đưa thêm máy bay vận tải vào chở than, ta sẽ qua được mùa đông. Giờ chẳng có lý do gì để lùi.`,
        d: `Tính theo mỗi tấn, lương thực giúp giữ mạng người nhiều nhất. Cắt than và ưu tiên lương thực.`
      },
      flawWhy: `Laplace chỉ so calo trong lương thực. Nếu hết than, điện, nước, thoát nước và nhà máy cũng ngừng, cả đời sống thành phố sụp đổ.`,
      opt: [
        { l: `Ưu tiên lương thực, giữ than ở mức tối thiểu`, d: `Bảo đảm không ai đói. Đề nghị dân chịu rét.`,
          ok: `Lương thực đủ. Nhưng mất điện ngày càng nhiều, nhà máy ngừng, thêm nhiều người mất việc.`,
          ng: `Nhà máy điện suýt hết than, ngay cả bệnh viện và hệ thống nước cũng gần đình trệ.`,
          tl: `Các chuyến chở than bị cắt. Mất điện, nhà máy và bệnh viện khốn đốn trong giá rét mùa đông.` },
        { l: `Thêm máy bay, ưu tiên chở than`, d: `Xin Washington thêm nữa C-54. Dành phần lớn hàng cho than và giới hạn điện hộ dân vài giờ mỗi ngày. Gấp rút hoàn thành sân bay mới.`,
          ok: `Sân bay mới ở Tegel đưa vào sử dụng. Các hộ chỉ có điện vài giờ mỗi ngày, nhưng dân chịu được rét và bắt đầu vượt qua mùa đông.`,
          ng: `Sương mù kéo dài, khối lượng vận chuyển không đạt kế hoạch. Người dân trải qua mùa đông tối tăm, lạnh giá.` },
        { l: `Chấp nhận điều kiện Liên Xô, mở đường cho mùa đông`, d: `Cho lưu hành tiền của khu vực Liên Xô tại Tây Berlin để họ mở lại đường.`,
          ok: `Xe tải chạy lại. Nhưng kinh tế Tây Berlin đang tuột dần vào tay Liên Xô.`,
          ng: `Đường chỉ mở hé, Liên Xô hạn chế giao thông gắt gao. Người dân cảm thấy phương Tây đã phản bội mình.`,
          tl: `Phương Tây chấp nhận điều kiện Liên Xô. Tiền khu vực Liên Xô lan khắp Tây Berlin.` }
      ],
      hist: `Suốt mùa đông, phần lớn hàng cầu hàng không chở là than. Điện cho các hộ bị giới hạn vài giờ mỗi ngày, người dân chịu rét với rất ít chất đốt. Ở Tegel, người dân tự tay xây sân bay mới và hoàn thành trong khoảng ba tháng. Chính quyền Truman phê duyệt thêm C-54. Chỉ một phần nhỏ người Tây Berlin đăng ký nhận khẩu phần ở phía đông.`,
      lesson: `Thứ bạn phải chống đỡ không phải từng con số riêng lẻ mà là cả hệ thống đời sống hằng ngày. Trước hết hãy tìm ra bộ phận mà khi nó ngừng thì mọi thứ sụp theo.`,
      histTl: `Ưu tiên than và xây sân bay mới ở Tegel`
    },
    {
      clock: `Tháng 4 năm 1949`,
      title: `Hồi kết của phong tỏa`,
      sit: `Đến mùa xuân, cầu hàng không chở trung bình khoảng 8.000 tấn mỗi ngày. Ngày 16 tháng 4, chở khoảng 13.000 tấn chỉ trong một ngày. Phương Tây cũng đang duy trì phản phong tỏa, chặn hàng hóa đi vào khu vực Liên Xô. Tại Liên Hợp Quốc, đại diện Liên Xô bắt đầu bóng gió về việc dỡ phong tỏa. Một số người cho rằng Liên Xô sẽ đòi dừng kế hoạch lập nhà nước Tây Đức của phương Tây.`,
      rep: [
        { f: `Bộ Ngoại giao`, t: `Có vẻ để đổi lấy việc dỡ phong tỏa, Liên Xô chỉ yêu cầu một cuộc họp bốn ngoại trưởng.` },
        { f: `Một quan chức cấp cao ở Washington`, t: `Liên Xô sẽ không bao giờ dỡ phong tỏa nếu ta không ngừng việc lập nhà nước Tây Đức.`, why: `Cuối cùng, Liên Xô dỡ phong tỏa mà việc lập Tây Đức không hề bị ngừng. Thỏa thuận là hai bên cùng dỡ phong tỏa và các ngoại trưởng họp.` },
        { f: `Không quân`, t: `Dù phong tỏa được dỡ, không có gì bảo đảm đường bộ sẽ hoạt động bình thường ngay.` }
      ],
      inv: `Bạn cho thăm dò Liên Xô qua kênh ngoại giao. Đại diện của họ dường như không đặt việc dừng nhà nước Tây Đức làm điều kiện để dỡ phong tỏa.`,
      adv: {
        c: `Xóa nguy cơ chiến tranh là trên hết. Nếu buộc phải thế thì hoãn nhà nước Tây Đức, miễn sao phong tỏa chắc chắn chấm dứt.`,
        a: `Cầu hàng không đang thắng. Ta chẳng cần đàm phán. Cứ chờ phong tỏa sụp đổ.`,
        d: `Đàm phán thì mất rất ít. Nhưng phòng khi đường lại bị chặn, tốt nhất là tiếp tục cầu hàng không thêm một thời gian.`
      },
      flawWhy: `Minerva dựa vào báo cáo rằng “không ngừng lập nhà nước thì không dỡ”. Thực tế, phong tỏa chấm dứt với một nhượng bộ nhỏ hơn nhiều.`,
      opt: [
        { l: `Hoãn nhà nước Tây Đức để chắc chắn dỡ phong tỏa`, d: `Nhượng bộ lớn nếu cần, nhưng phải chấm dứt được phong tỏa.`,
          ok: `Phong tỏa được dỡ. Nhưng người Tây Đức coi đó là phương Tây khuất phục trước sức ép.`,
          ng: `Thấy phương Tây nhượng bộ, Liên Xô đưa thêm đòi hỏi. Đàm phán kéo dài.`,
          tl: `Phương Tây hoãn nhà nước Tây Đức. Liên Xô đòi thêm, đàm phán kéo dài.` },
        { l: `Đổi dỡ phong tỏa lấy họp ngoại trưởng, tạm giữ cầu hàng không`, d: `Đồng ý hai bên cùng dỡ phong tỏa và bốn ngoại trưởng sẽ họp. Tiếp tục tích trữ bằng đường không cho đến khi đường bộ thông suốt rõ ràng.`,
          ok: `Ngay sau nửa đêm ngày 12 tháng 5, phong tỏa được dỡ. Khi những chiếc xe đầu tiên đến Berlin qua trạm kiểm soát, đám đông reo hò. Cầu hàng không tiếp tục đến cuối tháng 9 để tích trữ.`,
          ng: `Phong tỏa đã dỡ, nhưng Liên Xô làm chậm giao thông bằng thủ tục vụn vặt. Việc giữ cầu hàng không đã phát huy tác dụng.` },
        { l: `Từ chối đàm phán, chờ phong tỏa sụp`, d: `Cầu hàng không đang chạy khá tốt. Không cần nhân nhượng với họ.`,
          ok: `Cầu hàng không tiếp diễn. Nhưng không ai còn nói được khi nào phong tỏa sẽ chấm dứt.`,
          ng: `Không muốn mất mặt, Liên Xô cứng rắn hơn. Phong tỏa càng kéo dài.`,
          tl: `Phương Tây từ chối đàm phán. Phong tỏa và cầu hàng không kéo dài thêm.` }
      ],
      hist: `Đầu tháng 5 năm 1949, Hoa Kỳ và Liên Xô đồng ý chấm dứt phong tỏa. Ngày 12 tháng 5, Liên Xô dỡ phong tỏa và phương Tây dỡ phản phong tỏa. Thỏa thuận là cả hai cuộc phong tỏa chấm dứt và bốn ngoại trưởng họp. Việc lập Tây Đức không bị dừng, và cuối tháng 5, Luật Cơ bản của Cộng hòa Liên bang Đức được công bố. Cầu hàng không tiếp tục đến cuối tháng 9 để tích trữ. Clay rời chức Thống đốc Quân sự ít lâu sau khi phong tỏa chấm dứt.`,
      lesson: `Khi chiến thắng đã trong tầm mắt, đó là lúc mở cho đối phương một lối ra họ có thể chấp nhận. Nhưng đừng tin hoàn toàn vào thỏa thuận. Hãy giữ cảnh giác.`,
      histTl: `Phong tỏa được dỡ ngày 12 tháng 5`
    }
  ]
};
