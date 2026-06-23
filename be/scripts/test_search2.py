from pymongo import MongoClient
client = MongoClient('mongodb+srv://sang24nx_db_user:1QaTZQnPwaUKcRBn@cluster0.p8zwarw.mongodb.net/hospital_db')
db = client['hospital_db']
col = db['medicalqas']

# Test AND search
import re
words = ['nhức', 'đầu', 'sốt']
and_cond = [{'question': {'$regex': w, '$options': 'i'}} for w in words]
results = list(col.find({'$and': and_cond}).limit(3))
print(f'AND nhức+đầu+sốt: {len(results)} results')
for r in results:
    print('  Q:', r['question'][:100])
    print()

# Test 2 words
words2 = ['nhức', 'đầu']
and_cond2 = [{'question': {'$regex': w, '$options': 'i'}} for w in words2]
results2 = list(col.find({'$and': and_cond2}).limit(3))
print(f'AND nhức+đầu: {len(results2)} results')
for r in results2:
    print('  Q:', r['question'][:100])
