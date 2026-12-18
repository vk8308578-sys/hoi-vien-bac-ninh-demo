# Biên bản họp phòng ban — Phiếu P-003
## Ứng dụng Quản lý hội viên và kết nối doanh nghiệp Hội Doanh nghiệp tỉnh Bắc Ninh

- Ngày họp: 18/12/2026 (họp nội bộ An Bình, chạy ngầm theo phiếu P-003).
- Chủ trì: Phượng — Phòng Điều phối.
- Tài liệu gốc: Đề cương chức năng ứng dụng Quản lý Hội viên Bắc Ninh (14 phân hệ).
- Phạm vi bước này: kế hoạch chi tiết + nghiên cứu giao diện + vẽ thử (mockup). **Không** liên hệ Hội, không báo giá, không tạo ứng dụng thật, không dùng dữ liệu thật/logo thật của Hội.

## Ý kiến từng phòng

### 1. Điều phối (Phượng)
- Đây là dự án có 4 nhóm người dùng khác hẳn nhau (hội viên, Ban lãnh đạo/Văn phòng Hội, kế toán, lãnh đạo chi hội) nhưng dùng chung một cơ sở dữ liệu; điều phối phải giữ một đầu mối, một sổ việc, tránh mỗi phòng tự chốt một hướng.
- Đề xuất trình anh **một hướng giao diện duy nhất** kèm phương án dự phòng (web responsive/PWA trước hay app native), không trình nhiều bản vẽ rời rạc.
- Rủi ro điều phối: phạm vi đề cương rất rộng (14 phân hệ, từ hồ sơ đến sàn giao thương); nếu không khóa giai đoạn 1, dự án sẽ phình. Mọi yêu cầu ngoài giai đoạn đang chạy phải ghi vào danh sách chờ, không chen ngang.
- Việc ĐỎ giữ nguyên chờ anh: liên hệ Hội/khách, báo giá, đăng công khai bản vẽ, chi tiền.

### 2. Kế hoạch (trưởng phòng: chờ anh cấp avatar)
- Chia 3 giai đoạn theo đúng thứ tự ưu tiên của đề cương: giai đoạn 1 là "xương sống dữ liệu" (hồ sơ hội viên, tài khoản, phân quyền, tìm kiếm, chi hội); giai đoạn 2 là vận hành (kết nạp, giao thương cơ bản, sự kiện, hội phí, thông báo, thẻ QR xác minh); giai đoạn 3 là nâng cao (gợi ý kết nối, thanh toán trực tuyến, báo cáo sâu, tài liệu/phiên bản).
- Điều kiện tiên quyết trước khi ước lượng thời gian/chi phí: khảo sát quy mô thật (số hội viên, số chi hội, tình trạng dữ liệu Excel/giấy). Chưa có số này thì mọi mốc thời gian chỉ là dự kiến có điều kiện.
- Kế hoạch phải có điểm dừng nghiệm thu từng giai đoạn, không làm một mạch 14 phân hệ rồi mới nghiệm thu.
- Rủi ro tiến độ lớn nhất không nằm ở lập trình mà ở khâu làm sạch dữ liệu và chờ Hội chốt quy trình (kết nạp, hội phí, mức công khai thông tin liên hệ).

### 3. Thiết kế giao diện (Phượng 7)
- Hội viên chủ yếu dùng điện thoại, nhiều người là chủ doanh nghiệp lớn tuổi: chữ to, tương phản cao, nút bấm lớn, tối đa 5 mục điều hướng đáy màn hình, tìm kiếm đặt ngay trên trang chủ.
- Hướng màu đề xuất: xanh navy đậm (tin cậy, thể chế) + vàng đồng điểm nhấn (doanh nhân) + nền sáng; trạng thái hội viên/hội phí dùng màu xanh lá/vàng/đỏ kèm chữ, không chỉ dựa vào màu.
- Danh bạ hiển thị dạng thẻ doanh nghiệp (logo, tên, ngành, địa bàn, chi hội, nhu cầu hợp tác) thay vì bảng dày đặc; bộ lọc dạng chip bấm chọn, không bắt gõ nhiều.
- Thẻ hội viên QR phải là màn hình riêng, mở nhanh từ trang chủ, QR lớn giữa thẻ, kèm mã hội viên và trạng thái; ghi rõ thông tin nào hiện khi quét.
- Cổng quản trị trên máy tính: thanh điều hướng trái cố định, bảng điều khiển có thẻ số liệu + biểu đồ + danh sách việc cần xử lý (hồ sơ chờ duyệt, hội phí sắp đến hạn).
- Không dùng logo thật của Hội trong bản vẽ thử; dùng chữ "Hội Doanh nghiệp Bắc Ninh (bản vẽ thử)" và dữ liệu giả ghi rõ.

