/* Nội dung lâm sàng. D = ngực (T). Mốc da và cơ chính theo ISNCSCI. */
const hien=k=>k.replace('S4-5','S4–5');
const TENDA={C2:'ụ chẩm, sau tai',C3:'hõm trên đòn',C4:'đỉnh vai, khớp cùng đòn',C5:'mặt ngoài nếp khuỷu',C6:'mu ngón cái, đốt gần',C7:'mu ngón giữa, đốt gần',C8:'mu ngón út, đốt gần',D1:'mặt trong nếp khuỷu',D2:'đỉnh hõm nách',D3:'khoang liên sườn 3',D4:'ngang núm vú',D5:'giữa núm vú và mũi ức',D6:'ngang mũi ức',D7:'một phần tư đường từ mũi ức xuống rốn',D8:'giữa mũi ức và rốn',D9:'ba phần tư đường từ mũi ức xuống rốn',D10:'ngang rốn',D11:'giữa rốn và nếp bẹn',D12:'giữa nếp bẹn',L1:'ngay dưới nếp bẹn, giữa điểm D12 và L2',L2:'mặt trước trong đùi, giữa bẹn và gối',L3:'mặt trong đùi, ngay trên gối',L4:'mắt cá trong',L5:'mu chân, gốc ngón 3',S1:'mặt ngoài gót',S2:'giữa hố khoeo',S3:'ụ ngồi','S4-5':'sát quanh hậu môn'};
/* đoạn tủy nằm ngang thân đốt nào, theo quy tắc gần đúng */
const DOT={C2:'C1–C2',C3:'C2',C4:'C3',C5:'C4',C6:'C5',C7:'C6',C8:'C7',D1:'C7–D1',D2:'D1',D3:'D1',D4:'D2',D5:'D3',D6:'D4',D7:'D5',D8:'D6',D9:'D6–D7',D10:'D7',D11:'D8',D12:'D9',L1:'D10',L2:'D10',L3:'D11',L4:'D11',L5:'D12',S1:'D12',S2:'L1',S3:'L1','S4-5':'L1'};
const DSDOT=['C1','C2','C3','C4','C5','C6','C7',...Array.from({length:12},(_,i)=>'D'+(i+1)),'L1','L2','L3','L4','L5'];
const DOTRA={C1:'C2',C2:'C3',C3:'C4',C4:'C5',C5:'C6',C6:'C7',C7:'C8',D1:'D3',D2:'D4',D3:'D5',D4:'D6',D5:'D7',D6:'D8',D7:'D10',D8:'D11',D9:'D12',D10:'L1',D11:'L3',D12:'L5',L1:'S2'};

/* cách khám cơ chính: [tên, cơ, cách làm, hình] */
const KHAMCO={
C5:['Gấp khuỷu','Nhị đầu, cánh tay','Khuỷu gấp 90 độ, bàn tay ngửa. Người khám kéo cổ tay xuống.','kg'],
C6:['Duỗi cổ tay','Duỗi cổ tay quay','Cổ tay duỗi hết. Người khám đẩy mu bàn tay xuống.','cd'],
C7:['Duỗi khuỷu','Tam đầu','Vai gấp 90 độ, khuỷu gấp 45 độ. Người khám đẩy cẳng tay về phía gấp.','kd'],
C8:['Gấp ngón giữa','Gấp ngón sâu','Giữ thẳng các khớp gần, bệnh nhân gấp đốt xa ngón giữa. Người khám kéo đốt xa ra.','ng'],
D1:['Dạng ngón út','Dạng ngón út','Ngón út dạng hết. Người khám đẩy ngón út khép vào.','nx'],
L2:['Gấp háng','Thắt lưng chậu','Háng gấp 90 độ. Người khám đẩy đùi xuống. Chấn thương cột sống cấp: không gấp háng quá 90 độ.','hg'],
L3:['Duỗi gối','Tứ đầu đùi','Gối gấp 15 độ. Người khám đẩy cẳng chân xuống.','gd'],
L4:['Gập mu bàn chân','Chày trước','Bàn chân gập hết về phía mu. Người khám đẩy bàn chân xuống.','cg'],
L5:['Duỗi ngón chân cái','Duỗi ngón cái dài','Ngón cái duỗi hết. Người khám đẩy ngón cái xuống.','cai'],
S1:['Gập lòng bàn chân','Bụng chân, dép','Gối duỗi, bàn chân đạp hết xuống. Người khám đẩy ngược lên. Đi lại được thì cho kiễng một chân 10 lần.','cn']};
const KHAMTHEM={
vai:['Dạng vai','Delta (C5)','Cánh tay dạng ngang vai. Người khám ấn xuống.','vai'],
hd:['Dạng háng','Mông nhỡ (L5)','Chân dạng ra ngoài. Người khám đẩy vào. Đứng một chân mà chậu xệ là yếu (Trendelenburg).','hd'],
gg:['Gấp gối','Cơ sau đùi (L5–S1)','Bệnh nhân nằm sấp, gấp gối. Người khám kéo cẳng chân xuống.','gg']};
const KHAMPX={
nd:['Nhị đầu','C5–C6','Ngón cái người khám đè lên gân ở nếp khuỷu, gõ lên ngón mình. Cẳng tay gấp nhẹ.','pnd','C5'],
tq:['Trâm quay','C6','Gõ đầu dưới xương quay. Cẳng tay gấp nhẹ.','ptq','C6'],
td:['Tam đầu','C7','Đỡ cánh tay, cẳng tay thả lỏng. Gõ gân ngay trên mỏm khuỷu. Cẳng tay duỗi ra.','ptd','C7'],
goi:['Gối','L3–L4','Chân thõng. Gõ gân bánh chè. Cẳng chân đá ra.','pgoi','L3'],
got:['Gót','S1','Gập nhẹ bàn chân lên rồi gõ gân gót. Bàn chân đạp xuống.','pgot','S1']};

