/* GD8: hướng điều trị và danh mục thuốc theo triệu chứng, kèm soát chống chỉ định theo thông tin người bệnh.
   Hỗ trợ quyết định cho bác sĩ, KHÔNG phải đơn thuốc. App không kê đơn, không tính liều.
   Khi các nguồn mâu thuẫn: theo phác đồ Bộ Y tế (người dùng chốt 26/12/2026), ghi kèm nguồn nước ngoài.
   Trạng thái duyệt: xem hằng DUYET. Kế hoạch: GD8, Kham_cot_song_GD8_Ke_hoach_danh_muc_thuoc.md bản 1.1.
   Quy tắc soát chỉ gồm các ô đã có nguồn. Ô còn dấu hỏi trong kế hoạch KHÔNG có ở đây, nên danh sách soát chưa đầy đủ. */
Object.assign(NG,{
 byt361:['Bộ Y tế 2014, Quyết định 361/QĐ-BYT: hướng dẫn bệnh cơ xương khớp (bản chép trên vnras)','https://vnras.com/huong-dan-chan-doan-va-dieu-tri-cac-benh-co-xuong-khop-theo-bo-y-te-quyet-dinh-so-361-qd-byt-ngay-25-01-2014/'],
 acp17:['ACP 2017: điều trị không xâm lấn đau thắt lưng','https://pubmed.ncbi.nlm.nih.gov/28192789/'],
 who23:['WHO 2023: đau thắt lưng mạn nguyên phát','https://www.who.int/publications/i/item/9789240081789'],
 cashin21:['Cashin, BMJ 2021: thuốc giãn cơ cho đau thắt lưng','https://pmc.ncbi.nlm.nih.gov/articles/PMC8262447'],
 goldberg15:['Goldberg, JAMA 2015: corticoid uống cho đau rễ thắt lưng','https://pmc.ncbi.nlm.nih.gov/articles/PMC5875432'],
 mhradic:['MHRA 2013: chống chỉ định mới của diclofenac','https://www.gov.uk/drug-safety-update/diclofenac-new-contraindications-and-warnings'],
 coch13:['Cochrane 2013: điều trị không mổ hẹp ống sống có khập khiễng','https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD010712/information'],
 mart23:['Tổng quan 2023: gabapentin, pregabalin trong hẹp ống sống','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10716263/'],
 emathio:['EMA 2013: hạn chế thiocolchicoside uống và tiêm','https://www.ema.europa.eu/en/documents/press-release/european-medicines-agency-recommends-restricting-use-thiocolchicoside-mouth-or-injection_en.pdf'],
 ematolp:['EMA 2012: hạn chế tolperisone','https://www.ema.europa.eu/en/medicines/human/referrals/tolperisone'],
 qld11147:['Cục Quản lý Dược 2013, Công văn 11147/QLD-ĐK: tolperison (bản chép trên vnras)','https://vnras.com/cong-van-11147-qld-dk/'],
 nhsnsaid:['NHS Highland: danh mục NSAID','https://www.rightdecisions.scot.nhs.uk/tam-treatments-and-medicines-nhs-highland/formularies/highland-formulary/musculoskeletal-and-joint-disease/drugs-used-in-rheumatic-diseases-and-gout/non-steroidal-anti-inflammatory-drugs-nsaids-formulary'],
 msdnsaid:['MSD Manual: bảng NSAID','https://merckmanuals.com/professional/multimedia/table/nonsteroidal-anti-inflammatory-drugs-nsaids'],
 fdathai:['FDA 2020: tránh NSAID từ tuần 20 của thai kỳ','https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaids-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic'],
 fdapara:['FDA 2025: paracetamol khi có thai','https://www.fda.gov/news-events/press-announcements/fda-responds-evidence-possible-association-between-autism-and-acetaminophen-use-during-pregnancy'],
 fdagaba:['FDA 2019: gabapentin, pregabalin và suy hô hấp','https://www.fda.gov/safety/medical-product-safety-information/neurontin-gralise-horizant-and-lyrica-lyrica-cr-pregabalin-drug-safety-communication'],
 dulo:['Nhãn Cymbalta (duloxetine), Mỹ','https://uspl.lilly.com/cymbalta/cymbalta.html'],
 ultram:['Nhãn Ultram (tramadol), Mỹ 2023','https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/020281s040lbl.pdf'],
 tylcod:['Nhãn paracetamol và codein, Mỹ (DailyMed)','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=160cd55a-a8ed-43f2-baf7-046d3c3b317f'],
 amifda:['Nhãn amitriptyline, Mỹ 2025','https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/085968s112lbl.pdf'],
 mobic:['Nhãn Mobic (meloxicam), Mỹ 2024','https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/020938s030lbl.pdf'],
 meloemc:['Tóm tắt đặc tính meloxicam, Anh (emc 15474)','https://www.medicines.org.uk/emc/product/15474/smpc'],
 ibufda:['Nhãn ibuprofen, Mỹ (DailyMed)','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=42b6faf5-ef47-6a7a-e063-6394a90ac409'],
 nsfda:['FDA: hướng dẫn dùng thuốc nhóm NSAID','https://webarchive.library.unt.edu/web/20120915203902/http://www.fda.gov/downloads/Drugs/DrugSafety/ucm088646.pdf'],
 celepdr:['PDR: Celebrex (celecoxib)','https://www.pdr.net/drug-summary/Celebrex-celecoxib-532'],
 celespc:['Tóm tắt đặc tính celecoxib, Anh','https://www.medicines.org.uk/emc/product/14537/smpc'],
 etorispc:['Tóm tắt đặc tính etoricoxib, Anh','https://www.medicines.org.uk/emc/product/9317/smpc'],
 paraspc:['Tóm tắt đặc tính paracetamol, Anh','https://www.medicines.org.uk/emc/product/5164/smpc'],
 emacalci:['EMA 2012: hạn chế dùng lâu calcitonin','https://www.ema.europa.eu/en/news/european-medicines-agency-recommends-limiting-long-term-use-calcitonin-medicines'],
 tgab6:['TGA: vitamin B6 và bệnh thần kinh ngoại biên','https://www.tga.gov.au/news/safety-updates/medicines-containing-vitamin-b6-pyridoxine-pyridoxal-or-pyridoxamine'],
 myonal:['Nhãn Myonal (eperisone), bản dịch nhãn Nhật','https://www.rxreasoner.com/monographs/myonal/precautions'],
 epevn:['Tờ hướng dẫn eperison 50 mg lưu hành tại Việt Nam','https://trungtamthuoc.com/pdf/huong-dan-su-dung-thuoc-at-eperison-50mg-trungtamthuoc.pdf'],
 beers23:['AGS Beers 2023 (tóm tắt AFP)','https://www.aafp.org/pubs/afp/issues/2024/0400/practice-guidelines-inappropriate-medication-use-older-adults.pdf'],
 dtibu:['Dược thư Quốc gia 2022: ibuprofen (bản tóm lược trên trungtamthuoc)','https://trungtamthuoc.com/hoat-chat/ibuprofen'],
 dtdic:['Dược thư Quốc gia 2022: diclofenac (bản tóm lược trên trungtamthuoc)','https://trungtamthuoc.com/hoat-chat/diclofenac'],
 dttra:['Dược thư Quốc gia 2022: tramadol (bản tóm lược trên trungtamthuoc)','https://trungtamthuoc.com/hoat-chat/tramadol'],
 dtepe:['Dược thư Quốc gia 2022: eperison (bản tóm lược trên trungtamthuoc)','https://trungtamthuoc.com/hoat-chat/eperisone']});

/* Thuốc không có ở cơ sở: vẫn hiện để biết khuyến cáo, nhưng gập ở cuối nhóm. Theo lời người dùng 26/12/2026: có eperison, tramadol, hầu hết các thuốc khác; không có duloxetine. */
const KHONGCOSO=['dulo'];

/* ---------- thông tin người bệnh (chỉ trong bộ nhớ trang, xóa khi Ca mới) ---------- */
const NBNHOM={
 thai:{t:'Thai, cho con bú',ds:{co:'Có thai',kt:'Có thể có thai, không tránh thai',bu:'Đang cho con bú'}},
 than:{t:'Thận',ds:{t3059:'eGFR 30–59',t30:'eGFR dưới 30 hoặc lọc máu'}},
 gan:{t:'Gan, rượu',ds:{gan:'Bệnh gan mạn',gc:'Xơ gan Child-Pugh C, suy gan nặng',ruou:'Uống rượu nhiều'}},
 th:{t:'Tiêu hóa',ds:{loet:'Loét hoặc xuất huyết tiêu hóa đang có',tsloet:'Tiền sử loét hoặc xuất huyết',ibd:'Bệnh viêm ruột'}},
 tim:{t:'Tim mạch',ds:{suytim:'Suy tim NYHA II–IV',mv:'Bệnh mạch vành, đột quỵ, động mạch ngoại biên',nmc:'Mới nhồi máu cơ tim, đang hồi phục',nhip:'Rối loạn nhịp, rối loạn dẫn truyền',cabg:'Sắp hoặc mới mổ bắc cầu chủ vành',tha:'Tăng huyết áp trên 140/90 chưa kiểm soát',ytnc:'Có yếu tố nguy cơ tim mạch (tăng huyết áp, mỡ máu, đái tháo đường, hút thuốc)'}},
 dh:{t:'Dị ứng, hô hấp',ds:{hen:'Hen hoặc phản ứng sau aspirin, NSAID',sulfa:'Dị ứng sulfonamide',suyhh:'Suy hô hấp đáng kể',hh:'Bệnh hô hấp mạn, ngưng thở khi ngủ'}},
 tk:{t:'Thần kinh, mắt, tiểu',ds:{dk:'Động kinh',dkk:'Động kinh chưa kiểm soát',glau:'Glaucoma góc hẹp',bitieu:'Bí tiểu, phì đại tuyến tiền liệt',nga:'Nguy cơ ngã',tramcam:'Trầm cảm, ý nghĩ tự tử',lc:'Rối loạn lưỡng cực'}},
 khac:{t:'Khác',ds:{dtd:'Đái tháo đường',lamdung:'Lạm dụng thuốc, chất gây nghiện',laixe:'Lái xe, vận hành máy'}},
 thuoc:{t:'Thuốc đang dùng',ds:{warf:'Warfarin, acenocoumarol',doac:'Chống đông thế hệ mới (rivaroxaban, apixaban, dabigatran)',asa:'Aspirin liều thấp',clopi:'Clopidogrel, ticagrelor, prasugrel',cort:'Corticoid toàn thân',nsaid:'NSAID khác, kể cả không kê đơn',para:'Sản phẩm khác có paracetamol',ssri:'SSRI, SNRI, thuốc ba vòng, triptan',imao:'IMAO',linez:'Linezolid hoặc xanh methylen tĩnh mạch (IV) đang dùng/mới ngừng (kiểm tra khoảng cách)',ucthan:'Opioid khác, benzodiazepine, thuốc ngủ (chưa rõ loại)',opioidDang:'Opioid đang dùng (đã rõ loại)',benzoDang:'Benzodiazepine đang dùng',gabaDang:'Gabapentin hoặc pregabalin đang dùng',antidepDang:'Thuốc chống trầm cảm đang dùng',antiepiDang:'Thuốc chống động kinh khác đang dùng',antiPsychDang:'Thuốc chống loạn thần đang dùng',zDang:'Thuốc ngủ nhóm Z đang dùng',relaxDang:'Thuốc giãn cơ tác động TKTW đang dùng',khangchol:'Thuốc kháng cholinergic khác',cyp1a2:'Ức chế CYP1A2 mạnh (fluvoxamine, ciprofloxacin)',cyp2d6:'Ức chế CYP2D6 (fluoxetine, paroxetine, bupropion, quinidine)',cyp3a4:'Ức chế CYP3A4 (erythromycin, ketoconazole, ritonavir)',camung:'Carbamazepine, rifampin, phenytoin',ucmc:'Ức chế men chuyển, chẹn thụ thể angiotensin',ltieu:'Lợi tiểu',cbeta:'Chẹn beta',lithi:'Lithium',mtx:'Methotrexate, ciclosporin',metho:'Methocarbamol',cisa:'Cisaprid',b6:'Vitamin B6 trên 50 mg mỗi ngày'}}};
const NBTRONG=()=>({tuoi:null,tuanThai:null,bao:'?',g:Object.fromEntries(Object.keys(NBNHOM).map(k=>[k,[]])),am:Object.fromEntries(Object.keys(NBNHOM).map(k=>[k,false]))});
const BAO={cap:'Dưới 4 tuần',bancap:'4–12 tuần',man:'Trên 12 tuần'};
/* tuổi là nhóm thứ 10, coi là đã hỏi khi có số */
const daHoiNB=nb=>({da:(nb.tuoi!=null?1:0)+Object.keys(NBNHOM).filter(g=>nb.am[g]||nb.g[g].length).length,tong:1+Object.keys(NBNHOM).length});
const TRE={tre12:'Dưới 12 tuổi',tre16:'12–15 tuổi',tre18:'16–17 tuổi'};
const nhomCua=k=>k==='gia'||k in TRE?'tuoi':k==='boba'?'thuoc':k.startsWith('thai')?'thai':Object.keys(NBNHOM).find(g=>k in NBNHOM[g].ds);
/* yếu tố đang có. Có thai mà chưa ghi tuần thì tính cả ba mốc tuần */
function yeuTo(nb){const s=new Set();if(nb.tuoi>=65)s.add('gia');if(nb.tuoi!=null&&nb.tuoi<18)s.add(nb.tuoi<12?'tre12':nb.tuoi<16?'tre16':'tre18');if(nb.g.thuoc.includes('ucmc')&&nb.g.thuoc.includes('ltieu'))s.add('boba');
  for(const g in NBNHOM)for(const k of nb.g[g])if(k!=='co')s.add(k);
  if(nb.g.thai.includes('co')){const w=nb.tuanThai;if(!(w>0))['thai1','thai2','thai28','thai3'].forEach(x=>s.add(x));else s.add(w<20?'thai1':w<28?'thai2':w<30?'thai28':'thai3')}
  if(s.has('gc'))s.add('gan');if(s.has('dkk'))s.add('dk');return s}
const TENYT=k=>k in TRE?TRE[k]:k==='boba'?'Lợi tiểu cùng ức chế men chuyển hoặc chẹn thụ thể':k==='gia'?'Tuổi từ 65':k==='thai1'?'Có thai dưới 20 tuần':k==='thai2'?'Có thai 20–27 tuần':k==='thai28'?'Có thai 28–29 tuần':k==='thai3'?'Có thai từ 30 tuần':NBNHOM[nhomCua(k)].ds[k];

/* ---------- quy tắc soát: yếu tố → {cột thuốc: [mức, ghi thêm, nguồn]} ----------
   Mức: d chống chỉ định, tr tránh, t thận trọng. Cột: nsaid (ibuprofen, naproxen, NSAID không có cột riêng), diclo, etori, cele, melo,
   para, tram, cod (paracetamol và codein), dulo, ami, gaba (gabapentin, pregabalin), epe, thio. Nguồn mâu thuẫn thì giữ mức chặt hơn. */