### 4. Web và App (Bình)
- Đề xuất kỹ thuật: một hệ thống web responsive dùng chung dữ liệu cho cả hội viên và quản trị; cân nhắc PWA (cài lên màn hình chính, không qua kho ứng dụng) ở giai đoạn 1 để giảm chi phí và thời gian, app native chỉ khi Hội yêu cầu rõ (thông báo đẩy mạnh, hiện diện trên App Store/Google Play).
- Điểm khó kỹ thuật không phải màn hình mà là **phân quyền theo phạm vi** (toàn Hội / chi hội / hồ sơ của mình) và nhật ký thao tác; phải thiết kế ngay từ giai đoạn 1, sửa sau rất tốn.
- QR thẻ hội viên: không mã hóa thẳng thông tin cá nhân vào QR; QR chỉ chứa mã định danh có chữ ký/xác thực phía máy chủ, quét xong hệ thống mới trả thông tin theo quyền người quét. Cân nhắc QR động đổi theo thời gian để chống chụp màn hình giả mạo khi điểm danh.
- Tìm kiếm tiếng Việt phải bỏ dấu được (gõ "bac ninh" ra "Bắc Ninh"), lọc kết hợp nhiều tiêu chí, xuất Excel/PDF có ghi nhật ký.
- Rủi ro: OTP qua SMS tốn phí và phụ thuộc nhà cung cấp; nên để phương án đăng nhập email/mật khẩu + OTP tùy chọn cho tài khoản quyền cao. Sao lưu phải có kiểm tra phục hồi thật, không chỉ "có bản sao lưu".

### 5. Nghiên cứu – Thư viện kiến thức (Linh)
- Mẫu thật đã tra (chi tiết trong bản nghiên cứu giao diện): ABS/TAHUBA App Hội doanh nghiệp (Việt Nam), Glue Up (hiệp hội/chamber, mạnh về chi hội), WildApricot (hiệp hội nhiều chi hội, danh bạ + app), cùng nhóm phần mềm chamber như Chamberzu/MemberIQ.
- Điểm chung của các mẫu: một hồ sơ doanh nghiệp dùng chung cho danh bạ, sự kiện, hội phí; hội viên tự cập nhật hồ sơ; thẻ số/QR; bảng điều khiển cho ban điều hành; phân quyền theo chi hội.
- Cảnh báo nguồn: các trang sản phẩm là tài liệu tiếp thị của nhà cung cấp; số liệu quảng bá (tăng trưởng, tiết kiệm thời gian) **không** dùng làm căn cứ. Giao diện sau đăng nhập, giá thật, khả năng tích hợp thanh toán/Zalo tại Việt Nam chưa kiểm chứng được ở bước này.
- Bài học rút ra cho An Bình: đừng sao chép tính năng "sàn thương mại điện tử, ví điểm, loyalty" của mẫu Việt Nam vào giai đoạn 1 — đề cương của Hội không yêu cầu, dễ phình phạm vi.

### 6. Pháp lý – Kế toán (Phượng 4)
- Dữ liệu hội viên gồm thông tin cá nhân (họ tên, số điện thoại, email người đại diện/đầu mối): phải chốt với Hội **mức công khai** từng trường thông tin (chỉ trong Hội / công khai / chỉ Văn phòng Hội thấy) trước khi thiết kế danh bạ; mặc định ẩn số điện thoại cá nhân.
- Hội phí/quỹ: tách người lập và người duyệt khoản chi, mọi điều chỉnh có nhật ký, phiếu thu/chi gắn chứng từ; báo cáo phải đối chiếu được với dữ liệu gốc, không sửa số trực tiếp trên báo cáo.
- Hợp đồng tương lai cần ghi rõ: Hội sở hữu dữ liệu, tên miền, tài khoản quản trị; điều kiện bàn giao mã nguồn/tài liệu; sao lưu và xử lý sự cố; tránh phụ thuộc độc quyền nhà cung cấp (đề cương đã nêu).
- Phòng chỉ soạn thảo, không gửi ra ngoài; mọi văn bản gửi Hội chờ anh duyệt (việc ĐỎ).

### 7. Giám sát – Kiểm duyệt (Phượng 5)
- Giám sát chấm độc lập bộ sản phẩm theo tiêu chí phiếu P-003: đủ 14 phân hệ trong kế hoạch, giai đoạn rõ, nghiên cứu có nguồn thật + liên kết + ngày truy cập, mockup đủ màn hình chính tiếng Việt, không dữ liệu thật/logo thật.
- Ngưỡng trình anh: từ 8,6/10; tối đa 2 vòng sửa. Điểm từng vòng ghi trong phiếu chấm riêng.
- Giám sát sẽ kiểm tra chéo: liên kết nguồn mở được, số liệu trong mockup ghi rõ là dữ liệu giả, không có con số nào trong kế hoạch bị trình bày như số thật của Hội.

## Kết luận họp
1. Thống nhất hướng: web responsive/PWA dùng chung một dữ liệu, điện thoại cho hội viên, máy tính cho quản trị; app native là quyết định riêng cần anh/Hội chốt.
2. Giai đoạn 1 khóa 5 việc xương sống: hồ sơ hội viên, tài khoản, phân quyền, tìm kiếm, chi hội (kèm nền nhật ký/bảo mật và thẻ QR hiển thị cơ bản).
3. Trình anh: kế hoạch chi tiết, bản nghiên cứu giao diện kèm mockup 4 màn hình, phiếu chấm độc lập. Dừng chờ anh duyệt hướng trước bất kỳ bước tiếp theo nào.