/* rễ */
const RE={
C2:{dau:'Vùng chẩm, sau tai',yeu:'Không thử được bằng tay',px:'Không có',nham:['Đau đầu do căng cơ, đau dây chẩm lớn']},
C3:{dau:'Gáy, góc hàm, hõm trên đòn',yeu:'Khó phát hiện',px:'Không có',nham:['Đau cơ thang, đau mặt khớp C2–C3']},
C4:{dau:'Cổ thấp, cơ thang, đỉnh vai',yeu:'Khó phát hiện (cơ thang, nâng vai)',px:'Không có',dia:'C3–C4',nham:['Đau khớp cùng đòn: ấn khớp đau, khép tay qua ngực đau']},
C5:{dau:'Cổ, vai, mặt ngoài cánh tay',yeu:'Dạng vai, gấp khuỷu',co:['vai','C5'],px:'Nhị đầu giảm',dia:'C4–C5',nham:['Rách chóp xoay: đau khi dạng vai, không tê, gấp khuỷu bình thường','Liệt thần kinh nách: chỉ yếu delta, gấp khuỷu vẫn mạnh, tê một mảng nhỏ ngoài vai']},
C6:{dau:'Mặt ngoài cánh tay và cẳng tay, tới ngón cái, ngón trỏ',yeu:'Duỗi cổ tay, gấp khuỷu',co:['C6','C5'],px:'Trâm quay và nhị đầu giảm',dia:'C5–C6',nham:['Hội chứng ống cổ tay: tê ngón 1 đến 3, nặng về đêm, Phalen và Tinel dương. Duỗi cổ tay và phản xạ bình thường']},
C7:{dau:'Mặt sau cánh tay và cẳng tay, tới ngón giữa',yeu:'Duỗi khuỷu, gấp cổ tay, duỗi các ngón',co:['C7'],px:'Tam đầu giảm',dia:'C6–C7',nham:['Liệt thần kinh quay: rớt cổ tay nhưng gấp cổ tay (thần kinh giữa) còn mạnh, tê mu tay khe ngón 1–2']},
C8:{dau:'Mặt trong cẳng tay, tới ngón nhẫn, ngón út',yeu:'Gấp các ngón, duỗi ngón trỏ, các cơ bàn tay',co:['C8','D1'],px:'Không có phản xạ riêng',dia:'C7–D1',nham:['Liệt thần kinh trụ: tê chia đôi ngón nhẫn, không tê cẳng tay trong. Dạng ngón cái và duỗi ngón trỏ còn mạnh. C8 thì yếu cả hai']},
D1:{dau:'Mặt trong khuỷu và cánh tay',yeu:'Dạng khép các ngón',co:['D1'],px:'Không có',dia:'D1–D2',nham:['U đỉnh phổi: tìm sụp mi, co đồng tử cùng bên (Horner), sụt cân','Hội chứng lối thoát ngực']},
L1:{dau:'Vùng bẹn',yeu:'Khó phát hiện, có khi gấp háng hơi yếu',px:'Không có',dia:'D12–L1',nham:['Thoát vị bẹn, bệnh khớp háng: xoay trong háng đau']},
L2:{dau:'Mặt trước đùi phần trên',yeu:'Gấp háng',co:['L2'],px:'Gối có thể giảm nhẹ',dia:'L1–L2',nham:['Chèn ép thần kinh bì đùi ngoài: tê mặt ngoài đùi, không yếu cơ, phản xạ bình thường']},
L3:{dau:'Mặt trước đùi, tới mặt trong gối',yeu:'Duỗi gối, gấp háng, khép háng',co:['L3','L2'],px:'Gối giảm',dia:'L2–L3',nham:['Liệt thần kinh đùi: yếu duỗi gối nhưng khép háng (thần kinh bịt) còn mạnh, tê lan xuống mặt trong cẳng chân']},
L4:{dau:'Mặt trước đùi, gối, mặt trong cẳng chân',yeu:'Duỗi gối, gập mu bàn chân',co:['L4','L3'],px:'Gối giảm',dia:'L3–L4',nham:['Liệt thần kinh đùi: gập mu bàn chân vẫn mạnh','Thoái hóa khớp gối, khớp háng: đau theo vận động khớp, phản xạ bình thường']},
L5:{dau:'Mông, mặt ngoài đùi và cẳng chân, tới mu chân, ngón cái',yeu:'Duỗi ngón cái, gập mu bàn chân, dạng háng',co:['L5','L4','hd'],px:'Không có phản xạ thường quy',dia:'L4–L5',nham:['Liệt thần kinh mác: rớt bàn chân nhưng lật trong bàn chân và dạng háng còn mạnh. L5 thì yếu cả ba']},
S1:{dau:'Mông, mặt sau đùi và bắp chân, tới gót, bờ ngoài bàn chân',yeu:'Gập lòng bàn chân, gấp gối, duỗi háng',co:['S1','gg'],px:'Gót giảm',dia:'L5–S1',nham:['Tổn thương thần kinh chày: yếu gập lòng nhưng duỗi háng (mông lớn) còn mạnh','Đau cách hồi mạch máu: bắt mạch mu chân, chày sau']},
S2:{dau:'Mặt sau đùi, hố khoeo',yeu:'Gập các ngón chân, cơ thắt nếu bị hai bên',px:'Hành hang',nham:['Nang Tarlov, u xương cùng, gãy xương cùng']},
S3:{dau:'Mông trong, đáy chậu',yeu:'Cơ thắt',px:'Hành hang',nham:['Bệnh lý hậu môn, tuyến tiền liệt, phụ khoa']},
'S4-5':{dau:'Quanh hậu môn, sinh dục',yeu:'Cơ thắt hậu môn, bàng quang',px:'Hậu môn, hành hang',nham:['Bệnh lý hậu môn trực tràng']}};
for(let i=2;i<=12;i++)RE['D'+i]={dau:`Đau vòng quanh ${i<7?'ngực':i<11?'bụng trên':'bụng dưới'}, tăng khi ho hoặc xoay người`,yeu:i<7?'Khó phát hiện':'Thành bụng cùng bên phình khi ho',px:i<7?'Không có':'Phản xạ da bụng cùng bên có thể mất',nham:['Zona: tìm mụn nước theo dải','Tim, phổi, bụng ngoại khoa','Thoát vị đĩa ngực hiếm. Nghĩ lao, u, xẹp đốt sống trước']};

