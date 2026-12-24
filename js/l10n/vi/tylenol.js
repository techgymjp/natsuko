window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tylenol = {
  title: `Vụ đầu độc Tylenol`,
  sub: `Quyết định về 31 triệu chai thuốc`,
  year: `Tháng 9 đến tháng 11 năm 1982`,
  place: `Trụ sở Johnson & Johnson, New Brunswick, New Jersey`,
  role: `Chủ tịch Johnson & Johnson`,
  roleNote: `Ở vị trí của James Burke`,
  meters: [`An toàn người tiêu dùng`, `Niềm tin của công chúng`, `Sự sống còn của công ty`],
  intro: [
    `Năm 1982. Thuốc giảm đau Tylenol là một trong những loại thuốc được dùng phổ biến nhất trong các gia đình Mỹ.`,
    `Nó chiếm hơn một phần ba thị trường và là trụ cột lợi nhuận của công ty.`,
    `Công ty có một văn bản mang tên “Cương lĩnh của chúng ta” (Our Credo), do một thành viên gia đình sáng lập viết. Trách nhiệm đầu tiên được nêu trong đó là với những người sử dụng sản phẩm.`,
    `Bạn là chủ tịch. Một tin không thể tin nổi vừa đến từ khu vực Chicago.`
  ],
  endings: [
    { title: `Niềm tin được khôi phục`, text: `Tylenol trở lại kệ hàng, và khách hàng quay về. Cách bạn xử lý khủng hoảng đã làm công chúng tin tưởng công ty sâu sắc hơn.` },
    { title: `Tên tuổi tổn hại`, text: `Công ty trụ lại được. Nhưng người tiêu dùng còn nhớ rất lâu sự do dự của bạn.` },
    { title: `Niềm tin sụp đổ`, text: `Cái tên Tylenol vẫn gắn liền với chất độc cho đến khi nó chìm vào quên lãng.` }
  ],
  epilogue: `Trong lịch sử, chỉ trong vài ngày kể từ cuối tháng 9 năm 1982, bảy người ở khu vực Chicago đã chết sau khi uống viên nang Tylenol bị tẩm xyanua. Công ty thu hồi khoảng 31 triệu chai trên toàn quốc, với chi phí được cho là khoảng 100 triệu đô la. Tháng 11, công ty tung lại Tylenol trong bao bì mới có ba lớp niêm phong, và thị phần phục hồi mạnh mẽ trong khoảng một năm. Vụ việc khiến bao bì chống can thiệp trở thành chuẩn của ngành, và sau đó một đạo luật liên bang chống phá hoại sản phẩm ra đời. Khi một vụ can thiệp khác xảy ra năm 1986, công ty ngừng bán hẳn dạng viên nang. Kẻ gây ra vụ đầu độc năm 1982 đến nay vẫn chưa bị tìm ra.`,
  turns: [
    {
      clock: `30 tháng 9 năm 1982`,
      title: `Báo cáo đầu tiên`,
      sit: `Trong khoảng hai ngày qua, nhiều người gần Chicago đã đột ngột qua đời. Trong đó có một bé gái 12 tuổi và ba người cùng một gia đình. Các quan chức điều tra những cái chết này nhận thấy mọi nạn nhân đều đã uống viên nang Tylenol Extra-Strength (loại mạnh). Nghe nói đã tìm thấy xyanua trong các viên nang. Phóng viên gọi đến không ngớt.`,
      rep: [
        { f: `Quan hệ công chúng`, t: `Các viên nang đáng ngờ dường như cùng một số lô. Các đài truyền hình khắp cả nước đã bắt đầu đưa tin.` },
        { f: `Bộ phận kinh doanh`, t: `Chưa thể kết luận Tylenol gây ra những cái chết này. Rất có thể chỉ là trùng hợp. Làm ầm lên chỉ hại doanh số.`, why: `Người ta đã tìm thấy viên nang chứa xyanua trong các chai thuốc gần nạn nhân. Đã quá muộn để giải thích đây là trùng hợp.` },
        { f: `Bộ phận y khoa`, t: `Chỉ một lượng nhỏ xyanua cũng có thể giết người trong vài phút. Nếu bây giờ người ta uống thuốc trong những chai đang để ở nhà, sẽ có thêm người chết.` }
      ],
      inv: `Bạn xác minh trực tiếp với giới chức Chicago. Viên nang chứa xyanua được tìm thấy trong các chai mà nạn nhân đã lấy thuốc. Đây không phải trùng hợp.`,
      adv: {
        c: `Dù chưa biết nguyên nhân, người ta đang chết. Trước hết hãy bảo mọi người ngừng uống, và thu hồi lô đó.`,
        a: `Ta hãy ra tay trước. Nếu công ty tự đưa ra cảnh báo, ta nắm được câu chuyện.`,
        d: `Loại thuốc này bán hàng chục triệu chai mỗi năm. Xét về thống kê, vài ca tử vong hoàn toàn có thể là trùng hợp. Nên chờ đến khi sự việc rõ ràng.`
      },
      flawWhy: `Laplace tính xác suất dựa trên tổng doanh số. Ông bỏ qua điều khiến trường hợp này khác biệt: các nạn nhân đã uống cùng một sản phẩm ở cùng một khu vực.`,
      opt: [
        { l: `Phát cảnh báo và thu hồi lô hàng`, d: `Lập đội xử lý khủng hoảng. Khuyên người tiêu dùng ngừng dùng sản phẩm, thu hồi lô bị ảnh hưởng và gỡ quảng cáo truyền hình.`,
          ok: `Công ty tự đưa ra cảnh báo và mở đường dây giải đáp thắc mắc. Báo chí đưa tin công ty không che giấu điều gì.`,
          ng: `Cảnh báo đã phát đi, nhưng thông tin lộn xộn, và cửa hàng nhiều nơi rơi vào hỗn loạn.` },
        { l: `Im lặng cho đến khi sự việc rõ ràng`, d: `Chờ cuộc điều tra chính thức, và từ nay đến đó chỉ trả lời “đang điều tra”.`,
          ok: `Cuộc điều tra có tiến triển. Nhưng suốt thời gian đó, những chai thuốc vẫn nằm trên kệ trong nhà người dân.`,
          ng: `Sự im lặng bị xem là dấu hiệu công ty đang che giấu điều gì đó. Người tiêu dùng tiếp tục lo lắng, và tin đồn lan rộng.`,
          tl: `Công ty giữ im lặng, và những chai thuốc còn trong nhà dân không được thu hồi.` },
        { l: `Tuyên bố “sản phẩm không có vấn đề gì”`, d: `Nhấn mạnh việc kiểm soát chất lượng ở các nhà máy là hoàn hảo, và hạn chế thiệt hại doanh số.`,
          ok: `Doanh số trụ được một thời gian. Nhưng các bản tin về sau chỉ trích tuyên bố đó là vội vàng.`,
          ng: `Ngay sau tuyên bố, có tin về một nạn nhân mới. Lời nói của công ty mất hết uy tín.`,
          tl: `Công ty nói sản phẩm an toàn. Ngay sau đó, có thêm một nạn nhân mới.` }
      ],
      hist: `Burke lập một đội xử lý khủng hoảng trong công ty. Công ty khuyên người tiêu dùng ngừng dùng sản phẩm, thu hồi lô bị ảnh hưởng và gỡ quảng cáo Tylenol. Công ty cũng trả lời câu hỏi của báo chí và nhà chức trách.`,
      lesson: `Khi chưa biết nguyên nhân, trước hết hãy chặn những con đường để tổn hại lan rộng. Có những tình huống không cho phép bạn xác minh trước rồi mới hành động.`,
      histTl: `Phát cảnh báo, thu hồi lô hàng và ngừng quảng cáo`
    },
    {
      clock: `Đầu tháng 10 năm 1982`,
      title: `Nhà máy hay cửa hàng?`,
      sit: `Số người chết đã lên đến bảy. Mọi chai chứa viên nang nhiễm độc đều được bán tại các cửa hàng quanh Chicago. Câu hỏi lớn nhất là chất độc đã lọt vào ở đâu. Nếu xảy ra trong nhà máy, các chai thuốc trên khắp cả nước đều nguy hiểm. Nếu xảy ra sau khi thuốc đến cửa hàng, thì ai đó đã mua chúng, bỏ độc vào rồi đặt lại lên kệ. Sắp có một cuộc họp báo.`,
      rep: [
        { f: `Bộ phận sản xuất`, t: `Các chai nhiễm độc có cả những chai sản xuất tại hai nhà máy khác nhau, một ở Pennsylvania và một ở Texas.` },
        { f: `Giám đốc nhà máy`, t: `Trong các nhà máy của ta hoàn toàn không có xyanua. Ở họp báo, ngài có thể khẳng định dứt khoát rằng chất độc lọt vào từ bên ngoài nhà máy.`, why: `Thực tế, phòng kiểm soát chất lượng của nhà máy có dùng một lượng nhỏ xyanua. Nó được cách ly khỏi dây chuyền sản xuất, nhưng khẳng định “hoàn toàn không có xyanua” là sai, và công ty sau đó phải đính chính.` },
        { f: `Luật sư bên ngoài`, t: `Tránh nói bất cứ điều gì có thể bị hiểu là thừa nhận công ty có trách nhiệm. Có nguy cơ bị kiện.` }
      ],
      inv: `Bạn cho kiểm tra từng mục trong sổ kho của nhà máy. Phòng kiểm soát chất lượng có một lượng nhỏ xyanua để thử nghiệm. Nó được cách ly khỏi khu sản xuất.`,
      adv: {
        c: `Chỉ nói những gì ta biết, và tự mình sửa mọi sai sót. Chỉ cần bị phát hiện một lời dối trá, mọi điều ta nói sẽ bị ngờ vực.`,
        a: `Giám đốc nhà máy nói hoàn toàn không có. Hãy tuyên bố mạnh mẽ rằng nhà máy không liên quan, và bảo vệ thanh danh công ty.`,
        d: `Để giảm tối đa nguy cơ bị kiện, lựa chọn hợp lý là nói ít hơn. Nên im lặng cho đến khi điều tra xong.`
      },
      flawWhy: `Ares muốn dùng lời của giám đốc nhà máy mà không kiểm chứng. Nếu câu “hoàn toàn không có” hóa ra sai, mọi phát ngôn khác của công ty cũng sẽ bị ngờ vực.`,
      opt: [
        { l: `Tuyên bố nhà máy không liên quan`, d: `Khẳng định dứt khoát tại họp báo: “Trong nhà máy chúng tôi hoàn toàn không có xyanua. Chất độc lọt vào từ bên ngoài.”`,
          ok: `Cuộc họp báo trông rất mạnh mẽ. Nhưng phóng viên muốn tận mắt xem bên trong nhà máy.`,
          ng: `Vài ngày sau, báo chí đưa tin phòng thí nghiệm của nhà máy có xyanua. Công ty bị tố cáo nói dối.`,
          tl: `Công ty nói nhà máy không có xyanua. Báo chí sau đó tiết lộ nó được trữ trong phòng thí nghiệm.` },
        { l: `Công bố sự thật và tự đính chính sai sót`, d: `Mở cửa nhà máy cho các điều tra viên. Giải thích rằng sản phẩm từ hai nhà máy có liên quan, và tự công bố chuyện xyanua trong phòng thí nghiệm.`,
          ok: `Sản phẩm đến từ các nhà máy khác nhau, còn nạn nhân chỉ ở khu vực Chicago. Cuộc điều tra nghiêng về khả năng ai đó đã can thiệp sau khi thuốc đến cửa hàng. Báo chí khen ngợi sự thẳng thắn của công ty.`,
          ng: `Tin về phòng thí nghiệm gây nghi ngờ một thời gian. Nhưng vì công ty công bố trước, nó không biến thành sự mất lòng tin sâu sắc.` },
        { l: `Im lặng cho đến khi có kết quả`, d: `Chuẩn bị cho các vụ kiện và hạn chế họp báo tối đa.`,
          ok: `Không có sai sót pháp lý nào. Nhưng báo chí bắt đầu đưa tin chẳng thấy bóng dáng công ty đâu.`,
          ng: `Trong thời gian im lặng, tin đồn lan ra rằng chính nhà máy có lỗi.`,
          tl: `Công ty né tránh báo chí, và tin đồn về một sự cố ở nhà máy lan rộng.` }
      ],
      hist: `Công ty hợp tác với cuộc điều tra. Các chai nhiễm độc được sản xuất ở những nhà máy khác nhau, còn nạn nhân tập trung quanh Chicago. Điều này cho thấy ai đó đã can thiệp vào các chai sau khi chúng đến cửa hàng. Theo các nguồn tin, công ty đã đính chính tuyên bố ban đầu và tự tiết lộ rằng một phòng thí nghiệm của nhà máy có một lượng nhỏ xyanua.`,
      lesson: `Giữa khủng hoảng, sự chính xác quan trọng hơn tốc độ trong việc giành niềm tin. Khi phát hiện sai sót, hãy tự mình sửa trước khi người khác chỉ ra.`,
      histTl: `Mở cửa nhà máy cho điều tra viên và tự đính chính sai sót`
    },
    {
      clock: `5 tháng 10 năm 1982`,
      title: `Thu hồi toàn quốc`,
      sit: `Việc can thiệp rất có thể đã xảy ra tại cửa hàng. Mọi nạn nhân đều ở khu vực Chicago. Nhưng tại California, đã có báo cáo về một vụ dường như là bắt chước, can thiệp vào Tylenol. Rút viên nang khỏi mọi cửa hàng trên cả nước đồng nghĩa với khoảng 31 triệu chai và chi phí cỡ 100 triệu đô la. Nghe nói một số quan chức e ngại việc thu hồi toàn quốc, cho rằng làm vậy sẽ khiến kẻ đầu độc cảm thấy mình đã thắng.`,
      rep: [
        { f: `Tài chính`, t: `Thu hồi toàn quốc sẽ ngốn một phần lớn lợi nhuận hằng năm của công ty. Nếu chỉ giới hạn ở một khu vực, thiệt hại chỉ bằng một phần nhỏ.` },
        { f: `Liên lạc chính phủ`, t: `Thu hồi toàn quốc là phản ứng thái quá. Gần như không có khả năng chuyện tương tự xảy ra ngoài Chicago.`, why: `Đã có báo cáo về một vụ dường như là bắt chước bên ngoài Chicago. Một khi thủ đoạn đã được biết qua tin tức, nó có thể xảy ra ở bất kỳ cửa hàng nào.` },
        { f: `Đường dây người tiêu dùng`, t: `Các cuộc gọi đổ về từ khắp cả nước hỏi những chai thuốc ở nhà có an toàn không. Nhiều người muốn đổi viên nang lấy viên nén.` }
      ],
      inv: `Bạn cho thu thập báo cáo từ khắp cả nước. Vụ ở California dường như là bắt chước, và thủ đoạn đã được biết rộng rãi qua tin tức. Không có cơ sở nào để nói những nơi ngoài Chicago là an toàn.`,
      adv: {
        c: `Nhà chức trách cũng đang thận trọng. Ta chỉ thu hồi ở khu vực Chicago nơi có nạn nhân, và tiếp tục cảnh báo ở nơi khác.`,
        a: `Thu hồi toàn quốc và hứa đổi viên nang lấy viên nén. Làm nửa vời sẽ khiến ta mất lòng tin nhiều hơn nữa.`,
        d: `Mọi nạn nhân đều ở khu vực Chicago. Xét chi phí và lợi ích, thu hồi theo khu vực là tối ưu.`
      },
      flawWhy: `Minerva nghĩ rằng làm theo sự thận trọng của nhà chức trách là lựa chọn cẩn trọng. Khi đã xuất hiện kẻ bắt chước, những chai thuốc còn trong nhà dân giờ là mối nguy lớn nhất.`,
      opt: [
        { l: `Thu hồi viên nang trên toàn quốc`, d: `Rút viên nang Tylenol khỏi mọi cửa hàng trên cả nước. Đề nghị người dân đổi viên nang ở nhà lấy viên nén, miễn phí.`,
          ok: `Khoảng 31 triệu chai được thu hồi. Thiệt hại rất lớn, nhưng công ty được nhìn nhận là đặt người tiêu dùng lên trên hết.`,
          ng: `Việc thu hồi tốn kém hơn dự kiến, và giá cổ phiếu giảm. Dù vậy, người tiêu dùng được giữ an toàn.` },
        { l: `Chỉ thu hồi ở khu vực Chicago`, d: `Rút sản phẩm khỏi các cửa hàng ở vùng bị ảnh hưởng, và tiếp tục cảnh báo ở nơi khác.`,
          ok: `Thiệt hại được giữ ở mức thấp. Nhưng người tiêu dùng ở vùng khác lo ngại nhìn những chai thuốc trong cửa hàng.`,
          ng: `Phát hiện vụ can thiệp ở một bang khác. Công ty bị chất vấn gay gắt vì sao không thu hồi toàn quốc.`,
          tl: `Việc thu hồi chỉ giới hạn ở khu vực Chicago. Phát hiện vụ can thiệp ở một bang khác.` },
        { l: `Không thu hồi, dựa vào cảnh báo và kiểm tra`, d: `Tăng cường kiểm tra tại cửa hàng và khuyên người tiêu dùng xem kỹ chai thuốc của mình.`,
          ok: `May mắn là không có nạn nhân mới. Nhưng lập trường của công ty bị chỉ trích nặng nề.`,
          ng: `Một chai lọt qua khâu kiểm tra tại cửa hàng, và tổn hại mới xảy ra.`,
          tl: `Không thu hồi, chỉ kiểm tra tại cửa hàng. Tổn hại mới xảy ra.` }
      ],
      hist: `Khoảng ngày 5 tháng 10, công ty quyết định thu hồi viên nang Tylenol trên toàn quốc. Theo các nguồn tin, đợt thu hồi gồm khoảng 31 triệu chai với chi phí khoảng 100 triệu đô la. Công ty đề nghị người dân đổi viên nang ở nhà lấy viên nén.`,
      lesson: `Khi cân mạng người với chi phí, hãy so những gì bạn sẽ mất trong trường hợp xấu nhất. Trong một khủng hoảng có thể xuất hiện kẻ bắt chước, nơi đã xảy ra tổn hại không phải là nơi duy nhất gặp nguy.`,
      histTl: `Thu hồi khoảng 31 triệu chai viên nang trên toàn quốc`
    },
    {
      clock: `Giữa tháng 10 năm 1982`,
      title: `Bỏ thương hiệu?`,
      sit: `Đợt thu hồi đã xong. Nhưng nghe nói thị phần của Tylenol đã rơi từ hơn một phần ba xuống dưới 10 phần trăm. Nhiều người trong ngành quảng cáo nói cái tên này sẽ không bao giờ bán được nữa. Bạn làm lại từ đầu với tên mới, hay trở lại dưới tên Tylenol? Kẻ đầu độc vẫn chưa bị bắt.`,
      rep: [
        { f: `Công ty quảng cáo`, t: `Cái tên gắn với chất độc không bao giờ hồi phục. Nên làm lại từ đầu với tên mới.`, why: `Nghiên cứu của công ty cho thấy nhiều người tiêu dùng không đổ lỗi cho công ty, và nhiều người nói sẽ quay lại khi sản phẩm an toàn. Thực tế, Tylenol đã giành lại phần lớn thị phần mà không đổi tên.` },
        { f: `Nghiên cứu thị trường`, t: `Phần lớn người tiêu dùng coi công ty là nạn nhân. Nhiều người nói sẽ quay lại khi sự an toàn được chứng minh.` },
        { f: `Quan hệ công chúng`, t: `Các chương trình thời sự truyền hình đang đề nghị đích thân chủ tịch xuất hiện.` }
      ],
      inv: `Bạn xem kỹ nghiên cứu thị trường. Nhiều người từng dùng nói sẽ mua lại khi bao bì an toàn.`,
      adv: {
        c: `Giữ tên cho thấy ta không chạy trốn. Ngài nên đích thân xuất hiện trước công chúng và giải thích.`,
        a: `Nếu bỏ tên bây giờ, kẻ đầu độc thắng. Hãy đường đường chính chính giành lại.`,
        d: `Mức độ thiện cảm với thương hiệu đã giảm mạnh. Dữ liệu trước đây cho thấy tên mới phục hồi nhanh hơn.`
      },
      flawWhy: `Laplace chỉ nhìn vào mức sụt giảm thiện cảm. Ông bỏ qua nghiên cứu cho thấy người tiêu dùng coi công ty là nạn nhân, không phải thủ phạm.`,
      opt: [
        { l: `Giữ tên Tylenol và lên tiếng công khai`, d: `Đích thân lên truyền hình giải thích chuyện đã xảy ra và cách công ty ứng phó. Giữ cái tên, và hứa nó sẽ trở lại dưới hình thức an toàn.`,
          ok: `Burke xuất hiện trên các chương trình thời sự và nói thẳng thắn. Trong người tiêu dùng dần hình thành tâm lý chờ Tylenol trở lại.`,
          ng: `Những lần xuất hiện của ông được đón nhận tốt, nhưng doanh số chưa trở lại ngay.` },
        { l: `Làm lại từ đầu với tên mới`, d: `Bỏ cái tên gắn với ký ức về chất độc.`,
          ok: `Tên mới được chấp nhận mà không gây nhầm lẫn. Nhưng nhiều khách hàng lâu năm dần rời đi.`,
          ng: `Không ai biết tên mới, và điều còn lại chỉ là cảm giác công ty đổi tên để trốn chạy.`,
          tl: `Tên Tylenol bị bỏ để thay bằng một thương hiệu mới.` },
        { l: `Ẩn mình cho đến khi ồn ào lắng xuống`, d: `Chờ báo chí nguội đi, rồi dần dần lặng lẽ trở lại.`,
          ok: `Ồn ào đã lắng xuống. Nhưng thuốc giảm đau của đối thủ đã lấp đầy kệ hàng.`,
          ng: `Trong khi công ty im lặng, đối thủ giành mất khách hàng của Tylenol.`,
          tl: `Công ty giữ im lặng, và thuốc giảm đau của đối thủ chiếm lĩnh kệ hàng.` }
      ],
      hist: `Burke không từ bỏ tên Tylenol. Ông xuất hiện trên các chương trình thời sự truyền hình và nhiều nơi khác để giải thích cách ứng phó của công ty. Nghiên cứu của chính công ty cũng cho thấy nhiều người tiêu dùng sẽ quay lại khi sự an toàn được chứng minh.`,
      lesson: `“Ai cũng nói thế” không giống với điều dữ liệu cho thấy. Trước khi quyết định, hãy kiểm tra xem chính khách hàng đang nói gì.`,
      histTl: `Giữ tên Tylenol. Chủ tịch đích thân giải thích trên truyền hình.`
    },
    {
      clock: `Tháng 11 năm 1982`,
      title: `Ngày trở lại`,
      sit: `Đã đến lúc đưa Tylenol trở lại cửa hàng. Vấn đề là liệu bạn có thể đưa nó trở lại dưới hình thức không bao giờ cho phép thủ đoạn cũ lặp lại hay không. Làm bao bì chống can thiệp sẽ tốn công và tốn tiền. Trong thời gian đó, thuốc giảm đau của đối thủ đã giành thêm thị phần.`,
      rep: [
        { f: `Kỹ sư bao bì`, t: `Dán keo nắp hộp, bọc nhựa quanh cổ chai, và niêm miệng chai bằng lá nhôm. Với ba lớp niêm phong, mọi lần mở đều để lại dấu vết.` },
        { f: `Bộ phận kinh doanh`, t: `Người tiêu dùng đang quên vụ việc rồi, không cần bao bì mới. Đưa ngay hàng kiểu cũ lên kệ, doanh số sẽ trở lại.`, why: `Người tiêu dùng chưa quên. Nhiều người nói sẽ không mua nếu không tự mình thấy được là nó an toàn.` },
        { f: `Quan chức chính phủ`, t: `Cục Quản lý Thực phẩm và Dược phẩm (FDA) đang soạn quy định bắt buộc dùng bao bì chống can thiệp.` }
      ],
      inv: `Bạn cho phỏng vấn người mua hàng tại cửa hàng. Phần lớn họ nhớ vụ việc và nói sẽ không mua nếu bao bì không cho thấy đã bị mở hay chưa.`,
      adv: {
        c: `Hãy làm cho sự an toàn trở thành thứ người ta nhìn thấy được. Ba lớp niêm phong tốn tiền, nhưng là cách nhanh nhất để giành lại niềm tin.`,
        a: `Đối thủ đang chiếm kệ của ta. Phải trở lại với bao bì cũ càng sớm càng tốt.`,
        d: `Nên chờ quy định được ban hành. Nếu cả ngành cùng chịu chi phí như nhau, bất lợi cạnh tranh của ta bằng không.`
      },
      flawWhy: `Ares chỉ nhìn vào việc giành lại kệ hàng nhanh đến đâu. Ông bỏ qua những gì công ty sẽ mất nếu thủ đoạn cũ bị dùng lại.`,
      opt: [
        { l: `Tung lại với bao bì ba lớp niêm phong`, d: `Trở lại trong bao bì chống can thiệp. Phát phiếu giảm giá, và cho đội ngũ kinh doanh giải thích thay đổi trực tiếp với bác sĩ và nhà thuốc.`,
          ok: `Tylenol trong bao bì mới trở lại cửa hàng, và thị phần phục hồi mạnh mẽ trong khoảng một năm. Bao bì cho thấy đã bị mở hay chưa sớm trở thành chuẩn của ngành.`,
          ng: `Bao bì tốn kém, và việc phục hồi mất thời gian. Dù vậy, khách hàng từng chút một quay lại.` },
        { l: `Đưa trở lại ngay với bao bì cũ`, d: `Đặt việc giành lại kệ hàng lên trước.`,
          ok: `Kệ hàng được giành lại nhanh chóng. Nhưng nhiều người mua cầm chai lên rồi lại đặt xuống.`,
          ng: `Một vụ dường như là can thiệp bắt chước khác xảy ra với một chai trong bao bì cũ.`,
          tl: `Tung lại với bao bì cũ. Một vụ can thiệp bắt chước khác xảy ra.` },
        { l: `Chờ quy định của chính phủ`, d: `Trở lại khi đã có chuẩn chung của ngành, trong bao bì đạt chuẩn.`,
          ok: `Sản phẩm trở lại trong bao bì đạt chuẩn. Nhưng giờ nó chỉ ngang hàng đối thủ, và việc khởi đầu muộn gây thiệt hại.`,
          ng: `Trong lúc bạn chờ, đối thủ khóa chặt thị phần, và chỗ trên kệ của Tylenol bị thu hẹp.`,
          tl: `Chờ quy định làm chậm việc tung lại. Đối thủ chiếm thị phần.` }
      ],
      hist: `Tháng 11 năm 1982, công ty tung lại Tylenol trong bao bì có ba lớp niêm phong: nắp hộp dán keo, niêm phong quanh cổ chai, và lớp lá nhôm bịt miệng chai. Công ty phát phiếu giảm giá, và đội ngũ kinh doanh đến gặp giới y khoa để giải thích. Theo các nguồn tin, thị phần phục hồi mạnh mẽ trong khoảng một năm.`,
      lesson: `Để giành lại niềm tin, làm cho sự an toàn hiện rõ trước mắt có sức mạnh hơn việc nói “nó an toàn”.`,
      histTl: `Tung lại trong bao bì ba lớp niêm phong chống can thiệp`
    }
  ]
};
