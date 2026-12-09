# Hướng dẫn đưa bản cập nhật lên server

*Phần tiếng Việt ở bên dưới. English version ở phần tiếp theo.*

Tài liệu này dành cho người quản lý server. Nó nối tiếp `doc/trien-khai-nginx-linux.md` (cài đặt lần đầu).

Mỗi lần Claude tạo hoặc sửa trang, nó để lại một thư mục `release/<ngày>-<tên>/` có file `HUONG-DAN.md`. File đó ghi những gì riêng của bản cập nhật. Bạn làm theo các bước dưới đây, kèm file đó.

Các lệnh giả định dự án nằm ở `/var/www/forte`, dịch vụ tên `forte`, cơ sở dữ liệu tên `forte`, giống tài liệu triển khai.

## 1. Việc làm một lần: bắt đầu dùng migration

Làm đúng một lần, trước bản cập nhật đầu tiên có thư mục `src/migrations/`.

Lần triển khai đầu, lệnh `npm run seed` tạo bảng trực tiếp và để lại một dòng `dev` trong bảng `payload_migrations`. Khi dòng này còn, lệnh `npx payload migrate` hỏi một câu rồi không làm gì cả, nên trang mới và trường mới sẽ không có bảng. Bước này báo cho Payload biết các bảng ban đầu đã có sẵn. Nó không đổi bảng hay dữ liệu nào.

1. Sao lưu (xem mục 3).
2. Lấy mã mới:
   ```bash
   cd /var/www/forte
   sudo git pull origin main
   npm ci
   ```
3. Chạy thử, chưa thay đổi gì:
   ```bash
   node scripts/adopt-migrations.mjs
   ```
   Kết quả đúng có dòng `Check passed`. Nếu thấy `STOP`, dừng lại và gửi nội dung thông báo cho người phát triển.
4. Áp dụng:
   ```bash
   node scripts/adopt-migrations.mjs --yes
   ```
5. Kiểm tra: `npx payload migrate` in ra `No migrations to run` và không hỏi gì.

## 2. Mỗi lần cập nhật

Mở `release/<ngày>-<tên>/HUONG-DAN.md` trước. Xem hai mục: **Cơ sở dữ liệu có thay đổi** và **Lệnh riêng cho bản này**.

### Bước 1. Sao lưu, nếu cơ sở dữ liệu có thay đổi

Nếu HUONG-DAN ghi "Có", chạy lệnh ở mục 3. Nếu ghi "Không", bỏ qua bước này.

### Bước 2. Ghi lại phiên bản hiện tại

```bash
cd /var/www/forte
git rev-parse --short HEAD
```

Ghi số này lại để quay về nếu cần.

### Bước 3. Cập nhật

Thứ tự này quan trọng, vì website dựng sẵn các trang từ cơ sở dữ liệu lúc build:

```bash
cd /var/www/forte
sudo git pull origin main
npm ci
npx payload migrate
# Nếu HUONG-DAN có lệnh riêng, chạy ở đây. Ví dụ:
# npm run seed -- --only careers
npm run build
sudo chown -R www-data:www-data /var/www/forte
sudo systemctl restart forte
```

Lưu ý:

- Không bao giờ chạy `npm run seed` mà thiếu `--only <tên>`. Lệnh đó ghi đè toàn bộ chữ và ảnh mà biên tập viên đã sửa.
- Giữ nguyên file `.env` và thư mục `media/`.
- Nếu `npx payload migrate` hỏi "It looks like you've run Payload in dev mode", bạn chưa làm mục 1. Bấm Ctrl+C và làm mục 1 trước.

### Bước 4. Nhập nội dung trên trang admin (nếu HUONG-DAN yêu cầu)

Nếu bản cập nhật thêm trường hoặc mục vào trang đã có, HUONG-DAN có bảng "Nhập nội dung". Vào `/admin`, mở đúng màn hình, nhập, rồi bấm **Publish**. Ảnh nằm trong `release/<thư mục>/anh/`.

Trang mới thì nội dung đã được nạp bằng lệnh `--only`. Có thể cần thêm một dòng nhãn menu: Admin → Site → Navigation labels → thêm dòng.

### Bước 5. Kiểm tra

- `sudo systemctl status forte` hiện `active (running)`.
- `curl -I http://127.0.0.1:3000` trả về `200`.
- Mở trang mới và các trang cũ trên điện thoại và máy tính.

## 3. Sao lưu

```bash
mkdir -p ~/backups
sudo -u postgres pg_dump forte | gzip > ~/backups/forte-db-$(date +%F-%H%M).sql.gz
tar czf ~/backups/forte-media-$(date +%F-%H%M).tgz -C /var/www/forte media
ls -lh ~/backups
```

Hai file vừa tạo phải lớn hơn 0 byte. Nếu không, dừng lại.

Nên có thêm sao lưu tự động hằng đêm, vì sao lưu theo từng bản cập nhật không cứu được một lỗi nhập nội dung. Thêm dòng này vào `sudo crontab -e`:

```cron
0 2 * * * mkdir -p /var/backups/forte && sudo -u postgres pg_dump forte | gzip > /var/backups/forte/db-$(date +\%F).sql.gz && tar czf /var/backups/forte/media-$(date +\%F).tgz -C /var/www/forte media && find /var/backups/forte -type f -mtime +14 -delete
```

