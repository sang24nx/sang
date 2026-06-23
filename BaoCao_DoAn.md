# BÁO CÁO ĐỒ ÁN TỐT NGHIỆP

**ĐỀ TÀI: PHÂN TÍCH VÀ THIẾT KẾ ỨNG DỤNG ANDROID CHATBOT ĐẶT LỊCH KHÁM BỆNH VIỆN**

| Thông tin | Chi tiết |
|-----------|----------|
| Trường | Trường Đại học ... |
| Khoa | Công nghệ Thông tin |
| Chuyên ngành | Kỹ thuật Phần mềm |
| Giảng viên hướng dẫn | ... |
| Sinh viên thực hiện | ... |
| Năm học | 2024 – 2025 |
## MỤC LỤC

- CHƯƠNG I. TỔNG QUAN
- CHƯƠNG II. CƠ SỞ LÝ THUYẾT
- CHƯƠNG III. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG
- CHƯƠNG IV. XÂY DỰNG HỆ THỐNG
- KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN
- TÀI LIỆU THAM KHẢO

---

## LỜI MỞ ĐẦU

Trong bối cảnh chuyển đổi số đang diễn ra mạnh mẽ trên toàn cầu, ngành y tế Việt Nam đang đứng trước những cơ hội và thách thức to lớn trong việc ứng dụng công nghệ thông tin để nâng cao chất lượng dịch vụ chăm sóc sức khỏe. Sự bùng nổ của trí tuệ nhân tạo (AI), đặc biệt là các mô hình ngôn ngữ lớn (Large Language Models - LLM), đã mở ra những khả năng hoàn toàn mới trong việc tự động hóa quy trình tiếp nhận bệnh nhân, tư vấn sức khỏe và quản lý lịch hẹn.

Đề tài **"Phân tích và thiết kế ứng dụng Android Chatbot Đặt Lịch Khám Bệnh Viện"** được thực hiện nhằm giải quyết bài toán thực tiễn: xây dựng một ứng dụng di động Android toàn diện cho bệnh viện, trong đó chatbot AI đóng vai trò trung tâm, giúp bệnh nhân tiếp cận dịch vụ y tế một cách nhanh chóng, thuận tiện và thông minh hơn. Ứng dụng tích hợp các công nghệ AI tiên tiến như Groq LLM (LLaMA 3.1), kỹ thuật RAG với bộ dữ liệu 8.571 câu hỏi-đáp y tế tiếng Việt, mô hình BioGPT của Microsoft để dự đoán bệnh từ triệu chứng, nhận diện giọng nói tiếng Việt và Text-to-Speech (gTTS).

Báo cáo này trình bày toàn bộ quá trình phân tích, thiết kế và xây dựng hệ thống, từ khảo sát nhu cầu thực tế, xây dựng mô hình nghiệp vụ, thiết kế kiến trúc kỹ thuật cho đến triển khai các chức năng cụ thể của sản phẩm.

---

## CHƯƠNG I. TỔNG QUAN

### 1.1. Lý do chọn đề tài

Hệ thống y tế Việt Nam hiện đang đối mặt với tình trạng quá tải nghiêm trọng tại các bệnh viện tuyến trung ương và tuyến tỉnh. Bệnh nhân thường phải chờ đợi hàng giờ đồng hồ chỉ để đăng ký khám, trong khi thông tin về bác sĩ, chuyên khoa và lịch khám còn phân tán, thiếu minh bạch. Theo thống kê của Bộ Y tế, mỗi ngày các bệnh viện lớn tiếp nhận hàng nghìn lượt bệnh nhân, trong đó một tỷ lệ đáng kể đến khám mà không biết mình cần gặp chuyên khoa nào, hoặc không biết bác sĩ nào phù hợp với tình trạng của mình.

Sự phát triển vượt bậc của điện thoại thông minh Android tại Việt Nam — với hơn 70% thị phần thiết bị di động — tạo ra cơ hội lớn để xây dựng các ứng dụng y tế di động tiếp cận trực tiếp đến người dùng. Kết hợp với sự bùng nổ của trí tuệ nhân tạo, đặc biệt là các mô hình ngôn ngữ lớn (LLM) như LLaMA của Meta và các mô hình AI y tế chuyên biệt như BioGPT của Microsoft, đã tạo ra cơ hội để xây dựng các hệ thống tư vấn y tế thông minh ngay trên thiết bị di động.

Xuất phát từ những thực tế trên, đề tài **"Phân tích và thiết kế ứng dụng Android Chatbot Đặt Lịch Khám Bệnh Viện"** được lựa chọn với mong muốn:

- Giải quyết bài toán quá tải tại bộ phận tiếp nhận bệnh nhân thông qua tự động hóa quy trình đặt lịch khám trên điện thoại Android.
- Cung cấp dịch vụ tư vấn sức khỏe 24/7 thông qua chatbot AI tích hợp nhận diện giọng nói tiếng Việt.
- Ứng dụng các công nghệ AI tiên tiến (Groq LLM, RAG, BioGPT) vào ứng dụng di động y tế tại Việt Nam.
- Xây dựng nền tảng quản lý bệnh viện toàn diện với 3 vai trò: Bệnh nhân, Bác sĩ, Quản trị viên.

### 1.2. Mục tiêu của đề tài

**Mục tiêu tổng quát:** Xây dựng ứng dụng Android hoàn chỉnh cho bệnh viện, tích hợp chatbot AI thông minh có khả năng tư vấn sức khỏe, nhận diện giọng nói, hỗ trợ đặt lịch khám và tra cứu kết quả xét nghiệm.

**Mục tiêu cụ thể:**

| STT | Mục tiêu | Tiêu chí đánh giá |
|-----|----------|-------------------|
| 1 | Xây dựng ứng dụng Android với Kotlin + Jetpack Compose | App chạy được trên Android 7.0+ (API 24+) |
| 2 | Tích hợp chatbot AI Groq LLM với pipeline 5 bước | Chatbot phản hồi đúng intent, thời gian < 3s |
| 3 | Nhận diện giọng nói tiếng Việt (SpeechRecognizer) | Nhận diện chính xác > 80% câu tiếng Việt |
| 4 | Đặt lịch khám tự động qua chatbot | Đặt lịch thành công từ hội thoại tự nhiên |
| 5 | Đặt lịch khẩn cấp tự động (status = confirmed) | Xử lý trong < 5s, không cần xác nhận |
| 6 | Tích hợp RAG với 8.571 Q&A y tế tiếng Việt | Trả lời chính xác câu hỏi y tế thông thường |
| 7 | Tích hợp BioGPT dự đoán bệnh từ triệu chứng | Dự đoán có kết quả cho > 90% triệu chứng phổ biến |
| 8 | Nhắc lịch khám nền (WorkManager) | Thông báo trước 1 tiếng, chạy mỗi 30 phút |
| 9 | Xây dựng Admin Dashboard và Doctor Portal | Đầy đủ chức năng CRUD |
| 10 | Bản đồ bệnh viện (Google Maps) | Hiển thị vị trí bệnh viện trên bản đồ |

### 1.3. Giới hạn và phạm vi của đề tài

**Phạm vi chức năng bao gồm:**

- Ứng dụng Android (minSdk 24 / Android 7.0 trở lên, targetSdk 34)
- Chatbot AI tư vấn sức khỏe với nhận diện giọng nói và text-to-speech
- Đặt lịch khám thông thường và khẩn cấp qua chatbot và form
- Quản lý lịch hẹn, tra cứu kết quả xét nghiệm
- Cổng bác sĩ (Doctor Portal) và bảng quản trị (Admin Dashboard)
- Bản đồ bệnh viện tích hợp Google Maps
- Nhắc lịch khám nền bằng WorkManager

**Phạm vi công nghệ:**

- **Android:** Kotlin, Jetpack Compose, Material3, Navigation Compose
- **Networking:** Retrofit2, OkHttp3, Gson
- **Backend:** Node.js, Express, TypeScript, MongoDB Atlas, Mongoose
- **AI Chatbot:** Groq SDK (LLaMA 3.1-8b-instant), RAG với 8.571 Q&A y tế
- **AI dự đoán bệnh:** BioGPT (microsoft/BioGPT) — microservice Python port 5600
- **Text-to-Speech:** gTTS — microservice Python port 5700
- **Giọng nói:** Android SpeechRecognizer (vi-VN)
- **Bản đồ:** Google Maps Compose
- **Nền:** WorkManager (nhắc lịch khám)

