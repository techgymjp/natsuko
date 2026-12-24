window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.delaware = {
  title: `Vượt sông Delaware`,
  sub: `Băng qua dòng sông đóng băng`,
  year: `Tháng 12 năm 1776`,
  place: `Bờ tây sông Delaware, Pennsylvania`,
  role: `Tổng tư lệnh Lục quân Lục địa`,
  roleNote: `Ở vị trí của George Washington`,
  meters: [`Bảo toàn quân đội`, `Sĩ khí và dư luận`, `Thế chủ động`],
  intro: [
    `Tháng 12 năm 1776. Sáu tháng sau Tuyên ngôn Độc lập, Lục quân Lục địa thua hết trận này đến trận khác.`,
    `Quân ta mất New York, bị đánh bật khỏi New Jersey và chạy qua sông Delaware vào Pennsylvania.`,
    `Thời hạn nhập ngũ của nhiều binh sĩ hết vào ngày 31 tháng 12. Sang năm mới, chính quân đội có thể tan biến.`,
    `Bạn là Tổng tư lệnh Lục quân Lục địa. Bên kia sông, một đơn vị đồn trú lính Hessen đang giữ Trenton.`
  ],
  endings: [
    { title: `Ngọn lửa độc lập còn cháy`, text: `Một đòn đánh qua dòng sông băng đã thắp lại lửa trong một đội quân và một dân tộc suýt buông xuôi. Chiến tranh còn tiếp diễn, nhưng không ai nói “hết rồi” nữa.` },
    { title: `Một đội quân trụ vững`, text: `Quân đội đã sống sót qua mùa đông. Nhưng tin chiến thắng còn nhỏ bé, và chiến dịch mùa xuân xem ra sẽ gian nan.` },
    { title: `Bên dòng sông băng`, text: `Binh sĩ về nhà, quân đội tàn lụi. Hy vọng độc lập đóng băng như dòng sông mùa đông.` }
  ],
  epilogue: `Trong lịch sử, tại trận Trenton sáng ngày 26 tháng 12, Lục quân Lục địa bắt khoảng 900 lính Hessen. Tổn thất của người Mỹ rất nhẹ. Cuối năm, Washington lại vượt sông, hứa thưởng tiền và đề nghị binh sĩ ở lại thêm sáu tuần. Nhiều người ở lại. Ông tiếp tục thắng ở lạch Assunpink ngày 2 tháng 1 năm 1777 và ở Princeton ngày 3 tháng 1, tinh thần đấu tranh giành độc lập sống dậy.`,
  turns: [
    {
      clock: `Giữa tháng 12 năm 1776`,
      title: `Tấn công mùa đông`,
      sit: `Bên bờ Pennsylvania, Lục quân Lục địa chỉ còn vài nghìn người đủ sức chiến đấu. Mùa đông là mùa các đội quân nghỉ ngơi. Phần lớn quân Anh đã vào trại trú đông, để lại các đồn nhỏ rải rác khắp New Jersey. Bên kia sông, tại Trenton, Đại tá Johann Rall chỉ huy khoảng 1.500 lính Hessen. Đại hội Lục địa đã rời Philadelphia. Thời hạn nhập ngũ sắp hết.`,
      rep: [
        { f: `Trinh sát dân quân`, t: `Dân quân New Jersey đụng độ quanh Trenton gần như mỗi đêm. Lính Hessen luôn trong tình trạng báo động và hầu như không được ngủ.` },
        { f: `Sĩ quan phụ tá`, t: `Phần lớn binh sĩ sẽ ở lại đến mùa xuân dù đã hết hạn. Không cần vội.`, why: `Binh sĩ thời đó mặc nhiên coi hết hạn là về nhà. Họ chẳng có mấy lý do ở lại với một đội quân cứ thua mãi. Thực tế, Washington chỉ giữ được nhiều người nhờ hứa thưởng tiền vào cuối năm.` },
        { f: `Sĩ quan quân nhu`, t: `Một số binh sĩ không có giày. Chăn cũng thiếu.` }
      ],
      inv: `Bạn nói chuyện với chỉ huy từng trung đoàn. Nhiều binh sĩ nói thẳng: “Hết hạn là tôi về.” Sang năm mới, phần lớn quân đội có thể không còn.`,
      adv: {
        c: `Binh sĩ đã kiệt sức. Nên cho quân nghỉ trong trại đông và chuẩn bị cho mùa xuân. Phần lớn họ sẽ ở lại dù hết hạn.`,
        a: `Đây là lúc tấn công. Địch ở trại đông thì lơ là cảnh giác. Đánh Trenton, mục tiêu gần nhất.`,
        d: `Một trận lớn có khả năng thành công thấp. Tăng các cuộc đột kích nhỏ của dân quân trong khi chờ địch hao mòn sẽ cho tổn thất kỳ vọng nhỏ hơn.`
      },
      flawWhy: `Minerva dựa vào báo cáo lạc quan rằng “binh sĩ sẽ ở lại”. Minerva bỏ sót hạn chót: sau năm mới, có thể chẳng còn quân nào để cho nghỉ.`,
      opt: [
        { l: `Lên kế hoạch đột kích Trenton giữa mùa đông`, d: `Vượt sông ở ba điểm và đánh đồn Trenton trước bình minh. Chỉ chia sẻ kế hoạch với các sĩ quan.`,
          ok: `Đã quyết: quân đội sẽ vượt sông đêm 25 tháng 12. Mật khẩu là “Chiến thắng hay là chết”. Nét mặt binh sĩ thay đổi đôi chút.`,
          ng: `Kế hoạch đã định, nhưng việc chuẩn bị thuyền và đại bác đang chậm. Dù vậy, không thể quay đầu.` },
        { l: `Vào trại đông, chờ mùa xuân`, d: `Cho quân nghỉ và khôi phục tiếp tế. Chờ băng tan rồi đánh tiếp.`,
          ok: `Binh sĩ được nghỉ đôi chút. Nhưng không khí thất bại không đổi, và không có tân binh.`,
          ng: `Sang năm mới, lính hết hạn lần lượt về nhà. Quân đội teo lại còn khoảng một nửa.`,
          tl: `Lục quân Lục địa vào trại đông. Sang năm mới, nhiều binh sĩ rời đi.` },
        { l: `Để dân quân tiếp tục quấy rối`, d: `Giữ nguyên chủ lực và bào mòn địch bằng các cuộc đột kích nhỏ của dân quân.`,
          ok: `Địch mệt dần, nhưng không có tin thắng lớn. Chừng đó không đủ giữ lòng binh sĩ.`,
          ng: `Các cuộc đột kích của dân quân chẳng đi đến đâu. Quân Anh đang chuẩn bị tấn công mùa xuân.`,
          tl: `Chủ lực đứng yên. Chỉ còn những vụ đụng độ nhỏ của dân quân.` }
      ],
      hist: `Washington quyết định tấn công giữa mùa đông. Kế hoạch là vượt sông ở ba điểm và đánh đồn Trenton. Mật khẩu là “Chiến thắng hay là chết”. Khoảng thời gian này, “Khủng hoảng Mỹ” của Thomas Paine được xuất bản. Tương truyền đoạn mở đầu bằng “Đây là thời thử thách tâm hồn con người” đã được đọc cho quân lính nghe.`,
      lesson: `“Nghỉ ngơi và củng cố” chỉ có tác dụng khi thời gian đứng về phía bạn. Hãy tính cái giá của việc chờ đợi trước.`,
      histTl: `Quyết định đột kích Trenton giữa mùa đông`
    },
    {
      clock: `25 tháng 12, 11:00 đêm`,
      title: `Dòng sông đóng băng`,
      sit: `Tại bến phà McConkey, chủ lực khoảng 2.400 người đã bắt đầu vượt sông. Một trung đoàn phần lớn là ngư dân từ Marblehead, Massachusetts, đang chèo những chiếc thuyền Durham đáy bằng cỡ lớn. Những tảng băng trôi trên sông, và đêm càng khuya, tuyết và mưa tuyết kéo đến. Kế hoạch là qua sông xong trước nửa đêm, nhưng 18 khẩu đại bác và ngựa đang làm mọi thứ chậm lại.`,
      rep: [
        { f: `Sĩ quan pháo binh`, t: `Cần thêm vài giờ để đưa hết đại bác sang. Nhưng nếu tuyết làm ướt súng hỏa mai, ta chỉ còn trông cậy vào đại bác.` },
        { f: `Lái thuyền`, t: `Băng cứ đâm sầm vào thuyền. Dù vậy, chúng tôi vẫn đưa qua được.` },
        { f: `Dân địa phương`, t: `Nghe nói địch ở Trenton biết chuyện vượt sông đêm nay và đang đợi các ông.`, why: `Lính Hessen bị báo động liên miên vì dân quân đột kích, nhưng họ không biết chủ lực đang vượt sông. Đầu đêm đó có một cuộc đột kích nhỏ, và tương truyền lính Hessen tưởng đó là cuộc tấn công được đồn đại nên sau đó lơi lỏng.` }
      ],
      inv: `Bạn cho trinh sát sang bờ bên kia. Quanh Trenton không có dấu hiệu địch chuẩn bị đối phó lực lượng lớn. Tuyết cũng khiến tầm nhìn kém.`,
      adv: {
        c: `Bỏ lại đại bác. Chỉ riêng bộ binh thì qua nhanh hơn và đến trước bình minh.`,
        a: `Cứ tiếp tục dù có trễ. Trong tuyết này, đại bác là vũ khí duy nhất ta tin được.`,
        d: `Có báo cáo địch đang đợi ta. Cộng với việc chậm trễ, khả năng đột kích thành công tụt xuống dưới 30%. Tôi đề nghị hủy đêm nay.`
      },
      flawWhy: `Laplace đưa thẳng một tin đồn chưa xác nhận vào ước lượng xác suất. Laplace cũng bỏ qua cái giá của việc mất quân đội vào cuối năm.`,
      opt: [
        { l: `Đưa cả đại bác sang, dù trễ`, d: `Lịch trình đã vỡ, nhưng hãy đưa toàn quân cùng đại bác qua sông rồi mới hành quân.`,
          ok: `Khoảng 3 giờ sáng, toàn quân và 18 khẩu đại bác đã sang bờ. Trễ khoảng ba tiếng, nhưng tuyết cũng làm địch mù tịt.`,
          ng: `Qua sông xong thì trời sắp sáng. Binh sĩ lạnh cóng, vài người suýt ngã xuống sông.` },
        { l: `Hủy đêm nay và quay về`, d: `Đột kích dựa vào những điều nay đã vỡ. Đưa quân về an toàn và chờ cơ hội khác.`,
          ok: `Quân đội về an toàn. Nhưng cuối năm sẽ đến trước khi có cơ hội khác.`,
          ng: `Trên đường về, băng chặn thuyền, quân đội bị chia cắt hai bên bờ.`,
          tl: `Cuộc vượt sông bị hủy giữa chừng. Mất cơ hội đột kích.` },
        { l: `Bỏ đại bác, cho bộ binh qua gấp`, d: `Để lại đại bác nặng và ngựa, cố đến trước bình minh chỉ với bộ binh.`,
          ok: `Binh sĩ qua sông nhanh chóng. Nhưng không ai biết bao nhiêu khẩu súng ướt tuyết sẽ nổ được.`,
          ng: `Tuyết làm ướt súng, nhiều người không bắn được. Đại bác đáng tin cậy thì bị bỏ lại bên kia sông.`,
          tl: `Quân qua sông không đại bác. Súng ướt tuyết tịt ngòi trong trận đánh.` }
      ],
      hist: `Cuộc vượt sông trễ khoảng ba tiếng. Toàn quân sang bờ khoảng 3 giờ sáng và bắt đầu hành quân khoảng 4 giờ. Trung đoàn Marblehead của Đại tá John Glover chèo thuyền, còn Đại tá pháo binh Henry Knox chỉ đạo việc vượt sông. Cả 18 khẩu đại bác đều sang được bờ bên kia.`,
      lesson: `Khi lịch trình đổ vỡ, hãy quay về mục đích của nhiệm vụ. Đôi khi quay đầu còn tốn kém hơn chính sự chậm trễ.`,
      histTl: `Đưa cả đại bác vượt sông Delaware, trễ khoảng ba tiếng`
    },
    {
      clock: `26 tháng 12, 4:00 sáng`,
      title: `Không có viện binh`,
      sit: `Vừa bắt đầu hành quân thì có tin. Lực lượng của Tướng James Ewing, lẽ ra vượt sông đối diện Trenton, không qua được vì băng. Xa hơn về phía nam, lực lượng của Đại tá John Cadwalader dường như cũng quay lại sau khi không đưa được đại bác sang. Trenton cách khoảng 14 km (9 dặm). Kế hoạch đến trước bình minh đã tan. Bạn sẽ phải tấn công giữa ban ngày.`,
      rep: [
        { f: `Liên lạc viên cánh quân phải`, t: `Tuyết và mưa tuyết đã làm ẩm thuốc súng của nhiều khẩu hỏa mai.` },
        { f: `Trinh sát`, t: `Đêm qua, một toán tuần tra khác của ta hình như đã tấn công tiền đồn ở rìa Trenton. Địch có thể cảnh giác hơn.` },
        { f: `Người dẫn đường địa phương`, t: `Lính Hessen ở Trenton say bí tỉ vì Giáng sinh. Đến trưa chúng cũng chưa dậy.`, why: `Chuyện “lính Hessen say rượu” lan truyền về sau, nhưng bằng chứng rất yếu. Phần lớn sử gia cho rằng binh lính kiệt sức vì nhiều ngày báo động chứ không say mèm. Thực tế, lính Hessen đã nhanh chóng tìm cách dàn đội hình và đánh trả.` }
      ],
      inv: `Bạn hỏi lại các dân quân vừa từ Trenton về. Lính Hessen mệt vì nhiều ngày báo động, nhưng không ai thấy họ say mèm. Lính gác vẫn được bố trí.`,
      adv: {
        c: `Không có viện binh, súng ướt, trời sắp sáng. Nếu quý mạng binh sĩ, ta nên quay về ngay.`,
        a: `Địch đang say bí tỉ. Quên đội hình đi. Tất cả cùng ùa vào thị trấn ngay.`,
        d: `Nếu chia hai cánh và chặn các lối ra khỏi thị trấn, ta có thể cắt đường thoát. Nếu súng không nổ, dựa vào đại bác và lưỡi lê cho giá trị kỳ vọng cao nhất.`
      },
      flawWhy: `Ares dựa lời khuyên vào câu chuyện “địch say mèm” của người dẫn đường. Giai thoại phổ biến lan truyền về sau này không có bằng chứng vững chắc.`,
      opt: [
        { l: `Tiến hai cánh, đánh bằng lưỡi lê`, d: `Chia quân theo đường phía bắc và đường ven sông, khép vào thị trấn từ hai phía. Nếu súng không nổ, đánh bằng lưỡi lê và đại bác.`,
          ok: `Hai cánh quân lặng lẽ tiến trong tuyết. Khoảng 8 giờ sáng, họ đến rìa thị trấn gần như cùng lúc.`,
          ng: `Cuộc hành quân càng trễ hơn, vài người gục vì lạnh. Dù vậy, hai cánh vẫn áp sát thị trấn.` },
        { l: `Hủy tấn công vì không có viện binh`, d: `Hai phần ba kế hoạch đã đổ. Đưa quân mệt mỏi trở lại sông.`,
          ok: `Quân đội về nguyên vẹn. Nhưng cuộc hành quân giá rét chẳng được gì.`,
          ng: `Trên đường về, kỵ binh địch phát hiện đoàn quân trên con đường đã sáng rõ.`,
          tl: `Cuộc tấn công bị hủy vì các mũi vượt sông khác thất bại. Đoàn quân mệt mỏi quay về.` },
        { l: `Cả quân ùa vào, không đội hình`, d: `Đánh khi địch đang say. Xông vào ngay, không dừng nghỉ.`,
          ok: `Quân vào được thị trấn. Nhưng địch chẳng say chút nào, các toán quân Mỹ tản mát phải đấu súng trong ngõ hẻm.`,
          ng: `Lính Hessen nhanh chóng dàn đội hình. Quân Mỹ rối loạn bị đẩy lùi.`,
          tl: `Quân xông vào Trenton không đội hình. Lính Hessen phản công.` }
      ],
      hist: `Washington chia quân làm hai. Cánh của Tướng Nathanael Greene đi đường phía bắc, cánh của Tướng John Sullivan đi đường ven sông. Khi nghe tin súng bị ướt, tương truyền Washington đáp đại ý rằng hãy dùng lưỡi lê, vì ông quyết tâm lấy bằng được Trenton. Cũng có lời kể rằng vài binh sĩ đã chết rét trên đường hành quân.`,
      lesson: `Tin đồn càng tiện cho mình thì càng đáng kiểm tra. Muốn tin địch yếu sẽ dẫn đến làm tắt khi lập kế hoạch.`,
      histTl: `Tiến đánh Trenton theo hai cánh, không có viện binh`
    },
    {
      clock: `26 tháng 12, 8:00 sáng`,
      title: `Trenton`,
      sit: `Khoảng 8 giờ sáng, hai cánh quân đến rìa thị trấn gần như cùng lúc. Lính gác Hessen hét lên, trống bắt đầu gióng. Nếu chiếm vùng đất cao phía bắc thị trấn, đại bác của bạn có thể nhìn thẳng xuống King Street và Queen Street, hai phố chính. Đại tá Rall đang tập hợp quân để phản công.`,
      rep: [
        { f: `Sĩ quan pháo binh`, t: `Nếu đặt đại bác trên cao điểm phía bắc, ta bắn được suốt chiều dài cả hai con phố.` },
        { f: `Trinh sát cánh trái`, t: `Một lực lượng địch lớn đang từ bên kia cầu phía nam kéo đến phản công. Nếu trải vòng vây quá rộng, ta sẽ bị kẹp hai mặt.`, why: `Vì lực lượng của Ewing không qua sông được, bên kia cầu không hề có viện binh địch. Những người đi về phía nam là một phần lính Hessen đang tìm cách thoát khỏi thị trấn.` },
        { f: `Đại úy tiền tuyến`, t: `Lính Hessen đang tràn ra phố và cố dàn đội hình.` }
      ],
      inv: `Bạn cho kỵ binh liên lạc phi về phía cầu phía nam. Bên kia không có viện binh địch. Chỉ thấy những toán nhỏ lính Hessen đang bỏ chạy.`,
      adv: {
        c: `Có báo cáo viện binh địch đang từ phía nam tới. Đừng trải rộng vòng vây. Cứ để địch chạy và giữ tổn thất của ta ở mức thấp.`,
        a: `Ta xông vào từng nhà và quét sạch đến tên địch cuối cùng khỏi thị trấn.`,
        d: `Bắn từ cao điểm gây thiệt hại lớn nhất cho địch đứng giữa phố. Nếu chặn cả lối ra phía đông, sẽ ít kẻ thoát hơn.`
      },
      flawWhy: `Minerva bị lung lay bởi báo cáo “viện binh” chưa được xác nhận. Kẻ địch nào bạn để thoát ở đây sẽ là kẻ địch bạn phải đánh lại vào ngày khác.`,
      opt: [
        { l: `Đặt đại bác trên cao điểm và chặn lối ra`, d: `Bắn xuống các phố từ cao điểm phía bắc, và đưa quân vòng ra lối ra phía đông để cắt đường thoát.`,
          ok: `Cuộc phản công của Đại tá Rall tan vỡ dưới làn đạn pháo. Ông bị thương nặng không qua khỏi, lính Hessen đầu hàng trong một vườn cây phía đông thị trấn. Trận đánh kết thúc sau khoảng một giờ.`,
          ng: `Bạn chiếm được thị trấn, nhưng vài trăm lính Hessen thoát qua cầu phía nam.` },
        { l: `Đột kích từng nhà, chiếm từng căn`, d: `Chiếm lần lượt các tòa nhà để đuổi mọi tên địch khỏi thị trấn.`,
          ok: `Bạn chiếm được thị trấn nhưng mất nhiều quân khi giao chiến trong ngõ hẹp.`,
          ng: `Đánh từng nhà kéo dài, nhiều lính Hessen thoát về phía nam.`,
          tl: `Giao chiến từng nhà. Lục quân Lục địa thương vong nặng.` },
        { l: `Nới vòng vây, để địch chạy`, d: `Giữ quân sát nhau để đón viện binh địch từ phía nam, và tập trung chiếm thị trấn.`,
          ok: `Bạn chiếm thị trấn với ít tổn thất. Nhưng nhiều lính Hessen thoát mất, tù binh chẳng mấy.`,
          ng: `Số lính Hessen thoát được đã nhập với quân Anh ở Princeton và đang chuẩn bị phản công.`,
          tl: `Chiếm được thị trấn nhưng để ngỏ đường thoát. Nhiều lính Hessen chạy mất.` }
      ],
      hist: `Lục quân Lục địa đặt đại bác trên cao điểm phía bắc và đánh tan các đội hình lính Hessen cố dàn trên phố. Đại tá Rall bị thương nặng không qua khỏi, lính Hessen đầu hàng ở phía đông thị trấn. Khoảng hai mươi lính Hessen tử trận, chừng 900 người bị bắt. Thương vong của người Mỹ rất nhẹ. Trong số người bị thương có James Monroe, một tổng thống tương lai. Trong khi đó, vài trăm lính Hessen thoát qua cầu phía nam.`,
      lesson: `Đừng đoán mò địch sẽ làm gì. Hãy chặn những nước đi họ muốn trước khi họ kịp đi. Tận dụng địa hình và hỏa lực có thể giữ tổn thất của mình ở mức thấp.`,
      histTl: `Đập tan phản công bằng đại bác trên cao điểm, bắt khoảng 900 tù binh`
    },
    {
      clock: `26 tháng 12, giữa trưa`,
      title: `Sau chiến thắng`,
      sit: `Thị trấn thuộc về bạn. Bạn có khoảng 900 tù binh, cùng đại bác và quân nhu. Nhưng binh sĩ đã hành quân suốt đêm, lạnh cóng và hoàn toàn kiệt sức. Hai lực lượng kia chưa hề qua sông, nên bên này sông chỉ có đội quân của bạn. Quân Anh đang ở Princeton. Bạn cũng phải quyết định cách đối xử với tù binh. Có lời kể rằng lính Lục địa đầu hàng trước đây đã bị địch đối xử tàn tệ.`,
      rep: [
        { f: `Sĩ quan canh tù binh`, t: `Một số binh sĩ muốn trả đũa tù binh vì những gì ta đã phải chịu.` },
        { f: `Quân y`, t: `Nhiều người bị tê cóng chân. Đi thêm nữa, có người có thể chết.` },
        { f: `Liên lạc viên`, t: `Nghe nói quân của Đại tá Cadwalader và Tướng Ewing sẽ qua sông nhập với ta trong hôm nay.`, why: `Ngày hôm đó cả hai lực lượng vẫn chưa qua sông. Quân Cadwalader qua ngày 27, lúc ấy chủ lực của Washington đã trở về Pennsylvania.` }
      ],
      inv: `Bạn kiểm tra nguồn tin của liên lạc viên. Tin mới nhất từ các lực lượng phía nam là họ vẫn chưa qua sông. Không có hy vọng hội quân hôm nay.`,
      adv: {
        c: `Binh sĩ đã tới giới hạn. Hãy đưa tù binh về bờ an toàn. Nếu ta đối xử tử tế với tù binh, người ta sẽ thấy chính nghĩa của ta.`,
        a: `Thừa thắng chiếm luôn Princeton. Địch còn chưa biết chuyện gì xảy ra.`,
        d: `Nếu viện binh đến hôm nay, lực lượng ta gần như gấp đôi. Bỏ thị trấn vừa chiếm là kém hiệu quả.`
      },
      flawWhy: `Laplace tính toán dựa trên báo cáo “viện binh đang tới” mà không kiểm chứng. Laplace cũng bỏ qua tình trạng binh sĩ kiệt sức và động tĩnh của quân Anh gần đó.`,
      opt: [
        { l: `Đưa tù binh qua sông và đối xử nhân đạo`, d: `Rút về Pennsylvania ngay trong ngày. Cấm mọi hành vi trả thù tù binh.`,
          ok: `Quân đội đưa tù binh vượt sông trở về. Tù binh được dẫn qua đường phố Philadelphia, lần đầu sau bao lâu dân chúng thấy một chiến thắng.`,
          ng: `Chuyến qua sông trở về lại vật lộn với băng giá, thêm nhiều người không đi nổi vì tê cóng.` },
        { l: `Giữ Trenton, chờ viện binh`, d: `Lấy thị trấn làm bàn đạp và chờ các lực lượng khác đến hội quân.`,
          ok: `Viện binh cuối cùng cũng qua sông. Nhưng giữ thị trấn bằng đội quân kiệt sức chẳng khác đi trên dây.`,
          ng: `Viện binh không đến, quân Anh từ Princeton áp sát. Binh sĩ kiệt sức không giữ nổi thị trấn.`,
          tl: `Quân giữ Trenton, nhưng viện binh không tới và quân Anh áp sát.` },
        { l: `Tiến thẳng đến Princeton`, d: `Thừa đà đánh luôn đồn kế tiếp. Để tù binh lại hậu tuyến.`,
          ok: `Địch ở Princeton cũng rút lui. Nhưng binh sĩ lần lượt gục ngã, quân đội bị đẩy quá giới hạn.`,
          ng: `Binh sĩ kiệt sức không đi nổi nữa. Quân Anh phản công, xóa sạch thành quả chiến thắng.`,
          tl: `Quân tiến đến Princeton không nghỉ. Đội quân kiệt sức bị phản công.` }
      ],
      hist: `Washington đưa tù binh về Pennsylvania ngay trong ngày. Tương truyền ông ra lệnh phải đối xử nhân đạo với họ. Tù binh được dẫn đi qua Philadelphia, một số người về sau định cư ở Mỹ. Cuối năm, Washington lại vượt sông, và ngày 3 tháng 1 ông giành chiến thắng ở Princeton.`,
      lesson: `Ngay sau chiến thắng là lúc cần tính kỹ giới hạn của chính mình nhất. Điều bảo đảm thắng lợi không phải là nước đi kế tiếp, mà là không đánh mất cái đã giành được.`,
      histTl: `Rút quân cùng tù binh và đối xử nhân đạo với họ`
    }
  ]
};
