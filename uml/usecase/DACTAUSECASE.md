# BẢNG ĐẶC TẢ USE CASE

---

## I. BỆNH NHÂN — XÁC THỰC (UC_patient_xac_thuc)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC01 | Đăng ký tài khoản | Bệnh nhân | Tạo tài khoản mới trên hệ thống | Chưa có tài khoản | 1. Nhập họ tên, SĐT, email, mật khẩu; 2. Hệ thống kiểm tra email; 3. Lưu tài khoản | Email đã tồn tại → báo lỗi | Tài khoản được tạo thành công |
| UC02 | Nhập thông tin cá nhân | Bệnh nhân | Điền form đăng ký (include của UC01) | Đang thực hiện UC01 | Nhập họ tên, SĐT, email, ngày sinh, địa chỉ, mật khẩu | Thiếu trường bắt buộc → báo lỗi | Form hợp lệ |
| UC03 | Đăng nhập | Bệnh nhân | Xác thực danh tính để vào hệ thống | Đã có tài khoản | 1. Nhập email + mật khẩu; 2. Hệ thống xác thực; 3. Lưu session | Sai thông tin → báo lỗi | Đăng nhập thành công, vào PatientApp |
| UC04 | Chỉnh sửa thông tin cá nhân | Bệnh nhân | Cập nhật thông tin hồ sơ | Đã đăng nhập | 1. Vào ProfileScreen; 2. Sửa thông tin; 3. Lưu | Lỗi mạng → báo lỗi | Thông tin được cập nhật |
| UC05 | Đổi mật khẩu | Bệnh nhân | Thay đổi mật khẩu đăng nhập | Đã đăng nhập | 1. Nhập mật khẩu cũ; 2. Nhập mật khẩu mới; 3. Xác nhận | Mật khẩu cũ sai → báo lỗi | Mật khẩu được cập nhật |
| UC06 | Đăng xuất | Bệnh nhân | Thoát khỏi tài khoản | Đã đăng nhập | 1. Ấn Đăng xuất; 2. Xóa session SharedPreferences | — | Quay về LoginScreen |
| UC07 | Khôi phục session | Hệ thống | Tự động đăng nhập lại khi mở app | Đã đăng nhập trước đó | 1. Đọc SharedPreferences; 2. Xác định role; 3. Navigate đúng màn hình | Không có session → hiện LoginScreen | Vào thẳng màn hình tương ứng |

---

## II. BỆNH NHÂN — XEM THÔNG TIN (UC_patient_xem_thong_tin)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC08 | Xem danh sách chuyên khoa | Bệnh nhân | Xem tất cả chuyên khoa của bệnh viện | Không cần đăng nhập | 1. Vào SpecialtiesScreen; 2. Hệ thống tải danh sách | Lỗi mạng → hiện thông báo | Danh sách chuyên khoa hiển thị |
| UC09 | Xem chi tiết chuyên khoa | Bệnh nhân | Xem mô tả và dịch vụ của chuyên khoa | Không cần đăng nhập | 1. Chọn chuyên khoa; 2. Hiển thị SpecialtyDetailScreen | — | Thông tin chi tiết hiển thị |
| UC10 | Xem danh sách bác sĩ | Bệnh nhân | Xem tất cả bác sĩ hoặc theo chuyên khoa | Không cần đăng nhập | 1. Vào DoctorsScreen; 2. Tải danh sách bác sĩ | Không có bác sĩ → hiện thông báo | Danh sách bác sĩ hiển thị |
| UC11 | Lọc bác sĩ theo chuyên khoa | Bệnh nhân | Thu hẹp danh sách bác sĩ theo chuyên khoa | Đang xem danh sách bác sĩ | 1. Chọn chuyên khoa từ dropdown; 2. Hệ thống lọc kết quả | Không có bác sĩ phù hợp → thông báo | Danh sách bác sĩ được lọc |
| UC12 | Xem chi tiết bác sĩ | Bệnh nhân | Xem hồ sơ đầy đủ của bác sĩ | Không cần đăng nhập | 1. Chọn bác sĩ; 2. Hiển thị DoctorDetailScreen | — | Thông tin bác sĩ hiển thị đầy đủ |
| UC13 | Xem tin tức y tế | Bệnh nhân | Xem danh sách bài viết y tế | Không cần đăng nhập | 1. Vào NewsScreen; 2. Tải danh sách tin tức | Lỗi mạng → thông báo | Danh sách tin tức hiển thị |
| UC14 | Xem chi tiết bài viết | Bệnh nhân | Đọc nội dung đầy đủ bài viết | Đang xem danh sách tin tức | 1. Chọn bài viết; 2. Hiển thị NewsDetailScreen | — | Nội dung bài viết hiển thị |
| UC15 | Xem bản đồ bệnh viện | Bệnh nhân | Xem vị trí bệnh viện trên Google Maps | Không cần đăng nhập | 1. Vào HospitalMapScreen; 2. Hiển thị bản đồ với marker | Không có GPS → hiện bản đồ tĩnh | Bản đồ hiển thị vị trí bệnh viện |

---

