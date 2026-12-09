# Release files

After the client says yes to "save as the next version" and the change is merged to `main`, write a folder `release/<yyyy-mm-dd>-<short-name>/` (use today's date and the page slug or change name) and commit it. The client follows it to put the change on their server. Write in Vietnamese first, English underneath, short and exact. Never include secrets, passwords, server names, or IP addresses.

The standing, step-by-step server routine is in `doc/cap-nhat-len-server.md`. `HUONG-DAN.md` only lists what is **specific to this change** and links to that routine.

## `HUONG-DAN.md` template

```markdown
# Bản cập nhật: <tên ngắn> · Release: <short name>   (<yyyy-mm-dd>)

## Thay đổi gì / What changed
<2–4 câu, ngôn ngữ đơn giản, theo góc nhìn của khách truy cập. / 2–4 plain sentences, visitor's point of view.>

## Trước khi cập nhật / Before you update
- Cơ sở dữ liệu có thay đổi / Database changed: **Có / Yes** | **Không / No**
  - Nếu Có: sao lưu trước (mục 3 "Sao lưu" trong `doc/cap-nhat-len-server.md`). / If Yes: back up first (section 3 of the routine).
- Lần đầu dùng hệ thống migration trên server này? / First release with migrations on this server?
  Làm "Bước một lần" trong `doc/cap-nhat-len-server.md` trước. / Do the one-time step in the routine first.

## Lệnh riêng cho bản này / Commands specific to this release
<Only if needed, for example for a new page:>
```bash
npm run seed -- --only <slug>      # nạp nội dung ban đầu cho trang mới / loads the new page's first content
```
Không bao giờ chạy `npm run seed` không có `--only`. / Never run `npm run seed` without `--only`.

## Nhập nội dung trên trang admin / Enter content in the live admin
<Only for changes to existing pages that add fields or items. List only NEW fields. Table: Admin screen → field → value. Images are in `release/<folder>/anh/`, named like the field. Never list content the client already edited.>

## Kiểm tra sau khi cập nhật / Check afterwards
- Mở / Open: `/<slug>` (and any page that shares what changed)
- Trên điện thoại và máy tính: <what to look at> / On phone and computer: <what to look at>
- Trang admin: Admin → Pages → <Name>: <what should be there>

## Nội dung tạm / Placeholder content
<Every text or photo that is a placeholder and should be replaced in the admin. "None" if none.>

## Cách quay lại / How to go back
Xem "Quay lại" trong `doc/cap-nhat-len-server.md`. Commit trước bản này / The commit before this release: `<short hash of main before the merge>` (get it with `git rev-parse --short main` **before** merging)
```

## `anh/` and `noi-dung.md`
Only when the release adds fields or items to an **existing** page (a new page uses `npm run seed -- --only <slug>`, because its images ship in `public/images/<slug>/`). Then add `noi-dung.md` (a table: admin screen, field label, value to type) and copy the new images into `anh/`, named after the field (for example `hero-desktop.webp`). Do not include fields or images the client already has live.

## Always say these three things in the summary to the client
1. It works on their computer; it is not on the website yet.
2. The file to open: `release/<folder>/HUONG-DAN.md`.
3. Whether a backup is needed before updating (only if the database changed).
