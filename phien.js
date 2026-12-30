/* Phiên khám thần kinh trong RAM. Không lưu dữ kiện ca vào URL hoặc bộ nhớ bền. */
const Phien=(()=>{
  const ben=['R','L'],nguon={nhanh:'Khám nhanh',day:'ISNCSCI',tim:'Định khu'};
  const buoc=['Sàng lọc cấp cứu','Hỏi bệnh','Vận động','Cảm giác và phản xạ','Nghiệm pháp','Tổng hợp'];
  const soBuoc=()=>Number(location.hash.match(/^#\/tim\/buoc\/([1-6])$/)?.[1]||0);
  const denBuoc=i=>{location.hash='#/tim/buoc/'+i};
  const nut=(t,fn)=>{
    const b=el('<button type="button"></button>');
    b.textContent=t;b.onclick=fn;return b
  };
  const anh=()=>structuredClone({D,nhanh,phieu,mj,goc});
  const ma=x=>JSON.stringify(x,(_,v)=>v instanceof Map?[...v]:v);
  let truoc=null,goc={},boQua=new Set();
  const stack=[];
  function moi(){
    stack.length=0;goc={};boQua.clear();truoc=null;
  }
  const doc=(n,b)=>n==='day'?phieu[b].m:n==='nhanh'?nhanh.m[b]:D.co[b];
  const key=(n,b,k)=>[n,b,k].join('|');
  function ghi(){
    // Bỏ nhãn nguồn của ô đã được sửa hoặc xóa trực tiếp.
    for(const [id,v] of Object.entries(goc)){
      const [n,b,k]=id.split('|');
      if(doc(n,b)[k]!==v.giaTri)delete goc[id]
    }
    const sau=anh();
    if(truoc&&ma(truoc)!==ma(sau)){
      if(truoc.D.bc!==D.bc)boQua.clear();
      stack.push(truoc);
      if(stack.length>50)stack.shift();
    }
    truoc=sau;
    for(const b of $$('.p1-undo')){
      b.disabled=!stack.length;
      b.title=stack.length?'Hoàn tác thay đổi gần nhất trong phiên khám':'Chưa có thay đổi'
    }
  }
  function lui(){
    if(!stack.length)return;
    const y=scrollY;
    ({D,nhanh,phieu,mj,goc}=stack.pop());
    truoc=anh();boQua.clear();di();
    scrollTo(0,y);thongBao('Đã hoàn tác thay đổi gần nhất của phiên khám.')
  }
  function sua(n,b,k){delete goc[key(n,b,k)]}
  const diem=v=>v==='NT'?'NT':v+'/5';
  function chuyen(tu,toi){
    const dlg=el('<dialog class="gd-dialog p1-dialog"></dialog>');
    const title=el('<h2></h2>');title.textContent=nguon[tu]+' → '+nguon[toi];
    dlg.append(title,el('<p>Chỉ chọn cơ đã khám cùng thời điểm, đúng bên và cùng kỹ thuật. Giữ nguyên mọi ô đã ghi. Không chuyển cảm giác, NT hoặc điểm phân loại.</p>'));
    const ds=[],khac=[];
    for(const k of COCHINH)for(const b of ben){
      const v=doc(tu,b)[k];
      if(!Number.isInteger(v)||v<0||v>5)continue;
      if(toi==='tim'&&['C8','D1'].includes(k))continue;
      const q=toi==='tim'?KHAMCO[k][3]:k;
      const val=toi==='tim'?(v===5?'bt':'yeu'):v;
      const ten=`${hien(k)} ${TENBEN[b]} · ${KHAMCO[k][0]} ${diem(v)}`;
      const cu=doc(toi,b)[q];
      if(cu!=null){
        if(cu!==val)khac.push(ten+' → giữ '+(toi==='tim'?CHUO[cu]:diem(cu)));
        continue
      }
      const label=el('<label><input type="checkbox"></label>');
      const banGoc=goc[key(tu,b,k)];
      const nhom=banGoc?.nhom||(tu==='day'?phieu:nhanh).may.has(key('m',k,b));
      label.append(ten+(nhom?' (điền nhóm)':'')+(banGoc?' · gốc '+nguon[banGoc.goc]:'')+(toi==='tim'?' → '+CHUO[val]:''));
      ds.push({b,k,q,v,val,nhom,input:$('input',label)});dlg.append(label)
    }
    if(toi==='tim')dlg.append(el('<p class="phu">Không quy đổi C8 và D1 do khác động tác. Điểm gốc vẫn ở bảng nguồn.</p>'));
    for(const t of khac){const p=el('<p class="luu"></p>');p.textContent=t;dlg.append(p)}
    if(ds.length){
      const ok=nut('Xác nhận chuyển',()=>{
        const luc=gioKham();
        for(const {b,k,q,v,val,nhom,input} of ds){
          if(!input.checked||doc(tu,b)[k]!==v||doc(toi,b)[q]!=null)continue;
          doc(toi,b)[q]=val;
          goc[key(toi,b,q)]={tu,k,v,giaTri:val,luc,nhom,goc:goc[key(tu,b,k)]?.goc||tu}
        }
        dlg.close();ghi();
        if(toi==='tim')tabTim='co';
        location.hash=toi==='tim'?'#/tim':'#/diem/'+toi
      });
      ok.className='nut';ok.disabled=true;
      dlg.onchange=()=>{ok.disabled=!ds.some(x=>x.input.checked)};
      dlg.append(ok)
    }else dlg.append(el('<p>Không có điểm phù hợp để chuyển vào ô trống.</p>'));
    dlg.append(nut('Đóng',()=>dlg.close()));
    dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal()
  }
  function nguonO(n,b,k){
    const v=goc[key(n,b,k)];
    return v?`Từ ${nguon[v.tu]} ${diem(v.v)}${v.goc!==v.tu?' · gốc '+nguon[v.goc]:''}${v.nhom?' (nhóm)':''} · chuyển ${v.luc}`:''
  }
  function xuat(n){
    return Object.keys(goc).filter(id=>id.startsWith(n+'|')).map(id=>{
      const [,b,k]=id.split('|');return hien(goc[id].k)+' '+TENBEN[b]+' · '+nguonO(n,b,k)
    })
  }
  function thanh(nd,n){
    const o=el('<div class="p1-tools"></div>');
    const undo=nut('Hoàn tác',lui);undo.className='p1-undo';
    if(n==='tim'){
      o.append(nut(soBuoc()?'Nhập tự do':'Khám từng bước',()=>{if(soBuoc())location.hash='#/tim';else denBuoc(1)}));
      o.append(nut('Tổng hợp',()=>denBuoc(6)))
    }else if(n==='nhanh'||n==='day'){
      const khac=n==='day'?'nhanh':'day';
      o.append(nut('Sang '+nguon[khac],()=>chuyen(n,khac)),nut('Sang Định khu',()=>chuyen(n,'tim')))
    }
    o.append(undo);nd.prepend(o);ghi();
    return o
  }
  function xemNguon(nd,n){
    for(const x of $$('[data-l=co][data-b],.phieuo,.phieu.o [data-l=m]',nd)){
      const t=nguonO(n,x.dataset.b,x.dataset.k);
      x.classList.toggle('p1-from',!!t);
      if(t){
        x.title=t;
        const nhan=x.getAttribute('aria-label').split(', Từ ')[0];
        x.setAttribute('aria-label',nhan.replace(', nhập tay','')+', '+t)
      }else if(x.title.startsWith('Từ '))x.removeAttribute('title')
    }
    const info=$('.p1-sources',nd);
    if(info){
      const lines=xuat(n);info.hidden=!lines.length;
      $('p',info).textContent=lines.join('\n')
    }
  }
  function nguonBang(nd){
    const box=el('<details class="p1-sources" hidden><summary>Ô có mũi tên · xem nguồn và giờ chuyển</summary><p></p></details>');
    $('.p1-tools',nd).after(box)
  }
  function capNhat(nd,n){
    ghi();xemNguon(nd,n);KhamLai.capNhat()
  }
  function mucKham(){
    const lung=D.bc==='lung',co=D.bc==='co';
    const ds=[];
    for(const [l,bang,keys] of [
      ['co',DONGTAC,lung?['hg','gd','cg','cai','cn']:co?['vai','kg','cd','kd','ng','nx']:Object.keys(DONGTAC)],
      ['px',PHANXA,lung?['goi','got']:co?['nd','tq','td']:Object.keys(PHANXA)]
    ])for(const k of keys)for(const b of ben){
      ds.push({l,k,b,id:key(l,b,k),t:(l==='px'?'Phản xạ ':'')+bang[k].t+' '+TENBEN[b],v:D[l][b][k],r:bang[k].r})
    }
    return ds
  }
  function uuTien(ds,re){
    // Chỉ sắp xếp các mục chưa khám. Không thay đổi trọng số định khu.
    return ds.filter(x=>!x.v&&!boQua.has(x.id)).map(x=>{
      const cung=re.filter(y=>y.b===x.b);
      const hop=cung.filter(y=>x.r[y.k]>=1.6);
      const tach=hop.length>0&&hop.length<cung.length;
      const ly=tach?'Giúp phân biệt các rễ cùng bên':hop.length?'Bổ sung dữ kiện cho '+hop.map(y=>hien(y.k)).join(', '):'Bổ sung khám hai bên';
      return {...x,ly,hang:tach?2:hop.length?1:0}
    }).sort((a,b)=>b.hang-a.hang)
  }
  function soSanh(re,ds,mo){
    const box=el('<details class="p1-compare"><summary>So sánh các rễ được gợi ý</summary></details>');
    for(const x of re){
      const item=el('<article></article>');
      const ten=el('<b></b>');ten.textContent=tenKQ(x);item.append(ten);
      for(const [t,ls] of [['Ủng hộ',x.kh],['Không phù hợp',x.kg]]){
        const p=el('<p></p>');p.textContent=t+' · '+(ls.join(', ')||'Chưa ghi nhận');item.append(p)
      }
      const thieu=ds.filter(y=>y.b===x.b&&!y.v&&y.r[x.k]>=1.6);
      const p=el('<p></p>');p.textContent='Chưa khám · '+(thieu.map(y=>y.t).join(', ')||'Không còn mục tương ứng trong nhóm');item.append(p);
      if(thieu.length)item.append(nut('Khám '+thuong(thieu[0].t),()=>mo(thieu[0])));
      const why=nut('Giải thích vị trí và dấu khám',()=>KhamLai.giaiThich(x,ds,why));
      item.append(why);box.append(item)
    }
    return box
  }
  function baoCao(loai,ds){
    const r=timMuc(D),nguy=[...r.alerts,...canhBaoCoDo(D).luu];
    const thieu=ds.filter(x=>!x.v).map(x=>x.t);
    const nt=ds.filter(x=>x.v==='nt').map(x=>x.t);
    const ghi=ds.filter(x=>x.v).map(x=>x.t+' '+CHUO[x.v]);
    const canh=nguy.length?[r.alerts.length?'Cần đánh giá khẩn':'Cần lưu ý',...nguy]:['Chưa có cảnh báo tự động. Chưa loại trừ cấp cứu.'];
    const phieuCo=[];
    for(const n of ['nhanh','day'])for(const b of ben){
      const cot=doc(n,b);
      const ls=COCHINH.filter(k=>cot[k]!=null).map(k=>hien(k)+' '+diem(cot[k])+((n==='day'?phieu:nhanh).may.has(key('m',k,b))?' (nhóm)':''));
      if(ls.length)phieuCo.push(nguon[n]+' '+TENBEN[b]+' · '+ls.join(', '))
    }
    const boiCanh=Object.fromEntries(BCCHIP)[D.bc]||'Chưa chọn bệnh cảnh';
    const dong=chuTim(D,r).split('\n');
    const coBan=dong.filter(t=>/^(Bối cảnh|Cơ thắt|Khó thở|Dấu tháp|Hành não|Tê,|Mất đau|Yếu:|Giảm phản xạ|Tăng phản xạ|Không đánh giá được)/.test(t));
    const mucThieu='Chưa khám trong nhóm cơ và phản xạ · '+(thieu.join(', ')||'Không còn ô trống');
    const tomTat=[boiCanh,...canh,...coBan,...phieuCo];
    const tinhTrang=['Diễn tiến','Thời gian','Chấn thương'].map((t,i)=>{
      const k=['dienTien','thoiGian','chanThuong'][i];
      return D[k]==='?'?t:null
    }).filter(Boolean);
    if(tinhTrang.length)tomTat.push('Chưa rõ · '+tinhTrang.join(', '));
    const noiDung=loai==='Bệnh án'?[...dong,...phieuCo, ...(ghi.length?['Nhóm đang xem · '+ghi.join(', ')]:[]),mucThieu]:
      loai==='Bàn giao trực'?[...tomTat,mucThieu,
        'Đã ghi trong nhóm · '+(ghi.join(', ')||'Chưa có kết quả'),
        'Đã xử trí · người bàn giao cần bổ sung.',
        'Theo dõi · đối chiếu lại dấu thần kinh, diễn tiến và các mục còn thiếu.']:
      [...tomTat,'Còn '+thieu.length+' ô vận động/phản xạ trong nhóm chưa khám. '+nt.length+' ô NT.'];
    const t=[loai+' · lập lúc '+gioKham(),...noiDung,...xuat('tim'),...xuat('day'),...xuat('nhanh'),
      'Nguồn: Định khu và điểm vận động đã ghi. Mục bỏ trống chưa được xác nhận.'].join('\n');
    xemTruoc(t,'Tổng hợp')
  }
  function ve(nd,r,nhap){
    capNhat(nd,'tim');
    const box=$('.p1-progress',nd);
    if(!box)return;
    const ds=mucKham(),re=r.kq.filter(x=>x.loai==='re');
    const thieu=ds.filter(x=>!x.v),nt=ds.filter(x=>x.v==='nt');
    const xem=$('details',box)?.open;
    box.replaceChildren();
    const chiTiet=el('<details><summary></summary></details>');
    chiTiet.open=!!xem;
    $('summary',chiTiet).textContent=`Cơ và phản xạ · ${ds.length-thieu.length-nt.length}/${ds.length} đã khám · ${nt.length} NT · ${thieu.length} trống`;
    chiTiet.append(el('<p class="phu">Chỉ đếm từng động tác và bên trong nhóm bệnh cảnh. Tiến độ không loại trừ nguy hiểm.</p>'));
    const mo=x=>nhap(x.l,x.k,x.b,x.t);
    for(const x of [...thieu,...nt])chiTiet.append(nut((x.v?'NT · ':'')+x.t,()=>mo(x)));
    box.append(chiTiet);
    const goiY=uuTien(ds,re)[0];
    if(r.alerts.length){
      box.append(nut('Ưu tiên xem cảnh báo khẩn',()=>$('.examBar .tomtat').click()))
    }else if(goiY&&(D.bc||r.n||soBuoc())){
      const p=el('<p class="phu"></p>');p.textContent=goiY.ly;
      box.append(p,nut('Khám tiếp · '+goiY.t,()=>mo(goiY)),nut('Bỏ qua',()=>{boQua.add(goiY.id);ve(nd,r,nhap)}))
    }
    if(boQua.size)box.append(nut('Xét lại mục đã bỏ qua',()=>{boQua.clear();ve(nd,r,nhap)}));
    const ket=$('.p1-report',nd);
    const dangMo=$('details',ket)?.open;
    ket.replaceChildren();
    if(re.length){
      const bang=soSanh(re,ds,mo);bang.open=!!dangMo;ket.append(bang)
    }
    ket.append(el('<h3>Xem trước và sao chép</h3>'));
    for(const t of ['Báo cáo nhanh','Bệnh án','Bàn giao trực'])ket.append(nut(t,()=>baoCao(t,ds)));
  }
  function huongDan(nd,datTab,bar,jump,topBtn,thuGon){
    const i=soBuoc(),o=thanh(nd,'tim');
    nguonBang(nd);
    const tt=el('<div class="p1-progress"></div>');
    const ket=el('<div class="p1-report"></div>');
    $('.du-kien',nd).after(ket);
    $('.gd-alert',nd).after(tt);
    if(!i)return;
    nd.classList.add('p1-guide');
    const heading=el('<div class="p1-head"><b></b><p></p></div>');
    $('b',heading).textContent=i+'/6 · '+buoc[i-1];
    $('p',heading).textContent=[
      'Chọn bệnh cảnh và kiểm tra dấu nguy hiểm. Có thể xem xử trí ngay.',
      'Ghi thông tin đã hỏi. Chưa rõ thì để trống.',
      'Khám từng bên. Có thể chuyển điểm đã xác nhận từ Thang điểm.',
      'Ghi cảm giác và phản xạ. Đánh dấu NT nếu không thể đánh giá.',
      D.chanThuong==='co'?'Ưu tiên đánh giá chấn thương. Không gợi ý nghiệm pháp kích thích ở bước này.':
        $('.p1-np',nd)?'Chỉ thực hiện khi phù hợp và an toàn. Bấm tên để xem cách khám.':'Chưa có nghiệm pháp riêng cho bệnh cảnh này. Có thể sang Tổng hợp.',
      'Đối chiếu cảnh báo, dữ kiện còn thiếu và nguồn của từng bảng trước khi sao chép.'
    ][i-1];
    o.after(heading);
    const nav=el('<div class="p1-pager"></div>');
    for(const [j,t] of buoc.entries()){
      const b=nut(String(j+1),()=>denBuoc(j+1));b.setAttribute('aria-label',t);
      if(j+1===i)b.setAttribute('aria-current','step');
      nav.append(b)
    }
    heading.append(nav);
    const step=(s,...ids)=>{for(const x of $$(s,nd))x.classList.toggle('p1-hide',!ids.includes(i))};
    step('.fast,.gd-safety',1);
    step('.gd-bc,.p1-context',1,2);
    step(':scope > .gd-context',1,2);
    step('.gd-tang',2);
    if(i===1)step(':scope > .gd-context > .tc-o:not(:has([name=chanThuong]))',2);
    heading.after($('.gd-alert',nd));
    step('.gd-bck',1,4,5);
    step('.gd-bck > :not(.p1-np,.p1-roots,.p1-tk)',1);
    step('.p1-np',D.chanThuong==='co'?0:5);
    step('.p1-tk',4);
    step('.p1-roots,.skipFlags,.mucluc,.mlt',0);
    step('.urgent,#kqt,.missing,.du-kien,.kqs,.bcs,.p1-report,.chepkq,.gd-actions',6);
    step('.p1-progress',3,4,6);
    step('.be',3,4);
    if(i===6)heading.after($('.gd-alert',nd),$('.khac-phieu',nd),ket);
    const tab=i===3?'co':i===4?'te':'khac';
    datTab(tab);
    for(const x of $$('section[data-t]',nd))x.hidden=!({1:['khac'],3:['co'],4:['te','px']}[i]||[]).includes(x.dataset.t);
    $('.tabt').classList.add('p1-hide');
    if(i===1)$('.gd-safety',nd).open=true;
    // Thu gọn hình khi vào luồng hướng dẫn trên điện thoại, vẫn có thể mở lại.
    if(i===3&&!RONG.matches)thuGon();
    jump.textContent=i===1?'Tự do':'‹ Trước';
    jump.onclick=()=>{if(i===1)location.hash='#/tim';else denBuoc(i-1)};
    topBtn.className='jump';topBtn.removeAttribute('aria-label');
    topBtn.textContent=i===6?'Đầu trang':'Tiếp ›';
    topBtn.onclick=()=>{if(i===6)scrollTo(0,0);else denBuoc(i+1)};
    bar.addEventListener('click',e=>{
      e.stopImmediatePropagation();
      if($('.gd-alert .gap',nd))$('.gd-alert',nd).scrollIntoView({block:'center'});
      else if(i!==6)denBuoc(6);
      else $('#kqt').scrollIntoView({block:'start'})
    },true);
    $('.missing',nd).addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      e.stopImmediatePropagation();
      denBuoc(/cảm giác/.test(b.textContent)?4:/Diễn tiến|Thời gian|Đau trội|Mức yếu|Chấn thương/.test(b.textContent)?2:1)
    },true);
  }
  return {huongDan,ve,thanh,ghi,moi,sua,nguonBang,capNhat,xuat}
})();
