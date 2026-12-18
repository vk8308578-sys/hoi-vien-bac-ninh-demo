# Kế hoạch chi tiết — Phiếu P-003
## Ứng dụng Quản lý hội viên và kết nối doanh nghiệp Hội Doanh nghiệp tỉnh Bắc Ninh

Ngày lập: 18/12/2026. Căn cứ: Đề cương chức năng (14 phân hệ). Đây là kế hoạch để anh duyệt hướng; chưa liên hệ Hội, chưa báo giá, chưa phát triển ứng dụng thật. Mọi con số về quy mô/thời gian dưới đây là **dự kiến có điều kiện**, chốt lại sau khảo sát.

## 1. Nguyên tắc triển khai
- Một cơ sở dữ liệu tập trung; hai mặt giao diện: hội viên (ưu tiên điện thoại) và cổng quản trị (ưu tiên máy tính) cho Ban lãnh đạo/Văn phòng Hội, kế toán, lãnh đạo chi hội.
- Phân quyền theo vai trò **và** phạm vi (toàn Hội / chi hội được giao / hồ sơ của mình) thiết kế ngay từ giai đoạn 1.
- Nghiệm thu theo từng giai đoạn; không mở giai đoạn sau khi giai đoạn trước chưa đạt tiêu chí.
- Dữ liệu thuộc về Hội; xuất được ở định dạng phổ biến (Excel/CSV/PDF); tránh phụ thuộc độc quyền nhà cung cấp.

## 2. Bản đồ 14 phân hệ theo giai đoạn

| # | Phân hệ (đề cương) | Giai đoạn 1 | Giai đoạn 2 | Giai đoạn 3 |
|---|---|---|---|---|
| 1 | Tài khoản, đăng nhập, phân quyền | Đăng nhập SĐT/email + mật khẩu, vai trò + phạm vi, khóa/mở tài khoản, lịch sử đăng nhập | OTP, đặt lại mật khẩu tự phục vụ | Xác thực mạnh cho quyền cao, chính sách phiên |
| 2 | Hồ sơ doanh nghiệp hội viên | Mã hội viên tự động, hồ sơ + đầu mối liên hệ, trạng thái, lịch sử thay đổi, phát hiện trùng | Hồ sơ đính kèm, rà soát/xác minh định kỳ | — |
| 3 | Ngành nghề và năng lực | Danh mục ngành (nhóm + chi tiết), doanh nghiệp chọn nhiều ngành | Sản phẩm/dịch vụ, năng lực, nhu cầu hợp tác | Chuẩn hóa gợi ý theo năng lực |
| 4 | Tìm kiếm và bộ lọc | Tìm bỏ dấu theo tên/mã/MST/người đại diện; lọc ngành, địa bàn, chi hội, trạng thái; sắp xếp kết quả; xuất Excel/PDF theo quyền + nhật ký xuất | Lưu bộ lọc thường dùng, lọc theo nhu cầu | Tìm kiếm nâng cao/gợi ý |
| 5 | Chi hội và cơ cấu tổ chức | Danh mục chi hội, lãnh đạo/phụ trách, danh sách theo chi hội, chuyển hội viên có lịch sử | Báo cáo biến động theo chi hội | So sánh hiệu quả chi hội |
| 6 | Tiếp nhận, kết nạp hội viên mới | — (nhập tay bởi Văn phòng Hội) | Biểu mẫu đăng ký trực tuyến, kiểm tra/bổ sung, phê duyệt, cấp mã + tài khoản tự động | Theo dõi nguồn giới thiệu |
| 7 | Kết nối, xúc tiến giao thương | — | Đăng nhu cầu mua/bán/tìm đối tác, tìm + lọc, lời mời kết nối, trạng thái trao đổi | Gợi ý doanh nghiệp phù hợp, đăng ký gặp B2B, ghi nhận kết quả |
| 8 | Sự kiện, hội nghị, điểm danh | — | Tạo sự kiện, thư mời, đăng ký/hủy, QR điểm danh, báo cáo tham dự | Khảo sát sau sự kiện |
| 9 | Hội phí, quỹ, thu chi | — (ghi nhận trạng thái hội phí cơ bản trên hồ sơ nếu Hội cần sớm) | Mức phí/kỳ thu, phải thu–đã thu–còn nợ, phiếu thu, thu khác/chi + chứng từ, lập–kiểm tra–phê duyệt tách người | Thanh toán trực tuyến, nhắc nợ tự động, báo cáo tài chính sâu |
| 10 | Tin tức và thông báo | Thông báo trong ứng dụng cơ bản (toàn Hội/chi hội) | Phân phối theo nhóm tiêu chí, email, trạng thái đã đọc, lưu trữ nội dung thông báo | Tích hợp kênh khác khi được phê duyệt (Zalo OA/SMS…) |
| 11 | Thẻ hội viên điện tử và QR | Thẻ hiển thị: mã hội viên, doanh nghiệp, chi hội, trạng thái, QR định danh | Quét QR xác minh tư cách theo quyền người quét; QR điểm danh sự kiện | QR động chống chụp màn hình, ví điện tử (Apple/Google Wallet) nếu cần |
| 12 | Báo cáo và bảng điều khiển | Bảng điều khiển cơ bản: tổng hội viên, mới, đang hoạt động, theo chi hội/ngành/địa bàn/quy mô doanh nghiệp | Báo cáo hội phí/công nợ/tồn quỹ, sự kiện, kết nối; lọc thời gian/chi hội, xuất theo quyền | Báo cáo xu hướng, cảnh báo hội viên ít hoạt động |
| 13 | Tài liệu và hồ sơ Hội | — | Lưu trữ điều lệ/quy chế/quyết định/biên bản, phân loại năm/loại/đơn vị, tìm kiếm theo quyền | Quản lý phiên bản, lịch sử cập nhật |
| 14 | Nhật ký, bảo mật, vận hành | Nhật ký đăng nhập/xem/sửa/xóa hồ sơ/xuất dữ liệu, mã hóa truyền tải, sao lưu định kỳ, vòng đời tài khoản | Nhật ký phê duyệt/tài chính đầy đủ, kiểm tra phục hồi sao lưu | Quy trình sự cố hoàn chỉnh, rà soát bảo mật định kỳ |

