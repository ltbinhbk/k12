window.courses[5] = {
  "stageFigures": {
    "17": [{"hour":8, "temperatures":[22,25]}, {"hour":8, "temperatures":[22,19]}],
    "19": [{"temperatures":[26,27,26]}, {"temperatures":[26,72,26]}],
    "20": [{"hour":8, "temperatures":[2,null,3]}, {"hour":8, "temperatures":[2,0,3]}],
    "21": [{"temperatures":[20,22,24]}, {"temperatures":[20,25,24]}],
    "30": [{"temperatures":[24,null,24], "hour":7}, {"temperatures":[24,25,24], "hour":7}],
    "32": [{"temperatures":[0,2,3]}, {"temperatures":[0,2,3], "omitted":0}]
  },
  "stageExamples": [
    ["Em đọc số nào trên màn hình ngay lúc này?",
      "Ô “hiện tại” ghi 27 °C, ô “cao nhất” ghi 32 °C.", "27 °C", "Tìm nhãn hiện tại để biết số đo lúc này.",
      "Ô “hiện tại” ghi 32 °C, ô “cao nhất” cũng ghi 32 °C.", "32 °C", "Lần này số hiện tại trùng mức cao nhất."],
    ["Bạn đã biết đo lúc nào và theo thang nào chưa?",
      "9 giờ · 28", "Cần ghi đơn vị", "Mốc giờ đã có, số 28 còn thiếu thang nhiệt độ.",
      "28 °C", "Cần ghi giờ", "Đơn vị có rồi, giờ đo còn trống."],
    ["Có thể xem chênh lệch là do cách đọc của hai bạn chưa?",
      "Hai bạn đọc cùng nhiệt kế, cùng lúc, cùng chỗ.", "Có thể so cách đọc", "Cố định thời điểm và dụng cụ giúp tập trung vào người đọc.",
      "Hai bạn đọc cùng nhiệt kế, một lúc sáng và một lúc trưa.", "Cần giữ cùng thời điểm", "Nhiệt độ trong ngày có thể thay đổi giữa hai lần đọc."],
    ["Nên ghi gì vào ô đo lúc 7 giờ?",
      "Máy mất điện, màn hình tắt.", "Thiếu dữ liệu", "Không có lần đọc nào để ghi thành số.",
      "Máy hoạt động, màn hình chỉ 0 °C.", "0 °C", "Màn hình cho một giá trị cụ thể dù số đó là không."],
    ["Muốn ghép bảng theo giờ, hai dòng đã khớp chưa?",
      "A ghi 08:00, B ghi 8 giờ sáng cùng ngày.", "Cùng thời điểm", "Đổi hai cách viết về một dạng giờ sẽ thấy chúng giống nhau.",
      "A ghi 08:00, B ghi 8 giờ tối cùng ngày.", "Khác thời điểm", "8 giờ tối là 20:00. Cùng số 8 nhưng khác buổi."],

    ["Trong lượt chuyển này, trạm S làm gì?",
      "S gửi số đo cho bảng T.", "Bên gửi", "Đi theo chiều từ S tới T, gói bắt đầu tại S.",
      "T gửi lời xác nhận về S.", "Bên nhận", "Vai trò đổi khi gói mới đi theo chiều ngược."],
    ["Hai bảng Đông và Tây cùng chờ. Gói đi đến đâu?",
      "Nguồn là trạm 2, đích ghi Đông.", "Bảng Đông", "Đọc ô đích của đúng gói đang đi.",
      "Nguồn là trạm 2, đích ghi Tây.", "Bảng Tây", "Giữ nguồn, chỉ thay nơi nhận."],
    ["Mảnh mang số 2 nằm ở đâu trong bản tin ba mảnh?",
      "Đến theo thứ tự 2, 3, 1.", "Ở giữa", "Xếp lại 1, 2, 3 theo số trên mảnh.",
      "Đến theo thứ tự 1, 3, 2.", "Ở giữa", "Đến cuối vẫn cần trả về vị trí số 2 khi ghép.", "Ở cuối"],
    ["Cần đủ gói 1 đến 5. Xin lại gói nào?",
      "Đã nhận 1, 3, 4, 5.", "Gói 2", "Chỗ trống nằm ngay sau gói 1.",
      "Đã nhận 1, 2, 3, 5.", "Gói 4", "Gói 2 đã có, lần này thiếu số trước 5."],
    ["Số đo đúng ở cảm biến. Nên xem khâu nào trước?",
      "Bảng chưa nhận được hàng mới.", "Đường chuyển tới bảng", "Tìm điểm đầu tiên mà số đo chưa xuất hiện.",
      "Bảng đã có hàng mới nhưng hình chưa có điểm.", "Khâu vẽ từ bảng", "Số đo đã đến bảng, hãy dò từ hàng đó tới điểm vẽ."],

    ["Bước này đã thay đổi bảng chưa?",
      "Đọc “23 °C” thành tiếng.", "Chưa đổi", "Mắt đọc được số nhưng chưa thêm hàng.",
      "Thêm dòng “06:00, 23 °C”.", "Đã đổi", "Bảng có thêm một hàng để lần sau tìm lại."],
    ["Tên nào hợp với việc của khối?",
      "Nhận một hàng rồi thêm vào bảng.", "ghi_hang", "Tên nói rõ dữ liệu đi vào bảng.",
      "Nhận một hàng rồi đặt chấm lên hình.", "ve_diem", "Đầu vào giống nhau nhưng việc làm với hàng đã đổi."],
    ["Khối ghi(giờ, nhiệt độ) nhận nhiệt độ nào?",
      "Gọi ghi(7, 24).", "24 °C", "Nhiệt độ ở vị trí thứ hai.",
      "Gọi ghi(7, 25).", "25 °C", "Giữ nguyên giờ 7. Giá trị sau dấu phẩy thay đổi."],
    ["Mỗi lần gọi thêm một hàng. Từ hai hàng ban đầu, bảng sẽ có mấy hàng?",
      "Gọi thêm hai lần.", "4 hàng", "Hai hàng có sẵn cộng hai hàng mới.",
      "Gọi thêm ba lần.", "5 hàng", "Mỗi lần gọi thêm đúng một hàng."],
    ["Bảng chỉ nhận °C. Có thể đưa trực tiếp vào không?",
      "Gói ghi 20 °C.", "Có thể ghi", "Đơn vị trên gói đúng như đầu cột.",
      "Gói ghi 68 °F.", "Đổi đơn vị trước", "Dù hai nhiệt độ này tương đương, chép số 68 thẳng vào cột °C sẽ sai."],

    ["Trên trục giờ tăng từ trái sang phải, mốc nào ở bên trái?",
      "So 8 giờ với 11 giờ cùng ngày.", "8 giờ", "Đặt thời điểm sớm hơn về bên trái.",
      "So 14 giờ với 11 giờ cùng ngày.", "11 giờ", "Mốc 11 giờ giữ nguyên nhưng bây giờ là mốc sớm hơn."],
    ["Đường nối hai điểm đi theo hướng nào?",
      "8 giờ 22 °C, 9 giờ 25 °C.", "Đi lên", "Mốc sau cao hơn ba độ.",
      "8 giờ 22 °C, 9 giờ 19 °C.", "Đi xuống", "Mốc sau thấp hơn ba độ."],
    ["So nhiệt độ đúng 12 giờ. Ngày nào nóng hơn?",
      "Ngày A 30 °C, ngày B 28 °C.", "Ngày A", "Cùng giờ, ba mươi lớn hơn hai mươi tám.",
      "Ngày A 26 °C, ngày B 28 °C.", "Ngày B", "Chỉ số của A đã xuống thấp hơn B."],
    ["Số giữa có cần đối chiếu bản ghi gốc không?",
      "Ba lần liền nhau trong lớp là 26, 27, 26 °C.", "Chưa thấy chênh lớn", "Lần giữa chỉ lệch một độ so với hai bên.",
      "Ba lần liền nhau trong lớp là 26, 72, 26 °C.", "Đánh dấu để kiểm tra", "Số 72 khác hẳn hai bên. Xem lại nguồn trước khi sửa hay bỏ số."],
    ["8 giờ đo được 2 °C, 10 giờ được 3 °C. Vẽ mốc 9 giờ thế nào?",
      "Ô 9 giờ để trống vì máy ngắt.", "Để khoảng trống", "Chưa biết nhiệt độ, em không đặt điểm tại giờ đó.",
      "Ô 9 giờ ghi 0 °C do máy đo được.", "Đặt điểm ở vạch 0", "Có phép đo thật nên điểm vẫn có mặt."],

    ["Máy nhận xét “tăng qua từng lần”. Bảng có khớp không?",
      "20, 22, 24 °C theo thứ tự giờ.", "Khớp ba lần đo", "Cả hai lần chuyển đều đi lên.",
      "20, 25, 24 °C theo thứ tự giờ.", "Có lần giảm", "Chỉ nhìn số đầu và cuối sẽ bỏ qua lần giảm từ 25 xuống 24."],
    ["Câu nào kiểm tra ngay được bằng bảng giờ và nhiệt độ?",
      "“Lúc 10 giờ là 29 °C.”", "Tra được trong bảng", "Tìm hàng 10 giờ và đọc cột nhiệt độ.",
      "“Lúc 10 giờ cả lớp thấy nóng.”", "Cần hỏi thêm", "Bảng nhiệt độ không ghi cảm nhận của từng bạn."],
    ["Có thể bác câu “mọi lần đều dưới 30 °C” chưa?",
      "Đã thấy một hàng 29 °C.", "Chưa thể bác", "29 vẫn nằm dưới mốc 30. Cần xem các hàng khác.",
      "Đã thấy một hàng 30 °C.", "Bác được", "Đúng bằng 30 không còn là dưới 30. Chỉ một hàng này đã đủ."],
    ["Chỉ đo trong lớp sáng nay. Câu kết luận có vừa phạm vi không?",
      "“Trong ba lần đo sáng nay, cao nhất là 28 °C.”", "Đúng phạm vi", "Câu nói rõ số lần và buổi đo, giờ cần kiểm tra giá trị.",
      "“Cả tuần lớp luôn dưới 29 °C.”", "Vượt phạm vi", "Ba lần đo sáng nay không cho biết các ngày khác."],
    ["Muốn biết ngoài sân có nóng hơn trong lớp lúc 9 giờ không, còn thiếu gì?",
      "Có số trong lớp lúc 9 giờ.", "Số ngoài sân lúc 9 giờ", "Đổi vị trí nhưng giữ cùng giờ.",
      "Có số ngoài sân lúc 9 giờ.", "Số trong lớp lúc 9 giờ", "Cần đủ hai nơi ở cùng một mốc mới so được."],

    ["Quy ước NA là thiếu số đo. Em giải thích hàng này ra sao?",
      "11 giờ · NA", "Chưa biết nhiệt độ", "Giờ hẹn có trong bảng nhưng không có giá trị.",
      "11 giờ · 0 °C", "Đã đo được giá trị 0", "Em có thể chỉ vào số đo cụ thể."],
    ["Trạm gửi xong, khâu nào cần làm tiếp?",
      "Gói đã đến nơi, chưa có hàng trong bảng.", "Ghi vào bảng", "Đọc giờ và nhiệt độ trên gói, thêm đúng một hàng.",
      "Đã có hàng, chưa có chấm trên hình.", "Vẽ điểm", "Từ hàng vừa lưu, tìm vị trí trên hai trục."],
    ["Cùng nhiệt độ 25 °C, vị trí điểm thay đổi ra sao so với 9 giờ?",
      "Số đo lúc 8 giờ.", "Sang trái", "Giờ sớm hơn nên lùi sang trái và giữ độ cao.",
      "Số đo lúc 10 giờ.", "Sang phải", "Giờ muộn hơn nên sang phải, nhiệt độ vẫn như cũ."],
    ["Ba hàng ở ba giờ khác nhau. Vẽ được mấy điểm?",
      "Cả ba hàng đều có số.", "3 điểm", "Mỗi cặp giờ và số đo cho một điểm.",
      "Hàng giữa thiếu số đo.", "2 điểm", "Giữ đủ ba hàng nhưng chỉ vẽ chỗ có giá trị."],
    ["Các giờ 7, 8, 9. Có thể biết chắc nhiệt độ lúc 8 giờ không?",
      "Hai đầu đều 24 °C, giữa bị mất.", "Chưa biết", "Hai đầu bằng nhau vẫn có thể có thay đổi ở giữa.",
      "Hai đầu đều 24 °C, giữa ghi 25 °C.", "Biết là 25 °C", "Đọc giá trị đã đo tại đúng mốc cần hỏi."],

    ["Bạn nhìn hình có phân biệt ô trống với 0 °C không?",
      "Cả hai đều được vẽ ở vạch 0.", "Khó phân biệt", "Hai tình huống khác nhau lại có cùng ký hiệu.",
      "Ô thiếu để hở, số 0 có chấm ở vạch 0.", "Phân biệt được", "Khoảng hở cho thấy vị trí chưa có số đo."],
    ["Sau khi sửa lỗi, quy tắc “chỉ bỏ ô thiếu” có chạy đúng không?",
      "Bảng 0, 2, 3 vẽ đủ ba điểm.", "Đúng với bảng này", "Ô đầu là số đo thật bằng 0.",
      "Bảng 0, 2, 3 chỉ vẽ hai điểm cuối.", "Vẫn mất điểm 0", "Máy đo được 0 °C ở lần đầu, nhưng biểu đồ lại bỏ sót điểm này."],
    ["Bạn muốn kiểm câu “nóng nhất lúc 13 giờ”. Cần xem gì?",
      "Đã có hàng 13 giờ, chưa thấy các giờ khác.", "Thêm các hàng khác", "Từ “nhất” cần so với mọi mốc trong khoảng đã nêu.",
      "Đã có đủ các giờ, cùng đơn vị.", "So toàn bộ số đo", "Tìm số lớn nhất rồi xem mốc 13 giờ có đạt số ấy không."],
    ["Tìm lại điểm 14 giờ, 31 °C trong gói. Chi tiết nào sai?",
      "Gói ghi 13 giờ, 31 °C.", "Sai giờ", "Giá trị trùng nhưng vị trí ngang chưa khớp.",
      "Gói ghi 14 giờ, 30 °C.", "Sai nhiệt độ", "Mốc ngang đã đúng, cần xem lại độ cao của điểm."],
  ],
  "practicePairs": {
    "1": [
      ["Màn nhiệt kế ghi 31 °C. Số đo nhiệt độ là bao nhiêu?","31 °C","29 °C","2 °C","Đọc số đang hiện kèm đơn vị; chênh lệch hai lần đọc là đại lượng khác."],
      ["Màn chuyển sang 29 °C. Em ghi giá trị nào?","29 °C","31 °C","2 °C","Đọc số đang hiện kèm đơn vị; chênh lệch hai lần đọc là đại lượng khác."]
    ],
    "2": [
      ["Đã ghi “14 giờ, 27”. Còn thiếu gì để biết đo theo thang nào?","Đơn vị °C","Giờ đo","Tên màu của bút","Mỗi số đo cần cả thời điểm và đơn vị."],
      ["Đã ghi “27 °C” nhưng chưa biết đo lúc nào. Cần thêm gì?","Giờ đo","Đơn vị °C","Tên màu của bút","Mỗi số đo cần cả thời điểm và đơn vị."]
    ],
    "3": [
      ["Muốn so cách đọc của hai bạn, nên cho họ đọc dụng cụ thế nào?","Cùng nhiệt kế tại cùng chỗ và lúc","Vị trí đo","Đơn vị ghi ở mỗi bạn","Giữ các yếu tố khác giống nhau để so đúng yếu tố đang xét."],
      ["Muốn so hai vị trí trong phòng cùng lúc, yếu tố cần thay đổi là gì?","Vị trí đo","Cùng nhiệt kế tại cùng chỗ và lúc","Đơn vị ghi ở mỗi bạn","Giữ các yếu tố khác giống nhau để so đúng yếu tố đang xét."]
    ],
    "4": [
      ["Cảm biến ngắt lúc 9 giờ. Ô dữ liệu lúc ấy nên ghi gì?","Thiếu số đo","0 °C","Lấy số giờ trước điền vào","Mất dữ liệu khác với đo được số không."],
      ["Nhiệt kế thực sự chỉ đúng 0 °C lúc 7 giờ. Ô ấy ghi gì?","0 °C","Thiếu số đo","Lấy số giờ trước điền vào","Mất dữ liệu khác với đo được số không."]
    ],
    "5": [
      ["Hai bảng cùng dùng °C nhưng một bảng không ghi giờ. Cần bổ sung gì để ghép dòng?","Mốc giờ đo","Quy đổi về cùng thang đo","Sắp màu chữ giống nhau","Ghép cùng thời điểm rồi so các số cùng đơn vị."],
      ["Hai bảng đã đủ giờ, một dùng °F. Trước khi so giá trị cần làm gì?","Quy đổi về cùng thang đo","Mốc giờ đo","Sắp màu chữ giống nhau","Ghép cùng thời điểm rồi so các số cùng đơn vị."]
    ],
    "6": [
      ["Máy A đo nhiệt rồi gửi cho B để hiển thị. Bên gửi số đo là ai?","Máy A","Máy B","Cả hai đều chỉ nhận","Đi theo chiều của gói để xác định vai trò gửi và nhận."],
      ["Trạm A gửi gói số đo cho bảng B. Bên nhận gói là ai?","Máy B","Máy A","Cả hai đều chỉ nhận","Đi theo chiều của gói để xác định vai trò gửi và nhận."]
    ],
    "7": [
      ["Gói từ trạm X cần tới bảng Y. Ô đích ghi gì?","Y","X","Giá trị nhiệt độ","Địa chỉ đích chỉ nơi nhận của từng lần chuyển."],
      ["Bảng Y gửi xác nhận ngược về X. Ô đích của gói mới ghi gì?","X","Y","Giá trị nhiệt độ","Địa chỉ đích chỉ nơi nhận của từng lần chuyển."]
    ],
    "8": [
      ["Bản tin đến theo thứ tự mảnh 3, 1, 2. Khi ghép phải đặt mảnh nào đầu?","Mảnh 1","Mảnh 3","Mảnh 2","Dùng số thứ tự trên mảnh, không dùng thứ tự đến."],
      ["Trong cùng bản tin ba mảnh, mảnh nào đứng cuối sau khi ghép?","Mảnh 3","Mảnh 1","Mảnh 2","Dùng số thứ tự trên mảnh, không dùng thứ tự đến."]
    ],
    "9": [
      ["Đợi bốn gói nhưng chỉ thấy 1, 2, 4. Xin lại gói nào?","Gói 3","Gói 1","Gói 4","So các số đã nhận với dãy đủ từ 1 đến 4."],
      ["Một bản tin được chia thành bốn gói số 1 đến 4. Đã nhận 2, 3, 4. Cần xin gói nào?","Gói 1","Gói 3","Gói 4","So các số đã nhận với dãy đủ từ 1 đến 4."]
    ],
    "10": [
      ["Chuỗi trạm đo → bộ nhận → biểu đồ. Giá trị mới sinh ra ở đâu?","Trạm đo","Biểu đồ","Nhãn địa chỉ gói tin","Lần theo số đo từ nguồn đến nơi biểu diễn."],
      ["Hàng trong bảng đã đúng. Nơi thể hiện đường nối các điểm là đâu?","Biểu đồ","Trạm đo","Nhãn địa chỉ gói tin","Lần theo số đo từ nguồn đến nơi biểu diễn."]
    ],
    "11": [
      ["Nam nhìn nhiệt kế và nói “24 độ”. Đây là bước nào?","Đọc số đo","Ghi số đo","Xóa bản tin","Đọc lấy giá trị từ dụng cụ; ghi đưa giá trị vào bảng."],
      ["Mai thêm dòng “8 giờ, 24 °C”. Đây là bước nào?","Ghi số đo","Đọc số đo","Xóa bản tin","Đọc lấy giá trị từ dụng cụ; ghi đưa giá trị vào bảng."]
    ],
    "12": [
      ["Khối chỉ đọc và trả lại nhiệt độ. Tên nào rõ việc?","doc_nhiet_do","ve_diem","lam_gi_do","Tên khối nên diễn tả thao tác chính."],
      ["Khối khác vẽ điểm từ giờ và nhiệt độ. Đặt tên gì?","ve_diem","doc_nhiet_do","lam_gi_do","Tên khối nên diễn tả thao tác chính."]
    ],
    "13": [
      ["Gọi ghi(gio, nhiet) bằng ghi(8, 25). Tham số nhiet bằng mấy?","25","8","33","Ghép từng đối số với vị trí tham số tương ứng."],
      ["Khối ghi(gio, nhiet) được gọi bằng ghi(8, 25). Tham số gio nhận số nào?","8","25","33","Ghép từng đối số với vị trí tham số tương ứng."]
    ],
    "14": [
      ["Bảng đã có một hàng. Gọi khối thêm hàng bốn lần. Tổng bao nhiêu hàng?","5","4","1","Cộng số lần gọi vào số hàng ban đầu."],
      ["Bảng đang rỗng. Gọi khối thêm một hàng bốn lần. Bảng có mấy hàng?","4","5","1","Cộng số lần gọi vào số hàng ban đầu."]
    ],
    "15": [
      ["Cột °C chứa số 68 đo bằng °F. Cần sửa gì?","Đổi giá trị từ °F sang °C","Sửa đơn vị ở tiêu đề","Xóa mọi số 0","Xác định lỗi nằm ở giá trị hay ở nhãn trước khi sửa."],
      ["Tất cả số đều đo bằng °C nhưng tiêu đề gõ nhầm °F. Cần sửa gì?","Sửa đơn vị ở tiêu đề","Đổi giá trị từ °F sang °C","Xóa mọi số 0","Xác định lỗi nằm ở giá trị hay ở nhãn trước khi sửa."]
    ],
    "16": [
      ["Biểu đồ nhiệt độ theo giờ. Nhãn 7h, 8h, 9h đặt ở trục nào?","Trục ngang","Trục dọc","Chú giải màu","Trục thời gian xác định vị trí ngang, số đo xác định độ cao."],
      ["Biểu đồ nhiệt độ theo giờ đặt giờ trên trục ngang. Các mốc 20, 25, 30 °C nằm ở đâu?","Trục dọc","Trục ngang","Chú giải màu","Trục thời gian xác định vị trí ngang, số đo xác định độ cao."]
    ],
    "17": [
      ["Từ 8h đến 9h số đo giảm từ 28 xuống 25 °C. Đường nối đi thế nào?","Đi xuống","Nằm ngang","Đi lên","Đọc chênh lệch nhiệt độ giữa hai thời điểm liên tiếp."],
      ["Từ 9h đến 10h số đo giữ nguyên 25 °C. Đường nối thế nào?","Nằm ngang","Đi xuống","Đi lên","Đọc chênh lệch nhiệt độ giữa hai thời điểm liên tiếp."]
    ],
    "18": [
      ["Cùng 9h, A=24, B=30 °C. B cao hơn mấy độ?","6","3","9","Lấy số lớn trừ số nhỏ ở cùng một giờ."],
      ["Cùng 11h, A=31, B=28 °C. A cao hơn mấy độ?","3","6","9","Lấy số lớn trừ số nhỏ ở cùng một giờ."]
    ],
    "19": [
      ["Dãy số trong lớp là 24, 25, 92, 25 °C. Kiểm lại số nào trước?","92 °C","−40 °C","26 °C","Số rất khác lân cận cần đối chiếu nguồn đo trước khi sửa."],
      ["Dãy khác là 26, −40, 27 °C. Kiểm lại số nào trước?","−40 °C","92 °C","26 °C","Số rất khác lân cận cần đối chiếu nguồn đo trước khi sửa."]
    ],
    "20": [
      ["Trên biểu đồ, máy mất kết nối lúc 8h. Biểu diễn thế nào?","Để khoảng thiếu tại 8h","Đặt điểm tại mức 0 ở 9h","Nối cả hai ô về mức 0","Khoảng thiếu nói chưa biết nhiệt độ; điểm 0 nói đã đo được."],
      ["Đo thật 0 °C lúc 9h. Biểu diễn thế nào?","Đặt điểm tại mức 0 ở 9h","Để khoảng thiếu tại 8h","Nối cả hai ô về mức 0","Khoảng thiếu nói chưa biết nhiệt độ; điểm 0 nói đã đo được."]
    ],
    "21": [
      ["Bảng chỉ ghi nhiệt độ một phòng lúc 8h và 9h. Phát biểu nào đọc trực tiếp được?","Nhiệt độ phòng lúc 9h","Số đo ngoài sân lúc 9h","Tên của phần mềm đo","Dữ liệu phải đúng nơi và thời điểm của phát biểu."],
      ["Muốn kiểm nhiệt độ ngoài sân lúc 9h, cần gì?","Số đo ngoài sân lúc 9h","Nhiệt độ phòng lúc 9h","Tên của phần mềm đo","Dữ liệu phải đúng nơi và thời điểm của phát biểu."]
    ],
    "22": [
      ["Để kiểm “trưa nóng hơn sáng cùng ngày”, cần hai số nào?","Sáng và trưa của ngày đó","Hai số trưa của hai ngày","Một số trưa lặp hai lần","Chọn cặp có đúng các mốc nêu trong nhận xét."],
      ["Để kiểm “trưa hôm sau nóng hơn trưa hôm trước”, cần cặp nào?","Hai số trưa của hai ngày","Sáng và trưa của ngày đó","Một số trưa lặp hai lần","Chọn cặp có đúng các mốc nêu trong nhận xét."]
    ],
    "23": [
      ["AI nói “mọi số đều trên 25”. Số nào đủ bác bỏ?","24","27","Chưa có số đo","Chỉ một số đo trái với từ “mọi” đã là phản ví dụ."],
      ["AI nói “mọi số đều dưới 25”. Số nào bác bỏ?","27","24","Chưa có số đo","Chỉ một số đo trái với từ “mọi” đã là phản ví dụ."]
    ],
    "24": [
      ["Mới đo A và B lúc 8h, A cao hơn. Viết kết luận nào?","A cao hơn B lúc 8h đã đo","B cao hơn A lúc 15h đã đo","A luôn cao hơn B","Nêu rõ mốc giờ mà bằng chứng hỗ trợ."],
      ["Sang 15h, B cao hơn A. Riêng mốc 15h nên ghi gì?","B cao hơn A lúc 15h đã đo","A cao hơn B lúc 8h đã đo","A luôn cao hơn B","Nêu rõ mốc giờ mà bằng chứng hỗ trợ."]
    ],
    "25": [
      ["Chỉ có số buổi sáng. Muốn kiểm lúc tối có lạnh hơn, cần gì?","Đo thêm buổi tối","Đo ngoài vườn cùng giờ","Nhân đôi số trong nhà","Bổ sung phép đo ở đúng điều kiện còn thiếu."],
      ["Đã đủ sáng và tối ở trong nhà. Muốn so với ngoài vườn, cần gì?","Đo ngoài vườn cùng giờ","Đo thêm buổi tối","Nhân đôi số trong nhà","Bổ sung phép đo ở đúng điều kiện còn thiếu."]
    ],
    "28": [
      ["Trạm báo 14h 26 °C, bảng lại ghi 14h 62 °C. Sai khác ở trường nào?","Giá trị nhiệt độ","Mốc giờ","Đơn vị °C","Đối chiếu riêng từng trường của cùng bản ghi."],
      ["Trạm và bảng đều ghi 26 °C nhưng bảng ghi 15h thay vì 14h. Sai khác ở đâu?","Mốc giờ","Giá trị nhiệt độ","Đơn vị °C","Đối chiếu riêng từng trường của cùng bản ghi."]
    ],
    "32": [
      ["Bảng 7h đúng 21 °C nhưng biểu đồ vẽ điểm ở 9h. Kiểm ánh xạ nào?","Giờ sang trục ngang","Nhiệt độ sang trục dọc","Tên cảm biến sang màu nền","So từng tọa độ của điểm với hai giá trị gốc."],
      ["Giờ đúng nhưng 21 °C bị vẽ ở mức 12 °C. Kiểm ánh xạ nào?","Nhiệt độ sang trục dọc","Giờ sang trục ngang","Tên cảm biến sang màu nền","So từng tọa độ của điểm với hai giá trị gốc."]
    ]
  },
  "examPairs": [
    [
      [2,"Ghi “27” vào sổ đo nhiệt độ. Bổ sung gì để bạn so với buổi sau?","Giờ đo và đơn vị °C","Chỉ màu bút ghi","Tên ứng dụng ghi sổ"],
      [4,"Ô lúc 11 giờ bị bỏ trống do mất tín hiệu. Em nên ghi gì?","Thiếu số đo","0 °C","Bằng số lúc 10 giờ"]
    ],
    [
      [8,"#Một bản tin có bốn phần đánh số 1 đến 4. Bảng đã nhận 4, 2, 1. Còn thiếu phần số mấy?","3"],
      [9,"Một gói chưa tới. Vì sao nên yêu cầu gửi lại thay vì chép số ở gói trước?","Hai gói có thể mang giá trị khác nhau","Mọi gói luôn giống nhau","Số thứ tự tự cho biết số đo"]
    ],
    [
      [13,"Thủ tục ghi(gio, nhiet) được gọi với ghi(9, 24). Giá trị nào cần đưa vào cột nhiệt độ?","24","9","Tên thủ tục"],
      [15,"Một khối ghi nhiệt độ luôn lưu 26 dù nhận 27. Nên kiểm phần nào?","Lệnh ghi có dùng đúng tham số không","Màu nền biểu đồ","Tên lớp học"]
    ],
    [
      [18,"Lúc 10h, ngày A là 24 °C và B là 27 °C. Kết luận nào đúng?","B cao hơn A tại 10h","B cao hơn A mọi giờ","A nóng hơn B cả ngày"],
      [19,"Trạm đo 24, 25 rồi 90 °C trong lớp. Trước khi sửa bảng, nên làm gì?","Kiểm tra thiết bị và ghi nhận khả năng sai số","Tự đổi 90 thành 26","Xóa mọi lần đo"]
    ],
    [
      [23,"AI nói “mỗi lần đo sau đều cao hơn lần trước”. Dãy nào bác nhận xét đó?","20, 23, 21 °C","20, 21, 22 °C","18, 19, 20 °C"],
      [25,"Muốn kết luận về cả ngày nhưng chỉ có số đo lúc 8h, cần làm gì?","Đo thêm ở những thời điểm khác","Nhân số 8h với 24","Chỉ đổi thang màu"]
    ],
    [
      [28,"Một số 28 °C đi từ cảm biến đến bảng. Khi kiểm sản phẩm, nên so gì?","Cùng mốc giờ và giá trị ở hai đầu","Chỉ xem bảng có bao nhiêu màu","Chỉ đổi tên trạm"],
      [32,"Biểu đồ đặt số đúng dưới giờ sai trong khi bảng gốc đúng. Sửa và thử ở đâu trước?","Ghép mốc giờ với điểm vẽ rồi đối chiếu lại","Thay mọi cảm biến","Đổi tất cả số thành trung bình"]
    ]
  ],
  "guides": [
    {
      "title": "Một phép đo cần cả đơn vị",
      "example": "An ghi “8 giờ, 26 °C”. Bình chỉ ghi “26”. Con số của Bình có thể là nhiệt độ, số học sinh hoặc một phép đếm khác.",
      "question": "Để so nhiệt độ hai buổi, cần lưu thêm gì cạnh số đo?",
      "answer": "Thời điểm và đơn vị",
      "alternative": "Chỉ màu của nhiệt kế",
      "why": "Thời điểm cho biết đang so hai lúc nào. Đơn vị cho biết các số có cùng ý nghĩa hay không."
    },
    {
      "title": "Khi gói tin đến sai thứ tự",
      "example": "Trạm gửi ba mảnh dữ liệu đánh số 1, 2, 3. Bảng nhận được theo thứ tự 3, 1, 2. Số trên mảnh giúp sắp lại trước khi đọc.",
      "question": "Nếu bảng mới nhận 3 và 1, nên làm gì với mảnh số 2?",
      "answer": "Đánh dấu còn thiếu và chờ hoặc xin gửi lại",
      "alternative": "Điền số đo bằng 0",
      "why": "Số thứ tự cho biết mảnh nào chưa tới. Nó không cho biết giá trị đo chứa trong mảnh đó."
    },
    {
      "title": "Một thủ tục, nhiều lần đo",
      "example": "Thủ tục ghi_nhiet_do(t) nhận một giá trị t và thêm giá trị đó vào bảng có đơn vị °C. Lần đầu gọi với 25, lần sau gọi với 27.",
      "question": "Lần gọi thứ hai phải ghi giá trị nào?",
      "answer": "27",
      "alternative": "25",
      "why": "t nhận giá trị mới ở mỗi lần gọi. Nếu dòng nào cũng ghi 25, hãy kiểm tra có viết cố định số 25 trong thủ tục không."
    },
    {
      "title": "Khoảng trống trên biểu đồ",
      "example": "Trạm đo được 25 °C lúc 8 giờ và 29 °C lúc 12 giờ. Lúc 10 giờ trạm mất kết nối. Nếu vẽ điểm 0 °C ở giữa, đường biểu diễn sẽ có một lần tụt nhiệt không hề được đo.",
      "question": "Ở 10 giờ nên thể hiện điều gì?",
      "answer": "Một khoảng trống có ghi “thiếu số đo”",
      "alternative": "Một điểm ở 0 °C",
      "why": "Số 0 là một giá trị đo có nghĩa. Khoảng trống cho người đọc biết ta chưa có bằng chứng cho thời điểm này."
    },
    {
      "title": "Một dòng đủ để bác chữ “luôn”",
      "example": "AI nói “mọi giờ hôm nay đều nóng hơn hôm qua”. Lúc 8 giờ, hôm nay 26 °C và hôm qua 25 °C. Lúc 10 giờ, hôm nay 28 °C và hôm qua 29 °C.",
      "question": "Cặp số nào bác được nhận xét của AI?",
      "answer": "Cặp 10 giờ",
      "alternative": "Cặp 8 giờ",
      "why": "28 nhỏ hơn 29. Chỉ một thời điểm đi ngược lại cũng đủ bác bỏ chữ “mọi”, dù lúc 8 giờ nhận xét đúng."
    },
    {
      "title": "Theo dấu một số đo",
      "example": "Cảm biến ghi 27 °C lúc 9 giờ và bảng nhận đúng 27. Trên biểu đồ, con số 27 lại nằm dưới nhãn 10 giờ. Em lần từ cảm biến tới bảng rồi đến hình vẽ.",
      "question": "Nên kiểm tra bước nào trước?",
      "answer": "Bước ghép cột giờ với điểm trên biểu đồ",
      "alternative": "Thay ngay cảm biến",
      "why": "Bảng đã ghi đúng cả giờ lẫn số đo. Chỗ lệch đầu tiên xuất hiện ở bước tạo biểu đồ."
    }
  ],
 "name": "Lớp 5",
 "title": "Dữ liệu môi trường và mạng",
 "goal": "Bảng có đơn vị, xử lý giá trị thiếu, gọi lại một thủ tục và dẫn đúng số liệu cho kết luận.",
 "minutes": 35,
 "modules": [
  "Đo và ghi",
  "Mạng",
  "Thủ tục",
  "Biểu đồ",
  "Kiểm chứng AI",
  "Đồ án và đánh giá cá nhân"
 ],
 "topicPractice": [
   {
     "question": "Nhiệt kế chia mỗi vạch 2 °C. Đi lên hai vạch từ 20 °C, em đọc bao nhiêu?",
     "correct": "24 °C",
     "other": "22 °C",
     "hint": "Mỗi bước em thêm mấy độ?",
     "why": "Vạch đầu là 22 °C, vạch tiếp theo là 24 °C."
   },
   {
     "question": "Em nhận ba gói ghi 1/3, 2/3 và 2/3 cho cùng lần đo. Đã đủ chưa?",
     "correct": "Chưa đủ ba phần khác nhau",
     "other": "Đủ vì đã có ba gói",
     "hint": "Khoanh những số thứ tự bị lặp.",
     "why": "Gói 2 đến hai lần, gói 3 vẫn chưa có. Cần kiểm số thứ tự từng phần."
   },
   {
     "question": "Khối ghi(giờ, nhiệt_độ) nhận ghi(28, 9) cho lần đo 9 giờ, 28 °C. Sửa gì?",
     "correct": "Đổi thành ghi(9, 28)",
     "other": "Giữ nguyên vì có cả hai số",
     "hint": "Vị trí thứ nhất nhận dữ liệu gì?",
     "why": "Khối dùng vị trí để biết số nào là giờ. Đặt 9 ở trước để ghi đúng hàng."
   },
   {
     "question": "Đường từ 9 đến 10 giờ nằm ngang ở 27 °C, có số đo ở hai đầu. Em kết luận gì?",
     "correct": "Hai lần đo bằng nhau",
     "other": "Cả giờ không hề đổi nhiệt độ",
     "hint": "Có lần đo nào ở giữa hai đầu không?",
     "why": "Hai mốc đều 27 °C. Khoảng giữa vẫn có thể thay đổi mà ta chưa đo."
   },
   {
     "question": "AI bảo “trời mưa nên lớp mát”. Bảng chỉ có giờ và nhiệt độ. Em nên nói gì?",
     "correct": "Bảng chưa cho biết có mưa",
     "other": "Hễ mát thì chắc có mưa",
     "hint": "Tìm cột ghi tình trạng thời tiết.",
     "why": "Nhiệt độ cho biết mức nóng lạnh. Muốn xét lời giải thích ấy cần thêm thông tin về mưa."
   },
   {
     "question": "Bạn trực lớp thấy 08 giờ, 26 °C xuất hiện hai lần do nhận lại cùng bản ghi. Tính số lần đo thế nào?",
     "correct": "Tính một lần sau khi kiểm mã lần đo",
     "other": "Luôn tính hai lần",
     "hint": "Hai hàng có cùng một nguồn đo hay hai nguồn khác nhau?",
     "why": "Một lần đo có thể được gửi lại. Kiểm mã giúp tránh đếm trùng khi tổng hợp."
   }
 ],
 "lessons": [
  {
   "title": "Đọc nhiệt kế",
   "question": "Trên thang chia 1 °C, vạch chất lỏng dừng ở vạch thứ hai sau 24. Đọc bao nhiêu?",
   "example": "Từ 24 °C, đếm thêm hai vạch, lần lượt là 25 °C và 26 °C. Mỗi vạch ở nhiệt kế này ứng với 1 °C.",
   "choiceHints": ["Độ dài thường được ghi bằng mét hoặc xăng-ti-mét. Nhìn ký hiệu °C trên nhiệt kế.","Đồng hồ dùng giờ và phút. Hãy nhớ nhiệt kế cho biết nóng hay lạnh đến mức nào."],
   "demo": "GV chỉ mốc 24, đếm từng vạch đến đầu cột; với lớp thiếu nhiệt kế dùng hình thang đo.",
   "task": "Hai bạn đọc hai hình 26 và 29 °C, đối chiếu rồi đổi vai.",
   "criterion": "Em ghi 26 °C và 29 °C đúng đơn vị.",
   "materials": "Hình thang đo hoặc nhiệt kế; bảng 08h, 10h, 12h với đơn vị °C.",
   "support": "Đọc mốc lớn rồi đếm vạch nhỏ."
  },
  {
   "title": "Ghi giờ và đơn vị",
   "question": "Số “28” một mình có trả lời được lúc nào nóng nhất không?",
   "example": "28 có thể là số đo vào bất kỳ giờ nào. Ghi “10 giờ, 28 °C”, rồi so với các giờ khác mới tìm được lúc nóng nhất trong các lần đo.",
   "choiceHints": ["26 cho biết con số. Người đọc còn thiếu cả thời điểm lẫn đơn vị.","“Buổi sáng” mới cho biết một khoảng thời gian. Em còn cần số đo kèm đơn vị."],
   "demo": "GV tách mỗi lần đo thành một hàng gồm giờ, nhiệt độ, đơn vị.",
   "task": "Ghi 08:00 = 26 °C, 10:00 = 28 °C, 12:00 = 30 °C vào ba hàng.",
   "criterion": "Bạn khác đọc đúng giá trị 10:00 và đơn vị.",
   "materials": "Hình thang đo hoặc nhiệt kế; bảng 08h, 10h, 12h với đơn vị °C.",
   "support": "Đọc mốc lớn rồi đếm vạch nhỏ."
  },
  {
   "title": "Đổi người đo",
   "question": "Hai bạn đo cùng lúc, một ở nắng, một trong bóng râm. Có thể kết luận bạn nào đo sai từ hai số khác nhau không?",
   "example": "Chưa thể. Hai vị trí có thể nóng khác nhau. Muốn so cách đọc của hai bạn, hãy cho cả hai đọc cùng một nhiệt kế ở cùng chỗ, cùng lúc.",
   "choiceHints": ["Nếu đổi cả phòng lẫn dụng cụ, em khó biết khác biệt do đâu. Thử chỉ đổi người đọc.","Bỏ đơn vị khiến số đo khó hiểu. Hãy giữ điều kiện đo giống nhau."],
   "demo": "GV thống nhất cùng vị trí, thời gian chờ và cách đọc theo dụng cụ lớp dùng.",
   "task": "Đổi người đọc ở cùng vị trí, ghi hai giá trị và điều kiện đo.",
   "criterion": "Em giải thích một nguyên nhân chênh lệch và ghi điều kiện thay vì tự sửa số.",
   "materials": "Hình thang đo hoặc nhiệt kế; bảng 08h, 10h, 12h với đơn vị °C.",
   "support": "Đọc mốc lớn rồi đếm vạch nhỏ."
  },
  {
   "title": "Tìm số thiếu",
   "question": "Bảng 08h 26, 10h trống, 12h 30. Có nên điền 0 vào ô trống?",
   "example": "Ô trống nghĩa là chưa có số đo. Em ghi NA, nghĩa là thiếu dữ liệu. Ghi 0 sẽ khiến người đọc tưởng em đã đo được 0 °C.",
   "choiceHints": ["0 °C là một kết quả có thật trên nhiệt kế. Tìm ký hiệu dành riêng cho chỗ thiếu.","30 °C có thể là số đo lúc khác. Em chưa đo lúc 10 giờ nên đừng gán một con số."],
   "demo": "Phân biệt “chưa đo” với một lần đo thật bằng 0 °C.",
   "task": "Đánh dấu thiếu bằng NA, chỉ hai hàng được dùng khi tính trung bình.",
   "criterion": "Trung bình hai số có dữ liệu là 28 °C, kèm ghi chú thiếu lúc 10h.",
   "materials": "Hình thang đo hoặc nhiệt kế; bảng 08h, 10h, 12h với đơn vị °C.",
   "support": "Đọc mốc lớn rồi đếm vạch nhỏ."
  },
  {
   "title": "Tạo bảng dữ liệu sạch",
   "question": "Hai ô ghi “28 °C” và “28 độ”. Làm sao để máy dễ tính tổng?",
   "example": "Đặt tiêu đề cột là “Nhiệt độ (°C)”. Khi cả hai số cùng đơn vị, nhập riêng số 28 vào mỗi ô để máy tính trên các số.",
   "choiceHints": ["Độ C và độ F có thang khác nhau. Muốn đọc đúng từng số, em cần biết đơn vị.","Bỏ giờ sẽ làm mất các mốc để so sánh. Hãy giữ thời gian bên cạnh số đo."],
   "demo": "Tách giá trị số khỏi đơn vị trong tiêu đề; giữ bản thô để kiểm.",
   "task": "Chuẩn hóa ba hàng, giữ NA cho hàng thiếu và đối chiếu từng ô với tờ gốc.",
   "criterion": "Cột số dùng cùng đơn vị, có giờ, không tự suy ra giá trị thiếu.",
   "materials": "Hình thang đo hoặc nhiệt kế; bảng 08h, 10h, 12h với đơn vị °C.",
   "support": "Đọc mốc lớn rồi đếm vạch nhỏ."
  },
  {
   "title": "Đóng vai thiết bị gửi gói tin",
   "question": "Một bảng được chia thành ba mảnh để gửi. Làm sao bên nhận biết cách ghép lại?",
   "example": "Mỗi mảnh gọi là một gói. Ghi 1/3, 2/3, 3/3 lên từng gói để bên nhận biết thứ tự và số mảnh cần có.",
   "choiceHints": ["Bảng ở cuối đường đi để nhận kết quả. Tìm bộ phận đo rồi gửi đi.","Màn hình là nơi xem kết quả. Đâu là bộ phận tạo ra số đo?"],
   "demo": "GV chia thông điệp “08h / 26 / °C” thành ba phong bì đánh số.",
   "task": "Ba em làm bên gửi, chuyển, nhận. Người nhận ghép thông điệp từ các mảnh.",
   "criterion": "Em nêu được vai trò gói tin và dãy số đúng sau khi ghép.",
   "materials": "Phong bì có nguồn, đích, số thứ tự/tổng gói và dữ liệu.",
   "support": "Đánh số hàng nhận theo giờ đến trước khi xếp lại."
  },
  {
   "title": "Gắn địa chỉ đích",
   "question": "Hai trạm A và B cùng gửi số 28. Thẻ nào cho biết gửi đến bảng nào?",
   "example": "Nhìn địa chỉ đích trên thẻ, chẳng hạn BẢNG-A. Số 28 là nội dung, còn địa chỉ cho biết gói cần đến đâu.",
   "choiceHints": ["Người gửi có thể thay áo mà vẫn gửi đến cùng một bảng. Tìm tên của nơi nhận.","Số ghế chỉ chỗ ngồi. Nhìn lại tên được đặt cho bảng nhận gói."],
   "demo": "Viết nguồn, đích và số thứ tự ngoài phong bì; bên trong để dữ liệu.",
   "task": "Người chuyển phát sáu phong bì theo đích, bạn kiểm tra số lượng từng bàn.",
   "criterion": "Em chuyển đúng đích ngay cả khi hai gói có cùng nội dung.",
   "materials": "Phong bì có nguồn, đích, số thứ tự/tổng gói và dữ liệu.",
   "support": "Đánh số hàng nhận theo giờ đến trước khi xếp lại."
  },
  {
   "title": "Xếp lại các gói đảo thứ tự",
   "question": "Các gói đến theo thứ tự 3,1,2. Có cần đo lại nhiệt độ ngay không?",
   "example": "Cả ba gói đều đã tới. Đọc số ghi trên gói và xếp lại 1, 2, 3 rồi ghép. Em chỉ cần sắp lại thứ tự.",
   "retryHint": "Số đứng trước dấu / cho biết vị trí. Bắt đầu từ phần ghi giờ, kết thúc với đơn vị.",
   "demo": "GV sắp theo số thứ tự trước khi đọc nội dung.",
   "task": "Mỗi cặp đảo gói của một thông điệp, bạn nhận xếp lại và đọc.",
   "criterion": "Bản ghép theo 1,2,3 tái tạo đúng giờ, số đo và đơn vị.",
   "materials": "Phong bì có nguồn, đích, số thứ tự/tổng gói và dữ liệu.",
   "support": "Đánh số hàng nhận theo giờ đến trước khi xếp lại."
  },
  {
   "title": "Mô phỏng mất một gói",
   "question": "Nhận gói 1 và 3 trong tổng ba gói. Hàng bảng đã đủ chưa?",
   "example": "Trong ba ô 1, 2, 3, em mới tô được ô 1 và ô 3. Còn thiếu gói 2 nên chưa điền đủ hàng.",
   "choiceHints": ["Gói 1/3 đã tới. Viết dãy 1, 2, 3 rồi gạch hai số đã nhận.","Gói 3/3 có sẵn. Tìm vị trí còn trống ở giữa hai gói đã đến."],
   "demo": "Dùng chỗ trống cho gói 2 và một thẻ yêu cầu gửi lại.",
   "task": "Cặp học sinh tập phát hiện số còn thiếu và chỉ gửi lại đúng gói đó.",
   "criterion": "Chưa công bố số đo khi thiếu gói chứa giá trị; phục hồi được sau khi nhận lại.",
   "materials": "Phong bì có nguồn, đích, số thứ tự/tổng gói và dữ liệu.",
   "support": "Đánh số hàng nhận theo giờ đến trước khi xếp lại."
  },
  {
   "title": "Vẽ đường từ cảm biến đến bảng",
   "question": "Một số đo đi qua những đâu trước khi hiện trên bảng lớp?",
   "example": "Cảm biến tạo ra số đo, đường truyền mang gói dữ liệu đến bảng nhận. Bảng ghép thông tin rồi hiển thị kết quả.",
   "retryHint": "Xác định nơi đo trước, nơi xem kết quả sau cùng. Ở giữa cần cách đưa số đo đi.",
   "demo": "GV xếp bốn ô cảm biến – thiết bị gửi – đường truyền – bảng nhận.",
   "task": "Học sinh vẽ mũi tên và gắn một thẻ “gói 2 bị mất” đúng đoạn bị chậm.",
   "criterion": "Em lần theo được một số đo và chỉ chỗ có thể yêu cầu gửi lại.",
   "materials": "Phong bì có nguồn, đích, số thứ tự/tổng gói và dữ liệu.",
   "support": "Đánh số hàng nhận theo giờ đến trước khi xếp lại."
  },
  {
   "title": "Chia thao tác đọc và ghi",
   "question": "Việc đọc nhiệt kế và việc ghi hàng bảng có đầu ra nào khác nhau?",
   "example": "Đọc cho ra một giá trị như 26 °C. Ghi tạo một hàng có cả giờ và giá trị đó để em có thể xem lại sau.",
   "choiceHints": ["Nhìn nhiệt kế mới giúp em biết số. Sau bước nào bảng có thêm dữ liệu?","Chọn chỗ đo diễn ra trước khi có số liệu. Tìm hành động làm bảng dài thêm."],
   "demo": "GV làm mẫu một bạn đọc “27 °C”, một bạn nhận số để ghi hàng 09h.",
   "task": "Đổi người đọc và người ghi rồi viết hai thẻ chỉ dẫn riêng.",
   "criterion": "Em tách được dữ liệu chuyển tiếp là giá trị đã đo.",
   "materials": "Ba thẻ giá trị 26, 28, 30; thủ tục ghi và bảng đầu ra.",
   "support": "Đặt giá trị cụ thể vào thẻ tham số ở từng lần gọi."
  },
  {
   "title": "Đặt tên khối lệnh",
   "question": "Tên “làm việc” hay “ghi nhiệt độ” giúp bạn dùng lại khối dễ hơn?",
   "example": "“Ghi nhiệt độ” nói rõ việc khối làm. Khối lệnh được đặt tên để gọi lại khi cần còn gọi là thủ tục.",
   "choiceHints": ["Số 1 chỉ thứ tự. Bạn mới nhìn tên liệu có biết khối này lưu gì không?","Chữ x chưa gợi ra hành động. Tìm tên có cả việc cần làm lẫn dữ liệu được ghi."],
   "demo": "GV tạo khối tự định nghĩa trong Scratch hoặc thẻ thủ tục có tên ghi_nhiet_do.",
   "task": "Hai em ghép lời gọi với phần thân thêm một dòng vào bảng mô phỏng.",
   "criterion": "Em chỉ được chỗ định nghĩa và chỗ gọi cùng một thủ tục.",
   "materials": "Ba thẻ giá trị 26, 28, 30; thủ tục ghi và bảng đầu ra.",
   "support": "Đặt giá trị cụ thể vào thẻ tham số ở từng lần gọi."
  },
  {
   "title": "Thêm tham số nhiệt độ",
   "question": "Cùng một khối phải ghi 26 °C lúc 8 giờ và 29 °C lúc 10 giờ. Phần nào cần thay khi gọi?",
   "example": "Tạo hai chỗ nhận dữ liệu, gọi là tham số, cho giờ và nhiệt độ. Gọi ghi(8, 26) rồi ghi(10, 29), khối ghi hai hàng khác nhau.",
   "choiceHints": ["10:00 là thời điểm ở vị trí thứ nhất. Số nào cho biết nhiệt độ ở vị trí còn lại?","Tên ghi chỉ việc cần làm. Hai giá trị nằm trong ngoặc mới được đưa vào khối."],
   "demo": "GV thay hằng 26 bằng tham số t trong thủ tục ghi, gắn đơn vị ở tiêu đề.",
   "task": "Gọi ghi(26) và ghi(29), quan sát giá trị mỗi lần đến thân khối.",
   "criterion": "Hai hàng khác nhau dù dùng chung phần thân.",
   "materials": "Ba thẻ giá trị 26, 28, 30; thủ tục ghi và bảng đầu ra.",
   "support": "Đặt giá trị cụ thể vào thẻ tham số ở từng lần gọi."
  },
  {
   "title": "Gọi lại khối với ba giá trị",
   "question": "Nếu mỗi lần gọi ghi thêm một hàng, gọi với 26, 28 rồi 30 sẽ thêm mấy hàng?",
   "example": "Kẻ một vạch sau mỗi lần gọi. Có ba vạch nên bảng dài thêm ba hàng, dù giá trị ở mỗi hàng khác nhau.",
   "retryHint": "Bắt đầu với bảng không có hàng dữ liệu. Đánh một dấu cho từng lần gọi.",
   "demo": "GV lần theo một lời gọi trên giấy trước khi chạy cả ba.",
   "task": "Học sinh ghi dự kiến rồi chạy liên tiếp, đổi thứ tự hai lời gọi.",
   "criterion": "Ba hàng tăng theo thứ tự gọi; em không sao chép ba thân thủ tục.",
   "materials": "Ba thẻ giá trị 26, 28, 30; thủ tục ghi và bảng đầu ra.",
   "support": "Đặt giá trị cụ thể vào thẻ tham số ở từng lần gọi."
  },
  {
   "title": "Sửa lỗi sai đơn vị",
   "question": "Cảm biến gửi 86 °F nhưng bảng có tiêu đề °C. Nhận nguyên số sẽ gây gì?",
   "example": "86 °F tương ứng 30 °C. Nếu chép 86 vào cột °C, bảng sẽ báo nóng hơn thực tế 56 °C. Phải đổi cả số theo thang đo.",
   "choiceHints": ["86 °F và 86 °C chỉ hai mức nóng khác nhau. Thử nghĩ đến cả giá trị cần chuyển.","Bỏ giờ không đổi được thang đo. Kiểm tra đơn vị ghi trên từng số."],
   "demo": "GV cho quan hệ °C = (°F − 32) × 5/9 và làm mẫu 68 °F = 20 °C.",
   "task": "Nhóm chọn đổi về °C hoặc từ chối đơn vị lạ có thông báo; thử 86 °F.",
   "criterion": "Nếu đổi thì ghi 30 °C; nếu từ chối phải giữ bảng cũ và nêu lý do.",
   "materials": "Ba thẻ giá trị 26, 28, 30; thủ tục ghi và bảng đầu ra.",
   "support": "Đặt giá trị cụ thể vào thẻ tham số ở từng lần gọi."
  },
  {
   "title": "Chọn trục thời gian",
   "question": "Giờ 8, 9 và 12 có nên cách đều nhau trên trục thời gian liên tục?",
   "example": "Từ 8 đến 9 là 1 giờ, từ 9 đến 12 là 3 giờ. Nếu mỗi giờ dài một ô thì hai khoảng lần lượt dài một ô và ba ô.",
   "choiceHints": ["Từ trái sang phải em muốn thấy lúc nào sớm, lúc nào muộn. Tên bạn đo có cho biết điều ấy không?","Nhiệt độ đọc theo chiều cao. Trục ngang cần chỉ từng mốc đo."],
   "demo": "Vẽ trục ngang có mỗi khoảng bằng một giờ, trục đứng là °C.",
   "task": "Học sinh đặt mốc 08, 09, 12 và viết đơn vị cả hai trục.",
   "criterion": "Khoảng 09–12 dài gấp ba 08–09 trên thang đã chọn.",
   "materials": "Giấy kẻ trục giờ–°C hoặc bảng tính; ký hiệu NA cho lần thiếu.",
   "support": "Đọc một điểm ngược lại thành cặp giờ–giá trị."
  },
  {
   "title": "Vẽ nhiệt độ trong ngày",
   "question": "Nhiệt độ 26, 28, 30 °C tại 8, 10, 12h tạo đường như thế nào?",
   "example": "Từ 8 đến 10 giờ tăng 2 °C, từ 10 đến 12 giờ tăng thêm 2 °C. Nối ba điểm từ trái sang phải, đường đi lên ở cả hai đoạn.",
   "choiceHints": ["Đường đi xuống khi số sau nhỏ hơn số trước. Hãy so 28 với 26 một lần nữa.","Đường ngang cần các số bằng nhau. Nhìn xem 26 và 28 có cùng độ cao không."],
   "demo": "GV đặt điểm đầu từ cặp giờ–giá trị, đọc ngược lại để kiểm.",
   "task": "Mỗi cặp đặt thêm hai điểm rồi bạn chỉ giá trị lúc 10h.",
   "criterion": "Đồ thị đi lên qua đúng ba cặp, 10h đọc được 28 °C.",
   "materials": "Giấy kẻ trục giờ–°C hoặc bảng tính; ký hiệu NA cho lần thiếu.",
   "support": "Đọc một điểm ngược lại thành cặp giờ–giá trị."
  },
  {
   "title": "So hai ngày",
   "question": "Lúc 8, 10, 12 giờ, ngày A đo 26, 28, 30 °C và ngày B đo 25, 29, 29 °C. Mốc nào B nóng hơn?",
   "example": "So từng cặp cùng giờ. B thấp hơn lúc 8 giờ và 12 giờ. Chỉ ở 10 giờ, 29 °C của B cao hơn 28 °C của A.",
   "retryHint": "Em đang tìm độ chênh, lấy số lớn trừ số nhỏ tại cùng mốc 10 giờ.",
   "demo": "Vẽ hai đường cùng trục, thêm chú giải màu hoặc kiểu nét.",
   "task": "Tính chênh tại từng giờ rồi chọn một so sánh có dẫn số.",
   "criterion": "10h, B cao hơn 1 °C; không kết luận B cao hơn cả ngày.",
   "materials": "Giấy kẻ trục giờ–°C hoặc bảng tính; ký hiệu NA cho lần thiếu.",
   "support": "Đọc một điểm ngược lại thành cặp giờ–giá trị."
  },
  {
   "title": "Đánh dấu ngoại lệ",
   "question": "Bảng có 27, 28, 58, 29 °C. Ta nên xóa ngay 58 không?",
   "example": "58 khác xa ba số còn lại. Giữ nguyên bản ghi rồi so ảnh nhiệt kế hoặc đo lại, ghi lý do nếu phải sửa.",
   "choiceHints": ["30 nghe có vẻ hợp lý nhưng em chưa đo được số ấy. Tìm bằng chứng trước khi sửa.","Các lần đo khác vẫn hữu ích. Hãy xem lại riêng số khác xa những số còn lại."],
   "demo": "Khoanh giá trị bất thường, ghi nguồn và đề nghị đo hoặc kiểm bản ghi.",
   "task": "Hai bạn phân biệt số nghi ngờ với số đã xác nhận sai, giữ bản gốc.",
   "criterion": "Em đánh dấu đúng 58 và nêu cách xác minh trước khi sửa.",
   "materials": "Giấy kẻ trục giờ–°C hoặc bảng tính; ký hiệu NA cho lần thiếu.",
   "support": "Đọc một điểm ngược lại thành cặp giờ–giá trị."
  },
  {
   "title": "Giải thích vì sao thiếu số khác số 0",
   "question": "Đường rơi về 0 ở 10h trong khi lớp quên đo. Biểu đồ kể sai chuyện gì?",
   "example": "Người xem sẽ tưởng lớp lạnh xuống 0 °C lúc 10 giờ. Để khoảng trống có chú thích “thiếu số đo” sẽ cho biết đúng điều đã xảy ra.",
   "choiceHints": ["Một bên là số đo có thể đọc được trên nhiệt kế, một bên là chưa nhận được số nào.","0 nằm trên thang nhiệt độ. Nếu em ghi nó vào bảng, người đọc sẽ hiểu thế nào?"],
   "demo": "So một bản vẽ điểm 0 với một bản chừa khoảng trống và ghi chú.",
   "task": "Em sửa biểu đồ, đọc lại điều có thể nói về khoảng 8–12h.",
   "criterion": "Không có điểm tại 10h; em chỉ kết luận từ các điểm đã đo.",
   "materials": "Giấy kẻ trục giờ–°C hoặc bảng tính; ký hiệu NA cho lần thiếu.",
   "support": "Đọc một điểm ngược lại thành cặp giờ–giá trị."
  },
  {
   "title": "Đọc nhận xét mẫu về bảng",
   "question": "Một lời nhận xét mẫu nói “nhiệt độ luôn tăng”. Bảng 26,30,28 có ủng hộ không?",
   "example": "Từ 26 lên 30 là tăng, nhưng từ 30 xuống 28 là giảm. Đoạn thứ hai đủ để bác bỏ chữ “luôn” trong nhận xét đó.",
   "choiceHints": ["Bảng chỉ ghi ba thời điểm. Thử tìm nhận xét gắn với đúng một mốc trong bảng.","Dữ liệu ngày mai chưa có. Hãy tìm câu có thể đối chiếu ngay với một hàng đã đo."],
   "demo": "GV đọc lời nhận xét như một giả thuyết, chỉ từng cặp thời gian.",
   "task": "Hai em dùng mũi tên lên/xuống để kiểm với số liệu.",
   "criterion": "Cặp 30 xuống 28 bác bỏ chữ “luôn”.",
   "materials": "Bảng đo và lời nhận xét mẫu do giáo viên chuẩn bị.",
   "support": "Tách mệnh đề có số liệu khỏi câu giải thích nguyên nhân."
  },
  {
   "title": "Gạch chân phát biểu kiểm chứng được",
   "question": "Trong câu “12h nóng nhất vì sân đông”, phần nào kiểm được bằng bảng nhiệt độ?",
   "example": "So các số để xem 12 giờ có nóng nhất trong các lần đo không. Bảng không ghi số người ngoài sân nên chưa giải thích được nguyên nhân.",
   "choiceHints": ["So khác giờ sẽ trộn hai thay đổi vào nhau. Cần ghép A và B tại cùng một giờ.","Một số riêng lẻ không cho biết ngày nào cao hơn. Tìm cả hai giá trị lúc 10 giờ."],
   "demo": "Tách mệnh đề xếp hạng số với giả thuyết nguyên nhân.",
   "task": "Với 26 lúc 8h, 28 lúc 10h, 30 lúc 12h, gạch phần kiểm được.",
   "criterion": "12h cao nhất trong ba mốc; bảng không ghi số người ngoài sân.",
   "materials": "Bảng đo và lời nhận xét mẫu do giáo viên chuẩn bị.",
   "support": "Tách mệnh đề có số liệu khỏi câu giải thích nguyên nhân."
  },
  {
   "title": "Tìm một phản ví dụ",
   "question": "Bạn nói “sau 8 giờ lúc nào cũng nóng hơn 8 giờ”. Cần tìm mấy lần trái với câu ấy?",
   "example": "Chỉ cần một lần. Nếu 8 giờ đo 27 °C và 10 giờ đo 26 °C thì câu “lúc nào cũng nóng hơn” sai. Ví dụ trái như vậy gọi là phản ví dụ.",
   "choiceHints": ["So 25 của B với 26 của A. Chỉ một lần B thấp hơn đã làm chữ “luôn” không còn đúng.","Đọc từng cột riêng. 25 thuộc B, còn A là số nào?"],
   "demo": "GV đưa ngày có 08h 27 và 10h 26, cho em chỉ đúng cặp phản ví dụ.",
   "task": "Em tìm thêm một cặp bác bỏ trong bảng 25,28,24 rồi ghi giờ.",
   "criterion": "Cặp 8h 25 và 12h 24 đủ cho thấy phát biểu quá rộng.",
   "materials": "Bảng đo và lời nhận xét mẫu do giáo viên chuẩn bị.",
   "support": "Tách mệnh đề có số liệu khỏi câu giải thích nguyên nhân."
  },
  {
   "title": "Viết lại nhận xét",
   "question": "Hãy thay lời khẳng định “lớp luôn nóng” bằng câu người khác kiểm được.",
   "example": "Em có thể viết “Lúc 12 giờ ngày A, nhiệt kế trong lớp chỉ 30 °C”. Có cả ngày, giờ và số đo để người khác dò lại.",
   "choiceHints": ["Một mốc 10 giờ chưa nói được mọi mốc. Hãy giới hạn câu vào đúng thời điểm đã so.","Đề chưa cho số của những ngày sau. Tìm câu chỉ nhắc hai ngày đang xem."],
   "demo": "GV dùng cấu trúc “trong các lần đo…, giá trị… tại…”.",
   "task": "Viết lại từ bảng 26,28,30 và nhờ bạn tra đúng hàng làm bằng chứng.",
   "criterion": "Câu nêu thời điểm, đơn vị, số liệu và giới hạn trong mẫu đã đo.",
   "materials": "Bảng đo và lời nhận xét mẫu do giáo viên chuẩn bị.",
   "support": "Tách mệnh đề có số liệu khỏi câu giải thích nguyên nhân."
  },
  {
   "title": "Nêu dữ liệu cần đo thêm",
   "question": "Muốn biết mở cửa sổ có liên quan tới nhiệt độ, còn thiếu cột nào?",
   "example": "Thêm cột “Cửa sổ mở hay đóng” ở mỗi lần đo. Sau đó em mới có thể so các lần tương tự, vẫn cần xem cả nắng và thời tiết.",
   "choiceHints": ["Tên người nhập không cho biết nhiệt độ buổi chiều. Tìm các lần đo còn thiếu.","Màu làm biểu đồ dễ đọc nhưng chưa tạo ra mốc đo nào mới."],
   "demo": "GV tách yếu tố cửa, giờ và điều kiện ngoài trời; cùng lớp chọn cách ghi.",
   "task": "Đề xuất hai lượt đo cùng giờ ở ngày khác, ghi trạng thái cửa và môi trường.",
   "criterion": "Em nêu dữ liệu cần bổ sung và chưa khẳng định quan hệ nguyên nhân từ ba số.",
   "materials": "Bảng đo và lời nhận xét mẫu do giáo viên chuẩn bị.",
   "support": "Tách mệnh đề có số liệu khỏi câu giải thích nguyên nhân."
  },
  {
   "title": "Trạm đo của lớp",
   "question": "Bạn trực lớp nhìn dòng “10 giờ • NA” sẽ hiểu thế nào?",
   "starter": "Đưa bạn một hàng có số đo và một hàng thiếu. Nhờ bạn đọc to cả giờ lẫn ý nghĩa từng ô.",
   "demo": "GV đóng vai người dùng, đưa một trường hợp thành công và một trường hợp dễ nhầm. Cả lớp chuyển mong muốn thành dấu hiệu quan sát được.",
   "task": "Hỏi bạn trực lớp cần đọc gì trên bảng nhiệt độ. Thống nhất cách ghi giờ đo, đơn vị và dấu báo thiếu số đo.",
   "selfCheck": "Em đã hỏi bạn cần xem giờ, đơn vị và dấu báo thiếu ở đâu.",
   "criterion": "Tiêu chí có bảng giờ–°C, giá trị thiếu, thủ tục được gọi lại và kết luận dẫn số.",
   "materials": "Trạm lớp dùng số giả lập hoặc nhiệt kế; bảng thô, bảng sạch, đồ thị và hàm ghi.",
   "support": "Bắt đầu với ba lần đo và bảo toàn một bản dữ liệu thô."
  },
  {
   "title": "Theo một gói số đo",
   "question": "Gói mang số 26 phải đi qua những đâu để thành một điểm trên biểu đồ?",
   "starter": "Dùng một màu cho số 26. Theo nó qua từng mũi tên và ghi nơi giờ đo được ghép với số đo.",
   "demo": "Mỗi em phác riêng trước khi trao đổi. Người đọc chỉ theo dấu trên bản, tác giả ghi lại điểm người đọc cần hỏi.",
   "task": "Vẽ đường đi từ cảm biến đến bảng rồi đến biểu đồ. Ghi nơi nhận gói dữ liệu và nơi gọi khối lệnh ghi số đo.",
   "selfCheck": "Em đã theo một số đo từ cảm biến đến đúng điểm trên biểu đồ.",
   "criterion": "Sơ đồ cho biết nơi ghi đơn vị và nơi phát hiện lần đo thiếu.",
   "materials": "Trạm lớp dùng số giả lập hoặc nhiệt kế; bảng thô, bảng sạch, đồ thị và hàm ghi.",
   "support": "Bắt đầu với ba lần đo và bảo toàn một bản dữ liệu thô."
  },
  {
   "title": "Vẽ điểm đầu tiên",
   "question": "Điểm của 08 giờ, 26 °C sẽ nằm ở đâu?",
   "starter": "Dò 8 trên trục giờ và 26 trên trục nhiệt độ. So giao điểm với hàng vừa ghi trong bảng.",
   "demo": "Chốt đầu vào và kết quả dự kiến trước khi tạo bản đầu. Chạy một lượt rồi đối chiếu từng bước.",
   "task": "Thử ghi 26 °C lúc 8 giờ. Tìm hàng tương ứng trong bảng và chỉ đúng điểm đó trên biểu đồ.",
   "selfCheck": "Em đã so giờ và nhiệt độ trên bảng với điểm vừa vẽ.",
   "criterion": "Bảng và đồ thị đều đọc lại đúng 08h,26 °C.",
   "materials": "Trạm lớp dùng số giả lập hoặc nhiệt kế; bảng thô, bảng sạch, đồ thị và hàm ghi.",
   "support": "Bắt đầu với ba lần đo và bảo toàn một bản dữ liệu thô."
  },
  {
   "title": "Nối bảng đo với biểu đồ",
   "question": "Ba lần gọi khối ghi cần tạo ra bao nhiêu hàng dữ liệu và bao nhiêu điểm?",
   "starter": "Đánh số ba hàng. Bạn chỉ một hàng bất kỳ, em tìm điểm tương ứng rồi đổi vai.",
   "demo": "GV cho một em làm người dùng, một em theo dấu dữ liệu hoặc động tác. Sau lượt đầu, đổi vai để cả hai giải thích được phần mình làm.",
   "task": "Dùng cùng khối ghi cho ba lần đo của ngày A. Lúc 8 giờ là 26 °C, 10 giờ là 28 °C và 12 giờ là 30 °C. So bảng với biểu đồ rồi tìm lúc nóng nhất.",
   "selfCheck": "Em đã đối chiếu từng hàng với biểu đồ và chỉ lần đo nóng nhất.",
   "criterion": "Ba hàng đúng thời gian, đơn vị; kết luận “12h cao nhất trong ba lần đo” có số 30 °C.",
   "materials": "Trạm lớp dùng số giả lập hoặc nhiệt kế; bảng thô, bảng sạch, đồ thị và hàm ghi.",
   "support": "Bắt đầu với ba lần đo và bảo toàn một bản dữ liệu thô."
  },
  {
   "title": "Khi thiếu lần đo 10 giờ",
   "question": "Em đoán biểu đồ ngày A sẽ có mấy điểm? Ở mốc 10 giờ sẽ có gì?",
   "starter": "Mở “Thử với biểu đồ nhiệt độ”. So từng hàng với sổ đo rồi bấm “Kiểm tra bảng ngày A”.",
   "demo": "Hỏi vì sao em giữ hoặc bỏ điểm lúc 10 giờ. Đổi tình huống sang một lần nhiệt kế thực sự chỉ 0 °C và để em tự sửa biểu đồ.",
   "task": "Sổ đo ngày A ghi 26 °C lúc 8 giờ và 30 °C lúc 12 giờ. Lúc 10 giờ máy hết pin. Em hãy sửa bảng mẫu cho khớp với sổ đo.",
   "selfCheck": "Em đã chỉ được hai điểm có số đo và giải thích vì sao có khoảng trống lúc 10 giờ.",
   "criterion": "Giữ ba mốc giờ. Vẽ hai điểm ở 8 giờ và 12 giờ. Lúc 10 giờ để trống hoặc ghi NA vì máy đã hết pin. Điểm ở 0 °C chỉ đúng khi đo được 0 °C.",
   "materials": "Sổ đo ngày A, bảng mẫu và biểu đồ. Ký hiệu NA nghĩa là thiếu số đo.",
   "support": "Nhờ em đọc số đo ở từng giờ. Đến 10 giờ, hỏi máy còn hoạt động không.",
   "plotPractice": {
     "question": "Thứ Hai máy đo mưa ghi 0 mm. Thứ Ba máy hỏng cả ngày. Em vẽ biểu đồ thế nào?",
     "correct": "Thứ Hai có điểm ở 0 mm, thứ Ba ghi thiếu số đo.",
     "other": "Thứ Hai và thứ Ba đều có điểm ở 0 mm.",
     "hint": "Ngày nào máy còn hoạt động và cho em biết lượng mưa?",
     "why": "Máy đã đo được 0 mm vào thứ Hai. Thứ Ba máy hỏng nên ta chưa biết hôm ấy mưa bao nhiêu."
   }
  },
  {
   "title": "Mời bạn đọc biểu đồ",
   "question": "Bạn có phân biệt chỗ quên đo và chỗ đo được 0 °C không?",
   "starter": "Đưa bạn xem biểu đồ trước khi giải thích. Ghi chính xác cách bạn đọc mốc còn trống.",
   "demo": "Giao bạn thẻ nhiệm vụ và quan sát. Ghi nguyên thao tác cùng kết quả, rồi để tác giả tự tái hiện nhận xét trên chính phiên bản vừa dùng.",
   "task": "Nhờ bạn chỉ lúc nóng nhất và lúc thiếu số đo. Ghi lại chỗ bạn phân vân giữa ô trống và số 0.",
   "selfCheck": "Em đã ghi chỗ người xem phải hỏi lại khi đọc biểu đồ.",
   "criterion": "Em ghi lại đúng chỗ nhãn trục, chú giải hoặc dữ liệu khiến bạn phải hỏi.",
   "materials": "Trạm lớp dùng số giả lập hoặc nhiệt kế; bảng thô, bảng sạch, đồ thị và hàm ghi.",
   "support": "Bắt đầu với ba lần đo và bảo toàn một bản dữ liệu thô."
  },
  {
   "title": "Sửa chỗ thiếu số đo",
   "question": "Sửa cách vẽ ô thiếu có làm mất điểm nào ở bảng đầy đủ không?",
   "starter": "Đặt hai biểu đồ cạnh nhau, so từng điểm 8 giờ và 12 giờ rồi mới nhìn 10 giờ.",
   "demo": "Đặt tên hai phiên bản trước/sau. Dùng lại ca đã đạt và ca cần sửa, giữ cùng điều kiện xuất phát.",
   "task": "Thử ghi 0 vào ô 10 giờ của ngày A rồi thay bằng NA, nghĩa là thiếu số đo. So hai hình với hình ban đầu có đủ ba số đo.",
   "selfCheck": "Em đã so hai biểu đồ với bảng đủ và bảng thiếu số đo.",
   "criterion": "Bảng đủ vẫn có ba điểm, bảng thiếu chỉ có hai điểm thực và ghi chú.",
   "materials": "Trạm lớp dùng số giả lập hoặc nhiệt kế; bảng thô, bảng sạch, đồ thị và hàm ghi.",
   "support": "Bắt đầu với ba lần đo và bảo toàn một bản dữ liệu thô."
  },
  {
   "title": "Dò kết luận theo từng hàng",
   "question": "Nhìn một câu kết luận, bạn khác có tìm lại được hàng chứa bằng chứng không?",
   "starter": "Chọn một câu, gạch chân giờ và đơn vị. Nối câu với đúng hàng, rồi chỉ khối đã ghi hàng ấy.",
   "demo": "Trao bộ ca và sản phẩm cho người kiểm. Với từng tiêu chí, yêu cầu chỉ đúng dòng dữ liệu, hành động hoặc kết quả nhìn thấy.",
   "task": "Viết một nhận xét có đủ giờ, số đo và đơn vị. Tìm hàng làm bằng chứng cho nhận xét ấy. Chỉ khối lệnh em dùng lại để ghi số đo.",
   "selfCheck": "Em đã chỉ được hàng có giờ và nhiệt độ làm căn cứ cho nhận xét.",
   "criterion": "Nộp bảng, biểu đồ, hai lời gọi cùng thủ tục và một kết luận có giờ, số, đơn vị.",
   "materials": "Trạm lớp dùng số giả lập hoặc nhiệt kế; bảng thô, bảng sạch, đồ thị và hàm ghi.",
   "support": "Bắt đầu với ba lần đo và bảo toàn một bản dữ liệu thô."
  },
  {
   "title": "Kể đường đi của một số đo",
   "question": "Muốn kiểm một điểm trên đường vẽ, em sẽ tìm lại thông tin nào trong gói?",
   "starter": "Chọn điểm cuối rồi lần ngược về hàng dữ liệu và gói tương ứng. Nói một điều chưa biết giữa hai lần đo.",
   "demo": "GV gọi từng em trình diễn ngắn. Bạn cùng nhóm giữ vai người xem; GV hỏi thêm một câu về nguyên nhân và bằng chứng.",
   "task": "Chọn một điểm trên biểu đồ. Kể số đo đi từ gói dữ liệu vào bảng rồi lên hình thế nào. Nêu một điều em chưa thể biết từ hình này.",
   "selfCheck": "Em đã kể cách vẽ một điểm và điều chưa biết khi thiếu số đo.",
   "criterion": "Nêu trọn cặp giờ–°C và không suy ra nhiệt độ của giờ chưa đo.",
   "materials": "Trạm lớp dùng số giả lập hoặc nhiệt kế; bảng thô, bảng sạch, đồ thị và hàm ghi.",
   "support": "Bắt đầu với ba lần đo và bảo toàn một bản dữ liệu thô."
  },
  {
   "title": "Tự sửa biểu đồ khi thiếu dữ liệu",
   "question": "Khi bỏ một lần đo, em dự đoán biểu đồ và lời nhận xét sẽ thay đổi thế nào?",
   "demo": "GV giao bản đầu giống nhau và phiếu yêu cầu cho từng em. Học sinh tự dự đoán, thực hiện và kiểm tra trước khi nhận phản hồi. Không dùng AI trong lượt đánh giá độc lập.",
   "task": "Bảng ban đầu ghi 26, 28, 30 °C lúc 8, 10, 12 giờ. Tự bỏ số đo 10 giờ, sửa biểu đồ và thay câu “tăng ở mọi mốc” bằng nhận xét dựa trên dữ liệu còn lại.",
   "selfCheck": "Em đã tự sửa biểu đồ và kiểm tra câu nhận xét theo bảng mới.",
   "criterion": "Còn 26 °C lúc 8h và 30 °C lúc 12h; không khẳng định diễn biến ở 10h.",
   "materials": "Trạm lớp dùng số giả lập hoặc nhiệt kế; bảng thô, bảng sạch, đồ thị và hàm ghi.",
   "support": "Thu bản làm đầu tiên và lời giải thích của từng em trước khi chữa bài. Ghi riêng phần tự làm và phần cần gợi ý."
  }
 ],
 "cards": [
  [
   "Số liệu giả lập để nhập ngay",
   "Giờ 08:00 / 10:00 / 12:00. Ngày A 26 / 28 / 30 °C. Ngày B 25 / 29 / 29 °C. Bản thay đổi của ngày A 26 / NA / 30 °C. Dùng cùng thang trục khi so hai ngày."
  ],
  [
   "Mẫu thẻ gói và thủ tục",
   "Đích BẢNG-A; lần đo 10:00; gói 1/3 chứa giờ, gói 2/3 chứa 28, gói 3/3 chứa °C. Nếu thiếu 2/3, ghi đang chờ hoặc NA theo quy ước. Thủ tục ghi(giờ, t) thêm một hàng, giữ nguyên đơn vị đã chuẩn hóa."
  ],
  [
   "Câu chữa mẫu",
   "10h, B cao hơn A đúng 1 °C. Khi A thiếu dữ liệu lúc 10h, không tính được chênh lệch cho mốc đó. Với hai lần A còn lại, trung bình là 28 °C; đó là trung bình hai quan sát, không phải số đo lúc 10h."
  ]
 ]
};
window.courses[5].activities = [
 [
  "Nhiệt kế hiển thị 26 °C. Đại lượng đo là gì?",
  "Nhiệt độ",
  "Độ dài",
  "Thời gian"
 ],
 [
  "Dòng nào có đủ giờ, số đo và đơn vị?",
  "08:00 • 26 °C",
  "26",
  "Buổi sáng"
 ],
 [
  "Đổi người đo, muốn so kết quả công bằng nên giữ gì?",
  "Cùng vị trí, thời điểm và dụng cụ",
  "Đổi cả nhiệt kế lẫn phòng",
  "Bỏ đơn vị"
 ],
 [
  "Ô 10h chưa có số đo. Ghi gì để phân biệt với 0 °C?",
  "NA – thiếu số đo",
  "0 °C",
  "30 °C theo dự đoán"
 ],
 [
  "Bảng nào sẵn sàng so hai ngày?",
  "Cùng đơn vị, giờ rõ, ô thiếu có ký hiệu",
  "Trộn °C và °F không ghi đơn vị",
  "Xóa hết cột thời gian"
 ],
 [
  "Trong mô hình lớp, ai phát gói đầu tiên từ phép đo?",
  "Cảm biến gửi",
  "Bảng nhận",
  "Màn hình đang tắt"
 ],
 [
  "Gói cần tới BẢNG-A. Thông tin nào ghi trên phong bì?",
  "Địa chỉ đích BẢNG-A",
  "Màu áo người gửi",
  "Số ghế trong lớp"
 ],
 [
  ">Chạm các gói theo đúng thứ tự để ghép bản ghi.",
  "1/3 • 10:00",
  "2/3 • 28",
  "3/3 • °C"
 ],
 [
  "Đã nhận 1/3 và 3/3. Cần xin lại gói nào?",
  "2/3",
  "1/3",
  "3/3"
 ],
 [
  ">Đi theo một số đo từ nơi sinh ra đến nơi hiển thị.",
  "Cảm biến",
  "Đường truyền",
  "Bảng nhận"
 ],
 [
  "Đọc được 28 °C rồi thêm hàng vào bảng. Đâu là bước ghi?",
  "Thêm hàng vào bảng",
  "Nhìn nhiệt kế",
  "Chọn vị trí đo"
 ],
 [
  "Tên khối nào nói rõ việc lưu phép đo?",
  "ghi_so_do",
  "viec_1",
  "khoi_x"
 ],
 [
  "Gọi ghi(10:00, 28), tham số nhiệt độ nhận giá trị nào?",
  "28",
  "10:00",
  "Tên hàm"
 ],
 [
  "#Mỗi lần gọi ghi thêm một hàng. Gọi ba lần vào bảng rỗng, được mấy hàng?",
  "3"
 ],
 [
  "Một số đo ghi °F trong cột °C. Làm gì để so được?",
  "Đổi giá trị về cùng đơn vị",
  "Chỉ thay chữ F bằng C",
  "Xóa cột giờ"
 ],
 [
  "Biểu đồ nhiệt độ theo giờ dùng trục ngang nào?",
  "Thời gian",
  "Tên người đo",
  "Nhiệt độ cao nhất"
 ],
 [
  "Dữ liệu 26, 28, 30 °C theo giờ tăng. Đường biểu diễn thế nào?",
  "Đi lên",
  "Đi xuống",
  "Nằm ngang"
 ],
 [
  "#Lúc 10h, A là 28 °C và B là 29 °C. B cao hơn A mấy độ?",
  "1"
 ],
 [
  "Dãy 26, 28, 80 °C trong lớp có một số khác thường. Nên làm gì?",
  "Kiểm lại nguồn và phép đo 80",
  "Đổi thành 30 ngay",
  "Xóa mọi số đo"
 ],
 [
  "Tại sao không điền 0 khi mất gói đo?",
  "0 °C cũng là một số đo có nghĩa",
  "0 và thiếu luôn giống nhau",
  "0 không phải số"
 ],
 [
  "Bảng chỉ có ba thời điểm. Câu nào kiểm được trực tiếp?",
  "12h ngày A đo 30 °C",
  "Mọi ngày đều nóng",
  "Ngày mai chắc chắn 30 °C"
 ],
 [
  "Để kiểm “B cao hơn A lúc 10h”, đọc cặp nào?",
  "28 và 29 ở cùng mốc 10h",
  "26 và 30 khác giờ",
  "Chỉ số cao nhất"
 ],
 [
  "Nhận xét “B lúc nào cũng nóng hơn A”. 08h A=26, B=25 cho thấy gì?",
  "Có phản ví dụ lúc 08h",
  "Nhận xét luôn đúng",
  "Cả hai đều 25"
 ],
 [
  "B ngày thứ hai cao hơn A ở 10h. Viết lại sao cho vừa với bằng chứng?",
  "B cao hơn A tại 10h trong bảng",
  "B luôn cao hơn A",
  "B cao hơn mọi ngày sau"
 ],
 [
  "Muốn tìm mức nóng nhất cả buổi chiều, cần bổ sung gì?",
  "Số đo ở các thời điểm buổi chiều",
  "Chỉ tên người nhập",
  "Thêm màu cho biểu đồ"
 ]
];
