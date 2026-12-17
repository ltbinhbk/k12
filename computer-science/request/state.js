const steps = [
  {
    phase: "recap", label: "Cả lượt", nodes: 3, route: [0, 1, 2, 1, 0],
    title: "Theo dấu một lượt mở trang",
    detail: "Theo chấm màu từ trình duyệt tới máy chủ, qua kho dữ liệu rồi quay về. Chọn từng chặng bên dưới để xem kỹ hơn.",
  },
  {
    phase: "open", label: "Mở trang", nodes: 1, route: [],
    title: "Một lần bấm vào danh sách CLB",
    detail: "Em mở trang câu lạc bộ của trường. Trình duyệt cần lấy danh sách mới nhất để hiện lên màn hình.",
    hint: "Em đoán danh sách đang được lưu ở đâu?",
  },
  {
    phase: "send", label: "Gửi", nodes: 2, route: [0, 1],
    title: "Trình duyệt gửi yêu cầu",
    detail: "Trình duyệt chuyển yêu cầu GET /clb đến máy chủ của trường. Chấm màu cam đi theo chiều gửi.",
    hint: "Đường dẫn /clb cho máy chủ biết em muốn xem danh sách nào.",
  },
  {
    phase: "read", label: "Tìm", nodes: 3, route: [1, 2, 1],
    title: "Máy chủ tìm danh sách",
    detail: "Máy chủ hỏi kho dữ liệu. Kho trả về hai câu lạc bộ đang mở đăng ký, Cờ vua và Bơi lội.",
    hint: "Quan sát đường đi giữa máy chủ màu xanh và kho dữ liệu màu tím.",
  },
  {
    phase: "receive", label: "Nhận", nodes: 3, route: [1, 0],
    title: "Phản hồi về trình duyệt",
    detail: "Máy chủ gửi danh sách về thiết bị của em. Chấm xanh lá đi theo chiều ngược với yêu cầu ban đầu.",
    hint: "Thử đổi tốc độ mạng và so sánh thời gian nhận về.",
  },
  {
    phase: "render", label: "Hiện", nodes: 1, route: [],
    title: "Trình duyệt vẽ trang",
    detail: "Trình duyệt dùng dữ liệu vừa nhận để hiện tên Cờ vua và Bơi lội. Bây giờ em có thể chọn câu lạc bộ.",
    hint: "Máy chủ lấy dữ liệu. Trình duyệt sắp xếp dữ liệu thành trang em đọc.",
  },
];

const registrationSteps = [
  {
    title: "Gửi phiếu đăng ký Cờ vua",
    detail: "Theo dấu phiếu từ lúc bấm Gửi. Quan sát nhãn trên máy của em khi chấm xanh đang trên đường về.",
  },
  {
    label: "Chọn", title: "Chọn câu lạc bộ",
    detail: "Em chọn Cờ vua, mã C01. Phiếu đang ở trình duyệt của em.",
    hint: "Nếu em chỉ chọn tên câu lạc bộ rồi đóng trang, máy chủ đã nhận phiếu chưa?",
  },
  {
    title: "Trình duyệt gửi phiếu",
    detail: "Em bấm Gửi. Trình duyệt chuyển mã C01 tới /dang-ky và hiện “Đang gửi…”.",
    hint: "Chấm cam mang lựa chọn của em đến máy chủ.",
  },
  {
    label: "Ghi", title: "Máy chủ ghi đăng ký",
    detail: "Câu lạc bộ Cờ vua còn chỗ. Máy chủ gửi phiếu vào kho dữ liệu. Kho báo đã lưu phiếu.",
    hint: "Kho đã báo cho máy chủ. Trình duyệt của em đã nhận được tin chưa?",
  },
  {
    title: "Chờ xác nhận về tới máy",
    detail: "Máy chủ gửi tin báo đã lưu phiếu. Khi tin đó về tới máy của em, trình duyệt mới đổi nhãn.",
    hint: "Bật và tắt “Mạng chậm”. Nhãn “Đang gửi…” hiện lâu hơn ở lượt nào?",
  },
  {
    title: "Trình duyệt hiện kết quả",
    detail: "Máy chủ đã báo lưu phiếu thành công. Trình duyệt hiện “Đã đăng ký” cho câu lạc bộ Cờ vua.",
    hint: "Nếu mạng chậm, em sẽ nói gì với một bạn định bấm Gửi thêm lần nữa?",
  },
];

export function createState(lesson, question) {
  const registration = lesson === 5;
  const sequence = registration
    ? steps.map((step, index) => ({ ...step, ...registrationSteps[index] }))
    : steps;
  return {
    steps: [{ ...sequence[0], hint: question }, ...sequence.slice(1)],
    index: 0,
    registration,
    slow: registration,
    running: true,
    replay: 0,
  };
}

export function sceneFor(state) {
  const { index, slow, running, replay, registration } = state;
  const step = state.steps[index];
  const returnMs = slow ? 1200 : 20;
  const sent = step.phase !== "open";
  const processed = sent && step.phase !== "send";
  const received = processed && step.phase !== "read";
  const times = [sent ? 20 : null, processed ? 35 : null, received ? returnMs : null];
  const total = sent ? times.reduce((sum, time) => sum + (time ?? 0), 0) : null;
  const address = registration
    ? { open: "Cờ vua · C01", render: "Đã đăng ký" }[step.phase] || "Đang gửi…"
    : { open: "clb.truong.test", render: "2 câu lạc bộ" }[step.phase] || "GET /clb";
  return {
    ...step, index, running, slow, registration, returnMs, address,
    key: [index, slow, replay].join("/"),
    times: [...times, total],
  };
}

// Animation seconds are stretched for observation. The HUD shows illustrative network times in ms.
export function packetAt(scene, elapsed) {
  const { route, slow, registration } = scene;
  if (route.length < 2) return null;
  const lastLeg = route.length - 2;
  const returnsToBrowser = route.at(-1) === 0;
  const normal = 1.65;
  const lastDuration = returnsToBrowser && slow ? 3.6 : normal;
  const arrival = lastLeg * normal + lastDuration;
  const hold = registration && returnsToBrowser ? 2 : 0;
  const travel = elapsed % (arrival + hold);
  if (travel >= arrival) return { confirmed: true };
  const leg = Math.min(lastLeg, Math.floor(travel / normal));
  return {
    from: route[leg], to: route[leg + 1],
    fraction: (travel - leg * normal) / (leg === lastLeg ? lastDuration : normal),
  };
}