const NS=['nsaid','diclo','etori','cele','melo','piro'];
const QT={
 gia:{nsaid:['t','',['ng59']],diclo:['t','',['ng59']],etori:['t','',['ng59']],cele:['t','Người lớn tuổi bắt đầu 200 mg mỗi ngày',['ng59','nhsnsaid']],melo:['t','',['ng59']],para:['t','Nguy cơ cao hơn khi suy gan, suy thận',['who23']],tram:['t','Trên 75 tuổi tối đa 300 mg mỗi ngày. Dễ suy hô hấp, ngã, táo bón',['ultram','dttra']],cod:['t','Dễ suy hô hấp',['tylcod']],dulo:['t','Ngã, hạ huyết áp tư thế',['dulo']],ami:['tr','AGS Beers: tránh do kháng cholinergic, an thần, hạ huyết áp tư thế, lú lẫn và ngã',['beers23']],gaba:['t','Nguy cơ suy hô hấp, bắt đầu liều thấp nhất',['fdagaba']],epe:['t','Cân nhắc giảm liều',['myonal']]},
 thai1:{melo:['tr','Tránh, trừ khi thật cần, liều thấp, ngắn ngày',['meloemc']],diclo:['d','Dược thư ghi chống chỉ định khi có thai hoặc định có thai',['dtdic']],etori:['d','',['etorispc']],cele:['d','',['celespc']],para:['t','FDA 2025: có ghi nhận liên quan với tự kỷ, ADHD, chưa xác lập nhân quả, vẫn hợp lý trong một số tình huống',['fdapara']],tram:['t','Chỉ dùng khi lợi ích lớn hơn nguy cơ. Dùng lâu: hội chứng cai ở trẻ sơ sinh',['dttra','ultram']],cod:['t','Dùng lâu: hội chứng cai ở trẻ sơ sinh',['tylcod']],epe:['t','Chỉ dùng khi lợi ích lớn hơn nguy cơ',['dtepe']],thio:['d','',['emathio']]},
 thai2:{nsaid:['tr','Chỉ khi bác sĩ thấy cần, liều thấp nhất, ngắn nhất, siêu âm ối nếu quá 48 giờ',['fdathai']],diclo:['d','',['dtdic']],etori:['d','',['etorispc']],cele:['d','',['celespc']],melo:['tr','Chỉ khi cần, liều thấp nhất, ngắn nhất',['fdathai','mobic']],para:['t','Xem ghi chú FDA 2025',['fdapara']],tram:['t','',['dttra','ultram']],cod:['t','',['tylcod']],epe:['t','',['dtepe']],thio:['d','',['emathio']]},
 thai3:{nsaid:['d','Dược thư: chống chỉ định ba tháng cuối. FDA: tránh từ 30 tuần vì đóng sớm ống động mạch',['dtibu','fdathai']],diclo:['d','',['dtdic']],etori:['d','',['etorispc']],cele:['d','',['celespc']],melo:['d','Chống chỉ định ba tháng cuối',['meloemc']],para:['t','Xem ghi chú FDA 2025',['fdapara']],tram:['t','Không dùng trước và trong khi đẻ',['dttra']],cod:['t','',['tylcod']],epe:['t','',['dtepe']],thio:['d','',['emathio']]},
 kt:{cele:['d','Phụ nữ có khả năng mang thai không tránh thai hiệu quả',['celespc']],thio:['d','Phụ nữ có khả năng mang thai không tránh thai phù hợp',['emathio']]},
 bu:{melo:['tr','Không khuyên dùng',['meloemc']],nsaid:['tr','Nhà sản xuất khuyên không dùng',['dtibu']],diclo:['t','Chỉ khi thật cần',['dtdic']],etori:['d','',['etorispc']],cele:['d','',['celespc']],tram:['tr','Không cho con bú trong thời gian dùng thuốc',['dttra','ultram']],cod:['tr','Đã có trẻ bú mẹ tử vong khi mẹ chuyển hóa CYP2D6 siêu nhanh',['tylcod']],epe:['d','Dược thư ghi chống chỉ định, nhãn Nhật ghi tránh dùng',['dtepe','myonal']],thio:['d','',['emathio']]},
 t3059:{cod:['t','Dễ gặp tác dụng không mong muốn',['tylcod']],gaba:['t','Thải qua thận: chỉnh liều theo chức năng thận',['fdagaba']]},
 t30:{nsaid:['d','Mức lọc cầu thận dưới 30',['dtibu']],diclo:['d','',['dtdic']],etori:['d','',['etorispc']],cele:['d','',['celespc']],melo:['d','Suy thận nặng chưa lọc máu: chống chỉ định. Đang lọc máu: tối đa 7,5 mg mỗi ngày',['meloemc','mobic']],para:['t','Thận trọng khi suy thận nặng',['paraspc']],tram:['d','Dược thư: chống chỉ định khi suy thận nặng. Nhãn Mỹ cho mỗi 12 giờ, tối đa 200 mg mỗi ngày',['dttra','ultram']],cod:['t','',['tylcod']],dulo:['tr','',['dulo']],gaba:['t','Chỉnh liều theo chức năng thận và khi lọc máu',['fdagaba']]},
 gan:{nsaid:['t','',['ng59']],diclo:['t','Theo dõi chức năng gan khi dùng lâu',['dtdic','ng59']],etori:['t','Child-Pugh 5–6 tối đa 60 mg, 7–9 tối đa 30 mg',['etorispc']],para:['t','Không dùng trần chung khi có bệnh gan; cần xác minh giới hạn riêng.',['paraspc']],cod:['t','Tăng nguy cơ suy gan do paracetamol',['tylcod']],dulo:['tr','Tránh khi bệnh gan mạn, xơ gan',['dulo']],epe:['t','Có thể làm nặng rối loạn chức năng gan',['myonal','dtepe']]},
 gc:{nsaid:['d','',['dtibu']],diclo:['d','Suy gan nặng',['dtdic']],etori:['d','Child-Pugh từ 10',['etorispc']],cele:['d','Child-Pugh từ 10',['celespc']],melo:['d','Suy gan nặng',['meloemc']],tram:['d','Dược thư: chống chỉ định khi suy gan nặng. Nhãn Mỹ cho 50 mg mỗi 12 giờ',['dttra','ultram']]},
 ruou:{para:['t','Uống rượu thường xuyên là yếu tố nguy cơ tổn thương gan',['paraspc']],tram:['t','Tăng an thần, suy hô hấp',['ultram']],cod:['t','Tăng an thần và nguy cơ suy gan',['tylcod']],dulo:['tr','Nguy cơ tổn thương gan',['dulo']],ami:['t','Tăng an thần',['amifda']],gaba:['t','Thuốc ức chế thần kinh trung ương khác',['fdagaba']]},
 loet:{melo:['d','',['meloemc']],nsaid:['d','',['dtibu']],diclo:['d','',['dtdic']],etori:['d','',['etorispc']],cele:['d','',['celespc']]},
 tsloet:{nsaid:['t','Cân nhắc thuốc bảo vệ dạ dày',['ng59','byt361']],diclo:['d','Chống chỉ định nếu từng chảy máu dạ dày do NSAID, thận trọng với tiền sử loét khác',['dtdic']],etori:['t','Cân nhắc thuốc bảo vệ dạ dày',['ng59']],cele:['t','Cân nhắc thuốc bảo vệ dạ dày',['ng59']],melo:['d','Chống chỉ định nếu loét tái phát (từ 2 đợt), hoặc từng chảy máu, thủng do NSAID. Tiền sử khác: thận trọng',['meloemc']]},
 ibd:{melo:['t','Có thể làm bệnh nặng lên',['meloemc']],etori:['d','',['etorispc']],cele:['d','',['celespc']]},
 suytim:{melo:['d','Chống chỉ định khi suy tim nặng',['meloemc']],nsaid:['d','Dược thư: chống chỉ định suy tim độ IV, thận trọng độ II–III',['dtibu']],diclo:['d','',['mhradic','dtdic']],etori:['d','',['etorispc']],cele:['d','',['celespc']]},
 mv:{diclo:['d','',['mhradic','dtdic']],etori:['d','',['etorispc']],cele:['d','',['celespc']],ami:['t','Loạn nhịp, nhồi máu cơ tim, đột quỵ chủ yếu ở liều cao',['amifda']]},
 nmc:{diclo:['d','',['mhradic']],etori:['d','',['etorispc']],cele:['d','',['celespc']],ami:['d','Giai đoạn hồi phục cấp sau nhồi máu cơ tim',['amifda']]},
 nhip:{ami:['t','',['amifda']]},
 cabg:{cele:['d','Giảm đau quanh mổ bắc cầu chủ vành',['celepdr']],nsaid:['d','Không dùng NSAID quanh mổ bắc cầu chủ vành',['ibufda','nsfda']],diclo:['d','Giảm đau sau mổ bắc cầu chủ vành',['dtdic']],melo:['d','',['mobic']]},
 tha:{nsaid:['t','Có thể làm tăng huyết áp',['dtibu']],diclo:['t','',['mhradic']],etori:['d','',['etorispc']],melo:['t','Giảm tác dụng thuốc hạ áp',['mobic']]},
 ytnc:{diclo:['t','Chỉ bắt đầu sau khi cân nhắc kỹ',['mhradic','dtdic']]},
 hen:{nsaid:['d','',['dtibu']],diclo:['d','',['dtdic']],etori:['d','',['etorispc']],cele:['d','',['celespc']],melo:['d','',['mobic']]},
 sulfa:{cele:['d','',['celespc']]},
 suyhh:{tram:['d','',['ultram','dttra']],cod:['d','',['tylcod']],gaba:['t','',['fdagaba']]},
 hh:{tram:['t','',['ultram']],cod:['t','',['tylcod']],gaba:['t','',['fdagaba']]},
 dk:{tram:['t','Co giật có thể xảy ra ở liều khuyên dùng',['ultram','dttra']],cod:['t','',['tylcod']],ami:['t','',['amifda']]},
 dkk:{tram:['d','Động kinh chưa kiểm soát',['dttra']]},
 glau:{dulo:['t','',['dulo']],ami:['t','',['amifda']]},
 bitieu:{tram:['t','Thuốc kháng cholinergic làm tăng bí tiểu',['ultram']],dulo:['t','Có ca bí tiểu phải đặt thông tiểu',['dulo']],ami:['t','Tác dụng giống atropin',['amifda']]},
 nga:{tram:['t','Hạ huyết áp tư thế',['ultram','dttra']],dulo:['t','',['dulo']],ami:['t','',['amifda']],gaba:['t','',['fdagaba']],epe:['t','Yếu, choáng váng, buồn ngủ',['myonal']]},
 tramcam:{tram:['t','',['ultram']],ami:['t','Cảnh báo đóng khung về ý nghĩ tự tử ở người trẻ',['amifda']]},
 lc:{ami:['t','Sàng lọc rối loạn lưỡng cực trước khi dùng',['amifda']]},
 dtd:{tram:['t','Hạ đường huyết',['ultram']]},
 lamdung:{tram:['t','Lệ thuộc, lạm dụng',['ultram']],cod:['t','',['tylcod']]},
 laixe:{tram:['t','Không lái xe, vận hành máy',['dttra']],epe:['t','',['myonal','dtepe']]},
 chongdong:{nsaid:['d','Dược thư: chống chỉ định với thuốc chống đông coumarin, tăng chảy máu với thuốc khác',['dtibu']],diclo:['d','',['dtdic']],melo:['tr','Không khuyên phối hợp với thuốc chống đông. Không tránh được thì theo dõi INR chặt',['meloemc']],tram:['t','Warfarin: theo dõi INR',['ultram']],dulo:['t','Tăng chảy máu',['dulo']]},
 cort:{nsaid:['t','Tăng nguy cơ loét',['dtibu']],diclo:['tr','Tăng tổn thương dạ dày ruột',['dtdic']]},
 nsaid:{nsaid:['tr','Không phối hợp hai NSAID',['dtibu','byt361']],diclo:['tr','Không phối hợp hai NSAID',['dtdic','byt361']],etori:['tr','Không phối hợp hai NSAID',['byt361']],cele:['tr','Không phối hợp hai NSAID',['byt361']],melo:['tr','Không phối hợp hai NSAID',['mobic','byt361']],dulo:['t','Tăng chảy máu',['dulo']]},
 para:{para:['t','Cộng dồn paracetamol trong mọi chế phẩm; xác định trần riêng.',['paraspc','byt361']],cod:['t','Cộng dồn paracetamol; xác định trần riêng.',['tylcod']]},
 ssri:{melo:['t','Tăng chảy máu',['mobic']],tram:['t','Hội chứng serotonin, co giật',['ultram','dttra']],cod:['t','Hội chứng serotonin',['tylcod']],dulo:['t','Hội chứng serotonin',['dulo']],ami:['t','Hội chứng serotonin. SSRI ức chế CYP2D6 làm tăng nồng độ, fluoxetine cần ngừng ít nhất 5 tuần',['amifda']]},
 imao:{tram:['d','Đang dùng hoặc mới ngừng trong 14 ngày theo nhãn Mỹ; kiểm tra nhãn VN',['ultram','dttra','tramdm']],cod:['d','Đang dùng hoặc mới ngừng trong 14 ngày theo nhãn Mỹ; kiểm tra nhãn VN',['tylcod','codedm']],dulo:['d','',['dulo']],ami:['d','',['amifda']]},
 linez:{tram:['d','Nhãn Mỹ: tránh dùng với MAOI, kể cả linezolid/xanh methylen IV; nguy cơ serotonin và độc tính opioid. Đối chiếu nhãn VN trước quyết định',['ultram','tramdm','vnserotonin']],cod:['d','Nhãn Mỹ: không dùng với MAOI, nguy cơ độc tính opioid và serotonin. Đối chiếu nhãn VN trước quyết định',['tylcod','codedm']],dulo:['d','Không bắt đầu thuốc',['dulo']],ami:['d','Không bắt đầu thuốc',['amifda']]},
 ucthan:{tram:['t','An thần sâu, suy hô hấp, có thể tử vong',['ultram','dttra']],cod:['t','An thần sâu, suy hô hấp, có thể tử vong',['tylcod']],ami:['t','Tăng an thần',['amifda']],gaba:['t','Suy hô hấp',['fdagaba']]},
 khangchol:{tram:['t','Tăng bí tiểu, táo bón',['ultram']],ami:['t','Liệt ruột, ngộ độc kháng cholinergic. Tránh hai thuốc kháng cholinergic mạnh ở người cao tuổi',['amifda','beers23']]},
 cyp1a2:{dulo:['tr','',['dulo']]},
 cyp2d6:{tram:['t','Tăng nồng độ tramadol, tăng nguy cơ co giật và serotonin',['ultram']],cod:['t','Giảm giảm đau. Ngừng thuốc ức chế thì tăng nguy cơ quá liều',['tylcod']],dulo:['t','Tăng nồng độ khoảng 60%',['dulo']],ami:['t','Tăng nồng độ mạnh',['amifda']]},
 cyp3a4:{tram:['t','Tăng độc tính',['ultram']],cod:['t','Tăng độc tính',['tylcod']]},
 camung:{tram:['tr','Carbamazepine làm giảm tác dụng',['ultram','dttra']],cod:['t','Giảm tác dụng, có thể gây cai',['tylcod']]},
 hapap:{nsaid:['t','Giảm tác dụng hạ áp, tăng nguy cơ suy thận',['dtibu']],diclo:['t','Tăng nguy cơ suy thận',['dtdic']],melo:['t','Theo dõi huyết áp và chức năng thận',['mobic']]},
 lithi:{nsaid:['t','Tăng nồng độ lithi',['dtibu']],diclo:['tr','',['dtdic']],melo:['t','',['mobic']],ami:['t','Hội chứng serotonin',['amifda']]},
 mtx:{nsaid:['t','Tăng độc tính methotrexat',['dtibu']],diclo:['tr','Methotrexat. Ciclosporin: theo dõi chức năng thận',['dtdic']],melo:['t','',['mobic']]},
 metho:{epe:['t','Rối loạn điều tiết mắt đã gặp với thuốc cùng cấu trúc',['myonal']]},
 cisa:{ami:['d','',['amifda']]}};

/* ---------- danh mục thuốc ---------- */
/* Mỗi thuốc: t tên, nhom, cot (cột soát, null nếu chưa đủ dữ liệu để soát), cc cơ chế, lieu, tg thời gian, ccd chống chỉ định, tt thận trọng,
   adrn tác dụng không mong muốn nghiêm trọng, adrt tác dụng phụ thường gặp, tuongtac, ng nguồn. Ô chưa có nguồn ghi “Cần dược sĩ”. */
const CDS='Cần dược sĩ đối chiếu nhãn';
const NSAIDCHUNG={cc:'Ức chế men COX, giảm tổng hợp prostaglandin, nên giảm viêm và giảm đau.',
 tg:'Liều thấp nhất có hiệu quả, thời gian ngắn nhất. Không phối hợp hai NSAID (Bộ Y tế 2014).',
 adrn:'Xuất huyết tiêu hóa, biến cố huyết khối tim mạch, tổn thương thận.',adrt:CDS+'.',
 tuongtac:'Chống đông, chống kết tập tiểu cầu, SSRI, SNRI: tăng chảy máu. NSAID khác: không phối hợp. Ức chế men chuyển, chẹn thụ thể angiotensin, lợi tiểu: giảm tác dụng hạ áp, tăng nguy cơ suy thận. Lithium, methotrexate: tăng nồng độ hoặc độc tính. Corticoid: tăng nguy cơ loét.',
 kem:'Cân nhắc thuốc ức chế bơm proton khi có nguy cơ tiêu hóa, nhất là với NSAID không chọn lọc (Bộ Y tế 2014, NICE).'};
