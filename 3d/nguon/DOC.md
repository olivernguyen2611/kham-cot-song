# Mô hình 3D của app Khám cột sống

- `ba-chieu.js`, `san-khau.js`: mã vẽ. Đóng gói cùng three.js 0.180 thành `../san-khau.min.js`:
  `npx esbuild san-khau.js --bundle --minify --format=esm --target=es2020 --outfile=../san-khau.min.js`
- `luoi/`: các bước dựng lưới từ BodyParts3D (gói npm `@dagno/anatomy-model` 0.1.2). Đường dẫn trong đó là của máy đã dựng, muốn chạy lại thì sửa.
  Thứ tự: da3, khoanh, da4, xem3, co2, xs, xs2, duong, nap, goi, diem. `anh.py` dựng ảnh bìa trong `anh/` (tệp `l-*.webp` là ảnh nhỏ cho lưu đồ), `bieutuong.py` vẽ biểu tượng.
- Đổi tệp trong `3d/` thì tăng `M` trong `sw.js` và `BAN3D` trong `khung.js`.

Phần không có trong BodyParts3D, tự dựng: tủy, rễ, đuôi ngựa, nhân đĩa thoát vị, dây chằng vàng dày, cơ lưng rộng, các lớp cân.

Cơ cạnh sống: `nhom.py` cho một nhóm `lungsau`; sau khi gói, nhóm này được chia thành `ls0`–`ls10` theo độ cao thân đốt (bước cuối, chỉ đổi mã nhóm trong `co.bin` và `nhom.json`). Tối đa 64 nhóm, đang dùng đủ 64.

Trạng thái truyền vào `SanKhau.dat()` cho hình trong bài: `truot:{tren:'L4',p:0..1.2,eo,vach}` (đốt `tren` và các đốt trên nó dời ra trước p lần bề trước sau mặt trên đốt dưới; `eo` thì cung sau ở lại; `vach` vẽ mốc 25–100%), `hep:0..1` (dây chằng vàng dày ở tầng `khoi.dia`), `khoi.o:'ngoai'` (thoát vị ngoài lỗ), `toi` (đốt cần nhìn), `phong` (phóng gần), `do` (độ đậm chỗ ép), `chiThan` (chỉ tô thân đốt). Đây là hình minh họa, không theo số đo của người thật.
