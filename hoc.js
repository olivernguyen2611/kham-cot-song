/* P4 · Nội dung tĩnh. Không nhận đối tượng ca, không ghi vào phiếu. */
const HocTaiCho=(()=>{
  const sources={
    is:['ISNCSCI · Bản sửa đổi 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC8152171/'],
    z:['Phạm vi áp dụng ZPP · ISNCSCI 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC10853064/'],
    pl:['Vaccaro và cộng sự · TLICS','https://cumming.ucalgary.ca/sites/default/files/teams/122/education/neurosurgery/spine-8-vaccaro-tlics-spine.pdf'],
    re:['Robblee & Katzberg · Bảng 3','https://pmc.ncbi.nlm.nih.gov/articles/PMC4942461/'],
    nt:['Khuyến cáo của WFNS về nón tủy và đuôi ngựa','https://pmc.ncbi.nlm.nih.gov/articles/PMC10943478/'],
    mo:['Mobbs và cộng sự · Các đường hàn liên thân đốt','https://pmc.ncbi.nlm.nih.gov/articles/PMC5039869/'],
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
  const pairs={
    re:['Rễ và dây thần kinh','Rễ L5','Dây mác chung','Cùng có thể gây bàn chân rũ. Khám thêm động tác do dây khác chi phối.',[
      ['Vị trí','Rễ thần kinh trước khi các sợi phân bố vào nhiều dây ngoại biên.','Dây ngoại biên, ví dụ tổn thương ở cổ xương mác.'],
      ['Điểm giống','Có thể yếu gấp mu chân và duỗi ngón cái.','Cũng có thể yếu cả hai động tác này.'],
      ['Điểm gợi ý','Có thể yếu thêm động tác nghiêng trong bàn chân hoặc dạng háng.','Có thể yếu nghiêng ngoài bàn chân, trong khi nghiêng trong còn tốt nếu tổn thương đơn độc.']
    ],'Bàn chân rũ kèm yếu dạng háng gợi ý cần khảo sát ngoài phạm vi dây mác chung. Một dấu đơn lẻ không đủ để định khu.','re','L5 rễ dây mác bàn chân rũ'],
    non:['Nón tủy và đuôi ngựa','Nón tủy','Đuôi ngựa','Cả hai có thể gây tê vùng yên ngựa và rối loạn cơ thắt. Biểu hiện có thể chồng lấp.',[
      ['Cấu trúc','Đoạn tận của tủy sống, ở gần các rễ thắt lưng và cùng.','Bó rễ thần kinh đi xuống trong ống sống dưới nón tủy.'],
      ['Vận động','Có thể phối hợp dấu neuron vận động trên và dưới.','Thường có dấu neuron vận động dưới ở các rễ bị ảnh hưởng.'],
      ['Phân bố','Yếu chân có xu hướng đối xứng hơn.','Có thể không đối xứng và kèm đau theo rễ.']
    ],'Tê yên ngựa mới xuất hiện kèm bí tiểu cần đánh giá khẩn. Không chờ phân biệt xong hai hội chứng mới xử trí.','nt','conus medullaris cauda equina ces'],
    mo:['OLIF và LLIF','OLIF','LLIF xuyên cơ','Ở đây LLIF chỉ đường bên xuyên cơ thắt lưng lớn, so sánh tại các tầng thắt lưng trên L5–S1.',[
      ['Đường tiếp cận','Chếch trước bên, sau phúc mạc.','Từ bên, sau phúc mạc.'],
      ['Mốc giải phẫu','Qua khoảng giữa mạch lớn và bờ trước cơ thắt lưng lớn.','Đi xuyên cơ thắt lưng lớn đến đĩa đệm.'],
      ['Cấu trúc cần chú ý','Mạch lớn và chuỗi giao cảm nằm gần hành lang tiếp cận.','Đám rối thắt lưng nằm trong cơ thắt lưng lớn.']
    ],'Trên lát cắt ngang L4–L5, phân biệt đường đi phía trước cơ với đường xuyên cơ. Bảng này không xác định đường mổ phù hợp cho một ca cụ thể.','mo','olif llif xlif dlif hàn liên thân đốt']
  };
  function node(tag,text,cls){
    const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e
  }
  function button(text,fn){
    const b=node('button',text);b.type='button';b.onclick=fn;return b
  }
  function trigger(id,caption){
    const t=terms[id],b=button(caption||(t?t[0]:pairs[id][0]),()=>openCard(id,b));
    b.dataset.learn=id;b.setAttribute('aria-haspopup','dialog');
    if(t)b.setAttribute('aria-label',t[0]+' · '+t[1]);
    return b
  }
  function openCard(id,from){
    const t=terms[id],p=pairs[id],d=node('dialog',null,'learnSheet');
    const pos=[scrollX,scrollY],route=location.hash;
    const h=node('header'),title=t?t[1]:p[0];
    d.setAttribute('aria-label',title);
    h.append(node('strong',t?'Tra thuật ngữ':'So sánh để học'),button('Đóng',()=>d.close()));
    const body=node('div',null,'learnContent');
    const alert=document.querySelector('.urgent .gap,.gd-warn');
    if(alert)body.append(node('p','Ca đang khám có cảnh báo khẩn. Đóng để quay lại.','learnAlert'));
    if(t){
      body.append(node('b',t[0],'learnTag'),node('h2',title),node('p',t[2]));
    }else{
      body.append(node('h2',title),node('p',p[3]));
      const table=node('table'),thead=node('thead'),tr=node('tr'),tbody=node('tbody');
      for(const text of p.slice(1,3)){const th=node('th',text);th.scope='col';tr.append(th)}
      thead.append(tr);table.append(thead);
      for(const [name,left,right] of p[4]){
        const label=node('tr'),th=node('th',name),row=node('tr');
        th.colSpan=2;label.append(th);row.append(node('td',left),node('td',right));tbody.append(label,row)
      }
      table.append(tbody);body.append(table)
    }
    const ex=node('div',null,'learnExample');
    ex.append(node('strong','Ví dụ minh họa'),node('p',t?t[3]:p[5]));body.append(ex);
    const refs=node('details');refs.append(node('summary','Nguồn tham khảo'));
    for(const key of t?t[4]:[p[6]]){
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
    if(['','muc','benh','phuluc','mo'].includes(page)){
      const keys=page==='mo'?['mo']:page==='phuluc'?['mo','re','non']:['re','non','mo'];
      const box=group(keys,'So sánh để học');
      if(page===''||page==='muc')box.append(trigger('t1'));
      const anchor=n.querySelector(':scope > .gd-mocanh,:scope > .be,:scope > .gap');
      if(anchor)anchor.after(box);else n.prepend(box)
    }
  }
  function search(list,words,normalize){
    if(!words[0])return;
    const hits=[];
    for(const [k,t] of Object.entries({...terms,...pairs})){
      const text=terms[k]?[t[0],t[1],t[5]]:[t[0],t[1],t[2],t[7]];
      if(!words.every(w=>normalize(text.join(' ')).includes(w)))continue;
      const b=trigger(k,terms[k]?t[0]+' · '+t[1]:t[0]);
      b.prepend(node('small',terms[k]?'Thuật ngữ':'So sánh để học'));hits.push(b)
    }
    // Keep existing clinical destinations first for ambiguous queries.
    if(list.childElementCount)list.append(...hits);else list.prepend(...hits)
  }
  return Object.freeze({mount,search})
})();
/* thu */
