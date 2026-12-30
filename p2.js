/* Phiên khám lại và thẻ học. Chỉ giữ cặp lần khám trong bộ nhớ của tab. */
const KhamLai=(()=>{
  const taiLieu={
    co:['ASIA · Motor Exam Guide','https://asia-spinalinjury.org/wp-content/uploads/2016/02/Motor_Exam_Guide.pdf'],
    asia:['ASIA / ISCoS · ISNCSCI 2019','https://www.asia-spinalinjury.org/wp-content/uploads/2019/10/ASIA-ISCOS-Worksheet_10.2019_PRINT-Page-1-2.pdf'],
    px:['MSD · Khám phản xạ','https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes'],
    luc:['MSD · Khám sức cơ','https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-muscle-strength'],
    tuy:['AAFP · Bệnh lý tủy cổ','https://www.aafp.org/afp/2020/1215/p740'],
    coT:['AAFP · Bệnh lý rễ cổ','https://www.aafp.org/afp/2016/0501/p746'],
    lung:['Khám cột sống ngực và thắt lưng','https://pmc.ncbi.nlm.nih.gov/articles/PMC10125241/'],
    l5:['Vị trí chèn ép rễ L5','https://pmc.ncbi.nlm.nih.gov/articles/PMC5989090/'],
    di:['MSD · Khám thần kinh','https://www.msdmanuals.com/home/brain-spinal-cord-and-nerve-disorders/neurologic-examination/neurologic-examination'],
    ct:['NICE NG41 · Chấn thương cột sống','https://www.nice.org.uk/guidance/ng41/chapter/Recommendations']
  };
  const nguon=(...ma)=>ma.map(k=>`<a href="${taiLieu[k][1]}" target="_blank" rel="noopener noreferrer">${taiLieu[k][0]}</a>`).join(' · ');
  const nut=(ten,fn)=>{
    const b=el('<button type="button" class="p2-link"></button>');
    b.textContent=ten;b.onclick=fn;return b
  };
  function mo(ten,html,trigger){
    const d=bangNhanh(ten);
    d.classList.add('p2-card');
    d.append(el(`<div class="p2-content">${html}</div>`));
    const y=scrollY;
    d.addEventListener('close',()=>{
      if(trigger?.isConnected){trigger.focus({preventScroll:true});scrollTo(0,y)}
    });
    d.showModal();return d
  }
  const anToan='Nếu nghi chấn thương chưa ổn định, tránh vận động cột sống và nghiệm pháp gây tải. Ưu tiên đánh giá cấp cứu. Dừng khi đau tăng hoặc xuất hiện dấu thần kinh mới.';
  const diem='0 không co cơ · 1 co cơ không tạo vận động · 2 hết tầm khi loại trọng lực · 3 hết tầm thắng trọng lực · 4 thắng một phần sức cản · 5 sức cơ bình thường.';
  const them={
    nd:'Đỡ cẳng tay sấp, giữ cổ tay trung tính. Yêu cầu duỗi các khớp bàn ngón và cản nhẹ ở đốt gần. Tránh để duỗi cổ tay thay thế.',
    kh:'Nằm ngửa, giữ chậu ổn định, yêu cầu đưa đùi vào trong chống lại tay cản. Tránh xoay chậu.',
    ng:'Giữ cổ tay trung tính, thử gấp từng ngón. Khi chấm C8 cần thử riêng khớp liên đốt xa ngón giữa.',
    nx:'Bàn tay đặt phẳng. Yêu cầu dạng ngón trỏ và ngón út, cản từng ngón. Khi chấm T1 chỉ thử dạng ngón út.'
  };
  function theCo(l,k,b,trigger){
    const px=l==='px',chinh=l==='m',x=px?KHAMPX[k]:chinh?KHAMCO[k]:KHAMTHEM[k]||Object.values(KHAMCO).find(v=>v[3]===k);
    const t=px?'Phản xạ '+x[0]:chinh?hien(k)+' · '+x[0]:DONGTAC[k].t;
    const h=!chinh&&!px&&['nd','kh'].includes(k)?'boSung'+k:x?.[3];
    const chuThich=!chinh&&!px&&['ng','nx'].includes(k)?'<p>Hình minh họa một ngón. Với bảng Định khu, kiểm tra cả nhóm như mô tả.</p>':'';
    const hd=chinh||px?x[2]:them[k]||x[2];
    const ma=chinh?'co':px?'px':'luc';
    const noiDung=`<p class="luu">${anToan}</p>
      ${h?'<div class="p2-art">'+CANH[h]()+'</div>'+QUY+chuThich:''}
      <p>${hd}</p><p>${px?'Để chi thư giãn, so sánh cùng tư thế hai bên. Ghi giảm, bình thường, tăng hoặc NT. Không suy ra mức tủy từ một phản xạ đơn độc.':diem}</p>
      <p>Đau, bó bột, hạn chế tầm vận động hoặc khó hợp tác có thể làm sai kết quả. Ghi NT nếu không thể đánh giá và ghi lý do trong hồ sơ. Ô trống là chưa khám.</p>
      <p>${nguon(ma,'asia')}</p>`;
    mo(t+(b?' · bên '+TENBEN[b]:''),noiDung,trigger)
  }
  const boSung={
    dang:['Vận động tinh bàn tay','Quan sát cài nút áo hoặc mở và nắm tay từng bên. Ghi nhận vụng, chậm và bất đối xứng. Đối chiếu đau khớp và tổn thương thần kinh ngoại biên.','tuy'],
    romberg:['Romberg','Đứng sát bảo vệ, hai chân khép, quan sát khi mở rồi nhắm mắt. Mất vững tăng rõ khi nhắm mắt gợi ý phụ thuộc thị giác. Bỏ qua nếu không đứng vững khi mở mắt.','di'],
    tandem:['Đi nối gót','Có người bảo vệ, đi trên đường thẳng, gót chân trước sát mũi chân sau. Ghi số bước lệch hoặc cần đỡ. Không thử nếu có nguy cơ ngã.','di'],
    got:['Đi gót và mũi chân','Chỉ thử khi được phép chịu lực và có người bảo vệ. So hai bên khi đi gót rồi nhón chân. Ghi bên không giữ được tư thế. Đau có thể hạn chế động tác.','lung'],
    slump:['Slump','Ngồi có hỗ trợ, lần lượt gập thân, cúi đầu, duỗi gối và gập mu chân theo dung nạp. Xem đau lan quen thuộc có thay đổi khi nhả tư thế cổ. Căng cơ đơn thuần không đủ kết luận.','lung'],
    keo:['Kéo giãn cổ','Chỉ người đã được đào tạo thực hiện sau khi loại trừ chống chỉ định. Nằm ngửa, đỡ đầu, giảm tải nhẹ theo trục. Ghi đau lan tay có giảm không. Tránh khi nghi mất vững hoặc tổn thương tủy.','coT'],
    ultt:['Căng thần kinh chi trên','Nằm ngửa, kiểm soát vai, dạng và xoay ngoài vai, ngửa cẳng tay, duỗi cổ tay rồi duỗi khuỷu dần. So với bên kia. Ghi triệu chứng quen thuộc thay đổi khi giảm căng. Không cố đạt hết tầm.','coT']
  };
  function nghiemPhap(k,trigger){
    const dau=DAUTUY.find(v=>v[1]===k);
    const x=dau||NGHIEMPHAP[CACHNP[k]];
    const [ten,hd,ref]=boSung[k]||(k==='lasc'?
      ['Lasègue chéo','Nằm ngửa, nâng chân không đau khi gối duỗi. Đau lan quen thuộc ở chân đối diện gợi kích thích rễ. Ghi rõ bên đau.','lung']:
      [x[0],x[2],dau?'tuy':['las','cdui'].includes(k)?'lung':'coT']);
    const h=k==='lasc'?'nangchan':x?.[1];
    const can=(['spur','keo','ultt','dtay','slump','cdui','las','lasc','got','romberg','tandem'].includes(k)&&(D.chanThuong==='co'||D.bc==='ct'||(['spur','keo','ultt'].includes(k)&&D.tuy.length)));
    mo(ten,`<p class="luu">${anToan}</p>${can?'<p class="gap">Ca này có chấn thương hoặc dấu tủy. Tạm hoãn nghiệm pháp và đánh giá an toàn trước.</p>':
      (h?'<div class="p2-art">'+CANH[h]()+'</div>':'')+'<p>'+hd+'</p>'}
      <p>${dau?'Đối chiếu dấu bó tháp, dáng đi và chức năng bàn tay. Dấu âm tính đơn độc không loại trừ bệnh lý tủy.':'Đối chiếu hai bên và bệnh sử. Không định khu chỉ dựa vào nghiệm pháp này.'}</p>
      <p>${nguon(ref,dau?'px':'ct')}</p>`,trigger)
  }
  function ganThe(nd,n){
    const themNut=(viTri,ten,fn)=>{
      const b=nut(ten,()=>fn(b));viTri.append(b)
    };
    if(n==='tim'){
      for(const row of $$('.dong2',nd)){
        const x=$('button[data-l=co],button[data-l=px]',row);
        if(!x)continue;
        const {l,k}=x.dataset,ten=$('span',row);
        const chu=ten.textContent;ten.replaceChildren();
        themNut(ten,chu,b=>theCo(l,k,null,b))
      }
      for(const g of $$('.nhieu[data-l=tuy]',nd)){
        const help=el('<div class="p2-strip"><b>Cách khám</b></div>');
        for(const k of Object.keys(TENTUY))themNut(help,TENTUY[k],b=>nghiemPhap(k,b));
        g.after(help)
      }
      const list=el('<details class="p2-extra"><summary>Tra thêm nghiệm pháp và dáng đi</summary></details>');
      for(const [k,[t]] of Object.entries(boSung))themNut(list,t,b=>nghiemPhap(k,b));
      for(const [k,t] of Object.entries(TENNP))themNut(list,t,b=>nghiemPhap(k,b));
      $('.p1-head',nd)?.after(list);
      if(!list.isConnected)$('.p1-tools',nd).after(list);
      if(![0,1,5].includes(Number(location.hash.split('/')[3]||0)))list.hidden=true
    }
    if(n==='nhanh'){
      for(const row of $$('.co10>span:not(.t)',nd)){
        const x=row.nextElementSibling;
        const k=x?.dataset.k;
        if(!COCHINH.includes(k))continue;
        const chu=row.textContent;row.replaceChildren();
        themNut(row,chu,b=>theCo('m',k,null,b))
      }
    }
  }
  function giaiThich(x,ds,trigger){
    const k=x.k,r=RE[k]||{},vung=k==='L5'?'Ngách bên L4–L5 hoặc lỗ liên hợp L5–S1':k==='C6'?'Lỗ liên hợp C5–C6':r.dia;
    const khac=ds.filter(y=>y.b===x.b&&y.r[k]>=1.6);
    const muc=ls=>ls.join(', ')||'Chưa ghi nhận';
    mo(tenKQ(x),`<p><b>Rễ thần kinh</b> · ${hien(k)} ${TENBEN[x.b]}. Đây là giả thuyết từ khám. Vùng cảm giác và cơ có thể chồng lấp giữa các rễ.</p>
      <p><b>Dấu phù hợp</b> · ${muc(x.kh)}</p>
      <p><b>Dấu trái chiều</b> · ${muc(x.kg)}. ${x.kg.length?'Cần kiểm tra lại bên, kỹ thuật, rễ lân cận và thần kinh ngoại biên trước khi kết luận.':''}</p>
      <p><b>Chưa khám trong nhóm</b> · ${muc(khac.filter(y=>!y.v).map(y=>y.t))}. NT · ${muc(khac.filter(y=>y.v==='nt').map(y=>y.t))}.</p>
      <p><b>Đốt sống</b> là mốc xương. <b>Đĩa đệm</b> nằm giữa hai thân đốt. ${vung?'Vị trí cần đối chiếu với hình ảnh nếu có chỉ định · '+vung+'.':''} Chưa thể xác nhận chèn ép bằng bảng này.</p>
      <p><b>Đoạn tủy</b> là phần tủy cho các rễ tương ứng, có thể nằm cao hơn đốt cùng tên. <b>Mức thần kinh ISNCSCI</b> xác định từ khám cảm giác và vận động hai bên theo chuẩn, không lấy tên rễ để điền.</p>
      <p>${nguon('asia',k==='L5'?'l5':k.startsWith('C')?'coT':'lung')}</p>`,trigger)
  }

  // Giá trị cùng tên chỉ so được khi cùng phiếu, cùng bên và cùng phương thức.
  let truoc=null,lan=1;
  function xoa(){truoc=null;lan=1}
  function doc(){
    const o=new Map();
    function them(id,ten,v,loai='so'){
      if(v==null||v==='?')return;
      o.set(id,{ten,v,loai})
    }
    for(const b of ['R','L']){
      for(const [id,ds] of [['co',DONGTAC],['px',PHANXA],['sau',TENSAU]]){
        for(const [k,t] of Object.entries(ds))them(id+b+k,`${id==='px'?'Phản xạ ':id==='sau'?'Cảm giác sâu ':''}${t.t||t} ${TENBEN[b]}`,D[id][b][k],'dau')
      }
      for(const [id,t,ds] of [['nhanh','Khám nhanh',nhanh.m[b]],['day','ISNCSCI',phieu[b].m]]){
        for(const k of COCHINH)them(id+b+k,`${t} · ${hien(k)} ${TENBEN[b]}`,ds[k])
      }
      for(const l of ['lt','pp'])for(const k of MUC){
        them(l+b+k,`ISNCSCI · ${l==='lt'?'Chạm nhẹ':'Châm kim'} ${hien(k)} ${TENBEN[b]}`,phieu[b][l][k])
      }
      for(const l of ['da','dn'])for(const k of D[l][b])them(l+b+k,`${l==='da'?'Tê':'Mất đau, nhiệt'} ${hien(k)} ${TENBEN[b]}`,'Có','ghi')
    }
    for(const [id,t,ds] of [['n','Khám nhanh',nhanh],['p','ISNCSCI',phieu]]){
      for(const [k,ten] of [['vac','Co hậu môn chủ động'],['dap','Ấn sâu hậu môn'],['s45','Cảm giác S4–5']])
        them(id+k,t+' · '+ten,ds[k],'coKhong')
    }
    for(const [id,ds] of [['tuy',TENTUY],['tron',TENTRON],['hanhNao',TENHN]])
      for(const k of D[id])them(id+k,ds[k],'Có','ghi');
    if(D.khoTho)them('tho','Khó thở','Có','ghi');
    if(mj.every(v=>v!=null))them('joa','JOA gốc /17',mj.reduce((a,b)=>a+b,0),'joa');
    return o
  }
  function doi(){
    if(!truoc)return [];
    const nay=doc(),ds=[];
    const chu=v=>v==null?'chưa ghi':v===true?'Có':v===false?'Không':CHUO[v]||String(v);
    for(const k of new Set([...truoc.o.keys(),...nay.keys()])){
      const a=truoc.o.get(k)?.v,b=nay.get(k)?.v;
      const {ten,loai}=nay.get(k)||truoc.o.get(k);
      const du=a!=null&&b!=null&&![a,b].some(v=>v==='NT'||v==='nt');
      const giam=du&&(loai==='so'&&b<a||loai==='coKhong'&&a&&!b||loai==='dau'&&a==='bt'&&['yeu','mat'].includes(b));
      const tinh=!du?'Chưa thể so sánh':a===b?'Không đổi':giam?'Giảm':loai==='joa'?(b<a?'Giảm':'Tăng')+' '+Math.abs(b-a)+' điểm · kiểm tra từng mục':loai==='so'?'Tăng':'Thay đổi';
      ds.push({giam,du,tinh,ten,a:chu(a),b:chu(b)})
    }
    return ds.sort((a,b)=>Number(b.giam)-Number(a.giam)||Number(b.du)-Number(a.du))
  }
  const risk='Dấu thần kinh giảm · đánh giá lại khẩn và báo bác sĩ phụ trách. Kiểm tra bên, kỹ thuật, đau và các yếu tố gây nhiễu.';
  function bao(ds){
    const loi=[];
    if(ds.some(x=>x.giam))loi.push(risk);
    if(truoc.canh.length)loi.push('Cảnh báo lần trước cần đối chiếu · '+truoc.canh.join(' '));
    return loi
  }
  function banChep(){
    if(!truoc)return '';
    const ds=doi();
    return ['Khám lại · lần '+(lan-1)+' chốt lúc '+truoc.luc+' → lần '+lan+' đang nhập',
      ...bao(ds),...ds.filter(x=>x.du&&x.a!==x.b).map(x=>x.ten+' · '+x.a+' → '+x.b+' ('+x.tinh+')'),
      ds.filter(x=>!x.du).length+' mục chưa thể so sánh. Không suy ra hồi phục từ ô trống hoặc NT.'].join('\n')
  }
  function batDau(){
    const o=doc();
    if(!o.size&&!canhBaoPhien().length)return thongBao('Cần ghi kết quả khám trước khi mở lần tiếp theo.');
    const note=truoc?' Chỉ giữ hai lần gần nhất. Lần '+(lan-1)+' sẽ bị xóa.':'';
    const canhCu=truoc&&bao(doi()).length?'Còn cảnh báo cần đối chiếu. Ghi nhận diễn tiến trước khi thay mốc so sánh. ':'';
    if(!confirm(canhCu+'Chốt lần '+lan+' của cùng người bệnh và mở phiếu trống?'+note+' Giữ bệnh cảnh, thông tin chấn thương và hồ sơ soát thuốc. Cần hỏi và khám lại các mục khác. Xóa lịch sử hoàn tác và lựa chọn lưu đồ, điểm gãy, thuốc đã chọn.'))return;
    truoc={o,luc:gioKham(),canh:[...canhBaoPhien(),...canhBaoCoDo(duLieuPhien()).luu]};lan++;
    const {bc,chanThuong}=D;
    D={...TRONG(),bc,chanThuong};nhanh=NHANHM();phieu=PHIEUM();mj=JOA.map(()=>null);
    for(const k in chonLD)delete chonLD[k];
    for(const k in chonDG)chonDG[k]=[];
    DON=[];gayTu=null;cuonLD=false;phanTramTruot=null;soDien=0;
    Phien.moi();di();scrollTo(0,0)
  }
  function xem(trigger){
    const ds=doi();
    const d=mo('Diễn tiến · lần '+(lan-1)+' → '+lan,`<p>Chốt lần trước ${truoc.luc}. So với lần đang nhập. Ô trống, NT hoặc khác bảng không tính chênh lệch. Dấu chỉ ghi khi có không thể dùng để kết luận đã hết.</p>
      ${bao(ds).map(t=>'<p class="gap">'+t+'</p>').join('')}
      <table><thead><tr><th>Mục</th><th>Trước</th><th>Nay</th><th>Đối chiếu</th></tr></thead><tbody></tbody></table>
      <p>${nguon('asia','ct')}</p>`,trigger);
    const body=$('tbody',d);
    for(const x of ds){
      const tr=el('<tr></tr>');if(x.giam)tr.className='p2-down';
      for(const v of [x.ten,x.a,x.b,x.tinh]){const td=el('<td></td>');td.textContent=v;tr.append(td)}
      body.append(tr)
    }
  }
  function gan(nd,n){
    ganThe(nd,n);
    const g=el('<div class="p2-round"></div>');
    const label=el('<b></b>');label.textContent='Lần khám '+lan;
    g.append(label);
    if(truoc){
      const xemLai=nut('So sánh',()=>xem(xemLai));g.append(xemLai);
    }
    g.append(nut('Khám lại',batDau));
    $('.p1-tools',nd).after(g);
    if(truoc){
      const status=el('<div class="p2-status" role="alert"></div>');g.after(status);
      capNhat()
    }
  }
  function capNhat(){
    if(!truoc)return;
    const ds=doi(),msg=bao(ds);
    const o=$('.p2-status');
    if(o){
      o.textContent=msg.join(' ');o.hidden=!msg.length;
    }
    const dock=$('.gim');
    if(dock){
      let b=$('.p2-alarm',dock);
      if(!b){
        b=nut('Xem diễn tiến',()=>xem(b));b.classList.add('p2-alarm');dock.append(b)
      }
      b.hidden=!msg.length;
      b.textContent=ds.some(x=>x.giam)?'Giảm · đánh giá khẩn':'Cảnh báo lần trước'
    }else if(!o&&msg.length){
      const host=$('.nd',app)||app;
      const b=nut(msg.join(' '),()=>xem(b));b.classList.add('p2-status');host.prepend(b)
    }
  }
  function traCuu(add){
    add('Triệu chứng','Rớt bàn chân · phân biệt L5 và thần kinh mác','muc/re/L5','bàn chân rũ rủ sụp bàn chân yếu gập mu kéo lê chân foot drop');
    add('Triệu chứng','Đi không vững · mở sàng lọc','tim/buoc/1','đi như say rượu loạng choạng lảo đảo mất thăng bằng');
    add('Triệu chứng','Vụng bàn tay · xem dấu tủy cổ','benh/tuyco','hay làm rơi đồ không cài được nút áo khó cầm đũa rớt đồ khó cài khuy');
    add('Triệu chứng','Đau tăng khi ho · khai thác đau lan','tim/buoc/2','hắt hơi rặn');
    add('Triệu chứng','Đi một đoạn phải ngồi nghỉ · khập khiễng','luudo/khapkhieng','đi một đoạn phải ngồi nghỉ đau chân khi đi bộ');
  }
  return {canhLai:()=>truoc?bao(doi()):[],gan,xoa,capNhat,nghiemPhap,theCo,giaiThich,traCuu,banChep,coLanTruoc:()=>!!truoc}
})();
