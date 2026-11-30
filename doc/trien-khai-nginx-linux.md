# Triển khai website Forte trên Linux với Nginx

Tài liệu này hướng dẫn đưa website Forte lên một máy chủ Linux (Ubuntu/Debian), kèm hệ thống quản trị nội dung **Payload CMS**.

Khi hoàn tất, bạn sẽ có:

| Thành phần | Địa chỉ |
| --- | --- |
| Website công khai | `https://ten-mien-cua-ban` |
| Trang quản trị CMS | `https://ten-mien-cua-ban/admin` |

**Cách hoạt động (tóm tắt):**

1. Người dùng truy cập tên miền → Nginx nhận request (cổng 80/443).
2. Nginx chuyển request vào ứng dụng Forte đang chạy trên máy chủ (`127.0.0.1:3000`).
3. Ứng dụng do `systemd` giữ chạy nền, tự khởi động lại nếu bị dừng.

> **Lưu ý:** Thay mọi chỗ `forte.example.com` bằng tên miền thật của bạn.  
> Mã nguồn dùng nhánh **`main`** của https://github.com/TrietTran1701/forte (đã gồm cả website và Payload CMS).

---

## Bạn cần chuẩn bị trước

- Một máy chủ Linux (Ubuntu hoặc Debian) có quyền `sudo`
- Tên miền đã trỏ bản ghi DNS **A** về IP của máy chủ
- Truy cập SSH vào máy chủ

---

## Bước 1 — Cài Node.js và Nginx

Ứng dụng cần **Node.js 20.18.1 trở lên**. Khuyến nghị dùng Node.js 22.

```bash
sudo apt update
sudo apt install -y nginx git curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v
```

Lệnh `node -v` phải hiện phiên bản từ `v20` trở lên.

---

## Bước 2 — Tải mã nguồn

```bash
sudo mkdir -p /var/www
sudo git clone --branch main https://github.com/TrietTran1701/forte.git /var/www/forte
cd /var/www/forte
```

Thư mục làm việc từ đây trở đi: `/var/www/forte`.

---

## Bước 3 — Tạo file cấu hình `.env`

Trước khi build, cần tạo file `.env` với **3 thông tin bắt buộc**:

| Biến | Ý nghĩa | Ví dụ |
| --- | --- | --- |
| `DATABASE_URL` | Kết nối database. Trên server đơn giản dùng SQLite (file trên đĩa). | `file:./.db` |
| `PAYLOAD_SECRET` | Chuỗi bí mật của CMS. **Không** dùng giá trị mẫu trên production. | Chuỗi ngẫu nhiên dài |
| `NEXT_PUBLIC_SERVER_URL` | Địa chỉ công khai của website (dùng khi build). | `https://forte.example.com` |

Tạo chuỗi bí mật:

```bash
cd /var/www/forte
openssl rand -hex 32
```

Copy chuỗi vừa in ra, rồi mở file `.env`:

```bash
nano .env
```

Dán nội dung sau (sửa tên miền và `PAYLOAD_SECRET`):

```text
DATABASE_URL=file:./.db
PAYLOAD_SECRET=thay_bang_chuoi_vua_tao
NEXT_PUBLIC_SERVER_URL=https://forte.example.com
```

- Dùng `https://` (không dùng `http://` nếu bạn sẽ bật HTTPS ở bước sau)
- **Không** thêm dấu `/` ở cuối URL

Lưu file: `Ctrl + O` → Enter → `Ctrl + X`.

Kiểm tra lại:

```bash
cat .env
```

### Lưu ảnh upload ở đâu?

- **Mặc định (khuyến nghị trên VPS):** không đặt `BLOB_READ_WRITE_TOKEN`. Ảnh upload được lưu trong thư mục `media/` trên server.
- **Vercel Blob:** chỉ thêm `BLOB_READ_WRITE_TOKEN` khi bạn đã kết nối Blob trên Vercel.

### (Tuỳ chọn) Dùng PostgreSQL thay SQLite

SQLite đủ dùng cho website vừa và nhỏ. Nếu muốn PostgreSQL trên cùng máy chủ:

```bash
sudo apt install -y postgresql
sudo -u postgres createuser --pwprompt forte
sudo -u postgres createdb -O forte forte
```