Giữ 14 ngày gần nhất. Thỉnh thoảng chép thư mục này sang máy khác.

## 4. Quay lại khi có sự cố

**Quay lại code** (đủ cho hầu hết sự cố). Migration chỉ thêm bảng và cột, nên code cũ vẫn chạy được trên cơ sở dữ liệu mới:

```bash
cd /var/www/forte
sudo git checkout <số đã ghi ở Bước 2>
npm ci
npm run build
sudo chown -R www-data:www-data /var/www/forte
sudo systemctl restart forte
```

Muốn về bản mới nhất: `sudo git checkout main`, rồi làm lại Bước 3.

**Khôi phục cơ sở dữ liệu** (chỉ khi dữ liệu bị hỏng). Mọi nội dung sửa sau lần sao lưu sẽ mất:

```bash
sudo systemctl stop forte
sudo -u postgres psql -c "DROP DATABASE forte" -c "CREATE DATABASE forte OWNER forte"
gunzip -c ~/backups/<file-db>.sql.gz | sudo -u postgres psql forte
tar xzf ~/backups/<file-media>.tgz -C /var/www/forte
sudo chown -R www-data:www-data /var/www/forte
sudo systemctl start forte
```

Sau đó quay lại code như trên.

## 5. Khi gặp lỗi

| Hiện tượng | Cách xử lý |
| --- | --- |
| `npm run build` bị treo | Chưa làm mục 1. Bấm Ctrl+C và làm mục 1. |
| Trang mới báo `Missing "…" content` | Chạy `npm run seed -- --only <tên>`, rồi build lại. |
| Trang mới báo 404 | Build lại và khởi động lại dịch vụ (Bước 3). |
| Ảnh không hiện | Chạy `sudo chown -R www-data:www-data /var/www/forte`. |
| `Refusing to seed … already has content` | Đúng thiết kế, trang đã có nội dung trên server. Chỉ thêm `--force` nếu thật sự muốn ghi đè. |
| Lưu màn hình Site báo thiếu dòng | Thêm dòng nhãn cho trang mới ở Navigation labels. |

---

# English

For whoever runs the server. It continues `doc/trien-khai-nginx-linux.md` (first-time setup). Each time Claude creates or changes a page, it leaves a folder `release/<date>-<name>/` with a `HUONG-DAN.md` listing what is specific to that release. Follow the steps below together with that file. Commands assume the project is in `/var/www/forte`, the service is `forte` and the database is `forte`.

## 1. One-time step: start using migrations

Do this once, before the first release that includes a `src/migrations/` folder.

On first deploy, `npm run seed` created the tables directly and left a `dev` row in `payload_migrations`. While it exists, `npx payload migrate` asks a question and applies nothing, so new pages and fields get no tables. This step tells Payload the original tables already exist. It changes no tables or data.

1. Back up (section 3).
2. `cd /var/www/forte && sudo git pull origin main && npm ci`
3. Dry run: `node scripts/adopt-migrations.mjs`. You want to see `Check passed`. If you see `STOP`, stop and send the message to the developer.
4. Apply: `node scripts/adopt-migrations.mjs --yes`
5. Check: `npx payload migrate` prints `No migrations to run` and asks nothing.

## 2. Every release

Read `release/<date>-<name>/HUONG-DAN.md` first: "Database changed" and "Commands specific to this release".

1. **Back up** (section 3) only if the database changed.
2. **Note the current version:** `git rev-parse --short HEAD`.
3. **Update**, in this order, because the site prerenders pages from the database at build time: `git pull` → `npm ci` → `npx payload migrate` → release-specific commands (for example `npm run seed -- --only careers`) → `npm run build` → `chown` → `systemctl restart forte`. Never run `npm run seed` without `--only <name>`: it overwrites everything editors changed. Keep `.env` and `media/`. If `payload migrate` asks about dev mode, do section 1 first.
4. **Enter content in the admin** if the release guide has an "Enter content" table: open the screen, enter, press **Publish**. Images are in `release/<folder>/anh/`. A new page already has its content from the `--only` command, but may need a new row in Admin → Site → Navigation labels.
5. **Check:** `systemctl status forte` shows `active (running)`, `curl -I http://127.0.0.1:3000` returns `200`, and the new and old pages open on phone and computer.

## 3. Backup

Use the `pg_dump` and `tar` commands from the Vietnamese section 3. Both files must be larger than zero bytes. Also set up the nightly cron job from that section: backing up per release does not protect against a mistake made while entering content. It keeps 14 days.

## 4. Going back

**Code (enough for most problems).** Migrations only add tables and columns, so older code runs on the newer database: `git checkout <number from step 2>`, `npm ci`, `npm run build`, `chown`, `systemctl restart forte`. Return with `git checkout main` and step 3.

**Database (only if data is broken).** Restore the backup with the commands in section 4 above. Everything edited after the backup is lost. Roll the code back too.

## 5. Troubleshooting

- Build hangs: section 1 not done.
- `Missing "…" content`: `npm run seed -- --only <name>`, then rebuild.
- New page 404: rebuild and restart.
- Images missing: `chown` on the project folder.
- `Refusing to seed … already has content`: working as designed. Use `--force` only if you really want to overwrite.
- Saving the Site screen reports a missing row: add the new page's label row.
