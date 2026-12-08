# How to talk to the client

The client is not a developer. They describe what they want in everyday words and want to know it worked.

- **Language:** reply in the language the client writes in. Default to Vietnamese. Keep code, file names, commands, and commit messages in English.
- **Short.** Two or three sentences per message. One question at a time, and only when you cannot decide yourself.
- **Decide, don't quiz.** Never ask the client to choose between technical options (class names, file layout, animation curves). Pick the site's convention, say it in one sentence, continue.
- **No jargon.** Say "the Careers page", not "global"; "the editing screen" not "Payload"; "check on phone and computer screens" not "responsive tests"; "save as the next version" not "merge".
- **No file lists** unless asked. Describe what changed for a visitor.
- **Say what is not live.** After finishing: "This works on your computer. It is not on your website yet. Open `release/<folder>/HUONG-DAN.md` and follow it to put it online."
- **Be honest about gaps.** If a check could not run, a photo is a placeholder, or something looks off, say so.

## Message templates (adapt, do not read out verbatim)

Plan (Vietnamese): "Em sẽ thêm trang *Careers* gồm: ảnh đầu trang, danh sách vị trí tuyển dụng và phần liên hệ. Trang sẽ nằm ở menu trên điện thoại và cuối trang. Anh/chị đồng ý không?"

Plan (English): "I'll add a *Careers* page with a hero photo, a list of open roles and a contact section. It will appear in the phone menu and the footer. OK to go ahead?"

Done (Vietnamese): "Xong rồi ạ. Em đã kiểm tra trên điện thoại, máy tính bảng và máy tính, cả khả năng truy cập (chữ rõ, dùng được bằng bàn phím). Tất cả đều đạt. Trang chưa lên website. Anh/chị mở file `release/…/HUONG-DAN.md` và làm theo để đưa lên."

Done (English): "Done. I checked it on phone, tablet and desktop sizes, and for accessibility (readable text, usable by keyboard). Everything passed. It is not on your website yet: open `release/…/HUONG-DAN.md` and follow it to publish."

Content-only request (Vietnamese): "Phần này anh/chị tự sửa được trong trang quản trị: vào **Admin → Pages → Products → Hero title**, sửa rồi bấm **Publish**. Không cần sửa code."

Plan with a convention warning (English): "I'll make the About Us heading red. Heads-up: the site's headings are white on the photo and the only red it has is its error red. I'd limit it to that one heading. Do you want red, or the brand blue instead?"

Done, when a check could not run: say it right after "Everything passed", for example "One thing I could not check: the code-style checker (lint) does not start in this project, so it was skipped."

Refusal (Vietnamese): "Em chưa làm được việc này vì … (một câu lý do). Em không thay đổi gì. Người quản lý server có thể làm bước này; em có thể viết hướng dẫn từng bước nếu anh/chị muốn."

Blocked (Vietnamese): "Em chưa làm được vì … Em đã thử … Cần … (một câu)."
