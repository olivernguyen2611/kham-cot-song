# Khám Cột Sống

App tra cứu khi khám thần kinh cho người bệnh chấn thương hoặc bệnh lý cột sống: https://olivernguyen2611.github.io/kham-cot-song/

- **Mức**: kéo thước để thấy vùng da, cơ, phản xạ và đốt sống của từng mức tủy, từng rễ, đuôi ngựa, trên người và cột sống 3D.
- **Tìm mức**: nhập dấu hiệu khám được, app gợi ý chỗ tổn thương và việc cần làm.
- **Chấm điểm**: khám nhanh, ISNCSCI, JOA, các bảng phân loại gãy.
- **Hội chứng**: hội chứng tủy, rễ, đuôi ngựa, kèm cơ chế và cách khám.
- **Hướng dẫn**: lưu đồ xử trí có dẫn nguồn, 11 đường mổ xem từng thì, thuốc theo triệu chứng có soát chống chỉ định, công cụ tính (TLICS, TL AOSIS, SLIC, OF, SINS, Meyerding).

App không lưu và không gửi dữ liệu người bệnh. Mở một lần khi có mạng thì sau đó dùng được khi mất mạng.
Kết quả chỉ để tra cứu và gợi ý, không thay cho khám và quyết định của bác sĩ. Trọng số của Tìm mức chưa được kiểm trên người bệnh.

## Phiên khám tại giường

Mở [Khám từng bước](https://olivernguyen2611.github.io/kham-cot-song/#/tim/buoc/1) hoặc nhập tự do tại Định khu. Có thể xem cảnh báo, đi thẳng tới Tổng hợp hoặc quay lại bất kỳ bước nào. Tiến độ đếm riêng cơ và phản xạ theo bệnh cảnh. Một ô NT không được tính là bình thường.

Tại Khám nhanh hoặc ISNCSCI, chọn bảng đích và xác nhận từng bên, từng cơ của cùng lần khám. Phiên chỉ tạo bản sao vào ô trống. Điểm chuyển có dấu mũi tên, nguồn và giờ chuyển. Không tự cập nhật các bản sao khi sửa hoặc xóa nguồn. Nếu các bảng khác nhau, cần đối chiếu trước khi sao chép. Không chuyển cảm giác, NT hay phân loại AIS. C8 và D1 chỉ chuyển giữa hai phiếu điểm do Định khu dùng động tác nhóm ngón.

Ba mẫu Tổng hợp sử dụng Định khu và điểm vận động đã ghi. Cần bổ sung việc thực tế đã xử trí khi bàn giao. Đọc lại bản xem trước và kiểm tra nơi dán. Ca mới xóa phiên và lịch sử hoàn tác trong ứng dụng. Nội dung đã sao chép ra ngoài vẫn thuộc bộ nhớ tạm của thiết bị.

## Sửa app

Trang tĩnh, không cần cài gì để chạy: `python3 -m http.server` rồi mở trình duyệt.

- `data.js` nội dung từng mức và bệnh cảnh, `tinh.js` thuật toán, `luudo.js` lưu đồ, `mo.js` đường mổ, `app.js` và `khung.js` giao diện, `giaodien.js` ô chọn một chạm, hình 3D có thanh kéo, thang điểm, mục lục trong trang.
- `phien.js` điều phối sáu bước, chuyển điểm có xác nhận, gợi ý khám tiếp, mẫu báo cáo và 50 lần thay đổi gần nhất trong RAM.
- `cachdung.js` trang Cách dùng. Đổi giao diện thì chụp lại hình bằng `cong-cu/chup-cach-dung.py`.
- `hoc.js` thuật ngữ và thẻ so sánh, `offline.js` kiểm tra tệp và trạng thái ngoại tuyến.
- `sw.js`, số phiên bản và mã kiểm tra (`integrity`) trong `index.html` do `cong-cu/dung.py` tạo ra, không sửa tay. Sửa thẳng trên GitHub thì Actions "Dựng lại mã kiểm tra" tự chạy sau khoảng một phút. Sửa trên máy thì chạy `python3 cong-cu/dung.py` trước khi đẩy lên.
- Muốn lên số phiên bản lớn (18 thành 19): đổi `VERSION` trong `cong-cu/dung.py`.
- Đổi tệp trong `3d/` thì tăng `BAN3D` trong `khung.js`. Cách dựng: `3d/nguon/DOC.md`.

Giấy phép của hình, phông và thư viện: `GIAYPHEP.txt`.

## Kiểm thử phiên khám

Dùng dữ liệu giả lập. Sau khi dựng mã kiểm tra, chạy các bộ kiểm thử Node và ba bài giao diện trên máy đã có Python Playwright cùng Chromium. Có thể đặt biến môi trường `CHROMIUM_PATH` nếu dùng Chromium cài riêng.

```sh
python3 cong-cu/dung.py --kiem
for f in tests/*.cjs; do node "$f" || exit 1; done
python3 tests/p0-ui.py
python3 tests/p1-ui.py
python3 tests/p2-ui.py
```

Các bài giao diện dùng clipboard giả lập và tắt WebGL. Bài ngoại tuyến sử dụng service worker thật trong ngữ cảnh Chromium mới. Cần thử riêng trên Safari iOS, Chrome Android, bàn phím ảo và nâng cấp từ bản ngoại tuyến cũ.

### Kiểm tra P2 trước khi phát hành

- Nhập sức cơ 4/5, chọn **Khám lại** trên cùng ca và nhập 3/5 cho cùng cơ, cùng bên. Kiểm tra cảnh báo trong **So sánh**. Thử lại với NT hoặc đổi bên để kiểm tra ứng dụng không suy diễn mức giảm.
- Chọn **Ca mới** và kiểm tra cả hai lần khám đã được xóa. Dữ liệu so sánh chỉ nằm trong bộ nhớ của tab và sẽ mất khi tải lại trang.
- Đề nghị bác sĩ rà soát kỹ thuật, điều kiện an toàn và giải thích định khu trên các thẻ theo nguồn liên kết trong `p2.js`. Kiểm thử phần mềm chưa xác nhận độ chính xác lâm sàng.
