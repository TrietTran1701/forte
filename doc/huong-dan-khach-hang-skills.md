# Dùng Claude để thêm và sửa trang website · Using Claude to add and change pages

Tiếng Việt ở phần đầu, English ở phần sau.

## Claude làm được gì cho bạn

Bạn nói bằng lời thường, ví dụ "thêm trang Tuyển dụng có ảnh đầu trang và 3 thẻ vị trí". Claude làm cả quy trình:

1. Dựng trang đúng phong cách, màu sắc, chữ và hiệu ứng của các trang hiện có.
2. Nạp chữ và ảnh của bạn vào trang quản trị.
3. Kiểm tra trang trên điện thoại, máy tính bảng, máy tính, kiểm tra khả năng truy cập (chữ rõ, dùng được bằng bàn phím), và tự sửa lỗi.
4. Hỏi bạn một câu cuối cùng: "Lưu thành phiên bản mới chưa?", rồi viết một hướng dẫn ngắn để đưa lên website.

Claude **không** tự đưa lên server. Bước đó là của bạn (xem "Sau khi Claude xong").

## Chuẩn bị máy (làm một lần)

Cần cài: Node.js bản 20.18 trở lên, Git, và Claude Code. Sau đó:
```bash
git clone <địa chỉ kho mã> forte
cd forte
npm install
cp .env.example .env
npm run seed          # chỉ lần đầu, trên máy của bạn
npm run dev           # xem website tại http://localhost:3000
```
Trang quản trị: `http://localhost:3000/admin` (lần đầu sẽ hỏi tạo tài khoản). Mở Claude Code trong thư mục `forte` bằng lệnh `claude`.

## Cách nói chuyện với Claude

- **Thêm trang mới:** "Thêm trang Tuyển dụng gồm ảnh đầu trang, danh sách 3 vị trí dạng thẻ có ảnh và phần liên hệ." Nếu có thiết kế Figma, gửi kèm đường dẫn.
- **Sửa trang có sẵn:** "Thêm một câu mô tả dưới mỗi thẻ ở trang Products", "Làm carousel chậm hơn", "Đổi khoảng cách trên điện thoại".
- **Ảnh:** bỏ vào thư mục `incoming/<tên-trang>/` (Claude tạo sẵn và chỉ cho bạn). Mỗi ảnh nên có bản cho điện thoại và bản cho máy tính; đặt tên có chữ "điện thoại" / "máy tính" (hoặc mobile / desktop) là đủ.
- **Chỉ đổi chữ hoặc đổi ảnh trên trang có sẵn:** không cần Claude. Vào **Admin → Pages → (tên trang)**, sửa, bấm **Publish**. Nếu bạn nhờ Claude việc này, Claude sẽ chỉ bạn đúng chỗ để bấm.

## Sau khi Claude xong

Claude cho bạn biết tên thư mục `release/<ngày>-<tên>/`. Mở file `HUONG-DAN.md` trong đó. File ghi rõ: thay đổi gì, có cần sao lưu không, lệnh riêng của bản này, và cần nhập nội dung gì trên trang admin của website thật. Làm theo cùng với `doc/cap-nhat-len-server.md` (quy trình chuẩn, có cả phần quay lại nếu có sự cố).

## Điều cần nhớ

- Claude chỉ nói "xong" khi mọi kiểm tra đều đạt. Nếu có gì chưa kiểm tra được hoặc là nội dung tạm, Claude sẽ nói rõ.
- **Không bao giờ** chạy `npm run seed` không có `--only <tên>` trên server: lệnh đó ghi đè nội dung đã sửa.
- Ảnh và chữ bạn thêm trên máy của bạn **chưa** có trên website thật cho tới khi làm theo HUONG-DAN.
- Có thắc mắc hay lỗi lạ: gửi nguyên nội dung thông báo cho người phát triển.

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