const THUOC={
 ibu:{t:'Ibuprofen',nhom:'NSAID',cot:'nsaid',...NSAIDCHUNG,lieu:'Bộ Y tế 2014: 400 mg × 3–4 lần mỗi ngày. Dược thư: giảm đau 1,2–1,8 g mỗi ngày, duy trì 0,6–1,2 g, tối đa 2,4 g. Nguy cơ tăng khi trên 1,2 g mỗi ngày.',ccd:'Dược thư: loét dạ dày tá tràng tiến triển, quá mẫn aspirin hoặc NSAID, suy tim NYHA IV, mức lọc cầu thận dưới 30, suy gan, ba tháng cuối thai kỳ, đang dùng thuốc chống đông coumarin. MHRA: từ tuần 28; FDA: tránh từ tuần 30; xác minh nhãn Việt Nam.',tt:'Tiền sử loét, hen, suy tim, tăng huyết áp, suy thận. Cho con bú: nhà sản xuất khuyên không dùng.',ng:['byt361','dtibu','nhsnsaid']},
 napro:{t:'Naproxen',nhom:'NSAID',cot:'nsaid',...NSAIDCHUNG,lieu:'Bộ Y tế 2014: 500 mg × 2 lần mỗi ngày. Danh mục Anh: đau cơ xương cấp 500 mg, rồi 250 mg mỗi 6–8 giờ khi cần, từ ngày thứ hai tối đa 1 g mỗi ngày.',ccd:'Soát theo nhóm NSAID. '+CDS+' riêng cho naproxen.',tt:'Như ibuprofen.',ng:['byt361','nhsnsaid']},
 diclo:{t:'Diclofenac',nhom:'NSAID',cot:'diclo',...NSAIDCHUNG,lieu:'Bộ Y tế 2014: 50–150 mg mỗi ngày sau ăn no. Tiêm bắp 75 mg mỗi ngày trong 2–3 ngày đầu khi đau nhiều, sau đó chuyển đường uống. Tối đa 150 mg mỗi ngày.',ccd:'Bệnh tim thiếu máu cục bộ, bệnh động mạch ngoại biên, bệnh mạch máu não, suy tim NYHA II–IV (MHRA). Bản tóm lược Dược thư VN 2022 thêm: đang dùng chống đông hoặc chống kết tập (app chặn theo nguồn này, chưa xác minh từng chế phẩm), loét tiến triển hoặc từng chảy máu dạ dày do NSAID, hen, rối loạn chảy máu, mức lọc cầu thận dưới 30, suy gan nặng, có thai hoặc định có thai, giảm đau sau mổ bắc cầu chủ vành.',tt:'Yếu tố nguy cơ tim mạch: chỉ dùng sau khi cân nhắc kỹ. Suy thận, suy gan, tiền sử bệnh gan.',ng:['byt361','mhradic','dtdic']},
 melo:{t:'Meloxicam',nhom:'NSAID',cot:'melo',...NSAIDCHUNG,lieu:'Bộ Y tế 2014: 15 mg mỗi ngày (2 viên 7,5 mg sau ăn no), hoặc tiêm bắp 15 mg mỗi ngày trong 2–3 ngày đầu khi đau nhiều. Tối đa 15 mg mỗi ngày. Lọc máu: tối đa 7,5 mg.',ccd:'Loét hoặc xuất huyết tiêu hóa đang có, loét tái phát, từng chảy máu hoặc thủng do NSAID. Hen, mày đay sau aspirin, NSAID. Ba tháng cuối thai kỳ. Suy gan nặng. Suy thận nặng chưa lọc máu. Suy tim nặng. Quanh mổ bắc cầu chủ vành. Dưới 16 tuổi.',tt:'Suy thận nặng: không khuyên. Suy gan nặng: chưa nghiên cứu đủ. Thai 20–27 tuần: tránh nếu không thật cần; MHRA chống chỉ định NSAID toàn thân từ 28 tuần, FDA tránh từ 30 tuần. Xác minh nhãn Việt Nam.',ng:['byt361','mobic']},
 piro:{t:'Piroxicam toàn thân',nhom:'NSAID',cot:'piro',...NSAIDCHUNG,lieu:'Không gợi ý liều trong app cho đau cột sống. BYT 2014 có đề cập, nhưng EMA hạn chế chỉ định; cần dược sĩ xác minh nhãn Việt Nam.',ccd:'EMA: không dùng cho đau cấp; không phối hợp NSAID khác hoặc thuốc chống đông; tiền sử loét/chảy máu tiêu hóa. Còn thiếu quy tắc riêng theo nhãn chế phẩm Việt Nam.',tt:'EMA: không đầu tay trong chỉ định khớp mạn được phép; nguy cơ tiêu hóa và phản ứng da nghiêm trọng. Không sử dụng theo danh mục này khi chưa xác minh nhãn.',ng:['byt361','emapiro']},
 cele:{t:'Celecoxib',nhom:'NSAID chọn lọc COX-2',cot:'cele',...NSAIDCHUNG,cc:'Ức chế chọn lọc COX-2: ít gây loét hơn NSAID không chọn lọc, vẫn có nguy cơ huyết khối tim mạch.',lieu:'Bộ Y tế 2014: 200 mg × 1–2 viên mỗi ngày sau ăn no. Tối đa 400 mg mỗi ngày. Người lớn tuổi bắt đầu 200 mg mỗi ngày.',ccd:'Dị ứng sulfonamide, loét hoặc xuất huyết tiêu hóa đang có, hen hoặc dị ứng sau aspirin, NSAID, có thai, phụ nữ có khả năng mang thai không tránh thai hiệu quả, cho con bú, suy gan nặng (Child-Pugh từ 10), độ thanh thải creatinin dưới 30, bệnh viêm ruột, suy tim NYHA II–IV, bệnh tim thiếu máu cục bộ, động mạch ngoại biên, mạch máu não.',tt:'Bộ Y tế 2014: không nên dùng khi có bệnh tim mạch, thận trọng ở người cao tuổi.',ng:['byt361','celespc','nhsnsaid']},
 etori:{t:'Etoricoxib',nhom:'NSAID chọn lọc COX-2',cot:'etori',...NSAIDCHUNG,cc:'Ức chế chọn lọc COX-2: ít gây loét hơn NSAID không chọn lọc, vẫn có nguy cơ huyết khối tim mạch.',lieu:'Bộ Y tế 2014: 60 mg mỗi ngày (đau thần kinh tọa). Bài thoái hóa cột sống ghi viên 60, 90, 120 mg, ngày 1 viên. Nhãn Anh không có chỉ định đau lưng.',ccd:'Suy tim NYHA II–IV, tăng huyết áp trên 140/90 chưa kiểm soát, bệnh tim thiếu máu cục bộ, động mạch ngoại biên, mạch máu não, độ thanh thải creatinin dưới 30, suy gan nặng (Child-Pugh từ 10), bệnh viêm ruột, loét hoặc xuất huyết tiêu hóa đang có, hen sau aspirin hoặc NSAID, có thai, cho con bú.',tt:'Child-Pugh 5–6: tối đa 60 mg. 7–9: tối đa 30 mg. Bộ Y tế 2014: thận trọng khi có bệnh tim mạch.',ng:['byt361','etorispc']},
 para:{t:'Paracetamol',nhom:'Giảm đau bậc 1',cot:'para',cc:'Giảm đau, hạ sốt qua thần kinh trung ương, gần như không chống viêm.',lieu:'Bộ Y tế 2014: 0,5 g × 4–6 viên mỗi 24 giờ chia 3 lần sau ăn, tối đa 4 g mỗi ngày. Đau thần kinh tọa: 1–3 g mỗi ngày chia 2–4 lần. Đây là mức cho người lớn không có yếu tố nguy cơ. Giảm liều khi bệnh gan, suy thận, dưới 50 kg, uống rượu, suy dinh dưỡng, già yếu. Cộng paracetamol của mọi chế phẩm đang dùng.',tg:'Nhãn Anh: không dùng quá 3 ngày nếu chưa hỏi bác sĩ.',ccd:'Quá mẫn.',tt:'Suy gan, suy thận, cân nặng thấp, rượu, suy dinh dưỡng cần xác định giới hạn riêng. Trần liều chung không áp dụng cho xơ gan; AASLD 2022 nêu tối đa 2 g/ngày tổng mọi chế phẩm ở xơ gan, không phải liều mặc định cho suy gan nặng. Đối chiếu nhãn VN và hội chẩn.',adrn:'Tổn thương gan, suy gan cấp khi quá liều.',adrt:CDS+'.',tuongtac:'Cộng dồn với mọi sản phẩm khác có paracetamol, kể cả thuốc phối hợp codein hoặc tramadol.',ng:['byt361','paraspc','fdapara']},
 cod:{t:'Paracetamol phối hợp codein',nhom:'Giảm đau bậc 2, opioid yếu',cot:'cod',cc:'Codein là tiền chất, được CYP2D6 chuyển thành morphin.',lieu:'Bộ Y tế 2014: 2–4 viên mỗi 24 giờ, liều theo nhà sản xuất. Hàm lượng từng chế phẩm khác nhau nên phải đọc nhãn, cộng paracetamol của mọi chế phẩm. Giảm liều khi bệnh gan, suy thận, dưới 50 kg, uống rượu, suy dinh dưỡng, già yếu.',tg:'Liều thấp nhất, thời gian ngắn nhất.',ccd:'Suy hô hấp đáng kể, hen cấp hoặc nặng khi không có phương tiện theo dõi, IMAO (kể cả linezolid/xanh methylen IV) đang dùng hoặc mới ngừng trong 14 ngày theo nhãn Mỹ; đối chiếu thời gian tại nhãn VN, tắc ruột, quá mẫn, trẻ dưới 12 tuổi.',tt:'Người chuyển hóa CYP2D6 siêu nhanh không được dùng. Không khuyên khi cho con bú. Người lớn tuổi, bệnh phổi mạn. Suy thận. Bệnh gan, uống rượu.',adrn:'Suy hô hấp. Suy gan cấp do paracetamol. Lệ thuộc. Co giật, hạ huyết áp, suy thượng thận.',adrt:CDS+'.',tuongtac:'Benzodiazepine, rượu, thuốc ức chế thần kinh trung ương: an thần sâu, suy hô hấp. Ức chế CYP3A4: tăng độc tính. Cảm ứng CYP3A4: giảm tác dụng. Ức chế CYP2D6: giảm giảm đau. Thuốc serotonin: hội chứng serotonin.',ng:['byt361','tylcod']},
 tram:{t:'Tramadol, hoặc tramadol phối hợp paracetamol',nhom:'Giảm đau bậc 2, opioid yếu',cot:'tram',cc:'Chủ vận thụ thể opioid mu, chủ yếu qua chất chuyển hóa M1 do CYP2D6 tạo ra, kèm ức chế tái hấp thu serotonin và noradrenalin.',lieu:'Bộ Y tế 2014, dạng phối hợp paracetamol: 2–4 viên mỗi 24 giờ, đọc hàm lượng trên nhãn và cộng paracetamol của mọi chế phẩm. Hay gây chóng mặt, buồn nôn. Dược thư, viên thường: bắt đầu 25 mg mỗi ngày rồi tăng dần, 50–100 mg mỗi 4–6 giờ, tối đa 400 mg mỗi ngày. Trên 75 tuổi tối đa 300 mg.',tg:'Ngắn nhất có thể, tránh dùng kéo dài (Bộ Y tế 2014, bài cột sống cổ). Đã phụ thuộc thì giảm liều dần.',ccd:'Dược thư: quá mẫn opioid, ngộ độc cấp rượu hoặc thuốc ức chế thần kinh trung ương, suy hô hấp nặng, hen cấp nặng, động kinh chưa kiểm soát, IMAO trong 14 ngày, suy thận hoặc suy gan nặng, tắc ruột. Nhãn Mỹ: MAOI cũng gồm linezolid và xanh methylen IV; đối chiếu nhãn VN.',tt:'Động kinh, người cao tuổi, trầm cảm, có thai (chỉ khi lợi ích lớn hơn nguy cơ), cho con bú (không cho bú), lái xe. Người chuyển hóa CYP2D6 siêu nhanh không nên dùng.',adrn:'Suy hô hấp, co giật, hội chứng serotonin, lệ thuộc, hạ đường huyết, hạ natri máu, hạ huyết áp tư thế, suy thượng thận, phản vệ, Stevens-Johnson.',adrt:'Đau đầu, ngủ gà, chóng mặt, mất ngủ, lo lắng, mệt mỏi, buồn nôn, nôn, táo bón, khô miệng, chán ăn, hạ huyết áp tư thế, ngứa, vã mồ hôi.',tuongtac:'Benzodiazepine, rượu, opioid khác: suy hô hấp. SSRI, SNRI, thuốc ba vòng, triptan, lithi, IMAO: hội chứng serotonin, co giật. Ức chế hoặc cảm ứng CYP2D6, CYP3A4: đổi nồng độ. Carbamazepine: giảm tác dụng. Warfarin: theo dõi INR. Không phối hợp sản phẩm khác có tramadol.',ng:['byt361','dttra','ultram']},
 dulo:{t:'Duloxetine',nhom:'Chống trầm cảm SNRI',cot:'dulo',cc:'Ức chế tái hấp thu serotonin và noradrenalin, tăng đường ức chế đau đi xuống.',lieu:'Nhãn Mỹ cho đau cơ xương mạn: 30 mg mỗi ngày trong 1 tuần, rồi 60 mg mỗi ngày, tối đa 60 mg. Không có trong phác đồ Bộ Y tế 2014.',tg:'Ngừng thì giảm liều dần.',ccd:'IMAO trong 14 ngày. Không bắt đầu khi đang dùng linezolid hoặc xanh methylen tiêm.',tt:'Tránh khi bệnh gan mạn, xơ gan, uống rượu nhiều, suy thận nặng, đang dùng ức chế CYP1A2 mạnh. Thận trọng: glaucoma góc hẹp, bí tiểu, ngã, chống đông.',adrn:'Suy gan, hội chứng serotonin, chảy máu, hạ natri máu, ngất, bí tiểu, glaucoma góc đóng.',adrt:CDS+'.',tuongtac:'Ức chế CYP1A2 mạnh: tránh. Ức chế CYP2D6: tăng nồng độ. IMAO: chống chỉ định. NSAID, aspirin, chống đông: chảy máu.',ng:['dulo']},
 ami:{t:'Amitriptylin',nhom:'Chống trầm cảm ba vòng',cot:'ami',cc:'Ức chế tái hấp thu serotonin và noradrenalin, có tác dụng kháng cholinergic mạnh.',lieu:'Bộ Y tế 2014, bài hội chứng cổ vai cánh tay: amitriptylin hoặc nortriptylin 10–25 mg mỗi ngày khi đau thần kinh mạn hoặc kèm mất ngủ. Bộ Y tế 2014: viên 25 mg cho đau thắt lưng mạn, không ghi liều. Nhãn Mỹ chỉ có chỉ định trầm cảm. App không ghi liều cho đau: bác sĩ quyết định.',tg:'Dùng liều thấp nhất có hiệu quả (Bộ Y tế 2014).',ccd:'IMAO trong 14 ngày, không bắt đầu khi đang dùng linezolid hoặc xanh methylen tiêm, cisaprid, giai đoạn hồi phục cấp sau nhồi máu cơ tim.',tt:'Ý nghĩ tự tử ở người trẻ, bệnh tim mạch, glaucoma góc hẹp, bí tiểu, tiền sử co giật, cường giáp, rối loạn lưỡng cực, người lớn tuổi.',adrn:'Loạn nhịp, nhồi máu cơ tim, đột quỵ (chủ yếu liều cao), glaucoma góc đóng, hội chứng serotonin, hạ natri máu.',adrt:'Khô miệng, táo bón, bí tiểu, buồn ngủ. '+CDS+' về tần suất.',tuongtac:'IMAO: chống chỉ định. Ức chế CYP2D6, cimetidin, topiramat: tăng nồng độ. Thuốc serotonin: hội chứng serotonin. Thuốc kháng cholinergic: liệt ruột. Rượu, thuốc ức chế thần kinh trung ương: tăng an thần.',ng:['byt361','amifda','beers23']},
 gaba:{t:'Gabapentin',nhom:'Giảm đau thần kinh',cot:'gaba',cc:'Gắn tiểu đơn vị alpha-2-delta của kênh canxi, giảm giải phóng chất dẫn truyền kích thích.',lieu:'Bộ Y tế 2014: đau thắt lưng có nguồn gốc thần kinh 600–900 mg mỗi ngày chia 2–3 lần. Đau thần kinh tọa, đau kiểu rễ cổ: 600–1200 mg mỗi ngày, bắt đầu 300 mg mỗi ngày tuần đầu.',tg:'Ngừng thì giảm liều dần.',ccd:'Quá mẫn. '+CDS+'.',tt:'Dùng cùng opioid, benzodiazepine, thuốc ức chế thần kinh trung ương, có bệnh hô hấp, người cao tuổi: nguy cơ suy hô hấp, bắt đầu liều thấp. Chỉnh liều theo chức năng thận.',adrn:'Suy hô hấp: thở chậm, nông, khó thở là dấu cần đi khám.',adrt:'Chóng mặt (hay gặp nhất trong các thử nghiệm hẹp ống sống). '+CDS+'.',tuongtac:'Opioid, benzodiazepine, thuốc ức chế thần kinh trung ương: suy hô hấp.',ng:['byt361','fdagaba','ng59','precise']},
 prega:{t:'Pregabalin',nhom:'Giảm đau thần kinh',cot:'gaba',cc:'Gắn tiểu đơn vị alpha-2-delta của kênh canxi, giảm giải phóng chất dẫn truyền kích thích.',lieu:'Bộ Y tế 2014: 150–300 mg mỗi ngày chia 2 lần, bắt đầu 75 mg mỗi ngày tuần đầu.',tg:'Ngừng thì giảm liều dần.',ccd:'Quá mẫn. '+CDS+'.',tt:'Như gabapentin.',adrn:'Suy hô hấp.',adrt:'Chóng mặt. '+CDS+'.',tuongtac:'Opioid, benzodiazepine, thuốc ức chế thần kinh trung ương: suy hô hấp.',ng:['byt361','fdagaba','ng59','precise']},
 epe:{t:'Eperison',nhom:'Giãn cơ',cot:'epe',cc:'Giãn cơ vân và giãn mạch, tác động chủ yếu ở tủy sống: giảm phản xạ tủy và độ nhạy của thoi cơ.',lieu:'Bộ Y tế 2014: 50 mg × 2–3 lần mỗi ngày. Tờ hướng dẫn trong nước và Dược thư: 150 mg mỗi ngày chia 3 lần sau ăn, điều chỉnh theo tuổi và triệu chứng.',tg:'Ngắn ngày, khi còn co cứng cơ.',ccd:'Quá mẫn. Dược thư thêm phụ nữ cho con bú.',tt:'Tiền sử quá mẫn thuốc, rối loạn chức năng gan, người cao tuổi (giảm liều), có thai, lái xe.',adrn:'Sốc, phản vệ. Stevens-Johnson, hoại tử thượng bì nhiễm độc: ngừng thuốc.',adrt:'Rối loạn chức năng gan, thiếu máu, buồn ngủ, chóng mặt, buồn nôn, khô miệng, phát ban, mệt mỏi (Dược thư không ghi tần suất).',tuongtac:'Methocarbamol: rối loạn điều tiết mắt đã gặp với thuốc cùng cấu trúc.',ng:['byt361','dtepe','epevn','myonal','cashin21']},
 thio:{t:'Thiocolchicoside',nhom:'Giãn cơ',cot:'thio',cc:CDS+'.',lieu:'EMA 2013: uống tối đa 8 mg mỗi 12 giờ, tiêm bắp tối đa 4 mg mỗi 12 giờ. Chỉ dùng thêm cho co cứng cơ đau do bệnh cột sống, từ 16 tuổi. Bộ Y tế 2014 ghi 4 mg × 3 lần mỗi ngày ở bài viêm cột sống dính khớp (trang 51), không ghi ở các bài đau lưng.',tg:'Uống tối đa 7 ngày liên tục, tiêm bắp tối đa 5 ngày. Không dùng cho bệnh mạn.',ccd:'Có thai, cho con bú, phụ nữ có khả năng mang thai không tránh thai phù hợp, trẻ em.',tt:'Động kinh hoặc nguy cơ co giật: thuốc có thể gây co giật. Chất chuyển hóa M2 có thể gây lệch bội nhiễm sắc thể: hại thai, giảm khả năng sinh sản ở nam.',adrn:CDS+'.',adrt:CDS+'.',tuongtac:CDS+'.',ng:['emathio','kcb361','myoril']},
 tolp:{t:'Tolperison',nhom:'Giãn cơ',cot:null,cc:'Giãn cơ tác dụng trung ương.',lieu:'Bộ Y tế 2014 có ghi cho đau lưng (uống 150 mg × 2–3 viên, tiêm 100–200 mg mỗi 24 giờ). App không đưa vào dùng, xem lý do.',tg:'',ccd:'',tt:'Cục Quản lý Dược (Công văn 11147/QLD-ĐK ngày 15/7/2013, trước phác đồ 2014) chỉ giữ một chỉ định cho thuốc uống: co cứng sau đột quỵ ở người lớn. EMA: rút giấy phép dạng tiêm, nhiều phản ứng quá mẫn.',adrn:'Phản ứng quá mẫn.',adrt:'',tuongtac:'Methocarbamol: rối loạn điều tiết mắt.',ng:['qld11147','ematolp','byt361']},
 vitb:{t:'Vitamin B1, B6, B12',nhom:'Vitamin',cot:null,cc:'Coenzym trong chuyển hóa thần kinh.',lieu:'Bộ Y tế 2014 có ghi khi đau rễ, đau thần kinh tọa, không ghi liều.',tg:'',ccd:'',tt:'Vitamin B6 có thể gây bệnh thần kinh ngoại biên (tê, nóng rát bàn tay, bàn chân), nguy cơ cao hơn ở liều cao, không loại trừ được dưới 50 mg mỗi ngày. Tê mới ở người đang uống B6 liều cao làm nhiễu khám cảm giác.',adrn:'Bệnh thần kinh ngoại biên do B6.',adrt:'',tuongtac:'',ng:['byt361','tgab6','coch13']},
 cort:{t:'Corticoid uống (prednisone, prednisolone)',nhom:'Corticoid',cot:null,cc:'Chống viêm qua thụ thể glucocorticoid.',lieu:'Bộ Y tế 2014, bài hội chứng cổ vai cánh tay (trang 152): prednisolon hoặc methylprednisolon đợt ngắn 1–2 tuần khi chèn ép rễ cổ nặng, cấp. Không ghi liều. Bài đau thần kinh tọa không ghi.',tg:'',ccd:'',tt:'Thử nghiệm JAMA 2015 (prednisone 60, 40, 20 mg, mỗi mức 5 ngày): cải thiện chức năng nhỏ, không giảm đau, tác dụng không mong muốn ở tuần 3 nhiều gấp đôi.',adrn:'',adrt:'Mất ngủ, thèm ăn.',tuongtac:'NSAID: tăng loét.',ng:['ng59','acp17','goldberg15']},
 benzo:{t:'Benzodiazepine (diazepam)',nhom:'An thần',cot:null,cc:'Tăng tác dụng GABA-A.',lieu:'Bộ Y tế 2014 có liệt kê diazepam trong nhóm giãn cơ ở bài hội chứng cổ vai cánh tay, không ghi liều.',tg:'',ccd:'',tt:'Đang dùng sẵn: giải thích nguy cơ, bàn việc ngừng và triệu chứng cai (NICE 1.2.18–1.2.19).',adrn:'Suy hô hấp khi dùng cùng opioid.',adrt:'',tuongtac:'Opioid, gabapentin, pregabalin, rượu.',ng:['ng59','who23']},
 caps:{t:'Capsaicin bôi',nhom:'Thuốc bôi',cot:null,cc:'Chiết xuất ớt cayenne.',lieu:CDS+': chế phẩm lưu hành và cách dùng.',tg:'',ccd:'',tt:'',adrn:'',adrt:'',tuongtac:'',ng:['who23']},
 nsbo:{t:'NSAID bôi (diclofenac gel và các gel khác)',nhom:'Thuốc bôi',cot:null,cc:'Ức chế COX tại chỗ.',lieu:'Bộ Y tế 2014: xoa 2–3 lần mỗi ngày ở vị trí đau.',tg:'',ccd:'Dược thư: không bôi lên da đang tổn thương.',tt:'',adrn:'',adrt:'',tuongtac:'',ng:['byt361','dtdic']}};