Trong `.env`, đổi `DATABASE_URL` thành:

```text
DATABASE_URL=postgres://forte:MAT_KHAU@127.0.0.1:5432/forte
```

Khi `DATABASE_URL` bắt đầu bằng `postgres`, lệnh `npm run build` sẽ tự chạy migrate database.

Nếu dùng SQLite, bỏ qua mục này.

---

## Bước 4 — Cài đặt, tạo thư mục media, rồi build

```bash
cd /var/www/forte
mkdir -p media
npm ci
npm run build
```

`npm ci` cài đúng phiên bản thư viện theo `package-lock.json`.  
`npm run build` tạo bản production của website + CMS.

### Kiểm tra nhanh trước khi mở ra internet

```bash
npx next start -H 127.0.0.1 -p 3000
```

Mở thêm một phiên SSH khác và chạy:

```bash
curl -I http://127.0.0.1:3000
curl -I http://127.0.0.1:3000/admin
```

Cả hai nên trả về mã `200` (hoặc redirect hợp lệ). Sau đó quay lại phiên đang chạy app và nhấn `Ctrl + C` để dừng.

---

## Bước 5 — Chạy website nền bằng systemd

`systemd` giúp website tự chạy lại sau khi restart máy chủ.

Ứng dụng cần quyền ghi vào file database SQLite (`.db`) và thư mục `media/` khi upload ảnh. Service dưới đây chạy bằng user `www-data`:

```bash
sudo tee /etc/systemd/system/forte.service >/dev/null <<'EOF'
[Unit]
Description=Forte website + Payload CMS
After=network.target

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

sudo chown -R www-data:www-data /var/www/forte
sudo systemctl daemon-reload
sudo systemctl enable --now forte
sudo systemctl status forte
```

Dòng `Active: active (running)` nghĩa là service đang chạy tốt.

Nếu dùng PostgreSQL trên cùng máy, đổi dòng `After=` trong service thành:

```text
After=network.target postgresql.service
```

rồi chạy lại:

```bash
sudo systemctl daemon-reload
sudo systemctl restart forte
```

---

## Bước 6 — Cấu hình Nginx

Nginx nhận traffic từ internet và chuyển vào ứng dụng ở cổng 3000.

`client_max_body_size 50m` cho phép upload ảnh/media qua trang `/admin` mà không bị Nginx chặn sớm.

```bash
sudo tee /etc/nginx/sites-available/forte >/dev/null <<'EOF'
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

sudo ln -sf /etc/nginx/sites-available/forte /etc/nginx/sites-enabled/forte
sudo nginx -t
sudo systemctl reload nginx
```

Kiểm tra:

- Website: `http://forte.example.com`
- CMS: `http://forte.example.com/admin`

**Lần đầu vào `/admin`:** Payload sẽ yêu cầu tạo tài khoản quản trị. Tạo xong dùng tài khoản đó để đăng nhập.

### Landing page khi chưa seed

**Không bắt buộc chạy seed** để khách xem website.

- Chưa seed: trang public vẫn hiện đủ ảnh + chữ từ **bản fallback trong code** (`public/images` + nội dung mặc định). Trải nghiệm landing bình thường.
- Đã seed: website ưu tiên đọc từ Payload Admin. Khi đó sửa **Site Content** / **Media** trong `/admin` sẽ cập nhật trang public.

Chỉ cần seed khi bạn muốn quản trị nội dung qua CMS (không upload/gõ tay lại toàn bộ baseline).

---

## Bước 7 — (Tuỳ chọn) Seed **full content + ảnh** vào Payload Admin

Chạy **sau khi** đã tạo tài khoản admin ở bước 6, **khi sẵn sàng dùng CMS**.

`npm run seed` nạp **đầy đủ**, không chỉ ảnh:

1. **Media** — toàn bộ ảnh từ `public/images/`
2. **Website Content** — toàn bộ chữ/CTA của landing (hero, section, card, footer…) và **gắn sẵn ảnh** tương ứng

Sau seed, trong `/admin` bạn sẽ thấy nhóm **Website**:

