# Khám Cột Sống

App tra cứu khi khám thần kinh cho người bệnh chấn thương hoặc bệnh lý cột sống: https://olivernguyen2611.github.io/kham-cot-song/

- **Mức**: kéo thước để thấy vùng da, cơ, phản xạ và đốt sống của từng mức tủy, từng rễ, đuôi ngựa, trên người và cột sống 3D.
- **Tìm mức**: nhập dấu hiệu khám được, app gợi ý chỗ tổn thương và việc cần làm.
- **Chấm điểm**: khám nhanh, ISNCSCI, mJOA, các bảng phân loại gãy.
- **Hội chứng**: hội chứng tủy, rễ, đuôi ngựa, kèm cơ chế và cách khám.
- **Hướng dẫn**: lưu đồ xử trí có dẫn nguồn, 11 đường mổ xem từng thì, thuốc theo triệu chứng có soát chống chỉ định, công cụ tính (TLICS, TL AOSIS, SLIC, OF, SINS, Meyerding).

App không lưu và không gửi dữ liệu người bệnh. Mở một lần khi có mạng thì sau đó dùng được khi mất mạng.
Kết quả chỉ để tra cứu và gợi ý, không thay cho khám và quyết định của bác sĩ. Trọng số của Tìm mức chưa được kiểm trên người bệnh.

## Sửa app

Trang tĩnh, không cần cài gì để chạy: `python3 -m http.server` rồi mở trình duyệt.

- `data.js` nội dung từng mức và bệnh cảnh, `tinh.js` thuật toán, `luudo.js` lưu đồ, `mo.js` đường mổ, `app.js` và `khung.js` giao diện, `giaodien.js` ô chọn một chạm, hình 3D có thanh kéo, thang điểm, mục lục trong trang.
- `cachdung.js` trang Cách dùng. Đổi giao diện thì chụp lại hình bằng `cong-cu/chup-cach-dung.py`.
- `hoc.js` thuật ngữ và thẻ so sánh, `offline.js` kiểm tra tệp và trạng thái ngoại tuyến.
- `sw.js`, số phiên bản và mã kiểm tra (`integrity`) trong `index.html` do `cong-cu/dung.py` tạo ra, không sửa tay. Sửa thẳng trên GitHub thì Actions "Dựng lại mã kiểm tra" tự chạy sau khoảng một phút. Sửa trên máy thì chạy `python3 cong-cu/dung.py` trước khi đẩy lên.
- Muốn lên số phiên bản lớn (18 thành 19): đổi `VERSION` trong `cong-cu/dung.py`.
- Đổi tệp trong `3d/` thì tăng `BAN3D` trong `khung.js`. Cách dựng: `3d/nguon/DOC.md`.

Giấy phép của hình, phông và thư viện: `GIAYPHEP.txt`.