/* ---------- hướng điều trị theo triệu chứng ----------
   Mức: can cân nhắc, byt theo phác đồ Bộ Y tế (nguồn nước ngoài khác), lua lựa chọn, trai khuyến cáo trái chiều, khong không khuyên, kdung không dùng trong app */
const MUCTHUOC={can:'Cân nhắc',byt:'Theo phác đồ Bộ Y tế',lua:'Lựa chọn',trai:'Khuyến cáo trái chiều',khong:'Không khuyên',kdung:'Không dùng trong app'};
const NHOMTC={
 A:{t:'Đau thắt lưng cấp, bán cấp, không đau rễ',khong:'NICE NG59: sau khi loại trừ bệnh lý nghiêm trọng, duy trì sinh hoạt và vận động phù hợp, tăng dần theo dung nạp; tránh nằm nghỉ kéo dài. Không khuyến cáo đai lưng/áo nẹp, kéo giãn cột sống, châm cứu, siêu âm điều trị, PENS/TENS hoặc điện giao thoa cho đau lưng không đặc hiệu. Trị liệu bằng tay chỉ cân nhắc trong chương trình có tập luyện. Bộ Y tế 2014 và ACP 2017 có một số lựa chọn khác, không đồng nghĩa khuyến cáo thường quy. ACP có chườm nóng ở đau cấp/bán cấp. Đặt mục tiêu vận động và hẹn đánh giá lại.',ng:['byt361','ng59','acp17'],
  ds:[['ibu','can','Chọn một NSAID, không phối hợp hai NSAID. Cân nhắc nguy cơ tiêu hóa, tim mạch, thuốc bảo vệ dạ dày.',['byt361','ng59','acp17']],['napro','can','',['byt361']],['diclo','can','Có thể tiêm bắp 2–3 ngày đầu khi đau nhiều (Bộ Y tế 2014).',['byt361']],['melo','can','Có thể tiêm bắp 2–3 ngày đầu khi đau nhiều (Bộ Y tế 2014).',['byt361']],['piro','can','Có thể tiêm bắp 2–3 ngày đầu khi đau nhiều (Bộ Y tế 2014).',['byt361']],['cele','can','',['byt361']],['etori','can','',['byt361']],
   ['para','byt','Bộ Y tế 2014: bậc 1, tối đa 4 g mỗi ngày, giảm khi có yếu tố nguy cơ. NICE: không dùng paracetamol đơn độc cho đau thắt lưng. ACP: không hơn giả dược trong đau lưng cấp.',['byt361','ng59','acp17']],
   ['cod','can','Bộ Y tế: bậc 2. NICE: chỉ khi NSAID chống chỉ định, không dung nạp hoặc không hiệu quả, ngắn ngày.',['byt361','ng59']],['tram','can','Bộ Y tế: bậc 2, hay gây chóng mặt, buồn nôn. NICE: chỉ khi NSAID không dùng được, ngắn ngày.',['byt361','ng59']],
   ['epe','can','Bộ Y tế 2014 kết hợp NSAID, giảm đau, giãn cơ. Tổng quan BMJ 2021: lợi ích nhỏ, chứng cứ thấp.',['byt361','acp17','cashin21']],['thio','lua','Bộ Y tế 2014 chỉ ghi ở bài viêm cột sống dính khớp. Uống tối đa 7 ngày.',['emathio']],
   ['gaba','byt','Bộ Y tế 2014: khi đau có nguồn gốc thần kinh. NICE: không dùng gabapentinoid cho đau thắt lưng.',['byt361','ng59']],['prega','byt','Như gabapentin.',['byt361','ng59']],
   ['nsbo','lua','',['byt361']],['tolp','kdung','',['qld11147','ematolp']],['cort','khong','ACP: corticoid toàn thân không hiệu quả trong đau lưng cấp.',['acp17']],['benzo','khong','',['ng59']]]},
 B:{t:'Đau thắt lưng mạn, trên 12 tuần, không đau rễ',khong:'NICE NG59: giáo dục, duy trì vận động, tập luyện phù hợp và phục hồi chức năng; cân nhắc chương trình vận động–tâm lý. Không khuyến cáo đai lưng, kéo giãn cột sống, châm cứu, siêu âm điều trị, PENS/TENS, điện giao thoa; trị liệu bằng tay chỉ trong gói có tập luyện. Bộ Y tế 2014 có đề cập bơi, thể dục nhẹ, kéo giãn; không mặc định áp dụng phương pháp trái với khuyến cáo trên.',ng:['byt361','ng59','acp17'],
  ds:[['ibu','can','Hàng đầu theo ACP. WHO 2023: có thể dùng.',['byt361','acp17','who23']],['napro','can','',['byt361']],['diclo','can','',['byt361']],['melo','can','',['byt361']],['cele','can','',['byt361']],['etori','can','',['byt361']],
   ['ami','byt','Bộ Y tế 2014: đau thắt lưng mạn. NICE: không dùng thuốc ba vòng cho đau thắt lưng. WHO: không dùng thường quy.',['byt361','ng59','who23']],
   ['tram','byt','Bộ Y tế 2014: có thể duy trì, liều thấp nhất. ACP: hàng hai. NICE: không opioid cho đau thắt lưng mạn. WHO: không dùng thường quy.',['byt361','acp17','ng59','who23']],['cod','byt','Như tramadol.',['byt361','ng59']],
   ['para','byt','Bộ Y tế 2014 có thể duy trì. NICE: không dùng đơn độc. WHO: không có khuyến cáo.',['byt361','ng59','who23']],
   ['epe','lua','Bộ Y tế 2014 có thể duy trì. WHO: giãn cơ không dùng thường quy.',['byt361','who23']],
   ['dulo','trai','ACP: hàng hai. NICE: không dùng SNRI cho đau thắt lưng. WHO: không dùng thường quy. Không có trong phác đồ Bộ Y tế.',['acp17','ng59','who23']],
   ['caps','lua','WHO 2023: có thể dùng, chứng cứ thấp.',['who23']],['nsbo','lua','',['byt361']],
   ['gaba','khong','Bộ Y tế 2014 không ghi cho đau thắt lưng mạn không đau rễ. NICE, WHO: không dùng.',['ng59','who23']],['thio','khong','EMA: không dùng cho bệnh mạn.',['emathio']],['cort','khong','WHO: không dùng thường quy.',['who23']],['benzo','khong','',['who23']],['tolp','kdung','',['qld11147']]]},
 C:{t:'Đau rễ thắt lưng, đau thần kinh tọa',khong:'Loại trừ cấp cứu và thiếu hụt thần kinh tiến triển trước. NICE NG59: duy trì vận động theo khả năng, không nằm nghỉ kéo dài; không dùng thường quy đai lưng, kéo giãn, châm cứu, siêu âm điều trị, PENS/TENS hay điện giao thoa. Cân nhắc tiêm ngoài màng cứng phối hợp thuốc tê với steroid chỉ khi đau thần kinh tọa cấp và nặng, theo chuyên khoa. Không dùng cho khập khiễng thần kinh do hẹp ống sống trung tâm. Cân nhắc giải ép khi điều trị bảo tồn chưa cải thiện đau/chức năng và hình ảnh phù hợp lâm sàng; thiếu hụt tiến triển cần đánh giá sớm.',ng:['byt361','ng59'],
  ds:[['ibu','can','Bộ Y tế: tùy người bệnh, lưu ý tiêu hóa, thận, tim mạch. NICE: lợi ích hạn chế trong đau thần kinh tọa.',['byt361','ng59']],['napro','can','',['byt361']],['diclo','can','',['byt361']],['melo','can','',['byt361']],['piro','can','',['byt361']],['cele','can','',['byt361']],['etori','can','',['byt361']],
   ['para','byt','Bộ Y tế 2014: 1–3 g mỗi ngày, giảm khi có yếu tố nguy cơ.',['byt361']],['cod','can','Bộ Y tế: khi đau nhiều. NICE: không dùng opioid cho đau thần kinh tọa mạn.',['byt361','ng59']],['tram','can','Bộ Y tế: khi đau nhiều, tránh dùng kéo dài. NICE: không dùng opioid cho đau thần kinh tọa mạn.',['byt361','ng59']],
   ['gaba','byt','Gabapentin, pregabalin: Bộ Y tế 2014 cho dùng khi đau kiểu rễ. NICE 2020 không khuyên, thử nghiệm PRECISE 2017 không thấy hơn giả dược. Nếu dùng: liều thấp, đánh giá lại sớm, ngừng khi không đỡ.',['byt361','ng59','precise']],['prega','byt','Như gabapentin.',['byt361','ng59','precise']],
   ['epe','can','',['byt361']],['vitb','byt','Bộ Y tế 2014 có ghi. Không có khuyến cáo nước ngoài. Xem cảnh báo vitamin B6.',['byt361','tgab6']],
   ['cort','khong','NICE: không dùng corticoid uống cho đau thần kinh tọa.',['ng59','goldberg15']],['benzo','khong','NICE: không dùng.',['ng59']],['dulo','khong','NICE chỉ đặt câu hỏi nghiên cứu. Không có trong phác đồ Bộ Y tế.',['ng59']],['tolp','kdung','',['qld11147']]]},
 C2:{t:'Bệnh rễ cổ, hội chứng cổ vai cánh tay',khong:'Bộ Y tế 2014: chỉnh tư thế ngồi và làm việc, đai cổ mềm trong đợt cấp đau nhiều, tập vận động cổ vai tay, vật lý trị liệu. Tiêm ngoài màng cứng hoặc phong bế rễ ở cơ sở chuyên khoa. Hội chẩn mổ khi đau nhiều mà thuốc ít hiệu quả, tổn thương thần kinh nặng hoặc tiến triển, hoặc chèn ép tủy cổ đáng kể.',ng:['kcb361','nass11'],
  ds:[['para','byt','Bộ Y tế 2014: viên 0,5–0,65 g, 2–4 viên mỗi 24 giờ, tối đa 4 g mỗi ngày, giảm khi có yếu tố nguy cơ.',['kcb361']],['diclo','can','Chọn một NSAID. Bộ Y tế 2014: 75–150 mg mỗi ngày.',['kcb361']],['melo','can','Bộ Y tế 2014: 7,5–15 mg mỗi ngày.',['kcb361']],['piro','can','Bộ Y tế 2014: 20 mg mỗi ngày.',['kcb361']],['cele','can','Bộ Y tế 2014: 100–200 mg mỗi ngày.',['kcb361']],['etori','can','Bộ Y tế 2014: 30–60 mg mỗi ngày.',['kcb361']],
   ['cod','can','Bộ Y tế 2014, dạng phối hợp paracetamol: 2–4 viên mỗi 24 giờ, đọc hàm lượng trên nhãn.',['kcb361']],['tram','can','Bộ Y tế 2014, dạng phối hợp paracetamol: 2–4 viên mỗi 24 giờ, đọc hàm lượng trên nhãn.',['kcb361']],['epe','can','Bộ Y tế 2014: 50 mg, 2–3 lần mỗi ngày.',['kcb361']],['mephe','byt','',['kcb361']],
   ['gaba','byt','Bộ Y tế 2014: 600–1200 mg mỗi ngày, bắt đầu liều thấp. Khuyến cáo NICE không khuyên dùng nói về đau thần kinh tọa, không nói riêng về rễ cổ.',['kcb361','ng59']],['prega','byt','Bộ Y tế 2014: 150–300 mg mỗi ngày, bắt đầu liều thấp.',['kcb361']],
   ['ami','byt','Khi đau thần kinh mạn hoặc kèm mất ngủ: 10–25 mg mỗi ngày.',['kcb361']],['meco','byt','',['kcb361','mecosr']],['cmp','lua','',['cmpma','cmprct','cmpnubes']],
   ['cort','byt','Chỉ xét đợt ngắn 1–2 tuần khi chèn ép rễ nặng, cấp. Không phải thuốc dùng thường quy. Các nguồn nước ngoài không khuyên là nói về đau lưng, đau thần kinh tọa.',['kcb361','ng59']],['benzo','byt','Có trong danh sách giãn cơ, không ghi liều. NICE không khuyên dùng cho đau thần kinh tọa. Dễ lệ thuộc, suy hô hấp khi dùng cùng opioid.',['kcb361','ng59']],['vitb','byt','',['byt361','tgab6']],['tolp','kdung','',['qld11147']]]},
 D:{t:'Co cứng cơ cạnh sống',khong:'Thuốc giãn cơ dùng thêm, ngắn ngày, khi khám thấy co cứng cơ.',ng:['byt361','cashin21'],
  ds:[['epe','can','Cơ sở của bạn đang dùng cho đau cột sống.',['byt361','dtepe']],['thio','lua','Tối đa 7 ngày uống, 5 ngày tiêm bắp.',['emathio']],['tolp','kdung','',['qld11147','ematolp']],['benzo','khong','',['ng59']]]},
 E:{t:'Khập khiễng thần kinh do hẹp ống sống',khong:'Chưa có thuốc riêng: NASS 2013 chưa đủ chứng cứ về điều trị nội khoa. Kiểm tra nguyên nhân mạch máu song song nếu nghi ngờ. NICE NG59 không dùng tiêm ngoài màng cứng cho khập khiễng thần kinh do hẹp ống sống trung tâm; chỉ cân nhắc tiêm thuốc tê + steroid trong đau thần kinh tọa cấp, nặng (nhóm C), không ngoại suy cho nhóm này. Hội chẩn ngoại khoa nếu chức năng bị ảnh hưởng đáng kể, bảo tồn không đạt và MRI tương hợp lâm sàng; xem lưu đồ.',ng:['nass13','coch13','byt361','ng59'],
  ds:[['gaba','byt','Tổng quan 2023: không giảm đau ở tuần 2–8, không kéo dài quãng đi, tác dụng không mong muốn nhiều hơn. Bộ Y tế 2014 cho dùng khi đau rễ.',['mart23','byt361']],['vitb','byt','Cochrane 2013: methylcobalamin chứng cứ rất thấp.',['coch13','byt361']]],lk:[['Bài hẹp ống sống','#/benh/hep'],['Lưu đồ khập khiễng','#/luudo/khapkhieng']]},
 F:{t:'Triệu chứng tủy: bệnh lý tủy cổ',khong:'Không có thuốc thay cho đánh giá ngoại khoa. Đừng cho corticoid theo phản xạ. Co cứng: hội chẩn chuyển khoa. Đau thần kinh còn lại sau tổn thương tủy: xem thuốc bên dưới.',ng:['dcm17'],ds:[['prega','can','Chỉ cho đau thần kinh sau tổn thương tủy, không thay mổ hay hội chẩn. Nhãn Mỹ có chỉ định này: 150–600 mg mỗi ngày chia 2 lần, bắt đầu 75 mg × 2 lần. Giảm liều khi suy thận.',['pregsci']]],lk:[['Bài bệnh lý tủy cổ','#/benh/tuyco'],['Chấm JOA','#/diem/joa'],['Lưu đồ tủy cổ','#/luudo/tuycotk']]},
 G:{t:'Triệu chứng tiểu',khong:'Bí tiểu, tiểu khó mới, mất cảm giác buồn tiểu, kèm đau rễ hoặc tê yên ngựa: đi lưu đồ đuôi ngựa. Không có thuốc nào thay cho chụp cộng hưởng từ cấp cứu. Không dùng thuốc chống co thắt bàng quang hay chẹn alpha để chữa triệu chứng mới khi chưa loại đuôi ngựa (đề xuất của app, chưa có bác sĩ duyệt).',ng:['girft'],ds:[],
  gay:'Thuốc có thể gây hoặc làm nặng bí tiểu: opioid kể cả tramadol, duloxetine, amitriptylin và thuốc kháng cholinergic mạnh khác, kháng histamin thế hệ một.',lk:[['Lưu đồ nghi đuôi ngựa','#/luudo/duoingua']]},
 H:{t:'Đau do gãy lún không chấn thương',khong:'Giảm đau như đau thắt lưng cấp. Calcitonin không đưa vào danh mục: EMA 2012 rút dạng xịt cho loãng xương vì tăng nguy cơ ung thư khi dùng lâu, dạng tiêm chỉ còn tối đa 4 tuần cho mất xương cấp do bất động. Điều trị loãng xương nền do chuyên khoa. Nhóm này cần bác sĩ bổ sung nguồn.',ng:['emacalci','dgou18'],ds:[],lk:[['Nhóm A: đau thắt lưng cấp','#/thuoc/A'],['Công cụ tính điểm OF','#/diemgay/of']],gay:'Người cao tuổi dùng NSAID dễ xuất huyết tiêu hóa, suy thận, biến cố tim mạch. Nhập thông tin người bệnh trước khi chọn thuốc giảm đau.'}};
