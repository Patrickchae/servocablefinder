/* Manufacturer table transcription. Rows: internal ohm, rated W, processing W, minimum external ohm. null = not fitted. */
window.SEJU_REGEN = (()=>{
 const data=Object.create(null);
 const codes=['0121','0221','0421','0721','1021','1521','2023','3023'];
 const a3=[[null,null,null,60],[null,null,null,60],[100,40,20,60],[100,40,20,60],[100,40,20,30],[100,40,20,30],[20,80,40,15],[20,80,40,15]];
 const tables={A2:[[null,null,null,30],[null,null,null,30],[40,40,20,30],[40,60,30,20],[40,60,30,20],[40,60,30,20],[20,100,50,10],[20,100,50,10]],B2:[[null,null,null,60],[null,null,null,60],[100,60,30,60],[100,60,30,60],[40,60,30,30],[40,60,30,30],[20,100,50,15],[20,100,50,15]],A3:a3,B3:a3};
 const sources={A2:['ASDA-A2 User Manual (2024-01-11), §2.8, pp.2-12–2-14; options pp.2-19–2-21','https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-A2_UM_EN_20240111.pdf#page=51'],B2:['ASDA-B2 User Manual (2023-04-21), §2.8, pp.2-15–2-16; options pp.2-19–2-21','https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-B2_UM_EN_20230421.pdf#page=36'],A3:['ASDA-A3 한글 매뉴얼 (사용자 첨부), §2.8, pp.2-22–2-23 (PDF 59–60쪽)',null],B3:['ASDA-B3 User Manual (2025-01-08, 사용자 첨부), §2.8, pp.2-22–2-24 (PDF 65–67쪽)',null]};
 for(const [s,rows] of Object.entries(tables)) codes.forEach((c,i)=>{data[`ASD-${s}-${c}`]={row:rows[i],source:sources[s],terminal:s==='A3'?'P3–C (P3–D 개방)':'P(+)–C (P(+)–D 개방)',param:s==='A2'||s==='B2'?'P1-52: 저항값(Ω), P1-53: 정격전력(W)':'P1.052: 저항값(Ω), P1.053: 정격전력(W)',series:s};});

 // High power: official English manual tables (separate voltage classes).
 const a3HighSource=['ASDA-A3 User Manual (2024-01-24), §2.8 p.2-27 (PDF 74); wiring §1.4.5 / §3.1','https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-A3_UM_EN_20240124.pdf#page=74'];
 const b3HighSource=['ASDA-B3 User Manual (2025-01-08), §2.8 pp.2-22–2-24 (PDF 65–67)','https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-B3_UM_EN_20250108.pdf#page=65'];
 const a3High={
  '3023':[20,80,40,15],'4523':[20,100,30,10],'5523':[null,null,null,8],'7523':[null,null,null,8],'1B23':[null,null,null,6],'1F23':[null,null,null,5],
  '3043':[null,null,null,30],'4543':[null,null,null,25],'5543':[null,null,null,25],'6543':[null,null,null,null],'7543':[null,null,null,15],'1B43':[null,null,null,15],'1F43':[null,null,null,15]
 };
 const b3High={'3023':[20,80,40,15],'3043':[50,80,40,40],'4043':[35,100,50,35],'4543':[35,100,50,35],'5543':[35,100,50,25],'7543':[35,100,50,25],'8043':[35,100,50,25]};
 for(const [series,rows,source] of [['A3',a3High,a3HighSource],['B3',b3High,b3HighSource]]) for(const [code,row] of Object.entries(rows)){
  const special=code==='6543';
  data['ASD-'+series+'-'+code]={series,row,source:special?['ASDA-A3 catalog (2025-02-24) pp.27,31; 6.5 kW 사양, 코드 65 / 43. 최소 저항은 영문 UM 2024-01-24 p.2-27에 미기재.',null]:source,
  terminal:special?'개별 모델 공식 결선도 확인 필요':series==='A3'?'P3–C (P3–D 개방)':'P(+)–C (P(+)–D 개방)',
  param:'P1.052: 저항값(Ω), P1.053: 정격전력(W)',
  note:special?'6.5 kW는 카탈로그 표기 기준입니다. 정확한 주문 가능 모델 및 최소 허용 저항은 제조사 확인 전 외부 저항을 연결하지 마십시오.':row[0]==null?'내장 저항 없음. 필요한 외부 저항은 최소 허용값 및 적용 조건을 확인하여 별도 선정.':undefined};
 }

 const sv={S1R6:[null,null,null,40],S2R8:[null,null,null,40],S5R5:[50,50,40,40],S7R6:[25,80,64,20],S012:[25,80,64,15],S018:[20,100,80,20],S022:[20,100,80,20],S027:[20,100,80,20],T3R5:[100,80,64,80],T5R4:[100,80,64,60],T8R4:[50,80,64,45],T012:[50,80,64,40],T017:[35,100,80,35],T021:[35,100,80,25],T026:[35,100,80,25]};
 for(const p of ['P','N']) for(const [c,row] of Object.entries(sv)) data[`SV670${p}${c}I-FS-INT`]={row,series:'SV670',source:['SV670P-INT Selection Guide EN A00, §6.5, Table 6-16 p.168; 관련 파라미터 §6.5','https://portal-file.inovance.com/owfile/ProdDoc/SC/PS00021342_PDF_EN/A00/SV670P-INT%20Series%20Servo%20Drive%20Selection%20Guide-EN-A00.PDF#page=169'],terminal:'P(+)–C (P(+)–D 점퍼 제거, 해당 단자 존재 시)',param:'H02.21 최소 저항(읽기 전용); H02.22/23 내장 W/Ω(읽기 전용); H02.25 저항 종류(1 자연냉각 / 2 강제냉각); H02.26 외부 W; H02.27 외부 Ω',note:'P/N 공통 표준 사양. FS 옵션 및 H02.21 실제값 확인. S1R6/S2R8 내장 저항 주문 옵션 별도.'};
 return Object.freeze(data);
})();