## 3. Thứ tự công việc trong từng giai đoạn

### Giai đoạn 0 — Khảo sát và chốt đặc tả (trước khi lập trình)
1. Khảo sát dữ liệu và quy trình của Hội (danh mục ở mục 4) — cần anh duyệt việc liên hệ Hội (ĐỎ).
2. Chốt đặc tả: trường dữ liệu hồ sơ, quy tắc mã hội viên, ma trận phân quyền vai trò × phạm vi, mức công khai từng trường thông tin, mẫu báo cáo.
3. Duyệt giao diện mẫu (mockup kèm bản nghiên cứu) trên điện thoại và máy tính.
4. Chốt nền tảng: web responsive/PWA hay app native; tên miền, máy chủ, ai giữ tài khoản quản trị.

### Giai đoạn 1 — Xương sống dữ liệu
1. Thiết kế cơ sở dữ liệu + phân quyền + nhật ký (phân hệ 1, 14 nền).
2. Hồ sơ doanh nghiệp + đầu mối liên hệ + lịch sử thay đổi + chống trùng (2); danh mục ngành nghề (3 cơ bản).
3. Chi hội + chuyển hội viên (5); tìm kiếm/lọc/xuất dữ liệu (4).
4. Trang chủ hội viên, danh bạ, thẻ QR hiển thị (11 cơ bản), thông báo cơ bản (10), bảng điều khiển cơ bản (12).
5. Nhập dữ liệu đợt đầu (làm sạch, kiểm tra trùng), kiểm thử phân quyền, chạy thử với một chi hội/nhóm nhỏ, đào tạo Văn phòng Hội.

