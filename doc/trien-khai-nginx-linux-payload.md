# Triển khai Forte (Payload CMS) trên Linux với Nginx

Hướng dẫn này dùng cho nhánh `payload` của https://github.com/TrietTran1701/forte. Nhánh này chạy Next.js kèm Payload CMS: có admin panel, API, cơ sở dữ liệu và thư mục upload media.

Nginx nhận truy cập từ internet qua cổng 80 và 443, rồi chuyển tiếp vào ứng dụng Next.js đang chạy ở `127.0.0.1:3000`. Ứng dụng đó do `npm run build` tạo ra và được `systemd` giữ cho chạy nền.

Các lệnh dưới đây dành cho Ubuntu hoặc Debian. Thay `forte.example.com` bằng tên miền của bạn.

Hướng dẫn landing page không có CMS nằm ở `doc/trien-khai-nginx-linux.md` (nhánh `main`).

## 1. Cài Node.js 22 và Nginx

Ứng dụng cần Node.js từ `20.18.1` trở lên.

```bash
sudo apt update
sudo apt install -y nginx git curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v
```

## 2. Lấy mã nguồn

```bash
sudo mkdir -p /var/www
sudo git clone --branch payload https://github.com/TrietTran1701/forte.git /var/www/forte-payload
cd /var/www/forte-payload
```

Dùng thư mục `/var/www/forte-payload` để tránh đụng với bản landing page trên nhánh `main` nếu bạn đã triển khai song song.

## 3. Tạo file .env

Nhánh `payload` cần ít nhất ba biến môi trường:

- `DATABASE_URL` — kết nối cơ sở dữ liệu. Mặc định local dùng SQLite (`file:./.db`).
- `PAYLOAD_SECRET` — chuỗi bí mật để ký cookie/JWT của Payload. Không dùng giá trị mẫu trên production.
- `NEXT_PUBLIC_SERVER_URL` — origin công khai, được đọc lúc build cho canonical URL, Open Graph, `robots.txt` và sitemap.

Không đặt `BLOB_READ_WRITE_TOKEN` nếu bạn muốn lưu file media trên đĩa server (thư mục `media/`). Biến đó chỉ dùng khi kết nối Vercel Blob.

```bash
cd /var/www/forte-payload
openssl rand -hex 32
nano .env
```

Dán nội dung sau vào `.env`. Thay `forte.example.com` bằng tên miền thật (bắt đầu bằng `https://`, không có `/` ở cuối) và thay `PAYLOAD_SECRET` bằng chuỗi vừa tạo:

```text
DATABASE_URL=file:./.db
PAYLOAD_SECRET=thay_bang_chuoi_openssl_rand_hex_32
NEXT_PUBLIC_SERVER_URL=https://forte.example.com
```

Nhấn `Ctrl + O`, Enter để lưu, rồi `Ctrl + X` để thoát. Kiểm tra lại:

```bash
cat .env
```

### (Tuỳ chọn) Dùng PostgreSQL thay cho SQLite

Nếu `DATABASE_URL` bắt đầu bằng `postgres`, Payload chuyển sang adapter Postgres và lệnh `npm run build` sẽ chạy migrate tự động.

Ví dụ sau khi cài Postgres trên cùng server:

```bash
sudo apt install -y postgresql
sudo -u postgres createuser --pwprompt forte
sudo -u postgres createdb -O forte forte
```

Trong `.env`, thay dòng `DATABASE_URL` bằng:

```text
DATABASE_URL=postgres://forte:MAT_KHAU@127.0.0.1:5432/forte
```

Với SQLite thì bỏ qua mục này.

## 4. Cài dependency, tạo thư mục media, rồi build

```bash
cd /var/www/forte-payload
mkdir -p media
npm ci
npm run build
```

Kiểm tra ứng dụng trước khi mở ra internet:

```bash
npx next start -H 127.0.0.1 -p 3000
```

Trên server, lệnh `curl -I http://127.0.0.1:3000` cần trả về `200`. Sau đó nhấn Ctrl+C để dừng tiến trình thử.

## 5. Chạy ứng dụng bằng systemd

Ứng dụng cần quyền ghi vào file SQLite (`.db`) và thư mục `media/` khi upload. Gán quyền cho user chạy service trước khi bật systemd:

```bash
sudo tee /etc/systemd/system/forte-payload.service >/dev/null <<'EOF'
[Unit]
Description=Forte Payload CMS
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/forte-payload
Environment=NODE_ENV=production
EnvironmentFile=/var/www/forte-payload/.env
ExecStart=/usr/bin/npx next start -H 127.0.0.1 -p 3000
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF

sudo chown -R www-data:www-data /var/www/forte-payload
sudo systemctl daemon-reload
sudo systemctl enable --now forte-payload
sudo systemctl status forte-payload
```

Nếu dùng PostgreSQL trên cùng máy và service Postgres chưa sẵn sàng khi boot, thêm `After=network.target postgresql.service` vào unit ở trên.

## 6. Trỏ Nginx vào ứng dụng

Trỏ bản ghi DNS A của tên miền về địa chỉ IP của server trước.

Cấu hình dưới đây tăng `client_max_body_size` để upload media qua admin không bị Nginx chặn sớm:

```bash
sudo tee /etc/nginx/sites-available/forte-payload >/dev/null <<'EOF'
server {
    listen 80;
    server_name forte.example.com;

    client_max_body_size 50m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF

sudo ln -s /etc/nginx/sites-available/forte-payload /etc/nginx/sites-enabled/forte-payload
sudo nginx -t
sudo systemctl reload nginx
```

Mở `http://forte.example.com` để kiểm tra trang frontend. Admin Payload nằm ở `http://forte.example.com/admin`.

Lần đầu vào `/admin`, Payload sẽ yêu cầu tạo tài khoản admin. Tạo xong thì dùng tài khoản đó để đăng nhập.

## 7. Bật HTTPS

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d forte.example.com
```

Certbot cấp chứng chỉ TLS và cấu hình Nginx lắng nghe cổng 443. Chứng chỉ được gia hạn tự động.

Sau khi có HTTPS, nếu bạn từng build với `NEXT_PUBLIC_SERVER_URL` dùng `http://`, hãy sửa `.env` sang `https://`, rồi build lại và restart service (xem mục cập nhật bên dưới).

## Cập nhật phiên bản mới

```bash
cd /var/www/forte-payload
sudo git pull origin payload
npm ci
npm run build
sudo systemctl restart forte-payload
```

Giữ nguyên file `.env`, file SQLite `.db` và thư mục `media/`. Chúng không nằm trong repo (hoặc không bị `git pull` ghi đè), nên dữ liệu CMS và ảnh upload sẽ được giữ lại.

Nếu chạy bằng user `www-data`, sau khi pull/build dưới quyền khác, gán lại quyền khi cần:

```bash
sudo chown -R www-data:www-data /var/www/forte-payload
```

## Kiểm tra nhanh khi lỗi

```bash
sudo systemctl status forte-payload
sudo journalctl -u forte-payload -n 100 --no-pager
sudo nginx -t
curl -I http://127.0.0.1:3000
curl -I http://127.0.0.1:3000/admin
```

Các lỗi thường gặp:

- Thiếu hoặc sai `PAYLOAD_SECRET` / `DATABASE_URL` trong `.env`.
- User `www-data` không ghi được `.db` hoặc `media/`.
- Upload lớn bị từ chối vì Nginx chưa tăng `client_max_body_size`.
- `NEXT_PUBLIC_SERVER_URL` chưa khớp domain HTTPS sau khi bật Certbot.
