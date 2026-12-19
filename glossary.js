// Dữ liệu từ điển IT dùng trực tiếp cả khi mở file:// không qua server
window.IT_GLOSSARY_DATA = [
  {
    "en": "abstraction",
    "vi": "tính trừu tượng",
    "pos": "n",
    "ipa": "/æbˈstræk.ʃən/",
    "cat": "OOP",
    "note": "Ẩn đi chi tiết cài đặt phức tạp, chỉ lộ ra giao diện cần thiết.",
    "exEn": "Abstraction helps reduce code complexity.",
    "exVi": "Tính trừu tượng giúp giảm độ phức tạp của mã nguồn."
  },
  {
    "en": "encapsulation",
    "vi": "tính đóng gói",
    "pos": "n",
    "ipa": "/ɪnˌkæp.sjʊˈleɪ.ʃən/",
    "cat": "OOP",
    "note": "Gom dữ liệu và phương thức xử lý vào một lớp, giới hạn truy cập trực tiếp.",
    "exEn": "Use private fields to enforce encapsulation.",
    "exVi": "Hãy dùng thuộc tính private để đảm bảo tính đóng gói."
  },
  {
    "en": "inheritance",
    "vi": "tính kế thừa",
    "pos": "n",
    "ipa": "/ɪnˈher.ɪ.təns/",
    "cat": "OOP",
    "note": "Lớp con kế thừa thuộc tính và phương thức từ lớp cha.",
    "exEn": "Java supports single class inheritance.",
    "exVi": "Java hỗ trợ đơn kế thừa đối với lớp."
  },
  {
    "en": "polymorphism",
    "vi": "tính đa hình",
    "pos": "n",
    "ipa": "/ˌpɒl.ɪˈmɔː.fɪ.zəm/",
    "cat": "OOP",
    "note": "Cùng một giao diện/hàm nhưng hành vi khác nhau tùy đối tượng thực thi.",
    "exEn": "Polymorphism allows objects of different classes to be treated through a common interface.",
    "exVi": "Tính đa hình cho phép xử lý các đối tượng thuộc nhiều lớp khác nhau thông qua một giao diện chung."
  },
  {
    "en": "interface",
    "vi": "giao diện (hợp đồng lớp)",
    "pos": "n",
    "ipa": "/ˈɪn.tə.feɪs/",
    "cat": "OOP",
    "note": "Trong OOP là bộ chữ ký hàm phải cài đặt; trong UI là giao diện người dùng.",
    "exEn": "Implement the Comparable interface to sort objects.",
    "exVi": "Cài đặt interface Comparable để sắp xếp các đối tượng."
  },
  {
    "en": "constructor",
    "vi": "hàm khởi tạo",
    "pos": "n",
    "ipa": "/kənˈstrʌk.tər/",
    "cat": "OOP",
    "note": "Tránh dịch là 'người xây dựng'.",
    "exEn": "The constructor initializes all required properties.",
    "exVi": "Hàm khởi tạo gán giá trị ban đầu cho tất cả thuộc tính cần thiết."
  },
  {
    "en": "destructor",
    "vi": "hàm hủy",
    "pos": "n",
    "ipa": "/dɪˈstrʌk.tər/",
    "cat": "OOP",
    "note": "Tự động gọi khi giải phóng đối tượng (C++, C#).",
    "exEn": "Free dynamic memory inside the destructor.",
    "exVi": "Giải phóng bộ nhớ động bên trong hàm hủy."
  },
  {
    "en": "refactor",
    "vi": "tái cấu trúc mã nguồn",
    "pos": "v",
    "ipa": "/ˌriːˈfæk.tər/",
    "cat": "OOP",
    "note": "Cải thiện cấu trúc/độ sạch code mà không đổi hành vi bên ngoài.",
    "exEn": "We need to refactor this legacy module.",
    "exVi": "Chúng ta cần tái cấu trúc module cũ này."
  },
  {
    "en": "deprecated",
    "vi": "đã lỗi thời (sắp bị loại bỏ)",
    "pos": "adj",
    "ipa": "/ˈdep.rə.keɪ.tɪd/",
    "cat": "OOP",
    "note": "Vẫn còn chạy nhưng được khuyến cáo không dùng cho code mới.",
    "exEn": "Avoid calling deprecated methods in production.",
    "exVi": "Tránh gọi các phương thức đã lỗi thời trên môi trường thật."
  },
  {
    "en": "boilerplate",
    "vi": "mã lặp đi lặp lại (code mẫu cơ bản)",
    "pos": "n",
    "ipa": "/ˈbɔɪ.lə.pleɪt/",
    "cat": "OOP",
    "note": "Đoạn code cấu hình/khởi tạo phải viết lại nhiều lần.",
    "exEn": "This library eliminates most of the boilerplate code.",
    "exVi": "Thư viện này loại bỏ phần lớn đoạn mã lặp đi lặp lại."
  },
  {
    "en": "memory leak",
    "vi": "rò rỉ bộ nhớ",
    "pos": "n",
    "ipa": "/ˈmem.ər.i liːk/",
    "cat": "OOP",
    "note": "Bộ nhớ được cấp phát nhưng không được giải phóng khi hết dùng.",
    "exEn": "Fix memory leak in async request handler.",
    "exVi": "Sửa lỗi rò rỉ bộ nhớ trong trình xử lý yêu cầu bất đồng bộ."
  },
  {
    "en": "null pointer",
    "vi": "con trỏ rỗng (null)",
    "pos": "n",
    "ipa": "/nʌl ˈpɔɪn.tər/",
    "cat": "OOP",
    "note": "Lỗi phổ biến khi truy cập đối tượng chưa được khởi tạo.",
    "exEn": "Always check for a null pointer before dereferencing.",
    "exVi": "Luôn kiểm tra con trỏ rỗng trước khi truy xuất vùng nhớ."
  },
  {
    "en": "dependency injection",
    "vi": "tiêm phụ thuộc (DI)",
    "pos": "n",
    "ipa": "/dɪˈpen.dən.si ɪnˈdʒek.ʃən/",
    "cat": "OOP",
    "note": "Kỹ thuật truyền đối tượng phụ thuộc từ bên ngoài vào thay vì tự khởi tạo.",
    "exEn": "Dependency injection makes unit testing much easier.",
    "exVi": "Tiêm phụ thuộc giúp việc kiểm thử đơn vị dễ dàng hơn nhiều."
  },
  {
    "en": "immutable",
    "vi": "bất biến (không thể thay đổi)",
    "pos": "adj",
    "ipa": "/ɪˈmjuː.tə.bəl/",
    "cat": "OOP",
    "note": "Trạng thái không thể sửa sau khi tạo (ví dụ String trong Java).",
    "exEn": "Strings are immutable in Java and Python.",
    "exVi": "Chuỗi ký tự là kiểu bất biến trong Java và Python."
  },
  {
    "en": "concurrency",
    "vi": "tính đồng thời (xử lý đồng thời)",
    "pos": "n",
    "ipa": "/kənˈkʌr.ən.si/",
    "cat": "OOP",
    "note": "Khác với parallelism (song song): concurrency là quản lý nhiều tác vụ xen kẽ.",
    "exEn": "Go is famous for its lightweight concurrency model.",
    "exVi": "Go nổi tiếng với mô hình xử lý đồng thời gọn nhẹ."
  },
  {
    "en": "parallelism",
    "vi": "tính song song",
    "pos": "n",
    "ipa": "/ˈpær.ə.lel.ɪ.zəm/",
    "cat": "OOP",
    "note": "Chạy nhiều tác vụ thực sự cùng một thời điểm trên nhiều nhân CPU.",
    "exEn": "Parallelism speeds up matrix multiplication.",
    "exVi": "Tính song song tăng tốc phép nhân ma trận."
  },
  {
    "en": "exception",
    "vi": "ngoại lệ",
    "pos": "n",
    "ipa": "/ɪkˈsep.ʃən/",
    "cat": "OOP",
    "note": "Lỗi phát sinh lúc chạy chương trình (runtime) có thể bắt bằng try/catch.",
    "exEn": "Catch the exception and log the stack trace.",
    "exVi": "Bắt ngoại lệ và ghi lại vết ngăn xếp."
  },
  {
    "en": "stack trace",
    "vi": "vết ngăn xếp (dấu vết lỗi)",
    "pos": "n",
    "ipa": "/stæk treɪs/",
    "cat": "OOP",
    "note": "Danh sách các lời gọi hàm dẫn tới vị trí xảy ra lỗi.",
    "exEn": "Read the stack trace from top to bottom.",
    "exVi": "Hãy đọc vết ngăn xếp từ trên xuống dưới."
  },
  {
    "en": "callback",
    "vi": "hàm gọi lại",
    "pos": "n",
    "ipa": "/ˈkɔːl.bæk/",
    "cat": "OOP",
    "note": "Hàm truyền làm đối số để gọi sau khi một tác vụ hoàn tất.",
    "exEn": "Pass a callback function to handle the result.",
    "exVi": "Truyền một hàm gọi lại để xử lý kết quả."
  },
  {
    "en": "asynchronous",
    "vi": "bất đồng bộ",
    "pos": "adj",
    "ipa": "/eɪˈsɪŋ.krə.nəs/",
    "cat": "OOP",
    "note": "Thường viết tắt là async; không chặn luồng chính khi chờ I/O.",
    "exEn": "Use asynchronous requests to keep the UI responsive.",
    "exVi": "Dùng các yêu cầu bất đồng bộ để giao diện luôn mượt mà."
  },
  {
    "en": "async",
    "vi": "bất đồng bộ",
    "pos": "adj",
    "ipa": "/ˈeɪ.sɪŋk/",
    "cat": "OOP",
    "note": "Dạng viết tắt của asynchronous.",
    "exEn": "Handle errors inside every async function.",
    "exVi": "Hãy xử lý lỗi bên trong mọi hàm bất đồng bộ."
  },
  {
    "en": "synchronous",
    "vi": "đồng bộ",
    "pos": "adj",
    "ipa": "/ˈsɪŋ.krə.nəs/",
    "cat": "OOP",
    "note": "Thực thi tuần tự, chờ tác vụ trước xong mới chạy tiếp.",
    "exEn": "Synchronous disk reads can block the event loop.",
    "exVi": "Đọc ổ đĩa đồng bộ có thể làm nghẽn vòng lặp sự kiện."
  },
  {
    "en": "recursion",
    "vi": "đệ quy",
    "pos": "n",
    "ipa": "/rɪˈkɜː.ʃən/",
    "cat": "DSA",
    "note": "Kỹ thuật hàm tự gọi lại chính nó.",
    "exEn": "Every recursion needs a base case.",
    "exVi": "Mọi hàm đệ quy đều cần có điều kiện dừng."
  },
  {
    "en": "time complexity",
    "vi": "độ phức tạp thời gian",
    "pos": "n",
    "ipa": "/taɪm kəmˈplek.sə.ti/",
    "cat": "DSA",
    "note": "Đánh giá tốc độ tăng số phép toán theo kích thước đầu vào (Big-O).",
    "exEn": "Binary search has O(log n) time complexity.",
    "exVi": "Tìm kiếm nhị phân có độ phức tạp thời gian O(log n)."
  },
  {
    "en": "space complexity",
    "vi": "độ phức tạp không gian",
    "pos": "n",
    "ipa": "/speɪs kəmˈplek.sə.ti/",
    "cat": "DSA",
    "note": "Lượng bộ nhớ bổ sung mà thuật toán cần dùng.",
    "exEn": "Merge sort uses O(n) space complexity.",
    "exVi": "Sắp xếp trộn sử dụng độ phức tạp không gian O(n)."
  },
  {
    "en": "hash table",
    "vi": "bảng băm",
    "pos": "n",
    "ipa": "/hæʃ ˈteɪ.bəl/",
    "cat": "DSA",
    "note": "Cấu trúc lưu cặp khóa - giá trị với truy xuất trung bình O(1).",
    "exEn": "A hash table provides fast key lookups.",
    "exVi": "Bảng băm cho phép tra cứu theo khóa rất nhanh."
  },
  {
    "en": "linked list",
    "vi": "danh sách liên kết",
    "pos": "n",
    "ipa": "/lɪŋkt lɪst/",
    "cat": "DSA",
    "note": "Các phần tử (node) nối với nhau qua con trỏ.",
    "exEn": "Deleting from a doubly linked list is O(1).",
    "exVi": "Xóa phần tử khỏi danh sách liên kết đôi tốn O(1)."
  },
  {
    "en": "binary tree",
    "vi": "cây nhị phân",
    "pos": "n",
    "ipa": "/ˈbaɪ.nə.ri triː/",
    "cat": "DSA",
    "note": "Mỗi nút có tối đa 2 nút con (trái và phải).",
    "exEn": "Traverse the binary tree in-order.",
    "exVi": "Duyệt cây nhị phân theo thứ tự giữa."
  },
  {
    "en": "heap",
    "vi": "đống (cấu trúc heap / vùng nhớ heap)",
    "pos": "n",
    "ipa": "/hiːp/",
    "cat": "DSA",
    "note": "Trong DSA là cây heap (min/max heap); trong OS là vùng nhớ cấp phát động.",
    "exEn": "A priority queue is commonly implemented with a heap.",
    "exVi": "Hàng đợi ưu tiên thường được cài đặt bằng heap."
  },
  {
    "en": "queue",
    "vi": "hàng đợi",
    "pos": "n",
    "ipa": "/kjuː/",
    "cat": "DSA",
    "note": "Hoạt động theo nguyên tắc FIFO (vào trước ra trước).",
    "exEn": "Push incoming jobs into a message queue.",
    "exVi": "Đưa các tác vụ đến vào hàng đợi thông điệp."
  },
  {
    "en": "stack",
    "vi": "ngăn xếp",
    "pos": "n",
    "ipa": "/stæk/",
    "cat": "DSA",
    "note": "Hoạt động theo nguyên tắc LIFO (vào sau ra trước).",
    "exEn": "Function calls are stored on the call stack.",
    "exVi": "Các lời gọi hàm được lưu trên ngăn xếp lời gọi."
  },
  {
    "en": "greedy algorithm",
    "vi": "thuật toán tham lam",
    "pos": "n",
    "ipa": "/ˈɡriː.di ˈæl.ɡə.rɪ.ðəm/",
    "cat": "DSA",
    "note": "Chọn phương án tối ưu cục bộ ở mỗi bước.",
    "exEn": "Dijkstra uses a greedy algorithm strategy.",
    "exVi": "Thuật toán Dijkstra sử dụng chiến lược tham lam."
  },
  {
    "en": "dynamic programming",
    "vi": "quy hoạch động",
    "pos": "n",
    "ipa": "/daɪˈnæm.ɪk ˈprəʊ.ɡræm.ɪŋ/",
    "cat": "DSA",
    "note": "Chia bài toán lớn thành bài toán con gối nhau và lưu kết quả.",
    "exEn": "Solve the knapsack problem using dynamic programming.",
    "exVi": "Giải bài toán cái túi bằng quy hoạch động."
  },
  {
    "en": "edge case",
    "vi": "trường hợp biên",
    "pos": "n",
    "ipa": "/edʒ keɪs/",
    "cat": "DSA",
    "note": "Trường hợp đầu vào cực trị/đặc biệt như rỗng, 0, số âm, rất lớn.",
    "exEn": "Don't forget to test the empty array edge case.",
    "exVi": "Đừng quên kiểm thử trường hợp biên là mảng rỗng."
  },
  {
    "en": "endpoint",
    "vi": "điểm cuối API",
    "pos": "n",
    "ipa": "/ˈend.pɔɪnt/",
    "cat": "Web",
    "note": "Địa chỉ URL cụ thể nhận request trong một API.",
    "exEn": "This API endpoint returns a JSON payload.",
    "exVi": "Điểm cuối API này trả về dữ liệu JSON."
  },
  {
    "en": "payload",
    "vi": "dữ liệu tải trọng (nội dung chính của request/response)",
    "pos": "n",
    "ipa": "/ˈpeɪ.ləʊd/",
    "cat": "Web",
    "note": "Tránh dịch là 'tải hàng'.",
    "exEn": "Send the user object in the request payload.",
    "exVi": "Gửi đối tượng người dùng trong phần dữ liệu của yêu cầu."
  },
  {
    "en": "middleware",
    "vi": "phần mềm trung gian",
    "pos": "n",
    "ipa": "/ˈmɪd.əl.weər/",
    "cat": "Web",
    "note": "Lớp xử lý nằm giữa request và controller (xác thực, log, CORS).",
    "exEn": "Add authentication middleware to protect routes.",
    "exVi": "Thêm lớp trung gian xác thực để bảo vệ các tuyến đường."
  },
  {
    "en": "rate limiting",
    "vi": "giới hạn tốc độ / tần suất truy cập",
    "pos": "n",
    "ipa": "/reɪt ˈlɪm.ɪ.tɪŋ/",
    "cat": "Web",
    "note": "Ngăn spam hoặc DDoS bằng cách giới hạn số request mỗi giây/phút.",
    "exEn": "Enable rate limiting on public endpoints.",
    "exVi": "Bật giới hạn tần suất truy cập trên các endpoint công khai."
  },
  {
    "en": "pagination",
    "vi": "phân trang",
    "pos": "n",
    "ipa": "/ˌpædʒ.ɪˈneɪ.ʃən/",
    "cat": "Web",
    "note": "Chia danh sách dữ liệu lớn thành từng trang nhỏ.",
    "exEn": "Implement cursor-based pagination for the feed.",
    "exVi": "Triển khai phân trang theo con trỏ cho bảng tin."
  },
  {
    "en": "authentication",
    "vi": "xác thực danh tính",
    "pos": "n",
    "ipa": "/ɔːˌθen.tɪˈkeɪ.ʃən/",
    "cat": "Web",
    "note": "Trả lời câu hỏi 'Bạn là ai?' (AuthN). Khác với authorization.",
    "exEn": "JWT is widely used for stateless authentication.",
    "exVi": "JWT được dùng rộng rãi để xác thực không trạng thái."
  },
  {
    "en": "authorization",
    "vi": "phân quyền (ủy quyền)",
    "pos": "n",
    "ipa": "/ˌɔː.θər.aɪˈzeɪ.ʃən/",
    "cat": "Web",
    "note": "Trả lời câu hỏi 'Bạn được làm gì?' (AuthZ).",
    "exEn": "Check role-based authorization before deleting records.",
    "exVi": "Kiểm tra phân quyền theo vai trò trước khi xóa bản ghi."
  },
  {
    "en": "responsive",
    "vi": "tương thích đa màn hình (đáp ứng)",
    "pos": "adj",
    "ipa": "/rɪˈspɒn.sɪv/",
    "cat": "Web",
    "note": "Giao diện tự co giãn hợp lý trên điện thoại, tablet, máy tính.",
    "exEn": "Build a responsive layout with CSS Grid.",
    "exVi": "Xây dựng bố cục tương thích đa màn hình bằng CSS Grid."
  },
  {
    "en": "webhook",
    "vi": "callback qua HTTP (webhook)",
    "pos": "n",
    "ipa": "/ˈweb.hʊk/",
    "cat": "Web",
    "note": "Cơ chế server tự gọi URL của bạn khi có sự kiện xảy ra.",
    "exEn": "Configure a webhook to listen for payment events.",
    "exVi": "Cấu hình webhook để lắng nghe các sự kiện thanh toán."
  },
  {
    "en": "serialization",
    "vi": "tuần tự hóa dữ liệu",
    "pos": "n",
    "ipa": "/ˌsɪə.ri.ə.laɪˈzeɪ.ʃən/",
    "cat": "Web",
    "note": "Chuyển đối tượng thành chuỗi byte/JSON để gửi qua mạng hoặc lưu trữ.",
    "exEn": "JSON serialization is slow for huge binaries.",
    "exVi": "Tuần tự hóa bằng JSON chậm đối với dữ liệu nhị phân lớn."
  },
  {
    "en": "request handler",
    "vi": "trình xử lý yêu cầu",
    "pos": "n",
    "ipa": "/rɪˈkwest ˈhænd.lər/",
    "cat": "Web",
    "note": "Hàm tiếp nhận và trả kết quả cho HTTP request.",
    "exEn": "Validate inputs inside the request handler.",
    "exVi": "Kiểm tra dữ liệu đầu vào bên trong trình xử lý yêu cầu."
  },
  {
    "en": "latency",
    "vi": "độ trễ",
    "pos": "n",
    "ipa": "/ˈleɪ.tən.si/",
    "cat": "Web",
    "note": "Thời gian từ lúc gửi yêu cầu đến lúc nhận được phản hồi đầu tiên.",
    "exEn": "Move the server closer to users to cut latency.",
    "exVi": "Đặt máy chủ gần người dùng hơn để giảm độ trễ."
  },
  {
    "en": "throughput",
    "vi": "thông lượng",
    "pos": "n",
    "ipa": "/ˈθruː.pʊt/",
    "cat": "Web",
    "note": "Số lượng tác vụ/request xử lý được trong một đơn vị thời gian.",
    "exEn": "Caching increased the API throughput significantly.",
    "exVi": "Bộ nhớ đệm giúp tăng đáng kể thông lượng của API."
  },
  {
    "en": "state management",
    "vi": "quản lý trạng thái",
    "pos": "n",
    "ipa": "/steɪt ˈmæn.ɪdʒ.mənt/",
    "cat": "Web",
    "note": "Cách tổ chức và đồng bộ dữ liệu giao diện (Redux, Zustand, Signals).",
    "exEn": "Use Context or Zustand for global state management.",
    "exVi": "Dùng Context hoặc Zustand để quản lý trạng thái toàn cục."
  },
  {
    "en": "rendering",
    "vi": "kết xuất giao diện (render)",
    "pos": "n",
    "ipa": "/ˈren.dər.ɪŋ/",
    "cat": "Web",
    "note": "Biến dữ liệu/code thành hình ảnh hiển thị trên màn hình.",
    "exEn": "Server-side rendering improves initial load SEO.",
    "exVi": "Kết xuất phía máy chủ giúp cải thiện SEO khi tải lần đầu."
  },
  {
    "en": "schema",
    "vi": "lược đồ cơ sở dữ liệu",
    "pos": "n",
    "ipa": "/ˈskiː.mə/",
    "cat": "Database",
    "note": "Cấu trúc các bảng, cột, kiểu dữ liệu và quan hệ trong DB.",
    "exEn": "Update the database schema before deploying.",
    "exVi": "Cập nhật lược đồ cơ sở dữ liệu trước khi triển khai."
  },
  {
    "en": "migration",
    "vi": "di chuyển / cập nhật phiên bản cấu trúc DB",
    "pos": "n",
    "ipa": "/maɪˈɡreɪ.ʃən/",
    "cat": "Database",
    "note": "File kịch bản thay đổi schema DB có quản lý phiên bản.",
    "exEn": "Run the latest SQL migration script.",
    "exVi": "Chạy kịch bản cập nhật cấu trúc SQL mới nhất."
  },
  {
    "en": "normalization",
    "vi": "chuẩn hóa dữ liệu",
    "pos": "n",
    "ipa": "/ˌnɔː.mə.laɪˈzeɪ.ʃən/",
    "cat": "Database",
    "note": "Tách bảng để giảm trùng lặp và tránh bất thường dữ liệu (1NF, 2NF, 3NF).",
    "exEn": "Database normalization reduces data redundancy.",
    "exVi": "Chuẩn hóa cơ sở dữ liệu giúp giảm dư thừa dữ liệu."
  },
  {
    "en": "foreign key",
    "vi": "khóa ngoại",
    "pos": "n",
    "ipa": "/ˈfɒr.ən kiː/",
    "cat": "Database",
    "note": "Cột liên kết tới khóa chính của bảng khác.",
    "exEn": "Add a foreign key constraint on user_id.",
    "exVi": "Thêm ràng buộc khóa ngoại cho cột user_id."
  },
  {
    "en": "primary key",
    "vi": "khóa chính",
    "pos": "n",
    "ipa": "/ˈpraɪ.mə.ri kiː/",
    "cat": "Database",
    "note": "Định danh duy nhất cho mỗi bản ghi trong bảng.",
    "exEn": "Every table should define a primary key.",
    "exVi": "Mỗi bảng nên định nghĩa một khóa chính."
  },
  {
    "en": "index",
    "vi": "chỉ mục",
    "pos": "n",
    "ipa": "/ˈɪn.deks/",
    "cat": "Database",
    "note": "Giúp truy vấn SELECT nhanh hơn nhưng làm ghi dữ liệu chậm nhẹ.",
    "exEn": "Create an index on the email column.",
    "exVi": "Tạo chỉ mục trên cột email."
  },
  {
    "en": "transaction",
    "vi": "giao dịch (CSDL)",
    "pos": "n",
    "ipa": "/trænˈzæk.ʃən/",
    "cat": "Database",
    "note": "Một nhóm thao tác SQL thực hiện trọn vẹn (ACID) hoặc hủy bỏ hoàn toàn.",
    "exEn": "Wrap the balance transfer in a single transaction.",
    "exVi": "Bọc thao tác chuyển tiền trong một giao dịch duy nhất."
  },
  {
    "en": "rollback",
    "vi": "hoàn tác giao dịch",
    "pos": "v/n",
    "ipa": "/ˈrəʊl.bæk/",
    "cat": "Database",
    "note": "Đưa DB hoặc bản deploy về trạng thái trước đó khi có lỗi.",
    "exEn": "Rollback the transaction if any query fails.",
    "exVi": "Hoàn tác giao dịch nếu bất kỳ truy vấn nào thất bại."
  },
  {
    "en": "query",
    "vi": "truy vấn",
    "pos": "n/v",
    "ipa": "/ˈkwɪə.ri/",
    "cat": "Database",
    "note": "Câu lệnh hỏi/lấy dữ liệu từ CSDL.",
    "exEn": "Optimize the slow SQL query using EXPLAIN.",
    "exVi": "Tối ưu câu truy vấn SQL chạy chậm bằng lệnh EXPLAIN."
  },
  {
    "en": "replication",
    "vi": "sao chép đồng bộ dữ liệu (nhân bản)",
    "pos": "n",
    "ipa": "/ˌrep.lɪˈkeɪ.ʃən/",
    "cat": "Database",
    "note": "Sao chép DB sang nhiều máy chủ để dự phòng và chia tải đọc.",
    "exEn": "Enable read replication for better availability.",
    "exVi": "Bật nhân bản bản đọc để tăng tính sẵn sàng."
  },
  {
    "en": "sharding",
    "vi": "phân mảnh dữ liệu ngang",
    "pos": "n",
    "ipa": "/ˈʃɑː.dɪŋ/",
    "cat": "Database",
    "note": "Chia dữ liệu lớn ra nhiều server độc lập theo một khóa.",
    "exEn": "Sharding helps databases scale horizontally.",
    "exVi": "Phân mảnh giúp cơ sở dữ liệu mở rộng theo chiều ngang."
  },
  {
    "en": "redundancy",
    "vi": "dư thừa dữ liệu / dự phòng hệ thống",
    "pos": "n",
    "ipa": "/rɪˈdʌn.dən.si/",
    "cat": "Database",
    "note": "Trong DB thường mang nghĩa tiêu cực (trùng lặp); trong hạ tầng là dự phòng an toàn.",
    "exEn": "Remove unnecessary data redundancy across tables.",
    "exVi": "Loại bỏ sự dư thừa dữ liệu không cần thiết giữa các bảng."
  },
  {
    "en": "deadlock",
    "vi": "bế tắc (khóa chết)",
    "pos": "n",
    "ipa": "/ˈded.lɒk/",
    "cat": "Network",
    "note": "Hai hay nhiều tiến trình chờ tài nguyên của nhau mãi mãi. Tránh dịch là 'khóa chết người'.",
    "exEn": "Acquire locks in the same order to prevent deadlock.",
    "exVi": "Chiếm khóa theo cùng một thứ tự để tránh tình trạng bế tắc."
  },
  {
    "en": "race condition",
    "vi": "điều kiện tranh chấp",
    "pos": "n",
    "ipa": "/reɪs kənˈdɪʃ.ən/",
    "cat": "Network",
    "note": "Kết quả phụ thuộc vào thứ tự thực thi không xác định giữa các luồng.",
    "exEn": "Use a mutex to eliminate the race condition.",
    "exVi": "Dùng mutex để loại bỏ điều kiện tranh chấp."
  },
  {
    "en": "thread",
    "vi": "luồng (thực thi)",
    "pos": "n",
    "ipa": "/θred/",
    "cat": "Network",
    "note": "Tránh dịch là 'sợi chỉ'. Một process có thể chứa nhiều thread.",
    "exEn": "Never update UI components from a background thread.",
    "exVi": "Không bao giờ cập nhật giao diện từ luồng nền."
  },
  {
    "en": "process",
    "vi": "tiến trình",
    "pos": "n",
    "ipa": "/ˈprəʊ.ses/",
    "cat": "Network",
    "note": "Một chương trình đang chạy có không gian bộ nhớ riêng.",
    "exEn": "Kill the unresponsive background process.",
    "exVi": "Dừng tiến trình nền không phản hồi."
  },
  {
    "en": "mutex",
    "vi": "khóa loại trừ tương hỗ (mutex)",
    "pos": "n",
    "ipa": "/ˈmjuː.teks/",
    "cat": "Network",
    "note": "Đảm bảo chỉ một luồng được truy cập tài nguyên dùng chung tại một thời điểm.",
    "exEn": "Lock the mutex before modifying shared state.",
    "exVi": "Khóa mutex trước khi sửa đổi trạng thái dùng chung."
  },
  {
    "en": "semaphore",
    "vi": "đèn hiệu đồng bộ (semaphore)",
    "pos": "n",
    "ipa": "/ˈsem.ə.fɔːr/",
    "cat": "Network",
    "note": "Bộ đếm kiểm soát số lượng luồng tối đa truy cập tài nguyên.",
    "exEn": "Limit concurrent connections with a semaphore.",
    "exVi": "Giới hạn số kết nối đồng thời bằng semaphore."
  },
  {
    "en": "cache",
    "vi": "bộ nhớ đệm",
    "pos": "n",
    "ipa": "/kæʃ/",
    "cat": "Network",
    "note": "Lưu tạm dữ liệu hay dùng để truy xuất nhanh hơn.",
    "exEn": "Clear the Redis cache after updating settings.",
    "exVi": "Xóa bộ nhớ đệm Redis sau khi cập nhật cài đặt."
  },
  {
    "en": "bandwidth",
    "vi": "băng thông",
    "pos": "n",
    "ipa": "/ˈbænd.wɪtθ/",
    "cat": "Network",
    "note": "Dung lượng dữ liệu tối đa truyền tải qua mạng trong 1 giây.",
    "exEn": "Compress images to save network bandwidth.",
    "exVi": "Nén hình ảnh để tiết kiệm băng thông mạng."
  },
  {
    "en": "firewall",
    "vi": "tường lửa",
    "pos": "n",
    "ipa": "/ˈfaɪə.wɔːl/",
    "cat": "Network",
    "note": "Hệ thống kiểm soát lưu lượng mạng vào/ra theo quy tắc bảo mật.",
    "exEn": "Block unused ports on the server firewall.",
    "exVi": "Chặn các cổng không dùng trên tường lửa máy chủ."
  },
  {
    "en": "handshake",
    "vi": "bắt tay (thiết lập kết nối)",
    "pos": "n",
    "ipa": "/ˈhænd.ʃeɪk/",
    "cat": "Network",
    "note": "Quá trình trao đổi thông tin ban đầu giữa client và server (TCP/TLS).",
    "exEn": "TCP uses a three-way handshake to connect.",
    "exVi": "TCP sử dụng quá trình bắt tay ba bước để kết nối."
  },
  {
    "en": "load balancer",
    "vi": "bộ cân bằng tải",
    "pos": "n",
    "ipa": "/ləʊd ˈbæl.ən.sər/",
    "cat": "Network",
    "note": "Phân phối lưu lượng truy cập đều sang nhiều máy chủ.",
    "exEn": "Place a load balancer in front of your web servers.",
    "exVi": "Đặt bộ cân bằng tải phía trước các máy chủ web."
  },
  {
    "en": "proxy",
    "vi": "máy chủ ủy nhiệm (proxy)",
    "pos": "n",
    "ipa": "/ˈprɒk.si/",
    "cat": "Network",
    "note": "Trung gian chuyển tiếp request giữa client và server.",
    "exEn": "Nginx works great as a reverse proxy.",
    "exVi": "Nginx hoạt động rất tốt như một proxy ngược."
  },
  {
    "en": "commit",
    "vi": "xác nhận lưu thay đổi (commit)",
    "pos": "v/n",
    "ipa": "/kəˈmɪt/",
    "cat": "DevOps",
    "note": "Trong Git là tạo một mốc lưu trữ thay đổi vào lịch sử repo.",
    "exEn": "Write a clear commit message for each change.",
    "exVi": "Viết nội dung commit rõ ràng cho từng thay đổi."
  },
  {
    "en": "branch",
    "vi": "nhánh",
    "pos": "n",
    "ipa": "/brɑːntʃ/",
    "cat": "DevOps",
    "note": "Không dịch là 'cành cây' trong Git.",
    "exEn": "Create a feature branch before writing code.",
    "exVi": "Tạo một nhánh tính năng mới trước khi viết code."
  },
  {
    "en": "merge conflict",
    "vi": "xung đột hợp nhất (merge conflict)",
    "pos": "n",
    "ipa": "/mɜːdʒ ˈkɒn.flɪkt/",
    "cat": "DevOps",
    "note": "Xảy ra khi hai nhánh cùng sửa một đoạn code khác nhau.",
    "exEn": "Resolve the merge conflict locally before pushing.",
    "exVi": "Giải quyết xung đột hợp nhất trên máy trước khi đẩy lên."
  },
  {
    "en": "pull request",
    "vi": "yêu cầu hợp nhất mã (PR)",
    "pos": "n",
    "ipa": "/pʊl rɪˈkwest/",
    "cat": "DevOps",
    "note": "Đề nghị gộp thay đổi từ nhánh này vào nhánh chính để review.",
    "exEn": "Open a pull request for code review.",
    "exVi": "Mở một yêu cầu hợp nhất để đồng nghiệp kiểm tra mã."
  },
  {
    "en": "pipeline",
    "vi": "đường ống tự động hóa (CI/CD pipeline)",
    "pos": "n",
    "ipa": "/ˈpaɪp.laɪn/",
    "cat": "DevOps",
    "note": "Chuỗi các bước tự động build, test và deploy.",
    "exEn": "The CI pipeline failed on the unit test step.",
    "exVi": "Đường ống CI bị lỗi ở bước kiểm thử đơn vị."
  },
  {
    "en": "deployment",
    "vi": "triển khai (đưa lên môi trường chạy)",
    "pos": "n",
    "ipa": "/dɪˈplɔɪ.mənt/",
    "cat": "DevOps",
    "note": "Quá trình đưa phiên bản phần mềm mới lên server.",
    "exEn": "Zero-downtime deployment avoids service interruption.",
    "exVi": "Triển khai không gián đoạn giúp dịch vụ không bị ngừng hoạt động."
  },
  {
    "en": "container",
    "vi": "thùng chứa ứng dụng (container)",
    "pos": "n",
    "ipa": "/kənˈteɪ.nər/",
    "cat": "DevOps",
    "note": "Đóng gói code + thư viện + môi trường chạy (Docker).",
    "exEn": "Run the database inside a Docker container.",
    "exVi": "Chạy cơ sở dữ liệu bên trong một Docker container."
  },
  {
    "en": "orchestration",
    "vi": "điều phối hệ thống (container)",
    "pos": "n",
    "ipa": "/ˌɔː.kɪˈstreɪ.ʃən/",
    "cat": "DevOps",
    "note": "Tự động quản lý, nhân bản và phục hồi nhiều container (Kubernetes).",
    "exEn": "Kubernetes is the standard for container orchestration.",
    "exVi": "Kubernetes là tiêu chuẩn để điều phối container."
  },
  {
    "en": "repository",
    "vi": "kho lưu trữ mã nguồn (repo)",
    "pos": "n",
    "ipa": "/rɪˈpɒz.ɪ.tər.i/",
    "cat": "DevOps",
    "note": "Nơi chứa toàn bộ file dự án và lịch sử Git.",
    "exEn": "Clone the repository to your local machine.",
    "exVi": "Sao chép kho lưu trữ về máy tính cá nhân của bạn."
  },
  {
    "en": "scalability",
    "vi": "khả năng mở rộng",
    "pos": "n",
    "ipa": "/ˌskeɪ.ləˈbɪl.ə.ti/",
    "cat": "DevOps",
    "note": "Khả năng hệ thống vẫn chạy tốt khi lượng người dùng/dữ liệu tăng mạnh.",
    "exEn": "Design for horizontal scalability from day one.",
    "exVi": "Thiết kế để có thể mở rộng theo chiều ngang ngay từ đầu."
  },
  {
    "en": "hotfix",
    "vi": "bản vá nóng (sửa lỗi khẩn cấp)",
    "pos": "n",
    "ipa": "/ˈhɒt.fɪks/",
    "cat": "DevOps",
    "note": "Bản cập nhật khẩn cấp sửa lỗi nghiêm trọng đang xảy ra trên production.",
    "exEn": "Ship a hotfix to fix the checkout crash.",
    "exVi": "Phát hành bản vá nóng để sửa lỗi sập trang thanh toán."
  },
  {
    "en": "downtime",
    "vi": "thời gian ngừng hoạt động",
    "pos": "n",
    "ipa": "/ˈdaʊn.taɪm/",
    "cat": "DevOps",
    "note": "Khoảng thời gian hệ thống không thể truy cập.",
    "exEn": "Scheduled maintenance causes minimal downtime.",
    "exVi": "Bảo trì theo lịch trình chỉ gây thời gian gián đoạn tối thiểu."
  },
  {
    "en": "overfitting",
    "vi": "quá khớp (học vẹt)",
    "pos": "n",
    "ipa": "/ˌəʊ.vəˈfɪt.ɪŋ/",
    "cat": "AI",
    "note": "Mô hình học quá sát dữ liệu huấn luyện nhưng dự đoán kém trên dữ liệu mới.",
    "exEn": "Use dropout to reduce overfitting.",
    "exVi": "Dùng kỹ thuật dropout để giảm hiện tượng quá khớp."
  },
  {
    "en": "underfitting",
    "vi": "chưa khớp (học kém)",
    "pos": "n",
    "ipa": "/ˌʌn.dəˈfɪt.ɪŋ/",
    "cat": "AI",
    "note": "Mô hình quá đơn giản, chưa nắm bắt được quy luật dữ liệu.",
    "exEn": "A linear model caused underfitting on curved data.",
    "exVi": "Mô hình tuyến tính gây hiện tượng chưa khớp trên dữ liệu cong."
  },
  {
    "en": "inference",
    "vi": "suy luận (chạy dự đoán)",
    "pos": "n",
    "ipa": "/ˈɪn.fər.əns/",
    "cat": "AI",
    "note": "Quá trình dùng mô hình đã huấn luyện để đưa ra kết quả trên dữ liệu mới.",
    "exEn": "GPU acceleration speeds up model inference.",
    "exVi": "Tăng tốc GPU giúp chạy suy luận mô hình nhanh hơn."
  },
  {
    "en": "hyperparameter",
    "vi": "siêu tham số",
    "pos": "n",
    "ipa": "/ˌhaɪ.pə.pəˈræm.ɪ.tər/",
    "cat": "AI",
    "note": "Tham số cấu hình trước khi huấn luyện (learning rate, batch size).",
    "exEn": "Tune the learning rate hyperparameter.",
    "exVi": "Tinh chỉnh siêu tham số tốc độ học."
  },
  {
    "en": "embedding",
    "vi": "biểu diễn nhúng (vector nhúng)",
    "pos": "n",
    "ipa": "/ɪmˈbed.ɪŋ/",
    "cat": "AI",
    "note": "Biểu diễn từ, ảnh hoặc văn bản dưới dạng vector số học.",
    "exEn": "Store text embeddings in a vector database.",
    "exVi": "Lưu trữ các vector nhúng văn bản trong cơ sở dữ liệu vector."
  },
  {
    "en": "hallucination",
    "vi": "ảo giác AI (bịa thông tin)",
    "pos": "n",
    "ipa": "/həˌluː.sɪˈneɪ.ʃən/",
    "cat": "AI",
    "note": "Khi mô hình ngôn ngữ tạo ra thông tin sai nhưng nghe rất thuyết phục.",
    "exEn": "RAG helps reduce LLM hallucination.",
    "exVi": "RAG giúp giảm tình trạng ảo giác của mô hình ngôn ngữ lớn."
  },
  {
    "en": "fine-tuning",
    "vi": "tinh chỉnh mô hình",
    "pos": "n",
    "ipa": "/faɪn ˈtjuː.nɪŋ/",
    "cat": "AI",
    "note": "Huấn luyện tiếp mô hình có sẵn trên tập dữ liệu chuyên biệt.",
    "exEn": "Fine-tuning improved accuracy on medical texts.",
    "exVi": "Tinh chỉnh giúp tăng độ chính xác trên văn bản y khoa."
  },
  {
    "en": "vulnerability",
    "vi": "lỗ hổng bảo mật",
    "pos": "n",
    "ipa": "/ˌvʌl.nər.əˈbɪl.ə.ti/",
    "cat": "Security",
    "note": "Điểm yếu có thể bị kẻ tấn công khai thác.",
    "exEn": "Patch the critical vulnerability immediately.",
    "exVi": "Vá lỗ hổng bảo mật nghiêm trọng ngay lập tức."
  },
  {
    "en": "encryption",
    "vi": "mã hóa",
    "pos": "n",
    "ipa": "/ɪnˈkrɪp.ʃən/",
    "cat": "Security",
    "note": "Khác với hashing (băm): encryption có thể giải mã lại được nếu có khóa.",
    "exEn": "Use AES-256 encryption for sensitive files.",
    "exVi": "Dùng mã hóa AES-256 cho các tệp nhạy cảm."
  },
  {
    "en": "hashing",
    "vi": "băm (mã hóa một chiều)",
    "pos": "n",
    "ipa": "/ˈhæʃ.ɪŋ/",
    "cat": "Security",
    "note": "Không thể giải ngược về dữ liệu gốc; dùng để lưu mật khẩu.",
    "exEn": "Store passwords with bcrypt hashing.",
    "exVi": "Lưu mật khẩu bằng thuật toán băm bcrypt."
  },
  {
    "en": "injection",
    "vi": "tấn công chèn mã (injection)",
    "pos": "n",
    "ipa": "/ɪnˈdʒek.ʃən/",
    "cat": "Security",
    "note": "Ví dụ SQL injection: chèn truy vấn độc hại qua ô nhập liệu.",
    "exEn": "Parameterized queries prevent SQL injection.",
    "exVi": "Truy vấn có tham số giúp ngăn chặn SQL injection."
  },
  {
    "en": "zero-day",
    "vi": "lỗ hổng chưa được vá (zero-day)",
    "pos": "adj/n",
    "ipa": "/ˌzɪə.rəʊ ˈdeɪ/",
    "cat": "Security",
    "note": "Lỗ hổng mới bị phát hiện và nhà phát triển chưa kịp có bản vá.",
    "exEn": "Hackers exploited a zero-day flaw in the browser.",
    "exVi": "Tin tặc đã khai thác một lỗ hổng zero-day trên trình duyệt."
  },
  {
    "en": "sandbox",
    "vi": "môi trường cô lập (sandbox)",
    "pos": "n",
    "ipa": "/ˈsænd.bɒks/",
    "cat": "Security",
    "note": "Môi trường an toàn tách biệt để chạy thử code không tin cậy.",
    "exEn": "Execute untrusted scripts inside a sandbox.",
    "exVi": "Chạy các kịch bản không đáng tin cậy trong môi trường cô lập."
  },
  {
    "en": "checksum",
    "vi": "mã kiểm tra toàn vẹn (checksum)",
    "pos": "n",
    "ipa": "/ˈtʃek.sʌm/",
    "cat": "Security",
    "note": "Giá trị băm dùng để xác minh file tải về không bị lỗi hay sửa đổi.",
    "exEn": "Verify the SHA-256 checksum after downloading.",
    "exVi": "Xác minh mã kiểm tra SHA-256 sau khi tải xuống."
  }
];