| Menu | Có gì |
| --- | --- |
| **Website Content** | Tiêu đề, mô tả, CTA, ảnh theo từng block (ví dụ `home.hero`) |
| **Media** | Thư viện ảnh dùng bởi các block trên |

```bash
cd /var/www/forte
sudo -u www-data npm run seed
sudo chown -R www-data:www-data /var/www/forte
sudo systemctl restart forte
```

Kết quả mong đợi:

- Terminal in `Seed complete (full content + images)` với counter **Media** và **Website Content**
- `/admin` → **Website Content**: nhiều dòng đã có title/description/ảnh
- `/admin` → **Media**: danh sách ảnh
- Trang public đọc từ CMS (ưu tiên hơn fallback trong code)

Ghi chú:

- Bỏ qua bước này cũng được: landing vẫn chạy bình thường nhờ fallback trong code.
- Chạy lại vẫn an toàn: Media trùng tên được bỏ qua; Website Content được **cập nhật theo key**.
- Muốn sửa nội dung cho client: vào **Website Content**, mở đúng block (theo `key` / title), sửa chữ hoặc đổi ảnh, save, rồi refresh trang public.

---

## Bước 8 — Bật HTTPS (khuyến nghị)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d forte.example.com
```

Certbot cấp chứng chỉ SSL và cấu hình Nginx lắng nghe cổng 443. Chứng chỉ được gia hạn tự động.

Sau khi có HTTPS:

1. Mở `.env` và đảm bảo `NEXT_PUBLIC_SERVER_URL` dùng `https://...`
2. Build lại và restart service (xem mục cập nhật bên dưới)

---

## Cập nhật phiên bản mới

Khi có bản code mới trên GitHub:

```bash
cd /var/www/forte
sudo -u www-data git pull origin main
sudo -u www-data npm ci
sudo -u www-data npm run build
sudo systemctl restart forte
```

**Giữ nguyên** các thứ sau (không xoá, không ghi đè):

- File `.env`
- File database SQLite `.db` (nếu dùng SQLite)
- Thư mục `media/` (ảnh đã upload)

Chúng không nằm trong Git (hoặc không bị `git pull` ghi đè), nên nội dung CMS và media sẽ được giữ lại.

Nếu bạn pull/build bằng user khác (không phải `www-data`), gán lại quyền:

```bash
sudo chown -R www-data:www-data /var/www/forte
```

---

## Khi gặp lỗi — kiểm tra nhanh

```bash
sudo systemctl status forte
sudo journalctl -u forte -n 100 --no-pager
sudo nginx -t
curl -I http://127.0.0.1:3000
curl -I http://127.0.0.1:3000/admin
```

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Service không chạy / CMS lỗi đăng nhập | Thiếu hoặc sai `PAYLOAD_SECRET` / `DATABASE_URL` trong `.env` | Kiểm tra `cat /var/www/forte/.env`, sửa rồi `sudo systemctl restart forte` |
| Upload ảnh thất bại | User `www-data` không ghi được `.db` hoặc `media/` | `sudo chown -R www-data:www-data /var/www/forte` |
| Upload lớn bị từ chối | Nginx chưa tăng giới hạn kích thước file | Kiểm tra `client_max_body_size 50m` trong cấu hình Nginx, rồi `sudo nginx -t && sudo systemctl reload nginx` |
| Link / SEO trỏ sai domain | `NEXT_PUBLIC_SERVER_URL` chưa khớp domain HTTPS | Sửa `.env`, build lại, restart service |
| Website không mở từ ngoài | DNS chưa trỏ về IP server, hoặc firewall chặn 80/443 | Kiểm tra DNS A record và mở cổng trên firewall |

---

## Tóm tắt checklist

1. Cài Node.js 22 + Nginx  
2. `git clone` nhánh `main` vào `/var/www/forte`  
3. Tạo `.env` (`DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`)  
4. `mkdir media` → `npm ci` → `npm run build`  
5. Bật service `forte` bằng systemd  
6. Cấu hình Nginx proxy tới cổng 3000  
7. Vào `/admin` tạo tài khoản quản trị lần đầu  
8. (Tuỳ chọn) `npm run seed` khi muốn quản lý ảnh/nội dung qua CMS — **không seed thì landing vẫn xem bình thường**  
9. Bật HTTPS bằng Certbot  
