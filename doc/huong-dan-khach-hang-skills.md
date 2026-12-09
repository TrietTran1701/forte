# Hướng dẫn dùng Claude để thêm và chỉnh sửa trang website

*Phần tiếng Việt ở bên dưới. English version ở phần tiếp theo.*

## 1. Bạn có thể nhờ Claude làm những gì?

Thay vì phải tự sửa code, bạn chỉ cần mô tả điều mình muốn bằng ngôn ngữ thông thường.

Ví dụ: *"Thêm trang Tuyển dụng, có một ảnh lớn ở đầu trang và 3 thẻ giới thiệu các vị trí đang tuyển."*

Claude sẽ thực hiện các công việc sau:

- **Tạo hoặc chỉnh sửa giao diện:** Làm trang mới theo phong cách của website hiện tại, từ màu sắc, font chữ đến cách bố trí và hiệu ứng.
- **Cập nhật nội dung:** Đưa nội dung và hình ảnh bạn cung cấp vào trang quản trị (Admin).
- **Kiểm tra giao diện:** Mở trang ở các kích thước màn hình khác nhau như điện thoại, máy tính bảng và máy tính để kiểm tra xem có bị lỗi hiển thị không.
- **Kiểm tra khả năng sử dụng:** Đảm bảo chữ dễ đọc, các thành phần hiển thị hợp lý và website có thể sử dụng bằng bàn phím.
- **Sửa lỗi và bàn giao:** Tự sửa những lỗi phát hiện được, sau đó hỏi bạn có muốn lưu lại thành một phiên bản mới không. Nếu bạn đồng ý, Claude sẽ tạo một thư mục chứa bản cập nhật và hướng dẫn đưa lên website thật.

**Lưu ý:** Claude chỉ chuẩn bị bản cập nhật trên máy tính của bạn, không tự đưa thay đổi lên website đang hoạt động. Bạn cần thực hiện thêm bước cập nhật server sau khi Claude hoàn thành.

## 2. Chuẩn bị máy tính (chỉ cần làm một lần)

Trước khi sử dụng, máy tính cần cài đặt 3 công cụ:

- **Node.js:** Phiên bản 20.18 trở lên.
- **Git:** Dùng để tải và quản lý mã nguồn.
- **Claude Code:** Công cụ cho phép Claude đọc và chỉnh sửa code trực tiếp trên máy tính.

Sau khi cài đặt xong, mở Terminal và chạy lần lượt các lệnh sau:

```bash
git clone <địa chỉ kho mã> forte
cd forte
npm install
cp .env.example .env
npm run seed
npm run dev
```

Ý nghĩa của từng lệnh:

| Lệnh | Mục đích |
|---|---|
| `git clone ...` | Tải mã nguồn website về máy, lưu trong thư mục `forte`. |
| `cd forte` | Đi vào thư mục chứa mã nguồn. |
| `npm install` | Cài đặt các thư viện mà website cần để chạy. |
| `cp .env.example .env` | Tạo file cấu hình môi trường từ file mẫu. |
| `npm run seed` | Tạo dữ liệu ban đầu cho website (chỉ chạy lần đầu trên máy cá nhân). |
| `npm run dev` | Khởi động website để xem và kiểm tra trên máy tính. |

Sau khi chạy `npm run dev`, bạn có thể truy cập:

- Website: http://localhost:3000
- Trang quản trị: http://localhost:3000/admin

Lần đầu vào trang quản trị, hệ thống sẽ hướng dẫn bạn tạo tài khoản.

**Để bắt đầu làm việc với Claude:** Mở một cửa sổ Terminal mới, đi vào thư mục `forte` và chạy:

```bash
claude
```

## 3. Cách yêu cầu Claude thực hiện công việc

Bạn không cần biết code để giao việc cho Claude. Chỉ cần mô tả rõ kết quả mong muốn.

**Trường hợp 1: Tạo trang mới**

Ví dụ:

> Thêm trang Tuyển dụng gồm một ảnh lớn ở đầu trang, danh sách 3 vị trí đang tuyển (mỗi vị trí hiển thị dạng thẻ có ảnh) và phần thông tin liên hệ ở cuối trang.

Nếu đã có bản thiết kế trên Figma, hãy gửi thêm đường dẫn để Claude dựa vào đó triển khai giao diện.

**Trường hợp 2: Chỉnh sửa trang hiện có**

Ví dụ:

- Thêm một câu mô tả ngắn bên dưới mỗi thẻ ở trang Products.
- Làm cho hiệu ứng chuyển ảnh trong carousel chậm hơn.
- Điều chỉnh khoảng cách giữa các thành phần khi xem trên điện thoại.

Bạn nên mô tả cụ thể vị trí cần sửa và kết quả mong muốn để Claude dễ thực hiện đúng ý.

**Trường hợp 3: Cung cấp hình ảnh cho trang**

Nếu muốn sử dụng ảnh riêng, hãy đưa ảnh vào thư mục:

```text
incoming/<tên-trang>/
```

Claude sẽ tạo thư mục này và hướng dẫn bạn đặt ảnh vào đúng vị trí.

