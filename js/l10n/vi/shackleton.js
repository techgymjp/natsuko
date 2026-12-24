window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.shackleton = {
  title: "Tàu Endurance",
  sub: "Đưa cả 28 người sống sót trở về",
  year: "1915–1916",
  place: "Biển Weddell, Nam Cực",
  role: "Trưởng đoàn thám hiểm",
  roleNote: "Ở vị trí của Ernest Shackleton",
  meters: ["Tinh thần đội", "Lương thực và vật tư", "Thể lực"],
  intro: [
    "Tháng 8 năm 1914, Đoàn thám hiểm xuyên Nam Cực của Đế quốc Anh do Ernest Shackleton dẫn đầu rời nước Anh.",
    "Mục tiêu: lần đầu tiên băng qua lục địa Nam Cực.",
    "Nhưng trước khi kịp đến đất liền, tàu thám hiểm Endurance đã bị kẹt trong băng trôi ở biển Weddell.",
    "Bạn là người lãnh đạo 28 người. Không có liên lạc với thế giới bên ngoài. Không ai đến cứu."
  ],
  endings: [
    { title: "Tất cả trở về", text: "Cả 28 người đã về nhà. Không mất một ai. Mục tiêu không đạt được, nhưng bạn đã làm tròn bổn phận người lãnh đạo." },
    { title: "Về được, nhưng phải trả giá", text: "Nhiều người đã sống sót trở về. Nhưng bạn để lại nơi xứ băng ấy một mất mát không gì bù đắp được." },
    { title: "Sự im lặng trắng xóa", text: "Khi tàu cứu hộ cuối cùng cũng đến, trên đảo hầu như chẳng còn ai." }
  ],
  epilogue: "Trong lịch sử, cả 28 người của đoàn Endurance đều sống sót trở về. Không mất một ai. Cuộc băng qua lục địa không bao giờ diễn ra, nhưng Shackleton vẫn được nhớ đến như hình mẫu lãnh đạo trong điều kiện khắc nghiệt. Tuy nhiên, ở phía bên kia lục địa, ba người thuộc nhóm biển Ross, những người đặt kho tiếp tế, đã thiệt mạng.",
  turns: [
    {
      clock: "27 tháng 10 năm 1915",
      title: "Bỏ tàu?",
      sit: "Endurance đã bị kẹt trong băng trôi biển Weddell chín tháng. Sức ép của băng đang nghiền thân tàu, và nước cuối cùng đã bắt đầu tràn vào. Có 28 người. Đất liền gần nhất cách hàng trăm kilômét. Không có cách nào liên lạc với bên ngoài.",
      rep: [
        { f: "Thuyền trưởng Frank Worsley", t: "Sống tàu đã vặn vẹo, và nước cứ tuôn vào ở đuôi tàu. Bơm không theo kịp." },
        { f: "Một thủy thủ", t: "Nếu chống đỡ các vách ngăn, tàu có thể trụ thêm ít lâu.", why: "Con tàu đang bị sức ép của băng nghiền nát. Khoảng một tháng sau, ngày 21 tháng 11, Endurance chìm hẳn." },
        { f: "Nhà khí tượng", t: "Xuân đã đến và băng bắt đầu vỡ. Nhưng băng vỡ lại ép vào tàu còn mạnh hơn." }
      ],
      inv: "Bạn kiểm tra tàu cùng Thuyền trưởng Worsley. Thân tàu bị băng vặn méo. Chống đỡ bao nhiêu cũng không theo kịp.",
      adv: {
        c: "Tàu không trụ được. Nên rời đi khi còn đưa được vật tư và xuồng xuống.",
        a: "Ngồi ì trên băng chẳng mang lại cứu viện. Hãy bắt đầu đi bộ về đất liền ngay.",
        d: "Trên tàu có hơi ấm và kho lương thực. Ở trên tàu thì thời gian sống sót dài nhất."
      },
      flawWhy: "Laplace tính thời gian sống sót với giả định con tàu sẽ giữ nguyên như hiện tại. Mô hình thiếu mất thời gian đến lúc tàu chìm.",
      opt: [
        { l: "Bỏ tàu, chuyển vật tư và xuồng lên băng", d: "Kéo ba xuồng cứu sinh, lương thực và lều ra, rồi dựng trại trên băng.", ok: "Mọi người chuyển vật tư ra nhanh gọn. Người ta kể rằng Shackleton bảo họ: “Tàu và đồ dự trữ đã mất, vậy giờ chúng ta về nhà.”", ng: "Vật tư được đưa ra kịp. Nhưng mọi người ủ rũ vì mất con tàu từng là nhà của họ." },
        { l: "Ở lại tàu, tiếp tục chống đỡ và bơm", d: "Tàu vẫn còn nổi. Cố trụ càng lâu càng tốt.", ok: "Tàu trụ được một lúc, nhưng vài ngày sau buộc phải thoát ra. Chỉ cứu được ít vật tư.", ng: "Trong đêm, thân tàu sập đổ cùng một lúc, và mọi người chạy lên băng, bỏ lại phần lớn vật tư.", tl: "Ở trên tàu quá lâu và thoát ra sau khi mất phần lớn vật tư" },
        { l: "Lập tức vượt băng về đất liền", d: "Chất xuồng lên xe trượt và bắt đầu đi bộ về đất liền gần nhất.", ok: "Cuộc hành quân bắt đầu, nhưng băng ép ngổn ngang chắn lối. Ba ngày chỉ đi được vài kilômét.", ng: "Kéo những chiếc xuồng nặng làm mọi người kiệt sức chỉ sau vài ngày. Thể lực hao mòn nghiêm trọng.", tl: "Ép hành quân vượt băng về đất liền và làm mọi người kiệt sức" }
      ],
      hist: "Shackleton bỏ tàu ngày 27 tháng 10 và dựng trại trên băng. Endurance chìm ngày 21 tháng 11. Ông cũng thử hành quân về đất liền, nhưng bỏ cuộc khi băng ép chắn lối.",
      lesson: "Hãy kiểm tra xem lý do bạn nghĩ “ta vẫn ổn” có phải chỉ dựa trên giả định rằng mọi thứ sẽ giữ nguyên hay không.",
      histTl: "Bỏ tàu và dựng trại trên băng"
    },
    {
      clock: "30 tháng 10 năm 1915",
      title: "Mang theo những gì",
      sit: "Để di chuyển với xuồng trên xe trượt, hàng hóa phải cắt đến mức tối thiểu. Lương thực, lều, đồ nấu ăn, xuồng. Đồ đạc cá nhân của mọi người cũng góp thêm trọng lượng.",
      rep: [
        { f: "Phó đoàn Frank Wild", t: "Đồ cá nhân của anh em cộng lại đến vài trăm kilôgam." },
        { f: "Bác sĩ Macklin", t: "Nếu trôi dạt kéo dài, tinh thần suy sụp sẽ nguy hiểm hơn mọi chấn thương." },
        { f: "Một thủy thủ", t: "Đồ xa xỉ không giữ được mạng ai. Nên vứt hết.", why: "Trong điều kiện khắc nghiệt, tinh thần gắn trực tiếp với sự sống còn. Shackleton cho giữ cây đàn banjo như “liều thuốc tinh thần thiết yếu”." }
      ],
      inv: "Bạn bàn với bác sĩ. Ông nói khi đơn điệu và tuyệt vọng kéo dài, mất ngủ và cãi vã rất dễ lan.",
      adv: {
        c: "Cắt trọng lượng, nhưng đừng cắt đi thứ gắn kết mọi người.",
        a: "Chỉ một ngoại lệ là kỷ luật sẽ sụp. Ai cũng cùng một quy tắc.",
        d: "Trọng lượng tối ưu cho những thứ không giúp sống sót là bằng không."
      },
      flawWhy: "Laplace định nghĩa “thứ giúp sống sót” chỉ là nhu cầu vật chất. Ông bỏ quên tinh thần, một nguồn lực vô hình.",
      opt: [
        { l: "Giới hạn đồ cá nhân khoảng 2 pound, trừ đồ giữ tinh thần", d: "Trưởng đoàn vứt những đồng tiền vàng của mình trước. Nhưng cây banjo của Hussey được mang theo làm “thuốc tinh thần”.", ok: "Shackleton là người đầu tiên quẳng tiền vàng xuống tuyết. Mọi người làm theo. Đêm đến, tiếng banjo vang khắp trại.", ng: "Vài người càu nhàu, nhưng thấy trưởng đoàn vứt đồ của chính mình, phần lớn làm theo." },
        { l: "Để mỗi người tự quyết", d: "Tin họ là người trưởng thành.", ok: "Đồ cá nhân nhiều hơn, nhưng ít lời phàn nàn. Hàng nặng.", ng: "Cảm giác bất công lớn dần giữa người nhiều đồ và người ít đồ, và cãi vã nổ ra.", tl: "Để mỗi người tự đóng gói, chịu hàng nặng và oán giận" },
        { l: "Tối thiểu cho tất cả. Không một đồ xa xỉ", d: "Không ngoại lệ. Nghiêm khắc về công bằng và giữ hàng nhẹ.", ok: "Hàng nhẹ đi. Nhưng những đêm dài trong trại im lìm, và mọi người ngày càng ít nói.", ng: "Không có gì để vui, mọi người dễ cáu hơn và cãi nhau nhiều hơn.", tl: "Cấm mọi đồ xa xỉ. Tinh thần sa sút trong chuỗi ngày trôi dạt" }
      ],
      hist: "Shackleton giới hạn đồ cá nhân khoảng 2 pound (khoảng 900 g), và vứt tiền vàng của mình cùng vài trang Kinh Thánh để làm gương. Nhưng ông cho mang theo cây banjo của nhà khí tượng Leonard Hussey như “liều thuốc tinh thần thiết yếu”.",
      lesson: "Khi quyết định, hãy đặt các nguồn lực vô hình như tinh thần và niềm tin vào cùng một sổ cái với những nguồn lực hữu hình.",
      histTl: "Giới hạn đồ cá nhân khoảng 2 pound. Cây banjo là ngoại lệ"
    },
    {
      clock: "9 tháng 4 năm 1916",
      title: "Băng vỡ",
      sit: "Cuộc trôi dạt đã kéo dài năm tháng. Băng dưới trại bắt đầu nứt vỡ. Đã đến lúc ra biển bằng ba chiếc xuồng: James Caird, Dudley Docker và Stancomb Wills. Bạn phải chọn đảo để hướng đến.",
      rep: [
        { f: "Thuyền trưởng Frank Worsley", t: "Xét dòng chảy và gió, đảo Elephant ở phía bắc dễ tới nhất. Nhưng đảo không người, tàu cứu hộ hầu như không bao giờ đi ngang." },
        { f: "Phó đoàn Frank Wild", t: "Đảo Deception ở phía tây có thể có lán và vật tư cho người săn cá voi ghé qua. Nhưng xa." },
        { f: "Một thủy thủ", t: "Trên băng thì ít ra ta không chìm. Ra biển nguy hiểm hơn.", why: "Băng dưới chân cứ vỡ thành mảnh ngày càng nhỏ. Ở lại thì sớm muộn gì cũng bị hất xuống biển." }
      ],
      inv: "Bạn và Worsley đo lại dòng chảy. Dòng chảy về phía tây yếu. Tới đảo Deception sẽ rất khó.",
      adv: {
        c: "Nên đến vùng đất chắc chắn tới được. Chuyện cứu hộ tính sau.",
        a: "Tới đảo không người cũng chẳng cứu được ta. Hãy cược vào đảo Deception, nơi có thể có vật tư.",
        d: "Tính cả khả năng được cứu, đảo Deception, nơi người săn cá voi ghé, có giá trị kỳ vọng cao hơn."
      },
      flawWhy: "Laplace chỉ so khả năng được cứu nếu xuồng đến nơi. Ông không nhân thêm xác suất mọi người kiệt sức trước khi tới được.",
      opt: [
        { l: "Đến đảo Elephant gần hơn", d: "Trước hết hãy chắc chắn lên được đất liền. Từ đó tính chuyện cứu hộ.", ok: "Sau bảy ngày trên biển, đoàn đổ lên đảo Elephant. Đó là mảnh đất đầu tiên họ đặt chân sau 497 ngày.", ng: "Nhiều người bị bỏng lạnh trong chuyến đi giá rét. Dù vậy, tất cả đều lên được đảo Elephant." },
        { l: "Đến đảo Deception xa xôi", d: "Cược vào vật tư và khả năng được cứu.", ok: "Sau chuyến đi tàn khốc, họ tới được đảo. Nhưng trong lán chẳng có bao nhiêu.", ng: "Dòng chảy đẩy họ lùi lại, và xuồng lênh đênh trên biển động nhiều ngày. Mọi người đã gần đến giới hạn.", tl: "Hướng tới đảo Deception nhưng bị dòng chảy đẩy lùi" },
        { l: "Ở lại trên băng", d: "Chờ cơ hội tốt hơn trên băng thay vì ra biển.", ok: "Băng trụ được một lúc, nhưng cuối cùng vẫn buộc phải ra biển.", ng: "Trong đêm băng tách đôi, và có người suýt rơi xuống biển cùng cả lều.", tl: "Ở lại trên băng và thoát trong gang tấc khi băng vỡ" }
      ],
      hist: "Đoàn lên xuồng ngày 9 tháng 4. Sau bảy ngày trên biển, họ đổ lên đảo Elephant ngày 15 tháng 4. Đó là lần đầu tiên sau 497 ngày họ đứng trên đất liền.",
      lesson: "Đừng chỉ so khả năng đạt kết quả tốt nhất. Hãy nhân thêm xác suất thất bại trước khi tới được đó.",
      histTl: "Đổ lên đảo Elephant. Đất liền đầu tiên sau 497 ngày"
    },
    {
      clock: "24 tháng 4 năm 1916",
      title: "Chọn sáu người",
      sit: "Sẽ không có cứu viện nào đến đảo Elephant. Cách đó khoảng 1.300 km, đảo South Georgia có trạm săn cá voi. Cách duy nhất là vượt vùng biển dữ nhất thế giới trên James Caird, chiếc xuồng dài khoảng 7 m. Bạn có thể mang theo năm người. Mạng sống của 22 người ở lại cũng tùy vào người bạn chọn.",
      rep: [
        { f: "Phó đoàn Frank Wild", t: "Tôi sẽ lo cho những người ở lại." },
        { f: "Thuyền trưởng Frank Worsley", t: "Chỉ có tôi định vị được bằng sao." },
        { f: "Một thủy thủ", t: "Thợ mộc McNish từng cãi lệnh Sếp. Không nên cho đi.", why: "McNish là thợ mộc giỏi, và ông thiết yếu cho việc cải tiến xuồng. Người ta cho rằng Shackleton muốn giữ những người bất mãn trong tầm mắt, để tránh rắc rối trong nhóm ở lại." }
      ],
      inv: "Bạn xem xét những người sẽ ở lại đảo. Nếu những người hay cằn nhằn ở cùng nhau, có vẻ Wild sẽ khó giữ trật tự.",
      adv: {
        c: "Nếu bạn ở lại, 22 người trên đảo sẽ yên lòng. Giao chuyến đi cho Worsley, người chuyên môn.",
        a: "Chuyến đi tàn khốc. Chỉ mang những người khỏe và biết nghe lệnh.",
        d: "Tổ hợp tối đa hóa cả khả năng thành công của chuyến đi lẫn sự ổn định của người ở lại là mang theo những người bất mãn."
      },
      flawWhy: "Minerva tập trung vào sự yên lòng của 22 người trên đảo. Nhưng bà xem nhẹ rủi ro khi người lãnh đạo ngồi ngoài chuyến đi nguy hiểm nhất, chuyến cần ý chí mạnh nhất.",
      opt: [
        { l: "Mang người lành nghề và người hay cằn nhằn", d: "Worsley hoa tiêu, Tom Crean trung thành, thợ mộc McNish, Vincent và McCarthy. Giữ người bất mãn trong tầm mắt.", ok: "McNish đóng mặt boong che và cải tiến xuồng để chịu được biển động. Trên đảo, 22 người giữ trật tự dưới quyền Wild.", ng: "Chuyến đi tàn khốc không tả xiết. Dù vậy, những người từng cằn nhằn làm việc chăm chỉ không kém ai." },
        { l: "Chỉ chọn người khỏe, biết vâng lời", d: "Trong chuyến đi nguy hiểm, dễ quản là quan trọng nhất.", ok: "Chuyến đi khởi đầu tốt. Nhưng những kẻ bất mãn ở lại đảo đang làm không khí cả nhóm chua chát.", ng: "Xuồng không được cải tiến đúng cách, và họ liên tục vật lộn với nước ngập. Trên đảo, cãi vã đã nổ ra.", tl: "Ra khơi chỉ với người vâng lời. Bất hòa lan trong số người ở lại đảo" },
        { l: "Ở lại đảo và giao chuyến đi", d: "Có trưởng đoàn bên cạnh sẽ là chỗ dựa lớn nhất cho 22 người.", ok: "Worsley dẫn xuồng xuất sắc. Nhưng tổ chức cuộc cứu hộ cần sức thuyết phục của người lãnh đạo.", ng: "Nhóm trên xuồng do dự ở mọi quyết định khó và chọn sai chỗ đổ bộ.", tl: "Trưởng đoàn ở lại đảo và giao chuyến đi cho thuộc hạ" }
      ],
      hist: "Shackleton đích thân đi chuyến này. Đi cùng ông có Worsley, Crean, McNish, Vincent và McCarthy. Việc mang theo McNish và Vincent, những người từng tỏ ra bất mãn, được cho là một phần nhằm tránh bất hòa trên đảo. Trên đảo, Wild giữ cho 22 người đoàn kết.",
      lesson: "Khi chọn người, hãy nhìn xa hơn năng lực. Nghĩ xem chuyện gì sẽ xảy ra với nhóm ở lại nếu bạn rút người đó đi.",
      histTl: "James Caird ra khơi. Sáu người bắt đầu hành trình khoảng 1.300 km"
    },
    {
      clock: "10 tháng 5 năm 1916",
      title: "Nhầm phía đảo",
      sit: "Sau 16 ngày, họ tới South Georgia. Nhưng họ cập vịnh King Haakon ở bờ nam, đối diện bờ bắc nơi có các trạm săn cá voi. Xuồng đã tả tơi, và hai người quá yếu không đi nổi. Giữa họ và trạm săn cá voi ở Stromness là những sông băng và núi non chưa ai từng vượt qua.",
      rep: [
        { f: "Thuyền trưởng Frank Worsley", t: "Đi vòng đảo bằng đường biển khoảng 240 km. Chiếc xuồng này không làm nổi nữa." },
        { f: "Bản đồ", t: "Phần nội địa đảo gần như trắng trên bản đồ." },
        { f: "Một thủy thủ", t: "Người săn cá voi hẳn cũng vào vịnh này. Cứ chờ, họ sẽ tìm thấy.", why: "Bờ nam nằm ngoài tuyến đường của người săn cá voi. Mùa đông đang đến, và chờ thì hầu như không có cơ hội được tìm thấy." }
      ],
      inv: "Bạn kiểm tra quanh vịnh. Không có dấu hiệu con người, cũng không có vết tích người săn cá voi từng ghé.",
      adv: {
        c: "Đương đầu với núi lạ trong tình trạng kiệt sức là liều lĩnh. Hãy hồi sức và chờ cứu.",
        a: "Ai đi được thì phải vượt núi. Không còn cách nào khác.",
        d: "Không thể ước tính xác suất vượt núi chưa ai biết. Đường biển đã biết là rủi ro tính được."
      },
      flawWhy: "Laplace lầm “rủi ro tính được” với “rủi ro nhỏ”. Đi vòng đảo 240 km trên biển động bằng chiếc xuồng tả tơi thì tính được, nhưng cực kỳ nguy hiểm.",
      opt: [
        { l: "Vượt núi với ba người", d: "Bạn, Worsley và Crean lên đường với trang bị tối thiểu. Người yếu ở lại vịnh.", ok: "Sau 36 giờ đi bộ, họ nghe tiếng còi hơi của trạm săn cá voi Stromness. Ba người đến được trạm.", ng: "Dọc đường, để xuống trước khi trời tối, cả ba ngồi lên cuộn dây và trượt xuống dốc. Thâm tím khắp người, họ đến được trạm." },
        { l: "Đi thuyền vòng quanh đảo", d: "Vá lại chiếc xuồng tả tơi và đi đường biển tới trạm săn cá voi.", ok: "Nhờ phép màu, thời tiết giữ được, và họ tới trạm săn cá voi sau vài ngày.", ng: "Vừa ra đến biển khơi thì bão ập tới, họ phải quay lại vịnh.", tl: "Cố đi chiếc xuồng tả tơi vòng quanh đảo và bị bão chặn lại" },
        { l: "Chờ cứu ở vịnh", d: "Nghỉ ngơi hồi sức trong khi chờ tàu đi ngang.", ok: "Vài tuần sau, một con tàu tình cờ đi ngang tìm thấy họ. Nhưng 22 người trên đảo Elephant phải chờ qua cả mùa đông.", ng: "Không tàu nào đến. Mùa đông đang khép lại, và lương thực sắp cạn.", tl: "Tiếp tục chờ cứu ở vịnh. Mùa đông khép lại" }
      ],
      hist: "Ngày 19 tháng 5, Shackleton, Worsley và Crean lên đường vượt núi. Họ đi bộ 36 giờ và tới trạm săn cá voi Stromness ngày 20 tháng 5. Băng trôi chặn việc cứu 22 người trên đảo Elephant, và chỉ đến lần thử thứ tư mới thành công. Ngày 30 tháng 8 năm 1916, tàu Yelcho của Hải quân Chile đưa toàn bộ họ ra.",
      lesson: "Đứng yên cũng là một lựa chọn. Hãy đo khả năng của việc chờ và của việc hành động bằng cùng một thước đo.",
      histTl: "Tàu Yelcho cứu 22 người trên đảo Elephant. Tất cả sống sót trở về"
    }
  ]
};