/* năm kiểu tổn thương tủy. kht: không hoàn toàn, chưa rõ kiểu, chỉ mở từ kết quả chấm điểm */
const TYPE={
kht:{ten:'Tổn thương tủy không hoàn toàn',vd:'Còn một phần',s:'Còn một phần',d:'Còn một phần'},
ht:{ten:'Tổn thương tủy hoàn toàn',vd:'Không bảo tồn vận động cùng',s:'Có thể còn từng vùng dưới mức',d:'Không bảo tồn châm kim S4–5',
 cc:'Gãy trật: đốt trên trượt ra trước. Tủy bị nghiến giữa cung sau của đốt trên và thân đốt dưới.',
 vi:'Hình minh họa một trường hợp. AIS A là không bảo tồn cảm giác và vận động cùng (S4–5, DAP và VAC) theo ISNCSCI. Có thể còn vùng bảo tồn một phần dưới mức tổn thương. Không suy ra đứt tủy giải phẫu.',tl:'Ghi điều kiện và thời điểm khám, khám lại nối tiếp. Phản xạ hành hang không quyết định phân độ AIS.',keo:'Kéo để đốt trên trượt'},
tt:{ten:'Hội chứng tủy trung tâm',vd:'Yếu tay nổi bật hơn chân, đặc biệt chức năng bàn tay',s:'Thay đổi, có thể còn',d:'Thay đổi. Không bắt buộc mất cảm giác kiểu áo choàng.',
 cc:'Có thể gặp sau chấn thương ưỡn cổ trên nền hẹp ống sống, kể cả khi không gãy. Hình minh họa một kiểu tổn thương, không phải tiêu chuẩn chẩn đoán.',
 vi:'Tổn thương đường vận động cổ có thể ảnh hưởng rõ chức năng bàn tay. Giả thuyết cổ điển về các lớp sợi tay và chân tách biệt trong bó vỏ gai chưa được chứng minh. Khám vận động, cảm giác hai bên, chức năng bàng quang và bảo tồn cùng.',
 tl:'Diễn tiến hồi phục thay đổi. Theo dõi riêng độ khéo bàn tay, đi lại và chức năng tiểu tiện.',keo:'Kéo để cổ ưỡn ra sau'},
bs:{ten:'Hội chứng Brown-Séquard',vd:'Liệt cùng bên tổn thương',s:'Mất cùng bên tổn thương',d:'Mất đối bên, thấp hơn 1–2 đoạn',
 cc:'Dao, đạn hoặc mảnh xương cắt một nửa tủy.',
 vi:'Bó vận động và bó cảm giác sâu bắt chéo ở hành não, nên trong tủy chúng chạy cùng bên. Bó đau nhiệt bắt chéo ngay khi vào tủy, nên mất đau nhiệt ở bên kia, bắt đầu thấp hơn 1–2 đoạn.',tl:'Tiên lượng vận động tốt nhất trong các hội chứng tủy.',keo:'Kéo để dao đi vào'},
tr:{ten:'Hội chứng tủy trước',vd:'Liệt hai bên',s:'Còn',d:'Mất hai bên',
 cc:'Cổ gập kèm ép dọc trục. Thân đốt vỡ, mảnh sau lùi vào ống sống, ép phần trước tủy hoặc làm tắc động mạch tủy trước. Cũng gặp khi mổ động mạch chủ hay tụt huyết áp nặng.',
 vi:'Động mạch tủy trước nuôi hai phần ba trước, nơi có bó vận động và bó đau nhiệt. Cột sau có mạch riêng nên cảm giác tư thế và rung còn.',tl:'Tiên lượng vận động xấu nhất trong nhóm không hoàn toàn.',keo:'Kéo để cổ gập ra trước'},
sa:{ten:'Hội chứng tủy sau',vd:'Còn',s:'Mất, đi loạng choạng',d:'Còn',
 cc:'Tủy bị ép từ phía sau: dây chằng vàng dày, gãy cung sau, máu tụ ngoài màng cứng. Không do chấn thương thì nghĩ thiếu vitamin B12, giang mai thần kinh.',
 vi:'Chỉ cột sau hỏng. Sức cơ còn nhưng không biết chân ở đâu, nhắm mắt là ngã (Romberg dương).',tl:'Hiếm gặp.',keo:'Kéo để ép từ phía sau'}};

