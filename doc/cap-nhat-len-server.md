# Cập nhật website lên server (quy trình chuẩn) · Updating the live website (standard routine)

Tiếng Việt ở phần đầu, English ở phần sau (từ mục "English").

Tài liệu này dành cho người quản lý server. Nó nối tiếp `doc/trien-khai-nginx-linux.md` (cài đặt lần đầu). Mỗi lần Claude tạo hoặc sửa trang, nó để lại một thư mục `release/<ngày>-<tên>/` có file `HUONG-DAN.md` ghi những gì **riêng của bản đó**. Bạn làm theo quy trình dưới đây, cộng với `HUONG-DAN.md`.

Các lệnh giả định: dự án ở `/var/www/forte`, dịch vụ là `forte`, cơ sở dữ liệu `forte`, như trong tài liệu triển khai.

---

## A. Bước một lần: bắt đầu dùng migration trên server này

**Chỉ làm một lần**, trước bản cập nhật đầu tiên có thư mục `src/migrations/`. Các lần sau bỏ qua mục này.

**Vì sao cần:** lần triển khai đầu, `npm run seed` tạo các bảng trực tiếp và để lại một dòng đánh dấu `dev` trong bảng `payload_migrations`. Khi dòng đó còn, lệnh `npx payload migrate` hỏi một câu có/không rồi không áp dụng gì (và `npm run build` có thể treo chờ câu trả lời). Kết quả: trang mới hoặc trường mới không có bảng trong cơ sở dữ liệu. Bước này báo cho Payload biết "các bảng ban đầu đã có sẵn". Nó **không** thay đổi bảng hay dữ liệu nào, chỉ sửa bảng ghi chú `payload_migrations`.

1. Sao lưu (xem mục B.2).
2. Lấy mã mới và cài thư viện:
   ```bash
   cd /var/www/forte
   sudo git pull origin main
   npm ci
   ```
3. Chạy thử, chưa thay đổi gì:
   ```bash
   node scripts/adopt-migrations.mjs
   ```
   Kết quả đúng có dòng `Check passed: all … baseline tables and their columns exist.` Nếu thấy `STOP. The database does not match the baseline`, **dừng lại**, không chạy tiếp, và gửi nội dung thông báo cho người phát triển.
4. Áp dụng:
   ```bash
   node scripts/adopt-migrations.mjs --yes
   ```
5. Kiểm tra: `npx payload migrate` phải in `No migrations to run` hoặc chạy các migration mới hơn bản gốc (không hỏi câu nào).

---

## B. Quy trình cho mỗi bản cập nhật

### B.1 Đọc `release/<ngày>-<tên>/HUONG-DAN.md`
Xem hai mục: **"Cơ sở dữ liệu có thay đổi: Có/Không"** và **"Lệnh riêng cho bản này"**.

### B.2 Sao lưu: chỉ khi cơ sở dữ liệu có thay đổi
Nếu HUONG-DAN ghi "Có" (trang mới, trường mới, danh sách thêm mục):
```bash
mkdir -p ~/backups
sudo -u postgres pg_dump forte | gzip > ~/backups/forte-db-$(date +%F-%H%M).sql.gz
tar czf ~/backups/forte-media-$(date +%F-%H%M).tgz -C /var/www/forte media
ls -lh ~/backups
```
Hai file vừa tạo phải có dung lượng lớn hơn 0. Nếu không, **dừng lại**.

Nếu ghi "Không" (chỉ đổi giao diện, chữ hay hiệu ứng trong mã): không cần sao lưu thêm. Nên có sao lưu tự động hằng đêm (xem mục D).

### B.3 Ghi lại phiên bản hiện tại (để quay lại)
```bash
cd /var/www/forte
git rev-parse --short HEAD
```
Ghi số này lại (ví dụ `3327b59`).

