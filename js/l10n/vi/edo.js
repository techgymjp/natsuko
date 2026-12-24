window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.edo = {
  title: `Khai thành Edo không đổ máu`,
  sub: `Cứu một thành phố triệu dân khỏi chiến tranh`,
  year: `1868`,
  place: `Edo: Thành Edo và dinh thự của Katsu`,
  role: `Lục quân Tổng tài của cựu Mạc phủ`,
  roleNote: `Ở vị trí của Katsu Kaishū`,
  meters: [`Thành phố và dân chúng`, `Sự tồn vong của nhà Tokugawa`, `Dư địa đàm phán`],
  intro: [
    `Tháng Giêng năm 1868. Tại Toba-Fushimi, phía nam Kyoto, quân Mạc phủ bị lực lượng của chính quyền mới của Thiên hoàng đánh bại.`,
    `Cựu tướng quân Tokugawa Yoshinobu rời thành Osaka và về Edo bằng chiến hạm. Chính quyền mới đã gán cho ông tội “triều địch” và đang tiến quân về phía đông.`,
    `Hơn một triệu người sống ở Edo. Nếu nơi đây thành chiến địa, cả thành phố sẽ cháy.`,
    `Bạn là Katsu Kaishū, Lục quân Tổng tài của cựu Mạc phủ. Ngày tháng theo âm lịch Nhật Bản đương thời.`
  ],
  endings: [
    { title: `Khai thành không đổ máu`, text: `Thành Edo được bàn giao mà không tốn một phát súng. Thành phố triệu dân không bốc cháy, và nhà Tokugawa còn tồn tại.` },
    { title: `Thành phố được cứu, chiến tranh tiếp diễn`, text: `Phần lớn Edo thoát khỏi giao tranh. Nhưng những cựu gia thần không còn gì để mất vẫn chiến đấu khắp cả nước trong thời gian dài.` },
    { title: `Edo trong biển lửa`, text: `Qua từng quyết định, bạn đã biến Edo thành chiến trường. Thành phố cháy rụi, rất nhiều người bỏ mạng.` }
  ],
  epilogue: `Trong lịch sử, thành Edo được bàn giao cho chính quyền mới mà không giao chiến vào ngày 11 tháng 4 năm 1868. Cùng ngày, Yoshinobu rời Edo đến Mito để chịu quản thúc. Tháng 5, đội Shōgitai cố thủ ở Ueno bị đánh bại, và chiến tranh chuyển lên vùng đông bắc rồi đến Hakodate. Tayasu Kamenosuke, về sau là Tokugawa Iesato, trở thành người đứng đầu nhà Tokugawa, dòng họ tiếp tục tồn tại với tư cách một phiên 700.000 koku ở Sunpu. Cuối năm đó, Edo được đổi tên thành Tokyo.`,
  turns: [
    {
      clock: `Cuối tháng Giêng, 1868`,
      title: `Đánh hay quy phục?`,
      sit: `Ngày nào thành Edo cũng họp bàn. Phụng hành tài chính Oguri Tadamasa cùng một số người chủ trương đón đánh quân triều đình ở Hakone rồi dùng hạm đội Mạc phủ từ vịnh Suruga bao vây. Hải quân Mạc phủ được cho là mạnh hơn của chính quyền mới. Nhưng Yoshinobu nói ông không muốn chống lại triều đình, và Oguri đã bị bãi chức. Bạn vừa nhậm chức Lục quân Tổng tài. Giờ đến lượt bạn định đường đi.`,
      rep: [
        { f: `Một sĩ quan hải quân`, t: `Với tàu Kaiyō Maru và các tàu khác, chiến hạm của ta vượt xa mọi thứ chính quyền mới có. Trên biển, ta không thể thua.` },
        { f: `Một gia thần chủ chiến`, t: `Mọi phiên ở miền đông đều đứng về phía Tokugawa. Quân triều đình chỉ là đám chắp vá người Satsuma và Chōshū. Chúng không thể vượt Hakone.`, why: `Sau thất bại ở Toba-Fushimi, nhiều phiên đã ngả sang chính quyền mới. Quân triều đình tiến theo ba đường lớn, và phần lớn các phiên dọc đường để họ đi qua mà không giao chiến.` },
        { f: `Thông dịch viên công sứ quán Pháp`, t: `Công sứ Léon Roches nói Pháp sẵn sàng giúp nếu Mạc phủ chiến đấu.` }
      ],
      inv: `Bạn cho người theo dõi các phiên. Phần lớn các phiên dọc đường Tōkaidō đã chuẩn bị cho quân triều đình đi qua. “Cả miền đông theo ta” chỉ là mơ tưởng.`,
      adv: {
        c: `Nếu giao chiến, Edo và dân chúng sẽ cháy trước tiên. Hãy tỏ lòng quy phục và mở đường đàm phán.`,
        a: `Các phiên miền đông theo ta, và ta làm chủ mặt biển. Nếu đón đánh ở Hakone, ta vẫn có thể thắng.`,
        d: `So sánh vũ khí thì sự hỗ trợ của Pháp sẽ nâng đáng kể khả năng thắng của cựu Mạc phủ.`
      },
      flawWhy: `Ares coi lời gia thần rằng “cả miền đông theo ta” là sự thật. Thực tế, nhiều phiên đã đứng về phía chính quyền mới.`,
      opt: [
        { l: `Khuyên kháng chiến đến cùng`, d: `Lục quân giữ Hakone, hạm đội đánh từ vịnh Suruga.`,
          ok: `Phòng tuyến Hakone đã dàn xong. Nhưng chính quyền mới gọi đó là “phản loạn của triều địch” và đẩy nhanh kế hoạch tổng tấn công.`,
          ng: `Hết phiên này đến phiên khác theo chính quyền mới, phòng tuyến Hakone bị đánh bọc sườn. Chiến tranh đang áp sát Edo.`,
          tl: `Cựu Mạc phủ cố thủ ở Hakone. Tōkaidō trở thành chiến trường.` },
        { l: `Khuyên quy phục và tìm đường đàm phán`, d: `Công bố việc Yoshinobu quy phục và báo cho chính quyền mới rằng ông sẽ không đánh. Sau đó tìm người để nói chuyện.`,
          ok: `Tháng 2, Yoshinobu chuyển đến chùa Kan'ei-ji ở Ueno và tự quản thúc. Phe chủ chiến sôi sục, nhưng con đường đàm phán đã mở.`,
          ng: `Bạn đã tỏ rõ sẽ không đánh. Nhưng quân triều đình vẫn tiến, và phe chủ chiến sau lưng gọi bạn là kẻ hèn.` },
        { l: `Đánh trả với sự trợ giúp của Pháp`, d: `Nhận cố vấn quân sự và vũ khí Pháp rồi đối đầu quân triều đình.`,
          ok: `Bạn có vũ khí. Nhưng Anh đang ngả mạnh hơn về phía chính quyền mới, và nội chiến đang biến thành cuộc tranh đua giữa các cường quốc.`,
          ng: `Vì dựa vào ngoại bang, cựu Mạc phủ mất sự ủng hộ trong nước. Chính quyền mới thề nghiền nát “triều địch đã theo ngoại bang”.`,
          tl: `Cựu Mạc phủ tiếp tục chiến đấu với sự giúp đỡ của Pháp. Cạnh tranh Anh-Pháp lan vào cuộc nội chiến.` }
      ],
      hist: `Yoshinobu bác bỏ lời kêu gọi chiến đấu và bãi chức Oguri Tadamasa. Tương truyền ông cũng từ chối đề nghị giúp đỡ của công sứ Pháp Roches. Tháng 2, ông chuyển đến chùa Kan'ei-ji ở Ueno và tự quản thúc để tỏ lòng quy phục. Với tư cách Lục quân Tổng tài, Katsu bắt đầu tìm đường đàm phán với chính quyền mới.`,
      lesson: `Khi đếm đồng minh, hãy tách hy vọng khỏi sự thật. Càng có người nói to rằng “ai cũng theo ta” thì càng đáng kiểm tra.`,
      histTl: `Yoshinobu chọn quy phục và tự quản thúc ở Kan'ei-ji`
    },
    {
      clock: `Đầu tháng 3, 1868`,
      title: `Sứ giả đến Sunpu`,
      sit: `Quân triều đình đã đến Sunpu, nay là Shizuoka. Nghe nói cuộc tổng tấn công Edo ấn định vào ngày 15. Người thực sự điều hành chiến dịch tại đại bản doanh là Saigō Takamori của phiên Satsuma. Đã có những sứ giả đi trước để khẩn cầu, nhưng không có câu trả lời rõ ràng. Yamaoka Tetsutarō (Tesshū), một cận vệ của Yoshinobu, xin được cử đến Sunpu. Tại nhà, bạn đang giữ Masumitsu Kyūnosuke, một võ sĩ Satsuma bị bắt từ năm trước.`,
      rep: [
        { f: `Từ nội cung`, t: `Công chúa Kazu (Seikan'in-no-miya) cũng đang khẩn cầu triều đình cho nhà Tokugawa được tồn tại.` },
        { f: `Một quan giám sát`, t: `Yamaoka là kiếm sĩ giỏi, nhưng chưa từng đàm phán điều gì. Không ai biết liệu ông ta có lọt nổi qua phòng tuyến địch đến Sunpu không.` },
        { f: `Một đội trưởng chủ chiến`, t: `Saigō sẽ không dừng tay cho đến khi lấy được đầu chúa công Yoshinobu. Sứ giả nào ta gửi đi cũng sẽ bị chém.`, why: `Saigō đã tiếp Yamaoka tại Sunpu và đưa ra điều kiện đầu hàng. Ông ta sẵn sàng đàm phán. Nếu vì giả định ấy mà không cử sứ giả, cơ hội đã bị vứt bỏ.` }
      ],
      inv: `Bạn cho người dò xét không khí ở Sunpu. Có vẻ một số người ở đại bản doanh muốn lấy Edo không cần đánh, nếu điều kiện thỏa đáng. Không có tin chắc chắn nào rằng Saigō từ chối nói chuyện.`,
      adv: {
        c: `Quyết tâm của Yamaoka là thật. Nếu Masumitsu người Satsuma đi cùng, việc qua trại địch sẽ dễ hơn.`,
        a: `Cử sứ giả thì chúng chỉ thấy ta yếu. Hãy củng cố phòng thủ và đừng cho chúng cớ để đánh.`,
        d: `Xét quân số và tốc độ tiến quân của triều đình, xác suất đàm phán thành công là thấp. Nên dồn nguồn lực cho phòng thủ.`
      },
      flawWhy: `Laplace tính khả năng đàm phán chỉ dựa trên chênh lệch quân số. Laplace bỏ qua việc Saigō cũng có lý do để lấy Edo mà không cần đánh.`,
      opt: [
        { l: `Cử Yamaoka mang thư, Masumitsu đi cùng`, d: `Viết thư cho Saigō và giao cho Yamaoka. Cho Masumitsu người Satsuma đi theo để giúp vượt qua phòng tuyến địch.`,
          ok: `Ngày 9, Yamaoka gặp Saigō ở Sunpu. Saigō nêu điều kiện đầu hàng và tỏ ý sẵn sàng gặp bạn.`,
          ng: `Yamaoka đến được Sunpu, nhưng chưa có gì được quyết hẳn. Dù vậy, giờ bạn đã có đường liên lạc trực tiếp với Saigō.` },
        { l: `Cử sứ đoàn chính thức gồm trọng thần`, d: `Đặt các quan chức cấp cao đứng đầu và gửi đến đại bản doanh như một phái đoàn chính thức.`,
          ok: `Sứ đoàn đến được đại bản doanh. Nhưng thời gian mất vào chuyện nghi lễ, còn bản thân các điều kiện không tiến triển.`,
          ng: `Sứ đoàn đông người bị chặn dọc đường và mất nhiều ngày trước khi đến Sunpu.`,
          tl: `Sứ đoàn chính thức bị chặn dọc đường, mất thời gian quý giá.` },
        { l: `Không cử sứ giả, củng cố phòng thủ`, d: `Không trông mong gì ở đàm phán. Gia cố Edo và chờ xem đối phương làm gì.`,
          ok: `Phòng thủ Edo mạnh hơn. Nhưng đại bản doanh bắt đầu nghĩ sự quy phục chỉ là lời nói.`,
          ng: `Tin về phòng tuyến mới đến tai chính quyền mới và khiến họ càng quyết tâm tấn công.`,
          tl: `Không cử sứ giả, Edo được gia cố. Chính quyền mới càng quyết tâm tấn công.` }
      ],
      hist: `Katsu gặp Yamaoka lần đầu và, tin vào quyết tâm của ông, giao thư gửi Saigō. Cùng Masumitsu Kyūnosuke, Yamaoka đi qua các trại quân triều đình và đến Sunpu. Tương truyền ông đã hô lớn: “Yamaoka Tetsutarō, gia thần của triều địch Tokugawa Yoshinobu, xin đi qua.” Ngày 9, Yamaoka gặp Saigō.`,
      lesson: `Đàm phán bắt đầu từ việc tìm hiểu xem bên kia có chịu nghe không. Tự cho là “vô ích” cũng là một canh bạc.`,
      histTl: `Yamaoka Tesshū gặp Saigō tại Sunpu`
    },
    {
      clock: `Khoảng ngày 10 tháng 3, 1868`,
      title: `Chuẩn bị cho thất bại`,
      sit: `Yamaoka đã trở về. Saigō nêu bảy điều kiện, gồm giao Yoshinobu cho phiên Bizen, bàn giao thành Edo, nộp chiến hạm và vũ khí. Yamaoka đã tranh luận quyết liệt rằng một điều kiện, giao Yoshinobu cho phiên khác, là không bao giờ chấp nhận được. Saigō đồng ý để ngỏ điều đó và gặp bạn. Cuộc gặp vào ngày 13. Cuộc tấn công ấn định ngày 15. Nếu đàm phán đổ vỡ, hai ngày sau Edo sẽ thành chiến địa.`,
      rep: [
        { f: `Một đầu lĩnh đội cứu hỏa`, t: `Các đội cứu hỏa ở Edo nghe lệnh đầu lĩnh. Cứ cho chúng tôi biết cần gì, chúng tôi làm ngay.` },
        { f: `Người đứng đầu giới lái thuyền`, t: `Nếu gom thuyền ở cảng và dọc sông, chúng tôi có thể chở dân qua vịnh sang Bōsō.` },
        { f: `Một gia thần`, t: `Quân triều đình đã hứa không làm hại dân Edo. Ngài không cần lo cho thành phố.`, why: `Không có lời hứa nào như vậy được xác nhận. Một cuộc tổng tấn công sẽ kéo theo đánh nhau trên đường phố và hỏa hoạn, gây tổn hại nặng cho dân chúng.` }
      ],
      inv: `Bạn cho kiểm tra các bố cáo của chính quyền mới. Không chỗ nào hứa sẽ không làm hại dân. Viên gia thần chỉ nghe tin đồn.`,
      adv: {
        c: `Tôi nghe nói quân triều đình sẽ không làm hại dân. Chuẩn bị phóng hỏa chỉ khiến người dân gặp nguy. Hãy dốc hết vào đàm phán.`,
        a: `Công bố khắp Edo rằng ta sẵn sàng đốt thành, và cho chúng biết. Đó là lá bài mạnh nhất của ta.`,
        d: `Khả năng đàm phán đổ vỡ không phải bằng không. Chuẩn bị để hạn chế thiệt hại trong trường hợp xấu nhất cũng có lợi về giá trị kỳ vọng.`
      },
      flawWhy: `Minerva tin vào một “lời hứa” chưa ai xác nhận. Vì lo cho sinh mạng, Minerva sẵn sàng bỏ đi kế hoạch duy nhất có thể bảo vệ dân nếu đàm phán đổ vỡ.`,
      opt: [
        { l: `Bí mật chuẩn bị tiêu thổ và sơ tán`, d: `Nếu đàm phán đổ vỡ, dùng lửa chặn đường quân triều đình và chở dân đi bằng thuyền. Lặng lẽ đưa các đầu lĩnh cứu hỏa và giới lái thuyền vào kế hoạch.`,
          ok: `Mọi việc chuẩn bị xong mà không ai hay. Vào cuộc gặp, bạn đã có đường lui cuối cùng.`,
          ng: `Đã chuẩn bị xong, nhưng tin lọt ra một số khu phố và nỗi bất an đang lan.` },
        { l: `Không chuẩn bị gì, dốc hết vào đàm phán`, d: `Không phóng hỏa, không thuyền bè. Không làm gì đặt thành phố vào nguy hiểm.`,
          ok: `Thành phố vẫn yên. Nhưng bạn bước vào cuộc gặp với rất ít lá bài.`,
          ng: `Chính quyền mới thấy cựu Mạc phủ đã hết đường. Bạn yếu thế trước khi đàm phán bắt đầu.`,
          tl: `Không có kế hoạch phòng thất bại, Katsu mất đòn bẩy đàm phán.` },
        { l: `Công khai tuyên bố sẵn sàng đốt thành`, d: `Bố cáo khắp Edo rằng thành phố sẽ cháy nếu đàm phán đổ vỡ, nhằm gây sức ép lên chính quyền mới.`,
          ok: `Chính quyền mới đâm ra dè chừng. Nhưng thành phố hỗn loạn, đường sá chật người chạy nạn.`,
          ng: `Bố cáo khiến thành phố hoảng loạn, hỏa hoạn bùng lên giữa lúc rối ren. Chính quyền mới cáo buộc cựu Mạc phủ bắt Edo làm con tin.`,
          tl: `Cựu Mạc phủ tuyên bố sẽ đốt Edo. Thành phố hoảng loạn.` }
      ],
      hist: `Tương truyền Katsu đã chuẩn bị một kế hoạch phòng khi bị tổng tấn công: phóng hỏa trên đường tiến của quân triều đình để chặn họ, và dùng thuyền đưa dân đến nơi an toàn. Nghe nói ông cũng đã bàn với đầu lĩnh cứu hỏa Shinmon Tatsugorō và những người khác. Kế hoạch không bao giờ được công bố và cũng không phải dùng đến.`,
      lesson: `Hãy bước vào đàm phán với kế hoạch cho trường hợp thất bại. Có đường lui trong tay, bạn không phải chấp nhận những điều kiện mình không thể chịu được.`,
      histTl: `Bí mật chuẩn bị tiêu thổ và sơ tán phòng khi đàm phán thất bại`
    },
    {
      clock: `Ngày 14 tháng 3, 1868`,
      title: `Cuộc gặp tại dinh Satsuma`,
      sit: `Hôm qua bạn đã gặp Saigō tại dinh phiên Satsuma ở Edo. Hôm nay là cuộc gặp thứ hai. Bạn phải trả lời bảy điều kiện. Nhiều cựu gia thần nói thà chiến đấu còn hơn giao thành và chiến hạm. Cuộc tấn công ấn định vào ngày mai.`,
      rep: [
        { f: `Nguồn tin thân cận công sứ quán Anh`, t: `Nghe nói Công sứ Harry Parkes phản đối gay gắt việc tấn công một bên đã quy phục. Có vẻ ông ấy đã nói thẳng như vậy với sứ giả của chính quyền mới.` },
        { f: `Một tùy tùng của bạn tại cuộc gặp`, t: `Saigō nói như thể vẫn còn có thể bàn về cách đối xử với bản thân chúa công Yoshinobu.` },
        { f: `Một đội trưởng chủ chiến`, t: `Saigō không thể hủy tấn công trước mặt quân mình. Đàm phán là bẫy để câu giờ. Cách duy nhất là dùng kế hoạch phóng hỏa để dọa ông ta.`, why: `Sau cuộc gặp này, Saigō đã hoãn tấn công và đích thân về Kyoto bàn các điều kiện. Đàm phán không phải bẫy. Một lời đe dọa có thể đã phá hỏng thỏa thuận sắp thành.` }
      ],
      inv: `Bạn thăm dò một người am hiểu nội tình đại bản doanh. Có lời rằng họ sẵn sàng hoãn tấn công. Không có gì cho thấy đây là bẫy.`,
      adv: {
        c: `Đừng rời lập trường quy phục. Chỉ lễ độ xin những điểm ta không thể nhượng, như cách đối xử với chúa công Yoshinobu. Saigō hẳn cũng có lý do riêng để tránh giao chiến.`,
        a: `Đàm phán là bẫy. Hãy tiết lộ kế hoạch phóng hỏa và buộc ông ta rút mọi điều kiện.`,
        d: `Nếu chấp nhận mọi điều kiện, xác suất thất bại giảm về không. Đó là lựa chọn chắc chắn nhất.`
      },
      flawWhy: `Ares dựng lời khuyên trên tin báo rằng đàm phán là bẫy. Saigō thực ra đã sẵn sàng hoãn tấn công.`,
      opt: [
        { l: `Chấp nhận nguyên cả bảy điều kiện`, d: `Chấp nhận tất cả, kể cả việc giao Yoshinobu cho phiên Bizen.`,
          ok: `Cuộc tấn công đã dừng. Nhưng khi gia thần biết chúa mình sẽ bị giao cho phiên khác, họ phẫn nộ và nhiều người đào ngũ.`,
          ng: `Việc chấp nhận điều kiện châm ngòi cho phe chủ chiến, ẩu đả nổ ra khắp Edo.`,
          tl: `Cựu Mạc phủ chấp nhận cả bảy điều kiện. Gia thần đào ngũ hàng loạt.` },
        { l: `Giữ quy phục, xin khoan hồng cho Yoshinobu`, d: `Tỏ ra sẵn sàng giao thành và vũ khí. Rồi xin khoan thứ, chẳng hạn cho Yoshinobu được quản thúc tại phiên quê nhà Mito.`,
          ok: `Saigō hủy cuộc tấn công ngày mai. Ông mang câu trả lời của bạn lên đường đi Kyoto.`,
          ng: `Saigō hoãn tấn công, nhưng các điều kiện được xử lý ra sao giờ còn tùy bàn bạc ở Kyoto. Kết cục vẫn chưa rõ.` },
        { l: `Lộ kế hoạch phóng hỏa, đòi rút điều kiện`, d: `Nói với ông ta rằng bạn sẵn sàng đốt Edo, và buộc ông ta rút mọi điều kiện.`,
          ok: `Saigō hoãn tấn công. Nhưng trong chính quyền mới, tiếng nói đòi không được khuất phục trước đe dọa ngày một lớn.`,
          ng: `Đàm phán đổ vỡ. Cuộc tấn công bắt đầu, lửa bốc lên khắp Edo.`,
          tl: `Katsu lấy kế hoạch tiêu thổ đe dọa Saigō. Đàm phán đổ vỡ, cuộc tấn công bắt đầu.` }
      ],
      hist: `Ngày 13 và 14, Katsu và Saigō gặp nhau tại các dinh Satsuma ở Edo. Tương truyền Katsu xin đối xử khoan dung, như cho Yoshinobu được quản thúc ở Mito, và nêu cách bàn giao thành cùng vũ khí. Saigō hoãn cuộc tấn công ngày hôm sau và về Kyoto hội bàn. Nghe nói tin Công sứ Anh Parkes phản đối tấn công cũng đến tai Saigō, nhưng các sử gia còn tranh luận về việc điều đó ảnh hưởng đến quyết định của ông bao nhiêu.`,
      lesson: `Hãy thu hẹp về một điểm duy nhất không thể nhượng, còn lại thì nhượng bộ. Chấp nhận tất cả hay bác bỏ tất cả đều làm hỏng đàm phán.`,
      histTl: `Katsu và Saigō gặp nhau. Cuộc tấn công Edo bị hoãn.`
    },
    {
      clock: `Đầu tháng 4, 1868`,
      title: `Ngày bàn giao thành`,
      sit: `Sau các cuộc bàn bạc ở Kyoto, chính quyền mới công bố điều kiện. Yoshinobu sẽ chịu quản thúc ở Mito. Thành Edo sẽ được bàn giao ngày 11 tháng 4. Chiến hạm và vũ khí cũng phải giao nộp. Nhưng có tin đồn một phần quân đội định rời thành để đánh ở nơi khác. Enomoto Takeaki của hải quân không muốn giao chiến hạm. Nhà Tokugawa được giữ bao nhiêu đất vẫn chưa được quyết định.`,
      rep: [
        { f: `Một sĩ quan lục quân`, t: `Binh sĩ muốn chiến đấu đang tụ tập quanh Ōtori Keisuke, phụng hành bộ binh.` },
        { f: `Một viên chức tài chính`, t: `Chừng nào đất đai nhà Tokugawa và tương lai của gia thần chưa được định đoạt, hàng vạn cựu gia thần không có kế sinh nhai. Đó là gốc rễ của cơn phẫn nộ.` },
        { f: `Một đội trưởng chủ chiến`, t: `Cho tôi thêm một tháng trước khi bàn giao, tôi sẽ thuyết phục được tất cả.`, why: `Viên đội trưởng này không có quyền gì với các đơn vị khác. Thực tế, Ōtori Keisuke và những người khác đã đưa quân rời Edo quanh thời điểm bàn giao. Trì hoãn chỉ khiến chính quyền mới thấy lời hứa sẽ không được giữ.` }
      ],
      inv: `Bạn cho theo dõi các đơn vị. Kế hoạch đào ngũ đã đi rất xa, vượt quá khả năng ngăn chặn của một đội trưởng. Binh sĩ phẫn nộ vì không thấy tương lai cho nhà Tokugawa lẫn bản thân.`,
      adv: {
        c: `Giữ lời hứa bàn giao, đồng thời thúc ép chính quyền mới sớm định đoạt tương lai nhà Tokugawa. Gia thần thấy đường đi thì cơn giận sẽ nguội.`,
        a: `Giao thành như đã hứa. Mặc kệ phe chủ chiến.`,
        d: `Phe chủ chiến đông. Hoãn bàn giao cho đến khi thuyết phục được họ sẽ giảm xác suất xung đột xuống mức thấp nhất.`
      },
      flawWhy: `Laplace coi lời hứa của viên đội trưởng rằng trì hoãn sẽ thuyết phục được mọi người như dữ liệu. Laplace bỏ qua việc trì hoãn sẽ làm mất lòng tin của chính quyền mới, và thật ra không có cách nào thuyết phục được họ.`,
      opt: [
        { l: `Giao thành đúng hẹn, tiếp tục khuyên phe chủ chiến`, d: `Bàn giao thành ngày 11. Tiếp tục thuyết phục phe chủ chiến, nhưng không cưỡng ép.`,
          ok: `Thành Edo được bàn giao không đổ máu. Nhưng Ōtori Keisuke và những người khác đem quân rời Edo, hạm đội của Enomoto giữ lại phần lớn tàu. Chiến tranh sẽ tiếp diễn ở nơi khác.`,
          ng: `Thành đã giao, nhưng đội Shōgitai tụ tập ở Ueno, mầm xung đột vẫn còn ngay trong Edo.` },
        { l: `Hoãn bàn giao để thuyết phục trước`, d: `Xin lùi ngày bàn giao cho đến khi thuyết phục được phe chủ chiến.`,
          ok: `Được chấp thuận hoãn, nhưng chính quyền mới càng nghi ngờ. Việc thuyết phục phe chủ chiến chẳng đi đến đâu.`,
          ng: `Chính quyền mới coi việc trì hoãn là thất hứa và lại chuẩn bị tổng tấn công.`,
          tl: `Katsu xin hoãn bàn giao. Chính quyền mới lại chuẩn bị tổng tấn công.` },
        { l: `Giao thành đúng hẹn, thúc sớm định đoạt nhà Tokugawa`, d: `Giữ lời bàn giao. Đồng thời thúc chính quyền mới sớm quyết định sự tồn tại và đất đai của nhà Tokugawa, qua đó chỉ cho gia thần một đường sống.`,
          ok: `Thành được bàn giao không đổ máu. Nhờ tương lai nhà Tokugawa được định đoạt sớm, ít cựu gia thần tham chiến hơn.`,
          ng: `Thành đã giao, nhưng chính quyền mới không vội quyết định. Dù vậy, con đường cho nhà Tokugawa tồn tại đã sớm được vạch ra.`,
          tl: `Sau khi giao thành, việc định đoạt nhà Tokugawa được quyết sớm, ít gia thần cầm vũ khí hơn.` }
      ],
      hist: `Ngày 11 tháng 4, thành Edo được bàn giao cho chính quyền mới, và Yoshinobu lên đường đi Mito. Nhưng cũng khoảng thời gian đó, Ōtori Keisuke và những người khác đưa quân rời Edo, tiếp tục chiến đấu từ bắc Kantō lên vùng đông bắc. Enomoto Takeaki không giao phần lớn chiến hạm và sau đó giương buồm lên phía bắc. Đội Shōgitai tụ tập ở Ueno bị quân triều đình tấn công ngày 15 tháng 5 và bại trận chỉ trong một ngày. Đất của nhà Tokugawa đến cuối tháng 5 mới chính thức được định là 700.000 koku ở Sunpu.`,
      lesson: `Ngay cả khi giữ được một lời hứa lớn, bất ổn vẫn còn nếu những người ở lại không thấy tương lai của mình. Một thỏa thuận chỉ trọn vẹn khi tính đến việc con người sẽ sống ra sao sau đó.`,
      histTl: `Thành Edo được bàn giao không đổ máu. Một số người chủ chiến rời Edo.`
    }
  ]
};