const HOHAP=i=>i<=vt('C4')?['Mất phần lớn cơ hoành (C3–C5)','Phải thở máy.','m']:i===vt('C5')?['Cơ hoành chỉ còn một phần','Theo dõi sát, giai đoạn đầu hay phải thở máy.','m']:i<=vt('D1')?['Cơ hoành còn, mất cơ liên sườn và cơ bụng','Thở bụng, ho rất yếu, dễ xẹp phổi.','x']:i<=vt('D6')?['Mất một phần cơ liên sườn và hết cơ bụng','Ho yếu.','x']:i<=vt('D12')?['Cơ hoành đủ, cơ bụng yếu một phần','Ho giảm nhẹ.','x']:['Không ảnh hưởng','','c'];
const TIM=i=>i<=vt('D6')?['Dễ sốc thần kinh','Mạch chậm, huyết áp hạ, da ấm. Vẫn phải loại trừ chảy máu trước. Về sau: tăng huyết áp kịch phát khi bàng quang căng (rối loạn phản xạ tự động).','m']:['Ít bị','Huyết áp hạ thì tìm chỗ chảy máu.','c'];
const BANGQUANG=i=>i>=vt('S2')?['Mất phản xạ','Bàng quang nhẽo, bí tiểu, tiểu tràn. Hậu môn nhão, mất phản xạ hành hang.','m']:['Mất điều khiển chủ động','Lúc đầu bí tiểu. Hết sốc tủy thì bàng quang tự co, tiểu không kiểm soát.','m'];