## III. BỆNH NHÂN — ĐẶT LỊCH & KẾT QUẢ (UC_patient_lich_hen)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC16 | Đặt lịch khám qua Form | Bệnh nhân | Đặt lịch khám thông qua BookingDialog | Đã đăng nhập | 1. Ấn Đặt lịch; 2. Chọn bác sĩ, ngày, giờ; 3. Nhập lý do; 4. Xác nhận | Lỗi mạng → báo lỗi | Lịch hẹn tạo với status pending |
| UC17 | Chọn bác sĩ | Bệnh nhân | Chọn bác sĩ khi đặt lịch (include của UC16) | Đang đặt lịch | Chọn bác sĩ từ danh sách hoặc từ trang chi tiết bác sĩ | — | Bác sĩ được chọn |
| UC18 | Chọn ngày & giờ khám | Bệnh nhân | Chọn thời gian khám (include của UC16) | Đang đặt lịch | Chọn ngày từ DatePicker; chọn giờ: 08:00/09:00/10:00/14:00/15:00 | Ngày quá khứ → không cho chọn | Ngày giờ được chọn |
| UC19 | Nhập lý do khám | Bệnh nhân | Mô tả triệu chứng/lý do (include của UC16) | Đang đặt lịch | Nhập text mô tả lý do khám | — | Lý do được ghi nhận |
| UC20 | Xem danh sách lịch hẹn | Bệnh nhân | Xem tất cả lịch hẹn của bản thân | Đã đăng nhập | 1. Vào MyAppointmentsScreen; 2. Tải lịch hẹn theo userId | Chưa có lịch → hiện thông báo | Danh sách lịch hẹn hiển thị |
| UC21 | Hủy lịch hẹn | Bệnh nhân | Hủy lịch hẹn đang chờ xác nhận | Lịch hẹn có status pending | 1. Chọn lịch hẹn; 2. Ấn Hủy; 3. Xác nhận; 4. Cập nhật status cancelled | Lịch đã confirmed → không hủy được | Lịch hẹn chuyển sang cancelled |
| UC22 | Tra cứu kết quả xét nghiệm | Bệnh nhân | Tìm kết quả XN theo số điện thoại | Không cần đăng nhập | 1. Vào ResultsLookupScreen; 2. Nhập SĐT; 3. Hiển thị kết quả | Không tìm thấy → thông báo | Danh sách kết quả XN hiển thị |
| UC23 | Nhập số điện thoại tra cứu | Bệnh nhân | Nhập SĐT để tìm kết quả (include của UC22) | Đang tra cứu | Nhập số điện thoại vào ô tìm kiếm | SĐT không hợp lệ → báo lỗi | SĐT được ghi nhận để tra cứu |

---

## IV. CHATBOT — NHẬP LIỆU (UC_chatbot_nhap_lieu)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC24 | Nhập câu hỏi bằng văn bản | Bệnh nhân | Gõ tin nhắn vào ô chat | Đang ở ChatbotScreen | 1. Gõ text; 2. Ấn Send hoặc Enter | — | Tin nhắn được gửi đi |
| UC25 | Ấn nút Mic | Bệnh nhân | Bắt đầu nhận diện giọng nói | Đang ở ChatbotScreen | 1. Ấn nút Mic; 2. Xin quyền RECORD_AUDIO; 3. Bắt đầu nghe | Từ chối quyền → không hoạt động | SpeechRecognizer bắt đầu lắng nghe |
| UC26 | Xin quyền RECORD_AUDIO | Hệ thống | Yêu cầu quyền micro (include của UC25) | Lần đầu dùng mic | Hiển thị dialog xin quyền hệ thống | Từ chối → mic không hoạt động | Quyền được cấp |
| UC27 | Nhận diện giọng nói (vi-VN) | Hệ thống | Chuyển giọng nói thành text (include của UC26) | Quyền RECORD_AUDIO đã cấp | 1. SpeechRecognizer lắng nghe; 2. Nhận diện tiếng Việt; 3. Trả về text | Không nghe được → lỗi | Text tiếng Việt được nhận diện |
| UC28 | Hiển thị text realtime | Hệ thống | Hiển thị kết quả nhận diện tạm thời (include của UC27) | Đang nhận diện | onPartialResults() cập nhật ô nhập liệu liên tục | — | Text hiển thị realtime trong ô nhập |
| UC29 | Tự động gửi sau nhận diện | Hệ thống | Tự động gửi tin nhắn khi nhận diện xong (include của UC27) | Nhận diện hoàn tất | isListening = false → LaunchedEffect trigger → gửi tin nhắn | — | Tin nhắn được gửi tự động |
| UC30 | Dừng nhận diện | Bệnh nhân | Dừng SpeechRecognizer thủ công | Đang nhận diện | Ấn nút Stop → speechRecognizer.stopListening() | — | Nhận diện dừng lại |
| UC31 | Chọn gợi ý nhanh | Bệnh nhân | Chọn câu hỏi mẫu có sẵn | Chưa có tin nhắn nào | Ấn vào một trong 5 gợi ý nhanh | — | Tin nhắn gợi ý được gửi đi |

---