**Giới hạn:**

- Chatbot AI chỉ mang tính hỗ trợ, không thay thế chẩn đoán bác sĩ.
- BioGPT dự đoán bệnh là gợi ý ban đầu, cần bác sĩ xác nhận.
- Ứng dụng chỉ hỗ trợ nền tảng Android, chưa có phiên bản iOS.
- Chưa tích hợp thanh toán trực tuyến thực tế.

### 1.4. Kết quả dự kiến đạt được

**Sản phẩm phần mềm:**

- Ứng dụng Android hoàn chỉnh (file APK) chạy được trên thiết bị thật và máy ảo Android.
- Backend RESTful API ổn định hỗ trợ HTTPS (port 5443) và HTTP (port 5000).
- Hai microservice Python: BioGPT (dự đoán bệnh) và gTTS (text-to-speech).

**Kết quả học thuật:**

- Báo cáo phân tích và thiết kế hệ thống đầy đủ với các biểu đồ UML.
- Tài liệu kỹ thuật mô tả kiến trúc ứng dụng Android và API backend.

---

## CHƯƠNG II. CƠ SỞ LÝ THUYẾT

Xây dựng nền tảng web hiện đại: Phát triển giao diện người dùng (frontend) với React 19 + TypeScript + TailwindCSS, đảm bảo trải nghiệm người dùng mượt mà, responsive trên mọi thiết bị. Xây dựng backend RESTful API với Node.js + Express + TypeScript, kết nối cơ sở dữ liệu MongoDB Atlas.

Tích hợp chatbot AI đa năng: Xây dựng chatbot sử dụng Groq API (model LLaMA 3.1-8b-instant) với kiến trúc pipeline 5 bước (Router → Fetch Data → RAG → BioGPT → Answer), có khả năng: tư vấn sức khỏe dựa trên bộ dữ liệu 8.571 Q&A y tế tiếng Việt; tự động đặt lịch khám thông thường và khẩn cấp; tra cứu kết quả xét nghiệm; đọc phản hồi bằng giọng nói tiếng Việt (gTTS).

Tích hợp AI dự đoán bệnh: Triển khai microservice BioGPT (Microsoft) để phân tích triệu chứng và dự đoán bệnh, hỗ trợ bác sĩ và bệnh nhân trong việc định hướng chẩn đoán ban đầu.

Xây dựng hệ thống quản trị toàn diện: Phát triển bảng điều khiển admin với đầy đủ chức năng quản lý lịch hẹn, bác sĩ, chuyên khoa, tin tức y tế, kết quả xét nghiệm và thống kê dashboard.

Đảm bảo bảo mật và hiệu năng: Triển khai xác thực JWT, mã hóa mật khẩu, phân quyền người dùng (bệnh nhân, bác sĩ, admin), đảm bảo hệ thống hoạt động ổn định và an toàn.

1.3. Giới hạn và phạm vi của đề tài
Phạm vi chức năng:

Hệ thống tập trung vào các chức năng cốt lõi của một bệnh viện đa khoa quy mô vừa, bao gồm: quản lý thông tin bác sĩ và chuyên khoa, đặt lịch khám (qua form và qua chatbot), quản lý lịch hẹn, tra cứu kết quả xét nghiệm, tin tức y tế và cổng thông tin bác sĩ. Hệ thống không bao gồm các chức năng phức tạp như quản lý hồ sơ bệnh án điện tử (EMR), thanh toán trực tuyến, quản lý kho thuốc hay tích hợp với hệ thống HIS (Hospital Information System) hiện có.

### 2.1. Cơ sở lý thuyết

#### 2.1.1. Kiến trúc ứng dụng Android với Jetpack Compose

Ứng dụng Android được xây dựng bằng ngôn ngữ **Kotlin** — ngôn ngữ lập trình chính thức cho Android do JetBrains phát triển, được Google chính thức hỗ trợ từ năm 2017. Kotlin cung cấp cú pháp ngắn gọn, an toàn kiểu (null safety), hỗ trợ lập trình hàm và coroutines bất đồng bộ, giúp giảm đáng kể lượng code boilerplate so với Java.

**Jetpack Compose** là bộ công cụ UI hiện đại của Android, sử dụng mô hình lập trình khai báo (declarative UI). Thay vì thao tác trực tiếp với View hierarchy như cách truyền thống, Compose cho phép mô tả giao diện dưới dạng các hàm Composable — giao diện tự động cập nhật khi state thay đổi. Điều này giúp code UI ngắn gọn, dễ đọc và dễ kiểm thử hơn.

Kiến trúc ứng dụng sử dụng mô hình **Single Activity** với Navigation Compose:

- `MainActivity.kt` là Activity duy nhất, quản lý toàn bộ vòng đời ứng dụng.
- `NavHost` + `NavController` điều hướng giữa các màn hình (Composable screens).
- Session người dùng được lưu bằng `SharedPreferences` + Gson, tự động khôi phục khi mở lại app.
- Phân quyền 3 role: **Admin**, **Doctor** (Bác sĩ), **Patient** (Bệnh nhân) — mỗi role có luồng điều hướng riêng.

**Material3** (Material Design 3) được sử dụng làm design system, cung cấp các component chuẩn như `Scaffold`, `NavigationBar`, `OutlinedTextField`, `Surface`, `Card` với theme màu sắc nhất quán.

#### 2.1.2. Giao tiếp mạng với Retrofit2 + OkHttp3

**Retrofit2** là thư viện HTTP client cho Android, cho phép định nghĩa REST API dưới dạng Kotlin interface với annotation. Retrofit tự động chuyển đổi JSON response thành Kotlin data class thông qua Gson converter.

**OkHttp3** là HTTP client nền tảng của Retrofit, cung cấp các tính năng nâng cao như interceptor, connection pooling và timeout. Trong dự án, OkHttp được cấu hình với:

- **Logging interceptor**: Ghi log toàn bộ request/response để debug.
- **Host failover interceptor**: Tự động thử lần lượt các host (emulator, WiFi, Genymotion) khi kết nối thất bại — đảm bảo app hoạt động trên cả máy ảo lẫn thiết bị thật.
- **SSL trust-all**: Chấp nhận self-signed certificate của backend HTTPS (môi trường dev).

**Kotlin Coroutines** được sử dụng cho tất cả các tác vụ bất đồng bộ (gọi API, xử lý file), tránh block UI thread và đảm bảo trải nghiệm mượt mà.

#### 2.1.3. Hệ quản trị cơ sở dữ liệu: MongoDB

**MongoDB** là hệ quản trị cơ sở dữ liệu NoSQL hướng tài liệu (document-oriented), lưu trữ dữ liệu dưới dạng BSON (Binary JSON). Khác với cơ sở dữ liệu quan hệ truyền thống, MongoDB không yêu cầu schema cố định, cho phép linh hoạt trong việc thay đổi cấu trúc dữ liệu theo thời gian.

Dự án sử dụng **MongoDB Atlas** — dịch vụ MongoDB được quản lý trên cloud. **Mongoose** là ODM (Object Document Mapper) cho Node.js backend, cung cấp lớp trừu tượng hóa trên MongoDB, cho phép định nghĩa schema, validation và các phương thức truy vấn tiện lợi.

Các ưu điểm của MongoDB phù hợp với dự án:

- **Linh hoạt schema**: Dữ liệu y tế có cấu trúc đa dạng, MongoDB cho phép lưu trữ các trường tùy chọn.
- **Hiệu năng đọc cao**: Phù hợp với các truy vấn tìm kiếm bác sĩ, chuyên khoa, lịch hẹn thường xuyên.
- **Hỗ trợ text search**: Full-text search index được sử dụng trong RAG để tìm kiếm Q&A y tế.

#### 2.1.4. Hệ thống AI: Groq LLM + RAG + BioGPT

**Groq API** cung cấp khả năng gọi mô hình **LLaMA 3.1-8b-instant** với tốc độ cực nhanh nhờ chip LPU chuyên dụng. Trong pipeline chatbot, Groq được gọi tối đa 3 lần mỗi yêu cầu: Router (~150 token), Translation (~80 token), Answer (~600 token).