const TENNGAN={A:'Lưng cấp',B:'Lưng mạn',C:'Rễ thắt lưng',C2:'Rễ cổ',D:'Co cứng cơ',E:'Khập khiễng',F:'Tủy cổ',G:'Tiểu tiện',H:'Gãy lún'};
const THUTUTC=['A','B','C','C2','D','E','F','G','H'],TENNHOM=x=>x==='C'?'C1':x; // C là rễ thắt lưng, giữ mã cũ cho đường dẫn

/* nhóm triệu chứng gợi ý từ thẻ bệnh cảnh. null: không mở lối vào thuốc.
   Chỉ thẻ “lành” (đã hỏi đủ cờ đỏ, đã xác nhận cơ tròn, không yếu nặng) mới mở nhóm có thuốc.
   Thẻ tủy cổ và gãy không chấn thương mở nhóm F, H: các nhóm này chỉ có hướng chuyển khoa, không có thuốc riêng. */
function nhomTuThe(x,bao){if(x.muc==='gap'||x.muc==='thieu')return null;const t=x.t;
  if(/đuôi ngựa|đánh giá khẩn|di căn|nhiễm trùng/i.test(t))return null;
  if(/tủy cổ/.test(t))return 'F';
  if(/gãy không chấn thương/.test(t))return 'H';
  if(x.muc!=='lanh')return null;
  if(/không đặc hiệu|Đau chân trội/.test(t))return bao==='man'?'B':'A';
  if(/bệnh rễ cổ/i.test(t))return 'C2';if(/đau rễ/i.test(t))return 'C';
  if(/khập khiễng thần kinh/i.test(t))return 'E';
  return null}

/* soát một thuốc: trả về danh sách nhãn đã sắp từ đỏ tới xám */
const THU={d:0,tr:1,lop:2,t:3,thieu:4,chua:5};
/* Yếu tố đã chọn mà thuốc chưa có quy tắc: không được im lặng, vì im lặng trông như không có vấn đề.
   lop: thuốc cùng nhóm NSAID đã bị chống chỉ định vì chính yếu tố đó, trừ các yếu tố chỉ riêng một thuốc (LOPTRU).
   b6 là ghi chú cho phần khám, không phải yếu tố soát thuốc. gc đã gồm gan, dkk đã gồm dk. */
const LOPTRU=['sulfa','kt'];
function chuaCoQuyTac(yt,c){const boi=new Set(['b6','boba']);if(yt.has('gc'))boi.add('gan');if(yt.has('dkk'))boi.add('dk');
  return [...yt].filter(k=>!boi.has(k)&&!(QT[k]&&QT[k][c])).map(k=>{const cung=NS.includes(c)&&!LOPTRU.includes(k)&&NS.some(x=>x!==c&&QT[k]?.[x]?.[0]==='d');
    return {muc:cung?'lop':'thieu',ly:'Chưa có quy tắc cho: '+TENYT(k)+(cung?'. NSAID khác bị chống chỉ định vì yếu tố này, cần đối chiếu nhãn trước khi dùng':''),ng:[]}})}
function soatThuoc(nb,ma){const T=THUOC[ma],c=T&&T.cot;if(!c){const nhan=[];if(ma==='benzo'){
 if(nb.g.dh.some(k=>k==='hh'||k==='suyhh'))nhan.push({muc:'tr',ly:'Suy hô hấp hoặc bệnh phổi/ngưng thở khi ngủ: đánh giá nguy cơ thuốc an thần, đặc biệt nếu phối hợp gabapentinoid, opioid; không dùng khi chưa xác minh nhãn.',ng:['fdagaba']});
 if(nb.tuoi>=65)nhan.push({muc:'tr',ly:'AGS Beers 2023: tránh benzodiazepine ở người cao tuổi trừ chỉ định đặc biệt; dữ liệu soát còn thiếu.',ng:['beers23']});
 if(nb.g.thuoc.includes('gabaDang'))nhan.push({muc:'tr',ly:'Gabapentinoid + benzodiazepine: tăng an thần, suy hô hấp. Ưu tiên tránh phối hợp nếu có lựa chọn khác, nhất là ≥65 tuổi, bệnh phổi/suy hô hấp hoặc thêm thuốc ức chế TKTW; nếu cần phải có đánh giá nguy cơ, chỉnh liều và theo dõi chuyên khoa. Không tự ngừng thuốc đang dùng (FDA 2019).',ng:['fdagaba']});
 if(nb.g.thuoc.includes('opioidDang'))nhan.push({muc:'tr',ly:'Opioid + benzodiazepine: tránh nếu có lựa chọn khác; nguy cơ an thần sâu, suy hô hấp và quá liều.',ng:['beers23','ultram']});}
 return {nhan,duLieu:false};}
  const yt=yeuTo(nb),nhan=[],nhomCan=new Set();
 if(ma==='piro')nhan.push({muc:'tr',ly:'EMA: không dùng cho đau cấp; không đầu tay, giới hạn chỉ định khớp mạn. Nhãn VN chưa xác minh, không gợi ý sử dụng trong app.',ng:['emapiro']});
  for(const [k,cot] of Object.entries(QT)){if(!cot[c])continue;nhomCan.add(nhomCua(k));
    if(yt.has(k)){const [m,ghi,ng]=cot[c];nhan.push({muc:m,ly:TENYT(k)+(ghi?'. '+ghi:''),ng})}}
  nhan.push(...chuaCoQuyTac(yt,c));
  for(const g of nhomCan){const hoi=g==='tuoi'?nb.tuoi!=null:nb.am[g]||nb.g[g].length;if(!hoi)nhan.push({muc:'chua',ly:'Chưa hỏi '+(g==='tuoi'?'tuổi':NBNHOM[g].t.toLowerCase()),ng:[]})}
  return {nhan:nhan.sort((a,b)=>THU[a.muc]-THU[b.muc]),duLieu:true,soMuc:nhomCan.size}}

/* đoạn thêm vào bản chép. Rỗng khi chưa nhập gì, để bản chép cũ không đổi */
function chepThuoc(nb){const h=daHoiNB(nb);if(!h.da&&nb.bao==='?')return DON.length?'\n'+chepDon(nb):'';const yt=[...yeuTo(nb)].map(TENYT);
  const am=Object.keys(NBNHOM).filter(g=>nb.am[g]).map(g=>NBNHOM[g].t);
  const canh=[];for(const ma in THUOC){const s=soatThuoc(nb,ma);const x=s.nhan.filter(n=>n.muc==='d'||n.muc==='tr'||n.muc==='lop');if(x.length)canh.push(`${THUOC[ma].t}: ${x.map(n=>n.muc==='lop'?n.ly.split('. ')[0].replace('Chưa','chưa')+', NSAID khác chống chỉ định':(n.muc==='d'?'chống chỉ định':'tránh')+' ('+n.ly.split('. ')[0]+')').join('; ')}`)}
  return ['','Soát thuốc (app, không phải đơn thuốc, '+CHUDUYET()+'): đã hỏi '+h.da+'/'+h.tong+' nhóm.',
   nb.bao!=='?'?'Đau đã bao lâu: '+BAO[nb.bao].toLowerCase()+'.':'',nb.tuoi!=null?'Tuổi: '+nb.tuoi+'.':'',
   yt.length?'Có: '+yt.join(', ')+'.':'',am.length?'Đã hỏi, không có: '+am.join(', ').toLowerCase()+'.':'',
   ...(canh.length?['Thuốc cần chú ý:',...canh.map(x=>'- '+x)]:[]),...(DON.length?[chepDon(nb)]:[])].filter((x,i)=>i===0||x).join('\n')}

/* ---------- trang #/thuoc và #/thuoc/<nhóm> ---------- */
let NB=NBTRONG();
const MUCSOAT={d:['gd-bd','Chống chỉ định'],tr:['gd-btr','Tránh'],lop:['gd-bl','Chưa có quy tắc, NSAID khác bị cấm'],t:['gd-bt','Thận trọng'],thieu:['gd-bc','Chưa có quy tắc'],chua:['gd-bc','Chưa soát']};
const nhanSoat=(m,chu)=>`<span class="gd-b ${MUCSOAT[m][0]}">${chu||MUCSOAT[m][1]}</span>`;
function tomSoat(s){if(!s.duLieu)return s.nhan.map(n=>nhanSoat(n.muc)).join('')+nhanSoat('chua','Chưa đủ dữ liệu để soát');if(!s.nhan.length)return nhanSoat('chua','Không thấy trong các mục đã soát; chưa xác nhận an toàn');
  const dem={};for(const x of s.nhan)dem[x.muc]=(dem[x.muc]||0)+1;return Object.keys(MUCSOAT).filter(m=>dem[m]).map(m=>nhanSoat(m,m==='chua'?`Chưa soát ${dem[m]} nhóm`:m==='thieu'?`${dem[m]} yếu tố chưa có quy tắc`:`${MUCSOAT[m][1]}${dem[m]>1?' ×'+dem[m]:''}`)).join('')}