## V. CHATBOT — TƯ VẤN AI (UC_chatbot_tu_van_ai)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC32 | Tư vấn triệu chứng & sức khỏe | Bệnh nhân, Groq AI | Chatbot trả lời câu hỏi y tế | Đang ở ChatbotScreen | 1. Gửi câu hỏi; 2. Groq Router phân tích intent=GENERAL; 3. RAG search; 4. Groq trả lời | Groq lỗi → thông báo lỗi | Câu trả lời y tế được hiển thị + phát audio |
| UC33 | Tìm kiếm RAG (8571 Q&A) | Hệ thống | Tìm Q&A liên quan từ MongoDB (include của UC32) | Intent = GENERAL + có triệu chứng | AND search keywords → fallback full-text search → lấy top-3 | Không tìm thấy → bỏ qua RAG | Top-3 Q&A liên quan được đưa vào context |
| UC34 | Dự đoán bệnh từ triệu chứng | BioGPT | Dự đoán bệnh từ triệu chứng tiếng Anh (extend của UC32) | BioGPT service đang chạy | 1. Dịch triệu chứng VI→EN; 2. Gọi BioGPT /predict; 3. Nhận kết quả | BioGPT không khả dụng → bỏ qua | Dự đoán bệnh được thêm vào context |
| UC35 | Gợi ý chuyên khoa phù hợp | Bệnh nhân, Groq AI | Chatbot gợi ý chuyên khoa dựa trên triệu chứng | Đang ở ChatbotScreen | 1. Gửi mô tả triệu chứng; 2. Groq phân tích; 3. Gợi ý chuyên khoa phù hợp | — | Chuyên khoa phù hợp được gợi ý |
| UC36 | Gợi ý bác sĩ phù hợp | Bệnh nhân, Groq AI | Chatbot gợi ý bác sĩ theo chuyên khoa | Đang ở ChatbotScreen | 1. Hỏi về bác sĩ; 2. intent=NEED_DOCTORS; 3. Fetch DB; 4. Groq trả lời danh sách | Không có bác sĩ → thông báo | Danh sách bác sĩ phù hợp được gợi ý |
| UC37 | Đặt lịch khám qua chatbot | Bệnh nhân, Groq AI | Chatbot thu thập thông tin và tạo lịch hẹn | Đang ở ChatbotScreen | 1. Nói muốn đặt lịch; 2. Chatbot hỏi thông tin; 3. Đủ thông tin → tạo lịch pending | Thiếu thông tin → hỏi tiếp | Lịch hẹn tạo với status pending |
| UC38 | Đặt lịch khẩn cấp | Bệnh nhân, Groq AI | Tự động đặt lịch khi có triệu chứng nguy hiểm (extend của UC37) | Triệu chứng nguy hiểm được phát hiện | 1. intent=URGENT; 2. Chọn bác sĩ rating cao nhất; 3. Tạo lịch confirmed ngay | — | Lịch hẹn tạo với status confirmed ngay lập tức |
| UC39 | Tra cứu kết quả XN qua chatbot | Bệnh nhân | Hỏi chatbot để tra cứu kết quả XN | Đang ở ChatbotScreen | 1. Nhập SĐT; 2. intent=LOOKUP_RESULTS; 3. Fetch DB; 4. Trả kết quả | Không tìm thấy → thông báo | Kết quả XN hiển thị trong chat |
| UC40 | Nghe câu trả lời (TTS) | Hệ thống | Phát audio câu trả lời (include của UC32, UC36, UC37) | Có audioBase64 trong response | 1. Decode base64; 2. Ghi file .mp3 tạm; 3. MediaPlayer phát x2 speed | gTTS lỗi → fallback Android TTS | Audio tiếng Việt được phát |

---

## VI. CHATBOT — QUẢN LÝ SESSION (UC_chatbot_session)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC41 | Xem danh sách cuộc trò chuyện | Bệnh nhân | Xem tất cả session chat đã lưu | Đã đăng nhập | 1. Ấn nút History; 2. Tải danh sách session từ API | Chưa có session → danh sách rỗng | Danh sách session hiển thị |
| UC42 | Chọn cuộc trò chuyện cũ | Bệnh nhân | Tải lại lịch sử tin nhắn của session cũ | Đã đăng nhập, có session | 1. Chọn session; 2. Tải messages; 3. Hiển thị lịch sử | Lỗi mạng → thông báo | Lịch sử tin nhắn được khôi phục |
| UC43 | Xem lịch sử tin nhắn | Hệ thống | Hiển thị messages của session (include của UC42) | Session đã được chọn | Render danh sách ChatMessage từ session | — | Tin nhắn hiển thị theo thứ tự thời gian |
| UC44 | Tạo cuộc trò chuyện mới | Bệnh nhân | Bắt đầu session chat mới | Đang ở ChatbotScreen | 1. Ấn nút (+); 2. Reset messages; 3. Tạo session mới khi gửi tin đầu | — | Session mới được tạo |
| UC45 | Xóa cuộc trò chuyện | Bệnh nhân | Xóa session chat khỏi hệ thống | Đã đăng nhập, có session | 1. Chọn session; 2. Ấn Xóa; 3. Gọi DELETE API | Lỗi mạng → thông báo | Session bị xóa khỏi danh sách |
| UC46 | Tự động lưu tin nhắn | Hệ thống | Lưu messages vào MongoDB sau mỗi lượt chat | Đã đăng nhập | Sau khi nhận reply → lưu {user msg, assistant reply} vào session | Lỗi lưu → bỏ qua (không ảnh hưởng chat) | Tin nhắn được lưu vào ChatSession |
| UC47 | Tự động đặt tiêu đề session | Hệ thống | Đặt tiêu đề session từ tin nhắn đầu (include của UC46) | Tin nhắn đầu tiên của session | Lấy 40 ký tự đầu của tin nhắn đầu làm tiêu đề | — | Session có tiêu đề mô tả nội dung |

---

