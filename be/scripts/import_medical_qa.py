"""
Import medical Q&A data from parquet file into MongoDB.
Run: python be/scripts/import_medical_qa.py
"""
import pandas as pd
from pymongo import MongoClient, TEXT
import sys

MONGODB_URI = "mongodb+srv://sang24nx_db_user:1QaTZQnPwaUKcRBn@cluster0.p8zwarw.mongodb.net/hospital_db"
PARQUET_PATH = "medical_sft_crawl_vi_10k_v1_processed.parquet"
BATCH_SIZE = 500

def main():
    print("📖 Đọc file parquet...")
    df = pd.read_parquet(PARQUET_PATH)
    print(f"   Tổng số dòng: {len(df)}")

    # Lọc bỏ dòng rỗng
    df = df[df['user_query'].notna() & df['assistant_response'].notna()]
    df = df[df['user_query'].str.strip() != '']
    df = df[df['assistant_response'].str.strip() != '']
    print(f"   Sau khi lọc: {len(df)} dòng hợp lệ")

    print("🔌 Kết nối MongoDB Atlas...")
    client = MongoClient(MONGODB_URI)
    db = client['hospital_db']
    collection = db['medicalqas']

    # Xóa dữ liệu cũ nếu có
    existing = collection.count_documents({})
    if existing > 0:
        print(f"   Xóa {existing} bản ghi cũ...")
        collection.delete_many({})

    # Tạo text index
    print("📑 Tạo text index...")
    try:
        collection.drop_indexes()
    except:
        pass
    collection.create_index([("question", TEXT)], default_language="none")

    # Import theo batch
    print("⬆️  Import dữ liệu...")
    docs = []
    for _, row in df.iterrows():
        docs.append({
            "question": row['user_query'].strip(),
            "answer": row['assistant_response'].strip(),
        })

    total = 0
    for i in range(0, len(docs), BATCH_SIZE):
        batch = docs[i:i+BATCH_SIZE]
        collection.insert_many(batch)
        total += len(batch)
        print(f"   Đã import: {total}/{len(docs)}", end='\r')

    print(f"\n✅ Hoàn thành! Đã import {total} cặp Q&A vào collection 'medicalqas'")
    client.close()

if __name__ == '__main__':
    main()