### B.4 Cập nhật
Thứ tự này quan trọng: **migrate → nạp nội dung trang mới → build → khởi động lại**. Website dựng sẵn các trang từ cơ sở dữ liệu lúc build, nên nội dung phải có trước khi build.
```bash
cd /var/www/forte
sudo git pull origin main
npm ci
npx payload migrate
# Nếu HUONG-DAN có "Lệnh riêng cho bản này", chạy ở đây, ví dụ:
# npm run seed -- --only careers
npm run build
sudo chown -R www-data:www-data /var/www/forte
sudo systemctl restart forte
```
- **Không bao giờ** chạy `npm run seed` không có `--only <tên>`: lệnh đó ghi đè mọi chữ và ảnh biên tập viên đã sửa. Với `--only`, lệnh từ chối chạy nếu trang đó đã có nội dung trên server.
- Giữ nguyên `.env` và thư mục `media/`.
- Nếu `npx payload migrate` hỏi "It looks like you've run Payload in dev mode…", bạn chưa làm mục A. Trả lời **không** (Ctrl+C) và làm mục A trước.

### B.5 Nhập nội dung trên trang admin (nếu HUONG-DAN yêu cầu)
Với bản thêm trường hoặc mục vào trang đã có, HUONG-DAN có bảng "Nhập nội dung". Vào `https://<tên miền>/admin`, mở đúng màn hình, nhập, bấm **Publish**. Ảnh nằm trong `release/<thư mục>/anh/`.
Với **trang mới**, nội dung đã được nạp bằng lệnh `--only`. Trang `Site` có thể cần thêm một dòng nhãn menu mới: Admin → Site → Navigation labels → thêm dòng.

### B.6 Kiểm tra
- `sudo systemctl status forte` hiện `active (running)`.
- `curl -I http://127.0.0.1:3000` trên server trả về `200`.
- Mở trang mới và các trang cũ trên điện thoại và máy tính. Danh sách cần xem có trong HUONG-DAN.
- Vào `/admin` → Pages → mở trang vừa thêm, xem đủ nội dung.

---

## C. Quay lại khi có sự cố

**Code (an toàn, dùng cho hầu hết sự cố):** các migration chỉ thêm bảng/cột, nên mã cũ vẫn chạy được với cơ sở dữ liệu mới.
```bash
cd /var/www/forte
sudo git checkout <số-đã-ghi-ở-B.3>
npm ci
npm run build
sudo chown -R www-data:www-data /var/www/forte
sudo systemctl restart forte
```
Khi muốn quay về bản mới nhất: `sudo git checkout main`, rồi chạy lại B.4.

**Cơ sở dữ liệu (chỉ khi dữ liệu bị hỏng):** khôi phục từ bản sao lưu ở B.2. **Mọi nội dung được sửa sau thời điểm sao lưu sẽ mất.**
```bash
sudo systemctl stop forte
sudo -u postgres psql -c "DROP DATABASE forte" -c "CREATE DATABASE forte OWNER forte"
gunzip -c ~/backups/<file-db>.sql.gz | sudo -u postgres psql forte
tar xzf ~/backups/<file-media>.tgz -C /var/www/forte
sudo chown -R www-data:www-data /var/www/forte
sudo systemctl start forte
```
Sau khi khôi phục cơ sở dữ liệu, cũng quay lại code như trên.

---

## D. Sao lưu tự động hằng đêm (khuyến nghị)
Nếu chỉ sao lưu khi có thay đổi cơ sở dữ liệu, một sai sót khi nhập nội dung sẽ không có bản để khôi phục. Thêm vào `sudo crontab -e`:
```cron
0 2 * * * mkdir -p /var/backups/forte && sudo -u postgres pg_dump forte | gzip > /var/backups/forte/db-$(date +\%F).sql.gz && tar czf /var/backups/forte/media-$(date +\%F).tgz -C /var/www/forte media && find /var/backups/forte -type f -mtime +14 -delete
```
Giữ 14 ngày gần nhất. Thỉnh thoảng chép thư mục này sang một máy khác.

## E. Khi gặp lỗi

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| `npm run build` treo | Chưa làm mục A, `payload migrate` đang chờ câu trả lời | Ctrl+C, làm mục A |
| Trang mới báo `Missing "…" content. Run npm run seed.` | Chưa nạp nội dung | `npm run seed -- --only <tên>`, rồi build lại |
| Trang mới 404 | Chưa build lại hoặc chưa khởi động lại | B.4 từ `npm run build` |
| Ảnh không hiện | Thiếu quyền ghi `media/` | `sudo chown -R www-data:www-data /var/www/forte` |
| `Refusing to seed … already has content` | Trang đã có nội dung trên server | Đúng như thiết kế. Chỉ thêm `--force` nếu chắc chắn muốn ghi đè |
| Sửa trang `Site` báo thiếu dòng | Trang mới cần thêm nhãn menu | Admin → Site → Navigation labels → thêm dòng |

