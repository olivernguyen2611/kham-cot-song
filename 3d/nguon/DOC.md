# Mô hình 3D của app Khám cột sống

- `ba-chieu.js`, `san-khau.js`: mã vẽ. Đóng gói cùng three.js 0.180 thành `../san-khau.min.js`:
  `npx esbuild san-khau.js --bundle --minify --format=esm --target=es2020 --outfile=../san-khau.min.js`
- `luoi/`: các bước dựng lưới từ BodyParts3D (gói npm `@dagno/anatomy-model` 0.1.2). Đường dẫn trong đó là của máy đã dựng, muốn chạy lại thì sửa.
  Thứ tự: da3, khoanh, da4, xem3, co2, xs, xs2, duong, nap, goi, diem. `anh.py` dựng 6 ảnh bìa, `bieutuong.py` vẽ biểu tượng.
- Đổi tệp trong `3d/` thì tăng `M` trong `sw.js` và `BAN3D` trong `khung.js`.

Phần không có trong BodyParts3D, tự dựng: tủy, rễ, đuôi ngựa, nhân đĩa thoát vị, cơ lưng rộng, các lớp cân.

Cơ cạnh sống: `nhom.py` cho một nhóm `lungsau`; sau khi gói, nhóm này được chia thành `ls0`–`ls10` theo độ cao thân đốt (bước cuối, chỉ đổi mã nhóm trong `co.bin` và `nhom.json`). Tối đa 64 nhóm, đang dùng đủ 64.
