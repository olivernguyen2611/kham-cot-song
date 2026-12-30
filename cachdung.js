/* Trang Cách dùng: 1 phút, Cơ bản, Nâng cao. Nội dung tĩnh, không đọc và không ghi dữ kiện ca.
   Hình có số trong anh/cd-*.webp chụp bằng cong-cu/chup-cach-dung.py; đổi giao diện thì chụp lại. */
const CachDung=(()=>{
  const lk=(h,t)=>`<a href="#/${h}">${t}</a>`;
  const hinhSo=(id,alt,ds)=>`<figure class="cd-hinh"><img src="anh/cd-${id}.webp" alt="${alt}" width="${HINH[id][0]}" height="${HINH[id][1]}" loading="lazy"><figcaption><ol>${ds.map(x=>`<li>${x}</li>`).join('')}</ol></figcaption></figure>`;
  const oMau=(t,c)=>`<span class="cd-o ${c}">${t}</span>`;
  const ol=ds=>`<ol class="cd-buoc">${ds.map(x=>`<li>${x}</li>`).join('')}</ol>`,ul=ds=>`<ul class="ds">${ds.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  const bg=(dau,ds)=>`<div class="cd-bang"><table>${dau?`<thead><tr>${dau.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead>`:''}<tbody>${ds.map(([a,...b])=>`<tr><th scope="row">${a}</th>${b.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const anh=(id,alt)=>`<img class="cd-anh" src="anh/cd-${id}.webp" alt="${alt}" width="${HINH[id][0]}" height="${HINH[id][1]}" loading="lazy">`;
  /* một bước: chữ ngắn, dưới là hình cắt đúng chỗ cần bấm */
  const buocHinh=ds=>`<ol class="cd-tung">${ds.map(([t,m,id,alt])=>`<li><b>${t}</b><p>${m}</p>${anh(id,alt)}</li>`).join('')}</ol>`;
  /* một ca: bên nhập, bên app trả lời */
  const ca=(t,ds)=>`<h3>${t}</h3>${ds.map(([nhan,m,a1,t1,a2,t2])=>`<div class="cd-ca"><div><small>${nhan}</small>${anh(a1,t1)}</div><div><small>App trả lời</small>${anh(a2,t2)}</div></div><p>${m}</p>`).join('')}`;
  const phut=()=>`${buocHinh([
      ['Hỏi dấu khẩn trước','Có dấu nào thì bấm ngay nút đỏ đó.','b1','Ba nút Khó thở, Tê yên ngựa, Bí tiểu; hai nút sau đang được chọn'],
      ['Chọn bệnh cảnh','Rồi chọn có chấn thương hay không.','b2','Năm bệnh cảnh, đang chọn Đau lưng, chân'],
      ['Ghi dấu khám','Chạm ô để chọn. Ghi cả dấu bình thường (✓).','b3','Bảng cơ: yếu gập mu bàn chân và duỗi ngón chân cái bên phải, dạng háng bình thường'],
      ['Đọc gợi ý','Bấm dòng kết quả ở đáy màn hình.','b4','Kết quả Liệt thần kinh mác bên phải kèm lý do'],
      ['Đưa vào hồ sơ','Đọc lại, sao chép rồi dán. Khám người khác thì bấm Ca mới.','b5','Nút Xem trước và sao chép']])}
    <div class="luu cd-nho" role="note"><b>Ba điều cần nhớ</b>${ul(['Ô trống là <b>chưa khám</b>, không phải bình thường.','Thấy <b>Cần đánh giá khẩn</b> thì xử lý trước.','App <b>không lưu</b> ca. Đóng hoặc tải lại trang là mất.'])}</div>
    <p class="cd-tiep"><a class="nut" href="#/tim">Bắt đầu khám</a> ${lk('cachdung/coban','Xem phần Cơ bản')}</p>`;

  /* [mã, tiêu đề, một dòng tóm tắt, nội dung, từ khóa tìm] */
  const coban=[
    ['thekham','Cách khám tại ô nhập','Cơ, phản xạ và nghiệm pháp',()=>ul([
      'Chạm tên động tác hoặc phản xạ được gạch chân. Trong phiếu ISNCSCI, chạm ô vận động khi chưa chọn bậc nhanh, rồi chọn Cách khám và ghi kết quả. Đóng thẻ để trở về.',
      'Ở Báo động, dùng hàng Cách khám để xem Hoffmann, Babinski và rung giật. Các nút ghi dấu nằm ở hàng riêng. Mở Tra thêm nghiệm pháp và dáng đi để xem các nghiệm pháp bổ sung.',
      'Trong Tổng hợp, mở So sánh các rễ được gợi ý rồi chọn Giải thích vị trí và dấu khám. D1 trong ứng dụng tương ứng T1. Mức thần kinh theo ISNCSCI không phải tên rễ.'
    ]),'hoffmann babinski clonus'],
    ['khamlai','Khám lại cùng người bệnh','Chốt lần trước và so sánh',()=>ul([
      'Ở Định khu hoặc Thang điểm, chọn Khám lại. Chỉ giữ hai lần gần nhất trong RAM. Cần chép dữ kiện cần thiết trước khi đổi mốc. Thao tác này xóa lịch sử hoàn tác và đặt lại lựa chọn xử trí.',
      'Phiếu mới trống. Giữ bệnh cảnh, tình trạng chấn thương và hồ sơ soát thuốc. Hỏi lại dấu nguy hiểm. Thời gian hiển thị là giờ chốt, không phải giờ khởi phát.',
      'Chọn So sánh để xem cùng bên và cùng phiếu. NT là không đánh giá được. Ô trống hoặc NT không thể tính chênh lệch. Xem lại dấu giảm và liên hệ người phụ trách ngay khi nghi nặng lên.',
      'Đối với bệnh nhân khác, luôn chọn Ca mới. Tải lại hoặc đóng trang sẽ mất cả hai lần.'
    ]),'dien tien so sanh kham lai'],
    ['phien','Phiên khám tại giường','Sáu bước và ba mẫu báo cáo',()=>ul([
      'Ở Định khu, chọn '+lk('tim/buoc/1','Khám từng bước')+' hoặc nhập tự do. Dùng số bước để quay lại. Có cảnh báo khẩn thì xem ngay, không chờ điền đủ.',
      'Ở Thang điểm, chọn bảng đích, kiểm tra từng cơ và bên. Chỉ xác nhận nếu cùng lần khám và kỹ thuật. Chỉ chuyển vào ô trống. Ô có mũi tên là bản sao tại giờ chuyển. Sửa hay xóa nguồn không tự sửa bản sao.',
      'Không chuyển điểm cảm giác, NT hoặc AIS. Định khu không suy ra bậc cơ. C8 và D1 không quy đổi sang động tác nhóm ngón.',
      'Chọn Tổng hợp để xem báo cáo nhanh, bệnh án hoặc bàn giao. Đọc lại tình trạng khẩn và dấu chưa khám trước khi chép. Các mẫu chỉ tổng hợp Định khu và vận động đã ghi.',
      'Hoàn tác tối đa 50 thay đổi gần nhất ở Định khu và Thang điểm, kể cả khi đổi bảng. Ca mới xóa luôn lịch sử. Đóng hoặc tải lại trang sẽ mất phiên.'
    ]),'hoàn tác chuyển điểm nguồn tổng hợp bàn giao'],
    ['muc','Năm mục ở đáy màn hình','Cần gì thì vào đâu',()=>bg(null,[
      [lk('','Giải phẫu'),'Kéo thước để xem mỗi mức tủy, mỗi rễ chi phối vùng da, cơ, phản xạ nào'],
      [lk('tim','Định khu'),'Ghi dấu khám, app gợi ý chỗ tổn thương'],
      [lk('diem','Thang điểm'),'Khám nhanh, ISNCSCI đầy đủ, JOA'],
      [lk('benh','Hội chứng'),'Bài đọc từng bệnh, cách khám cơ và phản xạ'],
      [lk('phuluc','Hướng dẫn'),'Lưu đồ, đường mổ, thuốc, công cụ tính']]),'menu'],
    ['khu','Định khu từng bước','Màn hình dùng nhiều nhất',()=>hinhSo('tim','Màn hình Định khu có đánh số từ 1 đến 5',[
      '<b>Bốn tab dấu khám.</b> Số đỏ là số dấu bất thường đã ghi.',
      '<b>Hình người.</b> Ở tab Tê, chạm vào vùng da để ghi tê. Ở tab Cơ, chỗ yếu tô đỏ. Bấm Phóng to để chạm cho dễ, Ẩn hình để lấy chỗ.',
      '<b>Ba nút ghi nhanh</b> cho dấu khẩn. Bấm lại để bỏ, có nút Hoàn tác trong 8 giây.',
      '<b>Bệnh cảnh.</b> Chọn thì app hiện thêm đúng các mục cần hỏi. Bấm lại để bỏ chọn.',
      '<b>Thanh đáy.</b> Mục khám để nhảy tới từng phần, giữa là kết quả, mũi tên để về đầu trang.']),'tê cơ phản xạ hình'],
    ['o','Ý nghĩa từng ô','Trống khác với bình thường',()=>bg(['Ô','Nghĩa'],[
      [oMau('',''),'<b>Chưa khám.</b> App không coi là bình thường'],[oMau('✓','btx'),'<b>Đã khám, bình thường</b>'],[oMau('Yếu','b1x')+oMau('Tăng','b2x'),'<b>Bất thường.</b> Dùng để định khu'],
      [oMau('NT',''),'<b>Không đánh giá được:</b> bó bột, đau, không hợp tác']])+
      '<p>Khám đủ rồi thì dùng <b>Ghi các cơ còn lại là bình thường</b> ở cuối bảng. Chỉ bấm khi đã thử thật, vì các ô này được dùng để loại trừ.</p>','nt chưa khám bình thường'],
    ['ketqua','Đọc kết quả','Đọc từ trên xuống',()=>hinhSo('kq','Phần kết quả có đánh số từ 1 đến 4',[
      '<b>Cần đánh giá khẩn.</b> Luôn đọc trước, có đường dẫn tới lưu đồ.',
      '<b>Chưa ghi.</b> Các thông tin còn thiếu. Bấm vào để nhảy tới chỗ nhập.',
      '<b>Gợi ý định khu</b> kèm các dấu dẫn tới gợi ý đó và việc nên làm.',
      '<b>Xem trước và sao chép</b> để đưa vào hồ sơ.'])+
      '<p>Dấu ✓ là dấu hợp với gợi ý, dấu ✕ là dấu không hợp. Có nhiều dấu ✕ thì nghĩ thêm chẩn đoán khác.</p>','cảnh báo khẩn gợi ý'],
    ['chep','Sao chép, xóa, ca mới','Đọc lại trước khi dán',()=>ul([
      '<b>Xem trước và sao chép:</b> đọc lại toàn bộ chữ rồi mới bấm Sao chép. Bản chép không có tên người bệnh.',
      '<b>Xóa phần này:</b> chỉ xóa mục đang mở.',
      '<b>Ca mới:</b> xóa hết dấu khám, điểm, lưu đồ và thông tin thuốc. Luôn bấm trước khi khám người tiếp theo.']),'copy hồ sơ xóa'],
    ['tim','Tìm nhanh','Gõ không dấu cũng được',()=>'<p>Bấm <b>Tìm</b> ở góc trên rồi gõ tên bệnh, thang điểm, thuốc, đường mổ hoặc chữ viết tắt. Ví dụ: <b>bí tiểu, tê yên ngựa, duoi ngua, tlics, spurling, acdf, zpp</b>.</p>','tra cứu search'],
    ['hoi','Câu hay hỏi','Khi app không như mình nghĩ',()=>[
      ['Chọn 7 dấu mà rễ C7 chỉ khớp 4?','App đã nhận đủ 7. Bốn là số dấu mà riêng rễ C7 giải thích được. Khi một rễ không giải thích đủ, app hiện <b>Nhiều rễ</b> ở trên cùng.'],
      ['Sao vẫn hiện “Chưa rõ chấn thương gần đây”?','App không tự đoán. Chọn Có hoặc Không sau khi hỏi người bệnh.'],
      ['Sao app báo “Chưa đủ dữ kiện để chọn hướng điều trị”?','App chỉ gợi ý điều trị khi đã hỏi đủ dấu cấp cứu, 🚩, cơ thắt và khám rễ hai bên. Bấm các mục ở dòng <b>Chưa ghi</b> để điền nốt. Phần định khu vẫn hiện dù chưa điền đủ.'],
      ['Không thấy hình người?','Bấm <b>Hiện hình</b>. Máy không hỗ trợ 3D thì app dùng hình phẳng, vẫn chạm và nhập như thường.'],
      ['Gợi ý khác với nhận định của mình?','Theo khám lâm sàng. Xem lại các dấu ✕ và các ô còn trống, rồi khám lại dấu nào chưa chắc.']
      ].map(([q,a])=>`<h3>${q}</h3><p>${a}</p>`).join(''),'lỗi hỏi đáp faq']];

  const nangcao=[
    ['te','Ghi vùng tê cho nhanh','Từng khoanh hoặc cả vùng dưới',()=>`<figure class="cd-ba">${anh('te','Ba hình người: tê một khoanh, tê từ một mức trở xuống bên phải, tê từ một mức trở xuống hai bên')}<figcaption><span><b>Từng khoanh</b>Hợp với bệnh rễ</span><span><b>Từ đó xuống, một bên</b>Nghĩ nửa tủy</span><span><b>Từ đó xuống, hai bên</b>Hợp với tổn thương tủy</span></figcaption></figure>`+ul([
      '<b>Tê, giảm chạm</b> là loại thường dùng. <b>Chỉ mất đau, nhiệt</b> dùng khi chạm còn mà kim mất, giúp nhận ra nửa tủy và tủy trước.',
      'Khó chạm đúng trên hình thì kéo thước khoanh bên dưới rồi ghi từng bên.']),'khoanh da cảm giác'],
    ['benhcanh','Bệnh cảnh, dấu cấp cứu và 🚩','Hỏi đủ thì gợi ý mới sát',()=>anh('at','Hai nhóm hỏi: Tim mạch, mạch máu đã tick Không có; Đột quỵ, liệt cấp chưa hỏi')+ul([
      '<b>Tim mạch, đột quỵ, liệt cấp:</b> ba nhóm hỏi trước để không bỏ sót cấp cứu ngoài cột sống.','🚩 là dấu gợi ý bệnh nguy hiểm như ung thư, nhiễm trùng, gãy xương.',
      'Nhóm nào hỏi rồi mà không có thì tick <b>Không có</b>. Đủ các nhóm thì phần đó tự gập lại. Để trống nghĩa là chưa hỏi.','Khám rễ mà bình thường hết: bấm <b>Ghi các ô còn trống trong bảng này là bình thường</b>, rồi tick <b>Đã khám cảm giác, dấu tủy và dáng đi</b>.','App chỉ gợi ý điều trị khi đã hỏi và khám đủ. Còn thiếu gì thì xem dòng <b>Chưa ghi</b>, bấm vào để tới đúng chỗ.',
      'Dấu khám và 🚩 dùng chung khi đổi bệnh cảnh. Nghiệm pháp được giữ riêng theo từng vùng.',
      'Chọn <b>Đau cổ, tay</b> thì có thêm Spurling, dấu tủy. Chọn <b>Đau lưng, chân</b> thì có thêm Lasègue, khập khiễng, mạch chân, cơ thắt.']),'cờ đỏ red flag'],
    ['suyluan','App suy luận thế nào','Để biết khi nào nên tin, khi nào nên ngờ',()=>`<p>App xét theo thứ tự, chỗ nguy hiểm trước:</p>${ol([
      '<b>Cảnh báo khẩn</b> được tính riêng, không phụ thuộc kết quả định khu.',
      '<b>Tủy:</b> có dấu tháp, có mức cảm giác, hai tay hoặc cả tay lẫn chân cùng bị.',
      '<b>Đuôi ngựa:</b> có dấu cơ thắt, yên ngựa hoặc dấu ở hai chân.',
      '<b>Dây thần kinh ngoại biên:</b> cơ yếu đúng một dây, còn cơ cùng rễ nhưng khác dây vẫn mạnh.',
      '<b>Nhiều rễ:</b> rễ hợp nhất vẫn sót từ hai dấu trở lên.',
      '<b>Một rễ:</b> hợp với nhiều dấu nhất và ít dấu bình thường chống lại nhất.'])}
      <p>Cách tính dựa trên rễ chi phối từng cơ và <b>chưa được kiểm định trên người bệnh</b>. App chỉ dùng dấu đã ghi, nên bỏ sót một dấu có thể làm đổi kết quả.</p>`,'thuật toán quy tắc'],
    ['cathu','Ba ca để tập','Nhập thử rồi so kết quả',()=>`<p class="phu">Bấm <b>Ca mới</b> trước và sau khi tập.</p>`+
      ca('1. Bàn chân rũ: dây hay rễ?',[
        ['Nhập ở tab Cơ, dạng háng còn mạnh','Dạng háng còn mạnh nên nghĩ <b>dây mác</b>, không phải rễ L5.','b3','Yếu gập mu và duỗi ngón cái, dạng háng bình thường','b4','Liệt thần kinh mác bên phải'],
        ['Đổi dạng háng thành Yếu','Chỉ một ô đổi mà kết quả chuyển sang <b>rễ L5</b>. Vì vậy cần ghi cả cơ bình thường.','l5','Yếu cả gập mu, duỗi ngón cái và dạng háng','l5kq','Rễ L5 bên phải']])+
      ca('2. Tê yên ngựa, bí tiểu',[['Bấm hai nút đỏ','Chỉ hai dấu là đủ để báo khẩn. Không chờ điền thêm.','b1','Đã chọn Tê yên ngựa và Bí tiểu','duoi','Nghi hội chứng đuôi ngựa, chụp cộng hưởng từ cấp cứu']])+
      ca('3. Yếu cả một tay',[['Yếu cả 7 động tác tay phải','Không rễ nào giải thích đủ, nên app hiện <b>Nhiều rễ</b> và nhắc tìm đám rối cánh tay.','tay','Hình người có tay phải tô đỏ','taykq','Nhiều rễ C5 đến D1 bên phải']]),'ví dụ mẫu luyện tập'],
    ['isncsci','ISNCSCI và Khám nhanh','Chấm mức thần kinh, AIS, ZPP',()=>`<p>${lk('diem/nhanh','Khám nhanh')} dùng tại giường, chỉ cần ranh giới cảm giác, 10 cơ mỗi bên và thăm hậu môn. ${lk('diem/day','ISNCSCI')} dùng khi cần ghi phiếu đủ 134 ô.</p>`+
      hinhSo('day','Phiếu ISNCSCI có đánh số từ 1 đến 5',[
      '<b>Trả lời câu này trước.</b> Bó bột, bệnh thần kinh ngoại biên hoặc đau có thể làm sai kết quả. Chưa trả lời thì app chưa xếp AIS. Chọn Có thì phải ghi phiếu chuẩn bằng tay.',
      '<b>Nhập nhanh:</b> chọn điểm cho các ô trống. Chạm lại điểm để tắt. Đổi bảng sẽ bỏ điểm đang chọn.',
      '<b>Chạm ô</b> để chọn, sửa hoặc xóa điểm. Khám nhanh, ISNCSCI và Định khu ghi riêng. Nếu khác nhau, đối chiếu từng bảng trước khi sao chép.',
      '<b>Điền theo nhóm:</b> tick ô này để điền nhiều ô một lần. App hỏi lại trước khi điền, ô điền nhóm có viền chấm.',
      '<b>Còn thiếu:</b> số ô chưa nhập.'])+ul([
      '<b>NT</b> là không thử được. App thử mọi giá trị có thể của ô NT. Nếu kết quả vẫn đổi thì ghi <b>ND</b>, tức là chưa xác định được. Quá nhiều ô NT thì AIS và ZPP cũng để ND.',
      '<b>AIS E</b> chỉ dùng cho người đã từng có thiếu hụt do tổn thương tủy.',
      'Có bàn phím rời: dùng phím mũi tên để chuyển ô, gõ số hoặc N cho NT.',
      'Chưa rõ AIS, ZPP, DAP là gì thì bấm các nút <b>Tra nhanh</b>.']),'ais zpp nt nd asia'],
    ['thuoc','Soát thuốc theo người bệnh','Nhập một lần, app tự báo',()=>hinhSo('thuoc','Trang Thông tin người bệnh có đánh số từ 1 đến 4',[
      '<b>Tuổi</b> và thời gian đau.',
      '<b>Yếu tố của người bệnh:</b> bệnh thận, dạ dày, thuốc đang dùng và các nhóm khác.',
      '<b>Đã hỏi, Không có:</b> tick để phân biệt với chưa hỏi.',
      '<b>Thanh đáy</b> đếm thuốc chống chỉ định và thuốc nên tránh.'])+
      `<p>Mở từ ${lk('thuoc/nb','Thông tin người bệnh')}. Phần <b>Đơn dự kiến</b> kiểm thêm thuốc trùng nhóm và tương tác. Không thấy cảnh báo không có nghĩa là dùng được: đối chiếu nhãn thuốc và hỏi dược sĩ khi chưa chắc.</p>`,'chống chỉ định tương tác nsaid'],
    ['tracuu','Lưu đồ, đường mổ, công cụ tính','Dùng lúc hội chẩn và học',()=>ul([
      `${lk('phuluc','Lưu đồ')}: trả lời từng bước, app dẫn tới hướng xử trí. Nguồn ghi ở từng bước. Nơi bạn làm có phác đồ riêng thì theo phác đồ đó.`,
      `${lk('phuluc/mo','Đường mổ')}: chạm hướng vào trên mặt cắt, rồi kéo thước để xem từng thì và chỗ dễ tổn thương.`,
      `${lk('phuluc/tinh','Công cụ tính')}: TLICS, AOSIS, SLIC, SINS, OF, Meyerding. Điểm không thay cho khám và phim.`,
      `${lk('','Giải phẫu')}: đổi kiểu tổn thương rồi kéo thước để so tủy hoàn toàn, trung tâm, nửa tủy.`]),'tlics sins mổ'],
    ['mang','Cài app, mất mạng, cập nhật','Mở được khi không có mạng',()=>`${ul([
      '<b>iPhone:</b> mở trang bằng Safari, bấm Chia sẻ, chọn Thêm vào MH chính.',
      '<b>Android:</b> mở bằng Chrome, bấm menu ba chấm, chọn Thêm vào màn hình chính.',
      'Cuối mỗi trang có dòng phiên bản. Ghi <b>Sẵn sàng ngoại tuyến</b> thì dùng được khi mất mạng, trừ các liên kết nguồn.',
      '<b>Cập nhật:</b> bản mới tải ngầm và chờ, để không ngắt ca đang khám. Đóng hẳn app rồi mở lại, có khi phải hai lần.',
      'Báo <b>Chưa tải đủ ứng dụng</b>: kiểm tra mạng, đợi một hai phút rồi bấm Tải lại.'])}`,'offline ngoại tuyến phiên bản cài đặt'],
    ['gioihan','Giới hạn cần biết','Đọc trước khi dùng cho người bệnh',()=>ul([
      'App hỗ trợ khám và tra cứu, không thay chẩn đoán của bác sĩ và hình ảnh học.',
      'Bệnh não, bệnh cơ, bệnh nơron vận động chỉ được nhắc ở vài tình huống. App không tầm soát các bệnh này.',
      'Vùng da và rễ chi phối khác nhau giữa từng người.',
      'Dấu do người khám ghi. Khám sai hoặc ghi nhầm bên thì gợi ý cũng sai.',
      'App không ghi tên, không lưu và không gửi dữ kiện ca. Phần chữ đã sao chép thì do bạn bảo quản.']),'an toàn trách nhiệm dữ liệu']];

  const TAB=[['phut','1 phút'],['coban','Cơ bản'],['nangcao','Nâng cao']],PHAN={coban,nangcao};
  const HINH={tim:[780,1520],kq:[780,1670],day:[780,2000],thuoc:[780,1520],at:[780,1266],b1:[780,136],b2:[780,242],b3:[780,368],b4:[780,480],b5:[780,151],l5:[780,368],l5kq:[780,565],duoi:[780,428],tay:[780,744],taykq:[780,938],te:[780,544]};
  function trang(tab,muc){
    tab=PHAN[tab]?tab:'phut';
    trangTron(mu('Cách dùng',{lui:luiPL,them:`<div class="che" role="group" aria-label="Mức chi tiết">${nutc(TAB,tab)}</div>`})+'<div class="nd cachdung"></div>');
    batChon($('.mu .che'),k=>{history.replaceState(null,'','#/cachdung'+(k==='phut'?'':'/'+k));di()});
    const n=$('.nd'),ds=PHAN[tab];
    if(!ds){n.innerHTML=phut();return}
    n.innerHTML=ds.map(([k,t,m,f],i)=>`<details class="cd-muc" id="cd-${k}"${(muc?k===muc:!i)?' open':''}><summary><span><b>${t}</b><small>${m}</small></span></summary><div class="cd-nd">${f()}</div></details>`).join('')+
      `<p class="cd-tiep">${tab==='coban'?lk('cachdung/nangcao','Xem phần Nâng cao'):lk('tim','Về Định khu')}</p>`;
    if(muc)requestAnimationFrame(()=>$('#cd-'+muc)?.scrollIntoView({block:'start'}))
  }
  const chiMuc=()=>[['Cách dùng trong 1 phút','cachdung','hướng dẫn sử dụng manual'],...Object.entries(PHAN).flatMap(([p,ds])=>ds.map(([k,t,m,,tu])=>[t,`cachdung/${p}/${k}`,m+' '+tu]))];
  return{trang,chiMuc}
})();