## VII. BÁC SĨ — LỊCH HẸN (UC_doctor_lich_hen)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC48 | Xem danh sách lịch hẹn | Bác sĩ | Xem tất cả lịch hẹn được phân công | Đã đăng nhập với role doctor | 1. Vào DoctorDashboard; 2. Tải lịch hẹn từ API | Không có lịch → thông báo | Danh sách lịch hẹn hiển thị |
| UC49 | Lọc lịch hẹn theo ngày | Bác sĩ | Thu hẹp danh sách theo ngày cụ thể (include của UC48) | Đang xem danh sách | Chọn ngày từ DatePicker → lọc kết quả | Không có lịch ngày đó → thông báo | Danh sách được lọc theo ngày |
| UC50 | Xem chi tiết lịch hẹn | Bác sĩ | Xem đầy đủ thông tin một lịch hẹn (include của UC48) | Đang xem danh sách | Chọn lịch hẹn → hiển thị chi tiết | — | Thông tin chi tiết lịch hẹn hiển thị |
| UC51 | Xác nhận lịch hẹn | Bác sĩ | Chuyển lịch hẹn từ pending sang confirmed (include của UC50) | Lịch hẹn có status pending | 1. Xem chi tiết; 2. Ấn Xác nhận; 3. PATCH status=confirmed | Lỗi mạng → thông báo | Lịch hẹn chuyển sang confirmed |
| UC52 | Hủy lịch hẹn | Bác sĩ | Từ chối lịch hẹn (include của UC50) | Lịch hẹn có status pending/confirmed | 1. Xem chi tiết; 2. Ấn Hủy; 3. PATCH status=cancelled | — | Lịch hẹn chuyển sang cancelled |
| UC53 | Đánh dấu hoàn thành khám | Bác sĩ | Kết thúc lịch hẹn sau khi khám xong (include của UC50) | Lịch hẹn có status confirmed | 1. Xem chi tiết; 2. Ấn Hoàn thành; 3. PATCH status=completed | — | Lịch hẹn chuyển sang completed |
| UC54 | Nhập kết quả xét nghiệm | Bác sĩ | Ghi kết quả XN cho bệnh nhân (extend của UC53) | Lịch hẹn vừa hoàn thành | 1. Nhập tên XN, kết quả, tóm tắt; 2. Lưu vào MedicalResult | — | Kết quả XN được lưu, bệnh nhân có thể tra cứu |

---

## VIII. BÁC SĨ — HỒ SƠ (UC_doctor_ho_so)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC55 | Đăng nhập tài khoản bác sĩ | Bác sĩ | Xác thực danh tính bác sĩ | Tài khoản do Admin tạo | 1. Nhập email + mật khẩu; 2. unified-login; 3. role=doctor | Sai thông tin → báo lỗi | Đăng nhập thành công, vào DoctorDashboard |
| UC56 | Xem thông tin cá nhân | Bác sĩ | Xem hồ sơ bác sĩ (include của UC55) | Đã đăng nhập | Hiển thị thông tin: tên, chức danh, chuyên khoa, kinh nghiệm, tiểu sử | — | Thông tin hồ sơ hiển thị |
| UC57 | Chỉnh sửa thông tin cá nhân | Bác sĩ | Cập nhật hồ sơ bác sĩ | Đã đăng nhập | 1. Vào trang chỉnh sửa; 2. Sửa thông tin; 3. PUT /doctors/:id/profile | Lỗi mạng → thông báo | Hồ sơ được cập nhật |
| UC58 | Cập nhật ảnh đại diện | Bác sĩ | Thay ảnh đại diện (extend của UC57) | Đang chỉnh sửa hồ sơ | 1. Chọn ảnh từ album; 2. Upload lên server; 3. Cập nhật URL | Ảnh quá lớn → báo lỗi | Ảnh đại diện mới được lưu |
| UC59 | Cập nhật tiểu sử & kinh nghiệm | Bác sĩ | Sửa bio và kinh nghiệm (extend của UC57) | Đang chỉnh sửa hồ sơ | Nhập tiểu sử và kinh nghiệm mới | — | Tiểu sử và kinh nghiệm được cập nhật |
| UC60 | Đăng xuất | Bác sĩ | Thoát khỏi tài khoản bác sĩ | Đã đăng nhập | 1. Ấn Đăng xuất; 2. Xóa session; 3. Quay về LoginScreen | — | Session bị xóa, quay về LoginScreen |

---