**RAG (Retrieval-Augmented Generation)** kết hợp LLM với cơ sở dữ liệu 8.571 Q&A y tế tiếng Việt. Khi người dùng hỏi về triệu chứng, hệ thống tìm kiếm top-3 Q&A liên quan nhất từ MongoDB và đưa vào context của Groq, giúp câu trả lời chính xác hơn và giảm hallucination.

**BioGPT** (Microsoft) là mô hình AI y tế chuyên biệt, chạy như microservice Python (port 5600), dự đoán bệnh từ triệu chứng tiếng Anh. Kết quả được tích hợp vào câu trả lời tiếng Việt của Groq.

**gTTS** (Google Text-to-Speech) chạy như microservice Python (port 5700), chuyển văn bản tiếng Việt thành audio MP3, trả về dạng base64 để app Android phát qua `MediaPlayer`.

**Android SpeechRecognizer** nhận diện giọng nói tiếng Việt (vi-VN) trực tiếp trên thiết bị, tự động gửi tin nhắn sau khi nhận diện xong.

### 2.2. Công cụ sử dụng

| Công cụ | Phiên bản | Mục đích sử dụng |
|---------|-----------|-----------------|
| Kotlin | 1.9.x | Ngôn ngữ lập trình Android |
| Jetpack Compose | BOM 2024 | UI framework khai báo |
| Material3 | 1.x | Design system Android |
| Navigation Compose | 2.7.x | Điều hướng màn hình |
| Retrofit2 | 2.9.x | HTTP client gọi REST API |
| OkHttp3 | 4.x | HTTP networking + interceptor |
| Gson | 2.x | JSON serialization/deserialization |
| Coil Compose | 2.x | Load ảnh bất đồng bộ |
| Kotlin Coroutines | 1.7.x | Lập trình bất đồng bộ |
| WorkManager | 2.9.x | Tác vụ nền nhắc lịch khám |
| Google Maps Compose | 4.3.x | Bản đồ bệnh viện |
| Android SpeechRecognizer | SDK | Nhận diện giọng nói vi-VN |
| Android TextToSpeech | SDK | TTS fallback |
| SharedPreferences + Gson | - | Lưu session người dùng |
| Node.js | 20.x LTS | Runtime backend |
| Express.js | 4.x | Web framework backend |
| TypeScript | 5.x | Type safety backend |
| Mongoose | 9.x | ODM cho MongoDB |
| MongoDB Atlas | Cloud | Cơ sở dữ liệu NoSQL |
| Groq SDK | 1.x | Tích hợp Groq LLM API |
| LLaMA 3.1-8b-instant | - | Mô hình ngôn ngữ lớn |
| BioGPT (microsoft/BioGPT) | - | Mô hình AI y tế |
| Transformers (HuggingFace) | 4.x | Load và chạy BioGPT |
| gTTS | 2.x | Text-to-Speech tiếng Việt |
| Python | 3.10+ | Runtime microservices |
| Android Studio | Hedgehog+ | IDE phát triển Android |
| Git | Latest | Quản lý phiên bản |
| Postman | Latest | Kiểm thử API |
---

## CHƯƠNG III. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

### 3.1. Khảo sát hệ thống và đặc tả nghiệp vụ

#### 3.1.1. Bối cảnh hoạt động

Ứng dụng Android được xây dựng trong bối cảnh các cơ sở y tế Việt Nam đang trong quá trình chuyển đổi số mạnh mẽ. Bệnh viện đa khoa là mô hình phổ biến nhất, tiếp nhận hàng nghìn lượt bệnh nhân mỗi ngày với các chuyên khoa đa dạng: Nội khoa, Ngoại khoa, Sản phụ khoa, Nhi khoa, Tim mạch, Răng hàm mặt. Quy trình tiếp nhận bệnh nhân truyền thống bao gồm: đăng ký tại quầy lễ tân, chờ đợi, gặp bác sĩ, làm xét nghiệm, nhận kết quả — là quy trình tốn nhiều thời gian và công sức cho cả bệnh nhân lẫn nhân viên y tế.

Với sự phát triển của smartphone Android (chiếm hơn 70% thị phần tại Việt Nam), bệnh nhân ngày càng mong muốn có thể đặt lịch khám, tra cứu thông tin bác sĩ, xem kết quả xét nghiệm và được tư vấn sức khỏe bất cứ lúc nào, bất cứ nơi đâu ngay trên điện thoại. Đây là nhu cầu thiết thực mà ứng dụng này hướng tới giải quyết.

#### 3.1.2. Phương pháp khảo sát

Quá trình khảo sát được thực hiện thông qua các phương pháp:

- **Phân tích tài liệu:** Nghiên cứu các hệ thống quản lý bệnh viện hiện có (HIS), các ứng dụng đặt lịch khám trực tuyến phổ biến tại Việt Nam.
- **Phỏng vấn người dùng:** Thu thập ý kiến từ bệnh nhân về khó khăn khi đặt lịch khám, từ bác sĩ về nhu cầu quản lý lịch hẹn, từ admin về nhu cầu báo cáo thống kê.
- **Quan sát quy trình:** Tìm hiểu quy trình tiếp nhận bệnh nhân, quản lý hồ sơ, tra cứu kết quả xét nghiệm tại các cơ sở y tế.
- **Nghiên cứu công nghệ:** Đánh giá các công nghệ AI hiện đại (LLM, RAG, BioGPT) và khả năng áp dụng vào ứng dụng di động y tế.

#### 3.1.3. Kết quả khảo sát

| Vấn đề | Hiện trạng | Giải pháp đề xuất |
|--------|-----------|-------------------|
| Đặt lịch khám | Phải đến trực tiếp hoặc gọi điện | Đặt lịch qua app Android và chatbot |
| Tư vấn sức khỏe | Chỉ trong giờ hành chính | Chatbot AI 24/7 với nhận diện giọng nói |
| Tìm kiếm bác sĩ | Không có công cụ tìm kiếm | Tìm kiếm theo chuyên khoa, tên trên app |
| Tra cứu kết quả XN | Phải đến bệnh viện | Tra cứu online qua SĐT trên app |
| Quản lý lịch hẹn | Thủ công, dễ sai sót | Hệ thống quản lý tự động |
| Nhắc lịch khám | Không có | WorkManager nhắc trước 1 tiếng |

#### 3.1.4. Nhu cầu thực tế

**Nhu cầu của bệnh nhân:**
- Đặt lịch khám trực tuyến bất cứ lúc nào, không cần gọi điện.
- Được tư vấn sức khỏe 24/7 bởi chatbot AI, hỗ trợ cả giọng nói tiếng Việt.
- Tìm kiếm bác sĩ phù hợp với chuyên khoa cần khám.
- Tra cứu kết quả xét nghiệm online.
- Xem và quản lý lịch hẹn đã đặt.
- Đặt lịch khẩn cấp khi có triệu chứng nguy hiểm.
- Nhận thông báo nhắc lịch khám trước 1 tiếng.

**Nhu cầu của bác sĩ:**
- Xem danh sách lịch hẹn trong ngày trên app.
- Cập nhật trạng thái lịch hẹn (xác nhận, hoàn thành, hủy).
- Quản lý thông tin cá nhân và chuyên môn.

**Nhu cầu của quản trị viên:**
- Quản lý toàn bộ lịch hẹn, bác sĩ, chuyên khoa.
- Quản lý tin tức y tế và kết quả xét nghiệm.
- Xem thống kê dashboard: số lượng lịch hẹn, bác sĩ, bệnh nhân.
- Thêm/sửa/xóa dữ liệu hệ thống.
3.2. Phân tích, xác định các tác nhân của hệ thống
3.2.1. Xác định Actor và Use Case
3.2.1.1. Actor và Use Case
He thong co 4 tac nhan chinh:

Actor	Mo ta	Quyen han
Khach (Guest)	Nguoi dung chua dang nhap	Xem thong tin, su dung chatbot, dat lich (han che)
Benh nhan (Patient)	Nguoi dung da dang ky tai khoan	Day du quyen benh nhan
Bac si (Doctor)	Bac si co tai khoan rieng	Quan ly lich hen cua minh
Quan tri vien (Admin)	Nguoi quan tri he thong	Toan quyen quan tri
Cac Use Case chinh cua he thong:

Nhom chuc nang cong khai (Guest + Patient):

