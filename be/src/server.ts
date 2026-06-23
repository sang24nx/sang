import dotenv from 'dotenv';
dotenv.config();

import https from 'https';
import fs from 'fs';
import path from 'path';
import app from './app';
import connectDB from './config/db';

const PORT = process.env.PORT || 5000;
const HTTPS_PORT = process.env.HTTPS_PORT || 5443;

const certDir = path.join(process.cwd(), 'certs');
const certPath = path.join(certDir, 'cert.pem');
const keyPath = path.join(certDir, 'key.pem');

connectDB().then(() => {
  if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
    console.log('Tìm thấy cert tại:', certDir);
    const options = {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath),
    };
    https.createServer(options, app).listen(HTTPS_PORT, () => {
      console.log(`Server HTTPS đang chạy tại https://localhost:${HTTPS_PORT}`);
    });
    // Giữ HTTP để fallback
    app.listen(PORT, () => {
      console.log(`Server HTTP  đang chạy tại http://localhost:${PORT}`);
    });
  } else {
    app.listen(PORT, () => {
      console.log(`Server đang chạy tại http://localhost:${PORT}`);
    });
  }
});
