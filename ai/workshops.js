"use strict";

// These IDs are also used in bookmarks and family backups.
const aiWorkshops = {
  "thiet-ke-giao-dien": {
    preparation: "Figma AI: người từ 18 tuổi thao tác.",
    tool: "Figma Make", title: "Thiết kế giao diện app đổi sách",
    idea: "Làm một bản mẫu bấm được để bạn tìm sách, xem chi tiết rồi hẹn đổi. Quan sát lần bấm đầu tiên của bạn để biết nút nào cần sửa.",
    material: "Ngày hội đổi sách giả định diễn ra tại Thư viện Mây, thứ Bảy từ 8 đến 10 giờ. Trên kệ có hai cuốn: “Cá voi xanh” và “Khu vườn nhỏ”. Người tham dự muốn xem sách trước rồi mới hẹn đổi. Hẹn trên app chỉ là bước chuẩn bị; đến ngày hội, bạn vẫn mang sách tới bàn Nhận sách để lấy phiếu.",
    steps: [
      "Vẽ ba khung điện thoại trên giấy, đặt tên Tìm sách, Chi tiết và Hẹn đổi. Cho người lớn dùng lời nhờ mẫu trong một tệp Figma Make mới để dựng ba màn hình.",
      "Mở phần xem thử. Chọn “Cá voi xanh”, kiểm tra trang chi tiết và xem tên sách có được giữ đúng đến màn hẹn hay không. Quay lại và thử với “Khu vườn nhỏ”.",
      "Đưa bản mẫu cho bạn với nhiệm vụ “Hẹn đổi cuốn Khu vườn nhỏ”. Để bạn tự bấm. Ghi nơi bạn chần chừ, đổi nhãn ở đó rồi cho bạn thử lại. Có thể thực hiện lượt thử này ngay trong khung K12 bên dưới."
    ],
    prompt: "Tạo bản mẫu app tiếng Việt cho Ngày hội đổi sách tại Thư viện Mây. Có ba màn hình điện thoại: danh sách hai cuốn “Cá voi xanh” và “Khu vườn nhỏ”, chi tiết cuốn vừa chọn, và phiếu hẹn ghi đúng tên cuốn cùng thời gian thứ Bảy 8–10 giờ. Cho phép quay lại chọn cuốn khác. Dùng dữ liệu giả định, không yêu cầu đăng nhập hay số điện thoại. Mỗi nút ghi rõ hành động.",
    sample: "Trong bản mẫu đầu tiên, cả nút mở trang chi tiết lẫn nút hẹn đổi đều ghi “Chọn”. Khi được nhờ xem sách, một bạn dừng lại vì sợ bấm vào sẽ đặt hẹn luôn.",
    question: "Cặp nhãn nào giúp bạn biết chính xác mỗi lần bấm sẽ làm gì?",
    options: ["“Xem chi tiết” ở danh sách, “Hẹn đổi cuốn này” ở trang chi tiết.", "“Chọn” ở cả hai nơi, đổi màu nút thứ hai.", "“Xong” ở danh sách, “Tiếp” ở trang chi tiết."],
    reason: "Nhãn thứ nhất báo rằng em sắp đọc thêm thông tin. Nhãn thứ hai cho biết em sắp tạo một phiếu hẹn cho cuốn đang xem.",
    task: "Đổi hai nhãn nút trong bản mẫu. Nhờ bạn đi từ danh sách tới phiếu hẹn với cuốn bạn chọn, rồi đọc lại tên cuốn và giờ hẹn. Nếu bạn bấm nhầm, sửa một nhãn và thử lại.",
    worksheet: {kind:"prototype", fields:[
      {id:"details",label:"Nhãn nút trên danh sách",hint:"Ví dụ: Xem chi tiết",limit:48},
      {id:"booking",label:"Nhãn nút trên trang chi tiết",hint:"Ví dụ: Hẹn đổi cuốn này",limit:48}
    ]},
    access: "Theo điều khoản Figma, người dùng Figma AI phải từ 18 tuổi. Khi dạy trẻ, người lớn đủ điều kiện trực tiếp dùng Make, học sinh vẽ, đặt nhãn và thử bản mẫu trên K12. Người lớn dùng Uizard Autodesigner cũng có thể dựng ba màn hình từ cùng đề bài.",
    site:"https://www.figma.com/make/", sources:[
      ["Tạo tệp Figma Make","https://help.figma.com/hc/en-us/articles/31304485164695-Create-a-Figma-Make-file"],
      ["Điều khoản Figma, mục 2.1","https://www.figma.com/legal/tos/"],
      ["Cách dựng nhiều màn hình bằng Uizard","https://uizard.io/autodesigner/"]
    ]
  },
  "viet-bao-truong": {
    preparation: "Gemini trong Docs: cần tài khoản có tính năng AI.",
    tool: "Google Docs với Gemini", title: "Viết bài cho báo trường",
    idea: "Từ sổ tay phóng viên, viết một bản tin khoảng 200 chữ. Em chọn góc kể, kiểm lại con số và giữ đúng lời người được phỏng vấn.",
    material: "Sổ tay phóng viên · Tình huống hư cấu\nLịch và địa điểm: thứ Bảy, 8–10 giờ, Thư viện Mây.\nQuan sát: ở bàn Nhận sách, người trực kiểm tra sách sạch và đủ trang rồi phát phiếu. Nhãn trên kệ giúp bạn đọc tìm sách trước khi tới bàn Đổi sách.\nSổ cuối buổi: ban tổ chức tiếp nhận 32 cuốn sách, ghi nhận 26 lượt đổi. Sổ không đếm số người tham dự.\nPhỏng vấn: bạn An (nhân vật hư cấu) nói: “Mình tìm được cuốn Cá voi xanh nhờ tấm nhãn trên kệ.”",
    steps: [
      "Tạo tài liệu mới, dán sổ tay ở phần Chuẩn bị rồi mở Gemini trong Docs bằng tài khoản có tính năng này. Dùng lời nhờ dưới đây để lấy ba tiêu đề và một gợi ý mở bài.",
      "Chọn góc kể: đường đi của một cuốn sách hoặc trải nghiệm tìm sách của bạn An. Tự viết đoạn dẫn trả lời việc gì, ở đâu, khi nào. Trong thân bài, dùng một chi tiết quan sát, hai con số có đơn vị và lời phỏng vấn.",
      "Đọc bản thảo với vai trò biên tập viên. So 32 với dòng ghi số cuốn, 26 với dòng ghi lượt đổi; dò từng chữ trong ngoặc kép với sổ tay. Gạch bỏ nhận xét hoặc con số chưa có nguồn rồi đọc cho một bạn nghe."
    ],
    prompt: "Chỉ dùng sổ tay phóng viên đã dán trong tài liệu. Gợi ý ba tiêu đề cho báo trường và một cách mở bài. Phân biệt số cuốn tiếp nhận với số lượt đổi. Giữ nguyên lời phỏng vấn nếu trích, đánh dấu điều chưa biết và để em tự viết phần thân bài.",
    sample: "Bản nháp do trợ lý gợi ý có tiêu đề “32 học sinh đổi sách ở Thư viện Mây”. Em quay lại sổ cuối buổi để duyệt tiêu đề.",
    question: "Tiêu đề nào được sổ tay xác nhận?",
    options: ["Thư viện Mây ghi nhận 26 lượt đổi sách sáng thứ Bảy", "32 học sinh mang 26 cuốn đến đổi", "Cả 32 cuốn sách đều tìm được chủ mới"],
    reason: "Sổ ghi 26 lượt đổi và 32 cuốn được tiếp nhận. Một người có thể đổi nhiều lượt nên chưa thể suy ra số người tham dự.",
    task: "Viết tiêu đề, đoạn dẫn và thân bài khoảng 200 chữ cho cả bản tin. Nhờ bạn chỉ ra căn cứ của hai con số và đọc lại nguyên văn câu của An trước khi duyệt.",
    worksheet: {kind:"article", fields:[
      {id:"headline",label:"Tiêu đề",hint:"Chi tiết nào đáng đưa lên đầu trang?",limit:120},
      {id:"lead",label:"Đoạn dẫn",hint:"Tóm tắt sự kiện trong một hoặc hai câu.",limit:600},
      {id:"body",label:"Thân bài",hint:"Kể điều phóng viên quan sát, đối chiếu số liệu và dẫn lời An.",limit:4000}
    ]},
    access: "Gemini trong Docs cần gói Google Workspace hoặc Google AI đủ điều kiện và quyền do trường hoặc gia đình cấp. Nếu tài khoản không có tính năng này, em có thể viết và duyệt bản tin ngay trên K12 từ cùng sổ tay hư cấu.",
    site:"https://docs.google.com/document/", sources:[
      ["Viết và biên tập với Gemini trong Docs","https://support.google.com/docs/answer/13447609?hl=vi"],
      ["Gemini trong Google Tài liệu","https://workspace.google.com/products/docs/ai/"]
    ]
  },
  "lam-infographic": {
    preparation: "Napkin: người lớn phụ trách tài khoản khi học cùng trẻ nhỏ.",
    tool: "Napkin AI", title: "Làm infographic hướng dẫn đổi sách",
    idea: "Biến nội quy thành một sơ đồ một trang để người đến lần đầu biết mang gì, tới bàn nào và dùng phiếu ra sao.",
    material: "Nội quy giả định của Thư viện Mây · Thứ Bảy, 8–10 giờ\nChuẩn bị một cuốn sách sạch, đủ trang.\nTại bàn Nhận sách, đưa sách để người trực kiểm tra. Mỗi cuốn đạt yêu cầu được một phiếu.\nChọn sách trên kệ rồi nộp một phiếu ở bàn Đổi sách để nhận một cuốn.",
    steps: [
      "Tạo một Napkin mới, dán đoạn văn mẫu bên dưới. Chọn đoạn vừa dán và dùng biểu tượng tạo hình (AutoSpark) để xem các cách biểu diễn.",
      "Chọn sơ đồ quy trình ba bước. Rút mỗi bước còn một câu có động từ; dùng số hoặc mũi tên để thể hiện thứ tự. Giữ nguyên tên hai bàn và quy tắc một phiếu đổi một cuốn.",
      "Xem sơ đồ ở kích thước điện thoại hoặc in một trang. Đưa cho một bạn chưa đọc nội quy, hỏi bạn mang gì và đưa phiếu ở đâu. Sửa đúng nhãn làm bạn hiểu nhầm rồi thử lại."
    ],
    promptTitle:"Văn bản để tạo sơ đồ", copyLabel:"Sao chép nội quy",
    prompt: "Ngày hội đổi sách tại Thư viện Mây, thứ Bảy từ 8 đến 10 giờ. Bước 1: Mang một cuốn sạch, đủ trang. Bước 2: Đưa sách ở bàn Nhận sách để được kiểm tra; mỗi cuốn đạt yêu cầu nhận một phiếu. Bước 3: Chọn sách trên kệ và nộp một phiếu ở bàn Đổi sách để nhận một cuốn.",
    sample: "Trong một infographic mẫu, bước đầu yêu cầu nộp phiếu ở bàn Đổi sách. Người mới đến nhìn hình và hỏi: “Mình lấy phiếu ở đâu?”",
    question: "Sửa đường đi trên infographic thế nào để người mới làm theo được?",
    options: ["Mang sách đạt yêu cầu → tới bàn Nhận sách lấy phiếu → chọn sách và nộp phiếu ở bàn Đổi sách.", "Tới bàn Đổi sách nhận sách → về nhà lấy sách cũ → nhận phiếu.", "Đặt hai bàn cạnh nhau rồi bỏ nhãn và số thứ tự."],
    reason: "Phiếu được phát sau khi sách mang đến đã qua kiểm tra. Ghi rõ hai bàn và thứ tự giúp người đọc biết mình đang ở bước nào.",
    task: "Viết ba nhãn ngắn vào sơ đồ một trang. Che nội quy rồi nhờ một bạn chỉ nơi nhận phiếu và nơi nộp phiếu. Sau lượt thử, rút gọn một nhãn mà vẫn giữ đủ thông tin.",
    worksheet: {kind:"flow", fields:[
      {id:"bring",label:"Bước 1 · Chuẩn bị",hint:"Mang sách như thế nào?",limit:140},
      {id:"ticket",label:"Bước 2 · Nhận phiếu",hint:"Đưa sách ở đâu, nhận được gì?",limit:140},
      {id:"exchange",label:"Bước 3 · Đổi sách",hint:"Chọn sách và dùng phiếu ở đâu?",limit:140}
    ]},
    access: "Napkin quy định điều kiện độ tuổi và khả năng giao kết hợp đồng khi đăng ký. Với trẻ nhỏ, người lớn đủ điều kiện thao tác trên Napkin, em sắp xếp và kiểm tra thông tin bằng sơ đồ trên K12.",
    site:"https://www.napkin.ai/", sources:[
      ["Tạo hình từ văn bản trong Napkin","https://help.napkin.ai/en/articles/15923699-visuals-generation"],
      ["Điều kiện sử dụng Napkin","https://www.napkin.ai/terms-conditions/"]
    ]
  },
  chatgpt: {
    preparation: "ChatGPT: dưới 13 tuổi, người lớn thao tác; dưới 18 tuổi cần sự đồng ý.",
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
    preparation: "Gemini: cần tài khoản được phép đính kèm ảnh.",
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
    preparation: "Sổ tay Google: kiểm tra quyền tài khoản trường hoặc gia đình.",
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
    access: "Với tài khoản trường học, quản trị viên cần bật dịch vụ. Theo hướng dẫn của Google, tại Việt Nam người dùng cần từ 15 tuổi để tự quản lý tài khoản Google cá nhân. Chỉ thêm tài liệu được phép chia sẻ.",
    site: "https://notebook.google.com/", sources: [
      ["Dùng nguồn và trích dẫn trong sổ tay", "https://support.google.com/gemininotebook/answer/16164461?hl=vi"],
      ["Độ tuổi tự quản lý tài khoản Google", "https://support.google.com/accounts/answer/1350409?hl=vi"]
    ]
  },
  perplexity: {
    preparation: "Perplexity: người từ 18 tuổi và đã thành niên thao tác.",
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
    preparation: "Bing: gia đình kiểm tra quyền tạo ảnh của tài khoản.",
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
    preparation: "Công cụ thật: dùng máy tính và bộ ảnh mẫu.",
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
  },
  "google-translate": {
    preparation: "Công cụ thật: chỉ cần hai câu mẫu và trình duyệt.",
    tool: "Google Dịch", title: "Chọn nghĩa của từ qua cả câu",
    idea: "Cùng một từ tiếng Anh có thể chỉ hai vật khác nhau. Em dùng hành động trong câu để kiểm tra nghĩa máy chọn.",
    material: "Câu A: A bat flew out of the cave.\nCâu B: I hit the ball with a bat.",
    steps: [
      "Mở Google Dịch, chọn tiếng Anh sang tiếng Việt. Nhập riêng từ bat rồi đoán hai hình em có thể vẽ cho từ đó.",
      "Thay từ đơn bằng cả câu A, sau đó thử câu B. So hai bản dịch và chỉ vào những từ giúp em phân biệt nghĩa.",
      "Nhấn biểu tượng loa cạnh câu tiếng Anh để nghe mẫu. Đọc lại hoặc vẽ vật được nói đến trong từng câu."
    ],
    prompt: "",
    sample: "Một bản dịch thử viết câu A là “Một con dơi bay ra khỏi hang”, câu B là “Tôi đánh bóng bằng một con dơi”.",
    question: "Chi tiết nào giúp em sửa câu B?",
    options: ["“Hit the ball” mô tả việc đánh bóng, nên bat ở đây là cây gậy.", "Cứ giữ “con dơi” vì câu A đã dùng nghĩa đó.", "Thấy từ ball thì đổi bat thành quả bóng."],
    reason: "Trong câu B, quả bóng là vật được đánh, còn bat là dụng cụ để đánh. Trong câu A, hành động bay ra khỏi hang gợi đến con dơi.",
    task: "Làm hai thẻ từ bat. Mỗi thẻ có một hình, một câu tiếng Anh trong bài và phần gạch chân cho biết em dựa vào đâu để chọn nghĩa.",
    access: "Hai câu mẫu dùng được ở chế độ dịch văn bản trên web. Trẻ nhỏ có thể chỉ vào hình và nghe người lớn đọc. Dùng câu mẫu khi thử dịch, giữ tin nhắn riêng của gia đình ngoài bài tập.",
    site: "https://translate.google.com/", sources: [
      ["Dịch văn bản và nghe bản dịch", "https://support.google.com/translate/answer/6142478?hl=vi&co=GENIE.Platform%3DDesktop"]
    ]
  },
  "quick-draw": {
    preparation: "Chơi online: nét vẽ có thể vào bộ dữ liệu công khai.",
    tool: "Quick, Draw!", title: "Vẽ vài nét để máy đoán",
    idea: "Quan sát máy đổi lời đoán khi em thêm một nét giúp phân biệt hai đồ vật.",
    material: "Chuẩn bị giấy bút. Vẽ một vòng tròn trước. Với một nét ngắn và một nét dài bên trong, em có thể biến nó thành mặt đồng hồ.",
    steps: [
      "Mở Quick, Draw! và bắt đầu một lượt chơi. Nhờ người lớn đọc tên đồ vật mà trò chơi yêu cầu vẽ trong 20 giây.",
      "Vẽ đường bao trước, nghe lời máy đoán, rồi thêm chi tiết đặc trưng. Ghi nhớ nét em vừa thêm lúc máy đổi lời đoán.",
      "Cuối lượt, xem lại một hình. So hình của em với một ví dụ cùng loại trong bộ sưu tập bản vẽ của trò chơi."
    ],
    prompt: "",
    sample: "Trên giấy, bạn Mây vẽ một vòng tròn. Máy đoán là bánh xe. Khi bạn thêm hai kim, máy đổi lời đoán thành đồng hồ.",
    question: "Muốn thử xem hai kim có giúp máy nhận ra đồng hồ, em chọn cặp hình nào?",
    options: ["Hai vòng tròn giống nhau, một hình có thêm hai kim.", "Một bánh xe nhỏ và một ngôi nhà lớn.", "Hai bản sao y hệt của vòng tròn ban đầu."],
    reason: "Giữ nguyên vòng tròn rồi chỉ thêm hai kim giúp em xem lời đoán đổi thế nào khi có chi tiết ấy. Một lần đoán đúng vẫn cần được thử lại với hình khác.",
    task: "Vẽ một cặp hình trên giấy. Che chi tiết cuối, nhờ bạn đoán, rồi mở ra và ghi hoặc kể lại hai lời đoán.",
    access: "Quick, Draw! cho biết nét vẽ được đóng góp vào bộ dữ liệu công khai. Khi chơi thật, chỉ vẽ đồ vật theo đề. Có thể dùng giấy nếu gia đình muốn giữ hình vẽ tại nhà.",
    site: "https://quickdraw.withgoogle.com/", sources: [
      ["Cách trò chơi nhận dạng nét vẽ", "https://experiments.withgoogle.com/quick-draw"],
      ["Bộ sưu tập nét vẽ công khai", "https://quickdraw.withgoogle.com/data"]
    ]
  },
  claude: {
    preparation: "Claude cá nhân: người lớn đủ điều kiện (từ 18 tuổi) thao tác.",
    tool: "Claude", title: "So sánh lượt mượn sách mỗi ngày",
    idea: "Hai góc sách mở số ngày khác nhau. Em dùng bảng số liệu để kiểm tra xem một kết luận có so sánh công bằng hay chưa.",
    material: "Góc Mây mở 3 ngày và có 18 lượt mượn. Góc Nắng mở 5 ngày và có 20 lượt. Góc Gió mở 2 ngày và có 12 lượt. Mỗi dòng trong tệp CSV bên dưới ứng với một góc sách.",
    file: ["Tải bảng mượn sách mẫu (.csv)", "materials/luot-muon-sach.csv"],
    steps: [
      "Người lớn tải tệp CSV, mở cuộc trò chuyện trong Claude rồi dùng nút thêm tệp để đính kèm bảng. Học sinh dự đoán góc sách nào đông nhất theo số lượt mỗi ngày.",
      "Người lớn gửi lời nhờ mẫu. Cùng xem trợ lý đã lấy đúng số lượt làm tử số và số ngày mở làm mẫu số ở từng dòng chưa.",
      "Tự chia lại ba phép tính. Nếu bản trả lời chỉ nêu một góc sách đứng đầu, yêu cầu trợ lý kiểm tra các trường hợp bằng nhau."
    ],
    prompt: "Dùng bảng mượn sách đính kèm. Với từng góc, ghi phép chia lượt mượn cho số ngày mở, kèm đơn vị. Góc nào có trung bình cao nhất? Liệt kê cả các góc bằng điểm.",
    sample: "Lời đáp thử chọn góc Nắng vì có tổng cộng 20 lượt, nhiều nhất trong bảng. Câu hỏi của lớp lại là góc nào có nhiều lượt nhất tính trên mỗi ngày mở.",
    question: "Kết luận nào trả lời đúng câu hỏi của lớp?",
    options: ["Mây và Gió cùng đạt 6 lượt/ngày, Nắng đạt 4 lượt/ngày.", "Nắng đứng đầu với 20 lượt/ngày.", "Mây đứng đầu một mình vì 18 lớn hơn 12."],
    reason: "18 chia 3 và 12 chia 2 đều bằng 6. Góc Nắng mở lâu hơn nên tổng đạt 20 nhưng trung bình chỉ là 20 chia 5, tức 4 lượt/ngày.",
    task: "Lập bảng nhỏ với hai cột: tổng lượt và lượt mỗi ngày. Viết hai câu, mỗi câu xác định góc đứng đầu theo một cột và ghi đúng đơn vị.",
    access: "Điều khoản tài khoản Claude cá nhân yêu cầu từ 18 tuổi, hoặc cao hơn nếu nơi cư trú yêu cầu. Trong buổi học cho trẻ, giáo viên hoặc phụ huynh đủ điều kiện trực tiếp dùng Claude. Tệp mẫu chỉ chứa số liệu giả định.",
    site: "https://claude.ai/", sources: [
      ["Đính kèm CSV vào cuộc trò chuyện", "https://support.claude.com/en/articles/8241126-upload-files-to-claude"],
      ["Điều kiện độ tuổi của Anthropic", "https://www.anthropic.com/legal/consumer-terms"]
    ]
  },
  gamma: {
    preparation: "Gamma: dùng tài khoản phù hợp cùng người lớn.",
    tool: "Gamma", title: "Biến ghi chú thành ba trang trình chiếu",
    idea: "Dùng AI để sắp xếp ý, sau đó kiểm tra xem bài trình chiếu có giữ đúng kế hoạch ban đầu của nhóm hay không.",
    material: "Kế hoạch giả định của nhóm Giấy Xanh: đặt hai thùng thu giấy vào thứ Hai; chỉ nhận giấy sạch và khô; cân giấy vào thứ Sáu. Nhóm chưa cân lần nào.",
    steps: [
      "Cùng người lớn mở Gamma và tạo một bài trình chiếu. Gửi lời nhờ mẫu. Nếu giao diện dùng bộ tạo cổ điển, chọn tạo từ văn bản rồi dán nội dung.",
      "Xem dàn ý trước hoặc đọc bản nháp vừa tạo. Kiểm tra ba trang lần lượt trả lời được nhóm chuẩn bị gì, thu loại giấy nào và đo kết quả ra sao.",
      "Sửa trực tiếp câu nào nhầm kế hoạch thành kết quả. Xem thử ở chế độ trình chiếu, nhờ bạn nhắc lại việc cần làm vào thứ Sáu."
    ],
    prompt: "Tạo ba trang trình chiếu ngắn từ ghi chú sau. Trang 1 nói về hai thùng thu giấy đặt vào thứ Hai. Trang 2 hướng dẫn chỉ bỏ giấy sạch, khô. Trang 3 nêu kế hoạch cân vào thứ Sáu. Nhóm chưa cân lần nào. Giữ đúng các dữ kiện và dùng một tiêu đề cho mỗi trang.",
    sample: "Trang cuối của bản nháp ghi “Nhóm đã tái chế 15 kg giấy”. Lật lại ghi chú, em thấy nhóm mới lên lịch cân.",
    question: "Em nên đặt câu nào trên trang cuối để người xem biết chính xác tiến độ?",
    options: ["Thứ Sáu nhóm sẽ cân giấy và ghi khối lượng thu được.", "Nhóm đã thu 15 kg vì con số trông thuyết phục.", "Nhóm chắc chắn sẽ thu ít nhất 15 kg vào thứ Sáu."],
    reason: "Ghi chú chỉ xác nhận thời điểm sẽ cân. Khối lượng là dữ liệu cần đo sau khi thực hiện.",
    task: "Vẽ hoặc làm ba trang trình chiếu. Dưới mỗi trang, ghi cụm từ trong ghi chú làm căn cứ. Nhờ một bạn tìm trên trang cuối việc còn phải làm.",
    access: "Người lớn có thể mở Gamma bằng tài khoản phù hợp và cho trẻ duyệt dàn ý. Dùng ghi chú hư cấu của bài, kiểm tra quyền xem trước khi chia sẻ một bài trình chiếu.",
    site: "https://gamma.app/", sources: [
      ["Tạo nội dung với trợ lý Gamma", "https://help.gamma.app/en/articles/15002203-how-do-i-create-with-agent-in-gamma"],
      ["Tạo bản trình chiếu với bộ tạo cổ điển", "https://help.gamma.app/en/articles/7838093-how-do-i-create-a-new-presentation-document-or-webpage-in-gamma"],
      ["Quyền riêng tư trong Gamma", "https://help.gamma.app/en/articles/11048534-how-does-gamma-protect-my-data-and-privacy"]
    ]
  },
  clipchamp: {
    preparation: "Clipchamp: tài khoản được cấp quyền, dùng đoạn đọc mẫu.",
    tool: "Microsoft Clipchamp", title: "Nghe lại và sửa phụ đề tự động",
    idea: "Biến lời nói thành phụ đề để người xem hiểu được cả ngày hẹn, giờ hẹn và số đồ vật cần mang.",
    material: "Đoạn đọc mẫu bằng giọng tổng hợp: “The book club meets on Thursday at four. Bring two blue books.” Em có thể nghe tại đây hoặc tải tệp để thực hành.",
    file: ["Tải đoạn đọc câu lạc bộ sách (.wav)", "materials/book-club.wav"],
    steps: [
      "Mở một dự án Clipchamp, nhập tệp âm thanh mẫu rồi kéo xuống dòng thời gian. Có thể thêm một nền màu để chữ dễ đọc.",
      "Mở mục phụ đề (CC), chọn tạo phụ đề tự động và chọn tiếng Anh cho đoạn đọc. Chờ bản chép lời xuất hiện.",
      "Phát lại đoạn cuối, so từng từ với câu mẫu rồi sửa chỗ sai trong bản chép lời. Tắt tiếng và kiểm tra xem phụ đề đã đủ thông tin để bạn đến dự chưa."
    ],
    prompt: "",
    sample: "Phụ đề minh họa hiện “The book club meets on Tuesday at four. Bring too blue books.” Em nghe lại và dùng câu mẫu để so.",
    question: "Cặp chỉnh sửa nào giữ đúng cả ngày hẹn và số sách?",
    options: ["Sửa Tuesday thành Thursday và too thành two.", "Sửa four thành five và giữ Tuesday.", "Giữ too rồi sửa books thành book."],
    reason: "Thursday là thứ Năm. Two và too đồng âm, nhưng trước cụm blue books, lời mời đang yêu cầu mang hai cuốn sách.",
    task: "Chia lời mời thành hai dòng phụ đề. Cho bạn đọc khi tắt tiếng rồi hỏi: gặp thứ mấy, lúc mấy giờ, mang mấy cuốn sách?",
    access: "Clipchamp gửi âm thanh đến dịch vụ nhận dạng giọng nói của Microsoft khi bật phụ đề tự động. Hãy dùng bản thu tổng hợp đi kèm. Với tài khoản học sinh, người lớn kiểm tra quyền truy cập của gia đình hoặc nhà trường.",
    site: "https://app.clipchamp.com/", sources: [
      ["Tạo và sửa phụ đề tự động", "https://support.microsoft.com/en-us/clipchamp/how-to-use-autocaptions-in-clipchamp"],
      ["Quản lý sự đồng ý cho tài khoản trẻ em", "https://support.microsoft.com/en-us/family-safety/managing-parental-consent"]
    ]
  },
  "github-copilot": {
    preparation: "GitHub: từ 13 tuổi hoặc mức tối thiểu tại địa phương; cần quyền Copilot.",
    tool: "GitHub Copilot", title: "Đoán kết quả của một dòng Python",
    idea: "Nhờ trợ lý giải thích một quy tắc, sau đó tự thử quy tắc trên ví dụ mới để kiểm tra lời giải thích.",
    material: "Dòng Python mẫu: print(list(range(1, 4))). Em xếp các thẻ số 1, 2, 3, 4 lên bàn và đoán thẻ nào sẽ xuất hiện.",
    steps: [
      "Ghi dự đoán của em trước. Mở Copilot Chat trên GitHub bằng tài khoản có quyền sử dụng, chọn trò chuyện rồi gửi lời nhờ có dòng mã mẫu.",
      "Kiểm tra xem câu trả lời có nhắc đến cả số bắt đầu và mốc dừng không. Dùng thẻ số diễn lại quy tắc.",
      "Thay mốc dừng 4 bằng 2. Tự đoán kết quả trước khi hỏi lại hoặc chạy dòng mới trong môi trường Python của lớp."
    ],
    prompt: "Với dòng Python print(list(range(1, 4))), hãy giải thích cách range chọn số bắt đầu và mốc dừng. Hỏi mình một câu để mình tự dự đoán kết quả khi thay 4 bằng 2.",
    sample: "Bản giải thích thử nói “Python lấy cả hai đầu nên kết quả là [1, 2, 3, 4]”. Em biết quy tắc của range với bước mặc định là bắt đầu ở số đầu rồi tăng 1 và dừng trước mốc cuối.",
    question: "Dòng print(list(range(1, 2))) sẽ in gì theo quy tắc đó?",
    options: ["[1]", "[1, 2]", "[2]"],
    reason: "Range bắt đầu ở 1. Giá trị tiếp theo đã chạm mốc dừng 2 nên chỉ có 1 xuất hiện. Cũng vì vậy ví dụ ban đầu cho [1, 2, 3].",
    task: "Viết dự đoán cho range(2, 5) và range(3, 3). Kiểm tra bằng thẻ hoặc bằng Python rồi giải thích vì sao một ví dụ cho danh sách rỗng.",
    access: "GitHub yêu cầu người dùng từ 13 tuổi và đáp ứng mức tối thiểu cao hơn nếu địa phương quy định. Copilot cần được bật cho tài khoản. Trẻ nhỏ dùng thẻ số cùng người lớn. Chỉ dùng dòng mã mẫu trong bài.",
    site: "https://github.com/copilot", sources: [
      ["Đặt câu hỏi bằng Copilot Chat trên GitHub", "https://docs.github.com/en/copilot/how-tos/copilot-on-github/chat-with-copilot/chat-in-github"],
      ["Điều kiện tài khoản GitHub", "https://docs.github.com/en/site-policy/github-terms/github-terms-of-service"]
    ]
  }
};
