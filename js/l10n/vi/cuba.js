window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.cuba = {
  title: `Khủng hoảng tên lửa Cuba`,
  sub: `13 ngày bên bờ vực chiến tranh hạt nhân`,
  year: `Tháng 10 năm 1962`,
  place: `Nhà Trắng, Washington, D.C.`,
  role: `Tổng thống Hoa Kỳ`,
  roleNote: `Ở vị trí của John F. Kennedy`,
  meters: [`Cơ hội hòa bình`, `Ủng hộ trong và ngoài nước`, `Dư địa đàm phán`],
  intro: [
    `Tháng 10 năm 1962. Chiến tranh Lạnh giữa Hoa Kỳ và Liên Xô đã trở thành cuộc chạy đua chế tạo vũ khí hạt nhân.`,
    `Năm trước, cuộc đổ bộ của những người Cuba lưu vong được Hoa Kỳ hậu thuẫn, sự kiện Vịnh Con Lợn, đã thất bại.`,
    `Chính quyền Fidel Castro ở Cuba đã xích lại gần Liên Xô. Moskva tuyên bố chỉ gửi vũ khí “phòng thủ”.`,
    `Bạn là Tổng thống Hoa Kỳ. Một bức ảnh trinh sát vừa được đặt lên bàn làm việc của bạn.`
  ],
  endings: [
    { title: `Khủng hoảng đã qua`, text: `Thế giới đã lùi lại khỏi bờ vực chiến tranh hạt nhân. Các quyết định của bạn đã chừa cho phía bên kia một lối lùi.` },
    { title: `Hòa bình mong manh`, text: `Điều tồi tệ nhất đã được tránh khỏi. Nhưng cái giá phải trả là lòng tin của đồng minh và chính người dân của bạn bị tổn hại nặng nề.` },
    { title: `Vượt qua bờ vực`, text: `Qua từng quyết định, bạn đã đẩy thế giới tới ngưỡng cửa chiến tranh hạt nhân.` }
  ],
  epilogue: `Trong lịch sử, Liên Xô tuyên bố rút tên lửa vào ngày 28 tháng 10. Năm sau, 1963, Hoa Kỳ rút tên lửa Jupiter khỏi Thổ Nhĩ Kỳ. Cuộc khủng hoảng dẫn tới việc lập đường dây nóng giữa lãnh đạo Mỹ và Liên Xô, và Hiệp ước Cấm thử hạt nhân từng phần được ký ngay trong năm đó. Sau Chiến tranh Lạnh, người ta mới biết rằng nhiều đầu đạn hạt nhân, kể cả vũ khí hạt nhân chiến thuật, đã được đưa vào Cuba.`,
  turns: [
    {
      clock: `16 tháng 10, 8:45 sáng`,
      title: `Những bức ảnh trinh sát`,
      sit: `Ảnh do máy bay do thám U-2 chụp cho thấy một trận địa tên lửa đạn đạo tầm trung (MRBM) gần San Cristóbal ở miền tây Cuba. Tầm bắn khoảng 1.800 km. Phần lớn miền đông Hoa Kỳ, kể cả Washington, nằm trong tầm với. Liên Xô từ trước tới nay vẫn khẳng định họ không đưa vào bất kỳ vũ khí tấn công nào. Cuộc bầu cử giữa kỳ chỉ còn ba tuần nữa.`,
      rep: [
        { f: `Trung tâm Giải đoán Ảnh CIA`, t: `Những gì chúng tôi xác nhận được là cơ sở phóng tên lửa SS-4. Chúng có thể sẵn sàng khai hỏa chỉ trong 10 ngày đến hai tuần. Vị trí của các đầu đạn hạt nhân chưa được xác nhận.` },
        { f: `Hội đồng Tham mưu trưởng Liên quân`, t: `Một cuộc không kích bất ngờ chắc chắn có thể xóa sổ mọi trận địa tên lửa đã xác nhận. Càng sớm càng tốt.`, why: `Sau đó, tư lệnh Bộ Tư lệnh Không quân Chiến thuật đã nói với Tổng thống: “Chúng tôi chắc chắn tiêu diệt được khoảng 90% số tên lửa đã biết. Chúng tôi không thể bảo đảm tất cả.” Chỉ một tên lửa sống sót cũng vẫn có thể được phóng vào một thành phố Mỹ.` },
        { f: `Bộ Ngoại giao`, t: `Đại sứ Liên Xô Dobrynin dường như vẫn chưa biết chúng ta đã có ảnh.` }
      ],
      inv: `Bạn đã liên hệ trực tiếp với Bộ Tư lệnh Không quân Chiến thuật. Câu trả lời: “Chúng tôi có thể phá hủy phần lớn các trận địa đã xác nhận, nhưng không thể bảo đảm tất cả. Cũng có thể còn những trận địa chúng tôi chưa tìm ra.”`,
      adv: {
        c: `Họ chưa biết chúng ta có ảnh. Sự im lặng đó là một vũ khí. Chúng ta nên dành vài ngày để cân nhắc mọi phương án.`,
        a: `Phải đánh trước khi tên lửa đi vào hoạt động. Hội đồng Tham mưu trưởng nói họ chắc chắn phá hủy được mọi trận địa.`,
        d: `Trong các cuộc khủng hoảng quốc tế trước đây, bên nào sớm giành được dư luận thế giới thường đàm phán thành công hơn. Tôi đề nghị công khai.`
      },
      flawWhy: `Ares dựa lời khuyên vào chính bản báo cáo hứa hẹn “chắc chắn xóa sổ mọi trận địa”. Bản báo cáo đó quá lạc quan.`,
      opt: [
        { l: `Ra lệnh không kích ngay`, d: `Tấn công bất ngờ các trận địa tên lửa theo kế hoạch của Hội đồng Tham mưu trưởng.`,
          ok: `Cuộc không kích phá hủy phần lớn các trận địa. Nhưng Liên Xô ám chỉ sẽ trả đũa ở Berlin, và thế giới đứng trước nguy cơ một chuỗi trả đũa.`,
          ng: `Cuộc không kích không phá hủy được mọi trận địa. Nhiều binh sĩ Liên Xô thiệt mạng, và Moskva công khai thề sẽ trả đũa.`,
          tl: `Quân Mỹ ném bom các trận địa tên lửa ở Cuba mà không báo trước. Binh sĩ Liên Xô thiệt mạng.` },
        { l: `Lập nhóm làm việc bí mật`, d: `Tập hợp chừng một chục cố vấn tin cậy để nghiên cứu các phương án mà không công khai hay tấn công. Giữ lịch trình của Tổng thống như bình thường để không ai nghi ngờ.`,
          ok: `Ủy ban Hành pháp của Hội đồng An ninh Quốc gia (ExComm) bắt đầu họp bí mật. Không kích, phong tỏa, đổ bộ, ngoại giao: giờ đã có thời gian tranh luận mọi phương án.`,
          ng: `Công việc vẫn tiến triển, nhưng báo chí bắt đầu đánh hơi thấy có chuyện. Không còn nhiều thời gian.` },
        { l: `Công khai ngay và kêu gọi Liên Hợp Quốc`, d: `Cho thế giới xem ảnh và vạch trần lời nói dối của Liên Xô trước cộng đồng quốc tế.`,
          ok: `Dư luận thế giới đứng về phía Hoa Kỳ. Nhưng khi lật bài, bạn đã khiến Liên Xô gấp rút triển khai tên lửa.`,
          ng: `Liên Xô bác bỏ các bức ảnh là “bịa đặt” và đẩy nhanh việc triển khai. Lựa chọn cho bước tiếp theo của bạn đã thu hẹp.`,
          tl: `Hoa Kỳ công bố ảnh ngay lập tức. Liên Xô đẩy nhanh việc triển khai.` }
      ],
      hist: `Ngày 16 tháng 10, Kennedy bí mật triệu tập Ủy ban Hành pháp của Hội đồng An ninh Quốc gia (ExComm). Ban đầu, nhiều người ủng hộ không kích, nhưng nhóm đã dành khoảng một tuần cân nhắc các phương án. Trong khi đó, Tổng thống vẫn vận động tranh cử theo lịch để không ai nghi ngờ.`,
      lesson: `Nếu còn chút thời gian, hãy dùng nó để mở rộng các lựa chọn trước khi hành động. Ý tưởng đầu tiên được đưa ra không phải lúc nào cũng là tốt nhất.`,
      histTl: `Lập ExComm bí mật để cân nhắc các phương án`
    },
    {
      clock: `20 tháng 10, 2:30 chiều`,
      title: `Không kích hay phong tỏa?`,
      sit: `Các phương án đã thu hẹp còn hai: không kích các trận địa tên lửa, hoặc phong tỏa để chặn các tàu đến Cuba ngay trên biển. Hội đồng Tham mưu trưởng còn có kế hoạch đổ bộ toàn diện sau không kích. Ảnh mới cho thấy việc xây dựng tại các trận địa tên lửa diễn ra cả ngày lẫn đêm.`,
      rep: [
        { f: `Cố vấn Pháp lý Bộ Ngoại giao`, t: `Theo luật quốc tế, “phong tỏa” là hành động chiến tranh. Nếu gọi đó là “cách ly” và chỉ chặn việc chuyển vũ khí tấn công, chúng ta có thể giữ được vị thế pháp lý và ngoại giao.` },
        { f: `CIA`, t: `Chúng tôi ước tính có khoảng 10.000 quân Liên Xô ở Cuba. Không phát hiện vũ khí hạt nhân chiến thuật. Một cuộc đổ bộ có thể hoàn tất nhanh chóng.`, why: `Thực tế có khoảng 40.000 quân Liên Xô ở Cuba. Vũ khí hạt nhân chiến thuật tầm ngắn cũng đã được đưa vào, và có thể đã được sử dụng nếu quân Mỹ đổ bộ. Những sự thật này chỉ được biết đến sau Chiến tranh Lạnh.` },
        { f: `Bộ trưởng Quốc phòng`, t: `Phong tỏa sẽ không loại bỏ được những tên lửa đã ở Cuba. Nhưng nó cho phía bên kia thời gian suy nghĩ.` }
      ],
      inv: `Bạn cho kiểm tra lại các nguồn tin. Con số quân là ước tính sơ bộ dựa trên ảnh trinh sát, không có xác nhận tại chỗ. Không ai biết hết quy mô vũ khí đã được đưa vào.`,
      adv: {
        c: `Cách ly chừa cho họ đường lui. Đừng dồn họ vào chân tường ngay từ nước đi đầu tiên.`,
        a: `Chỉ 10.000 quân và không có hạt nhân chiến thuật. Đây là cơ hội để đổ bộ và nhổ tận gốc vấn đề.`,
        d: `Xét riêng hiệu quả quân sự, không kích có xác suất loại bỏ tên lửa cao nhất.`
      },
      flawWhy: `Ares coi ước tính của CIA là sự thật. Thực tế, quân Liên Xô đông gấp bốn lần cùng vũ khí hạt nhân chiến thuật đang chờ sẵn.`,
      opt: [
        { l: `Tuyên bố “cách ly”, quân đội trực chiến`, d: `Chỉ chặn tàu chở vũ khí tấn công. Tiếp tục chuẩn bị không kích và đổ bộ, đồng thời câu giờ để đàm phán.`,
          ok: `Ngày 22 tháng 10, bạn tuyên bố cách ly trong bài phát biểu truyền hình. Tổ chức các Quốc gia châu Mỹ nhất trí ủng hộ, và thế giới nín thở chờ diễn biến tiếp theo.`,
          ng: `Bạn tuyên bố cách ly, nhưng phe diều hâu trong nước nổi giận, gọi đó là “yếu đuối”.` },
        { l: `Ném bom các trận địa tên lửa`, d: `Loại bỏ tên lửa bằng một cuộc tấn công chỉ nhắm vào mục tiêu quân sự.`,
          ok: `Cuộc không kích phá hủy phần lớn các trận địa. Liên Xô ám chỉ sẽ trả đũa các căn cứ Mỹ ở Thổ Nhĩ Kỳ.`,
          ng: `Một số bệ phóng sống sót sau không kích. Liên Xô tuyên bố sẽ trả đũa, và quân đội Mỹ nâng mức báo động.`,
          tl: `Quân Mỹ ném bom Cuba. Liên Xô ám chỉ trả đũa ở Thổ Nhĩ Kỳ.` },
        { l: `Không kích rồi đổ bộ toàn diện`, d: `Loại bỏ cùng lúc tên lửa và chính quyền Castro.`,
          ok: `Cuộc đổ bộ được tiến hành, nhưng quân Liên Xô đông gấp bốn lần dự kiến đang chờ sẵn. Thương vong không ngừng tăng.`,
          ng: `Vũ khí hạt nhân chiến thuật lẽ ra không tồn tại đã được dùng nhằm vào lực lượng đổ bộ. Thế giới đứng trước ngưỡng cửa chiến tranh hạt nhân.`,
          tl: `Quân Mỹ đổ bộ lên Cuba. Vũ khí hạt nhân chiến thuật của Liên Xô có thể được sử dụng.` }
      ],
      hist: `Kennedy chọn từ “cách ly” thay vì “phong tỏa” và tuyên bố trong bài phát biểu truyền hình ngày 22 tháng 10. Ông giữ quân đội sẵn sàng không kích và đổ bộ bất cứ lúc nào, đồng thời để phía bên kia có thời gian suy nghĩ.`,
      lesson: `Trước khi ra đòn mạnh, hãy chất vấn chính giả định của mình. Cân nhắc phương án tốt nhất nếu thông tin đúng với thiệt hại nếu thông tin sai.`,
      histTl: `Tuyên bố “cách ly” hải quân trên truyền hình`
    },
    {
      clock: `25 tháng 10, 7:00 sáng`,
      title: `Tuyến cách ly`,
      sit: `Lệnh cách ly có hiệu lực từ ngày 24. Phần lớn tàu hàng Liên Xô dừng lại trước tuyến hoặc quay đầu. Nhưng tàu chở dầu MV Bucharest đang tiến gần tuyến cách ly. Hải quân xin phép lên tàu khám xét.`,
      rep: [
        { f: `Văn phòng Tác chiến Hải quân`, t: `Bucharest có vẻ là tàu chở dầu. Nó không có khoang hàng đủ lớn để chứa tên lửa.` },
        { f: `Máy bay tuần tra`, t: `Trên boong tàu Bucharest có hàng hóa cỡ lớn. Trông như có thể đang che tên lửa.`, why: `Lần kiểm tra thứ hai cho thấy hàng trên boong chỉ là hàng hóa thông thường. Báo cáo quan sát từ xa thường sai.` },
        { f: `Tổng Thư ký LHQ U Thant`, t: `Ông kêu gọi cả Hoa Kỳ lẫn Liên Xô tạm thời kiềm chế và đàm phán.` }
      ],
      inv: `Bạn cho một máy bay tuần tra khác quan sát lại. Hàng trên boong là hàng hóa thông thường, không thấy gì giống tên lửa.`,
      adv: {
        c: `Chặn một con tàu không có vũ khí chẳng được lợi gì. Nhưng ta vẫn cần một nước đi khác để chứng tỏ lệnh cách ly là nghiêm túc.`,
        a: `Trên boong có hàng khả nghi. Nếu lùi bây giờ, lệnh cách ly chỉ là con hổ giấy.`,
        d: `Áp dụng quy tắc nhất quán sẽ tối đa hóa uy tín của lệnh cách ly. Tôi đề nghị lên tàu.`
      },
      flawWhy: `Laplace chỉ tối ưu cho “tính nhất quán của quy tắc”. Ông bỏ qua biến số quan trọng nhất trong mọi cuộc đàm phán: chừa cho lãnh đạo phía bên kia đường lui.`,
      opt: [
        { l: `Lên tàu Bucharest khám xét`, d: `Chặn tàu đúng quy trình, lên tàu và kiểm tra hàng hóa.`,
          ok: `Hàng hóa chỉ là dầu. Liên Xô lên án đây là “cướp biển”, nhưng không xảy ra đụng độ.`,
          ng: `Xô xát nổ ra với thủy thủ đoàn khi lên tàu. Liên Xô tuyên bố từ nay tàu chiến sẽ hộ tống tàu của họ.`,
          tl: `Hải quân Mỹ lên một tàu chở dầu Liên Xô. Liên Xô lên án là “cướp biển”.` },
        { l: `Cho qua, rồi công khai lên tàu khác`, d: `Xác định tàu chở dầu không vũ trang và cho đi. Ngày hôm sau, chọn một tàu hàng không mang cờ Liên Xô và lên tàu một cách hòa bình để chứng tỏ lệnh cách ly là thật.`,
          ok: `Ngày 26, tàu Marucla mang cờ Liban bị lên khám xét một cách hòa bình. Bạn chứng tỏ lệnh cách ly là nghiêm túc mà không làm Liên Xô mất thể diện.`,
          ng: `Quốc hội chỉ trích cách xử lý là “quá mềm”. Dù vậy, đụng độ đã được tránh.` },
        { l: `Bắn cảnh cáo nếu tàu không dừng`, d: `Cho thấy bất kỳ tàu nào vượt tuyến cách ly sẽ không được nương tay.`,
          ok: `Tàu chở dầu đã dừng. Nhưng sự phẫn nộ trước “khiêu khích của Mỹ” đang dâng cao ở Liên Xô.`,
          ng: `Một phát bắn cảnh cáo rơi sát tàu, và thủy thủ bị thương. Hạm đội Liên Xô bắt đầu di chuyển.`,
          tl: `Tàu chiến Mỹ bắn cảnh cáo một tàu chở dầu Liên Xô. Thủy thủ bị thương.` }
      ],
      hist: `Kennedy cho tàu Bucharest đi qua sau khi xác định danh tính. Ngày hôm sau, 26, ông chọn tàu Marucla, một tàu hàng mang cờ Liban do Liên Xô thuê, cho lên tàu, xác nhận không có vũ khí rồi để tàu đi. Việc này chứng tỏ lệnh cách ly là nghiêm túc mà không làm nhục phía bên kia.`,
      lesson: `Quy tắc nhất quán và lối thoát cho đối phương có thể đi cùng nhau. Có nhiều hơn một cách để gửi thông điệp.`,
      histTl: `Lên tàu Marucla mang cờ Liban một cách hòa bình`
    },
    {
      clock: `27 tháng 10, 4:00 chiều`,
      title: `Thứ Bảy Đen`,
      sit: `Đây là ngày tồi tệ nhất từ trước tới nay. Bức thư riêng của Khrushchev tối qua viết: “Nếu Hoa Kỳ hứa không xâm lược Cuba, chúng tôi sẽ rút tên lửa.” Nhưng sáng nay, Đài phát thanh Moskva đổi điều kiện và đòi rút cả tên lửa Jupiter của Mỹ ở Thổ Nhĩ Kỳ. Rồi vừa mới đây, một máy bay do thám U-2 bị bắn rơi trên bầu trời Cuba. Phi công, Thiếu tá Rudolf Anderson, đã thiệt mạng.`,
      rep: [
        { f: `Bộ Quốc phòng`, t: `Vụ bắn rơi U-2 là hành động leo thang có chủ ý do chính Khrushchev ra lệnh.`, why: `Máy bay bị bắn rơi theo quyết định của lực lượng Liên Xô tại Cuba, không có sự chấp thuận của Moskva. Chính Khrushchev cũng bị chấn động.` },
        { f: `Hải quân`, t: `Gần tuyến cách ly, chúng tôi đang thả bom chìm tập luyện vào một tàu ngầm Liên Xô để ra hiệu buộc nó nổi lên.` },
        { f: `Bộ Ngoại giao`, t: `Tên lửa Jupiter đã lỗi thời, và việc rút chúng vốn đang được xem xét. Nhưng nếu thành một thỏa thuận công khai, đồng minh NATO sẽ coi đó là “Mỹ bán đứng đồng minh để tự cứu mình”.` }
      ],
      inv: `Bạn cho các kênh ngoại giao tìm hiểu vụ bắn rơi máy bay. Có dấu hiệu phía Liên Xô cũng đang rối loạn. Nhiều khả năng Moskva đã không chấp thuận trước.`,
      adv: {
        c: `Công khai thì chỉ trả lời đề nghị đầu tiên, còn chuyện Thổ Nhĩ Kỳ thì xử lý qua kênh không ai thấy. Cả hai bên đều cần cách để nói rằng mình thắng.`,
        a: `Vụ bắn rơi là thông điệp của Khrushchev. Ta nên đánh các trận địa tên lửa đất đối không, đúng như đã quyết định từ trước.`,
        d: `Tên lửa ở Thổ Nhĩ Kỳ đã lỗi thời và hầu như không có giá trị chiến lược. Để giảm thiểu tổn thất kỳ vọng, lựa chọn hợp lý là chính thức chấp nhận trao đổi.`
      },
      flawWhy: `Laplace chỉ tính giá trị quân sự của vũ khí. Ông bỏ qua cái giá của một thỏa thuận công khai đối với sự đoàn kết của NATO và chính trị trong nước.`,
      opt: [
        { l: `Trả đũa các trận địa tên lửa đất đối không`, d: `Bạn đã quyết định từ trước sẽ trả đũa nếu U-2 bị bắn rơi. Hãy thực hiện.`,
          ok: `Các trận địa tên lửa đất đối không bị phá hủy. Liên Xô chưa đánh trả, nhưng cánh cửa đàm phán đang khép lại.`,
          ng: `Lực lượng Liên Xô bắn trả cuộc tấn công trả đũa. Có tin các chỉ huy tại chỗ đang ở vị thế có thể dùng vũ khí hạt nhân chiến thuật.`,
          tl: `Quân Mỹ ném bom các trận địa tên lửa đất đối không ở Cuba. Lực lượng Liên Xô bắn trả.` },
        { l: `Chỉ chính thức đáp thư đầu, hứa riêng về Thổ Nhĩ Kỳ`, d: `Chính thức chấp nhận “rút tên lửa đổi lấy lời hứa không xâm lược”. Để em trai Robert trực tiếp nói với Đại sứ Dobrynin rằng tên lửa ở Thổ Nhĩ Kỳ sẽ được rút, với điều kiện không bao giờ công khai.`,
          ok: `Tối hôm đó, Robert Kennedy gặp Đại sứ Dobrynin. Giờ bạn chỉ có thể chờ câu trả lời của Moskva.`,
          ng: `Đề nghị đã được chuyển đi, nhưng Moskva không trả lời. Quân đội đang xúc tiến chuẩn bị không kích.` },
        { l: `Chính thức chấp nhận rút khỏi Thổ Nhĩ Kỳ`, d: `Đặt vài tên lửa lỗi thời lên bàn cân với việc tránh chiến tranh hạt nhân, câu trả lời đã rõ.`,
          ok: `Khủng hoảng dịu đi. Nhưng Thổ Nhĩ Kỳ và các đồng minh NATO phản đối mạnh mẽ rằng “Mỹ đã dùng đồng minh làm con bài mặc cả”.`,
          ng: `Trong nước, thỏa thuận công khai bị chỉ trích là “đầu hàng”. Phe diều hâu trong Quốc hội đòi không kích.`,
          tl: `Hoa Kỳ chính thức tuyên bố rút tên lửa ở Thổ Nhĩ Kỳ. NATO chia rẽ.` }
      ],
      hist: `Kennedy gần như phớt lờ thông điệp thứ hai và trả lời thông điệp thứ nhất. Ngay tối đó, em trai ông là Robert đã bí mật nói với Đại sứ Dobrynin rằng tên lửa ở Thổ Nhĩ Kỳ sẽ được rút trong vòng vài tháng. Cũng trong ngày hôm đó, trên tàu ngầm Liên Xô B-59 đang bị tàu Mỹ thả bom chìm, các sĩ quan đã bàn việc dùng ngư lôi hạt nhân. Vasily Arkhipov, một sĩ quan cấp cao trên tàu, phản đối, và ngư lôi đã không được phóng.`,
      lesson: `Khi thông tin hỗn loạn nhất, đừng mặc định rằng mọi việc phía bên kia làm đều có chủ ý. Hãy tính đến khả năng những người tại chỗ trong tổ chức của họ đang tự hành động.`,
      histTl: `Trả lời bức thư đầu tiên. Hứa riêng sẽ rút tên lửa ở Thổ Nhĩ Kỳ.`
    },
    {
      clock: `28 tháng 10, 9:00 sáng`,
      title: `Tuyên bố rút tên lửa`,
      sit: `Đài phát thanh Moskva đã đọc tuyên bố của Khrushchev. Tên lửa ở Cuba sẽ được tháo dỡ và chuyển về Liên Xô. ExComm thở phào. Nhưng Tham mưu trưởng Không quân Curtis LeMay khăng khăng: “Đây là thất bại lớn nhất trong lịch sử của chúng ta. Ta nên tấn công ngay hôm nay.”`,
      rep: [
        { f: `Tham mưu trưởng Không quân`, t: `Liên Xô chỉ đang câu giờ. Việc rút quân là dối trá, và tên lửa vẫn sẵn sàng phóng.`, why: `Trinh sát sau đó xác nhận Liên Xô thực sự đang tháo dỡ các trận địa. Vào tháng 11, việc chở tên lửa đi cũng đã được chụp ảnh.` },
        { f: `Bộ Ngoại giao`, t: `Khrushchev có thể bị phe cứng rắn trong nước chỉ trích gay gắt.` },
        { f: `Liên Hợp Quốc`, t: `Thủ tướng Cuba Castro từ chối thanh sát tại chỗ để xác minh việc rút tên lửa.` }
      ],
      inv: `Bạn xem những bức ảnh mới nhất từ máy bay trinh sát. Tại một số trận địa, việc tháo dỡ đã bắt đầu.`,
      adv: {
        c: `Nếu ta hả hê, Khrushchev sẽ bị dồn vào thế bí trong nước. Giữ thể diện cho ông ấy là cách tốt nhất để bảo đảm ông ấy giữ lời.`,
        a: `Lợi thế của ta lúc này là áp đảo. Hãy tận dụng cơ hội này để giải quyết dứt điểm vấn đề Cuba.`,
        d: `Để tối đa hóa tỷ lệ ủng hộ, giờ là lúc tuyên bố chiến thắng rõ ràng. Bầu cử giữa kỳ chỉ còn chín ngày.`
      },
      flawWhy: `Laplace tối ưu cho tỷ lệ ủng hộ ngắn hạn. Ông bỏ sót biến số dài hạn: lý do để phía bên kia tiếp tục giữ thỏa thuận.`,
      opt: [
        { l: `Tuyên bố chiến thắng rầm rộ`, d: `Nói với quốc dân rằng quyết tâm của nước Mỹ đã buộc Liên Xô phải lùi bước.`,
          ok: `Tỷ lệ ủng hộ tăng vọt. Nhưng tại một Moskva bị bẽ mặt, việc tháo dỡ bắt đầu chậm lại.`,
          ng: `Tuyên bố chiến thắng khiến phe cứng rắn ở Liên Xô được thể. Lời hứa rút tên lửa bắt đầu lung lay.`,
          tl: `Hoa Kỳ tuyên bố “chiến thắng”. Phe cứng rắn ở Liên Xô lấn lướt.` },
        { l: `Không hả hê, tập trung xác minh việc rút`, d: `Yêu cầu chính quyền không nói về “chiến thắng”, và ra tuyên bố ca ngợi quyết định của Khrushchev là “xứng tầm chính khách”.`,
          ok: `Liên Xô tiếp tục rút tên lửa. Năm sau, đường dây nóng giữa lãnh đạo Mỹ và Liên Xô được thiết lập, và Hiệp ước Cấm thử hạt nhân từng phần được ký kết.`,
          ng: `Việc rút tên lửa vẫn tiến hành, nhưng phe diều hâu tiếp tục gọi bạn là “yếu đuối”. Dù vậy, thỏa thuận vẫn được giữ.` },
        { l: `Gây sức ép đến khi Castro sụp đổ`, d: `Tiếp tục cách ly và duy trì việc chuẩn bị tấn công.`,
          ok: `Liên Xô tiếp tục rút tên lửa, nhưng Cuba cứng rắn hơn. Căng thẳng trong khu vực sẽ kéo dài.`,
          ng: `Bị dồn vào chân tường, Liên Xô ngừng rút tên lửa. Khủng hoảng quay về điểm xuất phát.`,
          tl: `Lệnh cách ly tiếp tục. Liên Xô ngừng rút tên lửa, và khủng hoảng bùng lên trở lại.` }
      ],
      hist: `Kennedy bảo chính quyền không nói về “chiến thắng” và ra tuyên bố ca ngợi quyết định của Khrushchev. Vào tháng 11, hai bên còn thỏa thuận rút các máy bay ném bom IL-28 của Liên Xô, và lệnh cách ly được dỡ bỏ ngày 20 tháng 11.`,
      lesson: `Khi thắng một cuộc đàm phán, hãy đặc biệt lưu ý để phía bên kia không thua quá đậm trong nước. Họ cũng cần lý do để giữ thỏa thuận.`,
      histTl: `Khrushchev tuyên bố rút tên lửa. Hoa Kỳ không hả hê.`
    }
  ]
};
