HƯỚNG DẪN RENDER PLANTUMLE SEQUENCE DIAGRAMS
=============================================

Các file .puml này cần render bằng PlantUML. Có 2 cách:

=== CÁCH 1: Online (dễ nhất) ===
1. Mở https://www.plantuml.com/plantuml/uml/
2. Copy nội dung file .puml dán vào
3. Nhấn Submit → tải PNG

=== CÁCH 2: VS Code Extension ===
1. Cài extension "PlantUML" (jebbs.plantuml)
2. Mở file .puml
3. Alt+D để preview
4. Chuột phải → "Export Current File Diagrams"

=== CÁCH 3: CLI (nếu có Java) ===
java -jar plantuml.jar *.puml

=== DANH SÁCH 18 FILE (khớp với 17 sơ đồ luồng Hình 12-28 + đăng nhập) ===

01_dang_ky_tai_khoan.puml    → Hình 19: Đăng ký tài khoản
02_dang_nhap.puml             → Đăng nhập (bổ sung)
03_dat_lich_kham.puml         → Hình 17: Đặt lịch khám qua app
04_hoan_thanh_kham.puml       → Hình 25: Lịch hẹn + hoàn thành khám
05_chatbot_tu_van.puml        → Hình 14: Chatbot tư vấn
06_tra_cuu_ket_qua.puml       → Hình 12: Tra cứu thông tin khách hàng
07_quan_ly_bac_si.puml        → Hình 20+21+23+24: CRUD bác sĩ (thêm/sửa/xóa)
08_nhac_lich_kham.puml        → Hình 13: Nhắc lịch khám (WorkManager)
09_chatbot_goi_y.puml         → Hình 15: Chatbot gợi ý chuyên khoa
10_dat_lich_khan_cap.puml     → Hình 16: Đặt lịch khẩn cấp
11_dat_lich_qua_chatbot.puml  → Hình 18: Đặt lịch khám qua chatbot
12_xem_tim_kiem_bac_si.puml   → Hình 21+22: Xem chi tiết + tìm kiếm bác sĩ
13_quan_ly_ket_qua_xn.puml    → Hình 26+27+28: CRUD kết quả xét nghiệm
14_quan_ly_lich_hen_bs.puml   → Hình 25: Lịch hẹn (góc nhìn bác sĩ)
15_quan_ly_chuyen_khoa.puml   → Bổ sung: CRUD chuyên khoa
16_quan_ly_tin_tuc.puml       → Bổ sung: CRUD tin tức
17_huy_xem_lich_kham.puml     → Hình 12: Xem + hủy lịch hẹn (bệnh nhân)
18_tra_cuu_thong_tin_bv.puml  → Hình 11: Tra cứu thông tin bệnh viện