UC01: Xem trang chu
UC02: Xem danh sach chuyen khoa
UC03: Xem chi tiet chuyen khoa
UC04: Xem danh sach bac si
UC05: Xem chi tiet bac si
UC06: Xem tin tuc y te
UC07: Su dung chatbot AI tu van suc khoe
UC08: Dat lich kham qua chatbot
UC09: Dat lich khan cap qua chatbot
UC10: Dat lich kham qua form
UC11: Tra cuu ket qua xet nghiem
UC12: Dang ky tai khoan
UC13: Dang nhap
Nhom chuc nang benh nhan (Patient):

UC14: Xem lich hen cua toi
UC15: Huy lich hen
UC16: Xem lich su chat
Nhom chuc nang bac si (Doctor):

UC17: Xem lich hen trong ngay
UC18: Cap nhat trang thai lich hen
UC19: Quan ly thong tin ca nhan
Nhom chuc nang quan tri (Admin):

UC20: Quan ly lich hen (xem, sua, xoa)
UC21: Quan ly bac si (them, sua, xoa)
UC22: Quan ly chuyen khoa (them, sua, xoa)
UC23: Quan ly tin tuc (them, sua, xoa)
UC24: Quan ly ket qua xet nghiem
UC25: Xem dashboard thong ke
UC26: Quan ly tai khoan nguoi dung
3.2.1.2. Biểu đồ Use Case tổng quát
+--------------------------------------------------+ | HE THONG QUAN LY BENH VIEN | | | | [Xem thong tin] [Chatbot AI] [Dat lich kham] | | [Tra cuu XN] [Dang nhap] [Dang ky] | | | | [Xem lich hen] [Huy lich] [Lich su chat] | | | | [Doctor Portal] [Admin Dashboard] | +--------------------------------------------------+ | | | <<Guest>> <<Patient>> <<Doctor>> | <<Admin>>

3.2.2. Đặc tả chức năng
3.2.2.1. Quản lý lịch hẹn
Mo ta: Chuc nang quan ly toan bo lich hen kham benh trong he thong, bao gom xem, cap nhat trang thai, xoa lich hen.

Tac nhan chinh: Admin, Bac si (xem lich cua minh), Benh nhan (xem lich cua minh).

Luong chinh:

Admin truy cap trang /admin/appointments.
He thong hien thi danh sach tat ca lich hen voi cac thong tin: ten benh nhan, bac si, ngay gio, ly do, trang thai.
Admin co the loc lich hen theo trang thai (pending/confirmed/cancelled/completed).
Admin cap nhat trang thai lich hen (xac nhan, hoan thanh, huy).
He thong luu thay doi vao MongoDB va hien thi thong bao thanh cong.
Trang thai lich hen:

pending: Cho xac nhan (mac dinh khi dat lich qua form hoac chatbot thuong).
confirmed: Da xac nhan (mac dinh khi dat lich khan cap qua chatbot).
cancelled: Da huy (boi benh nhan hoac admin).
completed: Da hoan thanh kham.
API lien quan:

GET /api/appointments - Lay danh sach lich hen (admin).
GET /api/appointments?userId=xxx - Lay lich hen cua benh nhan.
POST /api/appointments - Tao lich hen moi.
PATCH /api/appointments/:id - Cap nhat trang thai.
DELETE /api/appointments/:id - Xoa lich hen.
3.2.2.2. Quản lý bác sĩ
Mo ta: Chuc nang quan ly thong tin bac si trong he thong.

Tac nhan chinh: Admin.

Thong tin bac si bao gom:

id (UUID), name (ho ten), title (hoc ham/hoc vi), specialtyId (ma chuyen khoa), specialtyName (ten chuyen khoa).
image (anh dai dien), rating (danh gia sao), experience (kinh nghiem), education (hoc van - mang).
bio (tieu su), email, password (ma hoa bcrypt).
Luong chinh:

Admin truy cap /admin/doctors.
Xem danh sach bac si voi anh, ten, chuyen khoa, danh gia.
Them bac si moi: nhap thong tin, upload anh (Multer), luu vao MongoDB.
Sua thong tin bac si: cap nhat cac truong can thiet.
Xoa bac si: xoa khoi MongoDB.
API lien quan:

GET /api/doctors - Lay danh sach tat ca bac si.
GET /api/doctors/:id - Lay chi tiet bac si.
GET /api/doctors/specialty/:specialtyId - Lay bac si theo chuyen khoa.
POST /api/admin/doctors - Them bac si moi.
PUT /api/admin/doctors/:id - Cap nhat bac si.
DELETE /api/admin/doctors/:id - Xoa bac si.
3.2.2.3. Quản lý chuyên khoa
Mo ta: Quan ly cac chuyen khoa y te cua benh vien.

Thong tin chuyen khoa:

id (slug, vi du: im-mach), name, icon (emoji/icon), description (mo ta ngan).
detailedDescription (mo ta chi tiet), services (mang dich vu), image.
Cac chuyen khoa hien co: Noi khoa, Ngoai khoa, San phu khoa, Nhi khoa, Tim mach, Rang ham mat.

API lien quan:

GET /api/specialties - Lay danh sach chuyen khoa.
GET /api/specialties/:id - Lay chi tiet chuyen khoa.
POST/PUT/DELETE /api/admin/specialties - CRUD chuyen khoa.
3.2.2.4. Quản lý bệnh nhân/tài khoản
Mo ta: Quan ly tai khoan nguoi dung (benh nhan) trong he thong.

Thong tin User:

id (MongoDB ObjectId), name, email, phone, password (bcrypt), avatar.
Luong dang ky:

Nguoi dung truy cap /register.
Nhap ho ten, email, so dien thoai, mat khau.
He thong kiem tra email chua ton tai.
Ma hoa mat khau bang bcrypt.
Luu vao MongoDB, tra ve JWT token.
Chuyen huong den trang chu.
Luong dang nhap:

Nguoi dung nhap email + mat khau.
He thong kiem tra email ton tai, so sanh mat khau bcrypt.
Tra ve JWT token (luu vao localStorage).
Chuyen huong den trang chu.
3.2.2.5. Đặt lịch khám qua form
Mo ta: Benh nhan dat lich kham thong qua BookingModal.tsx.

Luong chinh:

Benh nhan click nut "Dat lich kham" tren trang bac si hoac trang chu.
Modal BookingModal hien ra voi form nhap thong tin.
Nhap: ho ten, so dien thoai, chon bac si, chon ngay, chon gio, ly do kham.
Submit form: goi POST /api/appointments.
He thong tao lich hen voi status = "pending".
Hien thi thong bao dat lich thanh cong.
3.2.2.6. Quản lý tài khoản
Mo ta: Nguoi dung quan ly thong tin ca nhan, doi mat khau.

Chuc nang:

Xem thong tin ca nhan (ten, email, SĐT, avatar).
Cap nhat thong tin ca nhan.
Doi mat khau.
Dang xuat (xoa JWT khoi localStorage).
3.2.2.7. Quản lý kết quả xét nghiệm
Mo ta: Admin quan ly ket qua xet nghiem cua benh nhan; benh nhan tra cuu ket qua.

Thong tin MedicalResult:

patientName, phone, testName (ten xet nghiem), date, status (pending/ready).
resultUrl (duong dan file PDF), summary (tom tat ket qua).
Luong tra cuu (benh nhan):

Benh nhan truy cap /results hoac hoi chatbot "tra cuu ket qua xet nghiem".
Nhap so dien thoai.
He thong tra ve danh sach ket qua xet nghiem cua SĐT do.
Hien thi ten xet nghiem, ngay, trang thai, tom tat.
API lien quan:

GET /api/medical-results?phone=xxx - Tra cuu theo SĐT.
POST/PUT/DELETE /api/admin/results - CRUD ket qua (admin).
3.2.2.8. Xem thống kê dashboard
Mo ta: Admin xem tong quan he thong qua AdminDashboard.tsx.

Thong tin hien thi:

Tong so lich hen (theo trang thai).
Tong so bac si, chuyen khoa.
Lich hen moi nhat.
Bieu do thong ke (neu co).
3.2.2.9. Đăng nhập
Mo ta: Xac thuc nguoi dung (benh nhan, bac si, admin).

Luong:

Nhap email + mat khau tai /login.
POST /api/users/login.
Backend kiem tra, tra ve JWT.
Luu JWT vao localStorage.
Chuyen huong theo role (admin → /admin, doctor → /doctor, user → /).
3.2.2.10. Tìm kiếm bác sĩ/chuyên khoa
Mo ta: Nguoi dung tim kiem bac si theo chuyen khoa, ten.

Luong:

Truy cap /doctors hoac /specialties.
Chon chuyen khoa de loc bac si.
He thong goi GET /api/doctors/specialty/:id.
Hien thi danh sach bac si phu hop.
Click vao bac si de xem chi tiet.
3.2.2.11. Xem thông tin bác sĩ
Mo ta: Xem trang chi tiet bac si tai /doctors/:id.

Thong tin hien thi:

Anh dai dien, ho ten, hoc ham/hoc vi, chuyen khoa.
Danh gia sao, kinh nghiem, hoc van.
Tieu su chuyen mon.
Nut "Dat lich kham" de mo BookingModal.
3.2.2.12. Đặt lịch khám qua chatbot AI
Mo ta: Benh nhan dat lich kham thong qua hoi thoai voi chatbot.

Luong chinh:

Benh nhan nhan vao ChatbotWidget (goc trai duoi man hinh).
Noi chuyen voi chatbot, the hien nhu cau dat lich.
Chatbot (Router step) phan tich intent = BOOK_APPOINTMENT.
Chatbot hoi thu thap thong tin: ten, SĐT, bac si, ngay, gio.
Chatbot tu dong extract thong tin tu hoi thoai (regex SĐT, NLP ten).
Khi du thong tin, chatbot xac nhan va goi POST /api/appointments.
Tra ve thong bao dat lich thanh cong voi ma lich hen.
Luong dat lich khan cap:

Benh nhan mo ta trieu chung nguy hiem (dau nguc du doi, kho tho nang...).
Chatbot phan tich intent = BOOK_APPOINTMENT_URGENT.
Tu dong chon bac si co rating cao nhat theo chuyen khoa phu hop.
Dat lich voi thoi gian hien tai, status = "confirmed" (xac nhan ngay).
Thong bao khan cap: "Lich khan cap da duoc dat va XAC NHAN ngay".
3.2.2.13. Chatbot tư vấn sức khỏe (RAG + BioGPT + TTS)
Mo ta: Day la chuc nang trung tam va phuc tap nhat cua he thong. Chatbot su dung kien truc pipeline 5 buoc de xu ly cau hoi y te.

Kien truc pipeline 5 buoc:

Buoc 1 - Router (Phan tich intent):

Groq LLM phan tich tin nhan cuoi cua nguoi dung.
Xac dinh intent: GENERAL / NEED_DOCTORS / NEED_SPECIALTIES / BOOK_APPOINTMENT / BOOK_APPOINTMENT_URGENT / LOOKUP_RESULTS.
Extract thong tin: specialtyId, phone, bookingInfo (ten, SĐT, bac si, ngay, gio, ly do).
Tieu thu ~150 token, nhiet do = 0 (deterministic).
Buoc 2 - Fetch Data (Lay du lieu tu DB):

Neu intent = NEED_DOCTORS: lay danh sach bac si (theo chuyen khoa neu co).
Neu intent = NEED_SPECIALTIES: lay danh sach chuyen khoa.
Neu intent = BOOK_APPOINTMENT/URGENT: lay danh sach bac si co the dat lich.
Neu intent = LOOKUP_RESULTS: tra cuu ket qua xet nghiem theo SĐT.
Neu intent = GENERAL: khong can lay du lieu tu DB.
Buoc 3 - RAG (Retrieval-Augmented Generation):

Chi thuc hien khi intent = GENERAL va cau hoi co tu khoa y te.
Dich trieu chung sang tieng Anh bang Groq (~80 token).
Tim kiem trong 8.571 Q&A y te bang AND search (ket hop nhieu tu khoa).
Fallback sang MongoDB full-text search neu AND search khong du ket qua.
Lay top-3 Q&A lien quan nhat, dua vao context cua Groq.
Buoc 4 - BioGPT (Du doan benh):

Chi thuc hien khi co trieu chung va BioGPT service dang hoat dong.
Gui trieu chung tieng Anh den BioGPT service (port 5600).
BioGPT sinh du doan benh voi prompt: "Patient presents with {symptoms}. The most likely diagnosis is".
Ket qua duoc them vao context cua Groq.
Buoc 5 - Answer (Tong hop tra loi):

Groq LLM tong hop cau tra loi cuoi cung voi day du context:
System prompt co ban (vai tro, nguyen tac).
Du lieu tu DB (bac si, chuyen khoa, ket qua XN).
Kien thuc RAG (top-3 Q&A y te).
Du doan BioGPT (neu co).
Thong tin nguoi dung (ten, SĐT neu da biet).
Tieu thu ~600 token, nhiet do = 0.7 (sang tao vua phai).
Ket qua duoc lam sach (xoa JSON artifacts) truoc khi tra ve.
Text-to-Speech:

Sau khi co cau tra loi, he thong goi TTS service (port 5700).
gTTS chuyen van ban tieng Viet thanh audio MP3.
Audio duoc ma hoa base64 va tra ve cung voi text.
Frontend phat audio tu dong.
Luu lich su chat:

Neu nguoi dung da dang nhap: luu vao ChatSession (theo sessionId) hoac ChatHistory (legacy).
Moi session co title (lay tu tin nhan dau tien), danh sach messages.
Nguoi dung co the xem lai lich su chat.
Goi y nhanh:

Khi mo chatbot lan dau, hien thi 6 goi y nhanh:
"Toi bi dau nguc, kho tho"
"Con toi bi sot cao"
"Toi muon dat lich kham"
"Tra cuu ket qua xet nghiem"
"Tu van chuyen khoa phu hop"
"Danh sach bac si tim mach"
3.2.2.14. Tra cứu kết quả xét nghiệm
Mo ta: Benh nhan tra cuu ket qua xet nghiem bang so dien thoai.

Luong qua chatbot:

Benh nhan nhan "Tra cuu ket qua xet nghiem" hoac nhap SĐT.
Chatbot phan tich intent = LOOKUP_RESULTS, extract SĐT.
He thong goi GET /api/medical-results?phone=xxx.
Tra ve danh sach ket qua: ten xet nghiem, ngay, trang thai, tom tat.
Luong qua trang web:

Truy cap /results.
Nhap so dien thoai vao form.
Hien thi ket qua xet nghiem.
3.2.3. Biểu đồ hoạt động
Bieu do hoat dong: Quy trinh dat lich kham qua chatbot

[Bat dau] | v [Nguoi dung mo ChatbotWidget] | v [Nhap tin nhan / Chon goi y nhanh] | v [Groq Router phan tich intent] | +--[GENERAL]--> [RAG Search + BioGPT] --> [Groq tra loi + TTS] --> [Hien thi] | +--[NEED_DOCTORS]--> [Fetch bac si tu DB] --> [Groq tra loi] --> [Hien thi] | +--[BOOK_APPOINTMENT]--> [Thu thap thong tin] | | | [Du thong tin?] | / \ | [Co] [Chua] | | | | [Xac nhan] [Hoi them] | | | [POST /api/appointments] | | | [Tra ve ket qua + TTS] | +--[BOOK_APPOINTMENT_URGENT]--> [Tu dong chon bac si] | | | [Dat lich ngay] | | | [status=confirmed] | | | [Thong bao khan cap + TTS] | +--[LOOKUP_RESULTS]--> [Fetch ket qua XN theo SĐT] --> [Hien thi] | [Ket thuc]

Bieu do hoat dong: Quy trinh dang ky va dang nhap

[Bat dau] | v [Truy cap /register hoac /login] | v [Nhap thong tin] | v [Kiem tra hop le (frontend validation)] | v [Goi API backend] | +--[Dang ky]--> [Kiem tra email ton tai?] | | | [Co] --> [Bao loi "Email da ton tai"] | [Chua] --> [Ma hoa mat khau bcrypt] | | | [Luu User vao MongoDB] | | | [Tra ve JWT token] | +--[Dang nhap]--> [Tim User theo email] | | | [Khong tim thay] --> [Bao loi] | [Tim thay] --> [So sanh mat khau bcrypt] | | | [Sai] --> [Bao loi] | [Dung] --> [Tra ve JWT token] | [Luu JWT vao localStorage] | [Chuyen huong theo role] | [Ket thuc]