## IX. ADMIN — QUẢN LÝ BÁC SĨ (UC_admin_bac_si)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC61 | Xem danh sách bác sĩ | Admin | Xem tất cả bác sĩ trong hệ thống | Đã đăng nhập Admin | 1. Vào AdminDashboard > Bác sĩ; 2. Tải danh sách | Không có bác sĩ → thông báo | Danh sách bác sĩ hiển thị |
| UC62 | Tìm kiếm bác sĩ | Admin | Tìm bác sĩ theo tên hoặc chuyên khoa (include của UC61) | Đang xem danh sách | Nhập từ khóa → lọc kết quả | Không tìm thấy → thông báo | Kết quả tìm kiếm hiển thị |
| UC63 | Xem chi tiết bác sĩ | Admin | Xem đầy đủ thông tin bác sĩ (include của UC61) | Đang xem danh sách | Chọn bác sĩ → hiển thị chi tiết | — | Thông tin chi tiết hiển thị |
| UC64 | Thêm bác sĩ mới | Admin | Tạo hồ sơ bác sĩ mới | Đã đăng nhập Admin | 1. Ấn Thêm; 2. Nhập thông tin; 3. Upload ảnh; 4. Tạo tài khoản; 5. POST /admin/doctors | Thiếu thông tin → báo lỗi | Bác sĩ mới được tạo trong hệ thống |
| UC65 | Upload ảnh đại diện | Admin | Upload ảnh bác sĩ lên server (include của UC64) | Đang thêm/sửa bác sĩ | 1. Chọn ảnh từ album; 2. POST /api/upload; 3. Nhận URL | Lỗi upload → thông báo | URL ảnh được lưu |
| UC66 | Sửa thông tin bác sĩ | Admin | Cập nhật thông tin bác sĩ hiện có | Đã đăng nhập Admin | 1. Chọn bác sĩ; 2. Sửa thông tin; 3. PUT /admin/doctors/:id | Lỗi mạng → thông báo | Thông tin bác sĩ được cập nhật |
| UC67 | Xóa bác sĩ | Admin | Xóa bác sĩ khỏi hệ thống | Đã đăng nhập Admin | 1. Chọn bác sĩ; 2. Xác nhận xóa; 3. DELETE /admin/doctors/:id | Lỗi mạng → thông báo | Bác sĩ bị xóa khỏi hệ thống |
| UC68 | Tạo tài khoản đăng nhập bác sĩ | Admin | Tạo email/password cho bác sĩ (include của UC64) | Đang thêm bác sĩ | Nhập email và mật khẩu cho bác sĩ → lưu cùng hồ sơ | Email trùng → báo lỗi | Bác sĩ có thể đăng nhập vào Doctor Portal |

---

## X. ADMIN — QUẢN LÝ LỊCH HẸN (UC_admin_lich_hen)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC69 | Xem tất cả lịch hẹn | Admin | Xem toàn bộ lịch hẹn trong hệ thống | Đã đăng nhập Admin | 1. Vào AdminDashboard > Lịch hẹn; 2. GET /api/appointments | Không có lịch → thông báo | Tất cả lịch hẹn hiển thị |
| UC70 | Lọc theo trạng thái | Admin | Lọc lịch hẹn theo pending/confirmed/cancelled/completed (include của UC69) | Đang xem danh sách | Chọn trạng thái từ dropdown → lọc kết quả | — | Danh sách được lọc theo trạng thái |
| UC71 | Xác nhận lịch hẹn | Admin | Chuyển lịch hẹn sang confirmed (include của UC69) | Lịch hẹn có status pending | PATCH /appointments/:id {status: confirmed} | Lỗi mạng → thông báo | Lịch hẹn chuyển sang confirmed |
| UC72 | Hủy lịch hẹn | Admin | Hủy lịch hẹn bất kỳ (include của UC69) | Lịch hẹn chưa completed | PATCH /appointments/:id {status: cancelled} | — | Lịch hẹn chuyển sang cancelled |
| UC73 | Đánh dấu hoàn thành | Admin | Kết thúc lịch hẹn (include của UC69) | Lịch hẹn có status confirmed | PATCH /appointments/:id {status: completed} | — | Lịch hẹn chuyển sang completed |
| UC74 | Xóa lịch hẹn | Admin | Xóa vĩnh viễn lịch hẹn khỏi hệ thống | Đã đăng nhập Admin | 1. Chọn lịch hẹn; 2. Xác nhận; 3. DELETE /appointments/:id | Lỗi mạng → thông báo | Lịch hẹn bị xóa vĩnh viễn |

---

## XI. ADMIN — QUẢN LÝ CHUYÊN KHOA (UC_admin_chuyen_khoa)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC75 | Xem danh sách chuyên khoa | Admin | Xem tất cả chuyên khoa | Đã đăng nhập Admin | Vào AdminDashboard > Chuyên khoa; GET /api/specialties | Không có → thông báo | Danh sách chuyên khoa hiển thị |
| UC76 | Xem chi tiết chuyên khoa | Admin | Xem mô tả và dịch vụ (include của UC75) | Đang xem danh sách | Chọn chuyên khoa → hiển thị chi tiết | — | Thông tin chi tiết hiển thị |
| UC77 | Thêm chuyên khoa mới | Admin | Tạo chuyên khoa mới | Đã đăng nhập Admin | 1. Ấn Thêm; 2. Nhập tên, mô tả, icon; 3. Thêm dịch vụ; 4. POST | Tên trùng → báo lỗi | Chuyên khoa mới được tạo |
| UC78 | Sửa thông tin chuyên khoa | Admin | Cập nhật chuyên khoa hiện có | Đã đăng nhập Admin | 1. Chọn chuyên khoa; 2. Sửa thông tin; 3. PUT | Lỗi mạng → thông báo | Chuyên khoa được cập nhật |
| UC79 | Quản lý danh sách dịch vụ | Admin | Thêm/sửa/xóa dịch vụ của chuyên khoa (include của UC77, extend của UC78) | Đang thêm/sửa chuyên khoa | Nhập tên và mô tả từng dịch vụ | — | Danh sách dịch vụ được cập nhật |
| UC80 | Xóa chuyên khoa | Admin | Xóa chuyên khoa khỏi hệ thống | Đã đăng nhập Admin | 1. Chọn chuyên khoa; 2. Xác nhận; 3. DELETE | Còn bác sĩ thuộc chuyên khoa → cảnh báo | Chuyên khoa bị xóa |

---

