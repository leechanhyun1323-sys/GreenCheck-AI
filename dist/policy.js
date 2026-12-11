export const options = {
  window: {name:'창호', short:'창호', code:'WD', icon:'window', description:'창가 외풍과 교체 이력', detail:'바람이 느껴지는 위치와 최근 공사 이력을 함께 확인합니다. 교체를 받았다면 당시 시공 내역도 상담에 가져가세요.'},
  insulation: {name:'외벽·지붕 단열', short:'단열', code:'IN', icon:'insulation', description:'불편한 층과 벽면 위치', detail:'더운 층이나 한기가 느껴지는 벽면을 기록합니다. 현장에서는 기존 단열 구성과 일사, 환기, 냉난방 상태를 함께 확인합니다.'},
  roof: {name:'옥상 태양광', short:'옥상 태양광', code:'PV', icon:'roof', description:'옥상 이용과 가림 자료', detail:'옥상 전경과 주변 건물의 위치를 확인할 수 있는 자료를 준비합니다. 실제 설치 검토에는 방수, 구조, 실측 면적과 연간 음영 확인이 필요합니다.'},
  bipv: {name:'건물일체형 태양광', short:'BIPV', code:'BI', icon:'facade', description:'외장 교체 계획과 방위', detail:'발전 기능을 가진 외장재를 쓰는 방안입니다. 외장 개선 계획이 있다면 적용할 벽면의 방향과 입면도를 함께 검토할 수 있습니다.'}
};
export const sources = [
  {id:'D1', title:'민간건축물 그린리모델링 사업 안내', org:'그린리모델링창조센터', url:'https://greenremodeling.or.kr/n1/support/sup1000.asp', note:'검토할 기술과 사업 절차의 배경 자료. 개별 건물의 지원 자격은 담당 기관에서 확인합니다.'},
  {id:'D2', title:'건물일체형 태양광(BIPV) KS 개정 설명', org:'국가기술표준원', url:'https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/166366/view', note:'발전과 건축자재 기능을 겸하는 BIPV의 정의를 확인할 수 있습니다.'},
  {id:'D3', title:'건축HUB 건축물대장정보 서비스', org:'국토교통부 · 공공데이터포털', url:'https://www.data.go.kr/data/15134735/openapi.do', note:'표제부·층별개요 등 공식 자료의 범위를 안내합니다. 이 서비스에 입력하는 대장 연도는 사용자가 직접 옮긴 값입니다.'},
  {id:'D4', title:'2026년 민간건축물 이자지원 변경공고', org:'그린리모델링창조센터', url:'https://www.greenremodeling.or.kr/n1/board/boardView.asp?bid=notice&nSeq=5803', note:'공고 사례입니다. 상담 시점의 최신 공고, 접수 여부와 적용 조건을 별도로 확인하세요.'}
];
export const statusNames={first:'우선 상담',conditional:'조건부 검토',more:'추가정보 필요',hold:'검토 보류'};
export const phaseNames={ASK:'정보 보완',REPORT:'상담 준비서',REPORT_LIMITED:'자료 보완이 남은 준비서',HANDOFF:'현장·자료 확인 우선'};
export const regionNames=['서울','부산','대구','인천','광주','대전','울산','세종','경기','강원','충북','충남','전북','전남','경북','경남','제주'];
export const uses=['근린생활시설','다세대·다가구주택','소규모 업무시설','그 밖의 용도'];
export const symptoms={draft:'창가 외풍',hot:'최상층 더위',wall:'외벽 주변 한기'};
export const facts={
  recent:{title:'최근 창호를 교체했나요?',yes:'최근 교체함',no:'교체하지 않음',reason:'교체 이력에 따라 먼저 상담할 내용이 달라집니다.'},
  roofView:{title:'옥상 전체를 볼 수 있는 사진이나 도면이 있나요?',yes:'확인 가능한 자료 있음',no:'자료 없음',reason:'옥상 이용 공간과 설비 배치를 파악할 자료가 필요합니다.'},
  shading:{title:'옥상 주변의 가림 요소를 확인할 자료가 있나요?',yes:'주변 자료 있음',no:'자료 없음',reason:'주변 건물과 설비 위치는 태양광 상담의 출발점입니다.'},
  renewal:{title:'외장재를 교체할 계획이 있나요?',yes:'교체 계획 있음',no:'현재 계획 없음',reason:'외장 공사를 계획할 때 건물일체형 태양광을 함께 검토할 수 있습니다.'},
  direction:{title:'적용할 외벽의 방향을 알고 있나요?',yes:'방향 확인함',no:'방향 미확인',reason:'외장 교체 후보 면의 방향을 상담 자료에 남깁니다.'}
};
export const coreQuestions={
  region:{title:'건물이 있는 시·도를 알려주세요.',reason:'지역을 기준으로 상담 준비서를 작성합니다.'},
  use:{title:'건물의 주된 용도는 무엇인가요?',reason:'건물의 이용 상황을 상담자에게 전달합니다.'},
  year:{title:'사용승인연도는 언제인가요?',reason:'사용승인연도를 모르면 건축물대장 표제부에서 확인할 수 있습니다.'},
  floors:{title:'지상 몇 층 건물인가요?',reason:'최상층과 외벽에 관한 질문의 기준이 됩니다.'},
  conflict:{title:'서로 다른 두 연도 중 어떤 값을 확인했나요?',reason:'두 기록과 사용자가 확인한 값을 모두 준비서에 남깁니다.'}
};
export function blank(){
  return {region:'', use:'', year:null, floors:null, docYear:null, resolution:'', notes:'', symptoms:[], selected:Object.keys(options), safety:false, facts:{}, photos:{}, demo:false};
}
export function sample(){
  return {...blank(),region:'대구',use:'근린생활시설',year:1998,floors:4,notes:'창가에서 바람이 들어오고 여름에는 꼭대기층이 더워요.',symptoms:['draft','hot'],facts:{roofView:'yes',renewal:'no'},demo:true};
}
export function resolvedYear(d){
  return d.resolution==='document'&&d.docYear?d.docYear:d.year;
}
export function factValue(d,k){
  if(k==='roofView'&&d.photos.roof?.quality==='usable'&&d.photos.roof?.observation==='visible')return 'yes';
  return d.facts[k]||'';
}
export function findings(d){
  const needs=[],missing=[];
  if(d.year&&d.docYear&&d.year!==d.docYear&&!['user','document'].includes(d.resolution))missing.push('conflict');
  for(const k of ['region','use','year','floors'])if(!d[k])missing.push(k);
  const has=k=>d.selected.includes(k),val=k=>factValue(d,k);
  if(has('window')&&!['yes','no'].includes(val('recent')))needs.push('recent');
  if(has('roof'))for(const k of ['roofView','shading'])if(val(k)!=='yes')needs.push(k);
  if(has('bipv')){
    if(!['yes','no'].includes(val('renewal')))needs.push('renewal');
    if(val('renewal')==='yes'&&val('direction')!=='yes')needs.push('direction');
  }
  return {missing,needs};
}
export function evidence(d){
  const record={},suffix=d.demo?'가상 사례 입력':'사용자 진술';
  const add=(id,type,value)=>{record[id]={id,type,value};};
  add('U1',suffix,[d.region,d.use,d.year&&`${d.year}년`,d.floors&&`지상 ${d.floors}층`].filter(Boolean).join(' · ')||'기본정보 보완 중');
  add('U2',suffix,d.symptoms.map(s=>symptoms[s]).filter(Boolean).join(' · ')||'선택한 불편 없음');
  add('U3',suffix,d.selected.map(k=>options[k].short).join(' · '));
  if(d.safety)add('U4',suffix,'외장재 탈락 또는 낙하 제보');
  if(d.docYear)add('U5',d.demo?'가상 대장 전사값':'사용자 전사 · 대장 연도',`${d.docYear}년${d.resolution?' · 채택한 연도 '+resolvedYear(d)+'년':''}`);
  for(const [k,f] of Object.entries(facts)){
    const v=d.facts[k];if(v)add('Q-'+k,suffix,`${f.title} ${v==='yes'?f.yes:v==='no'?f.no:'현재 모름'}`);
  }
  for(const [k,p] of Object.entries(d.photos)){
    add('P-'+k,'기기 내 이미지 측정',`${p.name} · ${p.width}×${p.height}px · ${p.summary}${p.observationLabel?' · 사용자 표시: '+p.observationLabel:''}`);
  }
  for(const s of sources)add(s.id,'공식 참고자료',s.title);
  return record;
}
function recommendations(d){
  const list=[],val=k=>factValue(d,k),has=k=>d.symptoms.includes(k);
  function row(key,status,reason,unknown,task,ask,ids){list.push({key,status,reason,unknown,task,ask,ids});}
  for(const k of d.selected){
    if(k==='window'){
      const recent=val('recent'),flags=['U2','U3',...(d.facts.recent?['Q-recent']:[])];
      if(has('draft')&&recent==='no')row(k,'first','창가 외풍이 있고 최근 창호를 교체하지 않았다고 답했습니다.','외풍 유입 부위, 제품 사양과 시공 상태','바람이 느껴지는 위치와 계절을 기록하고 창틀·접합부 사진을 준비하세요.','어디로 바람이 들어오며, 기밀 보완과 창호 교체 중 무엇을 먼저 검토할까요?',flags);
      else if(recent==='yes')row(k,'conditional','최근 교체 이력이 있어 기존 창의 틈새와 시공 상태를 먼저 살펴볼 수 있습니다.','교체 범위, 접합부 상태와 잔여 불편','교체 시점과 시공 내역을 챙기고 불편이 남은 위치를 표시하세요.','최근 교체한 부분의 틈새나 마감 상태를 먼저 점검할 수 있을까요?',flags);
      else row(k,'more','창호 상담의 순서를 정하려면 불편 위치와 보수 이력이 필요합니다.','창호 교체 기록과 외풍 발생 여부','창틀 사진과 최근 공사 내역을 확인하세요.','창호의 어느 부위를 먼저 확인하면 좋을까요?',flags);
    }else if(k==='insulation'){
      const parts=[has('hot')?'최상층 더위':'',has('wall')?'외벽 주변 한기':''].filter(Boolean);
      row(k,parts.length?'conditional':'more',parts.length?`${parts.join('와 ')}를 기록해 해당 부위의 단열 상태를 상담할 수 있습니다.`:'불편이 생기는 층과 벽면 위치를 더 확인해야 합니다.','단열 구성, 일사·환기·냉난방의 영향','불편한 층, 시간대와 계절을 적고 도면이나 보수 내역을 준비하세요.','지붕과 외벽 중 어느 부위를 살펴보고, 다른 원인을 어떻게 구분할까요?',['U2','U3','D1']);
    }else if(k==='roof'){
      const ready=val('roofView')==='yes'&&val('shading')==='yes',photo=d.photos.roof?.quality==='usable'&&d.photos.roof?.observation==='visible';
      row(k,ready?'conditional':'more',ready?'옥상 전경과 주변 가림을 확인할 자료가 있다고 기록했습니다.':'옥상 전경 또는 주변 건물의 가림을 볼 수 있는 자료가 부족합니다.','구조·방수 상태, 실측 면적, 연간 음영과 전기 연결','보유한 옥상 자료와 방수 보수 이력을 전문가에게 전달하세요.','옥상 보수 일정과 태양광의 구조·방수·음영 검토 순서는 어떻게 잡을까요?',['U3',...(photo?['P-roof']:d.facts.roofView?['Q-roofView']:[]),...(d.facts.shading?['Q-shading']:[])]);
    }else if(k==='bipv'){
      const plan=val('renewal'),dir=val('direction'),ready=plan==='yes'&&dir==='yes';
      row(k,ready?'conditional':plan==='no'?'hold':'more',ready?'외장 교체 계획과 적용 면의 방향이 확인되어 함께 상담할 수 있습니다.':plan==='no'?'현재 외장 교체 계획이 없어 다음 외장 공사 계획 때 다시 검토합니다.':'외장 교체 계획과 후보 면의 방향을 확인해야 합니다.','외장재 요구 성능, 적용 면 상세와 발전 조건',plan==='no'?'외장 공사 일정이 생기면 계획서와 입면도를 준비하세요.':'외장 공사 범위와 후보 면 방향이 표시된 입면도를 준비하세요.','외장재를 바꿀 시점에 일체형 태양광을 함께 검토할 수 있을까요?',['U3','D2',...(d.facts.renewal?['Q-renewal']:[]),...(d.facts.direction?['Q-direction']:[])]);
    }
  }
  const rank={first:0,conditional:1,more:2,hold:3};return list.sort((a,b)=>rank[a.status]-rank[b.status]);
}
export function infer(d,round=0,asked=[]){
  const result={action:'',reason:'',questions:[],unresolved:[],rows:[],records:evidence(d),expenses:null,savings:null,payback:null,installation:null};
  if(d.safety)return {...result,action:'HANDOFF',reason:'외장재 탈락 제보가 있어 현장 전문가 확인을 우선합니다.'};
  const {missing,needs}=findings(d);
  const remaining=(missing.length?missing:needs).filter(k=>!asked.includes(k)).filter(k=>!facts[k]||!['no','unknown'].includes(factValue(d,k))||k==='recent'||k==='renewal');
  if(round<2&&remaining.length)return {...result,action:'ASK',reason:missing.length?'건물 기본정보를 확인하면 자료가 섞이는 일을 줄일 수 있습니다.':'상담 순서를 바꿀 수 있는 정보부터 확인합니다.',questions:remaining.slice(0,3),unresolved:[...missing,...needs]};
  if(missing.length)return {...result,action:'HANDOFF',reason:'기본정보의 누락 또는 연도 차이를 확인한 뒤 상담 준비를 계속하세요.',unresolved:missing};
  const rows=recommendations(d),action=needs.length?'REPORT_LIMITED':'REPORT';
  for(const row of rows)if(!row.ids.length||row.ids.some(id=>!result.records[id])||!statusNames[row.status])throw new Error('검토 근거 연결을 확인해 주세요.');
  return {...result,action,rows,unresolved:needs,reason:needs.length?'확인할 수 있는 범위로 작성했습니다. 부족한 자료는 준비서에 남겼습니다.':'입력 근거와 항목별 다음 행동을 확인했습니다.'};
}
export function statusChanges(before,after){
 const map=new Map(before.map(r=>[r.key,r]));return after.filter(r=>map.has(r.key)&&map.get(r.key).status!==r.status).map(r=>({key:r.key,from:map.get(r.key).status,to:r.status}));
}
export function snapshotRows(d){return !d.safety&&!findings(d).missing.length?recommendations(d):[];}

