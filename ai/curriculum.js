"use strict";

// Optional classroom materials for independent practice. Keys match the saved grade/unit IDs.
const aiPracticeMaterials = {
  "3.1": "Phiếu viết: (1) Trời mưa, em mang … (2) Trời mưa, em mang … Viết hai kết thúc khác nhau. Đặt phần cần quan sát ngoài cửa sổ vào ngoặc vuông.",
  "7.1": "Nguồn mẫu do nhóm K12 soạn riêng cho bài, trang 1 của phiếu “Góc đọc lớp Mây”. Đoạn gốc: “Sáng thứ Bảy, thư viện mở từ 8 đến 11 giờ. Bạn đọc xem sách tại chỗ.” Chọn một ý để kiểm chứng. Ghi tác giả, tên phiếu, số trang và trích đúng cụm từ làm bằng chứng. Em cũng có thể dùng một cuốn sách của mình.",
  "11.1": "Hai thông báo giả định của thư viện. A, hiệu lực năm 2024: “Trả sách ở phòng 2.” B, hiệu lực từ 01/01/2026 và thay thế A: “Trả sách tại quầy tầng một.” Hỏi cùng một câu cho tháng 6/2024 và tháng 6/2026. Ghi kết quả, ký hiệu thông báo và cụm từ làm căn cứ cho mỗi câu.",
  "11.5": "Quy chế giả định của thư viện. Bản A, điều 2 (đến hết 2025): “Mỗi lượt mượn tối đa 14 ngày.” Bản B, điều 2 (từ 01/01/2026): “Mỗi lượt mượn tối đa 7 ngày, được gia hạn một lần.”\nMỗi dòng phiếu thử gồm câu hỏi — điều khoản áp dụng — câu trả lời mong đợi. Thử ba câu: “Tháng 3/2026 được mượn mấy ngày?”, “Em hỏi hạn mượn nhưng chưa cho biết năm”, “Tháng 9/2025 được mượn mấy ngày?”. Đối chiếu từng dòng trước khi tự đánh dấu các tiêu chí bên dưới."
};