## XII. ADMIN — QUẢN LÝ TIN TỨC (UC_admin_tin_tuc)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC81 | Xem danh sách bài viết | Admin | Xem tất cả bài viết tin tức | Đã đăng nhập Admin | Vào AdminDashboard > Tin tức; GET /api/news | Không có → thông báo | Danh sách bài viết hiển thị |
| UC82 | Xem chi tiết bài viết | Admin | Xem nội dung đầy đủ bài viết (include của UC81) | Đang xem danh sách | Chọn bài viết → hiển thị chi tiết | — | Nội dung bài viết hiển thị |
| UC83 | Thêm bài viết mới | Admin | Tạo bài viết tin tức mới | Đã đăng nhập Admin | 1. Ấn Thêm; 2. Nhập tiêu đề, nội dung; 3. Upload ảnh bìa; 4. Chọn danh mục; 5. POST | Thiếu tiêu đề → báo lỗi | Bài viết mới được tạo |
| UC84 | Nhập tiêu đề & nội dung | Admin | Điền nội dung bài viết (include của UC83, UC85) | Đang thêm/sửa bài viết | Nhập tiêu đề, tóm tắt, nội dung đầy đủ | — | Nội dung được ghi nhận |
| UC85 | Upload ảnh bìa | Admin | Upload ảnh thumbnail bài viết (include của UC83) | Đang thêm bài viết | 1. Chọn ảnh; 2. POST /api/upload; 3. Nhận URL | Lỗi upload → thông báo | URL ảnh bìa được lưu |
| UC86 | Chọn danh mục | Admin | Phân loại bài viết (include của UC83) | Đang thêm bài viết | Chọn danh mục từ dropdown | — | Danh mục được gán cho bài viết |
| UC87 | Sửa bài viết | Admin | Cập nhật bài viết hiện có | Đã đăng nhập Admin | 1. Chọn bài viết; 2. Sửa nội dung; 3. PUT | Lỗi mạng → thông báo | Bài viết được cập nhật |
| UC88 | Xóa bài viết | Admin | Xóa bài viết khỏi hệ thống | Đã đăng nhập Admin | 1. Chọn bài viết; 2. Xác nhận; 3. DELETE | Lỗi mạng → thông báo | Bài viết bị xóa |

---

## XIII. ADMIN — QUẢN LÝ KẾT QUẢ XN (UC_admin_ket_qua_xn)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC89 | Xem danh sách kết quả XN | Admin | Xem tất cả kết quả xét nghiệm | Đã đăng nhập Admin | Vào AdminDashboard > Kết quả XN; GET /api/medical-results | Không có → thông báo | Danh sách kết quả XN hiển thị |
| UC90 | Tìm kiếm theo SĐT bệnh nhân | Admin | Lọc kết quả XN theo số điện thoại (include của UC89) | Đang xem danh sách | Nhập SĐT → lọc kết quả | Không tìm thấy → thông báo | Kết quả XN của bệnh nhân hiển thị |
| UC91 | Thêm kết quả XN mới | Admin | Tạo bản ghi kết quả xét nghiệm | Đã đăng nhập Admin | 1. Ấn Thêm; 2. Nhập thông tin bệnh nhân; 3. Upload PDF; 4. Nhập tóm tắt; 5. POST | Thiếu thông tin → báo lỗi | Kết quả XN mới được tạo |
| UC92 | Nhập thông tin bệnh nhân | Admin | Điền thông tin bệnh nhân (include của UC91) | Đang thêm kết quả XN | Nhập tên bệnh nhân, SĐT, tên xét nghiệm, ngày | — | Thông tin bệnh nhân được ghi nhận |
| UC93 | Upload file kết quả (PDF) | Admin | Upload file PDF kết quả (extend của UC91) | Đang thêm kết quả XN | 1. Chọn file PDF; 2. POST /api/upload; 3. Nhận URL | Lỗi upload → thông báo | URL file PDF được lưu |
| UC94 | Nhập tóm tắt kết quả | Admin | Ghi tóm tắt kết quả bằng text (extend của UC91) | Đang thêm kết quả XN | Nhập tóm tắt kết quả vào textarea | — | Tóm tắt được lưu |
| UC95 | Cập nhật trạng thái | Admin | Chuyển trạng thái từ pending sang ready | Kết quả XN có status pending | PATCH status=ready | Lỗi mạng → thông báo | Bệnh nhân có thể tra cứu kết quả |
| UC96 | Xóa kết quả XN | Admin | Xóa bản ghi kết quả XN | Đã đăng nhập Admin | 1. Chọn kết quả; 2. Xác nhận; 3. DELETE | Lỗi mạng → thông báo | Kết quả XN bị xóa |

---

