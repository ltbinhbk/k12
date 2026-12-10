window.courses[7] = {
  "practicePairs": {
    "1": [
      ["Cần gọi lại thao tác tìm sách nhiều nơi. Tách thành hàm nào?","tra_sach(ds, ma)","luu_so(so, tep)","in_tieu_de()","Một hàm nên có nhiệm vụ và dữ liệu vào rõ ràng."],
      ["Cần lưu sổ ra tệp sau nhiều thao tác. Tách thành hàm nào?","luu_so(so, tep)","tra_sach(ds, ma)","in_tieu_de()","Một hàm nên có nhiệm vụ và dữ liệu vào rõ ràng."]
    ],
    "2": [
      ["Gọi tim(\"B14\"), tham số ma chứa gì?","B14","C20","B14C20","Mỗi lượt gọi gán đối số của lượt đó cho tham số."],
      ["Gọi tim(\"C20\") ngay sau đó, ma trong lượt gọi mới là gì?","C20","B14","B14C20","Mỗi lượt gọi gán đối số của lượt đó cho tham số."]
    ],
    "3": [
      ["Hàm tìm được B7, bên gọi cần dùng bản ghi. Chọn thao tác nào?","return ban_ghi","return None","Chỉ in chữ “xong”","Giá trị return truyền kết quả cho bên gọi theo hợp đồng."],
      ["Không tìm thấy, hợp đồng quy định trả None. Chọn gì?","return None","return ban_ghi","Chỉ in chữ “xong”","Giá trị return truyền kết quả cho bên gọi theo hợp đồng."]
    ],
    "4": [
      ["Kho có A1, A3. Tra A2 trả gì theo quy ước None khi thiếu?","None","Bản ghi A3","Bản ghi đầu tiên","Chỉ trả bản ghi có mã khớp; không tự chọn một cuốn khác."],
      ["Kho chỉ có A1 và A3. Tra A3 bằng hàm tìm theo mã thì nhận gì?","Bản ghi A3","None","Bản ghi đầu tiên","Chỉ trả bản ghi có mã khớp; không tự chọn một cuốn khác."]
    ],
    "5": [
      ["Test tìm mã đang có B5. Kết quả mong đợi là gì?","Bản ghi B5","None","Bất kỳ bản ghi nào","Chốt kết quả mong đợi trước khi gọi hàm."],
      ["Test tìm mã thiếu khi quy ước trả None. Mong đợi gì?","None","Bản ghi B5","Bất kỳ bản ghi nào","Chốt kết quả mong đợi trước khi gọi hàm."]
    ],
    "6": [
      ["Dòng B8, Gió, rảnh có thứ tự mã, tên, trạng thái. Đâu là tên?","Gió","B8","Rảnh","Mỗi trường trong bản ghi mô tả một thuộc tính khác nhau."],
      ["Bản ghi có mã B8, tên Gió, trạng thái rảnh. Dùng giá trị nào để tra chính xác cuốn này?","B8","Gió","Rảnh","Mỗi trường trong bản ghi mô tả một thuộc tính khác nhau."]
    ],
    "7": [
      ["Duyệt đủ danh sách 5 cuốn đúng một lượt. Xem mấy bản ghi?","5","0","1","Mỗi phần tử tạo một lượt duyệt."],
      ["Duyệt danh sách rỗng. Xem mấy bản ghi?","0","5","1","Mỗi phần tử tạo một lượt duyệt."]
    ],
    "8": [
      ["B1 đang mượn, B2 rảnh. Lọc sách cho mượn ngay được mã nào?","B2","B1","Cả B1 và B2","Lọc theo trạng thái hiện tại của từng bản ghi."],
      ["Kho chỉ có B2 đang mượn và B1 vừa trả. Lọc các cuốn còn rảnh được mã nào?","B1","B2","Cả B1 và B2","Lọc theo trạng thái hiện tại của từng bản ghi."]
    ],
    "9": [
      ["Hai bản Trăng cùng tên nhưng mã A và B. Có mấy cuốn trong sổ?","2","1","0","Mỗi mã tương ứng một cuốn; trùng tên không gộp cuốn."],
      ["Bạn mượn mã B. Cần đổi trạng thái mấy bản ghi?","1","2","0","Mỗi mã tương ứng một cuốn; trùng tên không gộp cuốn."]
    ],
    "10": [
      ["Đổi tên hiển thị của sách từ Gió sang Gió Mới. Trường nào nên giữ để tra lịch sử?","Mã sách","Tên sách","Mã của mọi người mượn","Mã ổn định dùng làm định danh, tiêu đề có thể thay đổi."],
      ["Muốn danh sách hiện tiêu đề mới, sửa trường nào?","Tên sách","Mã sách","Mã của mọi người mượn","Mã ổn định dùng làm định danh, tiêu đề có thể thay đổi."]
    ],
    "11": [
      ["CSV mở đầu bằng “ten,ma”. Cột đầu chứa gì?","Tên","Mã","Trạng thái","Đọc tiêu đề để ghép đúng giá trị với tên cột."],
      ["Tệp khác mở đầu bằng “ma,ten”. Cột đầu chứa gì?","Mã","Tên","Trạng thái","Đọc tiêu đề để ghép đúng giá trị với tên cột."]
    ],
    "12": [
      ["CSV có đầu “ma,ten” và dòng “M2,Mây”. Giá trị ten là gì?","Mây","M2","ma,ten","Tách dòng theo thứ tự các cột trong tiêu đề."],
      ["Đầu tệp là “ma,ten”, một dòng là “M2,Mây”. Giá trị của cột ma là gì?","M2","Mây","ma,ten","Tách dòng theo thứ tự các cột trong tiêu đề."]
    ],
    "13": [
      ["M7 rảnh và yêu cầu mượn hợp lệ. Trạng thái sau ghi là gì?","Đang mượn","Rảnh","Xóa bản ghi","Mượn và trả là hai chuyển trạng thái ngược nhau."],
      ["M7 đang mượn, vừa trả hợp lệ. Trạng thái sau ghi là gì?","Rảnh","Đang mượn","Xóa bản ghi","Mượn và trả là hai chuyển trạng thái ngược nhau."]
    ],
    "14": [
      ["Vừa lưu cuốn mới K4. Làm sao kiểm dữ liệu còn sau khi thoát?","Mở lại tệp và tìm K4","Ghi thay đổi ra tệp","Chỉ nhìn danh sách đang mở","Kiểm lưu bền phải đọc lại dữ liệu đã ghi."],
      ["Mới sửa trong bộ nhớ. Để lần mở sau có K4, cần bước nào trước khi thoát?","Ghi thay đổi ra tệp","Mở lại tệp và tìm K4","Chỉ nhìn danh sách đang mở","Kiểm lưu bền phải đọc lại dữ liệu đã ghi."]
    ],
    "15": [
      ["Tệp yêu cầu ba cột. Dòng B2,Gió chỉ có hai cột. Xử lý dòng thế nào?","Báo thiếu cột","Thêm bản ghi vào danh sách","Xóa cả tệp","Kiểm từng dòng để giữ dữ liệu tốt và chỉ rõ dòng lỗi."],
      ["Dòng khác đủ ba cột và giá trị hợp lệ. Xử lý thế nào?","Thêm bản ghi vào danh sách","Báo thiếu cột","Xóa cả tệp","Kiểm từng dòng để giữ dữ liệu tốt và chỉ rõ dòng lỗi."]
    ],
    "16": [
      ["Duyệt từ trái sang phải [M,N,P] tìm N. Mã nào được xét đầu tiên?","M","N","P","Tìm tuần tự xét theo thứ tự và dừng khi gặp mã cần tìm."],
      ["Tìm N trong [M,N,P] bằng cách duyệt từ trái sang phải. Sau M cần xét mã nào?","N","M","P","Tìm tuần tự xét theo thứ tự và dừng khi gặp mã cần tìm."]
    ],
    "17": [
      ["Tìm D trong [A,B,C,D]. Cần bao nhiêu lần so mã?","4","2","1","Đếm từ phần tử đầu đến phần tử đầu tiên khớp."],
      ["Tìm B bằng cách duyệt [A,B,C,D] từ đầu. Cần bao nhiêu lần so?","2","4","1","Đếm từ phần tử đầu đến phần tử đầu tiên khớp."]
    ],
    "18": [
      ["Tìm tuần tự trong [K,L,M]. Mã nào tìm ra sau đúng một lần so?","K","M","L","Vị trí của mã quyết định số lượt so khi duyệt từ đầu."],
      ["Tìm tuần tự từ đầu danh sách [K,L,M]. Mã nào cần ba lần so mới thấy?","M","K","L","Vị trí của mã quyết định số lượt so khi duyệt từ đầu."]
    ],
    "19": [
      ["Gõ “Gio” thấy hai tựa gần giống. Trước khi chọn cuốn nên xem gì?","Danh sách ứng viên và mã từng cuốn","Mã B8 đã xác nhận","Mọi cuốn có chữ Gio","Tìm gần đúng gợi ứng viên, còn giao dịch cần một mã cụ thể."],
      ["Đã chọn rõ mã B8. Khi ghi giao dịch dùng gì?","Mã B8 đã xác nhận","Danh sách ứng viên và mã từng cuốn","Mọi cuốn có chữ Gio","Tìm gần đúng gợi ứng viên, còn giao dịch cần một mã cụ thể."]
    ],
    "20": [
      ["Hai cuốn có cùng tiêu đề. Dùng tên để cập nhật có nguy cơ gì?","Sửa nhầm cuốn","Sửa để mỗi cuốn có mã riêng","Xóa mọi sách trùng tên","Khóa phải phân biệt được các cuốn ngay cả khi tiêu đề giống nhau."],
      ["Hai bản ghi lại dùng trùng cả mã. Cần làm gì trước khi giao dịch?","Sửa để mỗi cuốn có mã riêng","Sửa nhầm cuốn","Xóa mọi sách trùng tên","Khóa phải phân biệt được các cuốn ngay cả khi tiêu đề giống nhau."]
    ],
    "21": [
      ["B4 vừa trả xong và đang rảnh. Gửi lại yêu cầu trả, số lượt trả thật tăng thêm mấy?","0","1","2","Chỉ ghi lượt trả khi chuyển được từ đang mượn sang rảnh."],
      ["B4 đang được mượn và vừa được trả hợp lệ. Số lượt trả thật tăng thêm bao nhiêu?","1","0","2","Chỉ ghi lượt trả khi chuyển được từ đang mượn sang rảnh."]
    ],
    "22": [
      ["Để kiểm riêng lỗi trả hai lần, số cuốn tối thiểu cần chuẩn bị là mấy?","1","2","3","Một cuốn đang mượn và hai thao tác liên tiếp đủ bộc lộ lỗi."],
      ["Muốn tái hiện lỗi trả lặp trên một cuốn đang mượn. Cần thực hiện thao tác trả mấy lần liên tiếp?","2","1","3","Một cuốn đang mượn và hai thao tác liên tiếp đủ bộc lộ lỗi."]
    ],
    "23": [
      ["Giả thuyết “ghi tệp sai”. Bằng chứng nào kiểm trực tiếp?","Nội dung tệp sau khi lưu","Giá trị hiển thị sau khi đọc lại","Số nút của ứng dụng","Kiểm nơi giả thuyết cho là có lỗi rồi so với trạng thái mong đợi."],
      ["Giả thuyết “màn hình chưa tải lại”. Kiểm gì khi tệp đã đúng?","Giá trị hiển thị sau khi đọc lại","Nội dung tệp sau khi lưu","Số nút của ứng dụng","Kiểm nơi giả thuyết cho là có lỗi rồi so với trạng thái mong đợi."]
    ],
    "24": [
      ["Sau trả sách, cả tệp vẫn ghi “đang mượn”. Ưu tiên kiểm đâu?","Bước cập nhật và ghi tệp","Bước đọc và làm mới trang","Kiểu chữ tiêu đề","So trạng thái tại từng điểm để khoanh vùng nơi dữ liệu lệch."],
      ["Tệp ghi “rảnh” nhưng trang vẫn ghi “đang mượn”. Kiểm đâu?","Bước đọc và làm mới trang","Bước cập nhật và ghi tệp","Kiểu chữ tiêu đề","So trạng thái tại từng điểm để khoanh vùng nơi dữ liệu lệch."]
    ],
    "25": [
      ["Lỗi cũ là trả lần hai sinh thêm lịch sử. Test cần đếm gì?","Số bản ghi trả trước và sau lần hai","Mã và trạng thái cả hai cuốn","Số ký tự của tên tệp","Khẳng định phải kiểm đúng hậu quả của lỗi đã sửa."],
      ["Lỗi cũ khác là đổi nhầm cuốn cùng tên. Test cần so gì?","Mã và trạng thái cả hai cuốn","Số bản ghi trả trước và sau lần hai","Số ký tự của tên tệp","Khẳng định phải kiểm đúng hậu quả của lỗi đã sửa."]
    ],
    "29": [
      ["Linh mượn K2 khi K2 đang rảnh. Tên người giữ cần ghi là ai?","Linh","Nam","Để trống","Lượt mượn hợp lệ phải ghi đúng người vừa nhận cuốn sách."],
      ["K2 đang do Nam giữ. Linh bấm mượn và bị từ chối. Sổ cần giữ tên ai?","Nam","Linh","Xóa cả hai tên","Một lượt bị từ chối phải giữ nguyên người đang mượn."]
    ],
    "32": [
      ["Sổ có hai mã X1 và X2. Sau khi lưu và mở lại, chỉ còn X2. Lỗi nào tái xuất hiện?","Mất một bản ghi","Sai trạng thái","Trùng tiêu đề","So cả tập mã lẫn trường trạng thái sau lần mở lại."],
      ["Cả hai mã còn nhưng X1 đổi từ rảnh sang đang mượn ngoài ý muốn. Lỗi nào?","Sai trạng thái","Mất một bản ghi","Trùng tiêu đề","So cả tập mã lẫn trường trạng thái sau lần mở lại."]
    ]
  },
  "examPairs": [
    [
      [2,"Hàm tra(ma) dùng cho hai mã S01 và S02. Để tái sử dụng hàm, mã cần nằm ở đâu?","Trong tham số của hàm","Cố định thành S01 trong mọi lần gọi","Chỉ ghi trong tiêu đề bảng"],
      [4,"Tìm S90 trong sổ chỉ có S10 và S11. Kết quả nào giúp bên gọi xử lý đúng?","Không tìm thấy","Trả cuốn cuối cùng","Tự mượn một cuốn bất kỳ"]
    ],
    [
      [9,"Hai cuốn cùng tên Gió nhưng có mã riêng. Khi ghi trả một cuốn cần dùng gì?","Mã cuốn thực sự được trả","Tên Gió của cả hai","Vị trí ngẫu nhiên trên kệ"],
      [8,"#Có 5 cuốn trong sổ, 2 cuốn đang được mượn. Nếu lọc đúng sách rảnh thì được mấy cuốn?","3"]
    ],
    [
      [12,"Tệp CSV quy ước đúng ba cột. Một dòng chỉ có hai trường. Nên xử lý thế nào?","Đánh dấu dòng lỗi trước khi nhập","Lấy trường thứ ba của dòng kế tiếp","Tự ghi một người mượn thật"],
      [14,"Bấm lưu xong, phép thử nào kiểm xem bản ghi mượn đã được giữ trong tệp?","Đóng rồi mở lại đúng tệp","Chỉ nhìn nút đổi màu","Kéo rộng ô tên sách"]
    ],
    [
      [17,"#Sổ theo thứ tự S09, S08, S07, S06. Tìm tuần tự S07 từ đầu cần mấy lần so mã?","3"],
      [19,"Tìm theo tên gần đúng trả về hai cuốn. Bước trước khi ghi mượn là gì?","Cho chọn đúng mã cuốn sách","Ghi mượn cả hai","Tự chọn cuốn tên ngắn"]
    ],
    [
      [23,"AI nêu nguyên nhân làm đếm hai lần trả. Để đánh giá gợi ý cần gì?","Tái hiện với một lượt mượn và hai lần trả","Chỉ đọc tên tập tin","Tăng số người mượn"],
      [25,"Sau khi sửa lỗi trả lần hai, ca thử nên khẳng định gì?","Lượt trả thứ hai không làm đổi số lượt thật","Tệp đổi màu","Mọi sách đều bị xóa tên"]
    ],
    [
      [29,"Nếu nút “Mượn” luôn báo thành công, kể cả với sách đã có người giữ, kiểm gì?","Trạng thái trước khi ghi và người mượn sau khi ghi","Thay toàn bộ tên sách","Đổi biểu tượng nút"],
      [32,"Sửa lỗi thiếu dòng khi mở lại sổ. Nên giữ phép thử nào?","Lưu hai cuốn rồi mở lại, đối chiếu cả hai mã","Chỉ thử một tệp trắng","Chỉ in tiêu đề cột"]
    ]
  ],
  "guides": [
    {
      "title": "Hàm tra cứu nên trả về gì?",
      "example": "Trong sổ mẫu, hàm tra_sach(ds, ma) nhận danh sách cùng mã và trả về bản ghi để nơi gọi quyết định cách hiển thị. Nếu không thấy mã, hàm trả về None. Như vậy cùng một hàm dùng được cho màn hình tra cứu và phiếu mượn.",
      "question": "Khi tìm mã lạ, vì sao nên trả về None thay vì bản ghi đầu tiên?",
      "answer": "Nơi gọi có thể báo không tìm thấy mà không chọn nhầm sách",
      "alternative": "Để biến mã lạ thành mã của sách đầu",
      "why": "None biểu diễn việc không có kết quả. Một bản ghi thật sẽ làm phần tiếp theo tưởng rằng đã tìm đúng."
    },
    {
      "title": "Hai cuốn sách cùng tên",
      "example": "S01 và S03 đều có tên Gió. Một cuốn đã được mượn, cuốn còn lại vẫn trên kệ. Tên sách giúp người đọc tìm kiếm, còn mã dùng để chỉ đúng từng cuốn.",
      "question": "Khi ghi lượt trả, thông tin nào giúp chọn đúng bản ghi?",
      "answer": "Mã cuốn sách",
      "alternative": "Tên Gió",
      "why": "Hai cuốn có thể cùng tên nhưng mỗi cuốn có mã riêng. Chọn theo tên sẽ dễ cập nhật nhầm."
    },
    {
      "title": "Ô trống cũng là một trường",
      "example": "Dòng CSV S08,Nắng, gồm mã, tên và người mượn. Dấu phẩy cuối giữ chỗ cho trường người mượn đang trống. Dòng S08,Nắng chỉ có hai trường.",
      "question": "Dòng nào đúng cấu trúc ba cột khi chưa có người mượn?",
      "answer": "S08,Nắng,",
      "alternative": "S08,Nắng",
      "why": "Giữ trường trống giúp phân biệt sách còn rảnh với một dòng bị thiếu cột khi nhập tệp."
    },
    {
      "title": "Khi nào tìm tuần tự dừng lại?",
      "example": "Sổ được xếp theo thứ tự S05, S02, S09. Hàm tìm so sánh từ trên xuống và dừng khi gặp đúng mã. Với S02, em đọc hai dòng.",
      "question": "Nếu mã cần tìm là S07, em cần xem bao nhiêu dòng để biết mã vắng mặt?",
      "answer": "Ba dòng",
      "alternative": "Hai dòng",
      "why": "Không có thứ tự sắp xếp nào ở đây cho phép loại dòng cuối. Chỉ sau khi xem hết mới kết luận được."
    },
    {
      "title": "Thử lại thao tác trả hai lần",
      "example": "Sách đang được B03 mượn. Lần trả đầu chuyển người mượn thành trống. Nếu vô tình bấm trả lần nữa, chương trình cần nhận ra sách đã ở trên kệ.",
      "question": "Kết quả mong đợi ở lần trả thứ hai là gì?",
      "answer": "Báo sách đã rảnh và giữ nguyên dữ liệu",
      "alternative": "Ghi thêm một lượt trả thành công",
      "why": "Một lượt mượn chỉ có một lần trả tương ứng. Ca thử này giúp phát hiện lỗi đếm hoặc ghi trùng."
    },
    {
      "title": "Dữ liệu có sống qua lần mở lại?",
      "example": "Khi em bấm mượn, màn hình lập tức hiện tên người mượn. Điều đó mới cho thấy bản đang mở đã thay đổi. Em đóng sổ rồi mở lại để kiểm tra phần lưu.",
      "question": "Nếu người mượn biến mất sau khi mở lại, nên kiểm tra gì trước?",
      "answer": "Bước ghi tệp và bước đọc lại đúng tệp",
      "alternative": "Cỡ chữ của tiêu đề",
      "why": "Hai màn hình có thể hiển thị khác nhau khi lần sau đọc dữ liệu cũ hoặc chưa ghi thành công."
    }
  ],
 "name": "Lớp 7",
 "title": "Tệp dữ liệu và sổ mượn sách",
 "goal": "Truy xuất bằng mã, dữ liệu còn sau khi mở lại, từ chối lượt mượn hoặc trả không hợp lệ.",
 "minutes": 45,
 "modules": [
  "Hàm",
  "Danh sách",
  "Tệp",
  "Tìm kiếm",
  "Độ tin cậy",
  "Đồ án và đánh giá cá nhân"
 ],
 "lessons": [
  {
   "title": "Tách thao tác tra sách",
   "question": "S01 là mã của một cuốn sách. Nếu cả màn tra cứu và phiếu mượn đều cần tìm sách theo mã, em có thể dùng chung phần nào?",
   "demo": "Tách hàm tra_sach(ds, ma) nhận danh sách và trả bản ghi khớp mã.",
   "task": "Mở phần Python và chạy mẫu. So kết quả khi tìm S01 và khi tìm mã chưa có. Chỉ ra dòng trả kết quả và dòng hiển thị.",
   "criterion": "Đổi giao diện hiển thị vẫn dùng được cùng hàm tra.",
   "materials": "Python 3; ba bản sách S01 Gió, S02 Mưa, S03 Gió; mã bạn đọc giả.",
   "support": "ds là danh sách sách. ma là mã cần tìm. Kết quả None cho biết không có cuốn khớp mã.",
   "choiceHints": ["In tất cả sách chỉ đưa danh sách lên màn hình. Phiếu mượn cần nhận lại đúng một cuốn khớp mã.", "Đổi tên lớp không đọc mã sách. Em cần một thao tác nhận danh sách cùng mã để tìm cuốn tương ứng."]
  },
  {
   "title": "Đặt tham số mã",
   "question": "Nếu hàm viết cứng S01, gọi với S02 sẽ ra gì?",
   "demo": "Thay mã cố định bằng tham số ma và chỉ nơi đối số truyền vào.",
   "task": "Chạy cùng hàm với hai mã, giữ nguyên danh sách sách giả.",
   "criterion": "Hai mã trả đúng hai bản ghi khác nhau.",
   "materials": "Python 3; ba bản sách S01 Gió, S02 Mưa, S03 Gió; mã bạn đọc giả.",
   "support": "Dùng một lời gọi có thật và một lời gọi trả None."
  },
  {
   "title": "Trả kết quả",
   "question": "Hàm in tên sách nhưng biến ket_qua lại là None. Thiếu gì?",
   "demo": "So print để quan sát và return để đưa kết quả về nơi gọi.",
   "task": "Gán k = tra_sach(ds,\"S01\"), rồi lấy tên từ k; đối chiếu bản chỉ in.",
   "criterion": "Bản dùng return cho phép đọc trường tên bên ngoài hàm.",
   "materials": "Python 3; ba bản sách S01 Gió, S02 Mưa, S03 Gió; mã bạn đọc giả.",
   "support": "Dùng một lời gọi có thật và một lời gọi trả None."
  },
  {
   "title": "Gọi với mã lạ",
   "question": "Mã S99 không tồn tại. Có lấy cuốn cuối danh sách được không?",
   "demo": "Quy ước trả None sau khi duyệt hết, bên gọi hiển thị “Không tìm thấy”.",
   "task": "Thử S01, S99 và danh sách rỗng; kiểm việc tra không đổi dữ liệu.",
   "criterion": "Mã lạ và danh sách rỗng trả None, không tạo sách mới.",
   "materials": "Python 3; ba bản sách S01 Gió, S02 Mưa, S03 Gió; mã bạn đọc giả.",
   "support": "Dùng một lời gọi có thật và một lời gọi trả None."
  },
  {
   "title": "Viết ca thử riêng",
   "question": "Một test của hàm tra cần chuẩn bị gì?",
   "demo": "Tạo danh sách hai sách mã khác nhau, xác định kết quả trước khi gọi.",
   "task": "Viết kiểm tra mã có thật và mã không có; cho bạn chạy riêng.",
   "criterion": "Hai test khẳng định đúng mã trả về và None cho mã lạ.",
   "materials": "Python 3; ba bản sách S01 Gió, S02 Mưa, S03 Gió; mã bạn đọc giả.",
   "support": "Dùng một lời gọi có thật và một lời gọi trả None."
  },
  {
   "title": "Tạo ba bản ghi",
   "question": "Ba cuốn sách cần lưu thuộc tính nào để còn cho mượn được?",
   "demo": "Tạo ba bản ghi gồm ma, ten, nguoi_muon; ô rỗng biểu thị còn trên kệ.",
   "task": "Nhập S01 Gió, S02 Mưa, S03 Gió; để S02 có người mượn B07.",
   "criterion": "Có ba mã riêng và đúng một bản đang mượn.",
   "materials": "Thẻ bản ghi ma, ten, nguoi_muon; ban đầu S02 do B07 mượn.",
   "support": "Xếp hai thẻ cùng tên cạnh nhau để tìm trường phân biệt."
  },
  {
   "title": "Duyệt danh sách",
   "question": "Khi duyệt ba sách, làm sao biết không bỏ quên cuốn cuối?",
   "demo": "Ghi nhật ký mỗi lần lặp bằng mã đang xét.",
   "task": "In tất cả mã, đổi thứ tự danh sách rồi in lần hai.",
   "criterion": "Hai lượt đều thấy đủ ba mã theo đúng thứ tự đầu vào.",
   "materials": "Thẻ bản ghi ma, ten, nguoi_muon; ban đầu S02 do B07 mượn.",
   "support": "Xếp hai thẻ cùng tên cạnh nhau để tìm trường phân biệt."
  },
  {
   "title": "Lọc sách chưa mượn",
   "question": "Chỉ cần sách còn trên kệ thì kiểm trường nào?",
   "demo": "So bản ghi có nguoi_muon rỗng với bản ghi mang B07.",
   "task": "Lọc dữ liệu mẫu rồi cho B05 mượn S01 và lọc lần nữa.",
   "criterion": "Đầu tiên trả S01,S03; sau lượt mượn chỉ còn S03.",
   "materials": "Thẻ bản ghi ma, ten, nguoi_muon; ban đầu S02 do B07 mượn.",
   "support": "Xếp hai thẻ cùng tên cạnh nhau để tìm trường phân biệt."
  },
  {
   "title": "Tìm hai tên giống nhau",
   "question": "Hai sách tên Gió có thể là hai cuốn thật khác nhau không?",
   "demo": "Xếp hai thẻ Gió cạnh nhau, chỉ mã S01 và S03.",
   "task": "Tìm theo tên rồi theo mã, liệt kê số kết quả từng cách.",
   "criterion": "Tên trả hai ứng viên; mã S03 chỉ một bản.",
   "materials": "Thẻ bản ghi ma, ten, nguoi_muon; ban đầu S02 do B07 mượn.",
   "support": "Xếp hai thẻ cùng tên cạnh nhau để tìm trường phân biệt."
  },
  {
   "title": "Chọn mã định danh",
   "question": "Đổi tên sách có làm mất liên kết với lượt mượn không?",
   "demo": "Mã bản sách ổn định trong khi tên hiển thị có thể sửa.",
   "task": "Thiết kế thẻ mượn có mã sách và mã bạn đọc giả, thử sửa tên sách.",
   "criterion": "Sau đổi tên vẫn tra đúng người mượn bằng mã sách.",
   "materials": "Thẻ bản ghi ma, ten, nguoi_muon; ban đầu S02 do B07 mượn.",
   "support": "Xếp hai thẻ cùng tên cạnh nhau để tìm trường phân biệt."
  },
  {
   "title": "Đọc tiêu đề CSV",
   "question": "Dòng ma,ten,nguoi_muon có phải là một cuốn sách không?",
   "demo": "Mở CSV UTF-8, dùng csv.DictReader lấy các tên trường từ tiêu đề.",
   "task": "Đọc hàng S01,Gió, rồi ghi ý nghĩa trường trống.",
   "criterion": "Không đếm tiêu đề thành sách; S01 còn trên kệ.",
   "materials": "Bản sao UTF-8 của CSV ba cột; một bản hợp lệ và một hàng thiếu trường.",
   "support": "Dùng csv.DictReader và xem lại tiêu đề trước khi lấy trường."
  },
  {
   "title": "Chuyển dòng thành bản ghi",
   "question": "Dòng S02,Mưa,B07 sẽ thành bản ghi nào?",
   "demo": "Nối từng ô với tiêu đề, dùng trình đọc CSV để xử lý cả tên có dấu phẩy.",
   "task": "Chuyển hai hàng sang từ điển, thêm tên sách có dấu phẩy đặt trong nháy kép.",
   "criterion": "Mã, tên và bạn đọc vẫn giữ đúng ba cột.",
   "materials": "Bản sao UTF-8 của CSV ba cột; một bản hợp lệ và một hàng thiếu trường.",
   "support": "Dùng csv.DictReader và xem lại tiêu đề trước khi lấy trường."
  },
  {
   "title": "Thêm lượt mượn",
   "question": "Nếu S02 do B07 mượn, B08 có mượn cùng bản không?",
   "demo": "Dò theo mã rồi kiểm trường người mượn trống trước khi ghi.",
   "task": "Thử B08 mượn S01 rồi B09 mượn lại S01.",
   "criterion": "Lượt đầu cập nhật thành B08, lượt sau bị từ chối và giữ B08.",
   "materials": "Bản sao UTF-8 của CSV ba cột; một bản hợp lệ và một hàng thiếu trường.",
   "support": "Dùng csv.DictReader và xem lại tiêu đề trước khi lấy trường."
  },
  {
   "title": "Lưu và mở lại",
   "question": "Nếu chỉ sửa trong bộ nhớ, đóng rồi mở lại thấy gì?",
   "demo": "Ghi CSV có tiêu đề sau thay đổi, mở tiến trình mới đọc lại.",
   "task": "Cho B07 mượn S03, lưu rồi đọc tệp từ đầu.",
   "criterion": "S03 vẫn có B07; hai sách còn lại giữ dữ liệu cũ.",
   "materials": "Bản sao UTF-8 của CSV ba cột; một bản hợp lệ và một hàng thiếu trường.",
   "support": "Dùng csv.DictReader và xem lại tiêu đề trước khi lấy trường."
  },
  {
   "title": "Thử dòng thiếu cột",
   "question": "Dòng S04,Gió khác S04,Gió, thế nào?",
   "demo": "Quy ước đủ ba cột; ô rỗng có nghĩa còn sách, thiếu cột là lỗi định dạng.",
   "task": "Trộn hàng thiếu vào bản sao, ghi số dòng và lý do yêu cầu sửa.",
   "criterion": "Phân biệt trường rỗng với trường không có; giữ nguyên dữ liệu gốc.",
   "materials": "Bản sao UTF-8 của CSV ba cột; một bản hợp lệ và một hàng thiếu trường.",
   "support": "Dùng csv.DictReader và xem lại tiêu đề trước khi lấy trường."
  },
  {
   "title": "Viết tìm tuần tự",
   "question": "Muốn tìm S03 theo thứ tự S01,S02,S03 thì bắt đầu từ đâu?",
   "demo": "Mô phỏng tìm tuần tự, dừng ngay khi mã khớp.",
   "task": "Lần bằng bút rồi viết vòng lặp trả bản khớp; thử thêm S99.",
   "criterion": "Tìm S03 ở lượt ba; S99 duyệt hết rồi báo không thấy.",
   "materials": "Danh sách cố định ba mã; bộ đếm số so sánh bắt đầu bằng 0.",
   "support": "Đánh một vạch trước mỗi lần so mã."
  },
  {
   "title": "Đếm lần so sánh",
   "question": "Một lần so sánh được đếm vào lúc nào?",
   "demo": "Đặt bộ đếm ngay trước phép so mã, khởi tạo lại mỗi lần gọi.",
   "task": "Đo S01, S02, S99 trên ba hàng rồi điền bảng.",
   "criterion": "Số so sánh lần lượt 1, 2, 3.",
   "materials": "Danh sách cố định ba mã; bộ đếm số so sánh bắt đầu bằng 0.",
   "support": "Đánh một vạch trước mỗi lần so mã."
  },
  {
   "title": "Thử ở đầu và cuối",
   "question": "Chuyển S03 từ cuối lên đầu có làm mọi phép tìm nhanh hơn không?",
   "demo": "So vết S03 và S01 ở hai thứ tự dữ liệu.",
   "task": "Chọn mã đầu, cuối; ghi riêng số lần rồi đổi cách sắp.",
   "criterion": "Lợi cho mã chuyển lên đầu nhưng có thể tăng số so cho mã khác.",
   "materials": "Danh sách cố định ba mã; bộ đếm số so sánh bắt đầu bằng 0.",
   "support": "Đánh một vạch trước mỗi lần so mã."
  },
  {
   "title": "Tìm theo tên gần giống",
   "question": "Tìm từ “gió” có nên hiển thị cả “Gió mùa” để chọn không?",
   "demo": "Chuyển về cùng kiểu chữ rồi kiểm chuỗi con để tìm ứng viên.",
   "task": "Thử “GIÓ” trên Gió, Gió mùa, Mưa; hiển thị mã kèm tên.",
   "criterion": "Có hai ứng viên; chỉ giao dịch sau khi đã chọn một mã.",
   "materials": "Danh sách cố định ba mã; bộ đếm số so sánh bắt đầu bằng 0.",
   "support": "Đánh một vạch trước mỗi lần so mã."
  },
  {
   "title": "Giải thích nhầm lẫn khi trùng tên",
   "question": "Một bạn bấm trả “Gió”. Nếu chọn cuốn đầu sẽ sai khi nào?",
   "demo": "Đặt S01 cho B01 mượn, S03 cho B02, cùng tên Gió.",
   "task": "Chọn mã S03 để trả rồi kiểm trạng thái cả hai.",
   "criterion": "S03 về rỗng, S01 vẫn của B01. Mã giải quyết tên trùng.",
   "materials": "Danh sách cố định ba mã; bộ đếm số so sánh bắt đầu bằng 0.",
   "support": "Đánh một vạch trước mỗi lần so mã."
  },
  {
   "title": "Mô phỏng trả hai lần",
   "question": "Bấm trả cùng một mã hai lần có tạo hai lần trả hợp lệ không?",
   "demo": "Chỉ cho phép trả khi đang có người mượn, lưu trạng thái trước và sau.",
   "task": "Mượn S01 rồi trả hai lần, đọc từng thông báo.",
   "criterion": "Lần trả thứ hai bị từ chối, kho còn một bản S01 trống.",
   "materials": "Tệp thử một bản S01, người mượn B07; hai thao tác trả liên tiếp.",
   "support": "Giữ một bản dữ liệu sạch cho mỗi ca thử."
  },
  {
   "title": "Tái hiện lỗi nhỏ nhất",
   "question": "Có cần tệp một trăm cuốn để tái hiện lỗi trả lặp không?",
   "demo": "Giữ một cuốn đang mượn và hai thao tác trả, bỏ dữ liệu thừa.",
   "task": "Rút ca lỗi xuống ít bước nhất vẫn thấy hiện tượng.",
   "criterion": "Phiếu có trạng thái đầu, hai thao tác và kết quả sai cụ thể.",
   "materials": "Tệp thử một bản S01, người mượn B07; hai thao tác trả liên tiếp.",
   "support": "Giữ một bản dữ liệu sạch cho mỗi ca thử."
  },
  {
   "title": "Nhờ AI nêu giả thuyết",
   "question": "Lỗi do chưa lưu tệp hay thiếu kiểm tra trạng thái mượn?",
   "demo": "GV đưa hai giả thuyết AI mô phỏng. Thử trong cùng phiên rồi mới mở lại.",
   "task": "Dự đoán tình huống phân biệt hai giả thuyết, lưu dấu vết.",
   "criterion": "Trả lặp được ngay cùng phiên là dấu hiệu cần xét kiểm tra trạng thái.",
   "materials": "Tệp thử một bản S01, người mượn B07; hai thao tác trả liên tiếp.",
   "support": "Giữ một bản dữ liệu sạch cho mỗi ca thử."
  },
  {
   "title": "Đối chiếu với dữ liệu",
   "question": "Tệp và bộ nhớ có thống nhất ngay sau khi mượn không?",
   "demo": "Chụp bản ghi trước, sau thao tác và sau khi đọc lại từ đĩa.",
   "task": "Tìm điểm đầu tiên B07 biến mất trong ca mẫu quên lưu.",
   "criterion": "Bộ nhớ đúng nhưng mở lại trống thì kiểm khâu lưu, đọc và đường dẫn.",
   "materials": "Tệp thử một bản S01, người mượn B07; hai thao tác trả liên tiếp.",
   "support": "Giữ một bản dữ liệu sạch cho mỗi ca thử."
  },
  {
   "title": "Viết test ngăn tái phát",
   "question": "Test nào sẽ báo khi lỗi trả lặp quay lại?",
   "demo": "Đặt S01 do B07 mượn, chạy hai lần trả trên dữ liệu mới của từng test.",
   "task": "Khẳng định lần đầu thành công, lần hai không hợp lệ, trường người mượn rỗng.",
   "criterion": "Bộ thử kiểm cả thông báo và trạng thái cuối; chạy lại cho cùng kết quả.",
   "materials": "Tệp thử một bản S01, người mượn B07; hai thao tác trả liên tiếp.",
   "support": "Giữ một bản dữ liệu sạch cho mỗi ca thử."
  },
  {
   "title": "Chốt người dùng và tiêu chí thành công",
   "question": "Người dùng cần nhìn thấy điều gì để biết sản phẩm đã làm đúng việc?",
   "demo": "GV đóng vai người dùng, đưa một trường hợp thành công và một trường hợp dễ nhầm. Cả lớp chuyển mong muốn thành dấu hiệu quan sát được.",
   "task": "Cho thủ thư giả thử tra S01, mượn và mở lại sổ. Hỏi dấu hiệu nào xác nhận giao dịch đã lưu.",
   "criterion": "Có tiêu chí tra đúng mã, từ chối mượn/trả sai và đọc lại được sau mở tệp.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Mở lại từ đĩa để phân biệt lỗi bộ nhớ và lỗi lưu."
  },
  {
   "title": "Phác thảo cá nhân và đọc thử",
   "question": "Nếu chỉ đưa bản phác cho bạn, chỗ nào bạn sẽ phải đoán?",
   "demo": "Mỗi em phác riêng trước khi trao đổi. Người đọc chỉ theo dấu trên bản, tác giả ghi lại điểm người đọc cần hỏi.",
   "task": "Phác trường mã sách, tên, người mượn và hai chuyển trạng thái. Cho bạn giải thích một lượt mượn bị từ chối.",
   "criterion": "Sơ đồ cho thấy còn → đang mượn → còn, kèm điều kiện từng chiều.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Mở lại từ đĩa để phân biệt lỗi bộ nhớ và lỗi lưu."
  },
  {
   "title": "Làm bản đầu cho một trường hợp",
   "question": "Trường hợp nhỏ nhất nào cho thấy ý tưởng có thể hoạt động?",
   "demo": "Chốt đầu vào và kết quả dự kiến trước khi tạo bản đầu. Chạy một lượt rồi đối chiếu từng bước.",
   "task": "Làm phiên bản một hàng S01,Gió,. Tra S01 và S99, báo kết quả trước khi thêm chức năng ghi.",
   "criterion": "Tìm thấy đúng S01 và không tạo cuốn sách cho S99.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Mở lại từ đĩa để phân biệt lỗi bộ nhớ và lỗi lưu."
  },
  {
   "title": "Hoàn thiện luồng chính",
   "question": "Hai phần làm riêng đã nối thành một lượt dùng trọn vẹn chưa?",
   "demo": "GV cho một em làm người dùng, một em theo dấu dữ liệu hoặc động tác. Sau lượt đầu, đổi vai để cả hai giải thích được phần mình làm.",
   "task": "Hoàn thiện mượn, lưu, mở lại và trả S01 cho B07. So CSV đầu/cuối ở từng bước.",
   "criterion": "S01 giữ B07 sau mở lại và về trống sau trả; không thêm một bản sách trùng.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Mở lại từ đĩa để phân biệt lỗi bộ nhớ và lỗi lưu."
  },
  {
   "title": "Thử một tình huống khác mẫu",
   "question": "Nếu đổi một điều kiện của ca mẫu, dự đoán nào phải đổi theo?",
   "demo": "Giữ bản đang chạy. Thay đúng một yếu tố trong ca thử, ghi dự đoán trước rồi khoanh vị trí đầu tiên có khác biệt.",
   "task": "Cho B08 mượn S01 đang thuộc B07, rồi thử trả hai lần sau một lượt trả hợp lệ.",
   "criterion": "Lượt mượn bị từ chối giữ B07; lượt trả thứ hai bị từ chối và vẫn chỉ một S01.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Mở lại từ đĩa để phân biệt lỗi bộ nhớ và lỗi lưu."
  },
  {
   "title": "Quan sát người dùng thử",
   "question": "Bạn ngoài nhóm sẽ sử dụng sản phẩm thế nào nếu tác giả không chỉ tay?",
   "demo": "Giao bạn thẻ nhiệm vụ và quan sát. Ghi nguyên thao tác cùng kết quả, rồi để tác giả tự tái hiện nhận xét trên chính phiên bản vừa dùng.",
   "task": "Bạn ngoài nhóm chọn sách theo tên Gió khi có S01 và S03. Quan sát cách bạn xác nhận mã rồi tái hiện.",
   "criterion": "Phiếu thử nêu mã người dùng thực sự chọn và bản ghi đã thay đổi.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Mở lại từ đĩa để phân biệt lỗi bộ nhớ và lỗi lưu."
  },
  {
   "title": "Sửa lỗi và kiểm tra lại",
   "question": "Sau khi sửa một điểm, bằng chứng nào cho thấy phần cũ vẫn hoạt động?",
   "demo": "Đặt tên hai phiên bản trước/sau. Dùng lại ca đã đạt và ca cần sửa, giữ cùng điều kiện xuất phát.",
   "task": "Sửa phần giao dịch đang chọn phần tử đầu theo tên. Thử sách tên duy nhất và hai sách cùng tên.",
   "criterion": "Ca tên duy nhất vẫn đúng; khi cùng tên chỉ cập nhật mã được chọn.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Mở lại từ đĩa để phân biệt lỗi bộ nhớ và lỗi lưu."
  },
  {
   "title": "Nghiệm thu theo tiêu chí của lớp",
   "question": "Ai khác có thể nghiệm thu sản phẩm bằng cùng bộ tiêu chí?",
   "demo": "Trao bộ ca và sản phẩm cho người kiểm. Với từng tiêu chí, yêu cầu chỉ đúng dòng dữ liệu, hành động hoặc kết quả nhìn thấy.",
   "task": "Nghiệm thu bằng tra mã lạ, mượn, mượn lặp, đóng/mở, trả và trả lặp. So cả thông báo lẫn bảng lưu.",
   "criterion": "Mượn/trả đúng đổi trạng thái đúng một bản, hai ca lặp bị từ chối, tệp mở lại đúng.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Mở lại từ đĩa để phân biệt lỗi bộ nhớ và lỗi lưu."
  },
  {
   "title": "Trình diễn và giải thích cá nhân",
   "question": "Nếu bỏ một quyết định của em, phần nào của sản phẩm sẽ thay đổi?",
   "demo": "GV gọi từng em trình diễn ngắn. Bạn cùng nhóm giữ vai người xem; GV hỏi thêm một câu về nguyên nhân và bằng chứng.",
   "task": "Từng em chỉ vào lệnh trả kết quả tra cứu hoặc dòng lưu tệp, rồi trả lời nếu bỏ bước đó thì sao.",
   "criterion": "Em tái hiện một kết quả đúng hoặc lỗi bằng trạng thái đầu xác định.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Mở lại từ đĩa để phân biệt lỗi bộ nhớ và lỗi lưu."
  },
  {
   "title": "Thử thách thay đổi độc lập",
   "question": "Yêu cầu mới làm thay đổi phần nào và phần nào vẫn phải đúng?",
   "demo": "GV giao bản đầu giống nhau và phiếu yêu cầu cho từng em. Học sinh tự dự đoán, thực hiện và kiểm tra trước khi nhận phản hồi. Không dùng AI trong lượt đánh giá độc lập.",
   "task": "Độc lập thêm S11 và S12 cùng tên Mưa, lần lượt cho hai bạn giả mượn, chỉ trả S12 rồi mở tệp lại.",
   "criterion": "S11 vẫn có người mượn, S12 trống và hai mã cùng tồn tại; giữ minh chứng sau mở lại.",
   "materials": "Tệp sách giả, bản sao ban đầu và các phiếu mượn/trả có mã bản sách.",
   "support": "Thu bản làm đầu tiên và lời giải thích của từng em trước khi chữa bài. Ghi riêng phần tự làm và phần cần gợi ý."
  }
 ],
 "cards": [
  [
   "Bộ sổ CSV tối thiểu",
   "Lưu UTF-8, tiêu đề ma,ten,nguoi_muon. Ba dòng tiếp theo: S01,Gió, rồi S02,Mưa,B07 rồi S03,Gió,. Dấu phẩy cuối tạo cột trống. Để kiểm tên có dấu phẩy, dùng dòng S04,\"Gió, mùa hạ\",."
  ],
  [
   "Chuỗi giao dịch cho người thử",
   "Khởi đầu S01 rỗng. B08 mượn S01 → chấp nhận. B09 mượn lại S01 → từ chối. Đóng/mở → vẫn hiện B08. Trả S01 → chấp nhận. Trả lần nữa → từ chối. Tra S99 → không tìm thấy."
  ],
  [
   "Phiếu kiểm độ bền dữ liệu",
   "Trước mỗi test chép bộ dữ liệu gốc thành tệp thử riêng. Sau mỗi ca ghi mã sách, người mượn mong đợi, thực tế và thông báo. Chỉ kết luận lưu thành công sau khi đọc lại từ tệp."
  ]
 ]
};
window.courses[7].activities = [
 [
  "Nên tách hàm nào để tìm một sách theo mã?",
  "tra_sach(ds, ma)",
  "in_tat_ca()",
  "doi_ten_lop()"
 ],
 [
  "Gọi tra_sach(ds, \"S02\"), tham số ma nhận gì?",
  "S02",
  "Tên bạn đọc",
  "Số lượng sách"
 ],
 [
  "Muốn phần khác dùng kết quả tra, hàm cần làm gì?",
  "Trả về bản ghi hoặc giá trị quy ước",
  "Chỉ in rồi bỏ kết quả",
  "Đổi tên hàm"
 ],
 [
  "Danh mục chỉ có S01, S02. Tra S99 nên cho gì?",
  "Không tìm thấy",
  "Bản ghi đầu tiên",
  "Tự thêm lượt mượn"
 ],
 [
  "Ca thử nào kiểm riêng chức năng tìm?",
  "Danh mục nhỏ, mã S02 và kết quả dự kiến",
  "Chỉ mở ứng dụng",
  "Chỉ đếm số dòng mã"
 ],
 [
  "Bản ghi nào đủ mã, tên và trạng thái?",
  "S01 • Dế Mèn • rảnh",
  "Dế Mèn",
  "S01 • S01"
 ],
 [
  "#Duyệt hết danh sách gồm ba sách đúng một lượt. Xem mấy bản ghi?",
  "3"
 ],
 [
  "Danh sách có S01 rảnh, S02 đang mượn. Lọc sách rảnh được gì?",
  "S01",
  "S02",
  "Cả hai"
 ],
 [
  "Hai cuốn cùng tên, khác mã. Dữ liệu hợp lý là gì?",
  "Hai bản ghi có mã riêng",
  "Gộp thành một cuốn",
  "Xóa một cuốn"
 ],
 [
  "Dùng trường nào để xác nhận đúng cuốn được trả?",
  "Mã sách duy nhất",
  "Tên sách",
  "Màu bìa"
 ],
 [
  "Dòng đầu CSV “ma,ten,trang_thai” dùng làm gì?",
  "Đặt tên các cột",
  "Ghi một lượt mượn",
  "Đếm bạn đọc"
 ],
 [
  "Dòng S03,Trăng,rảnh có giá trị cột ten là gì?",
  "Trăng",
  "S03",
  "rảnh"
 ],
 [
  "S01 đang rảnh, bạn mượn thành công. Trạng thái mới là gì?",
  "Đang mượn",
  "Vẫn rảnh",
  "Mất bản ghi"
 ],
 [
  "Để biết trạng thái được lưu lâu dài, thử gì?",
  "Đóng, mở lại rồi đọc S01",
  "Chỉ nhìn thông báo",
  "Đổi màu nút"
 ],
 [
  "Một dòng thiếu cột trạng thái. Cách đọc hợp lý là gì?",
  "Báo dòng lỗi, giữ bản ghi hợp lệ",
  "Đoán luôn đang mượn",
  "Dịch cột dòng kế lên"
 ],
 [
  ">Tra tuần tự trong S01, S02, S03 để tìm S02. Chạm các mã sẽ xét.",
  "S01",
  "S02"
 ],
 [
  "#Tìm S03 ở cuối danh sách [S01,S02,S03] bằng duyệt tuần tự. So mã mấy lần?",
  "3"
 ],
 [
  "Tìm từ đầu, trường hợp nào cần ít phép so nhất?",
  "Mã nằm đầu danh sách",
  "Mã nằm cuối",
  "Mã không tồn tại"
 ],
 [
  "Tìm gần đúng “De Men” có thể đưa ra nhiều sách. Trước khi mượn cần làm gì?",
  "Chọn và xác nhận mã cụ thể",
  "Lấy sách đầu mặc định",
  "Gộp mọi tên giống nhau"
 ],
 [
  "Tại sao tên sách không đủ làm khóa cho cuốn sách?",
  "Nhiều cuốn có thể trùng tên",
  "Tên sách luôn là số",
  "Không thể in tên"
 ],
 [
  "S01 vừa trả xong. Yêu cầu trả lại lần hai nên thế nào?",
  "Báo đã rảnh, giữ lịch sử đúng",
  "Thêm một lượt trả thật",
  "Xóa sách"
 ],
 [
  "Ca nhỏ nào kiểm hành vi trả lặp?",
  "Một sách đang mượn, hai thao tác trả liên tiếp",
  "Một nghìn sách ngẫu nhiên",
  "Không có thao tác"
 ],
 [
  "AI cho rằng trạng thái chưa được lưu. Bước tiếp theo là gì?",
  "Đọc tệp sau lần trả đầu để kiểm chứng",
  "Chép nguyên kết luận",
  "Xóa tệp"
 ],
 [
  "Tệp lưu “rảnh” nhưng màn hình báo “đang mượn”. Bằng chứng hướng tới đâu?",
  "Kiểm tra luồng đọc và hiển thị",
  "Khẳng định ngay chưa ghi",
  "Thay mọi mã sách"
 ],
 [
  "Test hồi quy sau sửa nên khẳng định gì?",
  "Trả lần hai giữ nguyên trạng thái và số lượt thật",
  "Chỉ cần chương trình mở",
  "Tên sách đổi"
 ]
];
