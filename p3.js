/* Bài tập chỉ dùng hằng số. Không đọc phiếu khám, không lưu hoặc xuất kết quả. */
window.LuyenTap=host=>{
  const refs={
    re:['Robblee & Katzberg · Bảng 3','https://pmc.ncbi.nlm.nih.gov/articles/PMC4942461/'],
    ms:['MSD · Hội chứng rễ','https://www.msdmanuals.com/professional/multimedia/table/symptoms-of-common-radiculopathies-by-cord-level'],
    an:['NICE NG127 · 1.7.3','https://www.nice.org.uk/guidance/ng127/chapter/recommendations-for-adults-aged-over-16'],
    co:['ASIA · Khám vận động','https://asia-spinalinjury.org/wp-content/uploads/2016/02/Motor_Exam_Guide.pdf']
  };
  const link=(label,url)=>`<a href="${url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${label} ↗</a>`;
  const source=k=>link(...refs[k]);
  const button=(id,label,cl='')=>`<button type="button" data-id="${id}" class="${cl}">${label}</button>`;
  const find=q=>host.querySelector(q);
  let timer;
  function render(html,home=false){
    clearInterval(timer);
    host.innerHTML=`<div class="p3-head"><strong>MÔ PHỎNG</strong><b role="timer"></b>${home?'<a href="#/tim">Về định khu</a>':button('home','Về bài tập')}</div>${html}`;
    host.onclick=e=>{if(e.target.closest('[data-id="home"]'))menu()};
    host.onchange=null;
    scrollTo(0,0)
  }
  function on(fn){
    host.onclick=e=>{
      const id=e.target.closest('button')?.dataset.id;
      if(id==='home')menu();else if(id)fn(id)
    }
  }
  host.addEventListener('click',e=>{
    const a=e.target.closest('a[target="_blank"]');
    if(!a||navigator.onLine)return;
    e.preventDefault();
    if(!a.nextElementSibling?.classList.contains('p3-note'))
      a.insertAdjacentHTML('afterend','<span role="status" class="p3-note"> Đang ngoại tuyến. Bạn có thể tiếp tục bài tập tại đây và mở liên kết khi có mạng.</span>')
  });
  function menu(){
    render(`<h1>Luyện khám cột sống</h1>
      <p>Dữ kiện giả lập, tách riêng khỏi ca đang khám. Rời bài sẽ kết thúc lượt luyện.</p>
      <section><small>TRẠM 01 · THẮT LƯNG</small><h2>Đau lan chân phải, yếu bàn chân</h2>
      <p>Nam 48 tuổi. Hãy hỏi bệnh, khám và chọn định khu kèm lý do. Chỉ xem đáp án sau khi nộp.</p>
      ${button('osce','Bắt đầu OSCE · 05:00','primary')}${button('practice','Tập khám không giới hạn giờ')}</section>
      <section><h2>Tự kiểm tra</h2>${button('quiz','10 câu định khu · Ôn câu sai')}</section>
      <section><h2>Học bằng hình</h2>${button('atlas','Theo dõi rễ trên mô hình 3D')}${button('film','Video · Duỗi ngón cái chân · 12 giây')}</section>
      <section><h2>Episteme Lab</h2><p>Đọc thêm về cơ sinh học và chấn thương chi dưới. Mở tab mới khi có mạng.</p>
      <p>${link('Độ cứng chống uốn','https://olivernguyen2611.github.io/episteme-lab/app/GS01/index.html')}</p>
      <p>${link('Gãy mâm chày','https://olivernguyen2611.github.io/episteme-lab/app/GS02/index.html')}</p>
      <p>Ngoại tuyến, bạn vẫn có thể luyện phân biệt tổn thương rễ và thần kinh mác tại trạm 01.</p></section>`,true);
    on(id=>({practice:()=>station(false),osce:()=>station(true),quiz:()=>quiz(bank),atlas,film})[id]())
  }

  // Nhãn, kết quả giả lập, mục tiêu, lỗi an toàn nếu bỏ sót.
  const steps=[
    ['Hỏi tiểu tiện, đại tiện và chức năng tình dục','Không có thay đổi mới.','Rối loạn mới có thể báo hiệu hội chứng đuôi ngựa.',true],
    ['Hỏi cảm giác vùng yên ngựa','Không tê vùng tầng sinh môn.','Cần hỏi riêng về tê mới vùng đáy chậu.',true],
    ['Hỏi thời điểm và diễn tiến yếu','Yếu từ 3 ngày trước, chưa tăng. Đau từ mông xuống mặt ngoài cẳng chân phải.','Yếu tăng nhanh có thể thay đổi mức khẩn.',true],
    ['Hỏi chấn thương, sốt và tiền sử ung thư','Không ghi nhận cả ba.','Tìm dấu gợi ý nguyên nhân nghiêm trọng trước nghiệm pháp.',true],
    ['Khám gập mu chân và duỗi ngón cái','Phải lần lượt 4/5 và 3/5, trái đều 5/5.','Hai động tác có thể cùng yếu trong bệnh rễ L5 và tổn thương thần kinh mác.'],
    ['Khám nghiêng trong bàn chân và dạng háng','Cả hai động tác đều 4/5 ở chân phải và 5/5 ở chân trái, không giới hạn do đau.','Yếu cơ ngoài phạm vi thần kinh mác giúp phân biệt.'],
    ['Khám cảm giác hai chân','Giảm ở mu chân phải gần ngón cái, bờ ngoài bàn chân còn cảm giác.','Vùng cảm giác chồng lấp, cần đối chiếu với vận động.'],
    ['So sánh phản xạ gối và gót','Đều 2+ hai bên.','Đối chiếu thêm L4 và S1. Phản xạ còn không loại trừ bệnh rễ L5.'],
    ['Nâng chân thẳng nếu an toàn','Bên phải tái hiện đau quen thuộc xuống dưới gối ở 45°. Dừng tại đây.','Đau lan gợi ý kích thích rễ, không xác định riêng mức tổn thương.']
  ];
  const stem='Nam 48 tuổi · Đau lưng lan chân phải và yếu bàn chân';
  function station(timed){
    const deadline=Date.now()+300000, seen=new Set();
    let done=false;
    const labels=['Hỏi bệnh','Khám thần kinh','Nhận định sơ bộ'];
    const options=(id,title,list)=>`<label>${title}<select id="${id}"><option value="">Chưa chọn</option>${list.map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select></label>`;
    render(`<h1>${timed?'OSCE · 5 phút':'Tập khám'}</h1><p>${stem}</p>
      <p>Chọn từng thao tác để nhận dữ kiện. Hoàn tất sàng lọc trước khi làm nghiệm pháp. Rời bài sẽ mất lượt này.</p>
      <section>${steps.map(([s],i)=>(i===0||i===4?'<h2>'+labels[i?1:0]+'</h2>':'')+button('s'+i,s)+'<div role="status"></div>').join('')}</section>
      <section><h2>${labels[2]}</h2>
      ${options('root','Vị trí phù hợp nhất',['Rễ S1 phải','Thần kinh mác chung phải','Rễ L5 phải','Rễ L5 trái'])}
      ${options('why','Lý do có giá trị phân biệt nhất',['Yếu cả nghiêng trong chân và dạng háng cùng bên','Chỉ dựa vào tê mu chân','Chỉ dựa vào phản xạ gót còn'])}
      ${button('submit','Nộp bài','primary')}</section>`);
    const expired=()=>timed&&Date.now()>=deadline;
    function finish(){
      if(done)return;
      done=true;
      const safety=steps.filter((x,i)=>x[3]&&!seen.has(i));
      const checks=steps.map(([label,,why],i)=>[seen.has(i),label,why]);
      checks.push([find('#root').value==='2','Định khu','Nghi rễ L5 phải. Cần đối chiếu toàn bộ khám trước khi kết luận.'],
        [find('#why').value==='0','Lập luận','Yếu nghiêng trong bàn chân và dạng háng gợi ý tổn thương rộng hơn thần kinh mác chung đơn độc.']);
      render(`<h1>${expired()?'Hết giờ':'Đã nộp'} · ${checks.filter(x=>x[0]).length}/${checks.length}</h1>
        <p>${stem}</p><section class="${safety.length?'alert':''}"><h2>An toàn · ${safety.length} mục bỏ sót</h2>
        ${safety.map(([label])=>'<p>'+label+'</p>').join('')}
        <p>Nếu đau thắt lưng dữ dội lan chân kèm rối loạn cơ tròn, chức năng tình dục hoặc tê tầng sinh môn mới xuất hiện, cần đánh giá cấp cứu hội chứng đuôi ngựa. ${source('an')}</p></section>
        <section><h2>Hướng đến rễ L5 phải</h2><p>${checks.at(-1)[2]}</p>
        <p>${source('re')} · ${source('ms')}</p></section><h2>Đối chiếu từng mục</h2>
        ${checks.map(([ok,title,why],i)=>`<section><b>${ok?'Đạt':'Thiếu / sai'} · ${title}</b><p>${steps[i]?.[1]||''}</p>${why}</section>`).join('')}
        ${button('home','Chọn bài khác')}`)
    }
    on(id=>{
      if(expired()||id==='submit')return finish();
      const i=Number(id.slice(1)),b=find('[data-id="'+id+'"]');
      if(i===8&&steps.some((s,j)=>s[3]&&!seen.has(j))){
        b.nextElementSibling.textContent='Cần hoàn tất bốn câu hỏi sàng lọc trước.';return
      }
      seen.add(i);b.disabled=true;b.nextElementSibling.textContent=steps[i][1]
    });
    if(timed){
      const tick=()=>{
        if(expired())return finish();
        const t=Math.ceil((deadline-Date.now())/1000);
        find('[role=timer]').textContent=[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')
      };
      timer=setInterval(tick,250);tick()
    }
  }
  // Câu hỏi, lựa chọn, chỉ số đáp án, giải thích và mã tài liệu.
  const bank=[
    ['Yếu duỗi cổ tay, tê ngón cái. Rễ nào phù hợp nhất?',['C6','C8','D1'],0,'Duỗi cổ tay là động tác đại diện C6. Tê ngón cái hỗ trợ định khu này.','ms'],
    ['Yếu duỗi khuỷu và giảm phản xạ tam đầu gợi ý mức nào?',['C5','C7','C8'],1,'Cơ tam đầu và phản xạ tương ứng liên quan chủ yếu C7.','ms'],
    ['Động tác đại diện C8 trong ISNCSCI?',['Dạng ngón út','Duỗi khuỷu','Gấp đốt xa ngón giữa'],2,'C8 được thử bằng cơ gấp sâu ngón giữa. Dạng ngón út dùng cho T1.','co'],
    ['Đánh giá D1 (T1) theo ISNCSCI bằng động tác nào?',['Dạng ngón út','Duỗi cổ tay','Gấp khuỷu'],0,'Cơ dạng ngón út là cơ chủ chốt của T1 trong phiếu này.','co'],
    ['Gấp háng là động tác chủ chốt của mức nào theo ISNCSCI?',['L4','L2','S1'],1,'L2 được đánh giá qua nhóm cơ gấp háng. Mỗi cơ có thể nhận nhiều rễ.','co'],
    ['Động tác đại diện L3 trong ISNCSCI?',['Gấp gối','Duỗi ngón cái chân','Duỗi gối'],2,'Duỗi gối thử cơ tứ đầu đùi, được quy ước cho L3.','co'],
    ['Gập mu cổ chân thuộc ô nào trên phiếu ISNCSCI?',['L4','S1','L2'],0,'Cơ chày trước đại diện L4 trên phiếu. Yếu động tác này cũng có thể gặp ở bệnh rễ L5.','co'],
    ['Sụp bàn chân. Yếu thêm động tác nào gợi ý L5 hơn tổn thương mác chung đơn độc?',['Gập mu chân','Nghiêng trong bàn chân','Duỗi ngón cái'],1,'Cơ chày sau do thần kinh chày chi phối. Nên kiểm tra thêm dạng háng.','re'],
    ['Yếu gấp gan chân, giảm phản xạ gót, tê bờ ngoài bàn chân. Nghĩ nhiều nhất đến rễ nào?',['L3','L4','S1'],2,'Gấp gan chân và phản xạ gót cùng hướng đến S1.','ms'],
    ['Đau lưng dữ dội lan chân kèm bí tiểu mới xuất hiện. Ưu tiên gì?',['Đánh giá cấp cứu hội chứng đuôi ngựa','Đợi đủ điểm định khu','Hẹn khám lại sau một tuần'],0,'Rối loạn bàng quang mới trong bối cảnh này cần được đánh giá ngay.','an']
  ];
  function quiz(items){
    let i=0;
    const wrong=[];
    function next(){
      if(i===items.length){
        render(`<h1>Đúng ${i-wrong.length}/${i}</h1>${wrong.length?button('review','Ôn lại '+wrong.length+' câu sai','primary'):'<p>Đã hoàn thành lượt này.</p>'}${button('again','Làm lại 10 câu')}`);
        on(id=>quiz(id==='review'?wrong:bank));return
      }
      const [title,choices,answer,why,ref]=items[i];
      render(`<small>CÂU ${i+1} / ${items.length}</small><progress value="${i+1}" max="${items.length}"></progress><h1>${title}</h1>
        ${choices.map((s,j)=>button('q'+j,s)).join('')}<div role="status"></div>`);
      on(id=>{
        if(id==='next'){i++;next();return}
        const ok=id==='q'+answer;
        if(!ok)wrong.push(items[i]);
        host.querySelectorAll('[data-id^=q]').forEach(b=>{b.disabled=true;b.classList.toggle('primary',b.dataset.id==='q'+answer)});
        find('[role=status]').innerHTML=`<section><b>${ok?'Đúng':'Chưa đúng'} · ${choices[answer]}</b><p>${why}</p>${source(ref)}</section>${button('next',i+1===items.length?'Xem kết quả':'Câu tiếp theo','primary')}`
      })
    }
    next()
  }
  function film(){
    render(`<h1>Duỗi ngón cái chân · L5</h1>
      <video controls playsinline preload="metadata" src="hoc/l5.mp4" aria-label="Minh họa duỗi ngón cái chân"><track default kind="captions" label="Tiếng Việt" srclang="vi" src="hoc/l5.vtt"></video>
      <div role="status"></div>
      <section><h2>Hình tĩnh và lời hướng dẫn</h2>${CANH.cai()}
      <p>1. Giữ ổn định bàn chân.</p><p>2. Yêu cầu duỗi ngón cái hết tầm theo mũi tên xanh.</p>
      <p>3. Nếu an toàn, tăng dần lực cản theo mũi tên cam. So sánh hai bên.</p>
      <p>Không thử kháng lực nếu nghi chấn thương chưa ổn định. Ghi NT nếu không thể thử.</p>
      <p>Hình giản lược do dự án tự vẽ. ${source('co')}</p></section>`);
    const video=find('video');
    video.onerror=()=>{if(host.contains(video))find('[role=status]').textContent='Không phát được video. Dùng hình và bản chữ bên dưới.'}
  }
  function atlas(){
    render(`<h1>Từ rễ đến vùng da</h1><p>Chọn bên của người được khám. Kéo ngang để xoay hình 3D.</p>
      <div class="p3-pair"><label>Rễ<select id="level">${['C5','C6','C7','C8','L4','L5','S1'].map(k=>'<option'+(k==='L5'?' selected':'')+'>'+k+'</option>').join('')}</select></label>
      <label>Bên<select id="side"><option value="R">Phải</option><option value="L">Trái</option></select></label></div>
      <div class="p3-stage"></div><section role="status"></section>
      <p>Đường rễ ở cột sống và vùng da tương ứng là hình minh họa. Vùng da có thể chồng lấp. Khi thiếu 3D, xem bản đồ da phẳng và mốc cảm giác.</p>${source('ms')}`);
    SAN.gan(find('.p3-stage'),null,null);SAN.nhin(null);SAN.lop('da',true);
    function update(){
      const k=find('#level').value,b=find('#side').value,name=k+(b==='R'?' phải':' trái');
      SAN.dat({che:'re',ne:46,muc:MUC.indexOf(k),ben:b,da:(q,s)=>q===k&&s===b?'mat':'',
        diem:[[k,b,k]],dot:[],phuDe:['Rễ '+name,''],moTa:'Rễ '+name+' và vùng da tương ứng'},true);
      find('[role=status]').innerHTML=`<h2>Rễ ${name}</h2><p>Mốc cảm giác · ${TENDA[k]}</p><p>Vùng đau thường gặp · ${RE[k].dau}</p><p>Động tác có thể yếu · ${RE[k].yeu}</p>`
    }
    host.onchange=update;update()
  }
  menu();
  return ()=>clearInterval(timer)
};