## XIV. ADMIN — THỐNG KÊ (UC_admin_thong_ke)

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC97 | Xem tổng số lịch hẹn | Admin | Hiển thị tổng số lịch hẹn trên dashboard | Đã đăng nhập Admin | Tải thống kê từ API → hiển thị số liệu | Lỗi mạng → hiện 0 | Tổng số lịch hẹn hiển thị |
| UC98 | Xem lịch hẹn chờ xác nhận | Admin | Hiển thị số lịch hẹn pending (include của UC97) | Đã đăng nhập Admin | Lọc lịch hẹn status=pending → đếm | — | Số lịch hẹn pending hiển thị |
| UC99 | Xem tổng số bác sĩ | Admin | Hiển thị tổng số bác sĩ trong hệ thống | Đã đăng nhập Admin | GET /api/doctors → đếm | Lỗi mạng → hiện 0 | Tổng số bác sĩ hiển thị |
| UC100 | Xem tổng số chuyên khoa | Admin | Hiển thị tổng số chuyên khoa | Đã đăng nhập Admin | GET /api/specialties → đếm | Lỗi mạng → hiện 0 | Tổng số chuyên khoa hiển thị |
| UC101 | Xem lịch hẹn gần nhất | Admin | Hiển thị danh sách lịch hẹn mới nhất (include của UC103) | Đã đăng nhập Admin | Lấy N lịch hẹn gần nhất → hiển thị bảng | Không có → thông báo | Danh sách lịch hẹn gần nhất hiển thị |
| UC102 | Lọc lịch hẹn theo trạng thái | Admin | Lọc lịch hẹn theo status trên dashboard (include của UC101) | Đang xem dashboard | Chọn trạng thái → lọc danh sách | — | Danh sách được lọc theo trạng thái |

---

## TỔNG HỢP

| Nhóm | Số UC | Mã UC |
|------|-------|-------|
| Bệnh nhân - Xác thực | 7 | UC01 - UC07 |
| Bệnh nhân - Xem thông tin | 8 | UC08 - UC15 |
| Bệnh nhân - Đặt lịch & Kết quả | 8 | UC16 - UC23 |
| Chatbot - Nhập liệu | 8 | UC24 - UC31 |
| Chatbot - Tư vấn AI | 9 | UC32 - UC40 |
| Chatbot - Quản lý Session | 7 | UC41 - UC47 |
| Bác sĩ - Lịch hẹn | 7 | UC48 - UC54 |
| Bác sĩ - Hồ sơ | 6 | UC55 - UC60 |
| Admin - Quản lý Bác sĩ | 8 | UC61 - UC68 |
| Admin - Quản lý Lịch hẹn | 6 | UC69 - UC74 |
| Admin - Quản lý Chuyên khoa | 6 | UC75 - UC80 |
| Admin - Quản lý Tin tức | 8 | UC81 - UC88 |
| Admin - Quản lý Kết quả XN | 8 | UC89 - UC96 |
| Admin - Thống kê | 6 | UC97 - UC102 |
| **Tổng cộng** | **102** | **UC01 - UC102** |

---

## XI. ADMIN — QUẢN LÝ CHUYÊN KHOA

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC75 | Xem danh sách chuyên khoa | Admin | Xem tất cả chuyên khoa | Đã đăng nhập Admin | GET /api/specialties | Không có → thông báo | Danh sách hiển thị |
| UC76 | Xem chi tiết chuyên khoa | Admin | Xem mô tả và dịch vụ (include UC75) | Đang xem danh sách | Chọn chuyên khoa → chi tiết | — | Thông tin chi tiết hiển thị |
| UC77 | Thêm chuyên khoa mới | Admin | Tạo chuyên khoa mới | Đã đăng nhập Admin | Nhập tên, mô tả, icon, dịch vụ → POST | Tên trùng → báo lỗi | Chuyên khoa mới được tạo |
| UC78 | Sửa thông tin chuyên khoa | Admin | Cập nhật chuyên khoa | Đã đăng nhập Admin | Chọn → sửa → PUT | Lỗi mạng → thông báo | Chuyên khoa được cập nhật |
| UC79 | Quản lý danh sách dịch vụ | Admin | Thêm/sửa/xóa dịch vụ (include UC77, extend UC78) | Đang thêm/sửa chuyên khoa | Nhập tên và mô tả từng dịch vụ | — | Danh sách dịch vụ được cập nhật |
| UC80 | Xóa chuyên khoa | Admin | Xóa chuyên khoa | Đã đăng nhập Admin | Chọn → xác nhận → DELETE | Còn bác sĩ → cảnh báo | Chuyên khoa bị xóa |

---

## XII. ADMIN — QUẢN LÝ TIN TỨC

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC81 | Xem danh sách bài viết | Admin | Xem tất cả tin tức | Đã đăng nhập Admin | GET /api/news | Không có → thông báo | Danh sách hiển thị |
| UC82 | Xem chi tiết bài viết | Admin | Xem nội dung đầy đủ (include UC81) | Đang xem danh sách | Chọn bài viết → chi tiết | — | Nội dung hiển thị |
| UC83 | Thêm bài viết mới | Admin | Tạo bài viết tin tức | Đã đăng nhập Admin | Nhập tiêu đề, nội dung, upload ảnh, chọn danh mục → POST | Thiếu tiêu đề → báo lỗi | Bài viết mới được tạo |
| UC84 | Nhập tiêu đề & nội dung | Admin | Điền nội dung bài viết (include UC83, UC87) | Đang thêm/sửa | Nhập tiêu đề, tóm tắt, nội dung | — | Nội dung được ghi nhận |
| UC85 | Upload ảnh bìa | Admin | Upload ảnh thumbnail (include UC83) | Đang thêm bài viết | Chọn ảnh → POST /api/upload → nhận URL | Lỗi upload → thông báo | URL ảnh bìa được lưu |
| UC86 | Chọn danh mục | Admin | Phân loại bài viết (include UC83) | Đang thêm bài viết | Chọn danh mục từ dropdown | — | Danh mục được gán |
| UC87 | Sửa bài viết | Admin | Cập nhật bài viết | Đã đăng nhập Admin | Chọn → sửa → PUT | Lỗi mạng → thông báo | Bài viết được cập nhật |
| UC88 | Xóa bài viết | Admin | Xóa bài viết | Đã đăng nhập Admin | Chọn → xác nhận → DELETE | Lỗi mạng → thông báo | Bài viết bị xóa |

