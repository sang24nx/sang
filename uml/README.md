# PlantUML Diagrams - Chatbot Đặt Lịch Khám Bệnh Viện

## Cấu trúc thư mục

```
uml/
├── usecase/
│   ├── 00_usecase_tong_quan.puml         ← Tổng quan toàn hệ thống
│   ├── patient/
│   │   ├── UC_patient_xac_thuc.puml      ← Đăng ký, đăng nhập, hồ sơ
│   │   ├── UC_patient_xem_thong_tin.puml ← Bác sĩ, chuyên khoa, tin tức, bản đồ
│   │   └── UC_patient_lich_hen.puml      ← Đặt lịch, xem/hủy lịch, tra cứu XN
│   ├── chatbot/
│   │   ├── UC_chatbot_nhap_lieu.puml     ← Text, giọng nói, gợi ý nhanh
│   │   ├── UC_chatbot_tu_van_ai.puml     ← RAG+BioGPT, gợi ý bác sĩ, đặt lịch
│   │   └── UC_chatbot_session.puml       ← Quản lý session, lịch sử chat
│   ├── doctor/
│   │   ├── UC_doctor_lich_hen.puml       ← Xem/xác nhận/hủy/hoàn thành lịch
│   │   └── UC_doctor_ho_so.puml          ← Đăng nhập, xem/sửa hồ sơ
│   └── admin/
│       ├── UC_admin_bac_si.puml          ← CRUD bác sĩ, tạo tài khoản
│       ├── UC_admin_lich_hen.puml        ← Xem/lọc/cập nhật lịch hẹn
│       ├── UC_admin_chuyen_khoa.puml     ← CRUD chuyên khoa & dịch vụ
│       ├── UC_admin_tin_tuc.puml         ← CRUD bài viết tin tức
│       ├── UC_admin_ket_qua_xn.puml      ← CRUD kết quả xét nghiệm
│       └── UC_admin_thong_ke.puml        ← Dashboard thống kê
│
├── class/
│   ├── 02_class_android.puml             ← Android: AppSession, Models, Retrofit
│   └── 02_class_backend.puml             ← Backend: Schemas, Controllers
│
├── sequence/
│   ├── 03_sequence_booking_form.puml         ← Đặt lịch qua Form
│   ├── 03_sequence_booking_chatbot.puml      ← Đặt lịch thường qua Chatbot
│   ├── 03_sequence_booking_urgent.puml       ← Đặt lịch KHẨN CẤP
│   ├── 04_sequence_chatbot_rag.puml          ← Tư vấn: RAG + BioGPT
│   ├── 04_sequence_chatbot_doctor.puml       ← Gợi ý bác sĩ
│   ├── 05_sequence_login.puml                ← Đăng nhập 3 role
│   ├── 05_sequence_register.puml             ← Đăng ký tài khoản
│   ├── 11_sequence_voice_input.puml          ← Nhận diện giọng nói
│   ├── 11_sequence_tts.puml                  ← Phát âm thanh TTS
│   ├── 12_sequence_admin_doctor.puml         ← Admin tạo bác sĩ
│   ├── 12_sequence_admin_appointment.puml    ← Admin cập nhật lịch hẹn
│   ├── 13_sequence_results_lookup.puml       ← Tra cứu kết quả XN
│   └── 14_sequence_reminder.puml             ← WorkManager nhắc lịch
│
├── active/
│   ├── 06_activity_booking.puml          ← Quy trình đặt lịch
│   ├── 06_activity_chatbot.puml          ← Xử lý Chatbot AI
│   └── 06_activity_login.puml            ← Đăng nhập & phân quyền
│
├── component/
│   └── 07_component.puml                 ← Kiến trúc tổng thể
│
├── er/
│   └── 08_er_diagram.puml                ← MongoDB Collections
│
├── state/
│   ├── 09_state_appointment.puml         ← Vòng đời lịch hẹn
│   └── 09_state_chat_session.puml        ← Vòng đời phiên chat
│
└── deployment/
    └── 10_deployment.puml                ← Môi trường triển khai
```

## Mô tả chi tiết

### Use Case — Tổng quan (1 file)
| File | Mô tả |
|------|-------|
| `00_usecase_tong_quan.puml` | Toàn bộ actor + nhóm chức năng, nhìn tổng thể hệ thống |