### Giai đoạn 2 — Vận hành Hội
1. Kết nạp trực tuyến (6); giao thương đăng nhu cầu + kết nối (7 cơ bản); sự kiện + QR điểm danh (8).
2. Hội phí/quỹ/thu chi + phê duyệt tách người (9); thẻ QR xác minh (11); thông báo theo nhóm + email (10); tài liệu Hội (13).
3. Báo cáo vận hành (12); kiểm tra phục hồi sao lưu; đào tạo kế toán và lãnh đạo chi hội.

### Giai đoạn 3 — Nâng cao
1. Gợi ý kết nối, B2B, ghi nhận kết quả giao thương (7 nâng cao); thanh toán trực tuyến, nhắc nợ tự động (9 nâng cao).
2. Báo cáo xu hướng/cảnh báo (12 nâng cao); phiên bản tài liệu (13); QR động/ví điện tử (11); xác thực mạnh, rà soát bảo mật (1, 14).

Thời lượng dự kiến có điều kiện (giả định một đội phát triển nhỏ, dữ liệu đã khảo sát xong): giai đoạn 0 khoảng 2–3 tuần, giai đoạn 1 khoảng 6–8 tuần, giai đoạn 2 khoảng 6–8 tuần, giai đoạn 3 khoảng 4–6 tuần. Đây là ước lượng nội bộ để anh hình dung quy mô, **không phải cam kết với khách**; chốt lại sau khảo sát số hội viên/chi hội và mức độ sạch của dữ liệu.

## 4. Dữ liệu cần khảo sát từ Hội
- Quy mô: số doanh nghiệp hội viên hiện tại, số chi hội, cơ cấu lãnh đạo/Văn phòng Hội/kế toán, số tài khoản quản trị dự kiến.
- Dữ liệu hiện trạng: danh sách hội viên đang ở đâu (Excel, phần mềm, giấy), trường thông tin sẵn có, mức độ trùng/thiếu, có mã hội viên chưa và quy tắc mã.
- Quy trình thật: kết nạp (ai duyệt, hồ sơ gồm gì), thu hội phí (mức, kỳ, hình thức, xử lý nợ), tổ chức sự kiện/điểm danh, chuyển chi hội, chấm dứt tư cách hội viên.
- Ngành nghề: danh mục ngành Hội đang dùng (nếu có), cách phân nhóm địa bàn/chi hội.
- Mức công khai thông tin: trường nào hội viên khác xem được, trường nào công khai ngoài Hội, trường nào chỉ Văn phòng Hội.
- Kênh liên lạc hiện tại: email, Zalo, SMS; Hội có sẵn tên miền/website/máy chủ/tài khoản thanh toán không.
- Nhu cầu giao thương thật: loại nhu cầu phổ biến, có cần đăng sản phẩm/dịch vụ không, mức độ sẵn sàng của hội viên dùng điện thoại.
- Mẫu biểu/báo cáo Hội đang dùng để hệ thống xuất đúng định dạng quen thuộc.

## 5. Rủi ro và cách giảm
| Rủi ro | Hệ quả | Cách giảm |
|---|---|---|
| Dữ liệu hội viên bẩn/trùng/thiếu | Danh bạ sai, mất niềm tin ngay khi ra mắt | Làm sạch + chống trùng theo MST/SĐT trước khi nhập; Văn phòng Hội xác nhận đợt đầu |
| Phân quyền chi hội sai | Lộ dữ liệu ngoài phạm vi | Ma trận quyền chốt ở giai đoạn 0; kiểm thử từng vai trò × phạm vi trước nghiệm thu |
| Công khai số điện thoại cá nhân | Vi phạm quyền riêng tư, hội viên phản ứng | Mặc định ẩn; chỉ hiện khi doanh nghiệp đồng ý; ghi rõ trong đặc tả |
| Hội viên lớn tuổi ít dùng app | Hệ thống có mà không ai vào | Giao diện chữ to, ít bước; PWA không cần cài đặt phức tạp; đào tạo + hỗ trợ qua chi hội |
| QR bị chụp màn hình giả mạo | Điểm danh/xác minh sai người | QR chỉ chứa mã định danh xác thực phía máy chủ; giai đoạn 3 QR động |
| Phình phạm vi (sàn TMĐT, ví điểm…) | Chậm, tốn, không nghiệm thu được | Khóa phạm vi từng giai đoạn; yêu cầu mới vào danh sách chờ giai đoạn sau |
| Phụ thuộc nhà cung cấp/OTP/thanh toán | Khóa dữ liệu, phí phát sinh | Dữ liệu xuất được; Hội giữ tên miền/tài khoản quản trị; OTP/thanh toán là lựa chọn có phê duyệt riêng |
| Sao lưu có nhưng không phục hồi được | Mất dữ liệu khi sự cố | Kiểm tra phục hồi thật ở giai đoạn 2 và định kỳ |

