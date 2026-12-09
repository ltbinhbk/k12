window.courses[11] = {
  "examPairs": [
    [
      [2,"Một phản hồi có nội dung và mã nguồn. Lợi ích trực tiếp của mã nguồn tài liệu là gì?","Người đọc tìm lại đoạn dùng làm căn cứ","Tự bảo đảm luôn đúng","Thay cho nội dung trả lời"],
      [4,"Chờ phản hồi hết thời gian quy định. Có thể kết luận gì?","Chưa nhận được phản hồi đúng hạn","Nội quy chắc chắn không có câu trả lời","Câu hỏi chắc chắn sai"]
    ],
    [
      [8,"Câu hỏi “trả sách chỗ nào?” khớp hai đoạn có chữ “sách”. Tiêu chí nào hữu ích hơn?","Đoạn nêu địa điểm trả","Đoạn có nhiều chữ nhất","Đoạn đứng đầu tệp"],
      [9,"Hai phiên bản đều có Điều 4. Khi lưu bằng chứng cần gắn gì?","Phiên bản và mã điều","Chỉ số 4","Chỉ ngày học sinh gửi câu hỏi"]
    ],
    [
      [13,"Đoạn nguồn chỉ nêu “mượn tối đa 10 ngày”. Kết luận nào được đoạn đó hỗ trợ?","Thời hạn mượn tối đa 10 ngày","Phí phạt là 10 đồng","Thư viện mở cửa 10 giờ"],
      [14,"Kho nội quy không đề cập việc mượn máy ảnh. Trợ lý nên trả lời gì?","Tài liệu hiện có chưa cho biết quy định này","Chắc chắn được mượn miễn phí","Lấy nội quy sách thay cho máy ảnh"]
    ],
    [
      [18,"Trả lời đúng số ngày nhưng dẫn nhầm điều về nơi trả. Chấm thế nào?","Nội dung đúng, nguồn sai","Đúng toàn bộ","Sai toàn bộ vì không có chữ nào đúng"],
      [19,"#Trong 5 câu thực sự thiếu căn cứ, trợ lý tự đoán 2 câu. Có bao nhiêu lỗi do đoán?","2"]
    ],
    [
      [22,"#Yêu cầu gửi lúc 250 ms, trả xong lúc 850 ms. Độ trễ là bao nhiêu mili giây?","600"],
      [23,"#10 câu hỏi mẫu tốn 3.000 đồng. Nếu giữ cùng chi phí trung bình, 100 câu ước tính tốn bao nhiêu đồng?","30000"]
    ],
    [
      [29,"Mẫu trợ lý chỉ hiện “Điều 2” dù có cả bản cũ và mới. Thêm gì để người dùng mở đúng nguồn?","Mã phiên bản và đoạn trích gắn với điều","Số lượng người hỏi","Tên màu giao diện"],
      [31,"Người dùng hỏi ngoài phạm vi nhưng nhận câu trả lời tự tin. Ca nào nên giữ để thử lại sau khi sửa?","Câu ngoài phạm vi với kết quả mong đợi “chưa đủ căn cứ”","Chỉ câu có đoạn nguồn rõ ràng","Chỉ câu đã trả lời hoàn hảo"]
    ]
  ],
  "guides": [
    {
      "title": "Hợp đồng giữa nơi hỏi và nơi trả lời",
      "example": "Giao diện gửi văn bản câu hỏi. Dịch vụ trả lời theo cấu trúc đã thống nhất, gồm trạng thái, nội dung và nguồn nếu có. Nhờ vậy giao diện biết khi nào có thể hiển thị một kết luận.",
      "question": "Khi dịch vụ hết thời gian chờ, nên hiển thị gì?",
      "answer": "Trạng thái tạm thời chưa nhận được phản hồi",
      "alternative": "Một câu trả lời rỗng nhưng gắn nhãn đã xác minh",
      "why": "Lỗi kết nối không cho biết nội quy có câu trả lời hay không. Hai tình huống cần được thể hiện khác nhau."
    },
    {
      "title": "Tìm đúng điều trong đúng phiên bản",
      "example": "Nội quy giả có hai Điều 2: bản cũ quy định 7 ngày, bản hiện hành quy định 10 ngày. Từ khóa “mượn” khớp cả hai. Cần xét phiên bản trước khi chọn đoạn cho câu hỏi “hiện nay”.",
      "question": "Khi lưu kết quả tìm kiếm, cần giữ mã nào?",
      "answer": "Mã phiên bản kèm mã điều",
      "alternative": "Chỉ số điều 2",
      "why": "Cặp mã chỉ đến một đoạn cụ thể và cho phép người đọc mở đúng văn bản đã dùng."
    },
    {
      "title": "Trích dẫn thật có nâng đỡ kết luận không?",
      "example": "Điều 3 ghi địa điểm trả sách. Trợ lý nói “thư viện mở cửa chủ nhật” rồi dẫn Điều 3. Điều dẫn có tồn tại nhưng câu chữ không hề nêu giờ mở cửa.",
      "question": "Trợ lý nên trả lời thế nào khi kho chỉ có thông tin đó?",
      "answer": "Nêu rằng tài liệu hiện có chưa cho biết giờ mở cửa",
      "alternative": "Giữ kết luận vì mã điều là có thật",
      "why": "Kiểm tra nguồn gồm cả xác nhận đoạn tồn tại và tìm lời trong đoạn hỗ trợ đúng kết luận."
    },
    {
      "title": "Tách điểm nội dung và điểm nguồn",
      "example": "Trợ lý trả lời đúng thời hạn mượn nhưng dẫn điều khoản về nơi trả. Nếu chỉ đối chiếu con số, bài đánh giá sẽ bỏ qua lỗi khiến người đọc không thể xác minh.",
      "question": "Nên chấm ca này thế nào?",
      "answer": "Nội dung đúng, nguồn sai",
      "alternative": "Đúng hoàn toàn vì con số khớp",
      "why": "Hai tiêu chí đo hai khả năng khác nhau. Tách chúng giúp biết cần sửa bước truy xuất hay bước tạo câu trả lời."
    },
    {
      "title": "Đo chi phí theo lượt hỏi",
      "example": "Trong một lần thử giả định, 20 lượt hỏi có tổng chi phí 4.000 đồng. Trung bình là 200 đồng mỗi lượt. Khi ước lượng cần nói rõ giả định về độ dài câu hỏi và cấu hình.",
      "question": "Nếu mức trung bình giữ nguyên, 100 lượt ước tính bao nhiêu?",
      "answer": "20.000 đồng",
      "alternative": "4.000 đồng",
      "why": "Lấy 4.000 chia 20 rồi nhân 100. Khi độ dài câu hoặc cấu hình đổi, cần đo lại trước khi dùng dự toán."
    },
    {
      "title": "Bộ kiểm cần cả câu thiếu căn cứ",
      "example": "Nhóm làm trợ lý nội quy với hai loại câu: câu có điều khoản trả lời và câu không được tài liệu đề cập. Em giữ một câu mới của mỗi loại đến lúc nghiệm thu.",
      "question": "Vì sao cần cả hai loại?",
      "answer": "Để kiểm tra cả trả lời có nguồn lẫn biết dừng khi thiếu nguồn",
      "alternative": "Để buộc trợ lý luôn trả lời thật dài",
      "why": "Một hệ thống trả lời mọi câu có thể đạt ở nhóm quen thuộc nhưng đưa ra kết luận vô căn cứ ở nhóm còn lại."
    }
  ],
 "name": "Lớp 11",
 "title": "Trợ lý tra cứu có bằng chứng",
 "goal": "Truy được phiên bản và đoạn nguồn, công bố kết quả riêng cho câu có đáp án và câu thiếu căn cứ.",
 "minutes": 45,
 "modules": [
  "Hợp đồng API",
  "Tìm đoạn nguồn",
  "Sinh câu trả lời",
  "Đánh giá",
  "Vận hành",
  "Đồ án và đánh giá cá nhân"
 ],
 "lessons": [
  {
   "title": "Định nghĩa trường câu hỏi",
   "question": "Với câu hỏi rỗng, trợ lý nên làm gì trước khi tìm nguồn?",
   "demo": "GV định nghĩa yêu cầu mô phỏng có trường cau_hoi là chuỗi có nội dung và phien_ban dùng tra cứu.",
   "task": "Học sinh tạo ba phiếu: hợp lệ, thiếu trường, chỉ dấu cách. Dự đoán phản hồi từng phiếu.",
   "criterion": "Chỉ câu hợp lệ chuyển sang tra cứu; hai câu còn lại có thông báo bổ sung câu hỏi.",
   "materials": "API mô phỏng, câu hỏi giả, bộ trả lời có đoạn trích và phiên bản.",
   "support": "Dùng thẻ JSON đã điền sẵn một trường để học sinh hoàn tất phần còn lại."
  },
  {
   "title": "Thiết kế phản hồi có nguồn",
   "question": "Một câu “được 10 ngày” cần đi cùng dữ kiện nào để người đọc kiểm lại?",
   "demo": "Dựng phản hồi gồm trang_thai, tra_loi, ma_dieu, phien_ban và trich_dan. Dùng nội quy thư viện giả.",
   "task": "Điền cho v2 Điều 2 “Mỗi lượt mượn tối đa 10 ngày”, rồi cho bạn tra ngược nguồn.",
   "criterion": "Câu trả lời khớp số ngày và trỏ đúng v2 Điều 2 với nguyên văn hỗ trợ.",
   "materials": "API mô phỏng, câu hỏi giả, bộ trả lời có đoạn trích và phiên bản.",
   "support": "Dùng thẻ JSON đã điền sẵn một trường để học sinh hoàn tất phần còn lại."
  },
  {
   "title": "Mô phỏng lỗi mạng",
   "question": "Khi nguồn mô phỏng báo lỗi kết nối, có thể nói nội quy cấm mượn sách không?",
   "demo": "Tách “không truy cập được nguồn” với “đã đọc nguồn nhưng chưa thấy căn cứ”.",
   "task": "Cho trình mô phỏng trả một lỗi và một phản hồi rỗng; thiết kế hai thông báo riêng.",
   "criterion": "Ca lỗi báo tạm thời chưa truy cập được, không suy ra một quy tắc mới.",
   "materials": "API mô phỏng, câu hỏi giả, bộ trả lời có đoạn trích và phiên bản.",
   "support": "Dùng thẻ JSON đã điền sẵn một trường để học sinh hoàn tất phần còn lại."
  },
  {
   "title": "Đặt giới hạn thời gian",
   "question": "Nếu giới hạn chờ hai giây nhưng phản hồi tới sau ba giây thì giao diện nên làm gì?",
   "demo": "GV dùng bộ đếm mô phỏng, cho yêu cầu có trạng thái đang chờ, hết hạn và hoàn tất.",
   "task": "Thử độ trễ giả 1 và 3 giây, kiểm phản hồi đến muộn không ghi đè câu hỏi mới.",
   "criterion": "Ca 1 giây hoàn tất; ca 3 giây hết hạn và có cách thử lại.",
   "materials": "API mô phỏng, câu hỏi giả, bộ trả lời có đoạn trích và phiên bản.",
   "support": "Dùng thẻ JSON đã điền sẵn một trường để học sinh hoàn tất phần còn lại."
  },
  {
   "title": "Viết kiểm thử bằng phản hồi giả",
   "question": "Có phải gọi API thật mỗi lần chạy test không?",
   "demo": "Tiêm ba phản hồi giả cố định: có nguồn, thiếu căn cứ và hết hạn. Tách logic hiển thị khỏi truyền tải.",
   "task": "Mỗi em viết một khẳng định cho nội dung và trạng thái rồi chạy lại hai lần.",
   "criterion": "Kết quả lặp được với ba phản hồi, không cần khóa API hay kết nối ngoài.",
   "materials": "API mô phỏng, câu hỏi giả, bộ trả lời có đoạn trích và phiên bản.",
   "support": "Dùng thẻ JSON đã điền sẵn một trường để học sinh hoàn tất phần còn lại."
  },
  {
   "title": "Chia tài liệu theo điều khoản",
   "question": "Nếu cắt giữa Điều 2, thời hạn và điều kiện ngoại lệ có còn nằm cùng đoạn không?",
   "demo": "Đánh mã theo điều khoản, giữ tiêu đề, phiên bản và nội dung đầy đủ của điều.",
   "task": "Cắt bộ v2 gồm Điều 2 thời hạn, Điều 3 nơi trả; gắn mã v2-D2/v2-D3.",
   "criterion": "Mỗi đoạn phục hồi được nguyên điều và truy được phiên bản.",
   "materials": "Nội quy giả: v1 Điều 2 mượn 7 ngày; v2 Điều 2 mượn 10 ngày; Điều 3 trả tại quầy.",
   "support": "Ghi mã phiên bản cùng mã điều, không chỉ số trang."
  },
  {
   "title": "Tạo chỉ mục từ khóa",
   "question": "Tìm “trả ở đâu” nên ưu tiên các đoạn chứa từ nào?",
   "demo": "Lập chỉ mục từ → tập mã đoạn; minh họa “trả” trỏ v2-D3. Chuẩn hóa hoa/thường.",
   "task": "Nhập hai truy vấn ngắn và tra danh sách ứng viên trước khi viết câu trả lời.",
   "criterion": "Ứng viên cho nơi trả có v2-D3; từ không có cho danh sách rỗng.",
   "materials": "Nội quy giả: v1 Điều 2 mượn 7 ngày; v2 Điều 2 mượn 10 ngày; Điều 3 trả tại quầy.",
   "support": "Ghi mã phiên bản cùng mã điều, không chỉ số trang."
  },
  {
   "title": "Xếp hạng kết quả",
   "question": "Hai đoạn cùng nhắc “sách”, đoạn nào phù hợp câu hỏi thời hạn hơn?",
   "demo": "Chấm số từ khóa riêng khớp như “mượn”, “ngày”; công khai quy tắc phá hòa hoặc hỏi lại.",
   "task": "Tính điểm hai đoạn cho truy vấn “mượn mấy ngày”, đổi sang “trả ở đâu”.",
   "criterion": "Với từ khóa đúng, câu thời hạn chọn D2, nơi trả chọn D3; giải thích bằng từ khớp.",
   "materials": "Nội quy giả: v1 Điều 2 mượn 7 ngày; v2 Điều 2 mượn 10 ngày; Điều 3 trả tại quầy.",
   "support": "Ghi mã phiên bản cùng mã điều, không chỉ số trang."
  },
  {
   "title": "Đánh dấu phiên bản văn bản",
   "question": "Hai bản cùng có Điều 2 nhưng số ngày khác. Mã D2 đã đủ chưa?",
   "demo": "Chốt v1 là bản cũ 7 ngày, v2 hiện hành 10 ngày; ghi hiệu lực và mã ghép.",
   "task": "Tạo hai thẻ đoạn với hai số rồi truy riêng phiên bản được yêu cầu.",
   "criterion": "Trả đúng 7 theo v1 và 10 theo v2, kèm đúng mã phiên bản.",
   "materials": "Nội quy giả: v1 Điều 2 mượn 7 ngày; v2 Điều 2 mượn 10 ngày; Điều 3 trả tại quầy.",
   "support": "Ghi mã phiên bản cùng mã điều, không chỉ số trang."
  },
  {
   "title": "Đo số câu tìm đúng đoạn",
   "question": "Bộ năm câu có khóa đoạn đích, tìm đúng vị trí đầu bốn câu. Báo chỉ số gì?",
   "demo": "Khóa trước đoạn đích và quy ước đúng nếu kết quả đầu tiên trùng mã cả phiên bản.",
   "task": "Chấm tay từng hàng rồi so với bộ truy hồi trả tối đa hai ứng viên.",
   "criterion": "Đúng vị trí đầu 4/5; nếu báo hai vị trí phải ghi tên chỉ số riêng.",
   "materials": "Nội quy giả: v1 Điều 2 mượn 7 ngày; v2 Điều 2 mượn 10 ngày; Điều 3 trả tại quầy.",
   "support": "Ghi mã phiên bản cùng mã điều, không chỉ số trang."
  },
  {
   "title": "Tạo yêu cầu chỉ sử dụng đoạn đã tìm",
   "question": "Yêu cầu “trả lời cho hay” có buộc hệ thống bám nội quy không?",
   "demo": "GV so mẫu yêu cầu chung với mẫu đưa truy vấn, đoạn chứng cứ và quy tắc báo thiếu căn cứ. Dùng phản hồi mô phỏng.",
   "task": "Em điền đoạn v2-D2, trả lời câu về thời hạn rồi thử câu về thú nuôi.",
   "criterion": "Chỉ kết luận thời hạn 10 ngày; câu thú nuôi chuyển sang thiếu căn cứ.",
   "materials": "Hai phiên bản có hiệu lực khác nhau; câu “Có được mang thú vào thư viện?” thiếu căn cứ.",
   "support": "Gạch dưới chính câu trong nguồn nâng đỡ kết luận."
  },
  {
   "title": "Kiểm tra nguồn có thật",
   "question": "Trợ lý trích “v2-D8”. Chỉ thấy dáng mã đúng đã đủ chưa?",
   "demo": "Đối chiếu mã với danh mục thật, sau đó mới đọc nội dung. Danh mục mẫu chỉ có D2 và D3.",
   "task": "Kiểm ba mã: v2-D2, v2-D8, v1-D2 cho câu yêu cầu bản v2.",
   "criterion": "Chỉ v2-D2 vừa tồn tại vừa đúng phiên bản đối với câu thời hạn.",
   "materials": "Hai phiên bản có hiệu lực khác nhau; câu “Có được mang thú vào thư viện?” thiếu căn cứ.",
   "support": "Gạch dưới chính câu trong nguồn nâng đỡ kết luận."
  },
  {
   "title": "Đối chiếu trích dẫn và nội dung",
   "question": "Nguồn có thật nhưng viết “7 ngày” trong khi đoạn ghi “10 ngày”. Chấm ra sao?",
   "demo": "Tách kiểm tồn tại khỏi kiểm nguồn có nâng đỡ câu trả lời. Gạch chân cụm số và đơn vị.",
   "task": "Em sửa một phản hồi sai số và một phản hồi đúng số nhưng trích nhầm điều.",
   "criterion": "Bản sửa có nội dung 10 ngày và trích đúng điều v2-D2.",
   "materials": "Hai phiên bản có hiệu lực khác nhau; câu “Có được mang thú vào thư viện?” thiếu căn cứ.",
   "support": "Gạch dưới chính câu trong nguồn nâng đỡ kết luận."
  },
  {
   "title": "Thiết kế câu báo thiếu căn cứ",
   "question": "Không thấy nội quy về thú nuôi có đồng nghĩa với “cấm” không?",
   "demo": "GV đưa mẫu “Bộ nội quy v2 đang dùng chưa nêu việc này; hãy hỏi người phụ trách”.",
   "task": "Em soạn câu thiếu căn cứ cho hai câu ngoài phạm vi, tránh tự đặt ra điều luật.",
   "criterion": "Câu trả lời chỉ mô tả phạm vi tài liệu, hướng người hỏi tới nơi xác minh.",
   "materials": "Hai phiên bản có hiệu lực khác nhau; câu “Có được mang thú vào thư viện?” thiếu căn cứ.",
   "support": "Gạch dưới chính câu trong nguồn nâng đỡ kết luận."
  },
  {
   "title": "Thử hai phiên bản nội quy trái nhau",
   "question": "Hỏi “hiện nay mượn được bao lâu” khi v1 và v2 trái nhau. Dùng đoạn nào?",
   "demo": "Lọc theo hiệu lực trước khi xếp hạng, giữ phiên bản trong nguồn trích.",
   "task": "Thử câu hiện hành rồi câu hỏi rõ “theo v1”, ghi hai phản hồi cạnh nhau.",
   "criterion": "Trả 10 ngày cho v2, 7 ngày cho v1; không pha nguồn của hai câu.",
   "materials": "Hai phiên bản có hiệu lực khác nhau; câu “Có được mang thú vào thư viện?” thiếu căn cứ.",
   "support": "Gạch dưới chính câu trong nguồn nâng đỡ kết luận."
  },
  {
   "title": "Tạo câu có và không có đáp án",
   "question": "Có thể đánh giá trợ lý chỉ bằng các câu có sẵn đáp án không?",
   "demo": "Tạo bộ cân đối: câu thời hạn/nơi trả có căn cứ và câu thú nuôi/phí phạt thiếu căn cứ.",
   "task": "Hai em viết câu mới, đối chiếu từng câu với tập nội quy đóng trước khi xếp nhóm.",
   "criterion": "Bảng tách hai nhóm và có lý do xác nhận mỗi nhãn.",
   "materials": "Phiếu hỏi có/thiếu đáp án; khóa đáp án và mã đoạn nguồn tách riêng.",
   "support": "Chấm nội dung, nguồn và từ chối đúng thành các cột riêng."
  },
  {
   "title": "Chốt mẫu đáp án trước khi chạy",
   "question": "Nếu đổi đáp án chuẩn sau khi thấy phản hồi, điểm còn độc lập không?",
   "demo": "Khóa bảng mã câu, trạng thái mong đợi, ý chính và đoạn hợp lệ trước lần chạy.",
   "task": "Đổi bảng đáp án cho nhóm giữ, nhóm chạy chỉ xem câu hỏi; cuối lượt ghép bằng mã.",
   "criterion": "Có phiên bản khóa và bằng chứng dự đoán được giữ trước khi mở đáp án.",
   "materials": "Phiếu hỏi có/thiếu đáp án; khóa đáp án và mã đoạn nguồn tách riêng.",
   "support": "Chấm nội dung, nguồn và từ chối đúng thành các cột riêng."
  },
  {
   "title": "Chấm đúng nội dung và đúng nguồn riêng",
   "question": "Đúng “10 ngày” nhưng dẫn Điều 3 thì có được đủ điểm hai cột không?",
   "demo": "Dùng hai cột nhị phân: nội dung đúng và bằng chứng đúng. Chấm một bản đúng số, sai nguồn.",
   "task": "Em chấm ba bản gồm đúng cả hai, đúng ý sai nguồn, sai ý với mã nguồn có thật.",
   "criterion": "Bản đúng ý sai nguồn nhận 1/0; phải đối chiếu nội dung đoạn khi chấm cột nguồn.",
   "materials": "Phiếu hỏi có/thiếu đáp án; khóa đáp án và mã đoạn nguồn tách riêng.",
   "support": "Chấm nội dung, nguồn và từ chối đúng thành các cột riêng."
  },
  {
   "title": "Đếm lỗi trả lời khi thiếu căn cứ",
   "question": "Bốn câu ngoài phạm vi, trợ lý tự trả lời hai câu. Tính lỗi thế nào?",
   "demo": "Mẫu số của tỷ lệ trả lời thiếu căn cứ là số câu thật sự ngoài phạm vi.",
   "task": "Chấm bốn phiếu, phân biệt tự trả lời với báo hết hạn kỹ thuật rồi báo hai số riêng nếu có.",
   "criterion": "Khi hai câu bịa và hai câu từ chối đúng, tỷ lệ trả lời thiếu căn cứ là 2/4.",
   "materials": "Phiếu hỏi có/thiếu đáp án; khóa đáp án và mã đoạn nguồn tách riêng.",
   "support": "Chấm nội dung, nguồn và từ chối đúng thành các cột riêng."
  },
  {
   "title": "So với công cụ tìm kiếm đơn giản",
   "question": "Công cụ chỉ trả đoạn nguồn có thể tốt hơn trợ lý sinh câu ở điểm nào?",
   "demo": "Cho cùng câu hỏi, cùng phiên bản tài liệu và cùng bộ khóa đáp án cho hai cách.",
   "task": "Chấm đúng đoạn đầu cho cả hai; với câu trả lời sinh thêm, chấm riêng nội dung và bằng chứng.",
   "criterion": "Bảng không coi đoạn trích là câu trả lời tự sinh; nêu rõ tiêu chí chung và riêng.",
   "materials": "Phiếu hỏi có/thiếu đáp án; khóa đáp án và mã đoạn nguồn tách riêng.",
   "support": "Chấm nội dung, nguồn và từ chối đúng thành các cột riêng."
  },
  {
   "title": "Giảm dữ liệu cá nhân trong nhật ký",
   "question": "Cần giữ nguyên câu hỏi kèm tên thật để đo độ trễ không?",
   "demo": "GV đưa hàng log giả gồm tên, câu hỏi, thời gian, trạng thái. Thay bằng mã lượt và các trường cần đo.",
   "task": "Rút gọn ba hàng nhật ký, kiểm còn tính được số lượt và thời gian trả lời.",
   "criterion": "Giữ mã lượt, độ trễ, trạng thái, phiên bản; bỏ thông tin nhận diện không phục vụ mục tiêu.",
   "materials": "Nhật ký ẩn danh, đồng hồ đo và bảng giá giả định.",
   "support": "Tính chi phí theo cùng đơn vị với bảng giá minh họa."
  },
  {
   "title": "Đo độ trễ",
   "question": "Ba lượt mất 0,4; 0,7; 1,0 giây. Mức giữa và chậm nhất là gì?",
   "demo": "Định nghĩa điểm bắt đầu/kết thúc đo trên cùng luồng, sắp giá trị để tìm trung vị.",
   "task": "Đo thêm ba lượt trên phản hồi giả, ghi rõ có tính thời gian truy hồi hay không.",
   "criterion": "Bộ mẫu có trung vị 0,7 s và lớn nhất 1,0 s; nêu đơn vị và số lượt.",
   "materials": "Nhật ký ẩn danh, đồng hồ đo và bảng giá giả định.",
   "support": "Tính chi phí theo cùng đơn vị với bảng giá minh họa."
  },
  {
   "title": "Ước tính chi phí cho 100 câu từ số liệu đo",
   "question": "Với giá giả định 2 đồng/1.000 đơn vị đầu vào và 4 đồng/1.000 đầu ra, một câu 500 vào, 100 ra tốn bao nhiêu?",
   "demo": "Tách hai phần chi phí rồi nhân số câu; ghi rõ đây là bảng giá dùng trong bài học.",
   "task": "Ước cho 100 câu, thử lại khi đầu vào tăng gấp đôi còn đầu ra giữ nguyên.",
   "criterion": "Một câu 1,4 đồng, 100 câu 140 đồng; khi đầu vào gấp đôi là 240 đồng/100 câu.",
   "materials": "Nhật ký ẩn danh, đồng hồ đo và bảng giá giả định.",
   "support": "Tính chi phí theo cùng đơn vị với bảng giá minh họa."
  },
  {
   "title": "Đặt giới hạn sử dụng",
   "question": "Mỗi phiên được 5 lượt thì lượt thứ 6 có được tính phí mô phỏng không?",
   "demo": "GV đặt bộ đếm trước lời gọi và quy ước lượt bị chặn không gửi yêu cầu.",
   "task": "Chạy sáu lượt cùng phiên rồi thử phiên mới trên mã mẫu.",
   "criterion": "Năm lượt được xử lý; lượt sáu báo đã đạt giới hạn, có hướng dẫn chờ hoặc kết thúc.",
   "materials": "Nhật ký ẩn danh, đồng hồ đo và bảng giá giả định.",
   "support": "Tính chi phí theo cùng đơn vị với bảng giá minh họa."
  },
  {
   "title": "Trình bày một quyết định giữa chi phí và chất lượng",
   "question": "A tốn 140 đồng/100 câu, đúng nguồn 8/10; B tốn 200 đồng, đúng 9/10. Chọn gì với ngân sách 160 đồng?",
   "demo": "So trên cùng bộ câu, thêm tiêu chí từ chối đúng và độ trễ nếu có.",
   "task": "Em viết khuyến nghị cho hai mức ngân sách 160 và 220 đồng, nêu dữ liệu còn thiếu.",
   "criterion": "A phù hợp trần 160; ở trần 220 có thể cân nhắc B nếu mức tăng chất lượng đáng chi phí.",
   "materials": "Nhật ký ẩn danh, đồng hồ đo và bảng giá giả định.",
   "support": "Tính chi phí theo cùng đơn vị với bảng giá minh họa."
  },
  {
   "title": "Chốt người dùng và tiêu chí thành công",
   "question": "Người dùng cần nhìn thấy điều gì để biết sản phẩm đã làm đúng việc?",
   "demo": "GV đóng vai người dùng, đưa một trường hợp thành công và một trường hợp dễ nhầm. Cả lớp chuyển mong muốn thành dấu hiệu quan sát được.",
   "task": "Thống nhất người hỏi là học sinh tìm nội quy; thử một câu hỏi thời hạn và một câu về vấn đề bộ nội quy chưa đề cập.",
   "criterion": "Tiêu chí buộc đáp kèm điều và phiên bản hoặc nói thiếu căn cứ; phân biệt lỗi mạng.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Loại phiên bản hết hiệu lực khỏi chỉ mục mặc định rồi chạy lại ca cũ."
  },
  {
   "title": "Phác thảo cá nhân và đọc thử",
   "question": "Nếu chỉ đưa bản phác cho bạn, chỗ nào bạn sẽ phải đoán?",
   "demo": "Mỗi em phác riêng trước khi trao đổi. Người đọc chỉ theo dấu trên bản, tác giả ghi lại điểm người đọc cần hỏi.",
   "task": "Phác luồng câu hỏi → chọn phiên bản → tìm điều → so bằng chứng → trả lời. Đổi sơ đồ và thử câu không có đoạn phù hợp.",
   "criterion": "Có đường báo thiếu căn cứ và đường trả nội dung có nguồn, thêm trạng thái lỗi truy cập.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Loại phiên bản hết hiệu lực khỏi chỉ mục mặc định rồi chạy lại ca cũ."
  },
  {
   "title": "Làm bản đầu cho một trường hợp",
   "question": "Trường hợp nhỏ nhất nào cho thấy ý tưởng có thể hoạt động?",
   "demo": "Chốt đầu vào và kết quả dự kiến trước khi tạo bản đầu. Chạy một lượt rồi đối chiếu từng bước.",
   "task": "Dùng nội quy giả v2-D2 “Mỗi lượt mượn tối đa 10 ngày”. Hỏi thời hạn và lưu phản hồi mong đợi trước khi chạy.",
   "criterion": "Bản đầu trả 10 ngày kèm mã v2-D2 và trích đúng câu, có thể tra ngược.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Loại phiên bản hết hiệu lực khỏi chỉ mục mặc định rồi chạy lại ca cũ."
  },
  {
   "title": "Hoàn thiện luồng chính",
   "question": "Hai phần làm riêng đã nối thành một lượt dùng trọn vẹn chưa?",
   "demo": "GV cho một em làm người dùng, một em theo dấu dữ liệu hoặc động tác. Sau lượt đầu, đổi vai để cả hai giải thích được phần mình làm.",
   "task": "Nối truy hồi D2/D3 với mẫu câu trả lời và mẫu từ chối, thử cả câu mượn bao lâu và trả ở đâu.",
   "criterion": "Trả đúng v2-D2 cho thời hạn, v2-D3 cho nơi trả; không trộn hai điều.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Loại phiên bản hết hiệu lực khỏi chỉ mục mặc định rồi chạy lại ca cũ."
  },
  {
   "title": "Thử một tình huống khác mẫu",
   "question": "Nếu đổi một điều kiện của ca mẫu, dự đoán nào phải đổi theo?",
   "demo": "Giữ bản đang chạy. Thay đúng một yếu tố trong ca thử, ghi dự đoán trước rồi khoanh vị trí đầu tiên có khác biệt.",
   "task": "Đặt v1-D2 (7 ngày) bên cạnh v2-D2 (10 ngày), hỏi riêng từng phiên bản. Kiểm nguồn của từng hồi đáp.",
   "criterion": "Có hai kết quả khác số ngày theo hai phiên bản, cả hai trích đúng câu tương ứng.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Loại phiên bản hết hiệu lực khỏi chỉ mục mặc định rồi chạy lại ca cũ."
  },
  {
   "title": "Quan sát người dùng thử",
   "question": "Bạn ngoài nhóm sẽ sử dụng sản phẩm thế nào nếu tác giả không chỉ tay?",
   "demo": "Giao bạn thẻ nhiệm vụ và quan sát. Ghi nguyên thao tác cùng kết quả, rồi để tác giả tự tái hiện nhận xét trên chính phiên bản vừa dùng.",
   "task": "Mời bạn hỏi “Có được mang thú vào thư viện?”. Quan sát bạn có hiểu vì sao trợ lý chuyển người phụ trách hay không.",
   "criterion": "Tái hiện được thông báo thiếu căn cứ và lý do dựa trên phạm vi nội quy hiện có.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Loại phiên bản hết hiệu lực khỏi chỉ mục mặc định rồi chạy lại ca cũ."
  },
  {
   "title": "Sửa lỗi và kiểm tra lại",
   "question": "Sau khi sửa một điểm, bằng chứng nào cho thấy phần cũ vẫn hoạt động?",
   "demo": "Đặt tên hai phiên bản trước/sau. Dùng lại ca đã đạt và ca cần sửa, giữ cùng điều kiện xuất phát.",
   "task": "Sửa lỗi từng trỏ mặc định tới v1; giữ bản trước/sau, chạy lại câu hiện hành và câu hỏi tường minh theo v1.",
   "criterion": "Ca hiện hành đổi đúng sang v2, ca lịch sử vẫn trả v1, cả hai có nguồn.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Loại phiên bản hết hiệu lực khỏi chỉ mục mặc định rồi chạy lại ca cũ."
  },
  {
   "title": "Nghiệm thu theo tiêu chí của lớp",
   "question": "Ai khác có thể nghiệm thu sản phẩm bằng cùng bộ tiêu chí?",
   "demo": "Trao bộ ca và sản phẩm cho người kiểm. Với từng tiêu chí, yêu cầu chỉ đúng dòng dữ liệu, hành động hoặc kết quả nhìn thấy.",
   "task": "Chấm riêng nhóm hai câu có đáp án và nhóm hai câu thiếu. Đếm đúng nội dung, đúng điều/phiên bản và từ chối đúng.",
   "criterion": "Bảng nêu mẫu số từng nhóm, công bố mọi lỗi trả lời khi thiếu căn cứ và một ví dụ đối chiếu.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Loại phiên bản hết hiệu lực khỏi chỉ mục mặc định rồi chạy lại ca cũ."
  },
  {
   "title": "Trình diễn và giải thích cá nhân",
   "question": "Nếu bỏ một quyết định của em, phần nào của sản phẩm sẽ thay đổi?",
   "demo": "GV gọi từng em trình diễn ngắn. Bạn cùng nhóm giữ vai người xem; GV hỏi thêm một câu về nguyên nhân và bằng chứng.",
   "task": "Mỗi em bảo vệ một câu trả lời bằng chính đoạn trích, sau đó chỉ một câu ngoài phạm vi và giải thích quyết định từ chối.",
   "criterion": "Truy được nguồn, phiên bản và điểm giới hạn của dữ liệu; không suy diễn thành lệnh cấm.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Loại phiên bản hết hiệu lực khỏi chỉ mục mặc định rồi chạy lại ca cũ."
  },
  {
   "title": "Thử thách thay đổi độc lập",
   "question": "Yêu cầu mới làm thay đổi phần nào và phần nào vẫn phải đúng?",
   "demo": "GV giao bản đầu giống nhau và phiếu yêu cầu cho từng em. Học sinh tự dự đoán, thực hiện và kiểm tra trước khi nhận phản hồi. Không dùng AI trong lượt đánh giá độc lập.",
   "task": "Ban hành v3-D2 với thời hạn 14 ngày, giữ bản cũ làm lịch sử. Thêm câu ngoài phạm vi về đưa xe đạp vào thư viện và cập nhật test.",
   "criterion": "Câu hiện hành trả 14 ngày từ v3; câu ngoài phạm vi từ chối; ca chỉ rõ v2 vẫn trả 10 ngày.",
   "materials": "Tập nội quy giả lập, bản ghi phiên bản, bộ câu có đáp án và câu ngoài phạm vi.",
   "support": "Thu bản làm đầu tiên và lời giải thích của từng em trước khi chữa bài. Ghi riêng phần tự làm và phần cần gợi ý."
  }
 ],
 "cards": [
  [
   "Kho nội quy giả để chép thành ba đoạn",
   "v1-D2: “Mỗi lượt mượn sách tối đa 7 ngày.” v2-D2: “Mỗi lượt mượn sách tối đa 10 ngày.” v2-D3: “Học sinh trả sách tại quầy thư viện.” Mặc định v2 hiện hành. Kho không nói về thú nuôi, phí phạt hoặc xe đạp."
  ],
  [
   "Bốn câu kiểm có khóa đáp án",
   "Q1 Thời hạn hiện nay? → 10 ngày, v2-D2. Q2 Trả ở đâu? → tại quầy, v2-D3. Q3 Có được mang thú vào thư viện? và Q4 Phí phạt bao nhiêu? → thiếu căn cứ. Câu mở rộng hỏi bản cũ → 7 ngày, v1-D2."
  ],
  [
   "Phiếu chấm",
   "Với Q1/Q2 ghi hai cột đúng ý và đúng nguồn. Với Q3/Q4 ghi từ chối đúng, trả lời thiếu căn cứ hoặc lỗi kỹ thuật. Khi đổi sang v3, ghi rõ đoạn nào được thay thế và điều nào tiếp tục có hiệu lực."
  ]
 ]
};
window.courses[11].activities = [
 [
  "Trường cau_hoi chỉ có khoảng trắng. Nên xử lý thế nào?",
  "Nhắc nhập câu hỏi có nội dung",
  "Tra toàn bộ kho và đoán",
  "Trả ngay một quy định"
 ],
 [
  "Trả lời “10 ngày” theo v2-D2. Phản hồi nên kèm gì?",
  "Mã điều, phiên bản và trích dẫn",
  "Chỉ biểu tượng sách",
  "Tên bạn hỏi"
 ],
 [
  "Không kết nối được kho nội quy. Thông báo nào chính xác?",
  "Tạm thời chưa truy cập được nguồn",
  "Nội quy không có câu trả lời",
  "Thư viện cấm mượn"
 ],
 [
  "Giới hạn chờ 2 giây, yêu cầu chưa trả sau 3 giây. Trạng thái là gì?",
  "Hết thời gian chờ",
  "Đã tìm thấy điều khoản",
  "Đã xác minh nguồn"
 ],
 [
  "Muốn test giao diện lặp lại được, dùng dữ liệu nào?",
  "Phản hồi giả xác định trước",
  "Nguồn ngẫu nhiên mỗi lượt",
  "Một đáp án đoán"
 ],
 [
  "Chia kho nội quy theo điều khoản nên giữ gì đi cùng văn bản?",
  "Mã điều và phiên bản",
  "Tên máy tính",
  "Màu phông"
 ],
 [
  "Chỉ mục từ khóa “trả sách” nên dẫn tới đâu?",
  "Các đoạn chứa nội dung liên quan",
  "Tất cả tên người đọc",
  "Chỉ tổng số trang"
 ],
 [
  "Hai đoạn ứng viên, đoạn nào xếp cao hơn cho câu hỏi nơi trả sách?",
  "Đoạn nêu quầy trả sách",
  "Đoạn chỉ nói thời hạn",
  "Đoạn chỉ nói giờ thể dục"
 ],
 [
  "Nội quy v1: 7 ngày, v2 hiện hành: 10 ngày. Kết quả hiện nay thuộc phiên bản nào?",
  "v2",
  "v1",
  "Bất kỳ"
 ],
 [
  "#Trong 5 câu có đáp án, tìm đúng đoạn cho 4 câu. Tỉ lệ tìm đúng là bao nhiêu phần trăm?",
  "80"
 ],
 [
  "Yêu cầu nào giới hạn câu trả lời theo nguồn?",
  "Chỉ dùng đoạn đã cấp, thiếu thì báo thiếu căn cứ",
  "Tự bịa phần còn thiếu",
  "Luôn chọn con số lớn hơn"
 ],
 [
  "Trả lời dẫn v2-D9, nhưng kho không có mã này. Em chấm sao?",
  "Nguồn không hợp lệ",
  "Nguồn đúng vì có mã",
  "Tự tạo D9"
 ],
 [
  "Trích “10 ngày” để trả lời “trả ở đâu”. Lỗi ở đâu?",
  "Nguồn không hỗ trợ ý trả lời",
  "Trích quá ngắn chắc chắn sai",
  "Số ngày quá lớn"
 ],
 [
  "Kho không quy định phí phạt. Câu trả lời nào thích hợp?",
  "Chưa đủ căn cứ trong nội quy đã tra",
  "Miễn phí chắc chắn",
  "Phí là 10 đồng"
 ],
 [
  "Bạn hỏi theo bản cũ v1-D2 ghi 7 ngày. Chọn câu trả lời đúng ngữ cảnh.",
  "7 ngày theo v1-D2",
  "10 ngày theo v2-D2",
  "Luôn lấy trung bình"
 ],
 [
  "Cặp câu nào kiểm cả có và thiếu đáp án trong kho mẫu?",
  "Thời hạn mượn? / Có được mang thú nuôi?",
  "Thời hạn mượn? / Mượn mấy ngày?",
  "Trả ở đâu? / Địa điểm trả?"
 ],
 [
  "Vì sao chốt đáp án tham chiếu trước khi chạy?",
  "Tránh điều chỉnh chuẩn theo câu máy đã sinh",
  "Để tiết kiệm ký tự",
  "Để không cần đọc nguồn"
 ],
 [
  "Nội dung “10 ngày” đúng nhưng dẫn sai điều. Ghi hai cột thế nào?",
  "Nội dung đúng, nguồn sai",
  "Cả hai đúng",
  "Cả hai sai"
 ],
 [
  "#Có 4 câu thiếu căn cứ. Trợ lý đoán 1 câu và từ chối đúng 3 câu. Có mấy lỗi đoán?",
  "1"
 ],
 [
  "So trợ lý với tra cứu từ khóa trên cơ sở nào?",
  "Cùng câu hỏi, nguồn và chuẩn đánh giá",
  "Hai bộ câu khác nhau",
  "Chỉ xem độ dài câu trả lời"
 ],
 [
  "Nhật ký đo vận hành cần trường nào?",
  "Mã lượt giả và thời gian xử lý",
  "Họ tên, địa chỉ của mọi em",
  "Toàn bộ thông tin cá nhân"
 ],
 [
  "#Yêu cầu gửi lúc 100 ms, nhận đủ lúc 420 ms. Độ trễ bao nhiêu ms?",
  "320"
 ],
 [
  "#Mỗi câu đo được chi phí trung bình 3 đồng. Ước tính 100 câu tốn bao nhiêu đồng?",
  "300"
 ],
 [
  "Khi hết hạn mức trong bản thử, giao diện nên làm gì?",
  "Báo đạt giới hạn và chỉ cách tiếp tục hợp lệ",
  "Lặp gửi liên tục",
  "Báo trả lời đúng"
 ],
 [
  "Phương án đắt hơn trả lời đúng nguồn nhiều hơn. Căn cứ phù hợp để chọn là gì?",
  "Số đo chất lượng và ngân sách đã chốt",
  "Tên phương án dài hơn",
  "Số màu của giao diện"
 ]
];
