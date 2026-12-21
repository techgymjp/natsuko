window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.armada = {
  title: `Hạm đội Armada Tây Ban Nha`,
  sub: `Mười ngày trên eo biển Manche`,
  year: `Tháng 7 năm 1588`,
  place: `Từ Plymouth, tây nam nước Anh, ngược lên eo biển Manche`,
  role: `Đô đốc Tối cao nước Anh`,
  roleNote: `Ở vị trí của Lãnh chúa Howard xứ Effingham (Charles Howard)`,
  meters: [`Sức mạnh hạm đội`, `An nguy của nước Anh`, `Sinh mạng và tinh thần binh sĩ`],
  intro: [
    `Năm 1588. Vua Felipe II của Tây Ban Nha quyết định xâm lược nước Anh.`,
    `Khoảng 130 chiến thuyền của hạm đội Armada, chở chừng 30.000 binh lính và thủy thủ, đang tiến lên phía bắc. Kế hoạch là hội quân với đạo quân của Công tước Parma ở Flanders rồi đưa đạo quân ấy vượt eo biển.`,
    `Hạm đội Anh gồm các chiến hạm của Nữ hoàng Elizabeth I và những thuyền buôn được huy động để chiến đấu.`,
    `Bạn là Lãnh chúa Howard xứ Effingham, Đô đốc Tối cao nước Anh. Ngày tháng theo lịch Julius mà nước Anh dùng thời đó.`
  ],
  endings: [
    { title: `Giữ vững eo biển`, text: `Hạm đội Armada không bao giờ tiến lại gần bờ biển nước Anh nữa. Không một chiến thuyền nào của bạn bị đánh chìm, và không một lính địch nào đặt chân lên đất Anh.` },
    { title: `Phòng thủ sát nút`, text: `Bạn đã chặn được cuộc xâm lược. Nhưng hạm đội của bạn tơi tả, còn phần lớn hạm đội Armada rút đi mà không hề hấn gì. Nỗi lo về một cuộc tấn công nữa vẫn còn đó.` },
    { title: `Quân địch vượt eo biển`, text: `Qua từng quyết định, bạn đã trao eo biển vào tay kẻ thù. Đạo quân của Công tước Parma đang áp sát bờ biển nước Anh.` }
  ],
  epilogue: `Trong lịch sử, hạm đội Armada tìm đường về nước bằng cách vòng qua Scotland và Ireland, và mất nhiều thuyền vì bão tố và đắm tàu. Người ta cho rằng chỉ khoảng một nửa số thuyền xuất phát về được Tây Ban Nha, và hàng nghìn binh lính, thủy thủ đã bỏ mạng. Ngoài những thuyền lửa, nước Anh không mất chiến thuyền nào trong giao chiến. Nhưng sau trận đánh, nhiều thủy thủ Anh chết vì bệnh tật và đói khát. Tương truyền Howard đã không ngừng thúc ép triều đình đối xử tốt hơn với binh sĩ của mình.`,
  turns: [
    {
      clock: `19 tháng 7, buổi chiều`,
      title: `Trong cảng Plymouth`,
      sit: `Tin báo về: hạm đội Armada đã xuất hiện ngoài khơi mũi Lizard ở Cornwall. Các đốm lửa hiệu lần lượt được đốt lên dọc bờ biển. Nhưng hạm đội chủ lực của Anh đang nằm trong cảng Plymouth. Gió tây nam thổi thẳng vào cảng, và thủy triều đang bất lợi. Nếu ở lại, bạn có thể bị địch nhốt chặt bên trong. Phó đô đốc Francis Drake cùng các thuyền trưởng đang chờ lệnh của bạn.`,
      rep: [
        { f: `Thuyền trưởng tàu trinh sát`, t: `Hạm đội địch rất lớn, và đang tiến về phía đông trong một đội hình cực kỳ chặt chẽ.` },
        { f: `Hoa tiêu cảng`, t: `Nếu đêm nay ta kéo thuyền ra bằng cách thả neo rồi tời theo dây neo, ta có thể ra khỏi cảng dù ngược gió. Nhưng đó là việc cực nhọc vô cùng.` },
        { f: `Lính canh bờ biển`, t: `Địch đang lao thẳng về Plymouth. Nếu ta ra khơi, hạm đội khổng lồ ấy sẽ bao vây ta.`, why: `Hạm đội Tây Ban Nha giữ vững đội hình và tiếp tục tiến về phía đông theo eo biển. Hội quân với Công tước Parma là ưu tiên hàng đầu của họ. Nếu hạm đội Anh ở lại trong cảng, nó sẽ bị kẹt ở cuối gió và mất cơ hội bám đuổi địch từ phía sau.` }
      ],
      inv: `Bạn cho một trạm quan sát khác kiểm tra lại. Địch không hề có dấu hiệu quay về phía cảng. Chúng giữ đội hình và tiến về phía đông.`,
      adv: {
        c: `Nếu hạm đội khổng lồ ấy vây ta ngoài cảng, ta không thể thắng. Ta nên ở lại đây và chiến đấu cùng pháo của cảng.`,
        a: `Đêm nay ta phải ra khơi và vòng lên đầu gió của chúng. Nếu ta ở sau lưng chúng, ta sẽ là bên tấn công.`,
        d: `Địch đông hơn hạm đội chủ lực của ta. Hội quân với hải đội phía đông trước sẽ cho xác suất chiến thắng cao hơn.`
      },
      flawWhy: `Minerva tin vào báo cáo của lính canh rằng địch sẽ xông vào cảng. Thực tế, địch đang tiến về phía đông. Ở lại trong cảng sẽ khiến hạm đội mất vị trí chiến đấu.`,
      opt: [
        { l: `Ở lại cảng, phòng thủ bằng pháo cảng`, d: `Đón đánh địch bên trong vịnh, dưới sự yểm trợ của pháo cảng.`,
          ok: `Địch không hề đến. Chúng tiến về phía đông trong đội hình, còn hạm đội của bạn tụt lại rất xa.`,
          ng: `Trong lúc bạn bị kẹt cuối gió trong cảng, địch đã tiến sâu vào eo biển. Bạn không còn cách nào đuổi kịp.`,
          tl: `Hạm đội Anh ở lại Plymouth. Hạm đội Armada tiến về phía đông không gặp kháng cự.` },
        { l: `Rời cảng đêm nay, giành đầu gió`, d: `Kéo thuyền ra khỏi cảng suốt đêm. Vòng ra biển và xuất hiện sau lưng địch, ở phía đầu gió.`,
          ok: `Đến sáng ngày 21, phần lớn hạm đội đã ở đầu gió so với địch. Giờ đây chính hạm đội của bạn là bên truy đuổi.`,
          ng: `Một số thuyền chật vật mới ra được khỏi cảng. Dù vậy, hạm đội chủ lực vẫn vòng được ra sau lưng địch.` },
        { l: `Lui về phía đông, hội quân với hải đội kia`, d: `Hội quân với hải đội đang canh giữ eo biển Dover, rồi chiến đấu với toàn bộ lực lượng.`,
          ok: `Lực lượng của bạn đã đầy đủ. Nhưng bạn đã nhường nửa phía tây eo biển cho địch.`,
          ng: `Vội vã lui về phía đông, bạn lại ở phía trước địch. Chúng giành mất đầu gió, và bạn rơi vào thế bất lợi để giao chiến.`,
          tl: `Hạm đội Anh lui về phía đông. Hạm đội Armada tự do di chuyển ở phía tây eo biển.` }
      ],
      hist: `Các thuyền của Howard và Drake được kéo ra khỏi cảng suốt đêm 19 và ngày hôm sau. Vòng rộng ra biển, đến sáng ngày 21 họ đã ở đầu gió so với địch. Một giai thoại nổi tiếng kể rằng khi thấy địch, Drake vẫn chơi xong ván bowls rồi mới ra khơi. Nhưng câu chuyện này lan truyền về sau, và không ai biết nó có thật hay không.`,
      lesson: `Khi nghe tin về động thái của địch, hãy nghĩ xem nó có ý nghĩa gì với vị trí của chính mình. Chọn cách an toàn có thể đồng nghĩa với việc từ bỏ chính vị trí bạn cần để chiến đấu.`,
      histTl: `Kéo thuyền ra khỏi cảng qua đêm và giành đầu gió so với địch`
    },
    {
      clock: `23 tháng 7, ngoài khơi mũi Portland`,
      title: `Áp sát hay giữ khoảng cách?`,
      sit: `Giao tranh đã diễn ra trên eo biển từ ngày 21. Địch không chịu phá vỡ đội hình chặt chẽ hình lưỡi liềm. Các chiến thuyền lớn của Tây Ban Nha có mạn cao vượt khỏi mặt nước và chở nhiều binh lính. Nếu phải móc thuyền và đổ bộ sang tàu địch, chúng chiếm ưu thế. Thuyền của bạn nhỏ hơn, nhanh hơn và có thể nã pháo từ xa. Nhưng ở tầm xa, pháo của bạn chưa gây đủ thiệt hại để đánh chìm tàu nào. Đạn dược cũng đang cạn dần.`,
      rep: [
        { f: `Trưởng pháo thủ`, t: `Ở tầm này đạn có tới được, nhưng không xuyên nổi những thân tàu dày kia. Ta cần áp sát hơn thì mới có tác dụng.` },
        { f: `Một thuộc hạ của Drake`, t: `Từ đêm 21 sang sáng hôm sau, chúng tôi đã chiếm được chiếc Rosario, một tàu lớn của Tây Ban Nha bị tụt lại khỏi đội hình. Chúng tôi còn lấy được cả thuốc súng trên tàu.` },
        { f: `Đội trưởng đội đổ bộ`, t: `Tàu Tây Ban Nha chậm chạp, còn lính của chúng thì kiệt sức vì say sóng. Đổ bộ lên là chiếm được dễ dàng.`, why: `Các tàu lớn của Tây Ban Nha chở rất đông binh lính quen đánh trên bộ. Đánh giáp lá cà trên boong chính là kiểu giao chiến mà người Tây Ban Nha giỏi nhất.` }
      ],
      inv: `Bạn tra hỏi thủy thủ đoàn của chiếc Rosario bị bắt. Họ nói mỗi tàu lớn chở hàng trăm binh lính. Trong một trận đánh giáp lá cà, bạn sẽ ở thế bất lợi.`,
      adv: {
        c: `Ta gần hết đạn dược rồi. Hãy tạm lui và chờ tiếp tế rồi hẵng đánh tiếp.`,
        a: `Địch đang yếu. Áp sát ngay, đổ bộ lên tàu chúng và chiếm lấy soái hạm.`,
        d: `Giữ khoảng cách sẽ giảm thiểu tổn thất kỳ vọng. Nếu chỉ nhắm vào những tàu rời khỏi đội hình, ta có thể đều đặn giảm quân số của chúng.`
      },
      flawWhy: `Ares tin ngay vào lời báo cáo rằng “lính của chúng kiệt sức”. Trên boong tàu Tây Ban Nha, đông đảo binh lính đang chờ sẵn một trận giáp lá cà.`,
      opt: [
        { l: `Áp sát nhanh và đổ bộ lên tàu địch`, d: `Móc thuyền và xông lên để chiếm những tàu lớn của địch.`,
          ok: `Bạn chiếm được một tàu, nhưng nhiều người đổ bộ đã chết hoặc bị thương. Bạn trả giá đắt mới biết chúng có bao nhiêu binh lính.`,
          ng: `Lính địch tràn ngược sang tàu của bạn. Con tàu đã bị chiếm.`,
          tl: `Hạm đội Anh cố đổ bộ lên tàu địch và mất tàu vào tay người Tây Ban Nha.` },
        { l: `Giữ khoảng cách, bắn tỉa tàu tụt lại`, d: `Dùng tốc độ để ở ngoài tầm với của địch, và tập trung hỏa lực vào những tàu rời khỏi đội hình.`,
          ok: `Bạn không chịu tổn thất nghiêm trọng nào. Đội hình địch vẫn giữ vững, nhưng cuộc xâm lược đang chậm lại.`,
          ng: `Đội hình địch vững chắc, và pháo của bạn chẳng mấy tác dụng. Đạn dược lại càng vơi.` },
        { l: `Lui lại chờ đạn dược`, d: `Ngừng chiến đấu và chờ thuốc súng, đạn pháo từ bờ chuyển ra.`,
          ok: `Đạn dược đã được bổ sung. Nhưng trong lúc đó, địch đã tiến xa lên eo biển.`,
          ng: `Tiếp tế đến muộn, và bạn suýt mất dấu địch. Nỗi lo lan rộng rằng chúng sẽ đổ bộ ngoài khơi đảo Wight.`,
          tl: `Hạm đội Anh ngừng truy đuổi. Hạm đội Armada đến đảo Wight không gặp kháng cự.` }
      ],
      hist: `Hạm đội Anh giao chiến ngoài khơi Plymouth ngày 21, ngoài khơi mũi Portland ngày 23 và ngoài khơi đảo Wight ngày 25. Nó liên tục đánh từ xa bằng pháo. Nó không đánh chìm được các tàu lớn của địch, nhưng duy trì sức ép đều đặn lên đội hình của chúng. Đêm 21, Drake, người lẽ ra phải dẫn đầu cuộc truy đuổi, đã rời vị trí, và sáng hôm sau ông bắt được chiếc Rosario bị tụt lại phía sau.`,
      lesson: `Đừng giao chiến trên địa hình mà đối thủ thông thạo nhất. Hãy giữ khoảng cách nơi sở trường của chính mình phát huy tác dụng.`,
      histTl: `Duy trì sức ép lên địch bằng pháo tầm xa`
    },
    {
      clock: `28 tháng 7, đêm ngoài khơi Calais`,
      title: `Thuyền lửa`,
      sit: `Ngày 27, hạm đội Armada thả neo ngoài khơi Calais, nước Pháp. Có vẻ chúng đang chờ đạo quân của Công tước Parma ở đó. Nếu quân của Parma lên thuyền xong và ra khơi, chúng sẽ vượt eo biển. Hạm đội địch đang thả neo, xếp sát nhau. Đêm nay, gió và thủy triều đều chảy từ phía bạn về phía địch.`,
      rep: [
        { f: `Drake`, t: `Chất đầy vật dễ cháy lên vài chiếc thuyền cũ nát, châm lửa rồi thả cho chúng trôi vào. Tôi sẽ góp một chiếc thuyền của mình.` },
        { f: `Tin từ Hà Lan`, t: `Một đội thuyền nhỏ của Hà Lan đang canh vùng nước nông ở Flanders và chặn lối ra của các thuyền của Parma.` },
        { f: `Một gián điệp`, t: `Hạm đội Tây Ban Nha đã dàn sẵn thuyền nhỏ để chống thuyền lửa. Mọi thuyền lửa sẽ bị kéo đi. Thả chúng vào là vô ích.`, why: `Người Tây Ban Nha quả có tìm cách dùng thuyền nhỏ kéo một số thuyền lửa đi, nhưng không thể chặn hết. Quan trọng hơn, hạm đội sợ thuyền lửa đến mức các tàu cắt dây neo và tản ra. Sức mạnh thật sự của thuyền lửa không nằm ở việc đốt tàu, mà ở việc phá vỡ đội hình.` }
      ],
      inv: `Bạn cho một thuyền nhỏ ra theo dõi địch. Chúng có thuyền canh gác thật, nhưng không nhiều. Còn có tin đồn rằng lính Tây Ban Nha rất khiếp sợ thuyền lửa, vì nhớ lại những con tàu phát nổ ở Antwerp vài năm trước.`,
      adv: {
        c: `Thuyền lửa không đặt người nào của ta vào nguy hiểm. Ta không nên để ngọn gió đêm nay trôi qua uổng phí.`,
        a: `Chúng đang thả neo. Đây là lúc lao vào với toàn bộ chiến thuyền và kết thúc mọi chuyện tại đây.`,
        d: `Theo gián điệp, xác suất thuyền lửa tiếp cận được địch là thấp. Đốt thuyền của chính mình thì ta mất nhiều hơn. Theo dõi Parma mới là nước đi hợp lý.`
      },
      flawWhy: `Laplace chỉ tính xác suất thuyền lửa đốt cháy được tàu địch. Ông không tính đến hiệu ứng khi địch sợ chúng đến mức bỏ neo và phá vỡ đội hình.`,
      opt: [
        { l: `Thả thuyền lửa đêm nay`, d: `Chất vật dễ cháy và thuốc súng lên khoảng tám chiếc thuyền, châm lửa, rồi để gió và thủy triều đưa chúng vào.`,
          ok: `Khi những thuyền lửa rực cháy trôi tới gần, hạm đội địch cắt dây neo và tháo chạy. Chỉ trong một đêm, đội hình chặt chẽ ấy đã tan vỡ.`,
          ng: `Một số thuyền lửa bị kéo đi. Dù vậy, hạm đội địch vẫn rơi vào hỗn loạn và đội hình tan rã.` },
        { l: `Dồn toàn bộ chiến thuyền tấn công`, d: `Tấn công địch trong lúc chúng đang xếp sát nhau và không thể xoay trở.`,
          ok: `Bạn gây hư hại cho vài tàu, nhưng hỏa lực tập trung của địch cũng khiến bạn tổn thất nặng.`,
          ng: `Những chiến thuyền xông vào bị các tàu lớn của địch bao vây và đổ bộ chiếm.`,
          tl: `Hạm đội Anh tấn công địch ngoài khơi Calais và chịu tổn thất nặng nề.` },
        { l: `Giữ thuyền lửa lại, theo dõi Parma`, d: `Không đốt thuyền nào. Chờ địch hành động.`,
          ok: `Quân của Parma không ra khơi. Nhưng ngoài khơi Calais, hạm đội địch đã tập hợp lại.`,
          ng: `Hạm đội địch giữ vững đội hình và tiếp tục chuẩn bị đón đạo quân của Parma.`,
          tl: `Không có thuyền lửa nào được thả, và hạm đội Armada giữ vững đội hình ngoài khơi Calais.` }
      ],
      hist: `Đêm 28, hạm đội Anh thả tám thuyền lửa. Tương truyền Drake đã góp một chiếc thuyền của mình. Người Tây Ban Nha cố kéo một số chiếc đi, nhưng nhiều tàu đã cắt dây neo và chạy ra biển, khiến hạm đội tan tác. Người ta cho rằng lúc đó đạo quân của Parma vẫn chưa sẵn sàng ra khơi.`,
      lesson: `Đừng đánh giá một công cụ chỉ qua thiệt hại trực tiếp mà nó gây ra. Khơi dậy nỗi sợ và sự hỗn loạn của đối phương có thể là tác dụng lớn nhất của nó.`,
      histTl: `Cuộc tấn công bằng thuyền lửa ngoài khơi Calais phá vỡ đội hình Armada`
    },
    {
      clock: `29 tháng 7, rạng sáng`,
      title: `Chiếc galleass mắc cạn`,
      sit: `Đêm thuyền lửa đã qua. Hạm đội địch tan tác đang tìm cách tập hợp lại ngoài khơi Gravelines. Nếu ra đòn ngay, bạn có thể đánh trước khi chúng lập lại đội hình. Trong khi đó, trước cảng Calais, chiếc galleass San Lorenzo của địch đã mất bánh lái và mắc cạn ở vùng nước nông. Đó là một tàu lớn có cả mái chèo lớn lẫn buồm, nghe nói chở nhiều binh lính và tiền bạc. Nó là tàu gần soái hạm Ark Royal của bạn nhất.`,
      rep: [
        { f: `Lính quan sát`, t: `Hạm đội chủ lực của địch đang tiến về phía đông bắc, hướng Gravelines. Chúng chưa lập lại đội hình.` },
        { f: `Trưởng pháo thủ`, t: `Ta đang thiếu đạn dược. Số phát bắn được là có hạn.` },
        { f: `Một sĩ quan trên soái hạm`, t: `Chiếm được chiếc galleass là đánh gục một trụ cột của hạm đội chúng. Phần còn lại sẽ nhụt chí. Không cần đuổi theo hạm đội chủ lực nữa.`, why: `Chiếc San Lorenzo đã mắc cạn và coi như ra khỏi vòng chiến. Chiếm nó chẳng ảnh hưởng gì đến hạm đội chủ lực của địch. Cơ hội duy nhất để đánh hạm đội ấy trước khi nó lập lại đội hình là sáng nay.` }
      ],
      inv: `Bạn cho thuyền nhỏ đi kiểm tra chiếc galleass. Nó nghiêng hẳn sang một bên và không thể di chuyển. Dù bạn có chiếm nó hay không, nó cũng không bao giờ quay lại trận chiến được nữa.`,
      adv: {
        c: `Tàu mắc cạn là chiến lợi phẩm chắc chắn. Thà nắm lấy cái lợi chắc chắn trước mắt còn hơn đuổi theo một kẻ địch đã tan tác.`,
        a: `Để chiếc galleass cho thuyền nhỏ, và dồn mọi chiến thuyền, kể cả soái hạm, đuổi theo hạm đội chủ lực. Sáng nay là cơ hội duy nhất của ta.`,
        d: `Dựa trên số đạn dược còn lại, một cuộc truy đuổi sẽ đánh chìm được rất ít tàu. Ta nên tiếp tế trước.`
      },
      flawWhy: `Minerva đặt “cái lợi chắc chắn” lên trên hết. Chiếm một con tàu không còn di chuyển được sẽ không thay đổi kết cục. Mối nguy thật sự là hạm đội chủ lực của địch đang lập lại đội hình.`,
      opt: [
        { l: `Dẫn hải đội soái hạm chiếm chiếc galleass`, d: `Giao việc truy đuổi hạm đội chủ lực cho Drake và những người khác, còn bạn dẫn hải đội của soái hạm đi chiếm chiếc San Lorenzo.`,
          ok: `Bạn chiếm được chiếc galleass. Trong lúc đó, Drake và những người khác bắt kịp hạm đội chủ lực của địch ngoài khơi Gravelines, và một trận pháo chiến ác liệt nổ ra. Mãi vài giờ sau khi trận đánh bắt đầu, bạn mới tham chiến.`,
          ng: `Việc chiếm chiếc galleass mất nhiều thời gian hơn dự kiến và gây rắc rối với pháo của Pháp trên bờ. Bạn đến trận đánh chính rất muộn.` },
        { l: `Để galleass cho thuyền nhỏ, đuổi theo chủ lực`, d: `Cho vài thuyền nhỏ canh chừng con tàu không thể di chuyển. Dẫn mọi chiến thuyền, kể cả hải đội của bạn, đánh địch ngoài khơi Gravelines.`,
          ok: `Toàn bộ hạm đội ập vào địch khi chúng đang cố lập lại đội hình. Thêm nhiều tàu địch bị dồn vào vùng nước nông.`,
          ng: `Toàn hạm đội lao vào truy đuổi, nhưng đạn dược nhanh chóng cạn kiệt. Dù vậy, bạn vẫn gây thiệt hại nặng cho địch.`,
          tl: `Soái hạm của Howard tham gia truy đuổi ngay từ đầu, và tổn thất của Tây Ban Nha ở Gravelines tăng lên.` },
        { l: `Ngừng truy đuổi, chờ tiếp tế`, d: `Không giao chiến khi đạn dược còn ít. Tiếp tế trước, rồi mới truy đuổi.`,
          ok: `Tiếp tế đã đến. Nhưng hạm đội địch đã lập lại đội hình và lại sẵn sàng chờ đạo quân của Parma.`,
          ng: `Trong lúc bạn chờ tiếp tế, địch đã dựng lại đội hình. Đội hình mà bạn vất vả phá vỡ nay lại nguyên vẹn.`,
          tl: `Không có cuộc truy đuổi ở Gravelines. Hạm đội Armada dựng lại đội hình.` }
      ],
      hist: `Howard trước tiên dùng hải đội soái hạm tấn công chiếc San Lorenzo và chiếm được nó. Trong lúc đó, Drake và những người khác bắt kịp hạm đội chủ lực của địch ngoài khơi Gravelines và nã pháo ở cự ly gần. Howard tham chiến vài giờ sau. Một số tàu địch bị đánh chìm hoặc bị dồn mắc cạn, nhưng thời tiết chuyển xấu về chiều và giao tranh ngừng lại. Quyết định dành thời gian cho chiếc galleass của ông về sau bị chỉ trích.`,
      lesson: `Một chiến lợi phẩm chắc chắn trước mắt luôn hấp dẫn. Nhưng hãy tự hỏi liệu nó có quyết định kết cục hay không. Khoảnh khắc quyết định thường rất ngắn.`,
      histTl: `Chiếm chiếc galleass trước, rồi mới tham gia trận Gravelines`
    },
    {
      clock: `2 tháng 8, biển Bắc`,
      title: `Truy đuổi hay quay về?`,
      sit: `Sau trận Gravelines, gió đổi chiều, và hạm đội Armada, vốn suýt bị dồn lên vùng nước nông, đã thoát lên phía bắc. Bạn tiếp tục truy đuổi qua biển Bắc và giờ đang ở đâu đó ngoài khơi vịnh Firth of Forth ở Scotland. Địch không có dấu hiệu quay lại eo biển mà tiếp tục đi xa hơn về phía bắc. Đạn dược của bạn gần cạn, lương thực và nước uống đều thiếu. Bệnh tật bắt đầu lan khắp các thuyền. Đạo quân của Công tước Parma vẫn còn ở Flanders.`,
      rep: [
        { f: `Quản lý hậu cần`, t: `Ta chỉ còn lương thực cho vài ngày. Bia đã bắt đầu hỏng.` },
        { f: `Quân y trên tàu`, t: `Ngày càng nhiều thủy thủ bị sốt và kiết lỵ. Cứ thế này, ta sẽ mất người trước cả khi giao chiến.` },
        { f: `Một thuyền trưởng trẻ`, t: `Địch đã tàn rồi. Đuổi thêm vài ngày nữa là ta có thể đánh chìm đến chiếc cuối cùng.`, why: `Hạm đội Anh gần như không còn đạn dược. Dù có đuổi kịp, nó cũng không đủ sức đánh chìm các tàu lớn. Phần lớn tàu địch vẫn còn khả năng chiến đấu, và kéo dài cuộc truy đuổi có nguy cơ khiến đói khát và bệnh tật quật ngã hạm đội Anh trước.` }
      ],
      inv: `Bạn cho mọi tàu kiểm đếm đạn dược và lương thực. Hầu như không tàu nào còn đủ thuốc súng cho một trận đánh thực sự. Địch vẫn tiếp tục đi về phía bắc.`,
      adv: {
        c: `Địch không có dấu hiệu quay lại eo biển. Hãy dừng truy đuổi, trở về cảng, cho binh sĩ nghỉ ngơi và chuẩn bị đối phó với Parma.`,
        a: `Địch đã tàn rồi. Đuổi thêm vài ngày nữa là ta đánh chìm được phần còn lại.`,
        d: `Sự thiếu hụt có thể khắc phục bằng tiếp tế. Tiếp tế xong là ta có thể tiếp tục truy đuổi. Nơi gần nhất là một cảng của Scotland.`
      },
      flawWhy: `Ares tin lời thuyền trưởng trẻ rằng địch đã tàn. Hạm đội thật sự đang cạn sức chính là hạm đội của bạn, thiếu cả đạn dược lẫn lương thực.`,
      opt: [
        { l: `Gom góp đạn dược, tiếp tục truy đuổi`, d: `Đuổi thêm vài ngày và đánh chìm những gì còn lại.`,
          ok: `Bạn đuổi kịp vài tàu, nhưng không còn đạn để bắn. Trong khi đó, ngày càng nhiều người ngã bệnh.`,
          ng: `Lương thực cạn kiệt và bệnh tật lan khắp hạm đội. Nó lết về cảng trong tình trạng không còn sức chiến đấu.`,
          tl: `Hạm đội Anh tiếp tục truy đuổi trên biển Bắc và kiệt quệ vì bệnh tật và đói khát.` },
        { l: `Dừng truy đuổi, quay về cảng`, d: `Ngừng truy đuổi ngoài khơi vịnh Firth of Forth và quay về phía nam. Củng cố lại hạm đội phòng khi Parma hành động.`,
          ok: `Hạm đội quay về phía nam. Hạm đội Armada vòng qua phía bắc Scotland và không bao giờ trở lại eo biển.`,
          ng: `Hạm đội đã về được, nhưng nhiều thủy thủ ngã bệnh trong cảng. Lương thực và tiền lương cho binh sĩ đến rất chậm.` },
        { l: `Tiếp tế ở cảng Scotland rồi truy đuổi`, d: `Ghé vào một cảng của Scotland lấy lương thực và nước, chỉnh đốn hạm đội, rồi đuổi theo địch.`,
          ok: `Bạn có được nước và lương thực. Nhưng trong lúc đó địch đã đi rất xa, còn eo biển ở phía nam bị bỏ ngỏ, canh phòng mỏng manh.`,
          ng: `Nhà vua Scotland không trả lời dứt khoát, và tiếp tế không đến. Thêm nhiều người ngã bệnh, còn bạn thì ở rất xa eo biển.`,
          tl: `Hạm đội Anh tìm cách tiếp tế ở Scotland và bỏ trống eo biển trong thời gian dài.` }
      ],
      hist: `Khoảng ngày 2 tháng 8, Howard ngừng truy đuổi ngoài khơi vịnh Firth of Forth và quay về phía nam. Hạm đội Armada thực hiện một chuyến hải trình dài vòng qua Scotland và Ireland để về nước, và nhiều tàu đã mất vì bão tố và đắm tàu dọc đường. Khoảng ngày 9 tháng 8, tương truyền Nữ hoàng Elizabeth I đã nói với binh sĩ tại Tilbury: “Ta biết ta có thân thể của một người đàn bà yếu đuối, mỏng manh; nhưng ta có trái tim và khí phách của một vị vua, và hơn nữa, của một vị vua nước Anh.”`,
      lesson: `Khi chiến thắng đã trong tầm mắt, hãy đếm những điểm yếu của chính mình. Biết khi nào dừng truy đuổi cũng là việc của người chỉ huy.`,
      histTl: `Ngừng truy đuổi ngoài khơi vịnh Firth of Forth và quay về phía nam`
    }
  ]
};