## 6. Tiêu chí nghiệm thu (đo được)
- Hồ sơ: tạo/sửa/xem/lưu lịch sử đầy đủ; nhập thử bộ dữ liệu mẫu có trùng lặp thì hệ thống cảnh báo trùng theo MST.
- Tìm kiếm: gõ không dấu vẫn ra kết quả; lọc đồng thời ngành + địa bàn + chi hội + trạng thái cho kết quả khớp dữ liệu mẫu; xuất Excel đúng phạm vi quyền và có nhật ký xuất.
- Phân quyền: kiểm thử ma trận 6 vai trò (quản trị hệ thống, lãnh đạo Hội, Văn phòng Hội, kế toán, lãnh đạo chi hội, hội viên) × 3 phạm vi (toàn Hội, chi hội, hồ sơ của mình) — không vai trò nào xem/sửa được dữ liệu ngoài quyền.
- Quy trình: kết nạp, chuyển chi hội, thu hội phí, phê duyệt chi đều có trạng thái, người xử lý, thời gian và nhật ký; người lập khoản chi không tự duyệt được.
- Giao thương/sự kiện: hội viên đăng nhu cầu, gửi lời mời kết nối; sự kiện đăng ký + điểm danh QR hoạt động trên điện thoại thật.
- Báo cáo: số trên bảng điều khiển đối chiếu khớp dữ liệu gốc trong bộ dữ liệu kiểm thử; lọc theo thời gian/chi hội và xuất theo quyền.
- Vận hành: sao lưu và **phục hồi thử thành công**; nhật ký ghi đủ đăng nhập/sửa/xuất/phê duyệt/tài chính; có tài liệu hướng dẫn cho từng nhóm người dùng.
- Giao diện: dùng tốt trên điện thoại, máy tính bảng, máy tính; chữ đọc rõ, thao tác chính không quá 3 chạm từ trang chủ hội viên.

## 7. Câu hỏi cần anh hoặc khách chốt
Cần anh chốt trước:
1. Hướng nền tảng: web responsive/PWA trước (đề xuất của đội) hay app native ngay từ đầu?
2. Có cho phép đội chuẩn bị bộ câu hỏi khảo sát để anh mang đi gặp Hội không (đội không tự liên hệ)?
3. Mức độ ưu tiên thương mại: làm để chào Hội theo đề cương này, hay làm bản mẫu trình diễn trước?

Cần Hội (khách) chốt khi khảo sát:
4. Quy mô thật: số hội viên, số chi hội, dữ liệu hiện trạng ở đâu, sạch đến đâu?
5. Quy tắc mã hội viên và mức công khai từng trường thông tin liên hệ?
6. Quy trình kết nạp, mức/kỳ thu hội phí, hình thức thanh toán mong muốn?
7. Kênh thông báo chính: trong ứng dụng, email, Zalo OA hay SMS (chi phí từng kênh khác nhau)?
8. Hội có sẵn tên miền/website/máy chủ chưa; ai giữ tài khoản quản trị và dữ liệu?
9. Logo, màu thương hiệu chính thức của Hội để thay vào giao diện (bản vẽ thử hiện không dùng logo thật)?
10. Thời hạn mong muốn và ngân sách dự kiến (báo giá là việc ĐỎ, chờ anh duyệt riêng).
