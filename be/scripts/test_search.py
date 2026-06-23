from pymongo import MongoClient
client = MongoClient('mongodb+srv://sang24nx_db_user:1QaTZQnPwaUKcRBn@cluster0.p8zwarw.mongodb.net/hospital_db')
db = client['hospital_db']
col = db['medicalqas']

# Test regex search
words = ['nhức', 'đầu', 'sốt']
for w in words:
    count = col.count_documents({'question': {'$regex': w, '$options': 'i'}})
    print(f'  "{w}": {count} results')

# Test phrase
results = list(col.find({'question': {'$regex': 'nhức đầu', '$options': 'i'}}).limit(3))
print(f'\nnhức đầu: {len(results)} results')
for r in results:
    print('  Q:', r['question'][:80])
    print('  A:', r['answer'][:80])
    print()