Để ảnh hiển thị tốt trên mọi thiết bị, nên chuẩn bị mỗi ảnh thành 2 phiên bản:

- Ảnh dành cho máy tính (desktop).
- Ảnh dành cho điện thoại (mobile).

Bạn có thể đặt tên file có chứa `desktop` hoặc `mobile` để dễ phân biệt.

**Trường hợp 4: Chỉ thay chữ hoặc đổi ảnh trên trang có sẵn**

Nếu bạn chỉ muốn sửa nội dung hoặc thay ảnh, không cần nhờ Claude can thiệp vào code.

Thực hiện trực tiếp trên trang quản trị:

1. Mở trang Admin.
2. Chọn **Pages**.
3. Chọn trang cần chỉnh sửa.
4. Thay nội dung hoặc hình ảnh.
5. Nhấn **Publish** để cập nhật.

Nếu bạn chưa biết thao tác ở đâu, có thể hỏi Claude. Claude sẽ hướng dẫn bạn tìm đúng mục cần chỉnh sửa.

## 4. Sau khi Claude hoàn thành

Khi hoàn tất, Claude sẽ cung cấp tên thư mục chứa bản cập nhật, có dạng:

```text
release/<ngày>-<tên>/
```

Bạn cần mở file `HUONG-DAN.md` bên trong thư mục đó.

Đây là tài liệu hướng dẫn đưa bản cập nhật lên website. Trong đó có các thông tin:

- **Những gì đã thay đổi:** Các trang, giao diện hoặc chức năng được thêm mới hay chỉnh sửa.
- **Có cần sao lưu không:** Những dữ liệu hoặc nội dung nào cần sao lưu trước khi cập nhật.
- **Các lệnh cần chạy:** Những lệnh cần thiết để áp dụng bản cập nhật này.
- **Nội dung cần cập nhật trên Admin:** Những hình ảnh hoặc nội dung cần nhập thêm trên trang quản trị của website thật.

Khi đưa website lên server, hãy làm theo cả hai tài liệu:

1. `release/<ngày>-<tên>/HUONG-DAN.md`: Hướng dẫn riêng cho bản cập nhật vừa tạo.
2. `doc/cap-nhat-len-server.md`: Quy trình cập nhật website lên server, bao gồm cả cách khôi phục phiên bản trước nếu xảy ra lỗi.

**Không nên bỏ qua hai tài liệu này hoặc tự chạy các lệnh cập nhật khi chưa hiểu chúng làm gì.**

## 5. Một số lưu ý quan trọng

- **Claude chỉ báo hoàn thành khi các bước kiểm tra đã đạt yêu cầu.** Nếu có phần nào chưa kiểm tra được hoặc vẫn đang dùng nội dung mẫu, Claude sẽ thông báo để bạn biết.
- **Không chạy `npm run seed` trên server nếu không có tham số `--only <tên>`.** Lệnh seed không giới hạn có thể ghi đè nội dung đã được chỉnh sửa trên website thật.
- **Thay đổi trên máy tính cá nhân chưa tự động xuất hiện trên website thật.** Bạn cần thực hiện quy trình cập nhật server theo hướng dẫn ở mục 4.
- **Nếu gặp lỗi hoặc thông báo bất thường:** Hãy sao chép toàn bộ nội dung thông báo và gửi cho người phụ trách phát triển để được hỗ trợ.

---

# English

## What Claude does for you
You describe what you want in plain words, for example "add a Careers page with a hero photo and 3 role cards". Claude does the whole job: builds the page in the site's existing style, colours, type and motion; loads your text and photos into the admin; checks it on phone, tablet and desktop sizes and for accessibility (readable text, usable by keyboard) and fixes what it finds; asks one last question, "Save this as the next version?", and writes a short guide for putting it online. Claude does **not** put it on the server itself; that step is yours.

## One-time setup
Install Node.js 20.18 or newer, Git and Claude Code, then `git clone`, `npm install`, `cp .env.example .env`, `npm run seed` (first time only, on your own computer), `npm run dev` (site at http://localhost:3000, admin at /admin). Run `claude` inside the `forte` folder.

## How to ask
- **New page:** "Add a Careers page with a hero photo, 3 role cards with photos, and a contact section." Include a Figma link if you have one.
- **Change a page:** "Add a one-line description under each card on Products", "Make the carousels slower".
- **Photos:** put them in `incoming/<page-name>/` (Claude creates it and tells you). Have a phone version and a desktop version of each, named with "mobile" / "desktop".
- **Only changing words or swapping a photo on an existing page:** no Claude needed. Admin → Pages → (page), edit, **Publish**.

## After Claude finishes
Open `release/<date>-<name>/HUONG-DAN.md`: what changed, whether to back up first, release-specific commands, and what to enter in the live admin. Follow it together with `doc/cap-nhat-len-server.md` (standard routine, including how to go back).

## Remember
Claude only says "done" when every check passed, and it tells you about anything unchecked or placeholder. **Never** run `npm run seed` without `--only <name>` on the server: it overwrites edited content. What you add on your own computer is **not** on the real website until you follow the release guide.