function khoiThuoc([ma,muc,ghi,ng]){const T=THUOC[ma],s=soatThuoc(NB,ma),dong=(t,v)=>v?`<p><b>${t}.</b> ${v}</p>`:'';
  const nguon=[...new Set([...(ng||[]),...T.ng])];
  if(s.nhan.some(q=>q.muc==='d'))ghi='Có chống chỉ định: xử lý cảnh báo trước; không gợi ý dùng thuốc.';
  else if(['para','cod','tram'].includes(ma)&&NB.g.gan.some(k=>k==='gan'||k==='gc')&&muc!=='khong')ghi='Có bệnh gan: không áp dụng liều chung của nhóm triệu chứng; xác minh giới hạn theo nhãn và chuyên khoa.';
  return `<details class="gd-thuoc" data-ma="${ma}"><summary><b>${T.t}</b><span class="gd-m gd-m-${muc}">${MUCTHUOC[muc]}</span><span class="gd-soat">${tomSoat(s)}</span></summary><div class="gd-thnd">
   ${ghi?`<p class="gd-ghi">${ghi}</p>`:''}<p class="phu">${T.nhom}</p>
   ${s.nhan.length?`<div class="gd-soatds"><b>Soát theo người bệnh</b><ul>${s.nhan.map(x=>`<li>${nhanSoat(x.muc)} ${x.ly}${x.ng.length?` <span class="phu">(${x.ng.map(k=>NG[k][0].split(':')[0]).join('; ')})</span>`:''}</li>`).join('')}</ul></div>`:''}
   ${dong('Cơ chế',T.cc)}${dong('Liều tham khảo',lieuHienThi(NB,ma,s,muc))}${dong('Thời gian dùng',T.tg)}${dong('Chống chỉ định',T.ccd)}${dong('Thận trọng',T.tt)}${dong('Tác dụng không mong muốn nghiêm trọng',T.adrn)}${dong('Tác dụng phụ thường gặp',T.adrt)}${dong('Tương tác thuốc',T.tuongtac)}${dong('Dùng kèm',T.kem)}
   ${nguonNho(nguon)}</div></details>`}
const biCam=ma=>soatThuoc(NB,ma).nhan.some(n=>n.muc==='d');
function veNhom(k){const G=NHOMTC[k],coHet=G.ds.filter(x=>!KHONGCOSO.includes(x[0])),co=coHet.filter(x=>!biCam(x[0])),cam=coHet.filter(x=>biCam(x[0])),khong=G.ds.filter(x=>KHONGCOSO.includes(x[0]));
  return `<h2>${G.t}</h2><div class="luu gd-kthuoc"><b>Biện pháp không dùng thuốc và khi nào hội chẩn</b><p>${G.khong}</p></div>${G.gay?`<p class="luu">${G.gay}</p>`:''}${G.lk?`<p class="lk">${G.lk.map(([t,h])=>`<a href="${h}">${t}</a>`).join('')}</p>`:''}
   ${co.length?`<h3>Thuốc</h3>${co.map(khoiThuoc).join('')}`:cam.length?'':'<p class="phu">Nhóm này không có thuốc gợi ý riêng.</p>'}
   ${cam.length?`<h3 class="gd-camh">Chống chỉ định với người bệnh này (${cam.length})</h3>${cam.map(khoiThuoc).join('')}`:''}
   ${khong.length?`<details class="gd-khongco"><summary>Không có ở cơ sở của bạn (${khong.length})</summary>${khong.map(khoiThuoc).join('')}</details>`:''}${nguonNho(G.ng)}`}
/* ---------- người bệnh: trang nhập riêng #/thuoc/nb, thanh tóm tắt và cảnh báo tự động ---------- */
const luiTMT=['#/phuluc/thuoc','Thuốc'],luiTinh=['#/phuluc/tinh','Hướng dẫn'];let nhomTruoc='';
const daNhapNB=()=>daHoiNB(NB).da>0||NB.bao!=='?';
function tomNB(){const h=daHoiNB(NB),a=[NB.tuoi!=null?NB.tuoi+' tuổi':'',...Object.keys(NBNHOM).flatMap(g=>NB.g[g].map(k=>k==='co'&&NB.tuanThai?`Có thai ${NB.tuanThai} tuần`:NBNHOM[g].ds[k])),NB.bao!=='?'?'đau '+BAO[NB.bao].toLowerCase():''].filter(Boolean);
  return {chu:a.join(', ')||(h.da?'Đã hỏi, chưa thấy yếu tố nào':'Chưa nhập'),hoi:`Đã hỏi ${h.da}/${h.tong} nhóm`}}
const thanhNB=()=>{const x=tomNB(),co=daNhapNB();return `<a class="gd-nbbar${co?'':' trong'}" href="#/thuoc/nb"><span><b>Người bệnh</b><span>${x.chu}</span><small>${co?x.hoi:'Nhập để app tự báo thuốc chống chỉ định'}</small></span><em>${co?'Sửa':'Nhập'}</em></a>`};
/* cảnh báo tự động cho một danh sách thuốc */
function canhThuoc(ds){const o={d:[],tr:[],lop:[],khong:[]};
  for(const ma of ds){const s=soatThuoc(NB,ma);if(!s.duLieu)o.khong.push(ma);
    const m=['d','tr','lop'].find(q=>s.nhan.some(n=>n.muc===q));if(m)o[m].push([ma,s.nhan.filter(n=>n.muc===m)])}return o}
function veCanhThuoc(ds){if(!daNhapNB())return '';const o=canhThuoc(ds),yt=yeuTo(NB).size;
  /* gộp theo lý do để danh sách ngắn: một yếu tố, các thuốc dính yếu tố đó. Ghi chú riêng từng thuốc nằm trong thẻ thuốc */
  const khoi=(k,t)=>{if(!o[k].length)return '';const g=new Map();for(const [ma,n] of o[k])for(const x of n){const l=x.ly.replace('Chưa có quy tắc cho: ','').split('. ')[0];g.set(l,[...(g.get(l)||[]),THUOC[ma].t+(KHONGCOSO.includes(ma)?' (không có ở cơ sở)':'')])}
    return `<div class="gd-cb gd-cb-${k}"><b>${t} (${o[k].length} thuốc)</b><ul>${[...g].map(([l,ds])=>`<li><b>${l}</b><span>${[...new Set(ds)].join(', ')}</span></li>`).join('')}</ul></div>`};
  const r=khoi('d','Chống chỉ định')+khoi('tr','Nên tránh')+khoi('lop','Chưa có quy tắc, nhưng NSAID khác bị chống chỉ định');
  const h=daHoiNB(NB),con=h.tong-h.da;
  return `<section class="gd-cbs" aria-live="polite">${NB.tuoi!=null&&NB.tuoi<16?'<div class="gd-cb gd-cb-d"><b>Ngoài phạm vi app: dưới 16 tuổi</b><ul><li><span>Mọi liều trong app là liều người lớn. Hỏi bác sĩ nhi hoặc dược sĩ.</span></li></ul></div>':''}${r||(yt?'<p class="luu">Chưa thấy thuốc nào bị chống chỉ định trong các quy tắc đã có. Quy tắc chưa đủ, vẫn cần đối chiếu nhãn thuốc.</p>':'')}
   ${o.khong.length&&yt?`<p class="phu">Chưa soát được: ${o.khong.map(m=>THUOC[m].t).join(', ')}.</p>`:''}${con?`<p class="phu">Còn ${con} nhóm chưa hỏi, nên cảnh báo có thể chưa đủ.</p>`:''}</section>`}
/* ---------- soát đơn dự kiến: coi mỗi thuốc định kê như “thuốc đang dùng” của các thuốc còn lại, dùng lại đúng bảng QT, không thêm quy tắc riêng ---------- */
const VAITRO={ibu:['nsaid'],napro:['nsaid'],diclo:['nsaid'],melo:['nsaid'],piro:['nsaid'],cele:['nsaid'],etori:['nsaid'],para:['para'],cod:['para','ucthan'],tram:['ucthan','para'],ami:['ssri','khangchol'],dulo:['ssri'],cort:['cort'],benzo:['ucthan'],mephe:[],epe:[],thio:[],gaba:[],prega:[]};
const CUNGNHOM=[['cod','tram'],['gaba','prega']];let DON=[];
const CNS={cod:'opioid',tram:'opioid',benzo:'benzo',gaba:'gaba',prega:'gaba',ami:'antidep',dulo:'antidep',epe:'relax',thio:'relax',mephe:'relax'};
const CNSDANG={opioidDang:'opioid',benzoDang:'benzo',gabaDang:'gaba',antidepDang:'antidep',antiepiDang:'antiepi',antiPsychDang:'antipsych',zDang:'z',relaxDang:'relax'};
function lieuHienThi(nb,ma,s,muc){
 if(s.nhan.some(q=>q.muc==='d'))return 'Không hiển thị liều khi có chống chỉ định; đối chiếu nhãn thuốc và xử lý cảnh báo trước.';
 if(ma==='piro'||muc==='khong'||muc==='kdung')return 'Không gợi ý liều trong nhóm triệu chứng này; cần kiểm tra chỉ định và nhãn.';
 if(['para','cod','tram'].includes(ma)&&(nb.g.gan.includes('gan')||nb.g.gan.includes('gc')))return 'Không áp dụng trần liều chung. Xơ gan: AASLD 2022 tham khảo tối đa 2 g/ngày paracetamol tổng mọi chế phẩm, không phải liều mặc định khi suy gan nặng; chọn/chỉnh thuốc theo nhãn Việt Nam và chuyên khoa.';
 return THUOC[ma].lieu;}
function soatDon(ds,nb=NB){const o=[],them=(a,b,muc,ly)=>{const k=[a,b].sort().join('+'),c=o.find(x=>x.k===k&&x.ly===ly);if(!c)o.push({k,a,b,muc,ly})};
  ds.forEach((x,i)=>ds.forEach((y,j)=>{if(i===j)return;const c=THUOC[y].cot;if(c)for(const f of VAITRO[x]||[]){const q=QT[f]?.[c];if(q)them(x,y,q[0],q[1]||TENYT(f))}
    if(i<j&&CUNGNHOM.some(z=>z.includes(x)&&z.includes(y)))them(x,y,'tr','Hai thuốc cùng nhóm, không phối hợp');
    if(i<j){const cs=[CNS[x],CNS[y]];if(cs.includes('opioid')&&cs.includes('benzo'))them(x,y,'tr','Opioid + benzodiazepine: tránh nếu có lựa chọn thay thế; nguy cơ suy hô hấp/ quá liều, đặc biệt ở tuổi ≥65 (Beers 2023)');
      if(cs.includes('benzo')&&cs.includes('gaba'))them(x,y,'tr','Gabapentinoid + benzodiazepine: tăng an thần, suy hô hấp. Ưu tiên tránh phối hợp nếu có lựa chọn khác, nhất là ≥65 tuổi, bệnh phổi/suy hô hấp hoặc thêm thuốc ức chế TKTW; nếu cần phải có đánh giá nguy cơ, chỉnh liều và theo dõi chuyên khoa. Không tự ngừng thuốc đang dùng (FDA 2019).');
      if(cs.includes('opioid')&&cs.includes('gaba'))them(x,y,'tr','Opioid + gabapentinoid: tránh, đặc biệt ở tuổi ≥65 (Beers 2023); ngoại lệ hẹp khi chuyển thuốc/giảm liều opioid có theo dõi chuyên khoa')}}));
  if(nb?.tuoi>=65){
    const planned=[...new Set(ds)].filter(m=>CNS[m]),background=Object.keys(CNSDANG).filter(k=>nb.g.thuoc.includes(k));
    const items=planned.map(m=>THUOC[m].t).concat(background.map(k=>NBNHOM.thuoc.ds[k]));
    if(items.length>=3)o.push({k:'CNS3',muc:'tr',ly:'Từ 3 thuốc/nhóm tác động TKTW có thể đồng thời: '+items.join(', ')+'. AGS Beers 2023: tránh ≥3 thuốc (ngã, gãy xương). Xác minh tên hoạt chất, loại trùng (không phải tất cả giãn cơ dùng tại VN đều có trong danh mục Beers) và tối giản phối hợp; không ngừng đột ngột.'});
    else if(planned.length&&nb.g.thuoc.some(k=>['ucthan','ssri'].includes(k)))o.push({k:'CNS?',muc:'chua',ly:'Chưa rõ số lượng/nhóm thuốc TKTW đang dùng; cần kiểm đủ hoạt chất, tránh phối hợp ≥3 ở người cao tuổi.'})
  }
  return o.sort((a,b)=>THU[a.muc]-THU[b.muc])}
const nhanCap=x=>x.a&&x.b?THUOC[x.a].t+' + '+THUOC[x.b].t:'Phối hợp thuốc tác động TKTW';
const CHUANDO='Kết quả rà soát có giới hạn, không xác nhận đơn an toàn. Đối chiếu nhãn chế phẩm tại Việt Nam, toàn bộ thuốc đang dùng và dược sĩ lâm sàng trước quyết định.';
function soatTheoDon(nb,ma){const s=soatThuoc(nb,ma),nhan=[...s.nhan];
 if(!s.duLieu)nhan.push({muc:'chua',ly:'Chưa đủ dữ liệu soát thuốc này; không coi là an toàn.',ng:[]});
 const h=daHoiNB(nb);if(h.da<h.tong)nhan.push({muc:'chua',ly:'Chưa hỏi đủ '+(h.tong-h.da)+' nhóm thông tin.',ng:[]});
 return nhan}
const chepDon=(nb=NB)=>['Đơn dự kiến (app soát, chưa phải đơn thuốc): '+DON.map(m=>THUOC[m].t).join(', '),CHUANDO,...soatDon(DON,nb).map(x=>`- ${nhanCap(x)}: ${MUCSOAT[x.muc][1].toLowerCase()}, ${x.ly}`),
 ...DON.flatMap(ma=>{const nhan=soatTheoDon(nb,ma);return nhan.length?nhan.map(n=>`- ${THUOC[ma].t}: ${MUCSOAT[n.muc][1]}, ${n.ly}`):[`- ${THUOC[ma].t}: không thấy cảnh báo trong các mục có quy tắc; chưa xác nhận an toàn.`]} )].join('\n');
function veDon(){if(!DON.length)return '<p class="phu">Chọn các thuốc định kê để soát với nhau và với người bệnh.</p>';
  const cap=soatDon(DON,NB),nb=DON.map(ma=>[ma,soatTheoDon(NB,ma)]);
  return `<p class="luu">${CHUANDO}</p>${cap.length?`<div class="gd-cb"><b>Giữa các thuốc / đa trị liệu</b><ul>${cap.map(x=>`<li>${nhanSoat(x.muc)} <b>${nhanCap(x)}</b><span>${x.ly}</span></li>`).join('')}</ul></div>`:DON.length>1?'<p class="luu">Chưa thấy tương tác giữa các thuốc này trong quy tắc đã có; quy tắc chưa đủ.</p>':'<p class="phu">Chọn thêm thuốc để soát chéo.</p>'}
   <div class="gd-cb"><b>Với người bệnh này (kể cả dữ kiện / quy tắc còn thiếu)</b><ul>${nb.map(([ma,n])=>`<li><b>${THUOC[ma].t}</b>${n.length?n.map(q=>`<div>${nhanSoat(q.muc)} <span>${q.ly}</span></div>`).join(''):'<span>Không thấy cảnh báo trong các mục có quy tắc; chưa xác nhận an toàn.</span>'}</li>`).join('')}</ul></div>`}
