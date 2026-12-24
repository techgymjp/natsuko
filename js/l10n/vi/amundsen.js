window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.amundsen = {
  title: `Cuộc đua đến Nam Cực`,
  sub: `Bằng xe trượt chó kéo đến cực`,
  year: `1910 đến 1912`,
  place: `Framheim, Vịnh Cá Voi, Thềm băng Ross, châu Nam Cực`,
  role: `Trưởng đoàn thám hiểm Nam Cực`,
  roleNote: `Ở vị trí của Roald Amundsen`,
  meters: [`Sinh mạng cả đoàn`, `Chó và vật tư`, `Đường đến cực`],
  intro: [
    `Năm 1909. Các nhà thám hiểm Mỹ lần lượt tuyên bố đã tới được Bắc Cực.`,
    `Nhà thám hiểm Na Uy Amundsen đang chuẩn bị chinh phục Bắc Cực trên con tàu Fram, mượn của Fridtjof Nansen.`,
    `Nếu Bắc Cực không còn là “đầu tiên” được nữa, mục tiêu lớn duy nhất còn lại là Cực Nam. Đoàn thám hiểm Anh của Robert Falcon Scott cũng sắp lên đường tới đó.`,
    `Bạn là trưởng đoàn. Tàu Fram đã rời Na Uy và đang xuôi về phương nam.`
  ],
  endings: [
    { title: `Tới cực, và tất cả trở về`, text: `Năm người đã đứng ở Cực Nam, và tất cả đều quay về được Framheim. Kế hoạch chu đáo đã giữ mạng người trên lục địa lạnh giá nhất.` },
    { title: `Đến đích đắt giá`, text: `Bạn đã tới cực. Nhưng bạn đánh mất sự đoàn kết của đội và phần lớn vật tư, để lại những ký ức cay đắng.` },
    { title: `Giấc mơ lạc trên băng`, text: `Đoàn không bao giờ tới được cực và buộc phải quay về giữa cái lạnh cắt da.` }
  ],
  epilogue: `Trong lịch sử, Amundsen cùng bốn người đồng hành tới Cực Nam ngày 14 tháng 12 năm 1911, là những người đầu tiên làm được điều đó. Sau hành trình khoảng ba tháng, cả năm trở về Framheim ngày 25 tháng 1 năm 1912. Đội năm người của Scott tới cực ngày 17 tháng 1 năm 1912 và thấy lá cờ cùng chiếc lều của Na Uy. Cả năm người đều chết trên đường về, thi thể được tìm thấy vào tháng 11 năm đó. Scott vẫn tiếp tục viết nhật ký cho đến những ngày cuối cùng.`,
  turns: [
    {
      clock: `Tháng 9 năm 1910, Madeira`,
      title: `Tiết lộ đích đến`,
      sit: `Tàu Fram đã ghé cảng Madeira ở Đại Tây Dương. Phần lớn thủy thủ đoàn tin rằng họ đang đi Bắc Cực. Nhưng bạn đã bí mật quyết định đi Cực Nam. Chỉ vài người biết kế hoạch. Tiền quyên góp cho chuyến thám hiểm Bắc Cực và con tàu mượn của Nansen đều vốn dành cho Bắc Cực. Ở châu Nam Cực, đoàn Anh của Scott đã đi trước trong khâu chuẩn bị.`,
      rep: [
        { f: `Phó chỉ huy`, t: `Nếu cứ tiếp tục đi về phía nam, sớm muộn gì thủy thủ đoàn cũng đoán ra. Nếu cứ giấu, ta sẽ không giữ được lòng tin của họ trên băng.` },
        { f: `Một thủy thủ`, t: `Cứ đừng nói gì với Scott. Ông ta không biết thì sẽ không vội.`, why: `Theo đuổi cùng một mục tiêu mà không báo cho đối phương về sau sẽ bị lên án là đánh lén. Chuyện tàu Fram đang xuôi về nam rồi cũng sẽ lộ ra.` },
        { f: `Liên lạc viên ở Na Uy`, t: `Nhiều người góp tiền tin rằng đây là kế hoạch đi Bắc Cực.` }
      ],
      inv: `Bạn kiểm tra kế hoạch tiếp tế và ghé cảng. Đi về phía nam nghĩa là phải ghé các cảng ở Úc hoặc New Zealand, nơi tin tức sẽ lọt ra. Không có cách nào giấu được.`,
      adv: {
        c: `Lời hứa của ta với những người tài trợ là Bắc Cực. Nên báo về Na Uy trước và xin phép rồi mới đi tiếp.`,
        a: `Nói với toàn bộ thủy thủ ngay tại đây, và báo cả cho Scott. Hãy đua công khai.`,
        d: `Ta tiết lộ càng ít, đối phương phản ứng càng chậm. Không báo cho Scott sẽ tăng cơ hội ta đến trước.`
      },
      flawWhy: `Laplace chỉ tính xem đối thủ sẽ tụt lại bao xa. Ông bỏ qua danh dự và sự ủng hộ bạn sẽ mất nếu về sau việc này bị xem là đánh lén.`,
      opt: [
        { l: `Nói với thủy thủ và gửi điện cho Scott`, d: `Tại Madeira, nói với toàn bộ thủy thủ rằng bạn sẽ đi châu Nam Cực, và cho ai muốn rời đi được rời. Gửi Scott một bức điện ngắn.`,
          ok: `Mọi thủy thủ đều đồng ý đi châu Nam Cực. Bức điện chỉ nói tàu Fram đang tiến về Nam Cực. Cuộc đua giờ đã công khai.`,
          ng: `Thủy thủ đoàn đồng ý, nhưng ở quê nhà, việc đổi kế hoạch gây ngạc nhiên và chỉ trích.` },
        { l: `Đi tiếp mà không báo cho Scott`, d: `Chỉ nói với thủy thủ về châu Nam Cực, và giấu kín với bên ngoài.`,
          ok: `Kế hoạch vẫn kín khi bạn đi về phía nam. Nhưng bạn lo phản ứng dữ dội khi chuyện lộ ra.`,
          ng: `Kế hoạch bị lộ ở một cảng dọc đường. Tại Anh, tiếng hô “đánh lén” lan rộng.`,
          tl: `Đi châu Nam Cực mà không báo cho Scott. Về sau bị lên án là đánh lén.` },
        { l: `Quay về Na Uy xin phép`, d: `Giải thích việc đổi kế hoạch với những người tài trợ, được họ đồng ý rồi mới lên đường lại.`,
          ok: `Phần lớn người tài trợ đồng ý. Nhưng ngày khởi hành lùi một năm, và bạn mất trọn một mùa hè Nam Cực.`,
          ng: `Sự phản đối gay gắt việc đổi kế hoạch khiến một phần tiền bị rút lại.`,
          tl: `Quay về nước giải thích việc đổi kế hoạch. Chuyến đi châu Nam Cực bị hoãn một năm.` }
      ],
      hist: `Tại Madeira, Amundsen nói với thủy thủ đoàn rằng họ sẽ đi châu Nam Cực. Nghe nói tất cả đều đồng ý. Ông gửi Scott một bức điện ngắn: “Xin báo để ông rõ: Fram đang tiến về Nam Cực.” Scott nhận được tại Úc.`,
      lesson: `Trung thực với đối thủ cũng là bảo vệ danh dự của chính mình. Nếu điều gì không thể giấu mãi, hãy là người đầu tiên tiết lộ.`,
      histTl: `Nói với thủy thủ về châu Nam Cực và gửi điện cho Scott`
    },
    {
      clock: `Tháng 1 năm 1911, Vịnh Cá Voi`,
      title: `Chó hay ngựa lùn?`,
      sit: `Tàu Fram đã tới Vịnh Cá Voi trên Thềm băng Ross. Tại đây bạn sẽ dựng căn cứ trú đông Framheim. Cực Nam cách hơn 1.300 km. Cách bạn chở hàng sẽ quyết định tất cả. Con tàu chở khoảng 100 con chó Greenland. Nghe nói đội của Scott định kết hợp ngựa lùn, xe trượt có động cơ và chó, đến chặng cuối người sẽ tự kéo xe. Trước mùa đông, bạn cũng cần lập các kho tiếp tế dọc đường đến cực.`,
      rep: [
        { f: `Người quản chó`, t: `Chó có thể chạy đường dài mà ăn ít. Con chó nào yếu đi cũng có thể trở thành thức ăn cho chó khác và cho người.` },
        { f: `Một thủy thủ`, t: `Chó không đi được đường dài trên thềm băng. Ngựa lùn, như người Anh đang dùng, kéo được hàng nặng hơn.`, why: `Ngựa lùn đổ mồ hôi và khổ sở trong giá lạnh và tuyết. Cỏ khô cho chúng cũng phải chở theo. Trong chuyến thám hiểm Hành lang Tây Bắc, Amundsen đã học cách dùng xe trượt chó từ các dân tộc vùng cực bắc.` },
        { f: `Trắc địa viên`, t: `Nếu đánh dấu mỗi kho bằng một hàng cờ kéo dài vài kilômét sang hai bên, ta vẫn tìm ra nó dù đi lệch hướng chút ít.` }
      ],
      inv: `Bạn xem lại ghi chép từ vùng Bắc Cực. Chó không bị nhiễm lạnh trên tuyết, và cần ít thức ăn. Ngựa lùn yếu trong giá lạnh và tuyết dày.`,
      adv: {
        c: `Kế hoạch lấy chó làm thức ăn thật khắc nghiệt, nhưng là để bảo vệ mạng người. Hãy dựng kế hoạch dựa trên con số.`,
        a: `Lấy tốc độ bằng chó và ván trượt. Nên lập kho xa về phía nam hết mức trước mùa đông.`,
        d: `Tính theo trọng lượng kéo trên mỗi con vật, ngựa lùn vượt xa chó. Dùng ngựa lùn sẽ chở được nhiều nhất.`
      },
      flawWhy: `Laplace chỉ so sánh sức kéo của mỗi con vật. Ông bỏ qua khả năng chịu lạnh và trọng lượng cỏ khô.`,
      opt: [
        { l: `Đi bằng xe chó và ván trượt, dùng chó làm thức ăn`, d: `Chở hàng bằng xe trượt chó, người đi bằng ván trượt. Khi hàng nhẹ dần, giảm số chó và dùng chúng làm thức ăn. Lập kho trước mùa đông.`,
          ok: `Đến mùa thu, các kho đã được lập từ vĩ độ 80 đến 82 độ nam. Những hàng cờ sẽ đánh dấu đường về.`,
          ng: `Vài con chó kiệt sức trong khi lập kho. Dù vậy, các kho đã sẵn sàng.` },
        { l: `Dùng ngựa lùn và xe trượt động cơ`, d: `Chở hàng nặng một lượt, có chó hỗ trợ.`,
          ok: `Ngựa lùn chở được hàng nặng. Nhưng chúng bắt đầu yếu đi trong giá lạnh, và gánh nặng cỏ khô đang lộ rõ.`,
          ng: `Ngựa lùn lần lượt kiệt sức vì lạnh, còn xe động cơ thì hỏng. Hàng bị bỏ lại trên thềm băng.`,
          tl: `Lên đường với ngựa lùn và xe động cơ. Ngựa lùn yếu đi vì lạnh, và hàng không di chuyển được.` },
        { l: `Để người tự kéo xe trượt`, d: `Dựa vào sức mình, không dựa vào súc vật.`,
          ok: `Đội tiến lên từng chút. Nhưng người nào cũng kiệt quệ.`,
          ng: `Ngày này qua ngày khác kéo xe nặng, các thành viên suýt gục vì đói và bỏng lạnh.`,
          tl: `Người tự kéo xe trượt và kiệt sức.` }
      ],
      hist: `Amundsen dự định đi bằng xe trượt chó và ván trượt. Ngay từ đầu, ông tính sẽ giảm số chó khi hàng nhẹ dần và dùng chúng làm thức ăn. Trước mùa đông, ông lập các kho từ vĩ độ 80 đến 82 độ nam và đánh dấu bằng những hàng cờ.`,
      lesson: `Khi chọn công cụ, hãy xem thứ gì hiệu quả trong môi trường thực, chứ không phải tính năng trên giấy. Hiểu biết của những người thông thạo vùng đất có thể thắng cả con số.`,
      histTl: `Chọn xe chó và ván trượt, lập kho đến tận 82 độ nam`
    },
    {
      clock: `Đầu tháng 9 năm 1911`,
      title: `Đến lúc lên đường`,
      sit: `Mùa đông dài đang dần qua. Mùa xuân Nam Cực còn non, có ngày nhiệt độ xuống khoảng âm 50 độ C. Bạn không thể ngừng nghĩ về xe trượt động cơ của Scott. Bạn không muốn bị đánh bại. Đàn chó đã hồi sức suốt mùa đông. Một số người nói vẫn còn quá sớm.`,
      rep: [
        { f: `Người quan sát thời tiết`, t: `Mấy ngày qua trời ấm lên đôi chút. Nhưng đầu xuân hay đột ngột lạnh trở lại.` },
        { f: `Một thủy thủ`, t: `Giờ ấm hơn rồi. Xuân đã đến. Đi ngay thì chắc chắn ta thắng Scott.`, why: `Đợt ấm chỉ là tạm thời. Vài ngày sau khi xuất phát, cái lạnh quay lại, dưới âm 50 độ, cả chó và người đều bị bỏng lạnh.` },
        { f: `Johansen`, t: `Cả chó lẫn người đều không đi xa được trong cái lạnh này. Nên chờ thêm một chút.` }
      ],
      inv: `Bạn xem lại ghi chép nhiệt độ suốt mùa đông. Nhiều năm, một đợt ấm vào thời điểm này thường nhanh chóng được nối tiếp bằng giá rét dữ dội.`,
      adv: {
        c: `Ta không thay đổi được việc Scott làm. Ta thay đổi được sự sẵn sàng của mình. Chờ đến khi bớt lạnh.`,
        a: `Trời đang ấm lên. Nên đi ngay bây giờ, trước khi xe động cơ vượt lên.`,
        d: `Thay vì cử tất cả, sẽ hiệu quả hơn nếu cử một nhóm nhỏ đi trước kiểm tra thời tiết.`
      },
      flawWhy: `Ares chỉ sợ bị Scott đánh bại. Ông nhầm một đợt ấm ngắn với mùa xuân đã đến và phớt lờ nguy cơ cái lạnh quay lại.`,
      opt: [
        { l: `Xuất phát ngay với cả tám người`, d: `Giờ trời đã ấm hơn, cả đoàn tiến về cực.`,
          ok: `Không lâu sau khi xuất phát, cái lạnh quay lại. Chó và người bị bỏng lạnh, bạn bỏ hàng ở kho 80 độ rồi quay về.`,
          ng: `Vài con chó gục vì lạnh. Trên đường về đội hình tan rã, mọi người về đến căn cứ thành từng nhóm rải rác.` },
        { l: `Chờ cái lạnh dịu bớt`, d: `Chờ đến tháng 10, khi xuân đã thật sự đến, và giữ sức cho chó và người.`,
          ok: `Sang tháng 10, cái lạnh dịu đi. Khi lên đường, chó và người đều ở trạng thái tốt nhất.`,
          ng: `Trong lúc chờ, nỗi lo về Scott khiến cả đội căng thẳng. Dù vậy, mọi thứ đã sẵn sàng.`,
          tl: `Hoãn xuất phát đến tháng 10 và giữ sức cho chó và người.` },
        { l: `Cử nhóm nhỏ đi trước kiểm tra`, d: `Chỉ cử hai ba người đến kho để xem thời tiết và tuyết.`,
          ok: `Nhóm tiền trạm trở về, nhưng bị bỏng lạnh. Họ chỉ biết được một điều: trời vẫn còn quá lạnh.`,
          ng: `Nhóm tiền trạm nhỏ bị kẹt vì lạnh, và những người đi cứu cũng bị bỏng lạnh.`,
          tl: `Một nhóm tiền trạm nhỏ bị kẹt vì lạnh.` }
      ],
      hist: `Khoảng ngày 8 tháng 9 năm 1911, Amundsen xuất phát cùng tám người. Nhưng chỉ vài ngày sau, cái lạnh quay lại, dưới âm 50 độ, chó và người bị bỏng lạnh. Đội bỏ hàng ở kho 80 độ rồi quay về. Trên đường về căn cứ, đội hình tan rã, Johansen và Prestrud về đến nơi sau những người khác khá lâu.`,
      lesson: `Nỗi lo về đối thủ làm lệch phán đoán của bạn. Trước khi nhìn việc đối phương đang làm, hãy xem điều kiện của chính mình đã sẵn sàng chưa.`,
      histTl: `Xuất phát quá sớm hồi tháng 9 và quay về vì giá rét`
    },
    {
      clock: `Giữa tháng 9 năm 1911, Framheim`,
      title: `Mâu thuẫn trong đội`,
      sit: `Đội quay về đến căn cứ thành từng nhóm rải rác. Johansen về cuối cùng, đưa theo Prestrud bị bỏng lạnh, nhiều giờ sau khi những người đầu tiên đến. Trước mặt mọi người, Johansen gay gắt chỉ trích việc xuất phát sớm và lựa chọn của trưởng đoàn khi đi trước, bỏ lại những người tụt phía sau. Johansen là nhà thám hiểm dạn dày từng đi Bắc Cực cùng Nansen. Không khí trong đội nặng nề.`,
      rep: [
        { f: `Một thủy thủ`, t: `Johansen nói có lý. Nhưng nếu uy quyền của trưởng đoàn sụp đổ, hành trình đến cực sẽ không giữ được thành một khối.` },
        { f: `Người phụ trách y tế`, t: `Vài người bị bỏng lạnh. Chưa thể xuất phát lại khi mọi người chưa hồi phục.` },
        { f: `Một thủy thủ khác`, t: `Cả tám người cùng đi thì nhiều tay, sẽ an toàn. Cứ xuất phát lại với đội như cũ.`, why: `Càng đông người, càng cần nhiều thức ăn và chó. Khi trong đội có mâu thuẫn, các phán đoán giữa cái lạnh cực độ sẽ không còn thống nhất.` }
      ],
      inv: `Bạn tính lại lương thực và số chó. Đội đi cực sẽ dư dả hơn nếu giảm còn khoảng năm người.`,
      adv: {
        c: `Nhận lỗi, và nói chuyện cả với Johansen. Rồi chia thành đội đi cực và đội khảo sát riêng.`,
        a: `Ngài cần cho thấy uy quyền. Gạt Johansen khỏi đội đi cực và giao việc khác.`,
        d: `Càng đông người, càng có nhiều người giúp khi gặp tai nạn. Đưa cả tám là lựa chọn an toàn.`
      },
      flawWhy: `Laplace chỉ coi đội đông hơn là “an toàn”. Ông bỏ qua lượng thức ăn và chó phải thêm, cùng mối nguy khi tiến lên lúc mâu thuẫn chưa giải quyết.`,
      opt: [
        { l: `Nhận lỗi, trao đổi thẳng thắn và chia đội`, d: `Thừa nhận việc xuất phát sớm là lỗi của chính mình. Lắng nghe cả Johansen, rồi giảm đội đi cực còn năm người và cử số còn lại khảo sát vùng đất phía đông.`,
          ok: `Đội được chia mà ít oán giận. Đội khảo sát lên đường, tự hào với sứ mệnh riêng.`,
          ng: `Cuộc nói chuyện kéo dài, nhưng cuối cùng mọi người đều chấp nhận kế hoạch mới.`,
          tl: `Trưởng đoàn nhận lỗi, và đội được tổ chức lại sau cuộc trao đổi thẳng thắn.` },
        { l: `Gạt Johansen và đi cực với năm người`, d: `Loại Johansen khỏi đội đi cực, cử đi cùng Prestrud và những người khác khảo sát vùng đất phía đông. Năm người sẽ đến cực.`,
          ok: `Đội đi cực giảm còn năm người, di chuyển nhẹ nhàng hơn. Nhưng Johansen bị tổn thương sâu sắc.`,
          ng: `Đội được chia, nhưng không khí nặng nề vẫn còn ở căn cứ.` },
        { l: `Xuất phát lại với cả tám người`, d: `Để mặc mâu thuẫn, rồi cả đoàn lại tiến về cực.`,
          ok: `Đội lên đường lần nữa. Nhưng ở mọi quyết định, trưởng đoàn và Johansen đều bất đồng.`,
          ng: `Dọc đường ý kiến chia rẽ, cả đội lưỡng lự. Thức ăn và chó cũng hao nhanh hơn.`,
          tl: `Xuất phát lại với tám người và mâu thuẫn công khai. Thức ăn và chó hao nhanh hơn.` }
      ],
      hist: `Amundsen gạt Johansen khỏi đội đi cực. Johansen được cử cùng Prestrud và Stubberud đi khảo sát Vùng đất Vua Edward VII ở phía đông. Năm người sẽ đến cực. Nghe nói cách đối xử này đã để lại mối hiềm khích lâu dài giữa Johansen và Amundsen.`,
      lesson: `Phẩm chất thật của người lãnh đạo lộ rõ nhất khi bị chỉ trích. Nhận lỗi và gắn kết cả đội về lâu dài mạnh hơn việc dùng uy quyền bịt miệng người khác.`,
      histTl: `Loại Johansen. Năm người lên đường đến cực.`
    },
    {
      clock: `Tháng 12 năm 1911`,
      title: `Cực Nam`,
      sit: `Khoảng ngày 20 tháng 10, năm người lên đường với bốn xe trượt và 52 con chó. Họ vượt Thềm băng Ross, leo một sông băng xuyên qua dãy núi và lên tới cao nguyên cực. Ở đó, theo kế hoạch, họ giết 24 con chó và gọi nơi ấy là “Lò mổ”. Giờ là giữa tháng 12, và theo phép tính hành trình thì cực ở ngay phía trước. Nhưng nếu không chứng minh được đây đúng là cực, tuyên bố của bạn về sau có thể bị nghi ngờ, như đã xảy ra với Bắc Cực.`,
      rep: [
        { f: `Hoa tiêu`, t: `Nếu đo độ cao mặt trời bằng kính lục phân nhiều lần, ta thu hẹp được sai số vị trí. Nếu vài người trượt ván vòng quanh khu vực, ta chắc chắn bao trọn được điểm cực.` },
        { f: `Một thủy thủ`, t: `Không cần quan trắc. Tính hành trình là đủ. Nên mau về báo cho thế giới.`, why: `Các tuyên bố đã tới Bắc Cực từng bị đặt dấu hỏi. Không có ghi chép quan trắc, tuyên bố về Cực Nam cũng có thể bị nghi ngờ.` },
        { f: `Người quản chó`, t: `Những con chó còn lại đang khỏe. Ta đủ thức ăn để tới được các kho trên đường về.` }
      ],
      inv: `Bạn kiểm tra lương thực và nhiên liệu còn lại. Dù quan trắc thêm vài ngày, vẫn dư sức tới được các kho trên đường về.`,
      adv: {
        c: `Quan trắc nhiều lần và để lại ghi chép vững chắc. Ta cũng nên để lại một chiếc lều và lá thư cho đội của Scott.`,
        a: `Đã đến đích rồi. Quay về ngay và đưa tin sớm hơn một ngày.`,
        d: `Để giảm sai số xuống mức tối thiểu tuyệt đối, nên chờ bao nhiêu ngày cũng được cho đến khi thời tiết đẹp nhất rồi mới quan trắc.`
      },
      flawWhy: `Ares chỉ nhìn vào tốc độ tin tức lan đi. Một tuyên bố không có bằng chứng sẽ vô nghĩa nếu về sau bị nghi ngờ.`,
      opt: [
        { l: `Quan trắc nhiều lần, để lại lều và thư, rồi về`, d: `Cho vài người trượt ván vòng quanh khu vực, lặp lại việc đo mặt trời. Dựng lều, cắm cờ, để lại thư cho Scott. Trên đường về, đi theo các cờ đánh dấu.`,
          ok: `Ngày 14 tháng 12, năm người đứng tại Cực Nam. Họ để lại cờ và thư trong chiếc lều “Polheim”, và trên đường về tìm được mọi kho không sót cái nào.`,
          ng: `Việc quan trắc mất lâu hơn dự kiến. Dù vậy, mọi kho trên đường về đều được tìm thấy.` },
        { l: `Cắm cờ tại điểm tính hành trình rồi quay về`, d: `Bỏ quan trắc và đưa tin nhanh nhất có thể.`,
          ok: `Đội trở về nhanh chóng. Nhưng bằng chứng đã tới nơi quá ít, và người ta đặt nghi vấn.`,
          ng: `Sau khi về nước, việc thiếu ghi chép quan trắc trở thành vấn đề. Ngay cả chuyện đã tới đích cũng bị nghi ngờ.`,
          tl: `Bỏ quan trắc và quay về. Việc tới đích bị nghi ngờ.` },
        { l: `Chờ thời tiết tốt nhất có thể`, d: `Ở lại cực bao nhiêu ngày cũng được để loại bỏ mọi sai số.`,
          ok: `Ghi chép hoàn hảo. Nhưng lương thực còn lại bắt đầu có vẻ ít ỏi.`,
          ng: `Thời tiết đổi xấu, lương thực và nhiên liệu cạn dần trong lúc chờ. Đường về trở thành cuộc chiến với cái đói.`,
          tl: `Chờ nhiều ngày ở cực, lương thực và nhiên liệu gần cạn.` }
      ],
      hist: `Ngày 14 tháng 12 năm 1911, Amundsen cùng bốn người đồng hành tới Cực Nam. Họ trượt ván vòng quanh khu vực và quan trắc nhiều lần để xác nhận vị trí. Họ cắm cờ tại chiếc lều “Polheim” và để lại thư gửi Scott và gửi Quốc vương Na Uy. Ngày 25 tháng 1 năm 1912, cả năm cùng trở về Framheim. Đội năm người của Scott, tới cực khoảng một tháng sau, đều chết trên đường về.`,
      lesson: `Khoảnh khắc tới đích là lúc bạn phải giữ chắc bằng chứng và đường về. Thành công chỉ trọn vẹn khi bạn sống sót trở về và tin mang về được tin tưởng.`,
      histTl: `Tới Cực Nam ngày 14 tháng 12. Tất cả trở về căn cứ.`
    }
  ]
};
