/* GD8 · TH41: ba hình có thanh kéo trong bài Hẹp ống sống, Trượt đốt sống, Thoát vị đĩa.
   Thanh kéo chỉ đổi hình và câu dưới hình. Không đổi D, không ảnh hưởng cảnh báo, thẻ kết quả, bản chép. */
Object.assign(NG,{
 ao1:['AO Surgery Reference: thoát vị trung tâm và cạnh trung tâm','https://surgeryreference.aofoundation.org/spine/degenerative/lumbar/disc-herniation-central-posterolateral/definition'],
 ao2:['AO Surgery Reference: thoát vị lỗ liên hợp và ngoài lỗ','https://surgeryreference.aofoundation.org/spine/degenerative/lumbar/disc-herniation-foraminal-extraforaminal/definition'],
 m16:['Medicine 2016: thoát vị đĩa bên so với thoát vị giữa','https://pmc.ncbi.nlm.nih.gov/articles/PMC4998615']});
const PHUHINH='<p class="phu">Sơ đồ giản lược, không đúng tỉ lệ. Không dùng để đo trên phim.</p>';

/* H1 */
const TENH1=['Cúi người','Đứng thẳng','Ưỡn lưng, đi bộ'];
const CAUH1=['<b>Cúi người:</b> ống sống và lỗ liên hợp rộng hơn, rễ bớt bị ép. Vì vậy người bệnh đỡ khi ngồi, cúi, đẩy xe hoặc đạp xe.',
 '<b>Đứng thẳng:</b> ống sống đã hẹp sẵn do đĩa lồi, gai xương và dây chằng vàng dày.',
 '<b>Ưỡn lưng, đứng lâu, đi bộ:</b> ống sống hẹp thêm, rễ bị ép và thiếu máu. Đau, tê, mỏi chân tăng dần khi đi, đỡ khi ngồi hoặc cúi. Khập khiễng do mạch máu thì đỡ khi đứng yên.'];
const vungH1=v=>v<=30?0:v<70?1:2;
function hinhHep(){const n=el(`<div class="hinh gd-h41" data-h="hep"><div class="a"></div><label class="keot">Kéo từ cúi người tới ưỡn lưng<input type="range" min="0" max="100" step="1" value="50"></label><p class="kq"></p><p class="phu">Dấu đứng yên là đỡ nghiêng về mạch máu. Vẫn khám mạch chân trước khi nghĩ hẹp ống sống. <a href="#/luudo/khapkhieng">Lưu đồ khập khiễng</a></p>${PHUHINH}</div>`);
  const r=$('input',n),h=hinh3D({nhin:'doc',phang:()=>catHep(r.value/100).svg,mo:()=>'Cột sống thắt lưng cắt dọc, hẹp ống sống L4–L5: '+TENH1[vungH1(+r.value)],
    ba:()=>{const v=r.value/100;return{che:'duoi',tang:3,muc:vt('L5'),toi:'L4',phong:.68,do:.12+.8*v,khoi:{dia:'L4',o:'gi',co:.3+.4*v},hep:.3+.75*v}}});$('.a',n).append(h);
  const ve=()=>{const v=+r.value,z=vungH1(v);h.ve();r.setAttribute('aria-valuetext',TENH1[z]);$('.kq',n).innerHTML=CAUH1[z];vach(r)};
  r.addEventListener('input',ve);ve();return n}

/* H2. o.kq false: trang máy tra đã có thẻ kết quả riêng. o.khi(p): báo phần trăm khi kéo */
const KIEUTRUOT=[['th','Thoái hóa, L4 trên L5'],['eo','Eo, L5 trên S1']],PHUTRUOT={th:'Thoái hóa hay gặp L4–5 và L3–4.',eo:'Eo hay gặp L5–S1.'};
function cauTruot(p){if(!(p>0))return 'Chưa trượt.';const g=meyerding(p);
  return (g==='V'?'<b>Trượt hoàn toàn</b>, thường gọi độ V.':`<b>Độ ${g}</b> (${{I:'đến 25%',II:'trên 25% đến 50%',III:'trên 50% đến 75%',IV:'trên 75% đến 100%'}[g]}).`)+(['III','IV','V'].includes(g)?' Từ độ III trở lên là trượt độ cao.':'')}
const nhanTruot=p=>!(p>0)?'Chưa trượt, 0%':(meyerding(p)==='V'?'Trượt hoàn toàn':'Độ '+meyerding(p))+', '+Math.round(p)+'%';
function hinhTruot(o={}){let kieu='th',p=o.p??0;
  const n=el(`<div class="hinh gd-h41" data-h="truot"><div class="chon gd-kieu" role="group" aria-label="Kiểu trượt">${nutc(KIEUTRUOT,kieu)}</div><div class="a"></div><label class="keot">Kéo để đốt trên trượt ra trước<input type="range" min="0" max="120" step="1" value="0" list="gd-vach120"><datalist id="gd-vach120"><option value="25"></option><option value="50"></option><option value="75"></option><option value="100"></option></datalist></label>${o.kq===false?'':'<p class="kq"></p>'}<p class="phu gd-phutruot"></p><p class="phu">Đo trên phim nghiêng tư thế đứng. Đúng ngưỡng thì thuộc độ thấp hơn (quy ước của app).</p>${PHUHINH}</div>`);
  const r=$('input',n),h=hinh3D({nhin:'doc',phang:()=>catTruot(+r.value,kieu),mo:()=>`Cột sống thắt lưng cắt dọc, ${kieu==='th'?'L4 trên L5':'L5 trên S1'}: ${nhanTruot(+r.value)}`,
    ba:()=>{const d=kieu==='th'?'L4':'L5';return{che:'khong',toi:d,phong:.72,truot:{tren:d,p:r.value/100,eo:kieu==='eo'?1:0,vach:1}}}});$('.a',n).append(h);
  const ve=()=>{const q=Math.max(0,Math.min(120,p||0));r.value=q;h.ve();r.setAttribute('aria-valuetext',nhanTruot(p));if(o.kq!==false)$('.kq',n).innerHTML=cauTruot(p);$('.gd-phutruot',n).textContent=PHUTRUOT[kieu];vach(r)};
  r.addEventListener('input',()=>{p=+r.value;ve();o.khi?.(p)});batChon($('.gd-kieu',n),k=>{kieu=k;ve()});
  n.dat=v=>{p=v;ve()};ve();return n}

