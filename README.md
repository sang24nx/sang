# 🏥 Hệ Thống Quản Lý Bệnh Viện

Ứng dụng web quản lý bệnh viện toàn diện, hỗ trợ đặt lịch khám, tra cứu kết quả, chatbot AI tư vấn sức khỏe và cổng thông tin cho bác sĩ & quản trị viên.

---

## 📋 Mục Lục

- [Tính Năng](#-tính-năng)
- [Kiến Trúc Hệ Thống](#-kiến-trúc-hệ-thống)
- [Công Nghệ Sử Dụng](#-công-nghệ-sử-dụng)
- [Cấu Trúc Dự Án](#-cấu-trúc-dự-án)
- [Cài Đặt & Chạy](#-cài-đặt--chạy)
- [API Endpoints](#-api-endpoints)
- [Biến Môi Trường](#-biến-môi-trường)
- [Sơ Đồ UML](#-sơ-đồ-uml)

---

## ✨ Tính Năng

### Dành cho Bệnh Nhân
- **Đặt lịch khám** — chọn chuyên khoa, bác sĩ, ngày giờ phù hợp
- **Tra cứu kết quả** — xem kết quả xét nghiệm và chẩn đoán
- **Lịch hẹn của tôi** — quản lý, theo dõi trạng thái lịch hẹn
- **Chatbot AI** — tư vấn sức khỏe 24/7 bằng tiếng Việt (Groq LLM)
- **Dự đoán bệnh** — nhập triệu chứng, AI gợi ý chẩn đoán (BioGPT)
- **Text-to-Speech** — đọc nội dung tư vấn bằng giọng nói (gTTS)
- **Tin tức y tế** — cập nhật thông tin sức khỏe mới nhất
- **FAQ** — câu hỏi thường gặp

### Dành cho Bác Sĩ
- **Cổng bác sĩ** — xem danh sách lịch hẹn được phân công
- **Cập nhật kết quả** — nhập kết quả khám, chẩn đoán cho bệnh nhân

### Dành cho Quản Trị Viên
- **Dashboard** — thống kê tổng quan hệ thống
- **Quản lý lịch hẹn** — duyệt, hủy, cập nhật trạng thái
- **Quản lý bác sĩ** — thêm, sửa, xóa thông tin bác sĩ
- **Quản lý chuyên khoa** — quản lý danh mục chuyên khoa
- **Quản lý tin tức** — đăng và chỉnh sửa bài viết y tế
- **Quản lý kết quả** — xem và quản lý kết quả xét nghiệm

---

## 🏗 Kiến Trúc Hệ Thống

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                      │
│              React 19 + Vite + TailwindCSS               │
│                    Port: 3000                            │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS/HTTP
┌──────────────────────▼──────────────────────────────────┐
│               BACKEND API (Express + TypeScript)         │
│                  HTTP: 5000 | HTTPS: 5443                │
│                  MongoDB (Mongoose)                      │
└──────┬───────────────┬──────────────────┬───────────────┘
       │               │                  │
┌──────▼──────┐ ┌──────▼──────┐ ┌────────▼────────┐
│  Groq API   │ │ BioGPT Svc  │ │   gTTS Service  │
│  (Chatbot)  │ │  Port: 5600 │ │   Port: 5700    │
│  Cloud LLM  │ │  Python/CPU │ │  Python/gTTS    │
└─────────────┘ └─────────────┘ └─────────────────┘
```

---

## 🛠 Công Nghệ Sử Dụng

### Frontend
| Công nghệ | Phiên bản | Mục đích |
|-----------|-----------|----------|
| React | 19.0 | UI framework |
| TypeScript | 5.8 | Type safety |
| Vite | 6.2 | Build tool |
| TailwindCSS | 4.1 | Styling |
| React Router DOM | 7.13 | Routing |
| Framer Motion | 12 | Animations |
| Lucide React | 0.546 | Icons |
| Google GenAI | 1.29 | AI integration |

### Backend
| Công nghệ | Phiên bản | Mục đích |
|-----------|-----------|----------|
| Node.js | ≥18 | Runtime |
| Express | 4.21 | Web framework |
| TypeScript | 5.8 | Type safety |
| Mongoose | 9.3 | MongoDB ODM |
| Groq SDK | 1.1 | LLM chatbot |
| Multer | 2.1 | File upload |
| UUID | 9.0 | ID generation |

### AI / ML Services
| Service | Công nghệ | Mục đích |
|---------|-----------|----------|
| Chatbot | Groq (LLaMA) | Tư vấn sức khỏe tiếng Việt |
| Dự đoán bệnh | BioGPT (Microsoft) | Phân tích triệu chứng |
| Text-to-Speech | gTTS (Python) | Đọc nội dung tư vấn |

### Database
- **MongoDB Atlas** — lưu trữ dữ liệu người dùng, bác sĩ, lịch hẹn, kết quả

---

## 📁 Cấu Trúc Dự Án

```
quản lý bệnh viện/
├── fe/                          # Frontend (React + Vite)
│   └── src/
│       ├── pages/               # Các trang
│       │   ├── Home.tsx
│       │   ├── About.tsx
│       │   ├── DoctorsPage.tsx
│       │   ├── SpecialtiesPage.tsx
│       │   ├── NewsPage.tsx
│       │   ├── ContactPage.tsx
│       │   ├── ResultsLookupPage.tsx
│       │   ├── MyAppointmentsPage.tsx
│       │   ├── FAQPage.tsx
│       │   ├── AuthPage.tsx
│       │   ├── admin/           # Trang quản trị
│       │   └── doctor/          # Cổng bác sĩ
│       ├── components/          # Components dùng chung
│       │   ├── Header.tsx
│       │   ├── Footer.tsx
│       │   ├── BookingModal.tsx
│       │   └── ChatbotWidget.tsx
│       ├── services/            # API service calls
│       ├── types.ts             # TypeScript types
│       └── constants.ts         # Hằng số
│
├── be/                          # Backend (Express + TypeScript)
│   └── src/
│       ├── models/              # Mongoose models
│       │   ├── UserModel.ts
│       │   ├── DoctorModel.ts
│       │   ├── AppointmentModel.ts
│       │   ├── SpecialtyModel.ts
│       │   ├── NewsModel.ts
│       │   ├── MedicalResultModel.ts
│       │   └── MedicalQAModel.ts
│       ├── routes/              # API routes
│       │   ├── userRoutes.ts
│       │   ├── doctorRoutes.ts
│       │   ├── appointmentRoutes.ts
│       │   ├── specialtyRoutes.ts
│       │   ├── newsRoutes.ts
│       │   ├── medicalResultRoutes.ts
│       │   ├── adminRoutes.ts
│       │   ├── groqChatRoutes.ts
│       │   └── uploadRoutes.ts
│       ├── controllers/         # Business logic
│       ├── config/              # DB config, seed data
│       ├── app.ts               # Express app setup
│       └── server.ts            # HTTP/HTTPS server
│
├── biogpt_service/              # AI microservice (Python)
│   └── server.py                # BioGPT prediction server (port 5600)
│
└── uml/                         # Tài liệu UML
    ├── usecase/
    ├── class/
    ├── sequence/
    ├── active/
    ├── component/
    ├── deployment/
    ├── er/
    └── state/
```

---

## 🚀 Cài Đặt & Chạy

### Yêu Cầu
- Node.js ≥ 18
- Python ≥ 3.9
- MongoDB Atlas account (hoặc MongoDB local)

### 1. Clone & Cài Đặt

```bash
# Cài dependencies backend
cd be
npm install

# Cài dependencies frontend
cd ../fe
npm install
```

### 2. Cấu Hình Môi Trường

Tạo file `be/.env`:
```env
PORT=5000
HTTPS_PORT=5443
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
MONGODB_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
```

Tạo file `fe/.env`:
```env
VITE_API_URL=http://localhost:5000
```

### 3. Chạy Backend

```bash
cd be
npm run dev
# Server HTTP:  http://localhost:5000
# Server HTTPS: https://localhost:5443
```

### 4. Chạy Frontend

```bash
cd fe
npm run dev
# App: http://localhost:3000
```

### 5. Chạy BioGPT Service (tùy chọn)

```bash
pip install transformers torch
cd biogpt_service
python server.py
# Service: http://localhost:5600
```

### 6. Chạy TTS Service (tùy chọn)

```bash
pip install gtts flask
# Chạy TTS service tại port 5700
```

### 7. Seed Dữ Liệu Mẫu

```bash
cd be
npm run seed
# hoặc
python scripts/seed_doctor_accounts.py
```

---

## 📡 API Endpoints

### Auth & Users
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/users/register` | Đăng ký tài khoản |
| POST | `/api/users/login` | Đăng nhập |
| GET | `/api/users/profile` | Xem thông tin cá nhân |

### Chuyên Khoa
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/specialties` | Danh sách chuyên khoa |
| GET | `/api/specialties/:id` | Chi tiết chuyên khoa |

### Bác Sĩ
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/doctors` | Danh sách bác sĩ |
| GET | `/api/doctors/:id` | Chi tiết bác sĩ |

### Lịch Hẹn
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/appointments` | Đặt lịch khám |
| GET | `/api/appointments` | Danh sách lịch hẹn |
| PUT | `/api/appointments/:id` | Cập nhật lịch hẹn |
| DELETE | `/api/appointments/:id` | Hủy lịch hẹn |

### Kết Quả Y Tế
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/medical-results` | Tra cứu kết quả |
| POST | `/api/medical-results` | Thêm kết quả |

### Tin Tức
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/news` | Danh sách tin tức |
| GET | `/api/news/:id` | Chi tiết bài viết |

### AI & Chatbot
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/groq/chat` | Chat với AI tư vấn sức khỏe |
| POST | `/api/tts` | Chuyển văn bản thành giọng nói |

### Admin
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/admin/stats` | Thống kê tổng quan |
| * | `/api/admin/*` | Quản lý toàn bộ hệ thống |

### Health Check
```
GET /api/health
```

---

## 🔐 Biến Môi Trường

| Biến | Mô tả | Ví dụ |
|------|-------|-------|
| `PORT` | Cổng HTTP backend | `5000` |
| `HTTPS_PORT` | Cổng HTTPS backend | `5443` |
| `NODE_ENV` | Môi trường chạy | `development` |
| `FRONTEND_URL` | URL frontend (CORS) | `http://localhost:3000` |
| `MONGODB_URI` | Chuỗi kết nối MongoDB | `mongodb+srv://...` |
| `GROQ_API_KEY` | API key Groq (chatbot) | `gsk_...` |

---

## 📐 Sơ Đồ UML

Tài liệu thiết kế hệ thống nằm trong thư mục `uml/`:

| Sơ đồ | File |
|-------|------|
| Use Case | `uml/usecase/01_usecase.puml` |
| Class Diagram | `uml/class/02_class_diagram.puml` |
| Sequence — Đặt lịch | `uml/sequence/03_sequence_booking.puml` |
| Sequence — Chatbot | `uml/sequence/04_sequence_chatbot.puml` |
| Sequence — Auth | `uml/sequence/05_sequence_auth.puml` |
| Activity — Booking | `uml/active/06_activity_booking.puml` |
| Component | `uml/component/07_component.puml` |
| ER Diagram | `uml/er/08_er_diagram.puml` |
| State — Appointment | `uml/state/09_state_appointment.puml` |
| Deployment | `uml/deployment/10_deployment.puml` |
| Sequence — Voice | `uml/sequence/11_sequence_voice.puml` |
| Sequence — Admin | `uml/sequence/12_sequence_admin.puml` |

---

## 👥 Phân Quyền

| Role | Quyền truy cập |
|------|---------------|
| `patient` | Đặt lịch, xem kết quả, chat AI, xem tin tức |
| `doctor` | Xem lịch hẹn được phân công, cập nhật kết quả |
| `admin` | Toàn quyền quản lý hệ thống |

---

## 📞 Liên Hệ

Dự án được phát triển phục vụ mục đích học tập và nghiên cứu hệ thống quản lý bệnh viện.
