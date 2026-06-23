import urllib.request
import json

url = "http://localhost:5000/api/chatbot/ask"
data = json.dumps({"message": "nhức đầu kèm sốt phải làm gì"}).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json; charset=utf-8'}, method='POST')
with urllib.request.urlopen(req) as resp:
    result = json.loads(resp.read().decode('utf-8'))
    print("Answer:", result['answer'][:300])
    print("Found:", result.get('found'))