### Use Case — Bệnh nhân (3 file)
| File | Mô tả |
|------|-------|
| `patient/UC_patient_xac_thuc.puml` | Đăng ký, đăng nhập, sửa hồ sơ, đăng xuất |
| `patient/UC_patient_xem_thong_tin.puml` | Xem bác sĩ, chuyên khoa, tin tức, bản đồ |
| `patient/UC_patient_lich_hen.puml` | Đặt lịch form, xem/hủy lịch, tra cứu kết quả XN |

### Use Case — Chatbot AI (3 file)
| File | Mô tả |
|------|-------|
| `chatbot/UC_chatbot_nhap_lieu.puml` | Nhập text, nhận diện giọng nói vi-VN, gợi ý nhanh |
| `chatbot/UC_chatbot_tu_van_ai.puml` | Tư vấn RAG+BioGPT, gợi ý bác sĩ, đặt lịch thường & khẩn cấp |
| `chatbot/UC_chatbot_session.puml` | Quản lý session, xem lịch sử, tạo/xóa cuộc trò chuyện |

### Use Case — Bác sĩ (2 file)
| File | Mô tả |
|------|-------|
| `doctor/UC_doctor_lich_hen.puml` | Xem, xác nhận, hủy, hoàn thành lịch hẹn, nhập kết quả XN |
| `doctor/UC_doctor_ho_so.puml` | Đăng nhập, xem/sửa hồ sơ cá nhân |

### Use Case — Admin (6 file)
| File | Mô tả |
|------|-------|
| `admin/UC_admin_bac_si.puml` | CRUD bác sĩ, upload ảnh, tạo tài khoản đăng nhập |
| `admin/UC_admin_lich_hen.puml` | Xem, lọc, xác nhận, hủy, hoàn thành, xóa lịch hẹn |
| `admin/UC_admin_chuyen_khoa.puml` | CRUD chuyên khoa, quản lý danh sách dịch vụ |
| `admin/UC_admin_tin_tuc.puml` | CRUD bài viết, upload ảnh bìa, chọn danh mục |
| `admin/UC_admin_ket_qua_xn.puml` | CRUD kết quả XN, upload PDF, cập nhật trạng thái |
| `admin/UC_admin_thong_ke.puml` | Dashboard: tổng số lịch hẹn, bác sĩ, chuyên khoa |

### Sequence Diagrams (13 file)
| File | Mô tả |
|------|-------|
| `03_sequence_booking_form.puml` | Đặt lịch qua BookingDialog |
| `03_sequence_booking_chatbot.puml` | Chatbot thu thập thông tin → tạo lịch pending |
| `03_sequence_booking_urgent.puml` | Triệu chứng nguy hiểm → tự chọn bác sĩ → confirmed ngay |
| `04_sequence_chatbot_rag.puml` | RAG search 8571 Q&A + BioGPT + gTTS audio |
| `04_sequence_chatbot_doctor.puml` | Gợi ý bác sĩ theo chuyên khoa từ DB |
| `05_sequence_login.puml` | Unified login: Admin / Doctor / Patient |
| `05_sequence_register.puml` | Đăng ký bệnh nhân mới |
| `11_sequence_voice_input.puml` | SpeechRecognizer vi-VN → tự động gửi |
| `11_sequence_tts.puml` | gTTS → base64 → MediaPlayer x2 speed |
| `12_sequence_admin_doctor.puml` | Upload ảnh + tạo tài khoản bác sĩ |
| `12_sequence_admin_appointment.puml` | Cập nhật trạng thái lịch hẹn |
| `13_sequence_results_lookup.puml` | Tra cứu XN qua form và qua chatbot |
| `14_sequence_reminder.puml` | WorkManager 30 phút → nhắc trước 1 tiếng |

### Activity Diagrams (3 file)
| File | Mô tả |
|------|-------|
| `06_activity_booking.puml` | Swimlane: Bệnh nhân / Groq AI / Hệ thống / Bác sĩ |
| `06_activity_chatbot.puml` | Intent routing → RAG/BioGPT → TTS → lưu session |
| `06_activity_login.puml` | Đọc SharedPreferences → phân quyền 3 role |

### State Diagrams (2 file)
| File | Mô tả |
|------|-------|
| `09_state_appointment.puml` | pending → confirmed → completed / cancelled |
| `09_state_chat_session.puml` | Mới → Active → Processing → Speaking |

## Cách xem

### VS Code
Cài extension **PlantUML** (jebbs.plantuml) → `Alt+D` để preview

### Online
- [PlantUML Online](https://www.plantuml.com/plantuml/uml/)
- [PlantText](https://www.planttext.com/)

### Generate PNG/SVG
```bash
java -jar plantuml.jar **/*.puml
```