---

# English

For whoever runs the server. It continues `doc/trien-khai-nginx-linux.md` (first-time setup). Each time Claude creates or changes a page it leaves a folder `release/<date>-<name>/` with a `HUONG-DAN.md` listing what is **specific to that release**. Follow the routine below together with that file. Commands assume the project is in `/var/www/forte`, the service is `forte`, the database is `forte`, as in the setup guide.

## A. One-time step: start using migrations on this server

Do this **once**, before the first release that contains a `src/migrations/` folder.

**Why:** on first deploy, `npm run seed` created the tables directly ("dev mode") and left a marker row `dev` in the `payload_migrations` table. While it exists, `npx payload migrate` asks a yes/no question and applies nothing (and `npm run build` can hang waiting). New pages and fields then have no tables. This step tells Payload that the original tables already exist. It changes **no** tables or data, only the `payload_migrations` bookkeeping table.

1. Back up (see B.2).
2. `cd /var/www/forte && sudo git pull origin main && npm ci`
3. Dry run, changes nothing: `node scripts/adopt-migrations.mjs`. A correct result includes `Check passed: all … baseline tables and their columns exist.` If you see `STOP. The database does not match the baseline`, **stop** and send the message to the developer.
4. Apply: `node scripts/adopt-migrations.mjs --yes`
5. Check: `npx payload migrate` prints `No migrations to run` (or applies migrations newer than the baseline) without asking anything.

## B. Routine for every release

1. **Read** `release/<date>-<name>/HUONG-DAN.md`: "Database changed: Yes/No" and "Commands specific to this release".
2. **Back up, only if the database changed:** run the commands in B.2 above (`pg_dump` and `tar` of `media`); both files must be larger than zero bytes or you stop. If "No", no extra backup (but keep the nightly one, section D).
3. **Note the current version** for rollback: `git rev-parse --short HEAD`.
4. **Update**, in this order: `git pull` → `npm ci` → `npx payload migrate` → (release-specific commands, e.g. `npm run seed -- --only careers`) → `npm run build` → `chown` → `systemctl restart forte`. Order matters: the site prerenders pages from the database at build time. **Never** run `npm run seed` without `--only <name>`; it overwrites everything editors changed. With `--only`, it refuses if that page already has content on the server. Keep `.env` and `media/`. If `npx payload migrate` asks "It looks like you've run Payload in dev mode…", do section A first; answer no (Ctrl+C).
5. **Enter content in the live admin** if the release guide has an "Enter content" table (for fields or items added to an existing page): open the screen, enter, **Publish**. Images are in `release/<folder>/anh/`. For a **new page** the content was loaded by the `--only` command. The Site screen may need a new row: Admin → Site → Navigation labels → add a row.
6. **Check:** `systemctl status forte` is `active (running)`; `curl -I http://127.0.0.1:3000` returns `200`; open the new page and the old pages on phone and computer; open the page in Admin → Pages.

## C. Going back

**Code (safe, enough for most problems).** Migrations only add tables or columns, so older code runs fine on the newer database: `git checkout <hash from B.3>`, `npm ci`, `npm run build`, `chown`, `systemctl restart forte`. Return to the latest later with `git checkout main` and B.4.

**Database (only if data is broken).** Restore the B.2 backup: stop the service, drop and recreate the database, `gunzip -c <db backup> | sudo -u postgres psql forte`, restore `media` from the archive, `chown`, start the service (commands in section C above). **Everything edited after the backup is lost.** Roll the code back too.

## D. Nightly backup (recommended)
Backing up only on database changes leaves no copy for a mistake made while entering content. Add the cron line from section D above (`sudo crontab -e`); it keeps 14 days. Copy the folder to another machine now and then.

## E. Troubleshooting
`npm run build` hangs → section A not done. `Missing "…" content. Run npm run seed.` → `npm run seed -- --only <name>`, rebuild. New page 404 → rebuild and restart. Images missing → `chown` on `media/`. `Refusing to seed … already has content` → working as designed; use `--force` only if you really intend to overwrite. Saving the Site screen asks for a missing row → add the new page's label row.
