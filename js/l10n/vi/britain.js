window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.britain = {
  title: `Trận chiến nước Anh`,
  sub: `Giữ vững bầu trời nước Anh`,
  year: `Tháng 5 đến tháng 9 năm 1940`,
  place: `Sở chỉ huy Bộ Tư lệnh Tiêm kích, Bentley Priory, Anh`,
  role: `Tổng Tư lệnh Bộ Tư lệnh Tiêm kích RAF`,
  roleNote: `Ở vị trí của Thượng tướng Không quân Hugh Dowding`,
  meters: [`Tiêm kích và phi công`, `Mạng lưới phòng không`, `Lòng tin của chính phủ và dân chúng`],
  intro: [
    `Tháng 5 năm 1940. Quân Đức đã đồng loạt xâm lược Hà Lan, Bỉ và Pháp.`,
    `Bầu trời nước Anh do Bộ Tư lệnh Tiêm kích của RAF canh giữ. Vị tư lệnh đã giữ chức khoảng bốn năm và đã dựng nên hệ thống dẫn đường tiêm kích bằng radar và điện thoại.`,
    `Nhưng không đủ tiêm kích. Những chiếc Spitfire và Hurricane mới chỉ về nhỏ giọt.`,
    `Bạn là Tổng Tư lệnh Bộ Tư lệnh Tiêm kích. Giấy triệu tập dự họp Nội các Chiến tranh vừa đến.`
  ],
  endings: [
    { title: `Bầu trời được giữ vững`, text: `Luftwaffe không thể chiếm được bầu trời nước Anh. Số tiêm kích và phi công bạn bảo toàn đã chặn đứng con đường xâm lược.` },
    { title: `Phòng thủ trong gang tấc`, text: `Bầu trời nước Anh đã được giữ, nhưng chỉ vừa đủ. Bộ Tư lệnh Tiêm kích bị tổn thương nặng, lòng tin của chính phủ lung lay.` },
    { title: `Mất bầu trời`, text: `Bộ Tư lệnh Tiêm kích đã cạn lực. Bầu trời nước Anh đang rơi vào tay Luftwaffe.` }
  ],
  epilogue: `Trong lịch sử, Luftwaffe không bao giờ giành được quyền làm chủ bầu trời nước Anh, và ngày 17 tháng 9, Hitler hoãn vô thời hạn cuộc xâm lược. Tháng 8, Thủ tướng Churchill ca ngợi các phi công tiêm kích: “Chưa bao giờ trong lĩnh vực xung đột của loài người, lại có nhiều người chịu ơn nhiều đến thế đối với một số ít như vậy.” Dowding rời chức vụ tháng 11, nhưng về sau ông được công nhận là người đã thắng trận chiến này.`,
  turns: [
    {
      clock: `15 tháng 5 năm 1940`,
      title: `Pháp xin thêm quân`,
      sit: `Ngày 10 tháng 5, quân Đức tấn công ở mặt trận phía tây. Xe tăng Đức xuyên qua rừng Ardennes và phá vỡ phòng tuyến Pháp. Ngày 15, Thủ tướng Pháp Paul Reynaud điện thoại cho Thủ tướng Churchill và nói: “Chúng tôi bị đánh bại rồi.” Pháp đang xin Anh thêm rất nhiều tiêm kích. Nhiều chiếc Hurricane đã mất trên lục địa. Nội các Chiến tranh đang nghiêng về phía đồng ý.`,
      rep: [
        { f: `Phòng Tác chiến Bộ Tư lệnh`, t: `Phòng thủ chính quốc ước tính cần 52 phi đội. Hiện ta chỉ còn tương đương 36.` },
        { f: `Sĩ quan liên lạc Lục quân Pháp`, t: `Thêm 10 phi đội tiêm kích nữa, chúng tôi chặn được mũi đột phá của quân Đức.`, why: `Xe tăng Đức đã chọc sâu qua phòng tuyến Pháp và đang hướng ra eo biển Manche. Tiêm kích không thể chặn một cuộc đột phá trên bộ. Pháp đầu hàng vào tháng 6. Nhiều tiêm kích chiến đấu trên lục địa không bao giờ trở về. Chúng bị bắn rơi hoặc bị bỏ lại khi rút lui.` },
        { f: `Bộ Ngoại giao`, t: `Nếu bây giờ ta từ chối giúp, liên minh với Pháp có thể không trụ nổi.` }
      ],
      inv: `Bạn thu thập báo cáo từ tiền tuyến. Xe tăng Đức đã vượt sông Meuse và đang hướng ra eo biển Manche. Xem ra bao nhiêu phi đội tiêm kích cũng không chặn nổi mũi đột phá trên bộ.`,
      adv: {
        c: `Nếu ta làm yếu phòng thủ chính quốc, nước ta sẽ là mục tiêu kế tiếp. Hãy đưa ra con số và chặn không cho thêm phi đội nào đi.`,
        a: `Nếu Pháp sụp, tiếp theo là ta. Dốc hết ở đây và chặn chúng trên lục địa.`,
        d: `Gửi một nửa số họ xin giữ cho tổn thất kỳ vọng thấp cả về liên minh lẫn phòng thủ chính quốc.`
      },
      flawWhy: `Ares dựa vào báo cáo rằng gửi tiêm kích có thể chặn mũi đột phá. Trận chiến trên bộ khi ấy gần như đã ngã ngũ.`,
      opt: [
        { l: `Gửi đủ 10 phi đội Pháp xin`, d: `Không bỏ rơi đồng minh. Dốc mọi thứ cho lục địa.`,
          ok: `Pháp biết ơn. Nhưng các phi đội lần lượt mất trên lục địa, phòng thủ chính quốc mỏng đi trông thấy.`,
          ng: `Các phi đội mất cùng với sân bay trong cảnh rút lui hỗn loạn. Sự sụp đổ của Pháp không dừng lại.`,
          tl: `Anh gửi thêm 10 phi đội tiêm kích sang Pháp. Phần lớn mất trên lục địa.` },
        { l: `Trình số liệu bằng văn bản, xin ngừng gửi`, d: `Ghi rõ phòng thủ chính quốc cần bao nhiêu phi đội và còn lại bao nhiêu. Chỉ ra lằn ranh mà vượt qua thì phòng tuyến sẽ vỡ. Giữ Spitfire không sang Pháp.`,
          ok: `Nội các Chiến tranh cắt giảm. Nhiều tiêm kích yểm trợ Pháp sẽ bay qua eo biển từ các căn cứ ở Anh.`,
          ng: `Dòng viện trợ bị cắt giảm, nhưng người Pháp phẫn nộ, và còn đọng lại chút va chạm với Thủ tướng.` },
        { l: `Gửi một nửa số Pháp xin`, d: `Giữ thể diện với đồng minh mà vẫn giữ lại một phần phòng thủ trong nước.`,
          ok: `Pháp miễn cưỡng chấp nhận. Một số phi đội kịp trở về trong cuộc rút lui.`,
          ng: `Các phi đội không cứu nổi Pháp, nhiều chiếc không trở về. Phòng thủ chính quốc cũng yếu đi.`,
          tl: `Anh gửi thêm 5 phi đội tiêm kích. Pháp không cứu được, phòng thủ chính quốc suy yếu.` }
      ],
      hist: `Ngày 15 tháng 5, Dowding dự họp Nội các Chiến tranh và phản đối việc gửi thêm tiêm kích. Hôm sau, ngày 16, ông viết thư cho Bộ Không quân. Ông chỉ ra rằng phòng thủ chính quốc đã được đánh giá là cần 52 phi đội, trong khi ông chỉ còn tương đương 36. Ông cảnh báo nếu gửi thêm, việc phòng thủ đất nước sẽ mất. Sau đó, số tiêm kích mới sang Pháp ít đi, và không chiếc Spitfire nào được gửi sang lục địa.`,
      lesson: `Hãy tách mong muốn giúp đồng minh khỏi lằn ranh bạn buộc phải giữ. Khi bạn dùng con số chỉ ra chỗ nào sẽ vỡ, cuộc tranh luận rời khỏi cảm xúc.`,
      histTl: `Viết thư cho Bộ Không quân phản đối gửi thêm tiêm kích sang Pháp`
    },
    {
      clock: `Giữa tháng 7 năm 1940`,
      title: `Tấm lưới vô hình`,
      sit: `Pháp đã đầu hàng hồi tháng 6. Sang tháng 7, Luftwaffe bắt đầu đánh các đoàn tàu vận tải đi qua eo biển Manche. Các trạm radar gọi là Chain Home dàn dọc bờ nam. Chúng phát hiện được đội hình cách hơn 100 km, nhưng số đo độ cao và số lượng không chắc chắn. Báo cáo dồn về sở chỉ huy ở Bentley Priory, được phân loại trên bản đồ, rồi chuyển đến phòng điều hành của các cụm và khu vực. Khi máy bay địch qua bờ biển, Đội Quan sát Phòng không theo dõi bằng mắt và tai. Hải quân muốn tiêm kích lúc nào cũng canh trên các đoàn tàu.`,
      rep: [
        { f: `Trạm radar`, t: `Chúng tôi thấy máy bay địch tập hợp trên bờ biển Pháp. Như vậy ta có thời gian cho tiêm kích cất cánh.` },
        { f: `Hải quân`, t: `Giữ tiêm kích trên đầu đoàn tàu suốt ngày thì địch không chạm được. Chắc các ông đủ nhiên liệu và phi công cho việc đó.`, why: `Tuần tra liên tục làm hao nhiên liệu, máy bay, và trên hết là phi công. Số phi công của Bộ Tư lệnh Tiêm kích có hạn. Địch cũng có thể đợi đội tuần tra cạn nhiên liệu phải về.` },
        { f: `Sở chỉ huy Cụm 11`, t: `Nếu đánh trên eo biển, phi công ta bị bắn rơi sẽ rơi xuống biển. Lực lượng cứu nạn trên biển của ta còn yếu.` }
      ],
      inv: `Bạn kiểm tra bảng quân số phi công và giờ bay. Nếu tuần tra liên tục kéo dài, nhiều phi đội sẽ kiệt sức trong chưa đầy một tháng. Phi công mới bổ sung chưa được huấn luyện đầy đủ.`,
      adv: {
        c: `Phi công trẻ mất trên eo biển thì không thay được. Hãy tin radar và chỉ cho cất cánh khi cần.`,
        a: `Địch đã ra eo biển, đây là lúc giáng đòn mạnh vào chúng.`,
        d: `Với tuần tra liên tục, khả năng chạm địch trên đoàn tàu gần 100%.`
      },
      flawWhy: `Laplace chỉ tối đa hóa khả năng chạm địch. Laplace bỏ qua nhiên liệu, máy bay và sự mệt mỏi của phi công, những thứ mỗi ngày hao đi một chút.`,
      opt: [
        { l: `Duy trì tuần tra thường trực trên đoàn tàu`, d: `Cho tiêm kích bay luân phiên để bầu trời trên đoàn tàu không lúc nào trống.`,
          ok: `Tổn thất của đoàn tàu giảm, Hải quân hài lòng. Nhưng sự mệt mỏi của phi công chất chồng ai cũng thấy.`,
          ng: `Địch đánh vào khoảng hở giữa các ca tuần tra. Đoàn tàu trúng đòn, còn bạn thì có những phi công kiệt sức.`,
          tl: `Bộ Tư lệnh Tiêm kích bắt đầu tuần tra thường trực trên đoàn tàu. Phi công nhanh chóng kiệt sức.` },
        { l: `Dựa vào radar, chỉ cất cánh khi cần`, d: `Chỉ cấp cho đoàn tàu vài tiêm kích. Cất cánh sau khi radar phát hiện địch, và giữ sức cho chủ lực.`,
          ok: `Được dẫn đường bằng vô tuyến từ phòng điều hành, tiêm kích hết lần này đến lần khác xuất hiện trước đội hình địch. Chủ lực được giữ sức.`,
          ng: `Một số đoàn tàu tổn thất nặng, Hải quân phản đối rằng “RAF đã bỏ mặc tàu bè”.` },
        { l: `Đón đánh trên eo biển bằng đội hình lớn`, d: `Khi địch ra eo biển, dùng chủ lực đánh một lượt.`,
          ok: `Bạn giáng cho địch một đòn trên eo biển. Nhưng nhiều phi công bị bắn rơi không bao giờ trở về từ biển.`,
          ng: `Tiêm kích địch đã đợi sẵn. Bạn mất nhiều máy bay và phi công trên eo biển.`,
          tl: `Một đội hình lớn của RAF tìm trận quyết chiến trên eo biển. Nhiều phi công mất tích ngoài biển.` }
      ],
      hist: `Dowding không chịu dồn chủ lực để canh các đoàn tàu trên eo biển. Radar, Đội Quan sát Phòng không, phòng tác chiến sở chỉ huy và các sĩ quan điều hành khu vực đều được nối bằng điện thoại và vô tuyến. Mạng lưới này sau được gọi là “Hệ thống Dowding”. Tiêm kích chỉ cất cánh khi đã biết vị trí địch, nên một lực lượng hạn chế vẫn canh được bầu trời rộng.`,
      lesson: `Lối phòng thủ chắc chắn chạm địch thì mỗi ngày bào mòn bạn một chút. Nếu có cách tìm ra địch, hãy giữ sức cho lúc cần.`,
      histTl: `Giữ sức chủ lực nhờ dùng radar và chỉ huy mặt đất để đánh chặn`
    },
    {
      clock: `Giữa tháng 8 năm 1940`,
      title: `Cái bẫy con số`,
      sit: `Sang tháng 8, Luftwaffe tăng cường đánh sân bay và trạm radar ở miền nam. Đêm nào các phi đội cũng gửi về số máy bay bắn hạ. Cộng lại thì Luftwaffe hẳn đã tổn thất khủng khiếp. Cụm 11, canh giữ vùng đông nam, đã kiệt sức. Trong khi đó, Cụm 13, canh giữ miền bắc Anh và Scotland, có những ngày khá yên.`,
      rep: [
        { f: `Sở chỉ huy Cụm 11`, t: `Giao chiến quá ác liệt. Chúng tôi muốn đổi các phi đội mệt mỏi lấy phi đội từ vùng yên tĩnh.` },
        { f: `Tình báo`, t: `Cộng các báo cáo bắn hạ lại thì Luftwaffe chẳng còn mấy. Chúng không đủ sức đánh miền bắc. Ta có thể đưa hết phi đội phía bắc xuống nam.`, why: `Trong không chiến, nhiều phi công thường cùng nhận bắn hạ một máy bay địch. Cả hai bên đều đếm được số hạ gục cao hơn hẳn thực tế. Ngày 15 tháng 8, Luftwaffe tấn công vùng đông bắc Anh từ căn cứ ở Na Uy và Đan Mạch.` },
        { f: `Phòng không miền bắc`, t: `Bên kia Biển Bắc, Na Uy và Đan Mạch cũng có đơn vị Luftwaffe.` }
      ],
      inv: `Bạn đối chiếu số báo bắn hạ với số xác máy bay địch tìm thấy trên đất liền. Xác tìm được ít hơn nhiều so với báo cáo. Rất có thể số báo cáo đã bị thổi phồng.`,
      adv: {
        c: `Phi công trẻ ở phía nam đã tới giới hạn. Hãy đưa các phi đội từ miền bắc yên tĩnh xuống và cho họ nghỉ.`,
        a: `Địch đã yếu rồi. Tăng số phi vụ và kết liễu trong một đòn.`,
        d: `So báo cáo bắn hạ với xác máy bay, số báo cáo có thể cao gấp mấy lần. Ta nên chiết giảm các con số.`
      },
      flawWhy: `Minerva quá lo cho phi công phía nam nên tin ngay báo cáo “địch không đủ sức đánh miền bắc”. Báo cáo đó dựng trên những con số bắn hạ thổi phồng.`,
      opt: [
        { l: `Đưa hết phi đội miền bắc xuống nam`, d: `Rút lực lượng khỏi miền bắc yên tĩnh và dồn về Cụm 11.`,
          ok: `Các phi đội phía nam được thở. Nhưng trời miền bắc bỏ trống, bạn chỉ may mắn là địch không đến.`,
          ng: `Ngày 15 tháng 8, máy bay ném bom từ Na Uy và Đan Mạch đánh vào nhà máy và sân bay ở vùng đông bắc phòng thủ mỏng.`,
          tl: `Phi đội miền bắc chuyển xuống nam. Ngày 15 tháng 8, vùng đông bắc phòng thủ mỏng bị ném bom.` },
        { l: `Giữ phòng thủ miền bắc, luân phiên phi đội`, d: `Vùng nào cũng giữ một lực lượng nhất định. Đưa phi đội mệt lên bắc, đem phi đội phía bắc xuống nam. Chiết giảm số báo bắn hạ.`,
          ok: `Ngày 15 tháng 8, máy bay ném bom Luftwaffe từ Na Uy và Đan Mạch đến đông bắc. Phi đội miền bắc đã chờ sẵn, địch quay đầu sau khi tổn thất nặng.`,
          ng: `Phòng thủ miền bắc phát huy tác dụng, nhưng Cụm 11 ở phía nam càng kiệt sức.` },
        { l: `Tin báo cáo, chuyển sang tiến công ở phía nam`, d: `Địch đã yếu rồi. Tăng phi vụ và kết liễu trong một đòn.`,
          ok: `Bạn tăng phi vụ và làm địch đau. Nhưng hôm sau, đội hình địch trở lại với quân số như cũ.`,
          ng: `Sức địch chưa hề suy. Những phi công bay hết phi vụ này đến phi vụ khác lần lượt mất đi.`,
          tl: `Tin vào số bắn hạ, RAF tăng phi vụ. Địch không hao mòn, cuộc chiến thành tiêu hao.` }
      ],
      hist: `Dowding giữ lại một phần lực lượng ở miền bắc và đổi các phi đội mệt mỏi lấy phi đội từ vùng yên tĩnh. Ngày 15 tháng 8, Luftwaffe tấn công đông bắc Anh từ căn cứ ở Na Uy và Đan Mạch. Chúng bị đón đánh trên không và tổn thất nặng. Trong phần còn lại của trận chiến, Luftwaffe không bao giờ đột kích lớn ban ngày lên miền bắc nữa. Cả hai bên đều báo số hạ gục cao hơn hẳn thực tế.`,
      lesson: `Con số càng đẹp lòng bạn thì càng nên đối chiếu với con số khác. Hãy lập kế hoạch như thể báo cáo có thể lớn hơn thực tế.`,
      histTl: `Giữ phòng thủ miền bắc và đẩy lui đợt đánh vào đông bắc ngày 15 tháng 8`
    },
    {
      clock: `Đầu tháng 9 năm 1940`,
      title: `Sân bay bốc cháy`,
      sit: `Từ cuối tháng 8, Luftwaffe nện liên tiếp vào các sân bay khu vực của Cụm 11. Biggin Hill, Kenley, Hornchurch và nhiều nơi khác bị ném bom hết lần này đến lần khác, phòng điều hành và đường dây điện thoại bị hư hại. Máy bay mới đang ra khỏi nhà máy, nhưng không đủ phi công dày dạn. Nhiều phi công mới ra tiền tuyến sau khóa huấn luyện ngắn.`,
      rep: [
        { f: `Sở chỉ huy Cụm 11`, t: `Sân bay bị đánh tơi tả, nhưng chúng tôi đang lấp hố bom trên đường băng và làm việc từ phòng điều hành dự phòng.` },
        { f: `Phòng Nhân sự Bộ Tư lệnh`, t: `Phi công càng ít kinh nghiệm càng dễ bị bắn rơi trong vài phi vụ đầu.` },
        { f: `Một phi đội trưởng tiền tuyến`, t: `Phi công mới cũng đánh được nếu ta có đủ số. Cắt ngắn huấn luyện và đưa hết xuống nam ngay.`, why: `Mùa hè 1940, phi công mới huấn luyện ngắn thường bị bắn rơi trong vài phi vụ đầu. Đông mà thiếu kinh nghiệm không làm nên sức chiến đấu.` }
      ],
      inv: `Bạn kiểm tra tổn thất từng phi đội. Phần lớn tổn thất là phi công vừa mới ra tiền tuyến. Huấn luyện càng ngắn, mất càng nhiều.`,
      adv: {
        c: `Ta không thể cứ mất thanh niên cùng với sân bay. Lui về phía bắc sông Thames và chỉnh đốn lại.`,
        a: `Đây là thời khắc quyết định. Đưa mọi người biết bay xuống nam, kể cả người còn đang huấn luyện.`,
        d: `So tổn thất và kinh nghiệm theo từng phi đội, tổn thất thấp nhất khi phi công dày dạn được dồn ra tiền tuyến.`
      },
      flawWhy: `Ares chỉ đo sức mạnh bằng con số. Phi công thiếu kinh nghiệm lấp đầy đội ngũ trên giấy nhưng mất đi rất nhanh.`,
      opt: [
        { l: `Cắt ngắn huấn luyện, đưa hết xuống nam`, d: `Dồn mọi người biết bay, kể cả phi công còn đang huấn luyện, về mặt trận đông nam.`,
          ok: `Các phi đội tuyến đầu đủ quân số. Nhưng tổn thất trong phi công mới cứ tăng.`,
          ng: `Phi công mới lần lượt bị bắn rơi. Cả thế hệ kế tiếp đáng lẽ được huấn luyện cũng mất.`,
          tl: `Phi công mới còn đang huấn luyện bị đẩy gấp ra tiền tuyến. Tổn thất tăng vọt, Bộ Tư lệnh Tiêm kích suýt vỡ.` },
        { l: `Chia phi đội ba hạng, đưa người dày dạn ra tuyến đầu`, d: `Các phi đội nhiều phi công kinh nghiệm giữ vùng đông nam. Phi đội ở vùng khác huấn luyện phi công mới và đưa ra tiền tuyến khi đã sẵn sàng.`,
          ok: `Các phi đội tuyến đầu trụ vững. Ngày 7 tháng 9, Luftwaffe chuyển mục tiêu chính sang London, các sân bay có thời gian hồi phục.`,
          ng: `Gánh nặng lên phi công dày dạn càng lớn. Dù vậy, mặt trận không vỡ.` },
        { l: `Lui về sân bay phía bắc sông Thames`, d: `Bỏ các sân bay phía nam tả tơi và chỉnh đốn ở phía bắc, nơi tiêm kích địch khó với tới.`,
          ok: `Phi công được nghỉ đôi chút. Nhưng trên vùng đông nam, giờ phải lâu hơn mới đến được máy bay ném bom địch.`,
          ng: `Các sân bay và trạm radar ở đông nam bị ném bom gần như không được phòng thủ.`,
          tl: `Cụm 11 lui về bắc sông Thames. Bầu trời và sân bay đông nam bỏ cho Luftwaffe.` }
      ],
      hist: `Đầu tháng 9, Dowding lập cơ chế chia phi đội thành ba hạng: A, B và C. Phi đội hạng A giữ mặt trận đông nam. Phi đội hạng C huấn luyện phi công mới ở vùng yên tĩnh hơn, còn phi công dày dạn của họ được đưa ra tiền tuyến. Ngày 7 tháng 9, Luftwaffe chuyển mục tiêu chính sang London. Dân London phải trả giá đắt, nhưng sân bay của Cụm 11 có thời gian hồi phục.`,
      lesson: `Khi thiếu người, đừng chỉ nghĩ đến lấp cho đủ số mà hãy nghĩ nhiều hơn về việc đặt người dày dạn ở đâu.`,
      histTl: `Chia phi đội hạng A, B, C và đưa phi công dày dạn ra tuyến đầu`
    },
    {
      clock: `Giữa tháng 9 năm 1940`,
      title: `Đội hình Big Wing`,
      sit: `London đã bắt đầu bị ném bom. Thiếu tướng Không quân Keith Park của Cụm 11 cho các đội hình nhỏ một hoặc hai phi đội cất cánh nhanh, đánh địch trước khi bom rơi. Thiếu tướng Không quân Trafford Leigh-Mallory của Cụm 12, ngay phía bắc, đã lập ở Duxford một liên đội lớn từ ba đến năm phi đội, gọi là “Big Wing”. Ông chủ trương giáng một đòn lớn cùng lúc. Big Wing mất thời gian tập hợp, và khi Cụm 11 nhờ canh sân bay, đôi lúc đến quá muộn. Cuộc cãi vã giữa hai người đã đến tai Bộ Không quân. Tin liên tục báo về rằng quân Đức đang chuẩn bị xâm lược tại các cảng eo biển.`,
      rep: [
        { f: `Sở chỉ huy Cụm 11`, t: `Địch từ bờ biển Pháp đến London chỉ mất chốc lát. Không có thời gian lập đội hình lớn.` },
        { f: `Sở chỉ huy Cụm 12`, t: `Big Wing đang bắn hạ máy bay địch nhiều gấp mấy lần các đội hình nhỏ.`, why: `Số báo bắn hạ của Big Wing đặc biệt dễ bị thổi phồng, vì nhiều phi công báo đã bắn trúng cùng một máy bay địch. Các nghiên cứu sau này cho thấy kết quả thực thấp hơn nhiều so với báo cáo.` },
        { f: `Bộ Không quân`, t: `Trong Bộ có người nói Tổng Tư lệnh đang để cuộc cãi vã giữa hai người kéo dài.` }
      ],
      inv: `Bạn đối chiếu báo cáo tác chiến của Big Wing với xác máy bay địch. Nhiều lần báo bắn hạ không xác nhận được. Big Wing mất nhiều thời gian tập hợp, và thường chỉ chạm địch trên đường về sau khi bom đã rơi.`,
      adv: {
        c: `Cách của Cụm 11 đang giữ được mặt trận. Ngài nên nói rõ rằng nhiệm vụ của Big Wing là canh giữ những nơi Cụm 11 yêu cầu.`,
        a: `Nắm đấm lớn đánh mạnh nhất. Cho Cụm 11 chuyển sang đội hình lớn luôn.`,
        d: `Cả hai cách đều có kết quả. Chừng nào chưa đủ dữ liệu để so sánh, lựa chọn hợp lý là không thay đổi gì.`
      },
      flawWhy: `Laplace coi việc “chờ dữ liệu” là trung lập. Nhưng không quyết cũng là một quyết định, và cuộc cãi vã vẫn tiếp tục làm hại sự phối hợp ở tiền tuyến.`,
      opt: [
        { l: `Áp dụng Big Wing khắp nơi`, d: `Mọi tiêm kích, kể cả Cụm 11, lập đội hình lớn rồi mới giao chiến.`,
          ok: `Đội hình lớn làm địch đau. Nhưng trong lúc tập hợp, bom đã rơi.`,
          ng: `Đội hình lớn chưa kịp tụ, máy bay ném bom địch đã đánh London cùng các sân bay rồi bay về.`,
          tl: `Bộ Tư lệnh Tiêm kích chuyển hẳn sang đội hình lớn. Đánh chặn chậm trễ, máy bay ném bom đến London không bị cản.` },
        { l: `Gọi cả hai, phân định rõ vai trò`, d: `Các đội hình nhỏ của Cụm 11 chủ công đánh chặn. Big Wing của Cụm 12 canh sân bay và bắc London khi Cụm 11 yêu cầu. Ban hành thành lệnh bằng văn bản.`,
          ok: `Cụm 12 bắt đầu canh bầu trời trên các sân bay của Cụm 11. Ngày 15 tháng 9, hai cụm phối hợp đón địch trên London.`,
          ng: `Leigh-Mallory tuân lệnh nhưng bất mãn. Lời chỉ trích Tổng Tư lệnh ở Bộ Không quân càng mạnh.`,
          tl: `Tổng Tư lệnh ra lệnh phân vai cho hai cụm. Phối hợp tốt hơn, cuộc cãi vã lắng xuống.` },
        { l: `Để mỗi người theo cách của mình`, d: `Mỗi tư lệnh cụm hiểu mặt trận của mình. Cứ để mỗi người đánh theo cách riêng.`,
          ok: `Ngày 15 tháng 9, Cụm 11 tung hết đội hình nhỏ này đến đội hình nhỏ khác, và buổi chiều Big Wing Duxford cũng xuất hiện trên London. Luftwaffe mất khoảng 60 máy bay, và đã rõ là chúng không thể chiếm bầu trời nước Anh.`,
          ng: `Trận ngày 15 tháng 9 đã thắng. Nhưng cuộc cãi vã vẫn âm ỉ, và Bộ Không quân bắt đầu nghi ngờ khả năng lãnh đạo của Tổng Tư lệnh.` }
      ],
      hist: `Dowding không can thiệp dứt khoát để dàn xếp cuộc cãi vã. Ngày 15 tháng 9, Luftwaffe tung hai đợt tấn công lớn ban ngày vào London. Các đội hình nhỏ của Cụm 11 đón đánh hết lượt này đến lượt khác, và Big Wing Duxford cũng tham chiến. Lúc đó, Anh công bố bắn hạ 185 chiếc, nhưng tổn thất thực của Đức là khoảng 60 máy bay. Dù vậy, đã rõ rằng Luftwaffe không thể chiếm bầu trời nước Anh. Ngày này nay được kỷ niệm là “Ngày Trận chiến nước Anh”. Cuộc cãi vã tiếp diễn, và Dowding rời chức vụ tháng 11. Park cũng rời Cụm 11 vào tháng 12.`,
      lesson: `Nếu giải quyết cãi vã giữa cấp dưới bằng cách “để tiền tuyến tự lo”, tổ chức sẽ mang sẹo dù có thắng. Phân định vai trò là việc của người chỉ huy.`,
      histTl: `Thắng trận không chiến lớn trên London ngày 15 tháng 9`
    }
  ]
};
