window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tmi = {
  title: `Sự cố Three Mile Island`,
  sub: `Chiếc van lẽ ra đã phải đóng`,
  year: `Tháng 3 năm 1979`,
  place: `Tổ máy số 2, Nhà máy điện hạt nhân Three Mile Island, Pennsylvania, Hoa Kỳ`,
  role: `Trưởng ca Tổ máy số 2`,
  roleNote: `Ở vị trí của các kíp vận hành đang trực ca. Về sau, ở vị trí của Thống đốc Thornburgh và Ủy ban Điều tiết Hạt nhân (NRC)`,
  meters: [`An toàn lõi lò`, `An toàn công chúng`, `Niềm tin vào thông tin`],
  intro: [
    `28 tháng 3 năm 1979, 4 giờ sáng. Một hòn đảo trên sông Susquehanna, gần Harrisburg, thủ phủ bang Pennsylvania.`,
    `Tổ máy số 2 của nhà máy Three Mile Island là một lò phản ứng nước áp lực. Nó mới bắt đầu vận hành thương mại chỉ khoảng ba tháng trước.`,
    `Trong phòng điều khiển, kíp vận hành ca đêm đang theo dõi các đồng hồ đo.`,
    `Bạn là trưởng ca của Tổ máy số 2. Đêm yên tĩnh sắp bị phá vỡ.`
  ],
  endings: [
    { title: `Đã ngăn được điều tồi tệ nhất`, text: `Lõi lò bị hư hại, nhưng tòa nhà lớp vỏ bảo vệ vẫn đứng vững. Ngay giữa hỗn loạn, qua từng quyết định, bạn đã bảo vệ được người dân quanh nhà máy.` },
    { title: `Niềm tin lung lay`, text: `Một vụ rò rỉ phóng xạ lớn đã được ngăn chặn. Nhưng lõi lò bị hư hại nặng, và nỗi sợ hãi cùng sự ngờ vực của công chúng kéo dài nhiều năm.` },
    { title: `Mất kiểm soát`, text: `Qua từng quyết định, bạn đã đẩy lõi lò và người dân xung quanh vào nguy hiểm còn lớn hơn.` }
  ],
  epilogue: `Trong lịch sử, khoảng một nửa lõi lò của Tổ máy số 2 đã nóng chảy, nhưng tòa nhà lớp vỏ bảo vệ không bị phá vỡ, và lượng chất phóng xạ thoát ra ngoài là hạn chế. Các cuộc điều tra chính thức, trong đó có Ủy ban của Tổng thống (Ủy ban Kemeny), kết luận rằng liều phóng xạ trung bình mà người dân gần nhà máy nhận phải là rất nhỏ, và gần như không có tác động sức khỏe nào được dự kiến. Các nghiên cứu dịch tễ học sau này không tìm thấy sự gia tăng rõ ràng về ung thư do sự cố gây ra, dù một số nghiên cứu lập luận ngược lại. Ủy ban xác định căng thẳng tinh thần nặng nề của cư dân là tác động lớn nhất đến sức khỏe. Sự cố đã dẫn đến những thay đổi lớn trong đào tạo người vận hành, thiết kế phòng điều khiển và kế hoạch ứng phó khẩn cấp. Tổ máy số 2 không bao giờ hoạt động trở lại.`,
  turns: [
    {
      clock: `28 tháng 3, khoảng 4 giờ sáng`,
      title: `Bơm nước cấp ngừng chạy`,
      sit: `Các bơm nước cấp chính trong nhà tua-bin đã ngừng. Không còn nước đi vào các bình sinh hơi, tua-bin đã tự ngắt. Áp suất trong vòng làm mát sơ cấp tăng lên, và van xả áp vận hành bằng van dẫn trên bình điều áp đã tự động mở. Ngay sau đó, lò phản ứng tự động dừng. Khi áp suất giảm xuống, van xả lẽ ra phải tự đóng lại. Đèn báo trên bảng điều khiển hiển thị “đóng”.`,
      rep: [
        { f: `Hệ thống nước cấp khẩn cấp`, t: `Các bơm nước cấp khẩn cấp đã khởi động. Nhưng không có nước nào tới được các bình sinh hơi.` },
        { f: `Nhiệt kế đầu ra van xả`, t: `Đường ống phía sau van xả vẫn còn nóng. Nhưng van này vốn đã rò rỉ một chút từ trước.` },
        { f: `Đèn báo bảng điều khiển`, t: `Van xả: đóng.`, why: `Đèn này chỉ cho biết “lệnh” đóng van đã được gửi đi. Nó không đo vị trí thực của chính chiếc van. Thực tế, van bị kẹt ở trạng thái mở, và chất làm mát sơ cấp tiếp tục tuôn ra ngoài.` }
      ],
      inv: `Bạn đã kiểm tra nhiệt độ phía sau van xả và áp suất trong bể chứa nước xả từ van. Nhiệt độ vẫn cao và không hề giảm. Áp suất bể cũng đang tăng. Có thể van chưa đóng.`,
      adv: {
        c: `Tôi thấy bất an khi đường ống phía sau một chiếc van đã đóng vẫn còn nóng. Đóng van chặn sẽ chẳng tốn kém gì nhiều.`,
        a: `Khôi phục nguồn nước cấp đã mất là việc đầu tiên. Hãy khôi phục nước cấp khẩn cấp.`,
        d: `Đèn báo “đóng”. Nhiệt độ phía sau có thể giải thích bằng chỗ rò cũ. Tin vào đèn báo là lựa chọn hợp lý.`
      },
      flawWhy: `Laplace coi đèn báo như thể nó cho thấy vị trí thực của van. Ông không hề kiểm tra đèn đo cái gì, và gạt bỏ nhiệt độ mâu thuẫn bằng lý do “chỗ rò cũ”.`,
      opt: [
        { l: `Tin đèn báo và xử lý các sự cố khác`, d: `Coi như van xả đã đóng và chuyển sang các vấn đề khác, như nước cấp khẩn cấp.`,
          ok: `Bạn phát hiện các van nước cấp khẩn cấp đã bị để đóng và cho mở chúng. Nước lại tới được các bình sinh hơi. Nhưng việc kiểm tra van xả bị gác lại.`,
          ng: `Trong lúc bạn tin vào đèn báo, chất làm mát sơ cấp tiếp tục tuôn ra qua chiếc van đang mở.` },
        { l: `Kiểm tra nhiệt độ phía sau và đóng van chặn của van xả`, d: `Đèn báo và nhiệt độ mâu thuẫn nhau. Để an toàn, hãy đóng van chặn phía trước van xả.`,
          ok: `Khi bạn đóng van chặn, áp suất ngừng giảm. Tình trạng mất chất làm mát được chặn đứng sớm.`,
          ng: `Phải mất một lúc mới đóng được van chặn. Dù vậy, chỗ rò vẫn được chặn sớm.`,
          tl: `Van xả bị kẹt mở được phát hiện sớm và van chặn được đóng lại. Tình trạng mất chất làm mát chấm dứt.` },
        { l: `Lò đã dừng. Tiếp tục theo dõi`, d: `Lò phản ứng đã tự động dừng. Đừng vội làm gì. Hãy để mắt tới các đồng hồ đo.`,
          ok: `Các đồng hồ trông có vẻ ổn định. Nhưng chất làm mát vẫn liên tục bị mất.`,
          ng: `Trong lúc việc kiểm tra bị gác lại, chất làm mát sơ cấp tiếp tục tuôn ra ngoài.`,
          tl: `Việc kiểm tra bị gác lại, và chất làm mát tiếp tục tuôn ra ngoài.` }
      ],
      hist: `Các kíp vận hành tin vào đèn báo và cho rằng van xả đã đóng. Họ nhận thấy đường ống phía sau còn nóng, nhưng quy cho chỗ rò cũ. Khoảng tám phút sau, họ phát hiện các van nước cấp khẩn cấp đã bị để đóng và mở chúng ra. Van xả vẫn mở, và chất làm mát sơ cấp tiếp tục tuôn ra ngoài.`,
      lesson: `Hãy biết một chỉ báo thực sự cho thấy điều gì. “Lệnh đóng đã được gửi” không đồng nghĩa với “van đã đóng”.`,
      histTl: `Tin vào đèn báo và bỏ sót van xả bị kẹt mở`
    },
    {
      clock: `Ngay sau 4 giờ sáng`,
      title: `Mực nước bình điều áp`,
      sit: `Do áp suất chất làm mát sơ cấp giảm, hệ thống phun áp lực cao của hệ thống làm mát lõi khẩn cấp đã tự động khởi động. Nhưng đồng hồ mực nước bình điều áp liên tục tăng và gần đầy. Người vận hành đã được huấn luyện nghiêm ngặt để không bao giờ để bình điều áp đầy hoàn toàn nước, tình trạng gọi là “đầy đặc”. Nếu bình đầy đặc, sẽ mất khả năng điều khiển áp suất và đường ống có thể bị hư hại.`,
      rep: [
        { f: `Áp kế hệ thống sơ cấp`, t: `Áp suất liên tục giảm. Nếu có thêm nước, áp suất lẽ ra không giảm.` },
        { f: `Nhiệt kế hệ thống sơ cấp`, t: `Chất làm mát sơ cấp đang tiến gần điểm sôi ứng với áp suất hiện tại.` },
        { f: `Đồng hồ mực nước bình điều áp`, t: `Mực nước liên tục tăng. Hệ thống sơ cấp có thừa nước. Nếu không giảm phun, bình sẽ đầy đặc.`, why: `Mực nước tăng vì chất làm mát đang sôi gần lõi lò, và các bong bóng hơi đã đẩy nước lên bình điều áp. Nước vẫn đang bị mất qua van xả đang mở. Đồng hồ mực nước không cho thấy lượng nước thực có trong lõi lò.` }
      ],
      inv: `Bạn đã so sánh áp suất và nhiệt độ. Chất làm mát sơ cấp đang ở gần điểm sôi ứng với áp suất của nó. Có thể đang có hiện tượng sôi gần lõi lò. Mực nước tăng không nhất thiết có nghĩa là có thêm nước.`,
      adv: {
        c: `Đồng hồ mực nước và áp kế mâu thuẫn nhau. Khi chúng mâu thuẫn, ta nên nghiêng về phía giữ cho lõi lò được làm mát.`,
        a: `Nếu bình đầy đặc, chúng ta sẽ mất kiểm soát. Hãy giảm phun, đúng như đã được huấn luyện.`,
        d: `Lấy điểm giữa của hai đồng hồ sẽ giảm thiểu sai số. Giảm phun đi một nửa.`
      },
      flawWhy: `Ares chỉ thấy mối nguy mà ông đã được huấn luyện để sợ. Ông gạt bỏ, mà không kiểm tra, mâu thuẫn rằng đồng hồ mực nước và áp kế đang chuyển động ngược chiều nhau.`,
      opt: [
        { l: `Giảm phun áp lực cao để tránh đầy đặc`, d: `Như đã được huấn luyện, đặt việc giữ cho bình điều áp không bị đầy lên hàng ưu tiên cao nhất.`,
          ok: `Mực nước bình điều áp tăng chậm lại. Nhưng nước trong lõi lò tiếp tục giảm dần.`,
          ng: `Do giảm phun, không đủ nước tới được lõi lò.` },
        { l: `Giữ phun áp lực cao ở mức tối đa`, d: `Tin áp suất và nhiệt độ hơn đồng hồ mực nước. Chấp nhận rủi ro đầy đặc và tiếp tục đưa nước vào lõi lò.`,
          ok: `Bình điều áp gần đầy, nhưng lõi lò vẫn ngập trong nước.`,
          ng: `Bình điều áp bị đầy đặc, và việc điều khiển áp suất khó khăn hơn. Dù vậy, lõi lò vẫn được làm mát.`,
          tl: `Phun áp lực cao được giữ ở mức tối đa, và lõi lò vẫn được làm mát.` },
        { l: `Giảm phun một nửa và theo dõi`, d: `Đừng loại bỏ đồng hồ nào. Lấy điểm giữa.`,
          ok: `Nước trong lõi lò giảm chậm hơn. Nhưng bản thân chỗ rò vẫn chưa được chặn.`,
          ng: `Nước trong lõi lò tiếp tục giảm dần.`,
          tl: `Phun áp lực cao bị giảm một nửa. Nước trong lõi lò giảm dần.` }
      ],
      hist: `Các kíp vận hành tin vào đồng hồ mực nước bình điều áp và giảm mạnh phun áp lực cao để tránh đầy đặc. Trong lõi lò, chất làm mát tiếp tục giảm. Ủy ban của Tổng thống (Ủy ban Kemeny) sau này xác định quyết định này là một trong những nguyên nhân chính khiến sự cố trở nên nghiêm trọng. Nhưng ủy ban cũng chỉ ra rằng vấn đề không chỉ nằm ở người vận hành, mà còn ở việc huấn luyện, quy trình và thiết kế thiết bị đo.`,
      lesson: `Khi hai đồng hồ mâu thuẫn nhau, hãy tìm một lời giải thích khiến cả hai cùng đúng trước khi gạt bỏ một cái.`,
      histTl: `Tin vào đồng hồ mực nước bình điều áp và giảm phun áp lực cao`
    },
    {
      clock: `Khoảng 6 giờ sáng`,
      title: `Cơn lũ cảnh báo`,
      sit: `Từ khi sự cố bắt đầu, hơn một trăm cảnh báo đã vang lên trong phòng điều khiển, và các đèn báo liên tục nhấp nháy. Máy in ghi nhận cảnh báo đã bị chậm rất xa. Trong khoảng 5 giờ sáng, các bơm chất làm mát lò bắt đầu rung lắc dữ dội, và người vận hành đã tắt chúng. Không ai chắc điều gì đang xảy ra bên trong lò phản ứng. Ngay sau 6 giờ sáng, trưởng ca của ca kế tiếp đến phòng điều khiển.`,
      rep: [
        { f: `Máy in cảnh báo`, t: `Máy in không theo kịp. Những bản ghi đang in ra lúc này là từ khá lâu trước.` },
        { f: `Tòa nhà lớp vỏ bảo vệ`, t: `Áp suất và nhiệt độ bên trong tòa nhà lớp vỏ bảo vệ đang tăng nhẹ.` },
        { f: `Nhân viên vận hành ca`, t: `Phần lớn các cảnh báo này là lỗi thiết bị đo. Nếu xử lý từng cái theo quy trình, mọi chuyện sẽ ổn định lại.`, why: `Các cảnh báo không phải là lỗi. Chúng cho thấy chất làm mát vẫn đang bị mất. Mải chạy theo hơn một trăm cảnh báo từng cái một, kíp trực đã đánh mất bức tranh toàn cảnh.` }
      ],
      inv: `Bạn đã so sánh nhiệt độ phía sau van xả với nhiệt độ trong đường ống của các van an toàn gần đó. Chỉ có đường ống của van xả là nóng rõ rệt. Van đang mở.`,
      adv: {
        c: `Chúng ta nên xử lý cẩn thận từng cảnh báo một. Vội vàng thao tác van có thể gây ra vấn đề mới.`,
        a: `Khởi động lại các bơm và ép nước vào lõi lò.`,
        d: `Nhiệt độ phía sau van xả đã cao kể từ đầu sự cố. Riêng sự kiện đó đã giải thích được nhiều vấn đề khác.`
      },
      flawWhy: `Minerva đã nhầm sự thận trọng với việc làm theo quy trình từng bước một. Trước hơn một trăm cảnh báo, lùi lại để rà soát mọi thứ từ đầu mới là lựa chọn thực sự thận trọng.`,
      opt: [
        { l: `Nhờ người mới rà soát toàn bộ và đóng van chặn của van xả`, d: `Đề nghị nhân sự vừa đến xem toàn bộ đồng hồ đo, chứ không phải các cảnh báo. Nghi ngờ van xả và đóng van chặn của nó.`,
          ok: `Lúc 6 giờ 22 sáng, van chặn được đóng lại. Tình trạng mất chất làm mát cuối cùng đã chấm dứt. Nhưng lõi lò đã bị hư hại nặng.`,
          ng: `Đóng van chặn đã chặn được chỗ rò. Nhưng nhiệt độ lõi lò giảm chậm.` },
        { l: `Xử lý từng cảnh báo theo quy trình`, d: `Kiểm tra lần lượt từng cảnh báo đang kêu, từ trên xuống.`,
          ok: `Một số cảnh báo đã được xử lý. Nhưng van xả vẫn mở.`,
          ng: `Trong lúc kíp trực bận rộn với các cảnh báo, nước trong lõi lò giảm thêm nữa.`,
          tl: `Bận rộn với các cảnh báo, kíp trực để thời gian trôi qua mà không nhận ra van xả bị kẹt mở.` },
        { l: `Khởi động lại các bơm chất làm mát lò`, d: `Chạy lại các bơm đã tắt và tuần hoàn nước qua lõi lò.`,
          ok: `Các bơm đẩy được nước trong một lúc. Nhưng nguyên nhân gây rò vẫn còn đó.`,
          ng: `Các bơm rung lắc dữ dội, và bạn buộc phải tắt chúng ngay lập tức.`,
          tl: `Các bơm chất làm mát lò được khởi động lại khi chưa rõ nguyên nhân. Tình trạng rung lắc dữ dội tiếp diễn.` }
      ],
      hist: `Lúc 6 giờ 22 sáng, van chặn của van xả được đóng lại. Người ta cho rằng các trưởng ca đến nhận ca kế tiếp đã nhận ra van xả có thể bị kẹt mở. Khoảng hai giờ hai mươi phút đã trôi qua kể từ khi sự cố bắt đầu. Các cuộc điều tra sau này cho thấy khoảng một nửa lõi lò đã nóng chảy.`,
      lesson: `Khi có quá nhiều cảnh báo, mỗi cảnh báo trở thành tiếng ồn thay vì thông tin. Hãy chủ động mời những con mắt sẽ rà soát mọi thứ từ đầu.`,
      histTl: `Ca kế tiếp phát hiện van xả bị kẹt mở và đóng van chặn`
    },
    {
      clock: `30 tháng 3 (thứ Sáu), buổi sáng`,
      title: `Phụ nữ mang thai và trẻ em`,
      sit: `Đây là ngày thứ ba của sự cố. Lò phản ứng vẫn đang được làm mát, nhưng chưa ổn định. Sáng nay, để hạ áp suất, khí phóng xạ từ một bể chứa đã được xả ra ngoài. Một trực thăng đo được mức phóng xạ cao ngay phía trên ống khói thông hơi. Khi con số này lan truyền, những lời kêu gọi sơ tán cư dân bắt đầu tăng lên. Từ đây, bạn quyết định ở vị trí của Thống đốc Thornburgh.`,
      rep: [
        { f: `Cán bộ phóng xạ bang`, t: `Mức phóng xạ đo được bên ngoài nhà máy thấp hơn nhiều so với số đo ngay phía trên ống khói.` },
        { f: `Chuyên gia NRC`, t: `Phụ nữ mang thai và trẻ nhỏ nhạy cảm hơn với phóng xạ. Để phòng ngừa, tốt nhất họ nên rời khỏi khu vực.` },
        { f: `Quan chức trụ sở NRC`, t: `Dựa trên số đo, cư dân trong bán kính 10 dặm (khoảng 16 km) quanh nhà máy nên được sơ tán.`, why: `Số đo đó được lấy ngay phía trên ống khói thông hơi. Đó không phải là liều mà người dân quanh nhà máy sẽ nhận phải. Khuyến nghị được đưa ra mà không kiểm tra kỹ ý nghĩa của con số.` }
      ],
      inv: `Các quan chức bang đã thu thập các số đo thực tế quanh nhà máy. Mức phóng xạ bên ngoài nhà máy thấp hơn nhiều. Số đo của trực thăng được lấy ngay phía trên ống khói thông hơi.`,
      adv: {
        c: `Hãy bảo vệ những người dễ tổn thương nhất trước. Cách đó gây ít hỗn loạn hơn nhiều so với di dời tất cả mọi người.`,
        a: `Trụ sở NRC đang khuyến nghị sơ tán. Không còn thời gian để do dự. Ta nên đi trước một bước và di dời toàn bộ khu vực.`,
        d: `Mức phóng xạ đo được quanh nhà máy thấp. Về mặt thống kê, rủi ro tai nạn giao thông trong khi sơ tán còn lớn hơn.`
      },
      flawWhy: `Trong lúc vội vã “đi trước một bước”, Ares không hề kiểm tra con số được đo ở đâu. Di dời một lượng lớn người dựa trên tiền đề sai có nghĩa là chính cuộc sơ tán có thể gây hại cho con người.`,
      opt: [
        { l: `Khuyên phụ nữ mang thai và trẻ mẫu giáo trong 5 dặm rời đi, đề nghị người trong 10 dặm ở trong nhà`, d: `Chỉ đề nghị những người nhạy cảm nhất với phóng xạ rời đi. Đề nghị các cư dân khác ở trong nhà.`,
          ok: `Các trường học gần đó đóng cửa, và các nơi trú ẩn được mở. Số cư dân tự rời đi nhiều hơn rất nhiều so với phạm vi khuyến cáo.`,
          ng: `Khuyến cáo đã được đưa ra, nhưng cả những người không thuộc diện khuyến cáo cũng bắt đầu đồng loạt rời thị trấn. Đường sá tắc nghẽn, và nỗi sợ lan rộng.` },
        { l: `Ra lệnh sơ tán mọi người trong bán kính 10 dặm`, d: `Làm theo khuyến nghị của trụ sở NRC và di dời toàn bộ khu vực cùng lúc.`,
          ok: `Cuộc sơ tán được tiến hành. Nhưng khi con số làm căn cứ hóa ra là một sự hiểu lầm, niềm tin vào chính quyền bang bị lung lay.`,
          ng: `Đường sá ùn tắc. Một số người lâm bệnh trong lúc được chuyển khỏi bệnh viện và viện dưỡng lão.`,
          tl: `Lệnh sơ tán bao trùm bán kính 10 dặm. Giao thông và hỗn loạn khiến việc di dời bệnh viện và viện dưỡng lão gặp khó khăn.` },
        { l: `Tuyên bố không có nguy hiểm và không đưa ra khuyến cáo`, d: `Mức phóng xạ đo được quanh nhà máy thấp. Chờ xem tình hình, để không gây hoảng sợ.`,
          ok: `Không có hỗn loạn lớn. Nhưng khi việc xả phóng xạ được đưa tin, không ai còn tin các thông báo của bang.`,
          ng: `Tin về việc xả phóng xạ lan ra trước, và cư dân giận dữ trước sự im lặng của bang.`,
          tl: `Bang không đưa ra khuyến cáo nào. Khi việc xả phóng xạ bị lộ sau đó, niềm tin sụp đổ.` }
      ],
      hist: `Thống đốc Thornburgh khuyên phụ nữ mang thai và trẻ em mẫu giáo trong bán kính 5 dặm (khoảng 8 km) quanh nhà máy rời đi, và các trường học gần đó đóng cửa. Ông đề nghị cư dân trong bán kính 10 dặm ở trong nhà. Khuyến cáo chỉ áp dụng cho một nhóm nhỏ, nhưng người ta cho rằng hơn một trăm nghìn người đã tự rời khỏi khu vực.`,
      lesson: `Trước khi dùng một con số, hãy kiểm tra nó được đo ở đâu và đo cái gì. Một quyết định nhắm đúng người cần bảo vệ có thể bảo vệ con người tốt hơn quyết định di dời tất cả.`,
      histTl: `Thống đốc Thornburgh khuyên phụ nữ mang thai và trẻ mẫu giáo rời đi`
    },
    {
      clock: `31 tháng 3 (thứ Bảy)`,
      title: `Bong bóng hydro`,
      sit: `Một bong bóng hydro lớn đã được phát hiện ở phần trên của thùng lò phản ứng. Nó hình thành khi vỏ bọc nhiên liệu quá nhiệt phản ứng với nước. Chiều ngày đầu tiên, hydro đã bốc cháy bên trong tòa nhà lớp vỏ bảo vệ, và áp suất tăng vọt trong chốc lát. Một số chuyên gia NRC lo ngại rằng nếu oxy tích tụ trong bong bóng, nó có thể phát nổ. Báo chí đưa tin dồn dập về nỗi lo này, và sự bất an quanh nhà máy lên đến đỉnh điểm.`,
      rep: [
        { f: `Kỹ sư nhà máy`, t: `Nếu điều chỉnh áp suất và lưu lượng nước từng chút một, chúng ta có thể làm bong bóng nhỏ lại.` },
        { f: `Phòng thí nghiệm bên ngoài`, t: `Có những tính toán cho thấy hydro hòa tan trong nước sẽ kết hợp với oxy, nên oxy khó có thể tích tụ trong bong bóng.` },
        { f: `Ước tính của NRC`, t: `Oxy trong bong bóng tiếp tục tăng. Trong vài ngày nữa, nó sẽ đạt đến nồng độ có thể gây nổ.`, why: `Nước trong lò chứa một lượng lớn hydro hòa tan, và bất kỳ lượng oxy nào do bức xạ tạo ra đều nhanh chóng kết hợp với nó để trở lại thành nước. Oxy không thể tích tụ trong bong bóng, và không có nguy cơ nổ. Chỉ trong vài ngày, NRC cũng đi đến cùng kết luận đó.` }
      ],
      inv: `Bạn đã nhờ nhiều tổ chức nghiên cứu kiểm tra các tính toán. Oxy không thể tích tụ trong bong bóng. Kết luận của họ là gần như không có nguy cơ nổ.`,
      adv: {
        c: `Chúng ta nên di dời cư dân phòng khi nó thực sự phát nổ.`,
        a: `Ta cần loại bỏ bong bóng ngay bây giờ. Càng chờ lâu, nguy hiểm càng lớn.`,
        d: `Theo ước tính, nồng độ oxy sẽ đi vào ngưỡng gây nổ trong vài ngày tới. Nước đi hợp lý là gấp rút chuẩn bị sơ tán.`
      },
      flawWhy: `Ước tính của Laplace đã bỏ qua một sự thật hóa học cơ bản: hydro hòa tan trong nước kết hợp với oxy. Dù phép tính có đúng, một tiền đề sai vẫn cho ra đáp án sai.`,
      opt: [
        { l: `Cho kiểm tra các tính toán và làm bong bóng nhỏ dần`, d: `So sánh tính toán của nhiều tổ chức. Trong lúc đó, làm bong bóng nhỏ lại bằng cách điều chỉnh áp suất từ từ. Duy trì một đầu mối thông tin duy nhất.`,
          ok: `Kết luận được đưa ra: không có nguy cơ nổ. Trong vài ngày, bong bóng đã nhỏ đi đáng kể. Ngày 1 tháng 4, Tổng thống Carter đến thăm nhà máy.`,
          ng: `Bong bóng đã nhỏ lại. Nhưng cho đến khi nỗi lo được loại trừ, các bản tin vẫn tiếp tục gieo rắc bất an.` },
        { l: `Công bố nguy cơ nổ và chuẩn bị sơ tán trong bán kính 20 dặm`, d: `Phòng xa, hành động theo giả định tồi tệ nhất.`,
          ok: `Các kế hoạch sơ tán đã sẵn sàng. Nhưng khi rõ ràng là chưa từng có nguy hiểm, thông báo bị coi là báo động nhầm.`,
          ng: `Sau thông báo, một lượng lớn người dân trong bán kính 20 dặm đồng loạt di chuyển. Hỗn loạn lan rộng.`,
          tl: `Nguy cơ nổ hydro được công bố. Một cuộc sơ tán quy mô lớn trong bán kính 20 dặm bắt đầu, và hỗn loạn lan rộng.` },
        { l: `Hạ áp suất nhanh và loại bỏ bong bóng ngay một lần`, d: `Trước khi bong bóng lớn thêm, hạ mạnh áp suất để loại bỏ nó.`,
          ok: `Bong bóng nhỏ lại. Nhưng việc hạ áp suất nhanh đã khiến nhiệt độ lõi lò tăng lên trong chốc lát.`,
          ng: `Việc hạ áp suất nhanh khiến bong bóng giãn nở, và một phần lõi lò lại bị lộ ra khỏi nước.`,
          tl: `Việc hạ áp suất nhanh khiến bong bóng giãn nở, và lõi lò lại bị lộ ra khỏi nước.` }
      ],
      hist: `Harold Denton của NRC đến hiện trường, và thông tin của nhà máy cũng như của chính phủ liên bang được tập trung về một đầu mối duy nhất. Tính toán của nhiều tổ chức cho thấy bong bóng không có nguy cơ phát nổ. Chỉ trong vài ngày, bong bóng đã nhỏ đi đáng kể. Ngày 1 tháng 4, Tổng thống Carter đến thăm nhà máy.`,
      lesson: `Một phép tính càng đáng sợ, bạn càng nên nhờ người khác kiểm tra các tiền đề của nó. Trong lúc kiểm tra, hãy duy trì một đầu mối thông tin duy nhất.`,
      histTl: `Bong bóng hydro được xác định không có nguy cơ nổ. Tổng thống Carter đến thăm hiện trường.`
    }
  ]
};
