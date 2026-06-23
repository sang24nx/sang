"""
BioGPT Microservice — chạy trên port 5600
Nhận: { "symptoms": "headache fever 3 days" }
Trả: { "prediction": "...", "confidence": "..." }
"""
from http.server import HTTPServer, BaseHTTPRequestHandler
import json
import threading

print("Loading BioGPT model (microsoft/BioGPT)...")
from transformers import pipeline, BioGptTokenizer, BioGptForCausalLM
import torch

# Dùng BioGPT base (nhỏ nhất ~1.5GB)
MODEL_NAME = "microsoft/BioGPT"

tokenizer = BioGptTokenizer.from_pretrained(MODEL_NAME)
model = BioGptForCausalLM.from_pretrained(MODEL_NAME)
model.eval()

generator = pipeline(
    "text-generation",
    model=model,
    tokenizer=tokenizer,
    device=-1,  # CPU
    max_new_tokens=150,
    do_sample=False,
    num_beams=3,
)

print("BioGPT loaded successfully!")

def predict_disease(symptoms_en: str) -> str:
    """Dự đoán bệnh từ triệu chứng tiếng Anh."""
    prompt = f"Patient presents with {symptoms_en}. The most likely diagnosis is"
    try:
        result = generator(prompt, max_new_tokens=100, do_sample=False)
        generated = result[0]["generated_text"]
        # Lấy phần sau prompt
        prediction = generated[len(prompt):].strip()
        # Cắt tại dấu chấm đầu tiên
        if "." in prediction:
            prediction = prediction[:prediction.index(".") + 1]
        return prediction.strip() or "Unable to determine diagnosis from given symptoms."
    except Exception as e:
        return f"Error: {str(e)}"


class BioGPTHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass  # Tắt log mặc định

    def do_POST(self):
        if self.path != "/predict":
            self.send_response(404)
            self.end_headers()
            return

        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length)

        try:
            data = json.loads(body)
            symptoms_en = data.get("symptoms", "").strip()
            if not symptoms_en:
                self._json(400, {"error": "Missing symptoms"})
                return

            prediction = predict_disease(symptoms_en)
            self._json(200, {"prediction": prediction, "model": MODEL_NAME})

        except Exception as e:
            self._json(500, {"error": str(e)})

    def do_GET(self):
        if self.path == "/health":
            self._json(200, {"status": "ok", "model": MODEL_NAME})
        else:
            self.send_response(404)
            self.end_headers()

    def _json(self, code: int, data: dict):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    PORT = 5600
    server = HTTPServer(("localhost", PORT), BioGPTHandler)
    print(f"BioGPT service running at http://localhost:{PORT}")
    server.serve_forever()
