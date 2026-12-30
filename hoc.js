/* P4 · Nội dung tĩnh. Không nhận đối tượng ca, không ghi vào phiếu. */
const HocTaiCho=(()=>{
  const sources={
    is:['ISNCSCI · Bản sửa đổi 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC8152171/'],
    z:['Phạm vi áp dụng ZPP · ISNCSCI 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC10853064/'],
    pl:['Vaccaro và cộng sự · TLICS','https://cumming.ucalgary.ca/sites/default/files/teams/122/education/neurosurgery/spine-8-vaccaro-tlics-spine.pdf'],
    t:['Thuật ngữ cột sống · T và D','https://iunajaf.edu.iq/Gradual/Publicationoflectures/uploadsPdf/vertebral%20column%201%20.pdf']
  };
  // Ký hiệu, tên, giải thích, ví dụ, mã nguồn, từ khóa.
  const terms={
    t1:['T1/D1','Mức ngực thứ nhất','T1 và D1 đều chỉ mức ngực thứ nhất khi đánh số cột sống hoặc khoanh thần kinh.','Phiếu quốc tế ghi khoanh T1, ứng dụng ghi D1. Cần phân biệt khoanh thần kinh với đốt sống cùng số.',['t','is'],'t1 d1 thoracic'],
    lt:['LT','Chạm nhẹ','LT (light touch) là cảm giác khi da được chạm nhẹ, so với vùng tham chiếu ở má.','Nếu vẫn cảm nhận được nhưng giảm rõ so với má, ghi LT 1 ở đúng bên đã khám.',['is'],'light touch'],
    pp:['PP','Châm kim','PP (pin prick) đánh giá khả năng phân biệt đầu nhọn với đầu tù và so sánh độ sắc cảm nhận với má.','Nếu còn cảm thấy chạm nhưng không phân biệt được nhọn và tù khi thử hợp lệ, ghi PP 0.',['is'],'pin prick pinprick'],
    dap:['DAP','Cảm giác áp lực sâu hậu môn','DAP (deep anal pressure) ghi nhận người bệnh có cảm nhận được áp lực sâu khi khám hậu môn trực tràng hay không.','Người bệnh nhận biết đúng áp lực sâu lặp lại thì ghi DAP có, dù chưa thấy co cơ theo lệnh.',['is'],'deep anal pressure'],
    vac:['VAC','Co cơ thắt hậu môn tự ý','VAC (voluntary anal contraction) là sự co chủ động của cơ thắt hậu môn ngoài theo yêu cầu.','Chỉ có co phản xạ khi kích thích chưa đủ để ghi VAC có.',['is'],'voluntary anal contraction'],
    ais:['AIS','Phân độ tổn thương tủy','AIS (ASIA Impairment Scale) phân loại chức năng cảm giác và vận động theo các mức A đến E dựa trên khám ISNCSCI.','Hai người có cùng mức thần kinh C6 vẫn có thể khác độ AIS. Không suy ra AIS chỉ từ mức C6.',['is'],'asia impairment scale'],
    zpp:['ZPP','Vùng bảo tồn một phần','ZPP (zone of partial preservation) ghi mức xa nhất dưới mức cảm giác hoặc vận động còn giữ một phần chức năng, xét riêng từng bên khi đủ điều kiện.','Nếu có VAC, ZPP vận động hai bên không áp dụng (NA). ZPP cảm giác được xét riêng.',['is','z'],'zone of partial preservation'],
    plc:['PLC','Phức hợp dây chằng phía sau','PLC (posterior ligamentous complex) gồm các dây chằng trên gai, liên gai, dây chằng vàng và bao khớp liên mỏm.','Trong TLICS, nghi tổn thương PLC và xác định đứt PLC là hai lựa chọn khác nhau.',['pl'],'posterior ligamentous complex tlics']
  };
  function node(tag,text,cls){
    const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e
  }
  function button(text,fn){
    const b=node('button',text);b.type='button';b.onclick=fn;return b
  }
  function trigger(id,caption){
    const t=terms[id],b=button(caption||t[0],()=>openCard(id,b));
    b.dataset.learn=id;b.setAttribute('aria-haspopup','dialog');
    b.setAttribute('aria-label',t[0]+' · '+t[1]);
    return b
  }
  function openCard(id,from){
    const t=terms[id],d=node('dialog',null,'learnSheet');
    const pos=[scrollX,scrollY],route=location.hash;
    const h=node('header'),title=t[1];
    d.setAttribute('aria-label',title);
    h.append(node('strong','Tra thuật ngữ'),button('Đóng',()=>d.close()));
    const body=node('div',null,'learnContent');
    const alert=document.querySelector('.urgent .gap,.gd-warn');
    if(alert)body.append(node('p','Ca đang khám có cảnh báo khẩn. Đóng để quay lại.','learnAlert'));
    body.append(node('b',t[0],'learnTag'),node('h2',title),node('p',t[2]));
    const ex=node('div',null,'learnExample');
    ex.append(node('strong','Ví dụ minh họa'),node('p',t[3]));body.append(ex);
    const refs=node('details');refs.append(node('summary','Nguồn tham khảo'));
    for(const key of t[4]){
      const [name,url]=sources[key],a=node('a',name+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)
    }
    body.append(refs);d.append(h,body);document.body.append(d);
    d.onclose=()=>{
      d.remove();
      if(route===location.hash&&from.isConnected){
        from.focus({preventScroll:true});window.scrollTo({left:pos[0],top:pos[1],behavior:'instant'})
      }
    };
    d.showModal()
  }
  function group(keys,label){
    const box=node('div',null,'learnBox');
    box.setAttribute('role','group');box.setAttribute('aria-label',label);
    box.append(node('span',label));
    for(const k of keys)box.append(trigger(k));
    return box
  }
  function mount(page){
    const n=document.querySelector('#app .nd');
    if(!n)return;
    if(page==='diem'&&n.querySelector('#kqd')&&!n.querySelector('.learnBox')){
      const row=group(['t1','lt','pp','dap','vac','ais','zpp','plc'],'Tra nhanh');
      const keys=n.querySelector('.keys');
      if(keys)keys.before(row);else n.prepend(row);
      const outcome=n.querySelector('#kqd');
      if(n.querySelector('.phieu.o,.co10'))outcome.after(group(['ais','zpp'],'Giải thích'));
    }
    if(page==='diemgay'||page==='luudo'){
      const host=document.querySelector('#app .gd-ca')||document.querySelector('#app .mu');
      if(host&&!host.querySelector('.learnBox'))host.after(group(page==='diemgay'?['plc']:['plc','ais'],'Tra nhanh'))
    }
    if(['','muc','benh','phuluc','mo'].includes(page))n.classList.add('learnLayout');
    if(page===''||page==='muc'){
      const box=group(['t1'],'Tra nhanh');
      const anchor=n.querySelector(':scope > .gd-mocanh,:scope > .be,:scope > .gap');
      if(anchor)anchor.after(box);else n.prepend(box)
    }
  }
  function search(list,words,normalize){
    if(!words[0])return;
    const hits=[];
    for(const [k,t] of Object.entries(terms)){
      const text=[t[0],t[1],t[5]];
      if(!words.every(w=>normalize(text.join(' ')).includes(w)))continue;
      const b=trigger(k,t[0]+' · '+t[1]);
      b.prepend(node('small','Thuật ngữ'));hits.push(b)
    }
    // Keep existing clinical destinations first for ambiguous queries.
    if(list.childElementCount)list.append(...hits);else list.prepend(...hits)
  }
  return Object.freeze({mount,search})
})();
