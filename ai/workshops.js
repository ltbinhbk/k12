"use strict";

// These IDs are also used in bookmarks and family backups.
const aiWorkshops = {
  chatgpt: {
    tool: "ChatGPT", title: "Xin một gợi ý để tự giải toán",
    idea: "Tập điều khiển cuộc trò chuyện để trợ lý gợi mở vừa đủ và em vẫn tự tìm ra đáp án.",
    material: "Một vườn hoa hình chữ nhật có chu vi 24 m. Chiều dài hơn chiều rộng 2 m. Tìm chiều dài và chiều rộng.",
    steps: [
      "Mở một cuộc trò chuyện mới. Chép đề bài mẫu rồi gửi lời nhờ bên dưới.",
      "Thử trả lời câu hỏi của trợ lý trên giấy. Nếu câu hỏi quá khó, nhờ trợ lý dùng hình vẽ hoặc chia thành một bước nhỏ hơn.",
      "Khi đã có hai số, nhờ trợ lý hỏi cách kiểm tra. Tự thay hai số vào cả điều kiện chu vi và điều kiện hiệu."
    ],
    prompt: "Hãy làm bạn luyện toán. Hỏi mình đúng một câu về nửa chu vi, chờ mình trả lời rồi mới gợi ý tiếp. Hãy giữ đáp số đến khi mình tự tìm ra.",
    sample: "Lời đáp mẫu: “Tổng chiều dài và chiều rộng bằng bao nhiêu? Gợi ý: em thử chia 24 cho 2.”",
    question: "Sau gợi ý này, em gửi lượt trả lời nào để tiếp tục tự giải?",
    options: ["Mình tính được tổng là 12 m. Hãy gợi ý cách dùng hiệu 2 m.", "Hãy viết lời giải hoàn chỉnh để mình chép.", "Mình đoán tổng là 24 m, bỏ qua bước kiểm tra nhé."],
    reason: "Hai cạnh kề có tổng bằng nửa chu vi, tức 12 m. Em đã tự làm một bước và chỉ xin hỗ trợ ở chỗ tiếp theo.",
    task: "Vẽ hai đoạn có tổng 12 m, đoạn dài hơn đoạn ngắn 2 m. Ghi hai kích thước, kiểm tra chu vi và khoanh bước em đã tự làm.",
    access: "Trong hoạt động giáo dục cho trẻ dưới 13 tuổi, người lớn trực tiếp trò chuyện với ChatGPT. Người dùng chưa đủ 18 tuổi cần sự đồng ý của cha mẹ hoặc người giám hộ. Chỉ gửi đề giả định.",
    site: "https://chatgpt.com/", sources: [
      ["Cách viết và sửa lời nhờ", "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt"],
      ["Hướng dẫn độ tuổi của OpenAI", "https://help.openai.com/en/articles/8313401-is-chatgpt-safe-for-all-ages"]
    ]
  },
  gemini: {
    tool: "Google Gemini", title: "Đọc biểu đồ từ một bức ảnh",
    idea: "Biến số liệu trên hình thành bảng, rồi kiểm từng con số trước khi sử dụng.",
    material: "Biểu đồ mẫu ghi số cây mới trồng ở ba vườn: Vườn Mây 8 cây, Vườn Nắng 12 cây, Vườn Gió 10 cây.",
    file: ["Tải ảnh biểu đồ để thực hành", "materials/bieu-do-vuon-cay.png"],
    steps: [
      "Tải ảnh biểu đồ của bài. Trong Gemini, mở cuộc trò chuyện và dùng nút thêm tệp để đính kèm ảnh.",
      "Gửi lời nhờ mẫu. Đọc từng hàng của bảng trả về, đối chiếu với tên vườn và số trên đỉnh mỗi cột.",
      "Nếu phát hiện sai, chỉ rõ tên vườn cần đọc lại. Tự tính tổng từ các số đã kiểm rồi so với lời đáp mới."
    ],
    prompt: "Hãy đọc biểu đồ đính kèm thành bảng gồm tên vườn và số cây. Ghi “chưa đọc rõ” nếu thiếu số. Sau bảng, viết phép cộng để tính tổng.",
    sample: "Bảng trả về trong tình huống mẫu ghi Mây 8, Nắng 12, Gió 16. Dòng dưới ghi tổng 36 cây.",
    question: "Đối chiếu với biểu đồ gốc, em cần sửa gì?",
    options: ["Sửa Vườn Gió thành 10 cây và tính lại tổng là 30 cây.", "Giữ tổng 36 vì đúng với bảng do trợ lý viết.", "Đổi Vườn Nắng thành 6 để tổng còn 30."],
    reason: "Phép cộng trên dữ liệu đọc nhầm vẫn có thể đúng về số học. Cột Vườn Gió ghi 10, nên tổng đúng là 8 + 12 + 10 = 30.",
    task: "Lập bảng ba hàng trên giấy hoặc trong tài liệu của em. Viết một câu so sánh hai vườn và đánh dấu hai cột làm bằng chứng.",
    access: "Việc đính kèm tệp phụ thuộc vào tài khoản Gemini. Gia đình kiểm tra quyền trong Family Link, trường kiểm tra quyền do quản trị viên cấp. Chỉ dùng ảnh mẫu, tránh ảnh có thông tin lớp hoặc khuôn mặt.",
    site: "https://gemini.google.com/", sources: [
      ["Thêm và phân tích tệp", "https://support.google.com/gemini/answer/14903178?hl=vi"],
      ["Điều kiện truy cập Gemini", "https://support.google.com/gemini/answer/13278668?hl=vi"]
    ]
  },
  notebooklm: {
    tool: "Gemini Notebook (NotebookLM)", title: "Tạo thẻ ôn từ tài liệu có sẵn",
    idea: "Tạo hai thẻ hỏi đáp và lần từ mỗi đáp án về đúng dòng trong tài liệu của em.",
    material: "Phiếu A · Thư viện Mây mở từ 8 giờ đến 11 giờ thứ bảy. Bạn đọc dùng sách tại chỗ.\nPhiếu B · Mỗi bàn đọc có bốn chỗ ngồi. Bạn đọc trả sách vào xe đẩy trước khi ra về.",
    steps: [
      "Tạo sổ tay mới. Chọn thêm nguồn dạng văn bản, dán riêng Phiếu A và Phiếu B thành hai nguồn có tên tương ứng.",
      "Chọn hai nguồn vừa tạo rồi gửi yêu cầu mẫu trong phần trò chuyện của sổ tay.",
      "Mở từng trích dẫn và dò câu gốc. Sửa thẻ nào suy diễn vượt tài liệu. Đảo mặt thẻ rồi tự trả lời."
    ],
    prompt: "Tạo hai thẻ hỏi đáp ngắn về thư viện, mỗi thẻ dựa vào một phiếu. Ghi nguồn cho từng đáp án. Có được mang sách về nhà không? Hãy dẫn câu làm căn cứ.",
    sample: "Một thẻ mẫu ghi “Được mang sách về sau 11 giờ” và gắn nhãn Phiếu A. Em mở Phiếu A để kiểm tra.",
    question: "Em sửa mặt sau của thẻ thế nào?",
    options: ["“Bạn đọc dùng sách tại chỗ” và dẫn Phiếu A.", "Giữ đáp án vì đã có nhãn nguồn.", "Dẫn Phiếu B vì phiếu đó nói đến việc trả sách."],
    reason: "Phiếu A nói rõ nơi dùng sách. Nhãn trích dẫn giúp tìm câu gốc nhưng em vẫn cần đọc và so ý nghĩa.",
    task: "Viết hai thẻ từ hai phiếu. Dưới mỗi đáp án chép đúng một cụm từ làm bằng chứng. Tạo thêm một câu hỏi mà hai phiếu chưa trả lời được.",
    access: "Với tài khoản trường học, quản trị viên cần bật dịch vụ. Tài khoản Google cá nhân tự quản lý có điều kiện tuổi theo quốc gia. Việt Nam quy định từ 15 tuổi để tự quản lý loại tài khoản này. Chỉ thêm tài liệu được phép chia sẻ.",
    site: "https://notebook.google.com/", sources: [
      ["Dùng nguồn và trích dẫn trong sổ tay", "https://support.google.com/gemininotebook/answer/16164461?hl=vi"],
      ["Độ tuổi tự quản lý tài khoản Google", "https://support.google.com/accounts/answer/1350409?hl=vi"]
    ]
  },
  perplexity: {
    tool: "Perplexity", title: "Kiểm chứng một câu trả lời trên web",
    idea: "Theo một trích dẫn về trang gốc để xem bằng chứng thực sự nói gì.",
    material: "Em cần giải thích cho bạn vì sao hình dạng phần sáng của Mặt Trăng thay đổi khi nhìn từ Trái Đất. Trong mục thông tin về Mặt Trăng, NASA mô tả rằng khi Mặt Trăng quay quanh Trái Đất, ta thấy những phần được chiếu sáng khác nhau.",
    steps: [
      "Người lớn mở Perplexity và nhập câu hỏi mẫu. Học sinh dự đoán câu trả lời trước khi xem kết quả.",
      "Chọn trích dẫn sau câu nói về nguyên nhân các pha. Mở trang gốc, kiểm tra cơ quan xuất bản và tìm đoạn giải thích.",
      "Ghi lại lời khẳng định, địa chỉ nguồn và bằng chứng. Nếu đoạn trích chỉ nhắc đến nguyệt thực, tìm lại đoạn nói về các pha trong tháng."
    ],
    prompt: "Vì sao ta thấy các pha khác nhau của Mặt Trăng trong một tháng? Giải thích trong hai câu. Dẫn nguồn từ NASA và chỉ rõ đoạn giúp phân biệt pha Mặt Trăng với nguyệt thực.",
    sample: "Câu trả lời giả định ghi “Mọi pha Mặt Trăng đều do bóng Trái Đất” và đính kèm trang NASA về Mặt Trăng.",
    question: "Sau khi so với phần giải thích của NASA, em kết luận gì?",
    options: ["Sửa câu: ta thấy các phần được Mặt Trời chiếu sáng dưới những góc khác nhau.", "Giữ câu cũ vì có đường dẫn của NASA.", "Thay tên nguồn bằng tên trợ lý là đủ."],
    reason: "Nguồn giải thích các pha bằng phần sáng ta nhìn thấy khi Mặt Trăng chuyển động. Bóng Trái Đất liên quan đến nguyệt thực.",
    task: "Lập phiếu gồm câu đã sửa, tên nguồn và một câu diễn giải bằng lời em. Có thể dùng ngay đoạn mô tả NASA trong bài.",
    access: "Điều khoản Perplexity dành dịch vụ cho người từ 18 tuổi và đã thành niên tại nơi cư trú. Trong hoạt động cùng trẻ, giáo viên hoặc phụ huynh đủ điều kiện tự thao tác và cho em xem nguồn.",
    site: "https://www.perplexity.ai/", sources: [
      ["Cách Perplexity hiển thị trích dẫn", "https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work"],
      ["Điều khoản Perplexity, mục 1.1", "https://www.perplexity.ai/hub/legal/terms-of-service"],
      ["Nguồn để đối chiếu · NASA Moon Facts", "https://science.nasa.gov/moon/facts/"]
    ]
  },
  "bing-image-creator": {
    tool: "Bing Image Creator", title: "Vẽ minh họa cho áp phích tiết kiệm nước",
    idea: "Viết mô tả hình ảnh, kiểm tra bản nháp và tự ghép lời nhắc vào áp phích.",
    material: "Lớp cần một áp phích dọc nhắc khóa vòi sau khi rửa tay. Hình phải đọc được từ xa và chừa chỗ cho một dòng chữ do em viết.",
    steps: [
      "Mở Bing Image Creator ở chế độ tạo hình. Chọn khung dọc nếu giao diện có tùy chọn, rồi nhập mô tả mẫu.",
      "Chọn một bản nháp. Kiểm tra vòi đã đóng chưa, hình có đúng một vòi và có khoảng trống phía trên không.",
      "Nếu ảnh vẫn vẽ nước chảy, sửa mô tả chi tiết đó và tạo lại. Đưa ảnh đã chọn vào trang trình chiếu hoặc vẽ lại trên giấy, tự thêm dòng nhắc."
    ],
    prompt: "Minh họa phẳng khổ dọc cho sân trường. Một bàn tay vừa khóa một vòi nước, bên dưới vòi khô ráo. Nền sáng, hai màu tương phản, chừa khoảng trống phía trên để thêm tiêu đề. Không vẽ chữ hay logo.",
    sample: "Bản A có vòi nước đang chảy và chữ bị nhòe. Bản B có vòi đã khóa, nền rõ và khoảng trống cho tiêu đề.",
    question: "Cách nào tạo được áp phích đúng nhiệm vụ?",
    options: ["Chọn B, tự thêm lời nhắc rồi thu nhỏ để thử độ dễ đọc.", "Chọn A vì có nhiều chi tiết hơn.", "Giữ nguyên chữ bị nhòe vì đó là chữ do máy vẽ."],
    reason: "Bản B truyền đạt đúng hành động. Tự viết tiêu đề giúp em kiểm chính tả và cỡ chữ trước khi dùng.",
    task: "Dùng ảnh đã tạo hoặc tự phác bản B trên giấy. Thêm một lời nhắc tối đa sáu từ. Ghi ở góc áp phích phần hình do ai tạo và đọc thử từ xa.",
    access: "Người lớn có thể nhập mô tả và cho trẻ chọn bản nháp. Khi dịch vụ hỏi đăng nhập, dùng tài khoản đủ điều kiện. Với bài này chỉ cần văn bản và hình tưởng tượng.",
    site: "https://www.bing.com/images/create", sources: [
      ["Cách tạo hình trên Bing", "https://www.bing.com/images/create/ai-image-generator"],
      ["Điều khoản của Bing Image Creator", "https://www.bing.com/new/termsofuseimagecreator"]
    ]
  },
  "teachable-machine": {
    tool: "Google Teachable Machine", title: "Dạy máy phân biệt hình tròn và hình vuông",
    idea: "Huấn luyện mô hình từ ví dụ rồi đoán thử bằng hình mới để phát hiện khi máy nhầm.",
    material: "Bộ ảnh mẫu có hai thư mục huấn luyện, mỗi thư mục 30 ảnh. Thư mục test chứa sáu ảnh riêng để kiểm tra.",
    file: ["Tải bộ ảnh hình học (.zip)", "materials/hinh-hoc.zip"],
    steps: [
      "Giải nén bộ ảnh. Trên máy tính, mở Teachable Machine, chọn Image Project và Standard image model. Đổi tên hai nhóm thành Tròn và Vuông.",
      "Dùng Upload để thêm ảnh từ train/tron và train/vuong vào đúng nhóm. Chọn Train Model và chờ trình duyệt báo đã huấn luyện xong.",
      "Trong Preview, đổi đầu vào sang File. Thử lần lượt sáu ảnh trong test. Ghi tên ảnh, nhãn em nhìn thấy và nhãn máy dự đoán. Giữ riêng sáu ảnh này nếu thử huấn luyện lại."
    ],
    prompt: "",
    sample: "Một lượt thử minh họa nhận đúng 5/6 ảnh. Máy gọi hình vuông xoay nghiêng là tròn dù hình vẫn có bốn cạnh bằng nhau.",
    question: "Muốn kiểm tra xem mô hình có tiến bộ với hình xoay, em làm gì?",
    options: ["Thêm ảnh huấn luyện mới với nhiều góc xoay, rồi đo lại trên bộ test để riêng.", "Đưa cả sáu ảnh test vào nhóm huấn luyện cho máy nhớ.", "Đổi nhãn chuẩn của ảnh xoay thành Tròn theo máy."],
    reason: "Ảnh mới giúp máy gặp nhiều góc xoay. Giữ bộ kiểm tra tách riêng giúp em so sánh hai lần thử trên cùng điều kiện.",
    task: "Lập bảng kết quả cho sáu ảnh. Nếu học bằng giấy, vẽ năm hình được nhận đúng và một hình vuông bị gọi sai theo lượt thử mẫu. Tính số đúng và nêu một kiểu ảnh mới muốn bổ sung.",
    access: "Người lớn có thể thao tác trên máy tính trong lúc trẻ phân nhóm và đoán nhãn. Dùng chế độ nhập tệp với bộ hình học của bài. Bài thực hành kết thúc ở phần xem thử mô hình.",
    site: "https://teachablemachine.withgoogle.com/train/image", sources: [
      ["Giới thiệu của Google Creative Lab", "https://experiments.withgoogle.com/teachable-machine"],
      ["Hỏi đáp về dữ liệu và cách huấn luyện", "https://teachablemachine.withgoogle.com/faq"]
    ]
  }
};