function trangNB(){
  trangTron(mu('Thông tin người bệnh',{lui:nhomTruoc?['#/thuoc/'+nhomTruoc,'Nhóm '+TENNHOM(nhomTruoc)]:luiTMT})+'<div class="nd gd-thuocs"></div>');const n=$('.gd-thuocs');
  n.innerHTML=`<p class="phu">Chỉ giữ trong trang, xóa khi bấm Ca mới. Ô để trống là chưa hỏi, không phải là không có.</p>
  <div class="gd-nb"><div class="gd-context"><label>Tuổi<input type="number" inputmode="numeric" min="0" max="120" class="gd-sel gd-tuoi" value="${NB.tuoi??''}"></label><label class="gd-otuan">Tuần thai<input type="number" inputmode="numeric" min="1" max="42" class="gd-sel gd-tuan" value="${NB.tuanThai??''}"></label></div>
  <h3>Đau đã bao lâu</h3><div class="chon gd-bao">${Object.entries(BAO).map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>
  ${Object.entries(NBNHOM).map(([g,G])=>nhomHoi(G.t,`<input type="checkbox" data-am="${g}">`,`<div class="chon gd-nbg" data-g="${g}" role="group" aria-labelledby="nb-${g}">${Object.entries(G.ds).map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`,'nb-'+g)).join('')}
  </div><h2 class="gd-kqnb">Cảnh báo thuốc</h2><div class="gd-kqcb"></div>
  <h2>Đơn dự kiến</h2><div class="chon gd-don" role="group" aria-label="Thuốc định kê">${Object.keys(VAITRO).map(m=>`<button type="button" data-don="${m}">${THUOC[m].t.split(/[,(]/)[0].trim()}</button>`).join('')}</div><div class="gd-donkq" aria-live="polite"></div>
  <p class="gd-nbnut"><button type="button" class="gd-chepthuoc">Chép phần soát thuốc</button><button type="button" class="gd-xoanb">Xóa thông tin người bệnh</button></p>
  <h2>Xem thuốc theo triệu chứng</h2>${dsNhomTC()}`;
  const bar=el('<button type="button" class="tomtat"><b></b><span>Xem</span></button>');gim(bar);bar.addEventListener('click',()=>$('.gd-kqnb',n).scrollIntoView({behavior:CUON(),block:'start'}));
  const nap=()=>{ // chỉ đổi trạng thái nút, không dựng lại ô, để đang gõ tuổi mà chạm nút khác thì không mất lần chạm
    $$('.gd-bao button',n).forEach(b=>b.setAttribute('aria-pressed',NB.bao===b.dataset.k));
    $$('.gd-nbg',n).forEach(d=>$$('button',d).forEach(b=>b.setAttribute('aria-pressed',NB.g[d.dataset.g].includes(b.dataset.k))));
    $$('[data-am]',n).forEach(x=>{x.checked=NB.am[x.dataset.am];x.disabled=NB.g[x.dataset.am].length>0});
    $('.gd-otuan',n).hidden=!NB.g.thai.includes('co');
    $('.gd-kqcb',n).innerHTML=veCanhThuoc(Object.keys(THUOC))||'<p class="phu">Chọn yếu tố ở trên, app báo ngay thuốc cần tránh.</p>';
    $$('.gd-don button',n).forEach(b=>b.setAttribute('aria-pressed',DON.includes(b.dataset.don)));$('.gd-donkq',n).innerHTML=veDon();
    const o=canhThuoc(Object.keys(THUOC)),h=daHoiNB(NB),c=o.d.length,t=o.tr.length+o.lop.length;bar.classList.toggle('gapm',c>0);
    $('b',bar).textContent=!daNhapNB()?'Chưa nhập thông tin':c||t?[c?c+' thuốc chống chỉ định':'',t?t+' nên tránh':''].filter(Boolean).join(', '):`Đã hỏi ${h.da}/${h.tong} nhóm`};
  n.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.don){const m=b.dataset.don,i=DON.indexOf(m);i<0?DON.push(m):DON.splice(i,1)}
    else if(b.closest('.gd-bao'))NB.bao=NB.bao===b.dataset.k?'?':b.dataset.k;
    else if(b.closest('.gd-nbg')){const g=b.closest('.gd-nbg').dataset.g,a=NB.g[g],q=b.dataset.k,i=a.indexOf(q);if(i<0)a.push(q);else a.splice(i,1);if(a.length)NB.am[g]=false;if(g==='thai'&&!a.includes('co')){NB.tuanThai=null;$('.gd-tuan',n).value=''}}
    else if(b.classList.contains('gd-chepthuoc')){const t=chepThuoc(NB);if(t)chep(t.trim());else thongBao('Chưa nhập thông tin người bệnh.');return}
    else if(b.classList.contains('gd-xoanb')){if(!confirm('Xóa thông tin người bệnh trong trang thuốc?'))return;NB=NBTRONG();DON=[];$('.gd-tuoi',n).value='';$('.gd-tuan',n).value=''}
    else return;nap()});
  n.addEventListener('change',e=>{const t=e.target;if(t.dataset.am){NB.am[t.dataset.am]=t.checked;nap()}});
  n.addEventListener('input',e=>{const t=e.target,v=parseInt(t.value,10),ok=isFinite(v)&&v>=0;
    if(t.classList.contains('gd-tuoi'))NB.tuoi=ok&&v<=120?v:null;else if(t.classList.contains('gd-tuan'))NB.tuanThai=ok&&v>=1&&v<=42?v:null;else return;nap()});nap()}
const dsNhomTC=()=>`<ul class="muc coanh">${THUTUTC.map(x=>`<li><a href="#/thuoc/${x}">${oIcon(x==='C2'?'C':x)}<div><b>${TENNHOM(x)}. ${NHOMTC[x].t}</b><span>${NHOMTC[x].ds.length?NHOMTC[x].ds.length+' mục thuốc':'Không có thuốc riêng'}</span></div>${icon('toi')}</a></li>`).join('')}</ul>`;
/* Ghi người duyệt thật khi có: {ten:'DS …; BS …',ngay:'dd/mm/yyyy',ban:'…'}. Có đủ tên và ngày thì khung đỏ tự ẩn.
   Sửa nội dung thuốc sau ngày duyệt thì đặt lại null. */
const DUYET=null,daDuyet=()=>!!(DUYET&&DUYET.ten&&DUYET.ngay);
const CHUDUYET=()=>daDuyet()?`${DUYET.ten} duyệt ngày ${DUYET.ngay}${DUYET.ban?', bản '+DUYET.ban:''}`:'chưa ghi tên người duyệt';
const LOITHUOC=()=>daDuyet()?`<p class="phu">Nội dung thuốc: ${CHUDUYET()}. Không thấy cảnh báo không có nghĩa là dùng được. Đối chiếu nhãn thuốc.</p>`:'<div class="gap gd-mocanh" role="note"><b>Ứng dụng chỉ hỗ trợ bác sĩ ra quyết định lâm sàng, không thay thế chẩn đoán và điều trị!</b></div>';
/* nội dung hai tab Thuốc và Công cụ tính trong Hướng dẫn */
function tabThuoc(){nhomTruoc='';return `<h2 style="margin-top:1.2rem">Thuốc theo triệu chứng</h2>${thanhNB()}${veCanhThuoc(Object.keys(THUOC))}${dsNhomTC()}<div class="cuoi">${LOITHUOC()}</div>`}
const NHOMTINH=[['Gãy do chấn thương',['tlics','aosis','slic']],['Không chấn thương',['viem','of','sins','meyerding']]];
const tabTinh=d=>NHOMTINH.map(([t,ds])=>`<h2>${t}</h2><ul class="muc coanh">${ds.map(k=>{const g=DG[k]||DGX[k];return g?d('#/diemgay/'+k,g.t,g.v,oIcon(k)):d('#/diemgay/meyerding','Meyerding','Độ trượt đốt sống theo phần trăm',oIcon(k))}).join('')}</ul>`).join('')+'<div class="cuoi"><p class="phu">Điểm chỉ hỗ trợ, dùng cùng khám lâm sàng và phim.</p></div>';
function trangThuoc(k){if(k==='nb')return trangNB();if(!NHOMTC[k]){history.replaceState(null,'','#/phuluc/thuoc');return trangPhuluc('thuoc')}
  nhomTruoc=k;const cb=[...canhBaoPhien(),...KhamLai.canhLai()],ds=NHOMTC[k].ds.map(x=>x[0]);
  trangTron(mu('Thuốc theo triệu chứng',{lui:luiTMT,them:`<div class="che" role="group" aria-label="Nhóm triệu chứng">${nutc(THUTUTC.map(x=>[x,TENNGAN[x]]),k)}</div>`})+'<div class="nd gd-thuocs"></div>');
  $('.gd-thuocs').innerHTML=`${LOITHUOC()}
    ${cb.length?`<div class="gap"><b>Phần khám đang có cảnh báo</b><p>${cb.join('</p><p>')}</p><p>Xử trí cảnh báo trước. Danh mục thuốc gập lại bên dưới.</p></div>`:''}
    ${thanhNB()}${ds.length?veCanhThuoc(ds):''}
    ${cb.length?`<details class="gd-gapcb"><summary>Mở danh mục thuốc</summary>${veNhom(k)}</details>`:veNhom(k)}`;
  batChon($('.che'),x=>{location.hash='#/thuoc/'+x})}

/* lối vào từ thẻ bệnh cảnh: chỉ khi thẻ không phải cần khẩn hay thiếu dữ kiện, và phần khám không có cảnh báo */
function lkThuoc(x,r){const k=nhomTuThe(x,NB.bao);if(!k||(r&&r.alerts&&r.alerts.length)||canhBaoPhien().length||KhamLai.canhLai().length)return '';
  return `<p class="gd-lkthuoc"><a href="#/thuoc/${k}">Hướng điều trị, thuốc theo triệu chứng: nhóm ${TENNHOM(k)}</a></p>`}

/* ---------- GD10: bổ sung theo bản đánh giá 26/12/2026. Chỉ thêm ô đã đọc được nguồn; ô khác vẫn hiện “Chưa có quy tắc” ---------- */
Object.assign(NG,{
 kcb361:['Bộ Y tế 2014, Quyết định 361/QĐ-BYT (bản PDF trên kcb.vn)','https://kcb.vn/upload/2005611/20210723/HD%C4%90T-C%C6%A1-X%C6%B0%C6%A1ng-Kh%E1%BB%9Bp.pdf'],
 fda17:['FDA 2017: hạn chế codein, tramadol ở trẻ em','https://www.fda.gov/Drugs/DrugSafety/ucm549679.htm'],
 nkf:['National Kidney Foundation: thuốc cần chú ý khi giảm mức lọc cầu thận','https://www.kidney.org/sites/default/files/02-10-6793_IBE_Meds-ImagingStudiesRiskv10.pdf'],
 zhang11:['Zhang 2011: paracetamol và warfarin','https://www.pubmed.gov/21191575/'],
 pregsci:['Nhãn pregabalin, Mỹ (DailyMed): đau thần kinh sau tổn thương tủy','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=91d09f82-581a-370c-e053-2995a90aff26'],
 pregafda:['Nhãn pregabalin, Mỹ 2025','https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021446s046%2C022488s022lbl.pdf'],
 myoril:['Thông tin sản phẩm Myoril (thiocolchicoside), Sanofi','https://sanofi.com/assets/countries/india/docs/science-and-innovation/for-healthcare-professionals/product-information/pharmaceuticals/myoril-inj-api-ccdsv4-rev-nov2021-uns.pdf'],
 emathio3:['EMA: phụ lục III về thiocolchicoside','https://www.ema.europa.eu/documents/referral/thiocolchicoside-article-31-referral-annex-iii_hr.pdf'],
 cmpvn:['Nucléo C.M.P Forte viên (trungtamthuoc)','https://trungtamthuoc.com/nucleo-cmpvien'],
 cmpma:['Mibielli 2025: UTP, CMP, hydroxocobalamin cho đau lưng, phân tích gộp','https://pmc.ncbi.nlm.nih.gov/articles/PMC12245556/'],
 cmprct:['Goldberg 2017: UTP, CMP, hydroxocobalamin so với hydroxocobalamin','https://pmc.ncbi.nlm.nih.gov/articles/PMC5317309'],
 cmpnubes:['NUBES 2020: UTP, CMP, hydroxocobalamin so với vitamin B1, B6, B12','https://pmc.ncbi.nlm.nih.gov/articles/PMC7568635/'],
 mecovn:['Methycobal 500 mcg (trungtamthuoc)','https://trungtamthuoc.com/methycobal-500mcg'],
 mecosr:['Sawangjit 2020: mecobalamin trong bệnh thần kinh ngoại biên','https://journals.sagepub.com/doi/abs/10.1089/acm.2020.0068'],
 mecolbp:['Chiu 2011: mecobalamin tiêm bắp cho đau lưng mạn','https://pubmed.ncbi.nlm.nih.gov/22159928/']});
Object.assign(THUOC,{
 meco:{t:'Mecobalamin (methylcobalamin)',nhom:'Vitamin B12 dạng hoạt tính',cot:'meco',cc:'Coenzym B12, tham gia tổng hợp myelin và dẫn truyền thần kinh.',
  lieu:'Bộ Y tế 2014: 1000–1500 mcg mỗi ngày (bài hội chứng cổ vai cánh tay, trang 152). Bài đau thần kinh tọa có ghi, không nêu liều. Viên 500 mcg: 1 viên × 3 lần mỗi ngày.',tg:'Không nên dùng quá 1 tháng nếu không có hiệu quả.',
  ccd:'Quá mẫn với cobalamin hoặc tá dược. Thai kỳ, cho con bú: nguồn trong nước tự mâu thuẫn, xem tờ hướng dẫn gốc.',tt:'Phân tích gộp 2020 (bệnh thần kinh do đái tháo đường, herpes): không cải thiện điểm đau. Một thử nghiệm nhỏ 60 người, tiêm bắp, đau lưng mạn: có giảm đau. Chưa tìm thấy thử nghiệm riêng cho đau rễ.',
  adrn:'Phản vệ (hiếm).',adrt:'Buồn nôn, tiêu chảy, phát ban.',tuongtac:'Ức chế bơm proton, kháng H2, colchicin, cholestyramin: có thể giảm hấp thu.',ng:['kcb361','mecovn','mecosr','mecolbp']},
 cmp:{t:'Nucléo C.M.P Forte (cytidin monophosphat, uridin)',nhom:'Nucleotid pyrimidin',cot:'cmp',cc:'Tiền chất tổng hợp phospholipid màng tế bào thần kinh và bao myelin, chủ yếu từ dữ liệu thực nghiệm.',
  lieu:'Viên có CMP 5 mg, uridin 3 mg. Người lớn 1 viên × 3 lần mỗi ngày. Nguồn khác ghi 1–2 viên × 2 lần: xem tờ hướng dẫn gốc.',tg:'10 ngày theo nguồn trong nước.',ccd:'Quá mẫn với thành phần thuốc.',
  tt:'Không thấy trong các bài cột sống của phác đồ Bộ Y tế 2014. Thận trọng khi suy gan, suy thận. Có thai, cho con bú: chỉ khi thật cần.',adrn:CDS+'.',adrt:'Nhẹ, chủ yếu tiêu hóa trong thử nghiệm của chế phẩm phối hợp.',tuongtac:'Chưa ghi nhận.',ng:['cmpvn','cmpma','cmprct','cmpnubes']},
 mephe:{t:'Mephenesin',nhom:'Giãn cơ',cot:null,cc:'Giãn cơ tác dụng trung ương.',lieu:'Bộ Y tế 2014 (bài hội chứng cổ vai cánh tay, trang 152): 250 mg, 2–4 lần mỗi ngày.',tg:'Ngắn ngày, khi còn co cứng cơ.',ccd:CDS+'.',tt:CDS+'.',adrn:CDS+'.',adrt:CDS+'.',tuongtac:CDS+'.',ng:['kcb361']}});
{const GHIMECO='Dùng thêm, không thay điều trị chính, không làm chậm chụp phim hay hội chẩn khi có yếu cơ. Hẹn đánh giá lại. Chứng cứ giảm đau rễ còn yếu.',
  GHICMP='Thực hành tại cơ sở, chứng cứ yếu. Phân tích gộp 2025: chênh lệch đau 8,77/100 mm (KTC 95% −3,22 đến 20,76), chưa có ý nghĩa thống kê. NUBES 2020 (đau lưng cấp, hãng tài trợ, không có giả dược): dung nạp tốt hơn vitamin B1-B6-B12. Các thử nghiệm dùng chế phẩm kèm hydroxocobalamin, chưa có thử nghiệm phối hợp với mecobalamin. Dùng thêm, không thay điều trị chính.';
  const C=NHOMTC.C.ds;C.splice(C.findIndex(x=>x[0]==='vitb'),0,['meco','byt','',['kcb361','mecosr']],['cmp','lua','',['cmpma','cmprct','cmpnubes']]);
  for(const g of ['C','C2'])for(const x of NHOMTC[g].ds){if(x[0]==='meco')x[2]='Bộ Y tế 2014 có ghi. '+GHIMECO;if(x[0]==='cmp')x[2]=GHICMP}}