3.2.4. Biểu đồ trình tự
Bieu do trinh tu: Chatbot xu ly cau hoi y te (RAG + BioGPT)

Nguoi dung Frontend Backend Groq API MongoDB BioGPT TTS | | | | | | | |--[Nhap]---->| | | | | | | |--[POST /api/groq/chat]-->| | | | | | |--[Router call]-->| | | | | | |<--[intent=GENERAL]---| | | | | |--[Translate VI->EN]->| | | | | |<--[symptoms_en]------| | | | | |--[RAG Search]------->| | | | | |<--[top-3 Q&A]--------| | | | | |--[BioGPT predict]--------------->| | | | |<--[prediction]-------------------| | | | |--[Answer call + context]-->| | | | | |<--[reply text]--------------| | | | | |--[TTS convert]-------------------------------->| | | |<--[audio base64]------------------------------| | |<--[{reply, audioBase64}]--| | | | |<--[Hien thi + Phat audio]--| | | | |

Bieu do trinh tu: Dat lich kham qua form

Benh nhan BookingModal Backend MongoDB | | | | |--[Click "Dat lich"]-->| | | | |--[Hien thi form] | |--[Nhap thong tin]-->| | | |--[Submit]---------->| | | | |--[POST /api/appointments]-->| | | |--[Tao Appointment]-->| | | |<--[Appointment doc]--| | |<--[{id, status:"pending"}]--| | |<--[Thong bao thanh cong]---| | |

3.2.5. Biểu đồ trạng thái
Bieu do trang thai: Lich hen (Appointment)

` [Tao lich hen] | v [PENDING] (Cho xac nhan) /
[Admin [Benh nhan xac nhan] huy lich] /
[CONFIRMED] [CANCELLED] (Da xac nhan) (Da huy) | [Kham xong] | [COMPLETED] (Da hoan thanh)

Ghi chu: Lich khan cap (BOOK_APPOINTMENT_URGENT) duoc tao truc tiep voi trang thai CONFIRMED. `

Bieu do trang thai: Ket qua xet nghiem (MedicalResult)

[Admin tao ket qua] | v [PENDING] (Dang cho) | [Admin cap nhat] | v [READY] (San sang tra)

3.2.6. Biểu đồ lớp
Cac lop chinh trong he thong:

` +------------------+ +------------------+ +------------------+ | User | | Doctor | | Appointment | +------------------+ +------------------+ +------------------+ | - id: string | | - id: string | | - id: string | | - name: string | | - name: string | | - userId: string | | - email: string | | - title: string | | - doctorId: str | | - phone: string | | - specialtyId | | - doctorName | | - password: str | | - specialtyName | | - date: string | | - avatar: string | | - image: string | | - time: string | +------------------+ | - rating: number | | - reason: string | | + register() | | - experience | | - status: enum | | + login() | | - education[] | | - createdAt | | + findById() | | - bio: string | +------------------+ +------------------+ | - email: string | | + create() | +------------------+ | + findByUser() | | + findAll() | | + updateStatus() | | + findBySpec() | | + delete() | +------------------+ +------------------+

+------------------+ +------------------+ +------------------+ | Specialty | | MedicalResult | | ChatSession | +------------------+ +------------------+ +------------------+ | - id: string | | - patientName | | - userId: string | | - name: string | | - phone: string | | - title: string | | - icon: string | | - testName | | - messages[] | | - description | | - date: string | | - role: enum | | - detailedDesc | | - status: enum | | - content: str | | - services[] | | - resultUrl | | - timestamp | | - image: string | | - summary | | - createdAt | +------------------+ +------------------+ | - updatedAt | | + findAll() | | + findByPhone() | +------------------+ | + findById() | | + create() | | + findByUser() | +------------------+ +------------------+ | + addMessages() | +------------------+

+------------------+ +------------------+ | MedicalQA | | News | +------------------+ +------------------+ | - question: str | | - title: string | | - answer: string | | - date: string | +------------------+ | - excerpt: str | | + search() | | - content: str | | + textSearch() | | - image: string | +------------------+ | - category: str | | - author: string | +------------------+ `

Quan he giua cac lop:

User (1) --- (N) Appointment: Mot nguoi dung co nhieu lich hen.
Doctor (1) --- (N) Appointment: Mot bac si co nhieu lich hen.
Specialty (1) --- (N) Doctor: Mot chuyen khoa co nhieu bac si.
User (1) --- (N) ChatSession: Mot nguoi dung co nhieu phien chat.
ChatSession (1) --- (N) Message: Mot phien chat co nhieu tin nhan.
CHƯƠNG IV. XÂY DỰNG HỆ THỐNG
4.1. Xay dung co so du lieu
4.1.1. Thiet ke Schema MongoDB
He thong su dung MongoDB Atlas voi 8 collection chinh. Duoi day la mo ta chi tiet tung schema:

Collection: users json { "_id": "ObjectId", "name": "Nguyen Van A", "email": "nguyenvana@email.com", "phone": "0901234567", "password": "$...", "avatar": "/uploads/avatar.jpg", "createdAt": "2024-01-01T00:00:00Z", "updatedAt": "2024-01-01T00:00:00Z" }

Collection: doctors json { "_id": "ObjectId", "id": "uuid-v4", "name": "PGS.TS. Tran Thi B", "title": "Pho Giao su, Tien si", "specialtyId": "tim-mach", "specialtyName": "Tim mach", "image": "/uploads/doctor1.jpg", "rating": 4.8, "experience": "15 nam kinh nghiem", "education": ["DH Y Ha Noi", "Thac si tai Phap"], "bio": "Chuyen gia hang dau ve tim mach...", "email": "bsb@hospital.com", "password": "$..." }

Collection: appointments json { "_id": "ObjectId", "userId": "guest hoac user-id", "doctorId": "uuid-bac-si", "doctorName": "PGS.TS. Tran Thi B", "date": "2024-12-25", "time": "09:00", "reason": "Kham tim mach dinh ky", "status": "pending", "createdAt": "2024-12-20T08:00:00Z" }

Collection: specialties json { "_id": "ObjectId", "id": "tim-mach", "name": "Tim mach", "icon": "heart", "description": "Chuyen khoa dieu tri cac benh ve tim mach", "detailedDescription": "Mo ta chi tiet...", "services": [ { "name": "Sieu am tim", "description": "..." }, { "name": "Dien tam do", "description": "..." } ], "image": "/uploads/specialty-tim-mach.jpg" }

Collection: medicalresults json { "_id": "ObjectId", "patientName": "Nguyen Van A", "phone": "0901234567", "testName": "Xet nghiem mau toan bo", "date": "2024-12-20", "status": "ready", "resultUrl": "/uploads/result-001.pdf", "summary": "Ket qua binh thuong, cac chi so trong gioi han cho phep" }

Collection: medicalqas (Dataset RAG - 8.571 ban ghi) json { "_id": "ObjectId", "question": "Trieu chung cua benh tieu duong la gi?", "answer": "Benh tieu duong co cac trieu chung chinh: khat nuoc nhieu, di tieu nhieu lan..." } Index: text index tren truong question de ho tro full-text search.

Collection: chatsessions json { "_id": "ObjectId", "userId": "user-id", "title": "Hoi ve trieu chung dau dau", "messages": [ { "role": "user", "content": "Toi bi dau dau...", "timestamp": "..." }, { "role": "assistant", "content": "Dau dau co the do...", "timestamp": "..." } ], "createdAt": "2024-12-20T08:00:00Z", "updatedAt": "2024-12-20T08:05:00Z" }

Collection: news json { "_id": "ObjectId", "title": "Phuong phap phong ngua benh tim mach", "date": "2024-12-20", "excerpt": "Tom tat bai viet...", "content": "Noi dung day du...", "image": "/uploads/news1.jpg", "category": "Tim mach", "author": "BS. Nguyen Van C" }

4.1.2. Cau hinh ket noi MongoDB Atlas
He thong ket noi MongoDB Atlas thong qua Mongoose voi chuoi ket noi duoc luu trong bien moi truong .env:

MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital_db

Mongoose duoc cau hinh voi cac tuy chon:

useNewUrlParser: true - Su dung URL parser moi.
useUnifiedTopology: true - Su dung topology engine moi.
Connection pooling tu dong quan ly boi Mongoose.
4.1.3. Import dataset RAG
Bo du lieu 8.571 Q&A y te tieng Viet duoc luu tru trong file .parquet (medical_sft_crawl_vi_10k_v1_processed.parquet). Qua trinh import:

Doc file parquet bang thu vien parquetjs hoac Python pandas.
Xu ly du lieu: loc cac cap Q&A hop le, loai bo ban ghi trong.
Import hang loat vao MongoDB collection medicalqas.
Tao text index tren truong question de ho tro full-text search.
javascript // Tao text index db.medicalqas.createIndex({ question: "text" })

4.2. Xay dung giao dien va chuc nang he thong
4.2.1. Giao dien nguoi dung
Trang chu (Home)

Trang chu la diem tiep xuc dau tien cua nguoi dung voi he thong. Giao dien duoc thiet ke hien dai, chuyen nghiep voi:

Hero section: Banner lon voi tieu de "Cham soc suc khoe cua ban", nut "Dat lich kham ngay" va "Tim hieu them". Hieu ung animation Framer Motion khi scroll.
Chuyen khoa noi bat: Hien thi 6 chuyen khoa chinh voi icon, ten va mo ta ngan. Click de xem chi tiet.
Bac si tieu bieu: Hien thi cac bac si co rating cao nhat, voi anh, ten, chuyen khoa, danh gia sao.
Tin tuc y te: 3 bai viet moi nhat voi anh, tieu de, tom tat.
Thong ke: So luong bac si, chuyen khoa, benh nhan phuc vu.
ChatbotWidget: Nut chat noi (floating button) goc trai duoi, luon hien thi tren moi trang.
Trang danh sach bac si (/doctors)

Hien thi toan bo bac si voi the card: anh, ten, chuyen khoa, kinh nghiem, danh gia sao.
Bo loc theo chuyen khoa (dropdown).
Click vao the bac si de xem chi tiet.
Nut "Dat lich kham" tren moi the.
Trang chi tiet bac si (/doctors/:id)

Anh dai dien lon, ho ten, hoc ham/hoc vi.
Thong tin chi tiet: chuyen khoa, kinh nghiem, hoc van, tieu su.
Danh gia sao va so luot danh gia.
Nut "Dat lich kham" mo BookingModal.
Trang chuyen khoa (/specialties)

Hien thi cac chuyen khoa voi icon, ten, mo ta.
Click de xem chi tiet chuyen khoa.
Trang chi tiet chuyen khoa (/specialties/:id)

Mo ta chi tiet chuyen khoa.
Danh sach dich vu cua chuyen khoa.
Danh sach bac si thuoc chuyen khoa.
Nut "Dat lich kham" cho tung bac si.
Trang tin tuc (/news)

Danh sach bai viet y te voi anh, tieu de, ngay, tom tat.
Click de xem noi dung day du.
Trang lich hen cua toi (/my-appointments)

Hien thi danh sach lich hen cua nguoi dung dang dang nhap.
Thong tin: bac si, ngay gio, ly do, trang thai (badge mau sac).
Nut "Huy lich" cho cac lich dang cho xac nhan.
Phan loai theo trang thai.
Trang tra cuu ket qua (/results)

Form nhap so dien thoai.
Hien thi danh sach ket qua xet nghiem.
Thong tin: ten xet nghiem, ngay, trang thai, tom tat.
Trang dang nhap/dang ky (/login, /register)

Form dang nhap: email + mat khau.
Form dang ky: ho ten, email, SĐT, mat khau, xac nhan mat khau.
Validation phia client (React state).
Chuyen huong sau khi dang nhap thanh cong.
ChatbotWidget

Day la component quan trong nhat, luon hien thi tren moi trang (tru trang admin):

Floating button: Goc trai duoi, icon MessageCircle, mau xanh blue-600.
Chat window: Khi mo, hien thi cua so chat 560px chieu cao, 384px chieu rong.
Header: Gradient xanh, icon Bot, ten "Tro ly y te AI", "Powered by Groq".
Messages area: Hien thi lich su tin nhan, phan biet tin nhan user (phai, xanh) va bot (trai, trang).
Typing indicator: 3 dot nhay khi bot dang xu ly.
Quick suggestions: 6 goi y nhanh khi chua co tin nhan.
Input area: O nhap text + nut Send.
Markdown rendering: Ho tro bold, bullet points trong tin nhan bot.
4.2.2. Giao dien va cac chuc nang quan tri
Admin Layout (/admin)

Giao dien admin co sidebar navigation voi cac muc:

Dashboard (tong quan)
Lich hen
Bac si
Chuyen khoa
Tin tuc
Ket qua xet nghiem
Admin Dashboard (/admin)

The thong ke: Tong lich hen, lich cho xac nhan, bac si, chuyen khoa.
Bang lich hen moi nhat (5 lich gan nhat).
Trang thai hien thi bang badge mau sac (pending=vang, confirmed=xanh, cancelled=do, completed=xam).
Admin Lich hen (/admin/appointments)

Bang du lieu day du: STT, benh nhan, bac si, ngay gio, ly do, trang thai, hanh dong.
Dropdown cap nhat trang thai cho tung lich hen.
Nut xoa lich hen.
Loc theo trang thai.
Admin Bac si (/admin/doctors)

Danh sach bac si voi anh, ten, chuyen khoa, danh gia.
Nut "Them bac si moi": mo form them moi.
Form them/sua: nhap day du thong tin, upload anh (Multer).
Nut sua, xoa tung bac si.
Admin Chuyen khoa (/admin/specialties)

Danh sach chuyen khoa voi icon, ten, mo ta.
CRUD chuyen khoa: them, sua, xoa.
Quan ly danh sach dich vu cua tung chuyen khoa.
Admin Tin tuc (/admin/news)

Danh sach bai viet voi tieu de, ngay, tac gia, danh muc.
Them bai viet moi: nhap tieu de, noi dung (rich text), upload anh.
Sua, xoa bai viet.
Admin Ket qua xet nghiem (/admin/results)

Danh sach ket qua xet nghiem voi ten benh nhan, SĐT, ten xet nghiem, ngay, trang thai.
Them ket qua moi: nhap thong tin, upload file PDF.
Cap nhat trang thai (pending → ready).
Xoa ket qua.
Doctor Portal (/doctor)

Cong thong tin danh rieng cho bac si:

Dang nhap bang email/mat khau bac si.
Xem danh sach lich hen trong ngay.
Cap nhat trang thai lich hen (xac nhan, hoan thanh).
Xem thong tin ca nhan.
KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN
Ket qua dat duoc
Sau qua trinh nghien cuu, phan tich, thiet ke va xay dung, de tai da dat duoc cac ket qua sau:

Ve san pham phan mem:

He thong website quan ly benh vien da duoc xay dung hoan chinh voi day du cac chuc nang theo yeu cau. Frontend React 19 + TypeScript + TailwindCSS cung cap giao dien hien dai, responsive, trai nghiem nguoi dung tot. Backend Node.js + Express + TypeScript cung cap RESTful API on dinh, bao mat voi JWT. Co so du lieu MongoDB Atlas luu tru du lieu hieu qua voi 8 collection chinh.

Chatbot AI la thanh tuu noi bat nhat cua de tai. Kien truc pipeline 5 buoc (Router → Fetch Data → RAG → BioGPT → Answer) cho phep chatbot xu ly da dang cac loai yeu cau: tu van suc khoe, dat lich kham thuong, dat lich khan cap, tra cuu ket qua xet nghiem. Viec tich hop RAG voi 8.571 Q&A y te tieng Viet giup chatbot tra loi chinh xac hon, giam thieu hallucination. BioGPT cung cap kha nang du doan benh tu trieu chung, trong khi gTTS dem lai trai nghiem nghe doc phan hoi bang giong noi tieng Viet.

Ve ket qua hoc thuat:

De tai da xay dung duoc bo tai lieu phan tich thiet ke day du voi cac bieu do UML (Use Case, Activity, Sequence, State, Class). Kien truc he thong duoc mo ta ro rang, co the lam tai lieu tham khao cho cac du an tuong tu. Mo hinh chatbot 5 buoc co the tai su dung cho cac ung dung AI trong linh vuc khac.

