window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.kurofune = {
  title: `Tàu Đen`,
  sub: `Những con tàu đánh thức một đất nước đang ngủ yên`,
  year: `1853 đến 1854`,
  place: `Thành Edo, Uraga và Yokohama`,
  role: `Lão trung của Mạc phủ Tokugawa`,
  roleNote: `Ở vị trí của Abe Masahiro`,
  meters: [`Dư địa tránh chiến tranh`, `Uy quyền của Mạc phủ`, `Phòng thủ bờ biển`],
  intro: [
    `Năm 1853. Hơn 200 năm qua, Nhật Bản chỉ giữ quan hệ với một số ít nước ngoài.`,
    `Mạc phủ biết rằng nhà Thanh đã thua Anh trong Chiến tranh Nha phiến.`,
    `Năm trước, thương điếm Hà Lan ở Nagasaki báo tin một hạm đội Mỹ đang hướng tới Nhật Bản.`,
    `Bạn là Abe Masahiro, người đứng đầu hội đồng lão trung của tướng quân. Ngày 8 tháng 7 năm 1853, một báo cáo khẩn đến: những con tàu đen lạ đã xuất hiện ngoài khơi Uraga.`
  ],
  endings: [
    { title: `Giữ nước không tốn một viên đạn`, text: `Không một phát súng nào nổ ra, đất nước đã đứng trước cửa một thời đại mới. Bạn đã tranh thủ được thời gian và dùng nó để chuẩn bị.` },
    { title: `Uy quyền lung lay`, text: `Chiến tranh đã được tránh. Nhưng nhiều người bắt đầu nghi ngờ cách Mạc phủ đưa ra quyết định.` },
    { title: `Vịnh biển bốc cháy`, text: `Tiếng đại bác vang dội khắp vịnh Edo. Cuộc xung đột nổ ra khi chưa hề chuẩn bị đã để lại vết thương sâu cho đất nước.` }
  ],
  epilogue: `Trong lịch sử, sau Hiệp ước Kanagawa, Nhật Bản ký những thỏa thuận tương tự với Anh, Nga và Hà Lan. Abe Masahiro thúc đẩy việc xây pháo đài biển Shinagawa, cất nhắc các quan chức có năng lực và lập Trung tâm Huấn luyện Hải quân Nagasaki. Ông qua đời năm 1857, khi mới ngoài ba mươi tuổi. Năm sau, dưới thời Đại lão Ii Naosuke, Mạc phủ ký Hiệp ước Hữu nghị và Thương mại với Hoa Kỳ, cho phép thông thương.`,
  turns: [
    {
      clock: `8 tháng 7 năm 1853, đêm`,
      title: `Tàu Đen ngoài khơi Uraga`,
      sit: `Bốn chiến hạm Mỹ đã thả neo ngoài khơi Uraga. Hai trong số đó là tàu hơi nước, tự di chuyển giữa làn khói của chính mình. Hải đội do Phó đề đốc Perry, tư lệnh Hải đội Đông Ấn, chỉ huy. Ông ta nói mình mang theo thư của Tổng thống và từ chối yêu cầu đến Nagasaki. Phủ phụng hành Uraga đang xin chỉ thị. Mười một năm trước, Mạc phủ đã bỏ lệnh đánh đuổi tàu nước ngoài. Chính sách hiện nay là cấp củi, nước cho họ rồi để họ rời đi trong hòa bình.`,
      rep: [
        { f: `Phủ phụng hành Uraga`, t: `Một viên chức của chúng thần đã tiếp cận soái hạm, nhưng Perry nói chỉ gặp quan chức cấp cao.` },
        { f: `Phiên canh giữ vịnh Edo`, t: `Chúng tôi đã đưa quân ra phòng giữ bờ biển, nhưng không đủ đại bác, mà số đang có lại kém.` },
        { f: `Quan hải phòng`, t: `Đại bác ở các pháo đài vịnh Edo có thể dễ dàng đánh đuổi chúng. Tàu nước ngoài chẳng có gì đáng sợ.`, why: `Các pháo đài vịnh Edo thời đó yếu hơn hẳn pháo trên tàu Mỹ, cả về tầm bắn lẫn uy lực. Nếu đấu pháo, các pháo đài và thị trấn ven biển rất có thể phải hứng chịu thiệt hại một chiều.` }
      ],
      inv: `Bạn cho so sánh đại bác của các pháo đài Uraga với pháo trên tàu đen. Pháo trên tàu bắn xa hơn và nhiều hơn hẳn. Kết luận: nếu đấu pháo, không có cơ hội thắng.`,
      adv: {
        c: `Nếu nổ ra chiến tranh, các thị trấn ven vịnh Edo sẽ cháy trước tiên. Ta nên bình tĩnh xử lý và tranh thủ thời gian.`,
        a: `Tôi nghe nói pháo đài của ta có thể dễ dàng đánh đuổi chúng. Giờ mà tỏ ra yếu đuối, chúng sẽ lấn tới.`,
        d: `Theo tiền lệ, tàu nước ngoài đều nghe theo khi được bảo đến Nagasaki. Làm đúng phép tắc là con đường an toàn nhất.`
      },
      flawWhy: `Ares tin lời khẳng định rằng pháo đài có thể “dễ dàng đánh đuổi” tàu địch. Chưa ai thực sự so sánh các pháo đài với đại bác trên tàu đen.`,
      opt: [
        { l: `Ra lệnh đánh đuổi tàu`, d: `Lệnh cho các pháo đài nổ súng vào tàu đen, buộc chúng rời đi.`,
          ok: `Bất ngờ trước tiếng pháo, hải đội tạm lùi ra khơi. Nhưng Perry tuyên bố sẽ trả đũa và đưa tàu vào sâu hơn trong vịnh Edo.`,
          ng: `Pháo từ tàu đen bắn trả làm các pháo đài câm lặng, lửa bùng lên ở các làng ven biển.`,
          tl: `Mạc phủ nổ súng vào tàu đen. Pháo Mỹ bắn trả tàn phá vùng ven biển.` },
        { l: `Bình tĩnh xử lý, tăng cường canh phòng bờ biển`, d: `Lệnh cho phủ phụng hành tránh mọi va chạm và tranh thủ thời gian để quyết định về bức thư. Yêu cầu các phiên tăng quân canh giữ dọc vịnh Edo.`,
          ok: `Phủ phụng hành bình tĩnh đối phó với người Mỹ và kéo dài được thời gian. Quân canh dàn dọc bờ vịnh Edo.`,
          ng: `Thương lượng diễn ra êm thấm, nhưng tin đồn “tàu nước ngoài sắp tấn công” lan khắp Edo, cả thành náo loạn.` },
        { l: `Khăng khăng bắt họ đến Nagasaki`, d: `Giải thích rằng Nagasaki là cảng duy nhất giao thiệp với nước ngoài, và yêu cầu họ đến đó theo đúng phép tắc.`,
          ok: `Phủ phụng hành nhắc lại yêu cầu tàu đến Nagasaki. Perry từ chối và cho thuyền đo đạc tiến sâu hơn vào vịnh Edo.`,
          ng: `Perry cứng rắn hơn, ra hiệu rằng nếu thư không được nhận, ông ta sẽ tự mang đến Edo.`,
          tl: `Mạc phủ khăng khăng đòi Nagasaki. Hải đội Mỹ tiến sâu hơn vào vịnh Edo.` }
      ],
      hist: `Một viên chức phủ phụng hành Uraga tiếp cận soái hạm Susquehanna, nhưng Perry chỉ chịu gặp quan chức cấp cao và từ chối đến Nagasaki. Mạc phủ chọn tránh xung đột và lệnh cho các phiên canh giữ bờ biển.`,
      lesson: `Nếu cứng rắn mà không đo sức đối phương, bạn có thể đẩy mình vào thế không còn đường lui. Trước hết, hãy đo khoảng cách giữa sức họ và sức mình.`,
      histTl: `Tránh xung đột và tăng cường phòng thủ vịnh Edo`
    },
    {
      clock: `Khoảng ngày 11 tháng 7 năm 1853`,
      title: `Có nhận thư không?`,
      sit: `Perry ra hiệu rằng nếu thư không được nhận, ông ta sẽ cho tàu tiến về Edo và tự trao. Tàu của ông ta đã vào sâu trong vịnh Edo và bắt đầu đo đạc. Tướng quân Tokugawa Ieyoshi đang lâm bệnh. Trong Mạc phủ có người cho rằng chỉ cần nhận thư cũng đã là đồng ý mở cửa đất nước.`,
      rep: [
        { f: `Phủ phụng hành Uraga`, t: `Perry nói chưa cần trả lời ngay. Điều ông ta muốn trước hết là ta nhận bức thư.` },
        { f: `Phủ phụng hành thành Edo`, t: `Edo đang náo loạn. Kẻ thì kéo nhau đi xem tàu đen, người thì chạy khỏi thành.` },
        { f: `Viên quan nghiên cứu tiền lệ`, t: `Bảy năm trước, tàu của Biddle cứ thế bỏ đi khi ta không chịu nhận gì. Nếu ta kiên quyết từ chối, tàu này cũng sẽ đi.`, why: `Khác với Biddle, Perry sẵn sàng ở lại dù bị từ chối. Ông ta đến bằng tàu hơi nước và đo đạc sâu trong vịnh Edo. Nếu Mạc phủ cứ tiếp tục từ chối, xung đột có thể đã nổ ra ngay trước cửa Edo.` }
      ],
      inv: `Bạn hỏi phủ phụng hành Uraga thêm về Perry. Khác với Biddle, ông ta không có dấu hiệu nào sẽ lùi bước nếu bị từ chối. Thuyền đo đạc của ông ta vẫn tiếp tục tiến sâu vào vịnh Edo.`,
      adv: {
        c: `Hãy nhận thư và nói rằng ta cần thời gian để trả lời. Lúc này tránh xung đột là trên hết.`,
        a: `Nếu nhận, thì ném trả yêu cầu của chúng ngay tại chỗ. Ta nên nói rõ: không thông thương, cũng không mở cảng.`,
        d: `Theo tiền lệ, tàu của Biddle đã rời đi khi bị từ chối. Nếu ta đáp lại y như vậy, tôi cho rằng khả năng họ rời đi là cao nhất.`
      },
      flawWhy: `Laplace áp dụng nguyên xi trường hợp lần trước. Lần này, tính chất hải đội và quyết tâm của người chỉ huy đều khác.`,
      opt: [
        { l: `Nhận thư ở Kurihama, sang năm trả lời`, d: `Bố trí nơi gặp tại Kurihama gần Uraga và nhận thư. Nói rằng sẽ trả lời sau, không hứa gì tại chỗ.`,
          ok: `Ngày 14 tháng 7, phụng hành Uraga nhận thư tại Kurihama. Perry nói sang năm sẽ quay lại nghe trả lời, rồi hải đội nhổ neo.`,
          ng: `Thư đã được nhận, nhưng ở Edo nổi lên tiếng kêu rằng “Mạc phủ đã cúi đầu trước ngoại bang”.` },
        { l: `Không nhận thư, bắt đến Nagasaki`, d: `Giữ đúng phép nước, từ chối nhận thư tại đây.`,
          ok: `Perry tỏ ý bất bình nhưng tạm lùi ra khơi. Ông ta chưa bỏ kế hoạch tiến sâu vào vịnh Edo.`,
          ng: `Hải đội tiến sâu vào vịnh, gần đến mức từ Edo cũng nhìn thấy. Cả thành rơi vào hỗn loạn.`,
          tl: `Mạc phủ từ chối nhận thư. Hải đội Mỹ áp sát Edo.` },
        { l: `Nhận thư rồi bác thẳng yêu cầu`, d: `Nhận thư, nhưng nói ngay tại chỗ rằng sẽ không cho thông thương, cũng không mở cảng.`,
          ok: `Lập trường của Mạc phủ đã rõ. Nhưng Perry rời đi và để lại lời: “Lần sau tôi sẽ đến với hạm đội lớn hơn.”`,
          ng: `Sau khi bị cự tuyệt, Perry tỏ thái độ cứng rắn hơn và mở rộng đo đạc vịnh Edo.`,
          tl: `Mạc phủ bác yêu cầu ngay khi nhận thư. Người Mỹ cứng rắn hơn.` }
      ],
      hist: `Mạc phủ quyết định nhận thư. Ngày 14 tháng 7, các phụng hành Uraga nhận thư của Tổng thống Fillmore tại Kurihama. Câu trả lời được hoãn sang năm sau, và Perry rời vịnh Edo ngày 17 tháng 7. Không lâu sau, ngày 27 tháng 7, tướng quân Ieyoshi qua đời.`,
      lesson: `Cách từng hiệu quả chưa chắc lần nào cũng hiệu quả. Trước khi dựa vào tiền lệ, hãy kiểm tra xem đối phương và tình thế có còn giống lần trước không.`,
      histTl: `Nhận thư tại Kurihama, hoãn trả lời sang năm sau`
    },
    {
      clock: `Tháng 8 năm 1853`,
      title: `Có nên hỏi ý kiến?`,
      sit: `Tướng quân Ieyoshi đã mất, người kế vị Iesada lại ốm yếu. Sang năm Perry sẽ quay lại lấy câu trả lời. Mạc phủ nên tự mình quyết định, hay hỏi ý kiến các daimyō và quan lại? Cho đến nay, hội đồng lão trung vẫn lo việc đối ngoại. Hỏi cả các daimyō ngoại dạng, những lãnh chúa đứng ngoài vòng thân cận của nhà Tokugawa, là chuyện chưa từng có.`,
      rep: [
        { f: `Sứ giả phiên Mito`, t: `Tokugawa Nariaki, cựu phiên chủ Mito, đang hối thúc phải có lập trường cứng rắn với người ngoại quốc.` },
        { f: `Ty tài chính`, t: `Xây pháo đài biển và đóng tàu lớn sẽ tốn kém vô cùng. Không có các phiên giúp thì không làm nổi.` },
        { f: `Một phụ tá của bạn`, t: `Đại đa số daimyō muốn sang năm đánh đuổi tàu nước ngoài. Đó là ý chí của cả nước.`, why: `Các ý kiến thực sự gửi về rất đa dạng. Nhiều người cho rằng Nhật Bản nên tránh chiến tranh và trì hoãn trả lời, chỉ một số kêu gọi đánh đuổi tàu ngay. Nói đến “ý chí của cả nước” khi chưa thu thập xong ý kiến là quá vội.` }
      ],
      inv: `Bạn đọc và đối chiếu những bức thư các daimyō đã gửi đến. Ý kiến của họ tản mát, không nhiều người chủ trương rõ ràng phải đánh đuổi tàu.`,
      adv: {
        c: `Đây là việc hệ trọng của quốc gia. Ta nên hỏi ý kiến các daimyō và quan lại. Ai cũng góp phần quyết định thì ai cũng sẽ làm theo.`,
        a: `Đại đa số daimyō muốn đánh đuổi tàu. Ta nên thuận theo ý chí cả nước và quyết định sang năm đánh đuổi chúng.`,
        d: `Câu hỏi mơ hồ thì câu trả lời cũng thường mơ hồ. Hiệu quả hơn là đưa ra dự thảo chính sách, xin ý kiến về nó, đồng thời chuẩn bị phòng thủ.`
      },
      flawWhy: `Ares đinh ninh rằng những ý kiến chưa thu thập được chính là “ý chí của cả nước”. Chính sách dựng trên giả định đó dẫn thẳng đến xung đột vào năm sau.`,
      opt: [
        { l: `Hỏi ý kiến daimyō và quan lại`, d: `Cho họ xem bản dịch bức thư, và nhận ý kiến bằng văn bản cả từ daimyō ngoại dạng lẫn quan lại Mạc phủ.`,
          ok: `Vài trăm bản ý kiến được gửi về. Được góp tiếng nói vào việc nước khiến nhiều người muốn giúp Mạc phủ.`,
          ng: `Ý kiến chia rẽ, không có kế sách nào đủ sức quyết định. Việc này cũng mở đường cho daimyō ngoại dạng có tiếng nói trong chính sự của Mạc phủ.` },
        { l: `Đưa dự thảo trước, rồi xin ý kiến và gấp rút phòng thủ`, d: `Trước hết nêu phương án của Mạc phủ: “tránh chiến tranh và trì hoãn trả lời”. Xin ý kiến về phương án đó. Đồng thời bắt đầu xây pháo đài biển và đóng tàu lớn.`,
          ok: `Các daimyō bàn luận xoay quanh phương án của Mạc phủ, cuộc tranh luận dễ đi đến thống nhất hơn. Công trình pháo đài biển khởi công.`,
          ng: `Một số daimyō càu nhàu rằng “kết luận đã định sẵn”. Dù vậy, việc phòng thủ vẫn tiến triển.`,
          tl: `Mạc phủ đưa dự thảo trước khi xin ý kiến. Tranh luận đi đến thống nhất, phòng thủ bờ biển tiến triển.` },
        { l: `Tuyên bố sang năm sẽ đánh đuổi tàu`, d: `Thuận theo ý chí cả nước, quyết định đánh đuổi Perry khi ông ta quay lại.`,
          ok: `Phe chủ trương đuổi người ngoại quốc hoan nghênh chính sách cứng rắn. Nhưng hơn ai hết, các quan hải phòng biết rõ ta chưa đủ sức làm việc đó.`,
          ng: `Tin về chính sách này đến tai người Mỹ, và lần tới dự kiến một hạm đội lớn hơn sẽ đến.`,
          tl: `Mạc phủ tuyên bố sang năm sẽ đánh đuổi tàu. Nguy cơ chiến tranh tăng cao.` }
      ],
      hist: `Abe Masahiro cho các daimyō xem bản dịch bức thư và xin ý kiến rộng rãi, kể cả từ daimyō ngoại dạng và quan lại Mạc phủ. Tương truyền cả dân thị thành cũng gửi ý kiến. Phần lớn cho rằng Nhật Bản nên tránh chiến tranh và trì hoãn trả lời. Cũng trong năm đó, Abe bắt đầu xây pháo đài biển Shinagawa và bãi bỏ lệnh cấm đóng tàu lớn. Việc hỏi ý kiến rộng rãi khiến cách ứng phó mang dáng dấp một nỗ lực của cả nước. Một số sử gia cũng coi đây là bước ngoặt làm suy yếu thể chế trong đó Mạc phủ một mình quyết định quốc sự.`,
      lesson: `Thu thập ý kiến rộng rãi là quan trọng. Nhưng hỏi mà không có dự thảo để phản hồi thì câu trả lời có thể chỉ tản mát.`,
      histTl: `Hỏi ý kiến rộng rãi daimyō và quan lại Mạc phủ`
    },
    {
      clock: `Tháng 2 năm 1854`,
      title: `Perry trở lại`,
      sit: `Perry quay lại sớm hơn đã hẹn. Hải đội của ông ta đã tăng lên bảy tàu, rồi chín tàu. Lần này ông ta thả neo ngoài khơi Koshiba, gần Edo hơn trước. Mạc phủ nói muốn gặp ở Uraga, nhưng Perry khăng khăng đòi một nơi gần Edo hơn.`,
      rep: [
        { f: `Ủy viên tiếp sứ`, t: `Perry bác bỏ Uraga và muốn đàm phán ở nơi gần Edo hơn.` },
        { f: `Quan công trường pháo đài Shinagawa`, t: `Việc xây pháo đài biển đang tiến triển, nhưng vẫn chưa xong.` },
        { f: `Viên chức phủ phụng hành Uraga`, t: `Nếu ta kiên quyết bảo Perry quay về Uraga, ông ta sẽ nghe. Lần trước, rốt cuộc ông ta cũng trao thư ở Kurihama, nơi ta chọn.`, why: `Lần này Perry từ chối đàm phán ở Uraga và liên tục đòi một nơi gần Edo hơn. Nếu Mạc phủ cứ cố giữ Uraga, hải đội có thể đã tiến thẳng đến sát Edo.` }
      ],
      inv: `Bạn yêu cầu các ủy viên tiếp sứ báo cáo tường tận các cuộc trao đổi với Perry. Perry đã nói thẳng là không có ý định quay về Uraga.`,
      adv: {
        c: `Lần trước, việc trao nhận diễn ra gần Uraga. Ta nên theo đúng thủ tục và tiếp tục giữ Uraga.`,
        a: `Chẳng cần cho chúng chỗ nào để đàm phán cả. Trả lời “không” rồi đuổi chúng về ngay.`,
        d: `Yokohama, một ngôi làng nằm giữa Uraga và Edo, đáp ứng điều kiện của cả hai bên. Đó là thỏa hiệp tối ưu.`
      },
      flawWhy: `Minerva bám vào thủ tục lần trước. Minerva không hề kiểm tra xem đối phương có chấp nhận lại thủ tục đó không.`,
      opt: [
        { l: `Dựng hội quán ở Yokohama, đồng ý đàm phán`, d: `Dựng nhà tiếp sứ tại làng Yokohama, giữa Uraga và Edo. Giao cho Hayashi Fukusai, người đứng đầu học viện Nho giáo của Mạc phủ, chủ trì đàm phán.`,
          ok: `Hội quán được dựng ở Yokohama, đàm phán bắt đầu vào tháng 3. Hayashi bình thản đối diện với Perry.`,
          ng: `Đàm phán bắt đầu ở Yokohama, nhưng việc để người ngoại quốc đến gần Edo như vậy bị chỉ trích gay gắt.` },
        { l: `Khăng khăng gặp ở Uraga`, d: `Theo đúng thủ tục lần trước, tuyên bố không gặp ở đâu ngoài Uraga.`,
          ok: `Trong khi công văn qua lại, hải đội vẫn neo tại chỗ. Đàm phán chưa bắt đầu, thời gian cứ trôi đi.`,
          ng: `Perry mất kiên nhẫn và đưa hải đội đến sát Edo. Cả thành rối loạn.`,
          tl: `Mạc phủ khăng khăng đòi Uraga. Hải đội Mỹ áp sát Edo.` },
        { l: `Không đàm phán, chỉ trao thư cự tuyệt`, d: `Trao thư trả lời bằng văn bản rằng sẽ không cho thông thương, không mở cảng, và yêu cầu họ rời đi.`,
          ok: `Bạn đã trao thư trả lời, nhưng Perry không chịu nhận và đưa hải đội vào sâu hơn trong vịnh Edo.`,
          ng: `Perry ra hiệu có thể phong tỏa vịnh Edo. Nếu đường biển bị cắt, gạo và hàng hóa sẽ không còn đến được Edo.`,
          tl: `Mạc phủ từ chối đàm phán. Hải đội Mỹ siết chặt sức ép lên vịnh Edo.` }
      ],
      hist: `Địa điểm đàm phán được ấn định tại làng Yokohama, giữa Uraga và Edo. Mạc phủ cử một đoàn ủy viên tiếp sứ do Hayashi Fukusai đứng đầu, và đàm phán bắt đầu vào tháng 3.`,
      lesson: `Hãy tách những lằn ranh không thể vượt khỏi những điểm có thể nhượng. Đừng để điều thật sự muốn bảo vệ gặp nguy chỉ để giữ thể diện về địa điểm và thủ tục.`,
      histTl: `Dựng hội quán ở Yokohama và đồng ý đàm phán`
    },
    {
      clock: `Tháng 3 năm 1854`,
      title: `Hiệp ước sẽ ghi gì`,
      sit: `Đàm phán ở Yokohama tiếp diễn. Perry đòi ba điều: bảo vệ thủy thủ Mỹ bị đắm tàu, cung cấp củi, nước, lương thực và than cho tàu, và thông thương. Trưởng đoàn đàm phán Hayashi muốn giữ vững không cho thông thương. Bạn phải quyết định nhượng đến đâu.`,
      rep: [
        { f: `Ủy viên tiếp sứ`, t: `Perry rất kiên quyết về việc bảo vệ thủy thủ đắm tàu và được tiếp tế. Về thông thương, ông ta vẫn đang nghe chúng thần giải thích.` },
        { f: `Phủ phụng hành Nagasaki`, t: `Nhà Thanh thua trận trước Anh, phải nhường Hồng Kông và bị buộc mở cảng.` },
        { f: `Quan phòng thủ vịnh Edo`, t: `Nếu ta không cho cả thông thương, Perry định khai chiến ngay.`, why: `Khi Hayashi từ chối thông thương trong đàm phán, Perry không ép mạnh và chấp nhận một hiệp ước không có thông thương. Không cần phải cho thông thương ngay một lúc.` }
      ],
      inv: `Bạn đọc lại ghi chép của các ủy viên tiếp sứ. Ngay cả khi bị từ chối thông thương, Perry vẫn không bỏ đi. Có vẻ điều ông ta quan tâm nhất là tiếp tế và bảo vệ thủy thủ đắm tàu.`,
      adv: {
        c: `Ta chấp thuận bảo vệ người đắm tàu và tiếp tế vì đó là lẽ nhân đạo thường tình, còn thông thương thì từ chối. Giữ lằn ranh ấy, ta vẫn bảo vệ được đất nước.`,
        a: `Chẳng cần nhượng gì cả. Cho chúng một điều, chúng sẽ đòi hết điều này đến điều khác.`,
        d: `Như trường hợp Trung Quốc, cái giá của việc cự tuyệt đến cùng là chiến tranh và mất đất. Để đưa xác suất xung đột về không, lựa chọn hợp lý là cho cả thông thương.`
      },
      flawWhy: `Laplace đưa thẳng báo cáo “từ chối thông thương là chiến tranh” vào phép tính xác suất. Laplace không hề tìm xem điều đối phương thật sự không thể từ bỏ là gì.`,
      opt: [
        { l: `Mở Shimoda và Hakodate, từ chối thông thương`, d: `Đồng ý bảo vệ thủy thủ đắm tàu và cung cấp củi, nước, lương thực, than. Mở cảng Shimoda và Hakodate cho mục đích đó. Không cho thông thương.`,
          ok: `Ngày 31 tháng 3, Hiệp ước Kanagawa được ký. Shimoda và Hakodate được mở, không bao gồm thông thương.`,
          ng: `Hiệp ước đã ký. Nhưng phe chủ trương đuổi ngoại bang trách Mạc phủ đã “mở cửa đất nước”.` },
        { l: `Cho cả thông thương`, d: `Để chắc chắn tránh chiến tranh, chấp nhận mọi yêu cầu, kể cả thông thương.`,
          ok: `Chiến tranh được tránh. Nhưng thông thương bắt đầu khi chưa chuẩn bị, giá cả và dư luận trong nước chấn động dữ dội.`,
          ng: `Các daimyō phản đối quyết định cho thông thương, một số phiên bắt đầu phớt lờ lệnh của Mạc phủ.`,
          tl: `Mạc phủ cho cả thông thương. Trong nước phản đối dữ dội.` },
        { l: `Bác bỏ mọi yêu cầu`, d: `Cho chúng một điều, chúng sẽ đòi thêm điều nữa. Không nhượng gì hết.`,
          ok: `Perry ngừng đàm phán và nói sẽ xin chỉ thị của chính phủ. Lần sau ông ta có thể đến trong tư thế sẵn sàng chiến tranh.`,
          ng: `Đàm phán đổ vỡ. Hải đội tiến sâu vào vịnh Edo và chĩa pháo về phía Edo.`,
          tl: `Mạc phủ bác bỏ mọi yêu cầu, đàm phán đổ vỡ.` }
      ],
      hist: `Ngày 31 tháng 3 năm 1854, Hiệp ước Kanagawa, tên chính thức là Hiệp ước Hòa bình và Hữu nghị giữa Nhật Bản và Hoa Kỳ, được ký tại Yokohama. Hiệp ước mở Shimoda và Hakodate để tiếp tế củi, nước, lương thực, than và các hàng hóa khác cho tàu, đồng thời cam kết giúp đỡ thủy thủ đắm tàu. Không bao gồm thông thương. Hiệp ước cũng cho phép Hoa Kỳ đặt lãnh sự tại Shimoda, mở đường cho một hiệp ước thương mại về sau.`,
      lesson: `Hãy tìm ra điều đối phương muốn nhất và điều bạn muốn bảo vệ nhất. Đừng thu hẹp vấn đề thành lựa chọn giữa từ chối tất cả và chấp nhận tất cả.`,
      histTl: `Ký Hiệp ước Kanagawa mà không cho thông thương`
    }
  ]
};
