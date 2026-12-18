# Ứng dụng Hội viên Bắc Ninh — bản demo xem thử

Bản demo giao diện ứng dụng **Quản lý hội viên và kết nối doanh nghiệp** theo đề cương chức năng của Hội Doanh nghiệp tỉnh Bắc Ninh, do Công ty An Bình dựng để xem thử hướng sản phẩm.

> ⚠️ Toàn bộ doanh nghiệp, con người và số liệu trong bản demo là **dữ liệu giả minh họa**. Đây không phải trang chính thức của Hội, không dùng logo thật của Hội.

## Xem thử
Xem trực tiếp tại https://vk8308578-sys.github.io/hoi-vien-bac-ninh-demo/ hoặc mở `index.html` bằng trình duyệt.

## Demo gồm những gì
- **Vai trò Hội viên** (điện thoại là chính): trang chủ, danh bạ tìm kiếm bỏ dấu + lọc ngành/chi hội/nhu cầu, hồ sơ doanh nghiệp, thẻ hội viên QR, sự kiện đăng ký/điểm danh, giao thương đăng nhu cầu, hội phí, thông báo.
- **Vai trò Văn phòng Hội / Kế toán / Lãnh đạo chi hội** (máy tính là chính): bảng điều khiển, quản lý hội viên (thêm hồ sơ, chống trùng, xuất CSV), chi hội, duyệt kết nạp cấp mã tự động, theo dõi hội phí và lập phiếu thu.
- **Đăng nhập theo vai trò** (bấm tài khoản demo ở màn hình đầu): Chủ tịch/Ban lãnh đạo Hội, Văn phòng Hội, Kế toán, Lãnh đạo chi hội, Hội viên, Quản trị hệ thống. Menu, nút bấm và phạm vi dữ liệu thay đổi thật theo quyền được cấp (kế toán lập phiếu thu nhưng không sửa hồ sơ; chi hội chỉ thấy chi hội mình; hội viên chỉ thấy hồ sơ của mình).
- **Tài khoản & phân quyền** (Chủ tịch Hội / Quản trị hệ thống): khóa/mở tài khoản, gán vai trò, bật/tắt từng quyền trong ma trận quyền — áp dụng ngay. **Nhật ký hệ thống** ghi mọi thao tác quan trọng.
- Dữ liệu thêm trong demo chỉ lưu tạm trên trình duyệt của người xem (localStorage), không gửi đi đâu.

## Kế hoạch phát triển
Xem thư mục `docs/`: biên bản họp phòng ban, kế hoạch chi tiết 14 phân hệ theo 3 giai đoạn, nghiên cứu giao diện từ mẫu thật, phiếu chấm độc lập (8,9/10), nghiên cứu cơ chế cấp quyền (LinkedIn + repo mã nguồn mở).

Giai đoạn 1 của bản thật ưu tiên: hồ sơ hội viên, tài khoản, phân quyền, tìm kiếm, chi hội — trên nền web dùng tốt cả điện thoại và máy tính, một cơ sở dữ liệu chung.

## Kỹ thuật bản demo
HTML/CSS/JavaScript thuần, không cần máy chủ. Đang triển khai trên GitHub Pages từ nhánh `main`, thư mục gốc: https://vk8308578-sys.github.io/hoi-vien-bac-ninh-demo/