Cac chuc nang chinh da hoan thanh:

STT	Chuc nang	Trang thai
1	Chatbot AI tu van suc khoe 24/7 (RAG)	Hoan thanh
2	Dat lich kham qua chatbot (tu dong extract thong tin)	Hoan thanh
3	Dat lich khan cap qua chatbot (tu dong chon bac si)	Hoan thanh
4	Dat lich kham qua form (BookingModal)	Hoan thanh
5	Quan ly lich hen benh nhan (xem, huy)	Hoan thanh
6	Du doan benh tu trieu chung (BioGPT)	Hoan thanh
7	Text-to-Speech doc phan hoi chatbot (gTTS)	Hoan thanh
8	Luu lich su chat theo session	Hoan thanh
9	Tim kiem bac si theo chuyen khoa	Hoan thanh
10	Tra cuu ket qua xet nghiem qua chatbot	Hoan thanh
11	Trang bac si, chuyen khoa, tin tuc y te	Hoan thanh
12	Cong bac si (DoctorPortal)	Hoan thanh
13	Admin: quan ly lich hen, bac si, chuyen khoa	Hoan thanh
14	Admin: quan ly tin tuc, ket qua xet nghiem	Hoan thanh
15	Admin: dashboard thong ke	Hoan thanh
16	Xac thuc JWT, phan quyen nguoi dung	Hoan thanh
Han che
Mac du dat duoc nhieu ket qua tich cuc, he thong van con mot so han che can khac phuc:

Han che ve chuc nang:

Chua co chuc nang thanh toan truc tuyen (dat coc lich kham).
Chua tich hop thong bao qua email/SMS khi lich hen duoc xac nhan.
Chua co chuc nang danh gia bac si sau khi kham.
Chua ho tro quan ly ho so benh an dien tu (EMR) day du.
Chua co chuc nang video call tu van truc tuyen.
Han che ve AI:

Dataset RAG 8.571 Q&A chua bao phu het cac linh vuc y te chuyen sau.
BioGPT chi ho tro tieng Anh, can buoc dich trung gian (co the mat do chinh xac).
BioGPT chay tren CPU, toc do xu ly cham (~10-30 giay), anh huong trai nghiem nguoi dung.
Chatbot chua co kha nang hoc tu phan hoi cua nguoi dung (online learning).
Chua co co che danh gia chat luong cau tra loi chatbot.
Han che ve ky thuat:

Chua co co che cache de giam tai cho Groq API (rate limit 30 req/min).
Chua trien khai HTTPS cho cac microservice noi bo.
Chua co load balancing cho truong hop nhieu nguoi dung dong thoi.
Chua co he thong monitoring va alerting day du.
Huong phat trien
De nang cao chat luong va mo rong he thong, cac huong phat trien trong tuong lai bao gom:

Nang cao AI Chatbot:

Mo rong dataset RAG len 50.000+ Q&A y te tieng Viet, bao phu nhieu chuyen khoa hon.
Trien khai vector search (embedding-based RAG) thay the keyword search de tang do chinh xac.
Tich hop mo hinh embedding tieng Viet (PhoBERT, VinAI) de cai thien chat luong RAG.
Nang cap len LLaMA 3.1-70b hoac GPT-4 de tang chat luong tra loi.
Trien khai BioGPT tren GPU de tang toc do xu ly.
Them kha nang nhan dien hinh anh trieu chung (multimodal AI).
Mo rong chuc nang:

Tich hop thanh toan truc tuyen (VNPay, MoMo) de dat coc lich kham.
Gui thong bao email/SMS tu dong (SendGrid, Twilio).
Xay dung ung dung mobile (React Native) cho iOS va Android.
Tich hop voi he thong HIS (Hospital Information System) hien co.
Them chuc nang video call tu van truc tuyen (WebRTC).
Xay dung he thong danh gia bac si va phan hoi benh nhan.
Nang cao ky thuat:

Chuyen sang kien truc microservices de tang kha nang mo rong.
Trien khai Redis cache de giam tai cho database va Groq API.
Ap dung CI/CD pipeline (GitHub Actions, Docker) de tu dong hoa qua trinh deploy.
Trien khai tren cloud (AWS, GCP) voi auto-scaling.
Them he thong monitoring (Prometheus, Grafana) va logging (ELK Stack).
Trien khai HTTPS va cac bien phap bao mat nang cao.
Ket luan
De tai "Phan tich va thiet ke website quan ly benh vien tich hop chatbot dat lich kham" da duoc thuc hien thanh cong, xay dung duoc mot he thong phan mem hoan chinh, co gia tri thuc tien cao. He thong khong chi giai quyet bai toan quan ly benh vien co ban ma con tich hop cac cong nghe AI tien tien nhat hien nay (Groq LLM, RAG, BioGPT, gTTS) de cung cap trai nghiem tu van suc khoe thong minh, dat lich kham tu dong va tra cuu ket qua xet nghiem tien loi.

Kien truc chatbot 5 buoc (Router → Fetch Data → RAG → BioGPT → Answer) la dong gop ky thuat chinh cua de tai, the hien su ket hop sang tao giua cac cong nghe AI de giai quyet bai toan thuc te trong linh vuc y te. Mo hinh nay co the tai su dung va mo rong cho cac ung dung AI trong nhieu linh vuc khac.

Qua qua trinh thuc hien de tai, nhom da tich luy duoc nhieu kinh nghiem quy bau ve phat trien web hien dai (React, Node.js, MongoDB), tich hop AI (LLM, RAG, BioGPT), xu ly ngon ngu tu nhien tieng Viet va thiet ke he thong phan tan. Day la nen tang vung chac cho viec phat trien cac du an phan mem phuc tap hon trong tuong lai.

TÀI LIỆU THAM KHẢO
[1] Meta AI. (2024). LLaMA 3.1: Open Foundation and Fine-Tuned Chat Models. Meta AI Research. https://ai.meta.com/blog/meta-llama-3-1/

[2] Groq Inc. (2024). Groq API Documentation. https://console.groq.com/docs/

[3] Lewis, P., Perez, E., Piktus, A., et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. Advances in Neural Information Processing Systems (NeurIPS 2020).

[4] Luo, R., Sun, L., Xia, Y., et al. (2022). BioGPT: Generative Pre-trained Transformer for Biomedical Text Generation and Mining. Briefings in Bioinformatics, 23(6). https://doi.org/10.1093/bib/bbac409

[5] MongoDB Inc. (2024). MongoDB Atlas Documentation. https://www.mongodb.com/docs/atlas/

[6] React Team. (2024). React 19 Documentation. https://react.dev/

[7] OpenJS Foundation. (2024). Node.js Documentation. https://nodejs.org/docs/

[8] Mongoose. (2024). Mongoose ODM Documentation. https://mongoosejs.com/docs/

[9] Tailwind Labs. (2024). Tailwind CSS Documentation. https://tailwindcss.com/docs/

[10] Hugging Face. (2024). Transformers Library Documentation. https://huggingface.co/docs/transformers/

[11] Google. (2024). gTTS (Google Text-to-Speech) Documentation. https://gtts.readthedocs.io/

[12] Vite. (2024). Vite Build Tool Documentation. https://vitejs.dev/guide/

[13] Framer. (2024). Framer Motion Documentation. https://www.framer.com/motion/

[14] Auth0. (2024). JSON Web Tokens Introduction. https://jwt.io/introduction/

[15] Nguyen, D. Q., Nguyen, A. T. (2020). PhoBERT: Pre-trained language models for Vietnamese. Findings of EMNLP 2020.

[16] Bo Y te Viet Nam. (2023). Bao cao tong ket cong tac y te nam 2023. Nha xuat ban Y hoc.

[17] Sommerville, I. (2016). Software Engineering (10th ed.). Pearson Education.

[18] Fowler, M. (2018). Refactoring: Improving the Design of Existing Code (2nd ed.). Addison-Wesley.

[19] Richardson, C. (2018). Microservices Patterns. Manning Publications.

[20] Chacon, S., Straub, B. (2014). Pro Git (2nd ed.). Apress. https://git-scm.com/book/

Bao cao duoc hoan thanh vao thang 12 nam 2024.

Sinh vien thuc hien: ...

Giao vien huong dan: ...