/* dấu tủy cổ */
const DAUTUY=[
['Hoffmann','hoffmann','Giữ ngón giữa, búng đầu ngón. Dương khi ngón cái và ngón trỏ gấp lại.','Các nghiên cứu lệch nhau nhiều, độ nhạy 20–59%. Âm tính không loại trừ.','Đứt kiềm chế từ trên xuống nên cung phản xạ gấp ngón (C8) phóng mạnh.'],
['Đảo ngược phản xạ trâm quay','daotq','Gõ đầu dưới xương quay. Dương khi các ngón gấp mà cẳng tay không gấp.','Độ đặc hiệu 78–99%.','Đoạn C6 hỏng nên mất phản xạ tại chỗ, còn các đoạn dưới tăng phản xạ. Dấu này gợi ý ép ngang C5–C6.'],
['Babinski','babinski','Vạch bờ ngoài gan chân từ gót lên. Dương khi ngón cái duỗi, các ngón khác xòe.','Độ đặc hiệu 93–100%, độ nhạy thấp.','Tổn thương bó tháp.'],
['Rung giật bàn chân','clonus','Gập nhanh bàn chân lên rồi giữ. Dương khi giật nhịp từ 3 lần trở lên.','Độ đặc hiệu 96–99%, độ nhạy thấp.','Phản xạ căng cơ không bị kiềm chế nên lặp lại liên tục.']];
const NGHIEMPHAP=[
['Spurling','spurling','<b>Không làm khi nghi gãy hoặc mất vững cổ.</b> Cổ ưỡn nhẹ, nghiêng về bên đau, ấn đỉnh đầu xuống. Dương khi đau lan xuống tay, không chỉ đau cổ.','Độ đặc hiệu 89–100%, độ nhạy 38–97%.','Nghiêng và ấn làm lỗ liên hợp hẹp lại, ép thêm vào rễ.','C5–C8'],
['Đặt tay lên đầu','dangvai','Bệnh nhân gác bàn tay bên đau lên đỉnh đầu. Dương khi bớt đau tay.','Độ đặc hiệu khoảng 92%, độ nhạy khoảng 17% (Wainner).','Tay giơ lên làm rễ chùng bớt.','C5–C8'],
['Nâng chân duỗi thẳng (Lasègue)','nangchan','Nằm ngửa, gối thẳng, nâng gót lên từ từ. Dương khi đau lan xuống dưới gối, thường trong khoảng 30 đến 70 độ.','Rễ L5, S1: độ nhạy 69%, đặc hiệu 84%. Nâng chân lành mà đau chân bệnh: đặc hiệu 96%.','Thần kinh tọa căng, kéo rễ L5 và S1 cọ vào khối thoát vị.','L5–S1'],
['Căng thần kinh đùi','cangdui','Nằm sấp, gấp gối, có thể nhấc đùi khỏi giường. Dương khi đau mặt trước đùi.','Rễ L2–L4: độ nhạy 50%, đặc hiệu 100% trong một nghiên cứu nhỏ.','Thần kinh đùi căng, kéo các rễ L2–L4.','L2–L4']];
/* Thang JOA gốc 17 điểm cho bệnh lý tủy cổ (đũa, thìa), không phải mJOA 18 điểm. Hai thang không quy đổi ngang điểm. */
const CGJOA=['Mất hoặc giảm rõ','Giảm nhẹ','Bình thường'];
const JOA=[
['Vận động tay',['Không tự ăn được bằng đũa hay thìa','Ăn được bằng thìa, không dùng được đũa','Dùng được đũa nhưng rất khó','Dùng được đũa, hơi vụng','Bình thường']],
['Vận động chân',['Không đi được','Cần gậy hoặc người đỡ cả trên nền phẳng','Chỉ cần gậy, tay vịn khi lên xuống cầu thang','Tự đi được nhưng chậm','Bình thường']],
['Cảm giác tay',CGJOA],
['Cảm giác chân',CGJOA],
['Cảm giác thân mình',CGJOA],
['Đi tiểu',['Bí tiểu hoặc tiểu không tự chủ','Rối loạn nặng: rặn, tiểu không hết, rỉ nước tiểu','Rối loạn nhẹ: tiểu nhiều lần, khó bắt đầu','Bình thường']]];
/* Mốc theo Kato 2015: trên 13 nhẹ, 9–13 vừa, dưới 9 nặng */
const mucJOA=s=>s===17?'Tối đa':s>13?'Nhẹ':s>=9?'Vừa':'Nặng';
const NGUON=[
['Phiếu ISNCSCI 2026 (trang tài liệu của ASIA, tải phiếu ở đầu trang)','https://asia-spinalinjury.org/isncsci-resources/'],
['ISNCSCI bản 2026, lần thứ 9: toàn văn. Cách khám và cách xếp loại không đổi đáng kể so với 2019','https://tscir.kglmeridian.com/view/journals/tscr/32/4/article-p141.xml'],
['Thuật toán ISNCSCI của Praxis, dùng để đối chiếu phần chấm điểm','https://github.com/praxis-isncsci/algorithm'],
['Vùng bảo tồn một phần theo ISNCSCI 2019, Spinal Cord','https://www.nature.com/articles/s41393-023-00950-x.pdf'],
['Khám ISNCSCI: tư thế từng cơ và xác định mức vận động','https://pmc.ncbi.nlm.nih.gov/articles/PMC3232637'],
['Hội chứng tủy trung tâm do chấn thương, tổng quan','https://pmc.ncbi.nlm.nih.gov/articles/PMC6512200'],
['Hội chứng tủy trước, StatPearls','https://www.ncbi.nlm.nih.gov/books/NBK541011/'],
['Các hội chứng tủy không hoàn toàn, RadioGraphics','https://pubmed.ncbi.nlm.nih.gov/29995620/'],
['Sốc thần kinh và sốc tủy, Queensland Spinal Cord Injuries Service','https://qscis.health.qld.gov.au/resources/cardiovascular/spinal-and-neurogenic-shock/'],
['Dấu lâm sàng bệnh lý tủy cổ: độ nhạy, độ đặc hiệu','https://pmc.ncbi.nlm.nih.gov/articles/PMC11906348/'],
['Cụm 5 dấu của Cook cho bệnh lý tủy cổ','https://pmc.ncbi.nlm.nih.gov/articles/PMC3113267'],
['Thang JOA 17 điểm cho bệnh lý tủy cổ (phụ lục Machino, JBJS)','https://cdn-links.lww.com/permalink/jbjs/a/jbjs_2017_02_15_machino_2049_sdc1.pdf'],
['Mốc nhẹ, vừa, nặng của JOA và so sánh với mJOA (Kato 2015)','https://doi.org/10.1371/journal.pone.0123022'],
['Hướng dẫn bệnh lý tủy cổ của Hội Chỉnh hình Nhật Bản 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC11007242/'],
['Hướng dẫn xử trí bệnh lý tủy cổ 2017, Global Spine Journal','https://pubmed.ncbi.nlm.nih.gov/29164035/'],
['Nghiệm pháp chẩn đoán chèn ép rễ cổ, tổng quan hệ thống','https://pubmed.ncbi.nlm.nih.gov/28838857/'],
['Khám lâm sàng định vị rễ thắt lưng (Suri)','https://pmc.ncbi.nlm.nih.gov/articles/PMC2978791'],
['Phân biệt bệnh rễ và bệnh một dây thần kinh','https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2016.00111/full'],
['Thoát vị đĩa thắt lưng, Orthobullets','https://www.orthobullets.com/spine/2035/lumbar-disc-herniation'],
['Đuôi ngựa và nón tủy, Emergency Care BC','https://emergencycarebc.ca/clinical_resource/clinical-summary/cauda-equina-and-conus-medullaris-syndromes/'],
['Gãy ngực – thắt lưng: hỏng riêng nón tủy là hiếm (8 trên 1.323 ca mổ)','https://pmc.ncbi.nlm.nih.gov/articles/PMC6818151'],
['Dấu gợi ý ép đuôi ngựa trên cộng hưởng từ','https://link.springer.com/article/10.1007/s00586-024-08474-5']];
