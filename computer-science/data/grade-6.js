window.courses[6] = {
  "examPairs": [
    [
      [3,"Nhập 09 qua input() trong Python, chưa đổi kiểu. Dữ liệu ban đầu là gì?","Chuỗi gồm hai ký tự 0 và 9","Số nguyên 9","Số nguyên 90"],
      [5,"#Biểu thức int(\"08\") + 2 cho số nào?","10"]
    ],
    [
      [8,"#Vé gốc 36.000 đồng. Hai khách đều trả nửa giá. Tổng số đồng phải trả là bao nhiêu?","36000"],
      [10,"Giá gốc 50.000, giảm 10.000 mỗi vé. Công thức nào tính đúng cho 3 vé?","3 × (50.000 − 10.000)","3 × 50.000 − 10.000","50.000 − 3 × 10.000"]
    ],
    [
      [12,"Luật vé miễn phí dưới 6 tuổi và nửa giá từ 6 đến 11. Khách vừa tròn 6 thuộc nhóm nào?","Nửa giá","Miễn phí","Nguyên giá"],
      [15,"Một chương trình chỉ xử lý tuổi < 12 và > 12. Tuổi hợp lệ nào bị bỏ sót?","12","11","13"]
    ],
    [
      [18,"#Tổng trước lượt là 20.000 đồng. Lượt kế cộng vé 40.000 rồi một vé 0 đồng. Tổng cuối bằng bao nhiêu đồng?","60000"],
      [20,"Đoàn rỗng và tổng được khởi tạo bằng 0 trước vòng lặp. Sau vòng lặp tổng là gì?","0","Giá một vé chuẩn","Số thành viên âm"]
    ],
    [
      [22,"int(\"tám\") gây lỗi chuyển kiểu. Dữ kiện nào giúp xác định nguyên nhân?","Giá trị chuỗi ngay trước lệnh int","Màu của màn hình","Tên người viết bài"],
      [24,"AI cho rằng giá ở tuổi 12 bị tính nửa thay vì nguyên. Kiểm nhanh nhất bằng gì?","Chạy tuổi 12 và so với vé nguyên giá tính tay","Đổi luôn luật giá","Chỉ thử tuổi 4"]
    ],
    [
      [30,"Vé dự kiến là 0 và 40.000, chương trình in hai vé 20.000. Vì sao tổng đúng vẫn chưa đủ?","Giá từng người sai nhưng bù trừ nhau","Tổng đúng chứng minh mọi nhánh đúng","Chỉ số người trong đoàn sai"],
      [33,"Đề yêu cầu báo lỗi cho tuổi âm. Ca nghiệm thu nào có ích nhất?","Gửi tuổi −1 và kiểm tra không xuất hóa đơn hoàn tất","Chỉ thử đoàn toàn tuổi 10","Chỉ đổi tên hàm tính vé"]
    ]
  ],
  "guides": [
    {
      "title": "Chuỗi nhập vào và số để tính",
      "example": "Trong Python, input() trả về chuỗi. Khi em nhập 07, chuỗi giữ cả ký tự 0 đầu tiên. int(\"07\") tạo ra số nguyên 7 để dùng trong phép tính.",
      "question": "Biểu thức int(\"07\") + 1 cho kết quả nào?",
      "answer": "8",
      "alternative": "071",
      "why": "Sau khi chuyển kiểu, dấu cộng thực hiện phép cộng số. Nối hai chuỗi sẽ là một phép toán khác."
    },
    {
      "title": "Tính giá trước khi nhân số vé",
      "example": "Một vé giảm còn nửa giá gốc 40.000 đồng. Với hai vé như vậy, em có thể tính giá một vé trước: 40.000 chia 2 được 20.000, rồi nhân số vé.",
      "question": "Ba vé cùng mức đó có tổng bao nhiêu?",
      "answer": "60.000 đồng",
      "alternative": "20.000 đồng",
      "why": "20.000 là giá của một vé. Tổng cho ba vé là 3 × 20.000."
    },
    {
      "title": "Ai được tính đúng ngay tại ngưỡng?",
      "example": "Quầy vé miễn phí cho tuổi dưới 6, nửa giá từ 6 đến hết 11, nguyên giá từ 12. Hãy đặt hai thẻ 11 và 12 cạnh nhau trên trục tuổi rồi xem nơi luật đổi nhánh.",
      "question": "Nếu viết “tuổi <= 12 thì nửa giá” sau nhánh miễn phí, thẻ nào bị tính sai?",
      "answer": "12",
      "alternative": "11",
      "why": "12 đã thuộc nhóm nguyên giá. Dấu bằng gộp nhầm đúng một giá trị ở ranh giới này."
    },
    {
      "title": "Tổng phải giữ được lượt trước",
      "example": "Em đặt tong = 0 trước khi duyệt đoàn. Hai vé lần lượt là 20.000 và 40.000 đồng. Sau lượt đầu tong là 20.000. Lượt thứ hai cộng thêm vào giá trị đang có.",
      "question": "Nếu đặt tong = 0 ở đầu mỗi lượt, kết quả cuối sẽ là bao nhiêu?",
      "answer": "40.000 đồng",
      "alternative": "60.000 đồng",
      "why": "Lượt thứ hai xóa tổng của lượt đầu. Với đoàn một người, lỗi này dễ bị che đi."
    },
    {
      "title": "Chọn phép thử phân biệt hai giả thuyết",
      "example": "Chương trình tính sai tiền. Một bạn nghi giá gốc bị sai, một bạn nghi nhánh nửa giá bị sai. Em thử riêng vé nguyên giá trước và ghi kết quả dự kiến.",
      "question": "Nếu vé nguyên giá đúng nhưng vé nửa giá sai, nên xem đâu tiếp theo?",
      "answer": "Điều kiện và biểu thức của nhánh nửa giá",
      "alternative": "Đổi ngay mọi giá trong chương trình",
      "why": "Ca nguyên giá giúp thu hẹp vùng nghi ngờ. Sau khi sửa, chạy lại cả hai ca để kiểm tra ảnh hưởng."
    },
    {
      "title": "Đừng để tổng đúng che mất vé sai",
      "example": "Trong một lần thử đoàn hai người, kết quả dự kiến từng vé là 0 và 40.000 đồng. Chương trình lại tính 20.000 và 20.000. Tổng vẫn giống nhau.",
      "question": "Bổ sung minh chứng nào để thấy lỗi?",
      "answer": "Ghi nhánh và giá của từng người",
      "alternative": "Chỉ in tổng đoàn thêm lần nữa",
      "why": "Hai sai số đã bù trừ. Bảng theo từng người cho thấy cả hai vé đều vào nhầm nhánh."
    }
  ],
 "name": "Lớp 6",
 "title": "Lập trình Python và kiểm thử biên",
 "goal": "Tính đúng cho đoàn nhiều người, có ca dưới ngưỡng, bằng ngưỡng và đầu vào sai.",
 "minutes": 45,
 "modules": [
  "Từ khối sang chữ",
  "Biểu thức",
  "Rẽ nhánh",
  "Lặp",
  "Gỡ lỗi cùng AI",
  "Đồ án và đánh giá cá nhân"
 ],
 "lessons": [
  {
   "title": "Ghép khối với câu lệnh",
   "question": "Khối “nói Xin chào” tương ứng lệnh Python nào?",
   "demo": "Chạy print(\"Xin chào\") và chỉ phần xuất hiện trên màn hình. Đối chiếu một khối với một dòng lệnh.",
   "task": "Ghép thẻ nhập tuổi, lưu giá, in tiền với input, phép gán và print. Chạy dòng in trước.",
   "criterion": "Em ghép đúng ba chức năng và chỉ được dữ liệu do người dùng cung cấp.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "In thông báo",
   "question": "Hai lệnh print liên tiếp sẽ xuất hiện trên mấy dòng?",
   "demo": "Chạy print(\"Quầy vé\") rồi print(\"Mời nhập tuổi\"). Chỉ vai trò dấu nháy.",
   "task": "Đổi thông báo thứ hai rồi bỏ một dấu nháy trên bản nháp để đọc lỗi.",
   "criterion": "Màn hình có hai dòng đúng thứ tự; em phục hồi cặp nháy để chạy được.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "Đọc dữ liệu nhập",
   "question": "Nhập 12 vào input thì chương trình nhận chữ hay số?",
   "demo": "Lưu vào tuoi_nhap và in repr(tuoi_nhap) để thấy chuỗi '12'.",
   "task": "Hai bạn thử nhập 7 và 07, đối chiếu cách hiển thị khi chưa đổi kiểu.",
   "criterion": "Hai chuỗi khác nhau; em xác định cần chuyển kiểu trước khi so tuổi.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "Đổi kiểu số nguyên",
   "question": "int(\"07\") và int(\"bảy\") khác nhau thế nào?",
   "demo": "Chuyển chuỗi hợp lệ ra 7. Cho khung try/except ValueError để báo nhập lại.",
   "task": "Thử \"12\", \"07\", \"mười\"; ghi giá trị hoặc thông báo từng ca.",
   "criterion": "Hai giá trị số là 12 và 7; chữ bị báo không hợp lệ, không sinh vé.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "Giải thích một lỗi kiểu",
   "question": "Vì sao \"12\" + \"1\" không ra 13?",
   "demo": "Đặt biểu thức nối chuỗi bên cạnh phép cộng hai số, kiểm kiểu bằng type.",
   "task": "Tìm lỗi khi so chuỗi tuổi với số 12. Sửa một dòng và thử lại với đầu vào 11.",
   "criterion": "Em giải thích nơi cần chuyển kiểu và đưa một kết quả trước/sau khi sửa.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "Tính giá một vé",
   "question": "Vé chuẩn 40.000 đồng. Khi mua một vé nguyên giá, biến nào là đầu ra?",
   "demo": "Gán gia = 40000, chỉ thêm đơn vị ở phần hiển thị để còn tính được.",
   "task": "Em tính hai giao dịch một vé với hai giá gốc trên giấy rồi chạy.",
   "criterion": "Với giá 40.000 và 50.000, một vé nguyên giá nhận đúng hai số tương ứng.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "Đặt biến giá gốc",
   "question": "Nếu giá tăng, sửa ở mấy chỗ mới an toàn?",
   "demo": "Đặt GIA_GOC = 40000 rồi dùng tên đó trong biểu thức tính.",
   "task": "Thay giá thành 50000, tìm các kết quả vẫn dùng số cũ và sửa tham chiếu.",
   "criterion": "Thay một giá trị gốc làm cả vé chuẩn và vé nửa giá đổi theo.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "Áp dụng giảm giá",
   "question": "Vé nửa giá của vé 40.000 thì khách trả bao nhiêu?",
   "demo": "Tách số tiền giảm và số phải trả; với giá gốc chẵn dùng gia_goc // 2.",
   "task": "Thử hai giá gốc 40.000 và 50.000, tính tay trước khi chạy.",
   "criterion": "Vé nửa giá lần lượt 20.000 và 25.000 đồng.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "So kết quả với tính tay",
   "question": "Một khách vé chuẩn và một khách vé nửa giá, máy in 40.000. Kiểm thế nào?",
   "demo": "Lập cột đơn giá, số vé, thành tiền rồi cộng độc lập.",
   "task": "Ghi dự kiến trước khi chạy hai lượt: hai vé nửa giá và một vé mỗi loại.",
   "criterion": "Kết quả là 40.000 và 60.000; chỉ hàng đầu tiên lệch nếu có.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "Sửa lỗi thứ tự phép tính",
   "question": "Hai vé chuẩn cùng giảm chung 10.000 đồng tính thế nào?",
   "demo": "So (40000 + 40000) - 10000 với 2 * (40000 - 10000). Xác định giảm cho hóa đơn hay từng vé.",
   "task": "Đặt ngoặc cho đơn hai vé được giảm tổng cộng một lần, đổi sang ba vé.",
   "criterion": "Hai vé trả 70.000; ba vé trả 110.000. Em giải thích phạm vi phép trừ.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "Vẽ các khoảng tuổi",
   "question": "Dưới 6 miễn phí, từ 6 đến dưới 12 nửa giá, từ 12 nguyên giá. Tuổi 6 ở đâu?",
   "demo": "Tô trục số nguyên không âm và đánh dấu 0, 5, 6, 11, 12.",
   "task": "Đặt năm thẻ tuổi lên ba vùng, tách tuổi âm ra khỏi trục hợp lệ.",
   "criterion": "0 và 5 miễn phí; 6 và 11 nửa giá; 12 nguyên giá.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Viết if và else",
   "question": "Trong bản thử hai nhóm dưới 12 và từ 12, điều gì xảy ra tại 12?",
   "demo": "Viết if tuoi < 12 trả nửa giá, else trả nguyên giá. Đây là bản thử trước khi thêm miễn phí.",
   "task": "Chạy 11,12,13 rồi đánh dấu nhánh thực thi.",
   "criterion": "Lần lượt 20.000, 40.000, 40.000; em chỉ được vì sao 12 vào else.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Thêm nhóm tuổi giữa",
   "question": "Thêm miễn phí dưới 6 vào trước hay sau điều kiện dưới 12?",
   "demo": "Xét tuổi âm trước, rồi dưới 6, dưới 12, cuối cùng nguyên giá.",
   "task": "Viết if/elif/else, thử tuổi 4, 8, 16 và giải thích thứ tự.",
   "criterion": "4 miễn phí, 8 trả 20.000, 16 trả 40.000.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Chạy đúng tại ngưỡng",
   "question": "Đổi 11 thành 12 làm giá thay đổi ra sao?",
   "demo": "Lập bảng tuổi – dự kiến – thực tế quanh từng ngưỡng.",
   "task": "Chạy 5,6,11,12 và giữ lại kết quả từng dòng.",
   "criterion": "Dãy đúng 0; 20.000; 20.000; 40.000 đồng.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Tìm một khoảng bị bỏ sót",
   "question": "Hai nhánh dùng “tuổi < 6” và “6 < tuổi < 12”. Số nào bị hở?",
   "demo": "Tô các khoảng đã xử lý trên trục rồi tìm ô chưa tô.",
   "task": "Sửa điều kiện nhận cả 6, thử thêm -1 và 12.",
   "criterion": "Tuổi 6 nửa giá, -1 báo lỗi, 12 nguyên giá.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Tính tiền cho ba khách",
   "question": "Đoàn gồm 5, 6 và 12 tuổi có ba vé cùng giá không?",
   "demo": "Tính từng vé trong ba hàng, thêm cột tổng sau từng người.",
   "task": "Hai bạn luân phiên tra và cộng, đổi vai với đoàn 6,11,12.",
   "criterion": "Đoàn đầu 60.000; đoàn sau 80.000 đồng.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Dùng vòng lặp",
   "question": "Nếu đoàn có 30 người, lặp phần việc nào?",
   "demo": "Thay ba lệnh riêng bằng for tuoi in danh_sach, giữ hàm tính một vé.",
   "task": "Chạy [5,6,12] rồi [12], đếm số vòng bằng dấu in.",
   "criterion": "Số vòng bằng số người; một khách có đúng một lượt.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Cộng dồn vào tổng",
   "question": "Vì sao đặt tổng bằng 0 trước vòng lặp?",
   "demo": "Lần vết ba giá 0, 20000, 40000 và viết tong += gia.",
   "task": "Dự đoán tổng ngay sau mỗi vòng rồi đối chiếu với bản chạy.",
   "criterion": "Vết tổng 0, 20.000, 60.000; mỗi người chỉ cộng một lần.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Tìm lỗi đặt tổng trong vòng lặp",
   "question": "Đoàn có hai vé 20.000 nhưng kết quả bằng 20.000. Tổng bị đặt lại ở đâu?",
   "demo": "Cho xem tong = 0 nằm trong thân lặp và lần vết lượt hai.",
   "task": "Di chuyển dòng khởi tạo, giữ nguyên các dòng khác rồi chạy lại.",
   "criterion": "Hai vé cho 40.000 sau sửa; em chỉ lần giá cũ bị xóa.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Thử nhóm rỗng",
   "question": "Đoàn rỗng có cần gọi hàm tính một vé không?",
   "demo": "Quy ước danh sách rỗng cho tổng 0 và thông báo chưa có khách.",
   "task": "Thử [] rồi [12], kiểm tổng và số lần gọi hàm.",
   "criterion": "Không gọi với đoàn rỗng; một khách 12 tuổi cho 40.000.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Đọc dòng lỗi",
   "question": "Nhập chữ “mười” gây lỗi ở đâu trong thông báo Python?",
   "demo": "Đọc dòng cuối ValueError rồi tìm dòng int(gia_tri) trong đoạn của mình.",
   "task": "Tái hiện bằng chuỗi chữ, thử lại bằng \"10\" để phân biệt.",
   "criterion": "Em ghi loại lỗi, dữ liệu tạo lỗi và một đầu vào hợp lệ làm đối chứng.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Dự đoán biến gây lỗi",
   "question": "Nếu tổng bị nối thành “020000”, cần xem kiểu biến nào?",
   "demo": "So giả thuyết giá còn là chuỗi với tổng bắt đầu bằng chuỗi. In kiểu ngay trước phép cộng.",
   "task": "Chọn dữ liệu thử và ghi kiểu từng toán hạng trong bản ví dụ.",
   "criterion": "Giải thích dựa trên giá trị và kiểu quan sát được trước khi sửa.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Xin một gợi ý sau lần tự thử",
   "question": "Sau khi thử 11 và 12, em hỏi AI điều gì về lỗi tại ngưỡng?",
   "demo": "Đưa gợi ý mẫu “hãy xem dấu bằng”. Chỉ dùng đoạn mã và ca thử giả.",
   "task": "Ghi giả thuyết riêng, đối chiếu gợi ý với bảng giá trước khi chọn sửa.",
   "criterion": "Nhật ký có ca tự thử, gợi ý và kết quả kiểm chứng.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Chạy ca phân biệt hai giả thuyết",
   "question": "Máy sai ở 12 tuổi do dùng ≤ 12 hay do mọi vé đều nửa giá?",
   "demo": "Cả hai giả thuyết cùng sai ở 12; chọn tuổi 13 để phân biệt.",
   "task": "Viết dự đoán cho hai giả thuyết rồi chạy 13 trên bản lỗi.",
   "criterion": "13 nguyên giá phù hợp lỗi dấu bằng; nếu 13 cũng nửa giá phải tìm đường tính khác.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Ghi gợi ý nào bị bác bỏ",
   "question": "Gợi ý tăng giá gốc có giải thích được lỗi chỉ ở tuổi 6 không?",
   "demo": "So 5,6,7,12 với bảng chuẩn trước khi sửa giá.",
   "task": "Ghi một gợi ý đã bác, một bằng chứng và sửa điều kiện thích hợp.",
   "criterion": "7 và 12 đã đúng; đổi giá sẽ làm sai các ca đó. Em kiểm lại tuổi 6.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Chốt người dùng và tiêu chí thành công",
   "question": "Người dùng cần nhìn thấy điều gì để biết sản phẩm đã làm đúng việc?",
   "demo": "GV đóng vai người dùng, đưa một trường hợp thành công và một trường hợp dễ nhầm. Cả lớp chuyển mong muốn thành dấu hiệu quan sát được.",
   "task": "Đóng vai người bán vé, hỏi phải nhìn thấy gì với đoàn gồm 5,6,12 tuổi và với tuổi nhập sai.",
   "criterion": "Có bảng quy tắc và tiêu chí: ca hợp lệ trả 60.000 đồng, ca sai được báo rõ.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Phác thảo cá nhân và đọc thử",
   "question": "Nếu chỉ đưa bản phác cho bạn, chỗ nào bạn sẽ phải đoán?",
   "demo": "Mỗi em phác riêng trước khi trao đổi. Người đọc chỉ theo dấu trên bản, tác giả ghi lại điểm người đọc cần hỏi.",
   "task": "Mỗi em vẽ sơ đồ kiểm tuổi, tính một vé và cộng dồn. Bạn lần qua tuổi 6 và 12, chỉ chỗ có thể bỏ biên.",
   "criterion": "Sơ đồ nối cả nhánh miễn, nửa, nguyên giá và nhánh đầu vào sai.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Làm bản đầu cho một trường hợp",
   "question": "Trường hợp nhỏ nhất nào cho thấy ý tưởng có thể hoạt động?",
   "demo": "Chốt đầu vào và kết quả dự kiến trước khi tạo bản đầu. Chạy một lượt rồi đối chiếu từng bước.",
   "task": "Dựng hàm tính một vé, thử tuổi 6 trước. Ghi ca dự kiến vào phiếu trước khi chạy.",
   "criterion": "Giá 20.000 đồng ở tuổi 6 và có thể chạy lại riêng hàm.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Hoàn thiện luồng chính",
   "question": "Hai phần làm riêng đã nối thành một lượt dùng trọn vẹn chưa?",
   "demo": "GV cho một em làm người dùng, một em theo dấu dữ liệu hoặc động tác. Sau lượt đầu, đổi vai để cả hai giải thích được phần mình làm.",
   "task": "Mở rộng cho danh sách [5,6,12], hiển thị từng vé và tổng. Một bạn kiểm đầu vào, một bạn kiểm tổng rồi đổi vai.",
   "criterion": "Có ba dòng 0,20.000,40.000 và tổng 60.000.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Thử một tình huống khác mẫu",
   "question": "Nếu đổi một điều kiện của ca mẫu, dự đoán nào phải đổi theo?",
   "demo": "Giữ bản đang chạy. Thay đúng một yếu tố trong ca thử, ghi dự đoán trước rồi khoanh vị trí đầu tiên có khác biệt.",
   "task": "Thử nhóm rỗng, tuổi âm và chuỗi không đổi được thành số. Nhóm thống nhất nếu có đầu vào sai thì hủy phép tính tổng và yêu cầu sửa.",
   "criterion": "Rỗng cho 0 theo quy ước; sai được báo rõ và không xuất hóa đơn hoàn tất.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Quan sát người dùng thử",
   "question": "Bạn ngoài nhóm sẽ sử dụng sản phẩm thế nào nếu tác giả không chỉ tay?",
   "demo": "Giao bạn thẻ nhiệm vụ và quan sát. Ghi nguyên thao tác cùng kết quả, rồi để tác giả tự tái hiện nhận xét trên chính phiên bản vừa dùng.",
   "task": "Bạn ngoài nhóm thử 11 và 12, sau đó nhập “mười”. Tái hiện nhận xét về ngưỡng hoặc thông báo.",
   "criterion": "Có phiếu ghi giá trị nhập, thông báo thật và điều người dùng mong đợi.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Sửa lỗi và kiểm tra lại",
   "question": "Sau khi sửa một điểm, bằng chứng nào cho thấy phần cũ vẫn hoạt động?",
   "demo": "Đặt tên hai phiên bản trước/sau. Dùng lại ca đã đạt và ca cần sửa, giữ cùng điều kiện xuất phát.",
   "task": "Sửa bản đã đặt tong = 0 bên trong vòng. Dùng cả đoàn một người và đoàn có hai vé trả tiền.",
   "criterion": "Một khách 12 vẫn 40.000, hai khách 11 là 40.000; bản cũ sai ở ca thứ hai.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Nghiệm thu theo tiêu chí của lớp",
   "question": "Ai khác có thể nghiệm thu sản phẩm bằng cùng bộ tiêu chí?",
   "demo": "Trao bộ ca và sản phẩm cho người kiểm. Với từng tiêu chí, yêu cầu chỉ đúng dòng dữ liệu, hành động hoặc kết quả nhìn thấy.",
   "task": "Nghiệm thu bằng [5,6,11,12], [], [-1] và một giá trị chữ. Đối chiếu sổ tính tay trước khi chấm.",
   "criterion": "Đoàn đầu 80.000; đủ ca dưới/bằng ngưỡng và phản hồi đầu vào sai.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Trình diễn và giải thích cá nhân",
   "question": "Nếu bỏ một quyết định của em, phần nào của sản phẩm sẽ thay đổi?",
   "demo": "GV gọi từng em trình diễn ngắn. Bạn cùng nhóm giữ vai người xem; GV hỏi thêm một câu về nguyên nhân và bằng chứng.",
   "task": "Từng em chọn một ca mà sai dấu < thành ≤ sẽ đổi kết quả. Trình diễn và lần vết tới nhánh trả tiền.",
   "criterion": "Chỉ được điều kiện, đầu vào sát mốc và giá bị thay đổi.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Thử thách thay đổi độc lập",
   "question": "Yêu cầu mới làm thay đổi phần nào và phần nào vẫn phải đúng?",
   "demo": "GV giao bản đầu giống nhau và phiếu yêu cầu cho từng em. Học sinh tự dự đoán, thực hiện và kiểm tra trước khi nhận phản hồi. Không dùng AI trong lượt đánh giá độc lập.",
   "task": "Nhận bảng mới: tuổi bắt đầu hưởng vé nửa giá là 7 thay vì 6, dưới 7 miễn, từ 12 vẫn nguyên giá. Sửa và thêm ca sát mốc.",
   "criterion": "Tuổi 6 cho 0, 7 cho 20.000 và 12 vẫn 40.000; nộp mã, dự đoán và kết quả chạy cá nhân.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Thu bản làm đầu tiên và lời giải thích của từng em trước khi chữa bài. Ghi riêng phần tự làm và phần cần gợi ý."
  }
 ],
 "cards": [
  [
   "Quy tắc bài toán để phát cho học sinh",
   "Tuổi là số nguyên không âm. Giá gốc 40.000 đồng. Dưới 6 miễn phí, từ 6 đến hết 11 nửa giá, từ 12 nguyên giá. Giá trị chữ không chuyển được thành tuổi phải báo nhập lại; nếu có dữ liệu sai thì chưa xuất hóa đơn hoàn tất."
  ],
  [
   "Phiếu điền vết",
   "Đoàn [5,6,12]: ghi tuổi, nhánh, giá một vé, tổng trước, tổng sau. Thử thêm [11,12], [], [-1] và đầu vào chữ “mười”. Học sinh che đáp án trước khi dự đoán."
  ],
  [
   "Đáp án tham chiếu",
   "Vết tổng của đoàn đầu: 0 → 0 → 20.000 → 60.000. Đoàn [11,12] là 60.000. Đoàn rỗng tổng 0. Lớp có thể thử biến đổi ngưỡng trên một bản sao để học sinh còn bản so sánh."
  ]
 ]
};
window.courses[6].activities = [
 [
  "Khối “nói Xin chào” tương ứng với lệnh Python nào?",
  "print(\"Xin chào\")",
  "input(\"Xin chào\")",
  "int(\"Xin chào\")"
 ],
 [
  "Lệnh print(\"Vé\", 2) hiện gì trên một dòng?",
  "Vé 2",
  "Vé2 không khoảng trắng",
  "Chỉ hiện 2"
 ],
 [
  "Người dùng gõ 12 vào input(). Kết quả ban đầu thuộc kiểu nào?",
  "Chuỗi",
  "Số nguyên",
  "Danh sách"
 ],
 [
  "#Giá trị số của int(\"07\") là bao nhiêu?",
  "7"
 ],
 [
  "Sau age = input(), vì sao so age < 6 có thể báo lỗi kiểu?",
  "Đang so chuỗi với số nguyên",
  "Tên age quá ngắn",
  "Số 6 luôn phải đổi thành 0"
 ],
 [
  "#Vé nguyên giá 40000 đồng. Một khách 14 tuổi trả bao nhiêu đồng?",
  "40000"
 ],
 [
  "Muốn đổi giá gốc một nơi, lưu vào đâu?",
  "Biến gia_goc",
  "Ba số rời ở ba nhánh",
  "Tên tệp"
 ],
 [
  "#Khách 8 tuổi được nửa giá của 40000 đồng. Vé bao nhiêu đồng?",
  "20000"
 ],
 [
  "#Một khách 5 tuổi miễn phí và một khách 13 tuổi nguyên giá 40000. Tổng bao nhiêu?",
  "40000"
 ],
 [
  "Muốn giảm nửa giá cho cả hai khoản a và b, dùng phép tính nào?",
  "(a + b) / 2",
  "a + b / 2",
  "a / 2 + b"
 ],
 [
  "Tuổi 11 nằm trong khoảng nào?",
  "6 đến hết 11",
  "Dưới 6",
  "Từ 12 trở lên"
 ],
 [
  "Nếu age < 6 thì giá 0. Với age = 5 chương trình đi đâu?",
  "Nhánh if",
  "Nhánh else",
  "Cả hai nhánh"
 ],
 [
  "Sau khi đã loại tuổi dưới 6, điều kiện nào nhận đúng nhóm nửa giá?",
  "age < 12",
  "age < 6",
  "age > 12"
 ],
 [
  "#Khách đúng 12 tuổi. Giá gốc 40000 đồng, từ 12 tuổi trả nguyên giá. Vé bao nhiêu?",
  "40000"
 ],
 [
  "Hai nhánh xử lý age < 6 và age > 6. Tuổi nào bị bỏ sót?",
  "6",
  "5",
  "7"
 ],
 [
  "#Ba khách 5, 6, 12 tuổi lần lượt trả 0, 20000, 40000 đồng. Tổng là bao nhiêu?",
  "60000"
 ],
 [
  "Vòng for age in [5, 6, 12] duyệt age theo dãy nào?",
  "5 rồi 6 rồi 12",
  "12 rồi 6 rồi 5",
  "Chỉ giá trị 5"
 ],
 [
  "#Tổng trước là 20000, vé tiếp theo là 40000. Sau total += gia, total bằng bao nhiêu?",
  "60000"
 ],
 [
  "Đặt total = 0 ở mỗi lượt lặp sẽ làm gì?",
  "Mất phần tổng các lượt trước",
  "Tăng gấp đôi tổng",
  "Tự sắp xếp tuổi"
 ],
 [
  "#Khởi tạo tổng bằng 0. Danh sách khách rỗng cho tổng bao nhiêu?",
  "0"
 ],
 [
  "Khi Python báo ValueError lúc int(\"mười\"), cần nhìn đâu trước?",
  "Dòng đổi kiểu và giá trị đầu vào",
  "Màu chữ trong trình sửa",
  "Tên thư mục"
 ],
 [
  "int(age_text) lỗi với đầu vào “6a”. Biến cần xem là gì?",
  "age_text trước khi đổi kiểu",
  "Tên hàm print",
  "Số vòng đã in"
 ],
 [
  "Sau khi tự thử mà vẫn sai, lời nhờ nào giúp học?",
  "Đưa ca lỗi và hỏi gợi ý kiểm một bước",
  "Xin đáp án để chép",
  "Bỏ kết quả đã thử"
 ],
 [
  "Để phân biệt sai tại ngưỡng 6 với sai tại ngưỡng 12, thử cặp nào?",
  "6 và 12 tuổi",
  "2 và 3 tuổi",
  "18 và 19 tuổi"
 ],
 [
  "AI bảo lỗi ở ngưỡng 12 nhưng ca 12 cho giá đúng. Em ghi gì?",
  "Ca 12 và kết quả bác bỏ giả thuyết này",
  "Xóa phép thử",
  "Chấp nhận mọi gợi ý"
 ]
];
