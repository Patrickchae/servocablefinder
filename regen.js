(() => {
 'use strict';
 const $=id=>document.getElementById(id), db=window.SEJU_REGEN;
 const fmt=(v,u)=>v==null?'—':`${v} ${u}`;
 function render(id,out){
  const host=$(out),model=$(id).value,r=db[model];
  host.replaceChildren();
  const el=(tag,text,parent=host,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e;};
  el('h2','회생저항 사양'); if(!model){el('p','드라이브 모델을 선택하십시오.',host,'note');return;} el('p',model,host,'note');
  if(!r){el('p','공식 사양 미등록 — 해당 모델 매뉴얼 확인 필요.',host,'warn');return;}
  const [ohm,w,pa,min]=r.row;
  const grid=el('div','',host,'results');
  const a=el('div','',grid,'res'),b=el('div','',grid,'res');
  el('h3','내부 회생저항',a);el('div',ohm==null?'미내장':`${ohm} Ω / ${w} W`,a,'pn');el('p',`허용 평균 회생전력: ${fmt(pa,'W')}`,a,'meta');
  el('h3','외부 회생저항',b);el('div',min==null?"최소 허용 저항: 제조사 확인 필요":`최소 허용 저항 ${min} Ω`,b,'pn');
  el('p','제조사 고정 추천 Ω / W: 미지정 (운전조건에 따라 선정)',b,'meta');
  if(r.series==='B2'&&ohm!=null)el('p',`매뉴얼 권장 저항값: 내장 저항과 동일한 ${ohm} Ω. 외부 정격 W는 개별 선정.`,b,'meta');
  if(r.series==='A2'||r.series==='B2'){
    const options=[['BR400W040',40,400],['BR1K0W020',20,1000]].filter(x=>x[1]>=min&&(ohm==null||x[1]>=ohm));
    el('p','제조사 부품 예시 (해당 드라이브의 확정 추천 품번 아님): '+(options.length?options.map(x=>`${x[0]} (${x[1]} Ω / ${x[2]} W)`).join(', '):'조건에 맞는 등록 예시 없음'),b,'meta');
  }else el('p','제조사 추천 품번: 해당 자료에서 미확인',b,'meta');
  const table=el('table','');
  for(const [k,v] of [['외부 연결 단자',r.terminal],['설정 파라미터',r.param],['출처',r.source[0]]]){const tr=el('tr','',table);el('th',k,tr);el('td',v,tr);}
  if(r.source[1]){const link=el('a','공식 매뉴얼 열기');link.href=r.source[1];link.target='_blank';link.rel='noopener noreferrer';}
  if(r.note)el('p',r.note,host,'note');
  el('p','※ 최소 허용 저항은 추천 저항이 아닙니다. 정격전력과 실제 처리전력을 구분하십시오. 전원 차단 및 DC BUS 방전 확인 후 해당 모델 배선도에 따라 설치하십시오. 외부 저항의 열·펄스 정격 및 보호장치 확인 필요.',host,'note');
 }
 function update(){render('drive','deltaRegen');render('ivDrive','ivRegen');}
 document.addEventListener('change',e=>{if(['drive','ds','deltaVoltage','ivDrive','ivSeries','ivVoltage','brand'].includes(e.target.id))update();});
 update();
})();
