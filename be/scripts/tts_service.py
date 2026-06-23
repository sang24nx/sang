"""
Vietnamese TTS Service — port 5700
POST /tts  { "text": "..." }  → trả về audio/mpeg
GET  /health → {"status":"ok"}
"""
from http.server import HTTPServer, BaseHTTPRequestHandler
import json
import io
from gtts import gTTS

class TTSHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args): pass

    def do_GET(self):
        if self.path == '/health':
            self._json(200, {"status": "ok", "engine": "gTTS"})
        else:
            self.send_response(404); self.end_headers()

    def do_POST(self):
        if self.path != '/tts':
            self.send_response(404); self.end_headers(); return
        length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(length)
        try:
            data = json.loads(body)
            text = data.get('text', '').strip()
            if not text:
                self._json(400, {"error": "Missing text"}); return

            # Tạo audio tiếng Việt
            tts = gTTS(text=text, lang='vi', slow=False)
            buf = io.BytesIO()
            tts.write_to_fp(buf)
            audio = buf.getvalue()

            self.send_response(200)
            self.send_header('Content-Type', 'audio/mpeg')
            self.send_header('Content-Length', str(len(audio)))
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(audio)
        except Exception as e:
            self._json(500, {"error": str(e)})

    def _json(self, code, data):
        body = json.dumps(data).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(body)

if __name__ == '__main__':
    PORT = 5700
    server = HTTPServer(('localhost', PORT), TTSHandler)
    print(f'TTS service running at http://localhost:{PORT}')
    server.serve_forever()