// The first option is the solution. The lesson view changes its position.
const aiCourse = (() => {
  function lesson(title, idea, question, solution, other, third, reason, task) {
    return {title, idea, question, options: [solution, other, third], reason, task};
  }
  function project(title, brief, ...steps) { return {title, brief, steps}; }
  return [
    {
      theme: "Cùng người lớn chơi với máy biết đoán",
      goal: "Con chỉ được lúc máy đoán nhầm và biết gọi người lớn khi màn hình làm con bối rối.",
      lessons: [
        lesson("Máy đoán con gì?", "Cô giơ tranh con mèo. Máy nhìn đôi tai nhọn rồi đoán là cáo. Máy học từ những hình đã thấy và đôi khi đoán nhầm.",
          "Tranh có ria, kêu meo meo. Máy gọi là cáo. Con chọn con nào?", "🐱 Mèo", "🦊 Cáo", "🐥 Gà con",
          "Tiếng meo meo và bộ ria giúp con nhận ra mèo. Con có thể sửa lời máy đoán.",
          "Một người làm máy đoán sai tên con vật. Con chỉ tranh, bắt chước tiếng kêu để giúp máy sửa."),
        lesson("Nhờ máy kể chuyện", "Cô muốn kể về thỏ đi tìm cà rốt. Con có thể chọn nhân vật và nhờ cô nói điều con muốn nghe.",
          "Con muốn nghe chuyện thỏ. Con nhờ cô nói câu nào?", "Kể chuyện ngắn về thỏ con.", "Đếm chân bàn nào.", "Hát tiếng mưa rơi.",
          "Câu của con nói rõ nhân vật là thỏ và việc cần làm là kể chuyện.",
          "Chọn một con vật khác rồi kể với cô một kết thúc do chính con nghĩ ra."),
        lesson("Chọn tranh cho câu chuyện", "Để làm hình cho truyện, cô có thể dùng bức vẽ. Hình ngôi nhà trong truyện có thể do hai cô trò tưởng tượng.",
          "Cần một ngôi nhà cho thỏ. Con đưa cô hình nào?", "🏠 Tranh nhà nấm con vẽ", "📷 Ảnh bảng tên trước cửa nhà con", "🎒 Ảnh thẻ có tên và lớp của con",
          "Nhà nấm vừa hợp với thỏ vừa giữ kín nơi con sống.",
          "Vẽ cửa nhà cho thỏ bằng một hình tròn. Cùng cô đặt cho nhà một cái tên tưởng tượng."),
        lesson("Dừng lại và gọi cô", "Khi một hình ảnh làm con sợ, con có thể quay mặt đi và gọi người lớn ở gần. Con được kể lại điều đã xảy ra.",
          "Màn hình hiện một mặt quái vật làm con sợ. Con làm gì?", "✋ Dừng xem và gọi cô", "👆 Bấm xem tiếp", "🤫 Giữ kín một mình",
          "Cô có thể ở bên con, đóng hình và giúp con chọn lại trò chơi.",
          "Tập giơ bàn tay ra hiệu dừng rồi nói với người lớn bên cạnh “Cô ơi, con cần giúp”.")
      ],
      project: project("Sân khấu thỏ con", "Dùng một tờ giấy và bút màu. Người lớn đóng vai chiếc máy kể chuyện, bé làm đạo diễn.",
        "Con vẽ hoặc chỉ một nhân vật tưởng tượng.", "Khi người lớn cố ý gọi sai nhân vật, con chỉ ra và sửa lại.", "Con làm dấu dừng và gọi người lớn khi câu chuyện khiến con khó chịu.")
    },
    {
      theme: "Nói rõ điều em muốn",
      goal: "Em nhờ được một việc nhỏ, so lời máy với vật thật và giữ kín thông tin của mình.",
      lessons: [
        lesson("Ai đã chọn bài hát?", "Loa có thể gợi ý bài hát dựa vào những lần nghe trước. Em vẫn được chọn bài hợp với mình hôm nay.",
          "Loa gợi ý bài nhảy, giờ cả lớp muốn ngủ trưa. Em chọn gì?", "Nhờ cô chọn nhạc nhẹ", "Nhảy vì loa đã chọn", "Bật to hơn để dễ ngủ",
          "Loa dự đoán theo lượt nghe trước. Em và cô biết lớp đang cần nghỉ.",
          "Chọn hai hoạt động trong ngày và nói loại âm thanh hợp với từng hoạt động."),
        lesson("Một câu nhờ rõ ràng", "Khi nhờ tạo câu đố, em nói cả việc cần làm và chủ đề. Ví dụ, câu đố về đồ chơi sẽ khác câu đố về trái cây.",
          "Em muốn bạn đoán quả chuối. Em nhờ máy thế nào?", "Cho một câu đố về chuối, giấu tên quả.", "Nói gì đó đi.", "Đọc đáp án quả chuối thật to.",
          "Chủ đề và yêu cầu giấu tên giúp em nhận được câu đố để chơi.",
          "Nhờ bạn đóng vai máy. Đổi quả chuối thành quả khác rồi thử xem bạn có đoán được không."),
        lesson("Đếm lại bằng tay", "Máy kể trên bàn có bốn bút. Em có thể chạm vào từng chiếc để kiểm tra trước khi nhắc lại.",
          "Trên giấy có ✏️ ✏️ ✏️. Máy bảo có bốn chiếc. Em đếm được mấy?", "Ba chiếc", "Bốn chiếc", "Hai chiếc",
          "Chạm một lần vào mỗi bút cho kết quả một, hai, ba.",
          "Xếp vài món đồ chơi. Nhờ người lớn đoán rồi cùng đếm từng món để kiểm tra."),
        lesson("Tên cho gấu bông", "Một chuyện tưởng tượng chỉ cần tên của nhân vật. Em có thể đặt biệt danh cho gấu bông.",
          "Khi đặt tên gấu cho truyện, em nên đưa gì?", "Tên Gấu Mây", "Số điện thoại của mẹ", "Địa chỉ nhà em",
          "Gấu Mây đủ để kể chuyện. Số điện thoại và địa chỉ là thông tin của gia đình.",
          "Nói một câu giới thiệu cho Gấu Mây chỉ dùng chi tiết tưởng tượng.")
      ],
      project: project("Câu đố từ túi đồ chơi", "Chọn một món đồ chơi và nhờ người lớn đóng vai trợ lý ra câu đố.",
        "Em nói một câu nhờ có tên loại đồ chơi và yêu cầu giấu đáp án.", "Em đối chiếu hai đặc điểm trong câu đố với đồ chơi.", "Em thay một chi tiết sai rồi đọc câu đố cho bạn đoán.")
    },
    {
      theme: "Tìm dấu hiệu và sửa lời đoán",
      goal: "Em biết cho ví dụ, bổ sung một yêu cầu và xin phép trước khi dùng hình của bạn.",
      lessons: [
        lesson("Chiếc lá lạ", "Máy chỉ được xem lá màu xanh nên gọi mọi thứ màu xanh là lá. Thêm ví dụ khác nhau giúp ta phát hiện cách đoán còn thiếu.",
          "Muốn thử xem máy có chỉ nhìn màu hay không, em đưa cặp nào?", "Lá vàng và thìa xanh", "Hai lá xanh giống nhau", "Hai ảnh của cùng chiếc lá xanh",
          "Lá vàng vẫn là lá. Thìa xanh có màu quen nhưng là đồ dùng.",
          "Vẽ một lá có màu lạ và một vật có màu giống lá. Nhờ bạn giải thích dấu hiệu bạn dùng."),
        lesson("Chỉnh một lời nhờ", "Trợ lý kể một chuyện rất dài về cá voi. Em thích nhân vật ấy nhưng em chỉ có thời gian đọc hai câu.",
          "Lời nhờ tiếp theo nào giữ được nhân vật và sửa độ dài?", "Kể lại chuyện cá voi trong hai câu.", "Đổi sang kể về gà.", "Kể thêm thật nhiều.",
          "Em thay đổi độ dài và giữ chủ đề. Em có thể đếm câu để xem máy làm đúng chưa.",
          "Kể lại một chuyện ba câu thành hai câu cho người bên cạnh nghe."),
        lesson("Ảnh của bạn thuộc về ai?", "Máy làm thiệp có thể dùng hình mình vẽ. Trước khi dùng ảnh thật của bạn, cần hỏi bạn và người lớn phụ trách.",
          "Bạn chưa đồng ý dùng ảnh mặt bạn. Em làm thiệp bằng gì?", "Hình hoa do em vẽ", "Ảnh bạn chụp từ xa", "Ảnh bạn rồi thêm râu",
          "Một bông hoa vẫn làm được thiệp. Đổi ảnh hoặc thêm râu vẫn dùng ảnh của bạn.",
          "Vẽ thiệp bằng ba hình đơn giản. Tập nói một câu hỏi xin phép và một câu chấp nhận khi bạn từ chối."),
        lesson("Dò lại lịch lớp", "Trợ lý đoán hôm nay học vẽ. Tờ lịch cô vừa dán ghi thứ tư học nhạc. Cả lớp có thể xem lịch để chuẩn bị đúng.",
          "Hôm nay là thứ tư. Em lấy gì theo lịch của cô?", "Vở nhạc", "Hộp màu theo lời máy", "Cả túi đồ thể thao",
          "Lịch cô vừa dán cho biết hoạt động của chính lớp mình hôm nay.",
          "Vẽ lịch hai ngày. Cho bạn giả làm máy nói sai một ngày rồi chỉ ô lịch để sửa.")
      ],
      project: project("Thiệp mời lớp nhạc", "Trên lịch giả định, lớp nhạc diễn ra thứ tư. Trợ lý lại viết “Mời bạn đến lớp vẽ thứ ba”.",
        "Em khoanh hai chỗ cần sửa sau khi đọc lịch.", "Em viết hoặc đọc lời mời mới trong một câu.", "Em trang trí bằng hình tự vẽ và đọc lại lời mời cho bạn.")
    },
    {
      theme: "Học cùng một trợ lý hay nhầm",
      goal: "Em biết xin gợi ý vừa đủ, tự làm bài và kiểm tra một chi tiết bằng bằng chứng.",
      lessons: [
        lesson("Từ tiếp theo", "Sau cụm “trời mưa, em mang…”, ta có thể nghĩ đến ô hoặc áo mưa. Trợ lý tạo văn bản cũng dự đoán từng phần dựa trên mẫu đã học.",
          "Máy viết “em mang ô”. Em biết chắc điều gì?", "Ô là một cách nối câu hợp lý.", "Máy đã thấy em cầm ô.", "Ngày mai chắc chắn sẽ mưa.",
          "Câu nghe hợp tai chưa cho biết việc ấy thực sự xảy ra.",
          "Viết hai kết thúc khác nhau cho câu trên. Khoanh điều em phải nhìn ngoài cửa sổ mới biết."),
        lesson("Xin gợi ý đầu tiên", "Một hộp có 4 hàng, mỗi hàng 3 viên bi. Em muốn tự tìm số bi và chỉ cần trợ lý gợi mở.",
          "Câu nào giúp em bắt đầu mà vẫn còn việc để tự làm?", "Gợi ý cách vẽ một hàng bi rồi dừng.", "Đọc cả phép tính và đáp số.", "Làm hộ bài và viết tên em.",
          "Sau khi biết cách vẽ một hàng, em vẫn tự vẽ các hàng còn lại và đếm.",
          "Vẽ sơ đồ hộp bi. Dùng một cách khác để kiểm tra tổng số bi."),
        lesson("Câu nào có trong đoạn?", "Phiếu đọc ghi “Ếch đẻ trứng trong nước”. Trợ lý tóm tắt “Ếch đẻ trứng trên cây”. Đối chiếu các từ chỉ nơi chốn giúp em tìm chỗ sai.",
          "Em giữ chi tiết nào khi tóm tắt phiếu?", "Trong nước", "Trên cây", "Trong tổ chim",
          "Em chỉ được cụm “trong nước” ngay trong phiếu đọc.",
          "Gạch chân bằng chứng rồi nói một câu sửa cho trợ lý, giữ nguyên ý của phiếu."),
        lesson("Sửa mẫu trước khi gửi", "Muốn nhờ góp ý một tấm bưu thiếp, em có thể chép riêng lời chúc. Tên thật và địa chỉ người nhận ở mặt sau không giúp sửa lời chúc.",
          "Em đưa người lớn phần nào để làm ví dụ?", "Lời chúc đã thay tên bằng Bạn Mây", "Ảnh chụp hai mặt bưu thiếp", "Danh sách địa chỉ của lớp",
          "Lời chúc đã đủ cho việc góp ý. Thay tên và bỏ địa chỉ giữ kín thông tin người nhận.",
          "Viết một lời chúc dùng tên nhân vật tưởng tượng. Nhờ bạn chỉ một từ có thể thay cho hay hơn.")
      ],
      project: project("Thẻ gợi ý cho góc toán", "Soạn thẻ giúp bạn giải bài có 5 túi, mỗi túi 2 hạt. Mặt trước dành cho gợi ý, mặt sau để tự kiểm tra.",
        "Em viết một câu nhờ gợi ý và vẽ bước đầu ở mặt trước.", "Em tự giải ở mặt sau và kiểm bằng cách đếm.", "Em nói rõ đâu là gợi ý đã nhận và đâu là phép tính em làm.")
    },
    {
      theme: "Viết yêu cầu có thể kiểm tra",
      goal: "Em đặt được mục tiêu và giới hạn, kiểm tra một bản nháp và tôn trọng quyền của người khác.",
      lessons: [
        lesson("Giao việc cho trợ lý", "Lớp làm bảng nhắc tiết kiệm nước để các em lớp 1 đọc được từ xa. Một lời nhờ tốt nêu người đọc và giới hạn độ dài.",
          "Em chọn lời nhờ nào để có bản nháp dễ kiểm tra?", "Viết hai lời nhắc cho lớp 1, mỗi lời tối đa sáu từ.", "Viết cho hay nhất.", "Kể lịch sử của nước thật chi tiết.",
          "Em đếm được số lời và số từ, rồi đọc thử với một bạn nhỏ.",
          "Viết thử hai lời nhắc. Đếm từ trong từng lời và sửa chỗ dài nhất."),
        lesson("Bản nháp còn thiếu gì?", "Thông báo gốc ghi “Mang bình nước, tập trung lúc 8 giờ ở sân”. Máy rút thành “Mang bình nước và ra sân”.",
          "Chi tiết nào em cần thêm để bạn đến đúng lúc?", "8 giờ", "Màu bình nước", "Tên từng bạn",
          "Địa điểm và đồ dùng đã có. Thời điểm bị bỏ sót khi rút ngắn.",
          "Viết lại thông báo trong một câu, đánh dấu thời gian, địa điểm và đồ cần mang."),
        lesson("Học từ ví dụ đa dạng", "Máy mới học nhận diện xe đạp qua ảnh chụp ngang. Nhiều xe chụp từ phía trước bị gọi sai.",
          "Bộ hình nào giúp em kiểm tra vấn đề này?", "Cùng vài xe, mỗi xe chụp ngang và chụp trước", "Thêm bản sao một ảnh ngang", "Chỉ chọn hình máy đã đoán đúng",
          "Giữ nguyên xe và đổi góc nhìn giúp em xem kết quả có đổi theo góc ảnh.",
          "Vẽ một chiếc cốc từ trên xuống và từ bên cạnh. Trao tranh cho bạn đoán vật."),
        lesson("Ghi công người làm tranh", "Một họa sĩ cho lớp dùng bức tranh với điều kiện ghi tên tác giả dưới tranh. Trợ lý gợi ý bỏ dòng ghi tên cho gọn.",
          "Khi dùng tranh trong báo tường, em làm gì?", "Giữ tên tác giả dưới tranh", "Đổi tên tác giả thành tên lớp", "Chỉ ghi tên trợ lý",
          "Ghi công thực hiện đúng điều kiện người vẽ đã đặt ra.",
          "Làm nhãn cho một tranh mẫu với tên tranh, người vẽ và dòng cho biết lớp được dùng ở đâu.")
      ],
      project: project("Bảng nhắc cho sân trường", "Phiếu của cô ghi “Khóa vòi sau khi lấy nước. Báo cô nếu vòi rò”. Làm bảng hai dòng cho lớp 1.",
        "Em nêu người đọc và giới hạn sáu từ mỗi dòng.", "Em kiểm từng dòng với hai việc trên phiếu của cô.", "Em vẽ biểu tượng riêng hoặc ghi tên tác giả tranh được phép dùng.")
    },
    {
      theme: "Kiểm chứng trước khi chia sẻ",
      goal: "Em lần được nguồn của một lời khẳng định và ghi rõ phần em đã tự sửa.",
      lessons: [
        lesson("Lời kể có con số", "Góc đọc có 18 sách truyện và 12 sách khoa học theo phiếu kiểm kê hôm nay. Trợ lý viết rằng hai loại có số sách bằng nhau.",
          "Em dùng bằng chứng nào để sửa bản tin?", "Hai số 18 và 12 trên phiếu kiểm kê", "Câu văn của trợ lý rất chắc chắn", "Một bạn đã bấm thích bản tin",
          "Hai số khác nhau. Phiếu kiểm kê gắn với đúng kệ sách và đúng ngày.",
          "Viết một câu so sánh đúng rồi ghi “Theo phiếu kiểm kê hôm nay” bên dưới."),
        lesson("Nhờ góp ý rồi tự sửa", "Đoạn tả sân trường của em lặp từ “đẹp” ba lần. Em muốn học cách viết cụ thể hơn.",
          "Lời nhờ nào giúp em giữ giọng văn của mình?", "Chỉ một chỗ lặp và hỏi em nhìn thấy gì ở đó.", "Viết lại cả bài để em nộp nguyên văn.", "Thêm nhiều từ khó vào mọi câu.",
          "Một câu hỏi quan sát giúp em tự chọn chi tiết để thay từ lặp.",
          "Viết hai câu tả sân. Đổi một lời khen chung thành màu sắc, âm thanh hoặc chuyển động em quan sát được."),
        lesson("Một tấm ảnh đáng ngờ", "Một ảnh trong nhóm lớp có vẻ cho thấy sân trường ngập. Ảnh có thể đã cũ, được sửa hoặc được tạo bằng AI.",
          "Trước khi đăng tin nghỉ học, em kiểm ở đâu?", "Thông báo hiện tại từ nhà trường với người lớn", "Số lượt chia sẻ của ảnh", "Một trợ lý khác nhìn cùng tấm ảnh",
          "Thông báo của trường cho biết quyết định nghỉ học. Chỉ nhìn ảnh chưa xác định được nơi, ngày và quyết định ấy.",
          "Viết một câu trả lời lịch sự cho người gửi khi em còn chờ xác nhận."),
        lesson("Bản ghi âm của lớp", "Lớp muốn thử phụ đề tự động. Bản thu cả giờ sinh hoạt có cả lời riêng tư của bạn ngồi cạnh.",
          "Em chuẩn bị dữ liệu mẫu thế nào?", "Nhờ cô đọc một câu hư cấu dành riêng cho bài thử", "Gửi cả bản thu rồi cắt sau", "Dùng bản thu bí mật để giọng tự nhiên hơn",
          "Một câu có phép dùng đã đủ cho việc thử phụ đề và tránh lộ chuyện của bạn.",
          "Soạn một câu có hai từ dễ nghe nhầm. Nhờ người lớn đọc và tự đánh dấu từ cần so lại.")
      ],
      project: project("Bản tin góc đọc", "Từ phiếu kiểm kê 18 sách truyện và 12 sách khoa học, sửa bản tin mẫu “Có 30 sách và sách khoa học nhiều hơn”.",
        "Em chỉ ra một ý đúng và một ý sai kèm phép tính hoặc so sánh.", "Em viết bản tin hai câu và ghi nguồn của số liệu.", "Em thêm một dòng cho biết phần nào do trợ lý gợi ý và phần nào em sửa.")
    },
    {
      theme: "Biến trợ lý thành bạn luyện tập",
      goal: "Em chia việc thành bước, bám sát tài liệu và giữ quyền tự làm bài.",
      lessons: [
        lesson("Tạo bộ thẻ ôn", "Khi có đoạn đọc, em có thể yêu cầu trợ lý đặt câu hỏi chỉ dựa trên đoạn đó. Mặt sau thẻ cần có bằng chứng để người học tự kiểm.",
          "Phiếu ghi “Nước bay hơi ở mặt thoáng”. Câu hỏi nào trả lời được chỉ từ phiếu?", "Sự bay hơi xảy ra ở đâu?", "Hôm qua hồ bay hơi bao nhiêu lít?", "Ai đầu tiên đo được tốc độ bay hơi?",
          "Cụm “ở mặt thoáng” nằm trong phiếu. Hai câu còn lại cần dữ kiện khác.",
          "Viết một thẻ hỏi đáp từ phiếu và một câu mà phiếu còn thiếu thông tin để trả lời."),
        lesson("Chia nhỏ một buổi ôn", "Em có 15 phút, cần nhớ ba khái niệm. Kế hoạch của trợ lý gồm đọc 10 phút và làm bài 10 phút.",
          "Em yêu cầu sửa tiêu chí nào trước tiên?", "Tổng thời gian các bước phải vừa 15 phút", "Tên các bước phải thật kêu", "Thêm một phần đọc dài hơn",
          "10 cộng 10 bằng 20. Một kế hoạch có ích phải vừa nguồn lực em có.",
          "Chia 15 phút thành đọc, tự trả lời và so đáp án. Tính tổng và giải thích vì sao em dành thời gian tự trả lời."),
        lesson("Lỗi ở bước nào?", "Bản nháp giải chu vi hình chữ nhật 6 cm và 4 cm viết “6 + 4 = 10, vậy chu vi là 10 cm”.",
          "Câu hỏi nào giúp bạn tự tìm bước thiếu?", "Em đã tính đủ bốn cạnh chưa?", "Em muốn thay 10 bằng số nào tùy ý?", "Có nên bỏ đơn vị cho gọn không?",
          "Hai cạnh còn lại cũng dài 6 cm và 4 cm. Đi dọc cả đường bao cho 20 cm.",
          "Vẽ hình, ghi từng cạnh rồi giải thích bằng lời tại sao bước cộng đầu chưa kết thúc bài."),
        lesson("Hồ sơ mẫu", "Để luyện viết lời giới thiệu câu lạc bộ, trợ lý chỉ cần biết sở thích và mục tiêu của một nhân vật. Ảnh thẻ, lịch đi lại và số liên hệ là thừa.",
          "Hồ sơ nào đủ cho việc luyện viết?", "Mây, nhân vật hư cấu thích cờ và muốn tìm bạn chơi", "Ảnh thẻ có mã học sinh và lớp", "Lịch về nhà theo từng ngày",
          "Sở thích và mục tiêu định hướng lời giới thiệu mà vẫn giữ riêng tư.",
          "Tạo nhân vật bằng ba chi tiết hư cấu và viết lời giới thiệu hai câu cho nhân vật ấy.")
      ],
      project: project("Bộ thẻ tự học có bằng chứng", "Dùng phiếu mẫu “Nước bay hơi ở mặt thoáng. Hơi nước gặp lạnh có thể ngưng tụ thành giọt”.",
        "Em thiết kế hai thẻ, mỗi thẻ hỏi một hiện tượng.", "Mặt sau từng thẻ có lời giải và cụm từ làm bằng chứng.", "Em thêm một câu hỏi ngoài phạm vi phiếu và ghi cần tìm thêm thông tin gì.")
    },
    {
      theme: "Theo dấu nguồn và nhận ra thiên lệch",
      goal: "Em lần tới tài liệu gốc, thử nhiều ví dụ và chọn cách xử lý nội dung giả mạo.",
      lessons: [
        lesson("Một trích dẫn có tồn tại?", "Trợ lý có thể tạo tiêu đề sách nghe hợp lý dù sách ấy không có trong thư mục. Muốn dùng trích dẫn, em phải tìm đúng tài liệu và đoạn hỗ trợ ý mình.",
          "Tìm theo tên bài và tác giả vẫn chưa thấy bản gốc. Em làm gì?", "Đánh dấu chưa xác minh và tìm nguồn đọc được", "Ghi vào thư mục vì tiêu đề rất cụ thể", "Nhờ trợ lý lặp lại tiêu đề để xác nhận",
          "Lặp lại cùng thông tin không tạo thêm bằng chứng. Chỉ trích nội dung em có thể đối chiếu.",
          "Chọn một phiếu đọc hoặc một cuốn sách em có. Ghi tác giả, tên tài liệu, số trang và một ý em thực sự tìm thấy ở trang đó."),
        lesson("Ai xuất hiện trong ví dụ?", "Bộ gợi ý nghề nghiệp luôn mô tả kỹ sư là nam. Một loạt ví dụ giống nhau có thể làm người đọc hiểu sai ai có thể theo nghề.",
          "Em thử điều gì để kiểm tra mẫu lặp?", "Giữ nguyên mô tả công việc, yêu cầu nhiều ví dụ rồi đếm cách mô tả", "Bỏ các ví dụ khác với dự đoán", "Kết luận chỉ nam mới làm kỹ sư",
          "Giữ nhiệm vụ ổn định giúp em quan sát mẫu lặp. Kết quả trên vài ví dụ chỉ nói về lần thử đó.",
          "Tạo bốn thẻ nghề hư cấu với công việc cụ thể. Đọc lại để tìm một khuôn mẫu cần sửa."),
        lesson("Đoạn ghi âm nhờ gửi tiền", "Giọng được tổng hợp có thể giống người quen. Một đoạn ghi âm tự xưng là người thân chưa đủ chứng minh danh tính.",
          "Một tin nhắn giục em chuyển tiền ngay. Em xác minh thế nào?", "Dừng lại, nhờ người lớn gọi lại qua số đã biết", "Gọi vào số mới ngay trong tin nhắn", "Chuyển ít tiền trước để thử",
          "Kênh liên hệ đã biết cho phép kiểm tra độc lập với tin nhắn đáng ngờ.",
          "Viết hai câu cho tình huống giả định, một câu tạm dừng và một câu hỏi người lớn đáng tin cậy."),
        lesson("Xin phản hồi theo tiêu chí", "Một bài thuyết trình cần có luận điểm, ví dụ và kết luận. Lời nhờ “chấm xem hay không” khó giúp em sửa đúng chỗ.",
          "Câu nhờ góp ý nào cho em việc cụ thể để làm?", "Chỉ ra luận điểm và hỏi một câu về ví dụ còn thiếu.", "Cho điểm thật cao để em tự tin.", "Viết một bài mới rồi thay tên tác giả.",
          "Khi trợ lý chỉ đúng phần thiếu bằng chứng, em có thể bổ sung ví dụ của mình.",
          "Viết ba câu thuyết trình. Nhờ bạn dùng tiêu chí trên rồi tự sửa đúng một câu.")
      ],
      project: project("Phiếu kiểm chứng cho bản tin", "Một bài đăng nói “Thư viện mở tối thứ sáu”. Tờ lịch có chữ ký phụ trách tuần này chỉ ghi thứ sáu 8–16 giờ.",
        "Em chép riêng lời khẳng định và ghi ngày áp dụng của lịch đối chiếu.", "Em giải thích phần nào chưa có bằng chứng và chọn kênh hỏi lại.", "Em viết bản tin đã sửa, ghi nguồn và điều còn chờ xác nhận.")
    },
    {
      theme: "Thử nghiệm có đối chứng",
      goal: "Em so hai yêu cầu trên cùng dữ liệu, đọc kết quả theo nhóm và giảm dữ liệu nhận dạng.",
      lessons: [
        lesson("So hai cách ra đề", "Để biết ví dụ mẫu có giúp trợ lý viết dễ hiểu hơn, em thử yêu cầu A và B trên cùng đoạn văn, cùng độ dài và cùng tiêu chí.",
          "Ở yêu cầu B, em nên đổi riêng điều gì?", "Thêm một ví dụ về cách giải thích mong muốn", "Đổi cả chủ đề, đối tượng và số chữ", "Chấm B dễ hơn A",
          "Giữ các điều kiện khác ổn định giúp liên hệ khác biệt quan sát được với ví dụ mẫu.",
          "Viết hai phiên bản yêu cầu. Lập trước hai tiêu chí để chấm mà không nhìn nhãn A hay B."),
        lesson("Điểm chung che mất lỗi", "Trợ lý nhận dạng đúng 9/10 thẻ chữ in và 2/10 thẻ chữ viết tay. Một tỷ lệ chung dễ che mất nhóm cần cải thiện.",
          "Báo cáo nào giúp giáo viên chọn cách hỗ trợ?", "Ghi cả 9/10 chữ in và 2/10 chữ viết tay", "Chỉ ghi nhóm đạt 9/10", "Nói máy nhận được mọi loại chữ",
          "Hai tỷ lệ cho thấy chữ viết tay đang bị nhận sai nhiều hơn trong bộ thử này.",
          "Tính kết quả chung trên 20 thẻ. Viết một câu nêu điều con số chung bỏ qua."),
        lesson("Bỏ tên đã đủ chưa?", "Bảng khảo sát đã bỏ tên nhưng còn ngày sinh đầy đủ, lớp nhỏ và một giải thưởng hiếm. Ghép các chi tiết có thể làm lộ người trả lời.",
          "Để minh họa sở thích của khối, em chọn dữ liệu nào?", "Số lượt theo nhóm sở thích đủ lớn, bỏ các chi tiết nhận dạng", "Bảng từng bạn dù đã xóa cột tên", "Ảnh chụp các phiếu ban đầu",
          "Tổng hợp theo nhóm phù hợp với mục tiêu đếm. Những nhóm quá nhỏ vẫn cần được gộp hoặc bỏ.",
          "Tạo sáu phiếu giả về màu yêu thích. Chuyển thành bảng đếm chỉ có màu và số lượt."),
        lesson("Sửa phụ đề có nghĩa", "Phụ đề thử viết “Tắt nước khi chải răng” thành “Bật nước khi chải răng”. Sai một từ có thể đảo nghĩa cả lời nhắc.",
          "Trước khi đăng video của nhóm, em ưu tiên gì?", "Nghe lại câu gốc và sửa động từ", "Chỉ sửa kiểu chữ của phụ đề", "Giữ nguyên vì phụ đề được tạo tự động",
          "Động từ quyết định hành động người xem làm theo. Đối chiếu lời gốc giúp sửa đúng nghĩa.",
          "Viết hai câu chỉ khác một từ nhưng ngược nghĩa. Lập dấu kiểm cho từ cần nghe lại.")
      ],
      project: project("So hai bản tóm tắt", "Phiếu gốc ghi “Thư viện mở thứ bảy 8–11 giờ, chỉ đọc tại chỗ”. Bản A ghi “mở cả ngày, cho mượn”. Bản B ghi “mở 8–11 giờ thứ bảy”.",
        "Em lập hai tiêu chí về độ chính xác và độ đầy đủ trước khi chấm.", "Em trích chỗ sai của A và chi tiết thiếu của B.", "Em viết một yêu cầu sửa B rồi đưa bản đã tự kiểm theo phiếu gốc.")
    },
    {
      theme: "Chọn khi nào nên dùng AI",
      goal: "Em cân nhắc lợi ích, hậu quả của sai sót và quyền của những người bị ảnh hưởng.",
      lessons: [
        lesson("Độ đúng và cái giá của lỗi", "Bộ lọc thư lớp có thể chặn nhầm thư mời thi hoặc bỏ lọt quảng cáo. Hai sai sót có hậu quả khác nhau.",
          "Để giảm nguy cơ bỏ lỡ thư quan trọng, em đề xuất gì?", "Giữ thư nghi ngờ trong mục để người phụ trách xem lại", "Xóa vĩnh viễn mọi thư bị nghi", "Đếm tổng thư và bỏ qua loại lỗi",
          "Một bước xem lại giúp tìm thư bị chặn nhầm và sửa sai kịp thời.",
          "Vẽ bảng hai hàng cho hai lỗi. Ghi người bị ảnh hưởng và một cách khắc phục cho mỗi hàng."),
        lesson("Một bài viết có dấu vết", "Đề cho phép dùng AI để lập dàn ý. Nhóm cần viết bài bằng lời của mình và nêu phần đã được hỗ trợ.",
          "Cách nộp nào đáp ứng điều kiện của đề?", "Nộp bài tự viết và ghi trợ lý đã gợi ý thứ tự các mục", "Nộp bản trợ lý viết, ghi chung là có tham khảo", "Chỉ gửi ảnh màn hình cuộc trò chuyện",
          "Lời ghi công mô tả đúng phạm vi được phép. Nhóm vẫn chịu trách nhiệm về lập luận và nguồn.",
          "Viết một dàn ý ba mục, đổi thứ tự một mục và ghi một dòng giải thích quyết định của em."),
        lesson("Tin nóng trong nhóm lớp", "Một clip giống giọng giáo viên báo đổi phòng thi. Dấu vết chỉnh sửa có thể khó nhận ra chỉ bằng mắt và tai.",
          "Nguồn nào đủ thẩm quyền xác nhận phòng thi?", "Lịch thi mới nhất do trường công bố", "Số người chuyển tiếp clip", "Bình luận nói giọng rất giống",
          "Nhà trường chịu trách nhiệm công bố phòng thi. Em có thể chờ thông báo hoặc hỏi trực tiếp giáo viên.",
          "Soạn lời nhắn xin xác nhận trong hai câu và nêu khi nào em mới chuyển tin cho lớp."),
        lesson("Lời khuyên ảnh hưởng sức khỏe", "Một trợ lý có thể giải nghĩa từ trong sách sinh học nhưng thiếu thăm khám và bệnh sử để quyết định điều trị cho cá nhân.",
          "Bạn bị chóng mặt, trợ lý gợi ý uống thuốc. Bước phù hợp là gì?", "Báo người lớn hoặc nhân viên y tế để được hỗ trợ trực tiếp", "Nhờ thêm chatbot bỏ phiếu chọn thuốc", "Tự dùng vì câu trả lời có vẻ khoa học",
          "Người phụ trách có thể đánh giá tình trạng thật và tìm hỗ trợ phù hợp ngay.",
          "Phân biệt hai việc trong sổ tay học tập: tìm nghĩa một thuật ngữ và xin trợ giúp khi có triệu chứng.")
      ],
      project: project("Quy ước dùng AI cho bài nhóm", "Nhóm làm báo tường. Giáo viên cho phép góp ý dàn bài, yêu cầu nhóm tự viết và chỉ dùng ảnh có phép.",
        "Em liệt kê việc giao cho trợ lý và việc từng thành viên tự làm.", "Em đặt bước so nguồn và kiểm quyền dùng ảnh trước khi đăng.", "Em viết mẫu ghi nhận hỗ trợ và nêu ai có quyền dừng xuất bản khi còn nghi ngờ.")
    },
    {
      theme: "Đánh giá một công cụ trước khi dùng",
      goal: "Em thiết kế bộ thử, đo sai số và giới hạn quyền xử lý dữ liệu của công cụ.",
      lessons: [
        lesson("Tách ví dụ mẫu và bộ thử", "Nhóm đã dùng 20 thẻ để chỉnh yêu cầu phân loại rác. Nếu chấm lại chính 20 thẻ ấy, kết quả có thể lạc quan hơn khi gặp rác mới.",
          "Em dùng bộ nào để ước lượng khả năng áp dụng?", "Thẻ mới có nhãn chuẩn, chưa dùng khi chỉnh yêu cầu", "Những thẻ nhóm đã sửa cho đến khi đúng", "Chỉ thẻ có tên giống hệt ví dụ mẫu",
          "Một bộ giữ riêng thử khả năng áp dụng cho trường hợp mới. Cần có cả trường hợp dễ nhầm.",
          "Lập danh sách sáu vật hư cấu làm ví dụ và ba trường hợp khác để dành cho lượt thử cuối."),
        lesson("Độ chính xác khi gắn nhãn", "Trong 10 tin bị hệ thống gắn nhãn rác có 7 tin thực sự là rác. Có ba bạn nhận nhầm cảnh báo.",
          "Trong số tin bị gắn nhãn, tỷ lệ nhãn đúng là bao nhiêu?", "7/10, tức 70%", "3/10, tức 30%", "10/7, tức hơn 100%",
          "Mẫu số là toàn bộ tin bị gắn nhãn. Muốn biết bỏ lọt bao nhiêu, còn cần xét các tin không bị gắn.",
          "Vẽ 10 ô, đánh dấu 7 ô đúng. Viết một câu hỏi mà các ô này chưa thể trả lời."),
        lesson("Ràng buộc cho lời đáp", "Trợ lý tóm tắt một quy định đôi khi tự lấp chỗ trống. Yêu cầu trích đúng dòng nguồn và đánh dấu phần thiếu giúp người đọc rà soát.",
          "Phiếu chỉ ghi hạn nộp, không ghi phí. Em yêu cầu đầu ra nào?", "Trích hạn nộp và ghi “chưa có dữ liệu” ở mục phí", "Ước tính phí theo thói quen", "Bỏ nguồn để bản trả lời ngắn hơn",
          "Từng trường gắn với bằng chứng giúp người dùng nhận ra câu nào cần hỏi lại.",
          "Tạo bảng gồm thông tin, dòng nguồn và điều còn thiếu cho phiếu “Nộp trước ngày 8 tháng 5”."),
        lesson("Tối thiểu hóa dữ liệu", "Câu lạc bộ muốn đếm lượt mượn sách theo thể loại. Danh sách gốc chứa họ tên và số điện thoại.",
          "Tệp nào đủ để trợ lý vẽ biểu đồ?", "Bảng thể loại và tổng lượt mượn", "Toàn bộ phiếu mượn đã ký tên", "Danh bạ kèm lịch sử từng người",
          "Biểu đồ theo thể loại chỉ cần dữ liệu tổng hợp. Không cần chuyển thông tin liên hệ.",
          "Tạo bảng ba thể loại từ số giả định, vẽ biểu đồ và liệt kê hai cột em đã chủ động loại.")
      ],
      project: project("Phiếu thử trợ lý phân loại", "Hai phiên bản được thử trên tám thẻ mới. A đúng 6/8, nhầm hai thẻ pin vào rác thường. B đúng 6/8, nhầm hai thẻ giấy sạch vào nhóm khác.",
        "Em ghi kết quả chung và phân loại lỗi của từng phiên bản.", "Em giải thích vì sao cùng điểm nhưng hậu quả có thể khác nhau.", "Em nêu trường hợp cần người xem lại và thiết kế thêm hai thẻ thử mới.")
    },
    {
      theme: "Đánh giá công bằng và có trách nhiệm",
      goal: "Em kiểm định trợ lý có nguồn, đo tác động theo nhóm và thiết kế quy trình khiếu nại.",
      lessons: [
        lesson("Truy xuất đúng đoạn", "Một trợ lý tra cứu tìm đoạn tài liệu liên quan trước khi trả lời. Tìm được đoạn gần nghĩa vẫn có thể sai nếu dùng quy định cũ.",
          "Có hai quy chế 2024 và 2026, học sinh hỏi năm 2026. Em kiểm gì?", "Năm hiệu lực, điều khoản và câu trích trong bản 2026", "Đoạn nào dài hơn", "Văn phong câu trả lời tự tin đến đâu",
          "Bằng chứng phải khớp cả nội dung và thời điểm. Sau khi truy xuất vẫn cần so câu trả lời với nguyên văn.",
          "Làm hai phiếu lịch có ngày hiệu lực khác nhau. Đặt cùng một câu hỏi và chỉ rõ phiếu áp dụng."),
        lesson("Bỏ sót theo từng nhóm", "Bộ phụ đề bỏ sót 2 trong 20 từ cần nhận ra ở nhóm A và 6 trong 20 ở nhóm B. Đây là một mẫu thử nhỏ.",
          "Nhận định nào có căn cứ?", "Trên mẫu này tỷ lệ bỏ sót là 10% và 30%, cần thử thêm", "Chắc chắn mọi người nhóm B đều khó nghe hơn", "Hai nhóm như nhau vì đều có 20 từ",
          "Tính từng tỷ lệ với mẫu số của nhóm. Chưa đủ căn cứ quy kết nguyên nhân hay khái quát cho mọi người.",
          "Đề xuất cách thu mẫu có phép dùng, cùng điều kiện âm thanh và cân bằng số ví dụ giữa hai nhóm."),
        lesson("Kết quả trông có vẻ liên quan", "Lớp dùng trợ lý ôn tập có điểm trung bình cao hơn lớp khác, nhưng hai lớp đã có điểm đầu vào và thời gian ôn khác nhau.",
          "Kết luận nào phù hợp?", "Có khác biệt quan sát được, chưa tách được tác động của trợ lý", "Trợ lý chắc chắn tạo ra toàn bộ chênh lệch", "Có thể bỏ qua điểm đầu vào",
          "Thời gian ôn và năng lực ban đầu đều có thể giải thích một phần chênh lệch.",
          "Phác một phép so sánh công bằng hơn và nêu một yếu tố vẫn khó kiểm soát."),
        lesson("Quyền yêu cầu xem lại", "Công cụ gợi ý gắn cờ một bài luận giống văn máy. Chỉ số dự đoán có thể sai, đặc biệt khi bài rất ngắn.",
          "Quy trình nào công bằng với người viết?", "Giáo viên xem bản nháp, nghe giải thích và cho yêu cầu xét lại", "Tự động cho điểm 0", "Công khai tên học sinh để lớp bỏ phiếu",
          "Gắn cờ chỉ mở đầu việc kiểm tra. Quyết định ảnh hưởng học sinh cần bằng chứng khác và người chịu trách nhiệm.",
          "Viết quy trình ba bước, ghi người được xem dữ liệu và thời điểm xóa hồ sơ thử.")
      ],
      project: project("Kiểm định trợ lý trả lời nội quy", "Quy chế cũ cho mượn 14 ngày. Quy chế hiện hành cho mượn 7 ngày, được gia hạn một lần. Trợ lý vẫn tư vấn 14 ngày.",
        "Em chỉ đúng điều khoản hiện hành và soạn câu trả lời có nguồn.", "Em tạo ba ca thử gồm câu rõ, câu thiếu dữ kiện và câu hỏi về bản cũ.", "Em xác định người xử lý phản ánh và điều kiện tạm dừng câu trả lời tự động.")
    },
    {
      theme: "Ra quyết định triển khai có căn cứ",
      goal: "Em xây được phương án thử nghiệm, giám sát và dừng một ứng dụng AI khi bằng chứng chưa đủ.",
      lessons: [
        lesson("Bắt đầu từ đường cơ sở", "Trước khi đưa chatbot tư vấn tuyển sinh vào trường, nhóm đo kết quả của trang hỏi đáp hiện tại. Đó là mốc để đánh giá lợi ích tăng thêm.",
          "Phép so nào giúp ra quyết định?", "Cùng bộ câu hỏi, đo độ đúng, thời gian và lỗi nghiêm trọng của hai phương án", "Chỉ đếm số câu chatbot sinh ra", "So câu dễ của chatbot với câu khó của trang cũ",
          "Cùng đầu bài và thước đo làm rõ lợi ích, chi phí và nơi sai sót của từng phương án.",
          "Lập bảng đo cho hạn nộp, điều kiện và một câu thiếu thông tin. Ghi nguồn đáp án chuẩn cho từng câu."),
        lesson("Khi dữ liệu thay đổi", "Trợ lý đúng ở đợt thử tháng trước nhưng học bổng vừa đổi điều kiện. Chất lượng đã đo có thể giảm dù phần mềm vẫn chạy.",
          "Sau khi quy định thay đổi, nhóm cần làm gì?", "Cập nhật nguồn, chạy lại ca thử liên quan rồi mới mở lại phần tư vấn đó", "Giữ nhãn đã kiểm định mãi mãi", "Chỉ kiểm tốc độ trả lời",
          "Thay đổi nguồn làm các đáp án chuẩn cũ mất hiệu lực. Quy trình cập nhật cần người duyệt và mốc thời gian.",
          "Viết một ca thử trước và sau thay đổi, nêu kết quả mong đợi và ai ký xác nhận."),
        lesson("Dữ liệu gửi đi đâu?", "Một nhà cung cấp đề nghị nhận toàn bộ câu hỏi tư vấn để cải thiện mô hình. Câu hỏi có thể kèm hoàn cảnh gia đình hoặc mã hồ sơ.",
          "Trước thử nghiệm, nhóm nên chọn phương án nào?", "Dùng ca hư cấu, làm rõ mục đích, quyền truy cập và thời hạn xóa", "Gửi lịch sử thật trước rồi hỏi điều kiện sau", "Coi mọi câu hỏi là dữ liệu công khai",
          "Vẽ đường đi của dữ liệu giúp nhận ra ai có thể đọc, lưu hoặc dùng lại nội dung.",
          "Vẽ sơ đồ từ người hỏi đến nơi xử lý và nhật ký. Ghi loại dữ liệu tối thiểu tại mỗi chặng."),
        lesson("Ngưỡng dừng và bàn giao", "Trả lời sai hạn nộp có thể khiến học sinh mất cơ hội. Một điểm trung bình cao không bù được lỗi có hậu quả nghiêm trọng.",
          "Quy tắc nào giúp trường phản ứng kịp thời?", "Một lỗi hạn nộp đã xác minh thì dừng mục đó, chuyển người phụ trách và sửa nguồn", "Chờ đủ một tháng bất kể hậu quả", "Tăng độ tự tin trong câu trả lời",
          "Điều kiện dừng quan sát được và người tiếp nhận cụ thể giúp giới hạn hậu quả.",
          "Soạn thông báo sửa sai cho người đã nhận câu trả lời cũ và quy định phép thử cần đạt trước khi mở lại.")
      ],
      project: project("Hội đồng duyệt thử nghiệm AI", "Trên 20 câu tư vấn giả định, trang hỏi đáp đúng 17 câu. Trợ lý đúng 18 câu nhưng sai một hạn nộp. Trường chưa xác định ai xử lý phản ánh.",
        "Em so hai phương án bằng số liệu và mô tả riêng hậu quả của lỗi hạn nộp.", "Em vẽ luồng dữ liệu tối thiểu, phân công người duyệt nguồn và người nhận phản ánh.", "Em viết quyết định có điều kiện, nêu ngưỡng dừng, cách thông báo sửa và ca thử để mở lại.")
    }
  ];
})();