/* H3 */
const TENH3=['Trung tâm','Cạnh trung tâm','Trong lỗ liên hợp','Ngoài lỗ'],NGANH3=['Giữa','Cạnh','Trong lỗ','Ngoài'];
function cauThoatVi(nac,tang){const R=reBiEp(tang,nac),[n]=RETANG[tang];
  return [`<b>Trung tâm:</b> khối nhỏ có thể chỉ gây đau lưng. Khối lớn ép nhiều rễ đuôi ngựa: hỏi rối loạn tiểu, tê yên ngựa. <a href="#/muc/duoi">Xem khối thoát vị to dần</a>`,
   `<b>Cạnh trung tâm:</b> ép rễ đi qua, rễ ${R.re}. Thoát vị trung tâm và cạnh trung tâm là các kiểu có triệu chứng hay gặp nhất.`,
   `<b>Trong lỗ liên hợp:</b> ép rễ thoát ra, rễ ${R.re}. Đau có thể kiểu rát, dị cảm, khác thoát vị cạnh trung tâm, do ép hạch rễ sau.`,
   `<b>Ngoài lỗ:</b> vẫn ép rễ ${n}. Thoát vị bên (lỗ liên hợp và ngoài lỗ) ít gặp hơn, khoảng 7–12% thoát vị đĩa thắt lưng cùng. Hay mổ qua <a href="#/mo/wiltse">đường Wiltse</a>.`][nac-1]}
function hinhThoatVi(){let nac=2,tang='L4-5',ben='R';
  const n=el(`<div class="hinh gd-h41" data-h="thoatvi"><div class="gd-h3nut"><div class="chon gd-tang" role="group" aria-label="Tầng đĩa">${nutc(Object.keys(RETANG).map(k=>[k,k.replace('-','–')]),tang)}</div><div class="chon gd-ben" role="group" aria-label="Bên thoát vị">${nutc(CHONBEN,ben)}</div></div><div class="a"></div><div class="gd-th3"></div><p class="kq"></p><p class="phu gd-huong">Rễ tô đỏ là rễ bị ép.</p>${PHUHINH}${nguonNho(['ao1','ao2','m16'])}</div>`);
  const t=thuoc({n:4,nhom:NGANH3.map(x=>[x,1]),ten:'Vị trí khối thoát vị',len:'Vào giữa một nấc',xuong:'Ra ngoài một nấc'});$('.gd-th3',n).append(t);
  const h=hinh3D({nhin:'sau',phang:()=>catThoatVi(nac,tang,ben),mo:()=>`Khối thoát vị ${TENH3[nac-1].toLowerCase()}, tầng ${tang.replace('-','–')}, nhìn từ phía sau`,
    ba:()=>{const [a]=RETANG[tang],R=reBiEp(tang,nac),khoi={dia:a,o:['gi','be','lo','ngoai'][nac-1],co:nac===1?1.2:1.1};return nac===1?{phong:.66,che:'duoi',tang:+a[1]-1,muc:vt('L5'),do:.85,khoi}:{phong:.7,che:'re',muc:vt(R.re),ben,khoi}},
    doi:b=>{const c=$('.gd-huong',n);if(c)c.textContent=b?'Rễ tô đỏ là rễ bị ép. Nhìn từ phía sau, đã cắt bỏ cung sau, phải của người bệnh ở bên phải hình.':'Rễ tô đỏ là rễ bị ép. Nhìn từ phía chân lên, phía sau ở trên.'}});$('.a',n).append(h);
  const ve=()=>{h.ve();t.dat(nac-1,NGANH3[nac-1],j=>j<nac);$('input',t).setAttribute('aria-valuetext',TENH3[nac-1]);$('.kq',n).innerHTML=cauThoatVi(nac,tang)};
  t.khi=i=>{nac=i+1;ve()};batChon($('.gd-tang',n),k=>{tang=k;ve()});batChon($('.gd-ben',n),k=>{ben=k;ve()});
  n.dat=(a,b,c)=>{nac=a;if(b)tang=b;if(c)ben=c;$$('.gd-tang button',n).forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===tang));$$('.gd-ben button',n).forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===ben));ve()};
  ve();return n}

const HINHBAI={hep:hinhHep,truot:hinhTruot,thoatvi:hinhThoatVi};
/* gắn hình vào bài sau khi trang đã ghép HTML: chèn ngay dưới tiêu đề mục */
function ganHinhBai(x,goc){for(const [muc,ten] of x.hinh||[]){const h=[...goc.querySelectorAll('h2')].find(e=>e.textContent===muc);if(h&&HINHBAI[ten])h.after(HINHBAI[ten]())}}
