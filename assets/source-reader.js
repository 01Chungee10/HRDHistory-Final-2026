/* Source reading mode. Private materials are loaded from the user's file or embedded in an offline copy.
   No network requests, server persistence, or browser storage for imported source materials. */
(function(){
"use strict";
const W=["01","09","10","12","13","14"];
const TITLES={
 "01":"역사연구 및 APA", "09":"직업의 역사 · 자격제도의 역사",
 "10":"산업인력개발 매체의 역사 · 이러닝의 역사",
 "12":"CoP의 역사 · 기업 인재상의 역사", "13":"고교단계 직업교육 · 직업교육 관련 학술단체",
 "14":"외국 자격제도 · 외국 직업교육훈련의 역사"
};
const KINDS={professor:"교수 강의안",presentation:"발표자료",transcript:"수업 전사",summary:"통합 정리"};
const CATALOG={
"01":[["역사란 무엇인가?","역사연구 · p.2","사실로서의 역사 vs. 기록으로서의 역사 / 가치관의 반영"],["역사를 연구하는 목적은 무엇인가?","p.3","현재 이해·미래 전망·사고력·비판력"],["무엇의 역사를 분석할 것인가?","p.4","연구주제 선정과 자료획득 가능성"],["언제를 분석할 것인가?","p.5","결정적 사건·의미 있는 시대구분"],["어떤 자료를 분석할 것인가?","p.6","문헌·사람·사진·영상"],["어떻게 분석할 것인가?","p.7","사실 vs. 진실"],["어떻게 진실에 보다 다가갈 것인가?","p.10","원자료·다각적인 자료(Triangulation)·복수의 분석자·검증"]],
"09":[["직업이란?","직업의 역사 · p.1","직분, 소명, 소득, 전문성"],["직업의 종류는?","p.1","직능수준·직능유형·매트릭스 분류"],["직업은 변화하는가?","p.1","탄생 → 성장 → 쇠퇴"],["직업 세계는 어떻게 변해왔는가?","p.1","제조업·서비스업, 직무 변화·융합·분화"],["자격제도란 무엇인가?","자격제도의 역사 · p.2","국가자격·민간자격, 지식·기술·태도"],["자격제도는 어떻게 변화되어 왔는가?","p.2","검정 주체, 등급·종목·입직/경력개발형, SC·NCS"],["생각해 볼 사항","p.2","국가간 상호 인정·학력자격/직업자격 연계·유효기간"]],
"10":[["산업인력개발 매체란 무엇인가?","매체의 역사 · p.1","text, audio, visuals, video, manipulatives, people"],["산업인력개발과 관련된 매체는 어떻게 발전되어 왔는가?","p.1","시각교육 → 시청각교육 → 시청각커뮤니케이션 → 교수공학 → 교육공학"],["생각해볼 문제","p.1","효과·비용·접근성·소통"],["이러닝이란 무엇인가?","이러닝의 역사 · p.2","electronic, expanding opportunities, expanding experience"],["이러닝은 어떻게 발전되어 왔는가?","p.2","컴퓨터·온라인 강의·LMS·가상 환경·접근 도구"],["국내 산업인력개발에서 이러닝은 어떻게 발전되어 왔는가?","p.2","CD타이틀·동영상·LMS/LCMS·M-러닝"],["생각해 볼 문제","p.2","이러닝의 효과·자기주도성·학습양식·학습의 질"]],
"12":[["CoP란 무엇인가?","CoP의 역사 · p.1","합치된 목적·상호 참여·공유된 레퍼토리"],["CoP에 대한 관심은 왜 증대되었는가?","p.1","변화·국제화·지식 변화 속도·지식 소유의 한계·공동체"],["CoP는 어떻게 발전되어 왔는가?","p.1","도제제도·조직학습·지식경영·CoP·CoI·OCoP/VCoP·NoP"],["인재란 무엇인가?","기업 인재상의 역사 · p.2","재주·talent·경쟁력·통찰력"],["인재상의 변화를 추론할 수 있는 방법은 무엇인가?","p.2","채용 방법·인사고과·HRD·CEO의 철학"],["국내 기업 인재상은 일반적으로 어떻게 변화해 왔는가?","p.2","인성 + 전문성 + 창의성 (+ Global)"]],
"13":[["고등학교의 유형","고교단계 직업교육의 역사 · p.1","일반고·특수목적고·특성화고·자율고"],["특성화고등학교 명칭의 변화","p.1","상공학교·실업고·실업계고·특성화고·전문계고·마이스터고"],["특성화고등학교 교육의 변화 방향","p.1","학과: 세분 vs. 통합 / 학교: 다양 vs. 특화 / 교육과정: 이론 vs. 실습, 전문 vs. 보통"],["직업교육 관련 학술단체의 역사","p.2","학회 설립·학술지·개칭의 구분"]],
"14":[["우리나라의 자격제도는 무엇을 벤치마킹하였을까?","외국 자격제도의 역사 · p.1","일본의 국가자격·공적자격·민간자격"],["외국 자격제도는 어떠한 양상으로 변화해 왔는가?","p.1","영국 자유시장 모형·프랑스 국가규제적 모형·독일 사회합의적 모형"],["생각해 볼 사항","p.1","정부 주도 vs. 산업계 주도 / EQF·RMQF"],["외국의 직업교육훈련은 어떠한 방향으로 변화하여 왔는가?","외국 직업교육훈련의 역사 · p.2","도제·학교 / 방법·장소·주체의 통합 / 특정 → 범용"],["외국 직업교육훈련의 일반적인 동향은 어떠한가?","p.2","종국교육·보통교육과 직업교육 연계·중등/고등 연계·성인 훈련"],["외국 직업교육훈련의 국가별 동향은 어떠한가?","p.2","미국·일본·독일·스웨덴"]]
};
const PRESENT={
"01":[],
"09":[["자격제도의 역사","최종 발표자료","한국 자격제도의 변천·운영 및 성과"],["직업의 역사","eTL 최종 수정본","직업의 개념·형성과 산업화·과업 변화"]],
"10":[["산업교육매체의 변천과 활용","미국 산업안전교육 사례","매체와 교수학습의 관계"],["이러닝의 역사","수정 발표자료","이러닝의 개념과 전개"]],
"12":[["CoP의 역사","최종 수정본","CoP의 개념·이론·사례"],["인재상의 역사","최종 발표자료","기업·국가 인재상의 변천"]],
"13":[["고교 직업교육의 역사","국내·외 사례","교육 제도·진로·학교와 기업"],["직업교육 관련 학술단체의 역사","발제자료","학문의 제도화·가로/세로 분화"]],
"14":[["외국 자격제도의 역사","영국·프랑스·독일","NVQ·RQF / RNCP·VAE / BBiG·DQR"],["외국 직업교육훈련의 역사","호주·중국","학습기회·훈련주체·교육내용·ICC"]]
};
let pack=null;
const memory={};
const E=x=>String(x??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const asArray=x=>Array.isArray(x)?x:[];
const summaryRoute=w=>w==="01"?"method":"week-"+w;
function isValid(p){
 return !!p&&p.schema==="hrd-history-private-source-v1"&&Array.isArray(p.sources)&&p.sources.length<=100&&p.sources.every(x=>x&&W.includes(x.week)&&Object.hasOwn(KINDS,x.kind)&&typeof x.id==="string"&&typeof x.title==="string"&&typeof x.rawText==="string"&&x.rawText.length<2000000);
}
function withoutExcludedWeek(p){return p&&Array.isArray(p.sources)?{...p,sources:p.sources.filter(x=>x?.week!=="11")}:p;}
if(isValid(withoutExcludedWeek(window.__PRIVATE_COURSE_PACK)))pack=withoutExcludedWeek(window.__PRIVATE_COURSE_PACK);
else if(isValid(withoutExcludedWeek(window.__PUBLIC_COURSE_PACK)))pack=withoutExcludedWeek(window.__PUBLIC_COURSE_PACK);
function publicMode(){return pack?.publication==='public-study';}
function publicPdfLink(x){return publicMode()&&/^[A-Z][A-Z0-9]+$/.test(x.id)&&x.publicPdf===('./data/sources/pdf/'+x.id+'.pdf')?x.publicPdf:null;}
function pdfLabel(x){return x.publicRedacted?'PDF 공개본 ↗':'원본 PDF ↗';}
function getWeek(){
 const h=location.hash.replace(/^#/,"");
 return h.startsWith("source-")&&W.includes(h.slice(7))?h.slice(7):null;
}
function state(w){return memory[w]||(memory[w]={kind:"professor",selected:null,query:"",unit:0,raw:false,view:"all"});}
function privateSources(w,k){const rows=pack?pack.sources.filter(x=>x.week===w&&x.kind===k):[];return w==="14"&&k==="presentation"?rows.slice().sort((a,b)=>Number(b.id==="P14Q")-Number(a.id==="P14Q")):rows;}
function topLinks(){return '<div class="src-week-strip">'+W.map(w=>'<a class="src-week '+(getWeek()===w?"selected":"")+'" href="#source-'+w+'"><strong>'+E(w)+'</strong><span>'+E(w==="01"?"역사연구":"주차")+'</span></a>').join("")+'</div>';}
function topCard(){
 if(publicMode())return '<section class="src-banner"><div><div class="eyebrow">SOURCE-FIRST READING / 2026</div><h2>교수 강의안 · 발표자료 · 수업 전사</h2><p>원자료를 먼저 읽고, 통합 정리와 논술용 해설을 별도로 학습합니다.</p></div><div class="src-pack-box"><div class="src-pack-status">원자료 '+pack.sources.length+'개 자동 연결 · PDF '+pack.sources.filter(x=>publicPdfLink(x)).length+'개</div><div class="src-pack-description">PDF 전 페이지를 원본 이미지로 읽고 확대할 수 있습니다. 개인 연락처가 포함된 자료는 공개본을 제공합니다.</div></div></section>';
 if(window.__PRIVATE_COURSE_PACK&&pack)return '<section class="src-banner"><div><div class="eyebrow">SOURCE-FIRST READING / PRIVATE</div><h2>교수 강의안 · 발표자료 · 수업 전사</h2><p>원자료를 그대로 읽고, 통합 정리와 논술용 해설을 별도로 확인합니다.</p></div><div class="src-pack-box"><div class="src-pack-status">원자료 '+pack.sources.length+'개 자동 연결 · PDF '+pack.sources.filter(x=>x.pdf).length+'개</div><div class="src-pack-description">별도 파일 선택 없이 열람합니다. 원자료는 개인용 파일에 포함되어 있으며 원본 PDF는 직접 연결됩니다.</div></div></section>';
 return '<section class="src-banner"><div><div class="eyebrow">SOURCE-FIRST READING / 2026</div><h2>원자료의 표현부터 읽기</h2><p>강의안의 질문과 용어, 발표의 순서, 전사의 화자·시간표시를 구분해 확인합니다. 통합 정리와 논술용 해석은 별도로 읽을 수 있습니다.</p></div><div class="src-pack-box"><div class="src-pack-status">'+(pack?'개인 원자료 팩 연결됨 · '+pack.sources.length+'개 자료':'개인 원자료 팩 미연결')+'</div><div class="src-pack-description">'+(pack?'현재 열람 중인 원자료는 서버로 전송하지 않습니다.':'공개 학습실에는 원문 전체가 없습니다. OneDrive의 개인 원자료 JSON을 불러오면 강의안·발표·전사를 읽을 수 있습니다.')+'</div><label class="btn '+(pack?'':'primary')+' src-import-btn"><input type="file" accept=".json,application/json" data-src-import> '+(pack?'다른 학습팩 불러오기':'개인 원자료 불러오기')+' ↗</label>'+(pack&&!window.__PRIVATE_COURSE_PACK?'<button class="src-unload" data-src-action="unload">원자료 연결 해제</button>':'')+'</div></section>';
}
function directList(){
 if(!pack)return "";
 return '<section class="src-all-list"><div class="label-line"><h2>전체 원자료</h2><small>'+pack.sources.length+'개 자료 · 주차별 직접 열람</small></div>'+W.map(w=>'<div class="src-all-week"><h3>'+Number(w)+'주차 · '+E(TITLES[w])+'</h3>'+pack.sources.filter(x=>x.week===w).map(x=>'<div class="src-all-row"><a href="#source-'+w+'" data-src-direct="'+E(x.id)+'"><span class="src-kind-label">'+E(KINDS[x.kind])+'</span><strong>'+E(x.title)+'</strong></a>'+(publicPdfLink(x)?'<a class="btn sm src-direct-pdf" href="'+E(publicPdfLink(x))+'" target="_blank" rel="noopener">'+pdfLabel(x)+'</a>':window.LOCAL_PDF_ACCESS&&x.localPdf?'<button class="btn sm" data-src-pdf="'+E(x.id)+'">원본 PDF ↗</button>':location.protocol==="file:"&&x.pdfRelative&&/^(\.\.\/)+[A-Za-z0-9%_./\-]+$/.test(x.pdfRelative)?'<a class="btn sm src-direct-pdf" href="'+E(x.pdfRelative)+'" target="_blank" rel="noopener">원본 PDF ↗</a>':"")+'</div>').join("")+'</div>').join("")+'</section>';
}
function idx(){
 return '<div class="page-header"><div><div class="eyebrow">COURSE ARCHIVE</div><h1>원자료 학습실</h1><p>교수 강의안 → 발표자료 → 수업 전사 → 통합 정리의 순서로 비교해 읽습니다.</p></div></div>'+topCard()+topLinks()+'<div class="src-catalog">'+W.map(w=>'<a href="#source-'+w+'" class="src-catalog-card"><span class="number-tag">WEEK '+w+'</span><h3>'+E(TITLES[w])+'</h3><p>'+E(CATALOG[w][0][0])+'</p><span class="src-catalog-meta">'+(pack?pack.sources.filter(x=>x.week===w).length+'개 자료':'교수 강의안의 질문·핵심 용어')+' · 학습 →</span></a>').join("")+'</div>'+directList()+(publicMode()?'<p class="source-note">학습용 공개본 · 원자료의 표현을 보전했습니다. 연락처가 포함된 자료는 공개용으로 일부 가렸으며, 자동전사 및 OCR의 한계는 각 자료 안내를 참조하세요.</p>':window.LOCAL_PDF_ACCESS?'<p class="source-note">개인 학습용 원자료입니다. 본 파일을 외부에 배포하지 마세요.</p>':'<p class="source-note">원자료 팩: OneDrive의 [2026-2] 산업인력개발사/기말고사/00_원자료학습실/01_원자료_개인학습팩.json. 가져온 자료는 현재 브라우저 탭의 메모리에서만 읽으며 새로고침하면 연결이 해제됩니다. 개인용 HTML은 파일에 자료가 내장되어 있습니다.</p>');
}
function mdUnits(src){
 const original=src.rawText;
 const lines=original.split(/\r?\n/);
 const pageRE=/^##\s+(?:PDF 페이지|이미지 페이지)\s*(\d+)\s*$/;
 let pages=[], cur=null, header=[];
 for(const line of lines){
  const m=line.match(pageRE);
  if(m){if(cur)pages.push(cur);cur={title:"p. "+Number(m[1]),page:Number(m[1]),text:line+"\n"};}
  else if(cur)cur.text+=line+"\n";
  else header.push(line);
 }
 if(cur)pages.push(cur);
 if(pages.length) return pages;
 // Non-PDF notes: preserve headings and all prose; sections become reading units.
 let section=[], buf=[], title="자료 본문";
 for(const line of lines){
  if(/^#{1,2}\s+/.test(line)){
   if(buf.join("\n").trim())section.push({title,text:buf.join("\n")});
   title=line.replace(/^#+\s*/,"").slice(0,90);buf=[line];
  } else buf.push(line);
 }
 if(buf.join("\n").trim())section.push({title,text:buf.join("\n")});
 return section.length?section:[{title:"자료 본문",text:original}];
}
function timeSeconds(s){const p=s.split(":").map(Number);return p.length===3?p[0]*3600+p[1]*60+p[2]:p.length===2?p[0]*60+p[1]:NaN;}
function fmt(s){s=Math.floor(s);return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,"0")).join(":");}
function transcriptUnits(src){
 // Preserve all original lines, group using source timestamps. Do not infer a speaker.
 const lines=src.rawText.split(/\r?\n/);
 const groups=[];
 let buf=[],bucket=null,lastTime=null;
 const rx=[/^참석자\s+\d+\s+(\d{1,2}:\d{2}(?::\d{2})?)/,/^\[(\d{1,2}:\d{2}:\d{2})(?:\s*[|–—-]|\])/];
 function push(){if(buf.join("\n").trim())groups.push({title:bucket===null?"전사 정보 / 시작":fmt(bucket)+" ~ "+fmt(bucket+299),text:buf.join("\n")});buf=[];}
 for(const line of lines){
  let t=null;
  for(const r of rx){const m=line.match(r);if(m){t=timeSeconds(m[1]);break;}}
  if(t!==null&&!Number.isNaN(t)){
   const b=Math.floor(t/300)*300;
   if(bucket!==b&&buf.length){push();bucket=b;}else if(bucket===null)bucket=b;
   lastTime=t;
  }
  buf.push(line);
 }
 push();
 // If the input contains no matching timestamp markers (e.g., orientation notes),
 // respect original document headings rather than making artificial time groups.
 if(lastTime===null&&/^#/m.test(src.rawText))return mdUnits(src);
 return groups.length?groups:[{title:"전사 본문",text:src.rawText}];
}
function units(src){return src.kind==="transcript"&&src.id!=="O01"?transcriptUnits(src):mdUnits(src);}
function readable(text){
 // Purely typographic changes: Markdown markers only; words remain unchanged.
 // YAML and extraction notes are retained in raw view and source metadata.
 let inFront=false;
 return text.split(/\r?\n/).map((line,i)=>{
   if(i===0&&line==="---"){inFront=true;return "";}
   if(inFront){if(line==="---")inFront=false;return "";}
   if(!line.trim())return '<div class="src-space"></div>';
   if(line.startsWith("> 추출 한계:"))return '<details class="src-extract-note"><summary>텍스트 추출 한계</summary><p>'+E(line.replace(/^>\s*/,""))+'</p></details>';
   if(/^#{1,4}\s+/.test(line))return '<h3 class="src-doc-heading">'+E(line.replace(/^#+\s*/,""))+'</h3>';
   if(/^-\s/.test(line)){
    const body=line.replace(/^-\s+/,"");
    const depth=/^-\s/.test(body);
    return '<div class="src-bullet '+(depth?"nested":"")+'"><span>·</span><div>'+E(depth?body.replace(/^-\s+/,""):body).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")+'</div></div>';
   }
   if(/^(참석자\s+\d+\s+\d|[\[]\d{1,2}:\d{2}:\d{2})/.test(line)){
    const m=line.match(/^(\[[^\]]+\])\s*(.*)$/);
    if(m)return '<p class="src-speech"><span class="src-time">'+E(m[1])+'</span> '+E(m[2])+'</p>';
    return '<div class="src-time-alone">'+E(line)+'</div>';
   }
   return '<p class="src-para">'+E(line).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")+'</p>';
 }).join("");
}
function sourceList(srcs,s){
 return srcs.map(x=>'<button class="src-doc-button '+(s.selected===x.id?"selected":"")+'" data-src-doc="'+E(x.id)+'"><strong>'+E(x.title)+'</strong><small>'+E(x.file)+'</small></button>').join("");
}
function publicOutline(w,k){
 let entries=k==="professor"?CATALOG[w]:k==="presentation"?PRESENT[w]:[];
 if(k==="summary")return '<div class="src-public-blank"><h3>기존 통합 정리 읽기</h3><p>정리된 서술과 논술용 연결은 원자료와 구분해 배치했습니다.</p><a class="btn primary" href="#'+summaryRoute(w)+'">통합 강의 정리 →</a></div>';
 if(k==="transcript"){
  return '<div class="src-public-blank"><h3>개인 원자료 팩을 불러와 주세요</h3><p>실제 수업 전사 및 화자·시간표시는 공개 웹사이트에 게시하지 않습니다. 위의 개인 원자료 불러오기 버튼을 이용하세요.</p>'+(w==="14"?'<div class="notice">14주차 OBS의 전사 가능 구간은 01:01:13~01:47:10입니다. 초기 발표와 이후 질문·평가 발언 일부는 녹음 음량이 작아 확인되지 않았습니다.</div>':'')+'</div>';
 }
 if(!entries.length)return '<div class="src-public-blank"><h3>해당 주차의 독립 발표자료 없음</h3><p>1주차는 오리엔테이션입니다.</p></div>';
 return '<div class="src-outline-caption">'+(k==="professor"?"교수 강의안의 질문·핵심 용어 목차 (일부 발췌 및 정리)":"발표자료 제목과 주제 목차 (개인 원문 팩으로 전체 읽기)")+'</div>'+entries.map((a,i)=>'<div class="src-outline-row"><span class="src-outline-num">'+String(i+1).padStart(2,"0")+'</span><div><h3>'+E(a[0])+'</h3><small>'+E(a[1])+'</small><p>'+E(a[2])+'</p></div></div>').join("");
}
function pageManifest(src){
 const m=window.__PDF_PAGE_MANIFEST?.[src.id];
 return publicPdfLink(src)&&m&&m.sha256===src.publicPdfSha256&&m.count===src.publicPdfPages&&Array.isArray(m.pages)&&m.pages.length===m.count?m:null;
}
function pageURL(src,page){
 return './data/sources/pages/'+src.id+'/'+String(page).padStart(3,"0")+'.webp';
}
function pageFigure(src,unit,index,expanded=false,selected=false){
 const page=unit.page,m=pageManifest(src),dim=m?.pages[page-1];
 if(!dim)return "";
 const url=pageURL(src,page);
 return '<figure class="pdf-page-card" data-pdf-unit="'+index+'" id="pdf-page-'+E(src.id)+'-'+page+'"><div class="pdf-page-head"><span class="pdf-page-number">PAGE <strong>'+page+'</strong> / '+m.count+'</span><div class="pdf-page-tools"><a href="'+E(publicPdfLink(src))+'#page='+page+'" target="_blank" rel="noopener">PDF '+page+'쪽 ↗</a><button type="button" class="btn sm pdf-enlarge" data-pdf-expand="'+page+'" aria-label="'+page+'쪽 확대 보기">확대 보기 ↗</button></div></div><button type="button" class="pdf-image-button" data-pdf-expand="'+page+'" aria-label="원본 '+page+'쪽 확대"><img class="pdf-page-image" src="'+E(url)+'" width="'+dim.width+'" height="'+dim.height+'" loading="'+(selected?"eager":"lazy")+'" decoding="async" alt="'+E(src.title)+' · 원본 '+page+'쪽"></button><details class="pdf-page-text" '+(expanded?"open":"")+'><summary>이 페이지 원문 텍스트 '+(src.id==="P14Q"?"(OCR 추출)":"(텍스트 추출)")+'</summary><div class="src-text">'+readable(unit.text)+'</div></details></figure>';
}
function pdfToolbar(src,visible,s,which){
 const m=pageManifest(src);
 return '<div class="pdf-toolbar"><div class="pdf-toolbar-top"><div class="pdf-view-switch" aria-label="페이지 보기 방식"><button type="button" class="'+(s.view!=="single"?"active":"")+'" data-pdf-view="all" aria-pressed="'+(s.view!=="single")+'">전체 페이지</button><button type="button" class="'+(s.view==="single"?"active":"")+'" data-pdf-view="single" aria-pressed="'+(s.view==="single")+'">한 페이지씩</button></div><span class="pdf-toolbar-count">'+(s.query?visible.length+'개 검색 결과':m.count+'쪽')+'</span></div><div class="pdf-toolbar-nav"><button type="button" class="btn sm" data-src-action="prev" '+(which<=0?"disabled":"")+' aria-label="이전 페이지">← 이전</button><select class="pdf-goto" data-pdf-goto aria-label="PDF 페이지 이동">'+visible.map(z=>'<option value="'+z.i+'" '+(z.i===s.unit?"selected":"")+'>'+z.a.page+' / '+m.count+'쪽</option>').join("")+'</select><button type="button" class="btn sm" data-src-action="next" '+(which>=visible.length-1?"disabled":"")+' aria-label="다음 페이지">다음 →</button></div></div>';
}
function pdfReading(src,visible,s,which){
 if(!visible.length)return '<div class="src-public-blank">검색 결과가 없습니다.</div>';
 const isSingle=s.view==="single";
 const selected=visible[which]||visible[0];
 return '<section class="pdf-reader" data-pdf-source="'+E(src.id)+'" data-pdf-mode="'+(isSingle?"single":"all")+'">'+pdfToolbar(src,visible,s,which)+'<div class="pdf-page-stack">'+(isSingle?pageFigure(src,selected.a,selected.i,true,true):visible.map(z=>pageFigure(src,z.a,z.i,false,z.i===s.unit)).join(""))+'</div>'+(isSingle?'<div class="src-pagination"><button class="btn sm" data-src-action="prev" '+(which<=0?"disabled":"")+'>← 이전</button><span>'+selected.a.page+' / '+pageManifest(src).count+'쪽</span><button class="btn sm" data-src-action="next" '+(which>=visible.length-1?"disabled":"")+'>다음 →</button></div>':"")+'</section>';
}
function privateReader(w,k,s){
 const sources=privateSources(w,k);
 if(!sources.length)return '<div class="src-public-blank"><h3>이 종류의 독립 원자료가 없습니다</h3><p>다른 자료 탭을 선택해 주세요. 자료가 확인되지 않은 내용을 임의로 작성하지 않았습니다.</p></div>';
 const src=sources.find(x=>x.id===s.selected)||sources[0];s.selected=src.id;
 const U=units(src);
 const q=s.query.trim().toLowerCase();
 const visible=q?U.map((a,i)=>({a,i})).filter(z=>z.a.text.toLowerCase().includes(q)||z.a.title.toLowerCase().includes(q)):U.map((a,i)=>({a,i}));
 const n=visible.length;
 if(!visible.some(z=>z.i===s.unit))s.unit=n?visible[0].i:0;
 const active=U[s.unit];
 const which=visible.findIndex(z=>z.i===s.unit);
 const imageData=src.images&&active&&src.images[String(active.page)];
 const imgOK=typeof imageData==="string"&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(imageData);
 const offline=location.protocol==="file:";
 const pdfLink=publicPdfLink(src)?'<a class="btn sm primary" href="'+E(publicPdfLink(src))+'" target="_blank" rel="noopener">'+pdfLabel(src)+'</a>':window.LOCAL_PDF_ACCESS&&src.localPdf?'<button class="btn sm primary" data-src-action="open-pdf">원본 PDF 열기 ↗</button>':offline&&src.pdfRelative&&/^(\.\.\/)+[A-Za-z0-9%_./\-]+$/.test(src.pdfRelative)?'<a class="btn sm" href="'+E(src.pdfRelative)+'" target="_blank" rel="noopener">원본 PDF ↗</a>':"";
 return '<div class="src-doc-layout"><aside class="src-doc-sidebar"><div class="src-doc-label">해당 주차의 자료 · '+sources.length+'개</div>'+sourceList(sources,s)+'<div class="src-doc-label" style="margin-top:20px">찾아보기</div><input class="src-search-field" data-src-search placeholder="원문에서 찾기" value="'+E(s.query)+'" aria-label="이 자료에서 검색"><div class="src-doc-label">'+(q?'검색 결과 ':'구간 / 페이지 ')+n+'개</div><select class="src-select" data-src-select aria-label="원문 페이지 또는 시간대">'+visible.map(z=>'<option value="'+z.i+'" '+(z.i===s.unit?'selected':'')+'>'+E(z.a.title)+'</option>').join("")+'</select><div class="src-unit-list">'+visible.map(z=>'<button class="src-unit '+(z.i===s.unit?"selected":"")+'" data-src-unit="'+z.i+'">'+E(z.a.title)+'</button>').join("")+'</div></aside><article class="src-document"><div class="src-doc-top"><div><div class="eyebrow">'+E(KINDS[k])+' · SOURCE '+E(src.id)+'</div><h2>'+E(src.title)+'</h2><p class="src-note">'+E(src.note)+'</p></div><div class="src-tools">'+pdfLink+'<button class="btn sm" data-src-action="raw">'+(s.raw?"읽기 모드":"원문 파일 형식 보기")+'</button><button class="btn sm" data-src-action="download">텍스트 저장</button></div></div>'+(s.raw?'<pre class="src-raw">'+E(src.rawText)+'</pre>':pageManifest(src)?pdfReading(src,visible,s,which):(!n?'<div class="src-public-blank">검색 결과가 없습니다.</div>':'<div class="src-pagination"><button class="btn sm" data-src-action="prev" '+(which<=0?"disabled":"")+'>← 이전</button><span>'+E(active.title)+' · '+(which+1)+' / '+n+'</span><button class="btn sm" data-src-action="next" '+(which>=n-1?"disabled":"")+'>다음 →</button></div>'+(imgOK?'<figure class="src-scan"><img src="'+E(imageData)+'" alt="발표자료 원본 '+active.page+'쪽" loading="lazy"><figcaption>원본 슬라이드 '+active.page+'쪽 · 아래 OCR 텍스트보다 이 이미지를 우선 확인</figcaption></figure>':"")+'<div class="src-text">'+readable(active.text)+'</div><div class="src-pagination"><button class="btn sm" data-src-action="prev" '+(which<=0?"disabled":"")+'>← 이전</button><span>'+E(active.title)+' · '+(which+1)+' / '+n+'</span><button class="btn sm" data-src-action="next" '+(which>=n-1?"disabled":"")+'>다음 →</button></div>'))+'<details class="src-provenance"><summary>자료 정보 / 출처 추적</summary><p>'+E(src.relative||src.file)+'</p><p>원본 SHA-256: <code>'+E(src.sha256||"")+'</code></p><p>추출본 '+Number(src.chars||src.rawText.length).toLocaleString("ko-KR")+'자. '+(src.publicRedacted?'개인 연락처만 가렸으며 그 외 내용은 보전했습니다.':'원문 텍스트의 내용은 재작성하지 않았습니다.')+'</p>'+(src.pdf?'<p>원본 PDF: '+E(src.pdf)+'</p>':'')+'</details></article></div>';
}
function weekView(w){
 const s=state(w),kind=s.kind;
 const count=k=>privateSources(w,k).length;
 return '<div class="page-header"><div><div class="eyebrow">SOURCE READING / WEEK '+w+'</div><h1>'+E(TITLES[w])+'</h1><p>자료 유형별 표현을 분리하여 읽고, 같은 주제의 서로 다른 자료를 대조합니다.</p></div></div>'+topCard()+topLinks()+'<div class="src-tabs" role="tablist" aria-label="자료 종류">'+Object.entries(KINDS).map(([k,v])=>'<button role="tab" aria-selected="'+String(kind===k)+'" class="src-tab '+(kind===k?"active":"")+'" data-src-kind="'+k+'">'+E(v)+(pack?'<small>'+count(k)+'</small>':'')+'</button>').join("")+'</div><div class="src-reading-body" id="srcReading">'+(pack?privateReader(w,kind,s):publicOutline(w,kind))+'</div><div class="src-next"><a class="btn" href="#sources">← 원자료 학습실</a><a class="btn" href="#'+summaryRoute(w)+'">통합 정리 →</a><a class="btn primary" href="#connections">주제 연결 · 논술 준비 →</a></div>';
}
function render(r){
 if(r==="sources")return idx();
 const w=r.slice(7);
 return W.includes(w)?weekView(w):idx();
}
function rerender(opts={}){
 const root=document.getElementById("app");
 if(!root)return;
 const hash=location.hash.replace(/^#/,"");
 if(hash==="sources"||hash.startsWith("source-")){
   const top=window.scrollY;
   root.innerHTML=render(hash);
   if(opts.keepY)window.scrollTo(0,top);
 }
}
function partialRender(w){
 const el=document.getElementById("srcReading");
 if(el)el.innerHTML=pack?privateReader(w,state(w).kind,state(w)):publicOutline(w,state(w).kind);
}
function syncSelectedUnit(w,index){
 const s=state(w);
 s.unit=index;
 for(const el of document.querySelectorAll("[data-src-select],[data-pdf-goto]"))el.value=String(index);
 for(const el of document.querySelectorAll("[data-src-unit]"))el.classList.toggle("selected",Number(el.dataset.srcUnit)===index);
 const options=Array.from(document.querySelector("[data-pdf-goto]")?.options||[]);
 const pos=options.findIndex(o=>Number(o.value)===index);
 if(pos>=0){
  document.querySelectorAll('.pdf-toolbar [data-src-action="prev"]').forEach(b=>b.disabled=pos===0);
  document.querySelectorAll('.pdf-toolbar [data-src-action="next"]').forEach(b=>b.disabled=pos===options.length-1);
 }
}
function jumpToUnit(w,index,scroll=true){
 const s=state(w);
 s.unit=index;s.raw=false;
 const reader=document.querySelector(".pdf-reader");
 const node=reader?.querySelector('[data-pdf-unit="'+index+'"]');
 if(reader?.dataset.pdfMode==="all"&&node){
   syncSelectedUnit(w,index);
   if(scroll)node.scrollIntoView({block:"start",behavior:"instant"});
 }else{
   partialRender(w);
   if(scroll&&document.querySelector(".pdf-reader"))document.querySelector(".pdf-reader").scrollIntoView({block:"start",behavior:"instant"});
 }
}
let trackingFrame=0;
function trackVisiblePage(){
 if(trackingFrame)return;
 trackingFrame=requestAnimationFrame(()=>{
  trackingFrame=0;
  const reader=document.querySelector('.pdf-reader[data-pdf-mode="all"]');
  const w=getWeek();if(!reader||!w)return;
  const first=reader.querySelector("[data-pdf-unit]");
  const margin=first?parseFloat(getComputedStyle(first).scrollMarginTop)||0:0;
  const edge=Math.max(margin+3,(reader.querySelector(".pdf-toolbar")?.getBoundingClientRect().bottom||135)+16);
  const nodes=Array.from(reader.querySelectorAll("[data-pdf-unit]"));
  if(!nodes.length||nodes[0].getBoundingClientRect().top>window.innerHeight-100)return;
  const node=nodes.find(x=>x.getBoundingClientRect().bottom>edge)||nodes[nodes.length-1];
  const index=Number(node.dataset.pdfUnit);
  if(state(w).unit!==index)syncSelectedUnit(w,index);
 });
}
window.addEventListener("scroll",trackVisiblePage,{passive:true});
window.addEventListener("resize",trackVisiblePage);
let zoomDialog=null,zoomSource=null,zoomPage=1,zoomFactor=1;
function makeZoomDialog(){
 if(zoomDialog)return zoomDialog;
 zoomDialog=document.createElement("dialog");
 zoomDialog.className="pdf-zoom-dialog";
 zoomDialog.setAttribute("aria-label","PDF 페이지 확대");
 zoomDialog.innerHTML='<div class="pdf-zoom-header"><div class="pdf-zoom-heading"><strong id="pdfZoomTitle"></strong><span id="pdfZoomCounter"></span></div><button type="button" class="btn sm" data-zoom-action="close" aria-label="확대 닫기">닫기 ×</button></div><div class="pdf-zoom-controls"><button type="button" class="btn sm" data-zoom-action="prev" aria-label="이전 페이지">←</button><button type="button" class="btn sm" data-zoom-action="next" aria-label="다음 페이지">→</button><div class="pdf-zoom-scale"><button type="button" class="btn sm" data-zoom-action="minus" aria-label="축소">−</button><button type="button" class="btn sm" data-zoom-action="fit">맞춤</button><button type="button" class="btn sm" data-zoom-action="plus" aria-label="확대">+</button><span id="pdfZoomPercent">100%</span></div><a id="pdfZoomOriginal" class="btn sm" target="_blank" rel="noopener">PDF ↗</a></div><div class="pdf-zoom-canvas" id="pdfZoomCanvas"><img id="pdfZoomImage" alt=""></div>';
 document.body.appendChild(zoomDialog);
 zoomDialog.addEventListener("close",()=>document.body.classList.remove("pdf-zoom-open"));
 zoomDialog.addEventListener("click",e=>{
  if(e.target===zoomDialog){zoomDialog.close();return;}
  const button=e.target.closest("[data-zoom-action]");
  if(!button)return;
  const action=button.dataset.zoomAction;
  if(action==="close"){zoomDialog.close();return;}
  if(action==="prev"||action==="next"){
   zoomPage=Math.max(1,Math.min(pageManifest(zoomSource).count,zoomPage+(action==="next"?1:-1)));
   zoomFactor=1;drawZoom(true);
  }else{
   zoomFactor=action==="fit"?1:Math.max(.5,Math.min(4,zoomFactor+(action==="plus"?.5:-.5)));
   drawZoom(false);
  }
 });
 zoomDialog.addEventListener("keydown",e=>{
  if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
   e.preventDefault();
   zoomPage=Math.max(1,Math.min(pageManifest(zoomSource).count,zoomPage+(e.key==="ArrowRight"?1:-1)));
   zoomFactor=1;drawZoom(true);
  }
 });
 return zoomDialog;
}
function drawZoom(changePage){
 const d=zoomDialog,m=pageManifest(zoomSource),image=d.querySelector("#pdfZoomImage");
 d.querySelector("#pdfZoomTitle").textContent=zoomSource.title;
 d.querySelector("#pdfZoomCounter").textContent=zoomPage+" / "+m.count+"쪽";
 d.querySelector("#pdfZoomPercent").textContent=Math.round(zoomFactor*100)+"%";
 d.querySelector('[data-zoom-action="prev"]').disabled=zoomPage===1;
 d.querySelector('[data-zoom-action="next"]').disabled=zoomPage===m.count;
 d.querySelector("#pdfZoomOriginal").href=publicPdfLink(zoomSource)+"#page="+zoomPage;
 if(changePage||!image.getAttribute("src")){
   image.src=pageURL(zoomSource,zoomPage);
   image.alt=zoomSource.title+" · "+zoomPage+"쪽";
   d.querySelector("#pdfZoomCanvas").scrollTo(0,0);
 }
 image.style.width=(zoomFactor*100)+"%";
}
function openZoom(src,page){
 if(!pageManifest(src))return;
 zoomSource=src;zoomPage=page;zoomFactor=1;
 const d=makeZoomDialog();
 if(!d.open){document.body.classList.add("pdf-zoom-open");d.showModal();}
 drawZoom(true);
}
function download(src){
 const a=document.createElement("a");
 const url=URL.createObjectURL(new Blob([src.rawText],{type:"text/plain;charset=utf-8"}));
 a.href=url;a.download=src.file||"source.txt";
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
document.addEventListener("change",async e=>{
 const t=e.target;
 if(t.matches("[data-src-import]")){
  const f=t.files?.[0];if(!f)return;
  try{
   if(f.size>25000000)throw new Error("파일이 너무 큽니다.");
   const candidate=withoutExcludedWeek(JSON.parse(await f.text()));
   if(!isValid(candidate))throw new Error("원자료 학습팩 형식이 아닙니다.");
   pack=candidate;Object.keys(memory).forEach(k=>delete memory[k]);rerender({keepY:true});
  }catch(err){alert("원자료를 읽지 못했습니다. 01_원자료_개인학습팩.json 파일을 선택해 주세요. "+err.message);}
 }
 if(t.matches("[data-src-select],[data-pdf-goto]")){
   const w=getWeek();if(!w)return;jumpToUnit(w,Number(t.value));
 }
});
document.addEventListener("input",e=>{
 const t=e.target;if(!t.matches("[data-src-search]"))return;
 const w=getWeek();if(!w)return;const caret=t.selectionStart;
 state(w).query=t.value;state(w).unit=0;state(w).raw=false;partialRender(w);
 const again=document.querySelector("[data-src-search]");
 if(again){again.focus({preventScroll:true});again.setSelectionRange(caret,caret);}
});
document.addEventListener("click",e=>{
 const mode=e.target.closest("[data-pdf-view]");
 if(mode){const w=getWeek();if(w){const s=state(w);s.view=mode.dataset.pdfView==="single"?"single":"all";s.raw=false;partialRender(w);}return;}
 const expand=e.target.closest("[data-pdf-expand]");
 if(expand){const w=getWeek();if(w){const s=state(w),src=privateSources(w,s.kind).find(x=>x.id===s.selected);if(src)openZoom(src,Number(expand.dataset.pdfExpand));}return;}
 const direct=e.target.closest("[data-src-direct]");
 if(direct){const x=pack?.sources.find(v=>v.id===direct.dataset.srcDirect);if(x){const a=state(x.week);Object.assign(a,{kind:x.kind,selected:x.id,query:"",unit:0,raw:false});}return;}
 const pdf=e.target.closest("[data-src-pdf]");
 if(pdf){const x=pack?.sources.find(v=>v.id===pdf.dataset.srcPdf);if(x)window.LOCAL_PDF_ACCESS?.open(x);return;}
 const target=e.target.closest("[data-src-kind],[data-src-doc],[data-src-unit],[data-src-action]");
 if(!target)return;
 const w=getWeek();
 if(target.dataset.srcAction==="unload"){pack=null;Object.keys(memory).forEach(k=>delete memory[k]);rerender({keepY:true});return;}
 if(!w)return;
 const s=state(w);
 if(target.dataset.srcKind){s.kind=target.dataset.srcKind;s.selected=null;s.query="";s.unit=0;s.raw=false;rerender({keepY:true});return;}
 if(target.dataset.srcDoc){s.selected=target.dataset.srcDoc;s.query="";s.unit=0;s.raw=false;partialRender(w);return;}
 if(target.dataset.srcUnit!==undefined){jumpToUnit(w,Number(target.dataset.srcUnit));return;}
 const src=privateSources(w,s.kind).find(x=>x.id===s.selected);
 if(!src)return;
 const a=target.dataset.srcAction;
 if(a==="open-pdf"){window.LOCAL_PDF_ACCESS?.open(src);return;}
 if(a==="raw"){s.raw=!s.raw;partialRender(w);return;}
 if(a==="download"){download(src);return;}
 if(a==="prev"||a==="next"){
  const q=s.query.trim().toLowerCase(),uu=units(src);
  const indices=uu.map((u,i)=>({u,i})).filter(o=>!q||o.u.text.toLowerCase().includes(q)||o.u.title.toLowerCase().includes(q)).map(o=>o.i);
  const ix=indices.indexOf(s.unit),next=ix+(a==="prev"?-1:1);
  if(next>=0&&next<indices.length){jumpToUnit(w,indices[next]);}
 }
});
window.SOURCE_READER={render};
})();