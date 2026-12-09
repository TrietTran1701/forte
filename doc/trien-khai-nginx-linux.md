# Triển khai Forte trên Linux với Nginx

Hướng dẫn này dùng cho nhánh `main` của https://github.com/TrietTran1701/forte. Ứng dụng Next.js phục vụ trang công khai và trang sửa nội dung tại `/admin`. Ảnh tải lên nằm trong thư mục `media/` trên cùng máy. Cơ sở dữ liệu là PostgreSQL trên cùng máy.

Nginx nhận truy cập từ internet qua cổng 80 và 443, rồi chuyển tiếp mọi đường dẫn, kể cả `/admin` và `/api`, vào ứng dụng Next.js đang chạy ở `127.0.0.1:3000`. Ứng dụng đó do `npm run build` tạo ra và được `systemd` giữ cho chạy nền. Không cần thêm một tiến trình hay một site Nginx thứ hai.

Các lệnh dưới đây dành cho Ubuntu hoặc Debian. Thay `forte.example.com` bằng tên miền của bạn.

## 1. Cài Node.js 22, Nginx và PostgreSQL

Ứng dụng cần Node.js từ `20.18.1` trở lên.

```bash
sudo apt update
sudo apt install -y nginx git curl postgresql
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v
```

Tạo cơ sở dữ liệu và người dùng. Thay mật khẩu trong lệnh:

```bash
sudo -u postgres psql <<'EOF'
CREATE USER forte WITH PASSWORD 'choose-a-password';
CREATE DATABASE forte OWNER forte;
EOF
```

## 2. Lấy mã nguồn

```bash
sudo mkdir -p /var/www
sudo git clone --branch main https://github.com/TrietTran1701/forte.git /var/www/forte
cd /var/www/forte
```

## 3. Tạo file .env, rồi dựng lần đầu

Trong thư mục project, tạo file `.env`. Biến `NEXT_PUBLIC_SERVER_URL` được đọc lúc build, dùng cho canonical URL, Open Graph, `robots.txt` và sitemap. `DATABASE_URL` và `PAYLOAD_SECRET` dùng lúc chạy.

```bash
cd /var/www/forte
nano .env
```

Gõ đúng các dòng sau. Thay tên miền và mật khẩu. `PAYLOAD_SECRET` là một chuỗi ngẫu nhiên dài. `DATABASE_URL` không có dấu `/` thừa ở cuối, và bắt đầu bằng `postgres`:

```text
NEXT_PUBLIC_SERVER_URL=https://forte.example.com
DATABASE_URL=postgres://forte:choose-a-password@127.0.0.1:5432/forte
PAYLOAD_SECRET=replace-with-a-long-random-string
```

Nhấn `Ctrl + O`, Enter để lưu, rồi `Ctrl + X` để thoát.

Cài dependency, áp migration nếu có, nạp nội dung ban đầu, rồi build. `npm run seed` chỉ chạy ở lần triển khai đầu. Lệnh này ghi lại toàn bộ chữ và ảnh gốc. Chạy lại sau khi biên tập viên đã xuất bản sẽ ghi đè nội dung họ đã sửa.

```bash
npm ci
npx payload migrate
npm run seed
npm run build
```

Kiểm tra ứng dụng trước khi mở ra internet:

```bash
npx next start -H 127.0.0.1 -p 3000
```

Trên server, lệnh `curl -I http://127.0.0.1:3000` cần trả về `200`. Sau đó nhấn Ctrl+C để dừng tiến trình thử.

## 4. Chạy ứng dụng bằng systemd

```bash
sudo tee /etc/systemd/system/forte.service >/dev/null <<'EOF'
[Unit]
Description=Forte website
After=network.target postgresql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/forte
Environment=NODE_ENV=production
EnvironmentFile=/var/www/forte/.env
ExecStart=/usr/bin/npx next start -H 127.0.0.1 -p 3000
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF

sudo mkdir -p /var/www/forte/media
sudo chown -R www-data:www-data /var/www/forte
sudo systemctl daemon-reload
sudo systemctl enable --now forte
sudo systemctl status forte
```

Thư mục `media/` và file `.env` không nằm trong git. `git pull` không xóa chúng. Đừng xóa hai thứ này khi cập nhật. `www-data` cần quyền ghi vào `media/` để biên tập viên tải ảnh lên.

## 5. Trỏ Nginx vào ứng dụng

Trỏ bản ghi DNS A của tên miền về địa chỉ IP của server trước.

`client_max_body_size 20m` cho phép tải ảnh. Mặc định của Nginx là 1 MB, và ảnh sẽ bị từ chối nếu thiếu dòng này.

```bash
sudo tee /etc/nginx/sites-available/forte >/dev/null <<'EOF'
server {
    listen 80;
    server_name forte.example.com;
    client_max_body_size 20m;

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

sudo ln -s /etc/nginx/sites-available/forte /etc/nginx/sites-enabled/forte
sudo nginx -t
sudo systemctl reload nginx
```

Mở `http://forte.example.com` để kiểm tra.

## 6. Bật HTTPS

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d forte.example.com
```

Certbot cấp chứng chỉ TLS và cấu hình Nginx lắng nghe cổng 443. Giữ `client_max_body_size 20m` và các dòng `proxy_set_header` trong khối server mà Certbot tạo ra. `X-Forwarded-Proto` giúp trang `/admin` nhận đúng địa chỉ `https`. Chứng chỉ được gia hạn tự động.

## 7. Tạo tài khoản biên tập

Mở `https://forte.example.com/admin`. Lần đầu, Payload hỏi email và mật khẩu của tài khoản đầu tiên. Tài khoản này không nằm trong mã nguồn. Sau khi đăng nhập, sửa chữ hoặc ảnh rồi bấm Publish. Trang công khai cập nhật ở lượt tải tiếp theo.

Sao lưu cơ sở dữ liệu `forte` và thư mục `/var/www/forte/media`. Mất hai thứ này là mất nội dung đã sửa.

## Cập nhật phiên bản mới

```bash
cd /var/www/forte
sudo git pull origin main
npm ci
npx payload migrate
npm run build
sudo chown -R www-data:www-data /var/www/forte
sudo systemctl restart forte
```

Giữ nguyên file `.env` và thư mục `media/`. Không chạy `npm run seed` ở các lần cập nhật sau.
