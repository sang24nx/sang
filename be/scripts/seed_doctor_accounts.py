"""
Thêm email/password cho các bác sĩ hiện có trong DB.
"""
from pymongo import MongoClient

MONGODB_URI = "mongodb+srv://sang24nx_db_user:1QaTZQnPwaUKcRBn@cluster0.p8zwarw.mongodb.net/hospital_db"

DOCTOR_ACCOUNTS = [
    {"id": "dr-nguyen-van-a",    "email": "nguyenvana@hospital.com",   "password": "doctor123"},
    {"id": "dr-le-thi-bich",     "email": "lethibich@hospital.com",    "password": "doctor123"},
    {"id": "dr-tran-van-cuong",  "email": "tranvancuong@hospital.com", "password": "doctor123"},
    {"id": "dr-pham-thi-dung",   "email": "phamthidung@hospital.com",  "password": "doctor123"},
    {"id": "dr-hoang-minh-duc",  "email": "hoangminhduc@hospital.com", "password": "doctor123"},
    {"id": "dr-nguyen-thi-em",   "email": "nguyenthiem@hospital.com",  "password": "doctor123"},
    {"id": "dr-vo-thanh-phong",  "email": "vothanhphong@hospital.com", "password": "doctor123"},
    {"id": "dr-bui-thi-giang",   "email": "buithigiang@hospital.com",  "password": "doctor123"},
]

client = MongoClient(MONGODB_URI)
db = client['hospital_db']
col = db['doctors']

for acc in DOCTOR_ACCOUNTS:
    result = col.update_one(
        {"id": acc["id"]},
        {"$set": {"email": acc["email"], "password": acc["password"]}}
    )
    status = "✅" if result.modified_count > 0 else "⚠️  (không tìm thấy)"
    print(f"{status} {acc['id']} → {acc['email']}")

client.close()
print("\nHoàn thành!")