---

## XIII. ADMIN — QUẢN LÝ KẾT QUẢ XN

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC89 | Xem danh sách kết quả XN | Admin | Xem tất cả kết quả xét nghiệm | Đã đăng nhập Admin | GET /api/medical-results | Không có → thông báo | Danh sách hiển thị |
| UC90 | Tìm kiếm theo SĐT | Admin | Lọc kết quả XN theo SĐT (include UC89) | Đang xem danh sách | Nhập SĐT → lọc | Không tìm thấy → thông báo | Kết quả XN của bệnh nhân hiển thị |
| UC91 | Thêm kết quả XN mới | Admin | Tạo bản ghi kết quả XN | Đã đăng nhập Admin | Nhập thông tin bệnh nhân, upload PDF, nhập tóm tắt → POST | Thiếu thông tin → báo lỗi | Kết quả XN mới được tạo |
| UC92 | Nhập thông tin bệnh nhân | Admin | Điền thông tin bệnh nhân (include UC91) | Đang thêm kết quả XN | Nhập tên, SĐT, tên xét nghiệm, ngày | — | Thông tin được ghi nhận |
| UC93 | Upload file kết quả (PDF) | Admin | Upload file PDF (extend UC91) | Đang thêm kết quả XN | Chọn PDF → POST /api/upload → nhận URL | Lỗi upload → thông báo | URL file PDF được lưu |
| UC94 | Nhập tóm tắt kết quả | Admin | Ghi tóm tắt bằng text (extend UC91) | Đang thêm kết quả XN | Nhập tóm tắt vào textarea | — | Tóm tắt được lưu |
| UC95 | Cập nhật trạng thái | Admin | Chuyển pending → ready | Kết quả XN status pending | PATCH status=ready | Lỗi mạng → thông báo | Bệnh nhân có thể tra cứu |
| UC96 | Xóa kết quả XN | Admin | Xóa bản ghi kết quả XN | Đã đăng nhập Admin | Chọn → xác nhận → DELETE | Lỗi mạng → thông báo | Kết quả XN bị xóa |

---

## XIV. ADMIN — THỐNG KÊ

| Mã UC | Tên Use Case | Tác nhân | Mô tả | Điều kiện tiên quyết | Luồng chính | Luồng thay thế | Kết quả |
|-------|-------------|----------|-------|----------------------|-------------|----------------|---------|
| UC97 | Xem tổng số lịch hẹn | Admin | Hiển thị tổng lịch hẹn trên dashboard | Đã đăng nhập Admin | Tải thống kê → hiển thị số liệu | Lỗi mạng → hiện 0 | Tổng số lịch hẹn hiển thị |
| UC98 | Xem lịch hẹn chờ xác nhận | Admin | Hiển thị số lịch pending (include UC97) | Đã đăng nhập Admin | Lọc status=pending → đếm | — | Số lịch pending hiển thị |
| UC99 | Xem tổng số bác sĩ | Admin | Hiển thị tổng số bác sĩ | Đã đăng nhập Admin | GET /api/doctors → đếm | Lỗi mạng → hiện 0 | Tổng số bác sĩ hiển thị |
| UC100 | Xem tổng số chuyên khoa | Admin | Hiển thị tổng số chuyên khoa | Đã đăng nhập Admin | GET /api/specialties → đếm | Lỗi mạng → hiện 0 | Tổng số chuyên khoa hiển thị |
| UC101 | Xem lịch hẹn gần nhất | Admin | Hiển thị lịch hẹn mới nhất (include UC102) | Đã đăng nhập Admin | Lấy N lịch hẹn gần nhất → bảng | Không có → thông báo | Danh sách lịch hẹn gần nhất hiển thị |
| UC102 | Lọc lịch hẹn theo trạng thái | Admin | Lọc theo status (include UC101) | Đang xem dashboard | Chọn trạng thái → lọc | — | Danh sách được lọc |


## TỔNG HỢP

| Nhóm | Số UC | Mã UC |
|------|-------|-------|
| Bệnh nhân - Xác thực | 7 | UC01 - UC07 |
| Bệnh nhân - Xem thông tin | 8 | UC08 - UC15 |
| Bệnh nhân - Đặt lịch & Kết quả | 8 | UC16 - UC23 |
| Chatbot - Nhập liệu | 8 | UC24 - UC31 |
| Chatbot - Tư vấn AI | 9 | UC32 - UC40 |
| Chatbot - Quản lý Session | 7 | UC41 - UC47 |
| Bác sĩ - Lịch hẹn | 7 | UC48 - UC54 |
| Bác sĩ - Hồ sơ | 6 | UC55 - UC60 |
| Admin - Quản lý Bác sĩ | 8 | UC61 - UC68 |
| Admin - Quản lý Lịch hẹn | 6 | UC69 - UC74 |
| Admin - Quản lý Chuyên khoa | 6 | UC75 - UC80 |
| Admin - Quản lý Tin tức | 8 | UC81 - UC88 |
| Admin - Quản lý Kết quả XN | 8 | UC89 - UC96 |
| Admin - Thống kê | 6 | UC97 - UC102 |
| **Tổng cộng** | **102** | **UC01 - UC102** |