/* thêm ô soát. them(yếu tố, {cột: [mức, ghi, nguồn]}) */
{const them=(k,o)=>{QT[k]=Object.assign(QT[k]||{},o)},ca5=(m,g,ng)=>Object.fromEntries(NS.map(c=>[c,[m,g,ng]]));
  them('tre12',{tram:['d','Chống chỉ định giảm đau cho trẻ dưới 12 tuổi',['dttra','fda17']],cod:['d','Chống chỉ định giảm đau cho trẻ dưới 12 tuổi',['fda17','tylcod']],thio:['d','Chỉ dùng từ 16 tuổi',['emathio3']],melo:['d','Chống chỉ định dưới 16 tuổi',['meloemc']],cele:['d','Không chỉ định cho trẻ em',['celespc']]});
  const amidan='Chống chỉ định sau cắt amidan, nạo VA. Tránh khi béo phì, ngưng thở khi ngủ, bệnh phổi nặng';
  them('tre16',{tram:['tr',amidan,['dttra','fda17']],cod:['tr',amidan,['fda17']],thio:['d','Chỉ dùng từ 16 tuổi',['emathio3']],melo:['d','Chống chỉ định dưới 16 tuổi',['meloemc']],cele:['d','Không chỉ định cho trẻ em',['celespc']]});
  them('tre18',{tram:['tr',amidan,['dttra','fda17']],cod:['tr',amidan,['fda17']],cele:['d','Không chỉ định cho trẻ em',['celespc']]});
  them('t3059',{...ca5('t','Không dùng kéo dài khi mức lọc dưới 60. Theo dõi chức năng thận',['nkf']),gaba:QT.t3059.gaba,cod:QT.t3059.cod});
  /* lợi tiểu, ức chế men chuyển, chẹn beta: tách từ một ô cũ */
  const ha=QT.hapap;delete QT.hapap;const coxha={etori:['t','Giảm tác dụng hạ áp, có thể làm xấu chức năng thận. Bù nước, theo dõi thận',['etorispc']],cele:['t','Giảm tác dụng hạ áp, tăng nguy cơ suy thận cấp. Bù nước, theo dõi thận',['celespc']]};
  QT.ucmc={...ha,...coxha};QT.ltieu={...ha,...coxha};QT.cbeta={...ha};
  QT.boba=ca5('tr','Bộ ba cùng NSAID: nguy cơ tổn thương thận cấp',['nkf','celespc','etorispc']);
  /* chống đông, chống kết tập: tách bốn loại. Chống chỉ định của Dược thư nói về coumarin */
  const cd=QT.chongdong;delete QT.chongdong;const INR='Tăng chảy máu, tăng INR. Theo dõi INR chặt',CM='Tăng nguy cơ chảy máu';
  QT.warf={...cd,cele:['t',INR,['celespc']],etori:['t',INR,['etorispc']],para:['t','2–3 g mỗi ngày làm INR tăng trung bình khoảng 0,7. Theo dõi INR',['zhang11']],cod:['t','Phần paracetamol làm tăng INR. Theo dõi INR',['zhang11']]};
  QT.doac={nsaid:['tr','Dược thư: tăng chảy máu với thuốc chống đông khác',['dtibu']],diclo:['d','Dược thư: chống chỉ định khi đang dùng thuốc chống đông',['dtdic']],melo:cd.melo,cele:['t','Thận trọng, tăng chảy máu',['celespc']],dulo:cd.dulo};
  QT.asa={nsaid:['t','Tăng loét và chảy máu tiêu hóa. Cân nhắc thuốc bảo vệ dạ dày',['dtibu','ng59']],diclo:['t',CM,['dtdic']],melo:['tr','Không khuyên phối hợp NSAID khác. Aspirin liều chống viêm: tránh',['meloemc']],cele:['t','Tăng loét so với dùng celecoxib đơn độc. Không ngừng aspirin',['celespc']],etori:['t','Tăng loét. Không ngừng aspirin',['etorispc']],dulo:['t',CM,['dulo']]};
  QT.clopi={nsaid:['t',CM,['dtibu']],diclo:['t',CM,['dtdic']],melo:['t',CM,['mobic']],cele:['t','Nhóm nguy cơ tiêu hóa cao. Không ngừng thuốc chống kết tập',['celespc']],etori:['t','Không ngừng thuốc chống kết tập',['etorispc']],dulo:['t',CM,['dulo']]};
  them('para',{tram:['t','Dạng tramadol phối hợp có paracetamol: cộng dồn, xác định trần riêng.',['byt361','paraspc']]});
  them('gan',{tram:['t','Thận trọng khi suy gan',['dttra']],cele:['t','Child-Pugh B: bắt đầu nửa liều',['celespc']]});
  them('tramcam',{dulo:['t','Cảnh báo đóng khung về ý nghĩ tự tử',['dulo']],gaba:['t','Có thể tăng ý nghĩ tự tử, theo dõi khí sắc',['pregafda']]});
  them('lc',{dulo:['t','Sàng lọc rối loạn lưỡng cực trước khi dùng, có thể gây hưng cảm',['dulo']]});
  them('dk',{dulo:['t','Thận trọng khi có rối loạn co giật',['dulo']],thio:['t','Có thể gây co giật',['myoril']],gaba:['t','Không ngừng đột ngột, giảm dần ít nhất 1 tuần',['pregafda']]});
  them('laixe',{gaba:['t','Chóng mặt, buồn ngủ, ảnh hưởng lái xe',['pregafda']]});
  them('bu',{gaba:['tr','Nhãn pregabalin: không khuyên cho con bú',['pregafda']],meco:['t','Nguồn trong nước mâu thuẫn, xem tờ hướng dẫn gốc',['mecovn']],cmp:['t','Chỉ khi thật cần',['cmpvn']]});
  for(const y of ['thai1','thai2','thai3'])them(y,{meco:['t','Nguồn trong nước mâu thuẫn, xem tờ hướng dẫn gốc',['mecovn']],cmp:['t','Chỉ khi thật cần',['cmpvn']]});
  for(const y of ['gan','t30'])them(y,{cmp:['t','Thận trọng khi suy gan, suy thận',['cmpvn']]});
  them('cort',{cele:['t','Tăng nguy cơ biến chứng tiêu hóa',['celespc']]});
  them('lithi',{tram:['t','Hội chứng serotonin',['dttra']],dulo:['t','Hội chứng serotonin',['dulo']],cele:['t','Tăng nồng độ lithi',['celespc']],etori:['t','Tăng nồng độ lithi',['etorispc']]});
  them('mtx',{cele:['t','Theo dõi độc tính methotrexat, chức năng thận với ciclosporin',['celespc']],etori:['t','Theo dõi độc tính methotrexat, chức năng thận với ciclosporin',['etorispc']]})}

/* Remediation PHARM-01..08 (27/12/2026). Safety-first screening; not national prescribing approval. */
Object.assign(NG,{
 tramdm:['DailyMed (Mỹ): tramadol, tương tác MAOI','https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a886d551-6b57-4d9d-87f4-e1366385c7fd'],
 codedm:['DailyMed (Mỹ): acetaminophen/codeine, tương tác MAOI','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6980bfc5-15e4-48ec-9346-6f09f8f78900'],
 vnserotonin:['Trung tâm DI & ADR Quốc gia: điểm tin Medsafe 2022 về opioid/serotonin','https://canhgiacduoc.org.vn/CanhGiacDuoc/DiemTin/2251/Medsafe-tang-nguy-co-gap-hoi-chung-serotonin-khi-phoi-hop-opioid-va-thuoc-serotonergic.htm'],
 mhrathai:['MHRA 2023: NSAID toàn thân và thai kỳ (từ 28 tuần chống chỉ định)','https://www.gov.uk/drug-safety-update/non-steroidal-anti-inflammatory-drugs-nsaids-potential-risks-following-prolonged-use-after-20-weeks-of-pregnancy'],
 vnthaicam:['Trung tâm DI & ADR Quốc gia: điểm tin MHRA 2023 về NSAID thai kỳ','https://canhgiacduoc.org.vn/CanhGiacDuoc/DiemTin/2387/MHRA-Nguy-c%C6%A1-ti%E1%BB%81m-%E1%BA%A9n-khi-s%E1%BB%AD-d%E1%BB%A5ng-NSAID-d%C3%A0i-ng%C3%A0y-sau-20-tu%E1%BA%A7n-thai-k%E1%BB%B3.htm'],
 aasld22:['AASLD 2022: đau trên người bệnh xơ gan mất bù','https://pmc.ncbi.nlm.nih.gov/articles/PMC9942270/'],
 emapiro:['EMA 2007: giới hạn chỉ định piroxicam toàn thân','https://www.ema.europa.eu/en/medicines/human/referrals/piroxicam']});
NG.beers23=['AGS Beers 2023, Bảng 2 và 5 (khuyến cáo Mỹ; cần áp dụng theo cá thể)','https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/'];
QT.thai28={...QT.thai2,...Object.fromEntries(NS.map(c=>[c,['d','MHRA chống chỉ định NSAID toàn thân từ tuần 28; FDA tránh từ tuần 30. App dùng ngưỡng thận trọng, không tự ngừng aspirin liều thấp theo chỉ định sản khoa; cần đối chiếu nhãn Việt Nam.',['mhrathai','fdathai','vnthaicam']]]))};
for(const c of NS)QT.thai3[c]=['d','NSAID toàn thân: MHRA chống chỉ định từ tuần 28, FDA tránh từ tuần 30; không tự ngừng aspirin liều thấp theo chỉ định sản khoa. Xác minh nhãn Việt Nam.',['mhrathai','fdathai','vnthaicam']];
QT.thai2.piro=['tr','NSAID toàn thân từ tuần 20: tránh trừ khi thật cần; MHRA cấm từ tuần 28. EMA không khuyên piroxicam cho đau cấp.',['mhrathai','emapiro']];
for(const k of ['asa','clopi'])QT[k].diclo=['d','Bản tóm lược Dược thư VN 2022 ghi chống chỉ định cùng thuốc chống kết tập; nhãn từng chế phẩm có thể khác. Không tự ngừng thuốc chống kết tập; cần dược sĩ xác minh nhãn.',['dtdic']];
QT.gan.para=['t','Bệnh gan: xác định mức độ và giới hạn riêng; nếu xơ gan, AASLD nêu tối đa 2 g/ngày tổng mọi chế phẩm, không áp dụng trần liều chung.',['aasld22','paraspc']];
QT.gan.cod=['tr','Chứa paracetamol và opioid; nếu xơ gan, AASLD khuyên tránh opioid khi có thể, giới hạn paracetamol tổng 2 g/ngày. Đối chiếu nhãn VN.',['aasld22','tylcod']];
QT.gc.para=['tr','Suy gan nặng cần xác minh nhãn, hội chẩn; ở xơ gan giới hạn tham khảo AASLD là 2 g/ngày tổng mọi chế phẩm, không phải liều mặc định.',['aasld22','paraspc']];
QT.gc.cod=['tr','Không gợi ý phối hợp opioid/paracetamol khi suy gan nặng; xác minh nhãn và hội chẩn, không áp dụng trần liều chung. Xơ gan: tổng paracetamol tối đa 2 g/ngày theo AASLD.',['aasld22','tylcod']];
QT.para.para=['t','Cộng dồn paracetamol từ mọi chế phẩm, kiểm tra trần liều riêng theo cân nặng, gan, rượu, dinh dưỡng và nhãn; không lấy 4 g làm trần chung.',['paraspc','aasld22']];
QT.para.cod=['t','Cộng dồn paracetamol từ mọi chế phẩm, xác định trần liều riêng; xơ gan không quá 2 g/ngày theo AASLD.',['tylcod','aasld22']];
QT.para.tram=['t','Nếu phối hợp paracetamol phải cộng dồn mọi chế phẩm, xác định trần riêng; xơ gan không quá 2 g/ngày theo AASLD.',['paraspc','aasld22']];
/* Rule-specific piroxicam risk, do not borrow contraindications specific to ibuprofen. */
for(const k of ['loet','tsloet','warf','doac','nsaid'])QT[k].piro=['d','Giới hạn EMA của piroxicam toàn thân. Đối chiếu nhãn Việt Nam.',['emapiro']];
for(const k of ['asa','clopi','cort','ssri','gia','t3059','gan','suytim','tha','ucmc','ltieu','boba'])QT[k].piro=['tr','Nguy cơ tiêu hóa, tim mạch, thận theo nhóm; nhãn Việt Nam chưa xác minh. Không dùng piroxicam theo danh mục này khi chưa đối chiếu.',['emapiro','ng59']];
for(const k of ['t30','gc','hen'])QT[k].piro=['tr','Nguy cơ cao / ngoài phạm vi kiểm tra nhãn; không gợi ý piroxicam trước khi hội chẩn.',['emapiro','ng59']];
QT.benzoDang={gaba:['tr','Gabapentinoid + benzodiazepine: tăng an thần, suy hô hấp. Ưu tiên tránh phối hợp nếu có lựa chọn khác, nhất là ≥65 tuổi, bệnh phổi/suy hô hấp hoặc thêm thuốc ức chế TKTW; nếu cần phải có đánh giá nguy cơ, chỉnh liều và theo dõi chuyên khoa. Không tự ngừng thuốc đang dùng (FDA 2019).',['fdagaba']],tram:['tr','Nguy cơ suy hô hấp và quá liều; tránh nếu có lựa chọn thay thế.',['beers23','ultram']],cod:['tr','Nguy cơ suy hô hấp và quá liều; tránh nếu có lựa chọn thay thế.',['beers23','tylcod']]};
QT.gabaDang={gaba:['tr','Đã dùng gabapentinoid: tránh trùng hoạt chất/nhóm, đánh giá phối hợp và nguy cơ suy hô hấp.',['fdagaba']],tram:['tr','Opioid + gabapentinoid tăng suy hô hấp; đặc biệt ở người cao tuổi, tránh trừ ngoại lệ do chuyên gia quản lý.',['beers23','fdagaba']],cod:['tr','Opioid + gabapentinoid tăng suy hô hấp; đặc biệt ở người cao tuổi, tránh trừ ngoại lệ do chuyên gia quản lý.',['beers23','fdagaba']]};
QT.opioidDang={tram:['tr','Cộng tác dụng opioid và suy hô hấp; xác minh trùng thuốc.',['ultram']],cod:['tr','Cộng tác dụng opioid và suy hô hấp; xác minh trùng thuốc.',['tylcod']],gaba:['tr','Opioid + gabapentinoid: tránh ở người cao tuổi trừ ngoại lệ có theo dõi chuyên khoa; tăng nguy cơ suy hô hấp.',['beers23','fdagaba']]};
/* Put competing-source warnings on the collapsed summary, rather than hiding them in details. */
for(const G of Object.values(NHOMTC))for(const x of G.ds)if(x[0]==='piro'){x[1]='kdung';x[2]='EMA: không dùng toàn thân cho đau cấp; không đầu tay và chỉ một số bệnh khớp mạn. BYT 2014 có đề cập; chưa xác minh nhãn Việt Nam, không gợi ý dùng trong app.';x[3]=[...new Set([...x[3],'emapiro'])]}
for(const x of NHOMTC.B.ds)if(['tram','cod'].includes(x[0])){x[1]='khong';x[2]='NICE: không dùng opioid cho đau thắt lưng mạn; WHO 2023: không dùng thường quy cho đau lưng mạn nguyên phát. BYT 2014 có liệt kê. Đang dùng: đánh giá lại lợi ích/nguy cơ và kế hoạch giảm dần cùng bác sĩ, không tự ngừng đột ngột.';x[3]=[...new Set([...x[3],'ng59','who23'])]}
THUOC.ibu.ng.push('mhrathai','vnthaicam');THUOC.melo.ng.push('mhrathai','vnthaicam');THUOC.para.ng.push('aasld22');THUOC.cod.ng.push('aasld22','codedm');THUOC.tram.ng.push('tramdm','vnserotonin');

/* R2 – bổ sung nguồn và nhắc đánh giá paracetamol theo đặc điểm riêng; không tính liều. */
NG.nhspara=['NHS: paracetamol ở người lớn, cân nặng thấp và tổng từ nhiều chế phẩm','https://www.nhs.uk/medicines/paracetamol-for-adults/'];
for(const ma of ['para','cod','tram'])THUOC[ma].ng.push('nhspara');
