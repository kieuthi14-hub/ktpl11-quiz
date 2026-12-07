# Hệ Thống Kiểm Tra Thường Xuyên - GDKT&PL 11 📚

Ứng dụng kiểm tra trắc nghiệm trực tuyến môn **Giáo dục kinh tế và pháp luật lớp 11** (*Kết nối tri thức với cuộc sống*), thiết kế theo cấu trúc và giao diện của hệ thống **KTPL 12**.

## ✨ Tính năng chính

- **8 mã đề chuẩn (`121` – `128`)**:
  - Mỗi đề gồm **10 câu trong 15 phút**:
    - **Phần I (5 câu Trắc nghiệm — 5,0 điểm)**: tự động trộn thứ tự đáp án A, B, C, D.
    - **Phần II (5 câu Trả lời ngắn — 5,0 điểm)**: chấm tự động linh hoạt (không phân biệt hoa/thường, có dấu/không dấu, `quản lí`/`quản lý`, viết cả câu ngắn hoặc cụm từ khóa chuẩn; chặn đoán gộp nhiều đáp án).
- **Phát mã đề tuần tự theo thứ tự vào thi trước/sau**:
  - Học sinh vào trước nhận mã đề lần lượt **121 → 122 → 123 → 124 → 125 → 126 → 127 → 128 → quay lại 121**.
  - Khi kết nối Google Apps Script (`google_apps_script.js`), bộ đếm dùng `LockService` để cấp mã đề tuần tự chính xác trên mọi thiết bị học sinh.
  - Khi chạy cục bộ chưa gắn Google Sheet, bộ đếm tự cấp tuần tự qua `localStorage`.
- **Chế độ kiểm tra nghiêm túc (Chỉ chấm điểm, ẩn đáp án)**:
  - Trong lúc làm bài và sau khi nộp bài, học sinh **chỉ thấy điểm số**, không hiển thị đáp án hay lời giải.
  - Đồng hồ đếm ngược **15 phút** tự động thu bài khi hết giờ.
  - Giám sát rời màn hình / chuyển tab (rời 3 lần tự động khóa và thu bài).
  - Tải ảnh **Phiếu Điểm (.PNG)** ngay sau khi nộp bài.
- **Sổ điểm Giáo viên (`giaovien.html`)**:
  - Mã PIN mặc định: `123456` (có nút đổi mã PIN).
  - Xem toàn bộ bài nộp, thống kê phân bổ 8 mã đề, xem chi tiết câu trả lời ngắn của từng học sinh, xem 8 mã đề & đáp án gốc, đặt lại thứ tự phát mã đề về `121`, và xuất **Excel (.CSV UTF-8)** chuẩn vnEdu.

## 📂 Danh sách tệp

- `index.html`: Trang làm bài kiểm tra của học sinh.
- `giaovien.html`: Trang quản lý điểm, xem 8 mã đề đáp án và cấu hình của giáo viên.
- `questions_kttx.js`: Ngân hàng 8 mã đề (`121`–`128`) và bộ chấm câu trả lời ngắn.
- `rosters.js`: Danh sách lớp khối 11 (có thể bổ sung danh sách học sinh sau).
- `google_apps_script.js`: Mã Google Apps Script để đồng bộ mã đề tuần tự và lưu điểm lên Google Sheets.

## 🚀 Hướng dẫn kết nối Google Sheets (khi cho cả lớp làm bài đồng thời)

1. Tạo một Google Sheet mới, vào **Tiện ích mở rộng → Apps Script**.
2. Dán toàn bộ nội dung file `google_apps_script.js` vào trình soạn thảo rồi lưu lại.
3. Chọn **Triển khai (Deploy) → Tùy chọn triển khai mới → Ứng dụng web (Web app)**:
   - Thực thi dưới dạng: **Tôi (Me)**
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**
4. Sao chép **URL Web App** (`https://script.google.com/macros/s/.../exec`):
   - Dán vào `DEFAULT_GOOGLE_SCRIPT_URL` trong `index.html` (trước khi đẩy lên GitHub Pages), và
   - Dán vào mục **⚙️ Cài đặt Google Sheets & Mã Đề** trong `giaovien.html`.
