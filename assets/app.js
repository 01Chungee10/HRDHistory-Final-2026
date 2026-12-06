(function(){
"use strict";
const C=window.COURSE;
const root=document.getElementById("app");
const nav=document.getElementById("mainNav");
const rail=document.getElementById("rail");
const searchOverlay=document.getElementById("searchOverlay");
const searchInput=document.getElementById("globalSearch");
const searchResults=document.getElementById("searchResults");
const savedKey="hrd-final-2026-progress-v3";
const fallback={done:{},days:{},drafts:{},checks:{},apa:{},theme:"light"};
let state;
try{state=Object.assign({},fallback,JSON.parse(localStorage.getItem(savedKey)||"{}"));}catch(e){state=Object.assign({},fallback);}
for(const k of ["done","days","drafts","checks","apa"]){if(!state[k]||typeof state[k]!=="object")state[k]={};}
let toastTimer;
const E=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const A=s=>E(s).replace(/\n/g,"<br>");
const N=a=>Array.isArray(a)?a:[];
const week=id=>C.weeks.find(w=>w.id===String(id));
const links=()=>document.querySelectorAll("[data-link]");
const save=()=>{try{localStorage.setItem(savedKey,JSON.stringify(state));}catch(e){toast("브라우저 저장공간을 사용할 수 없습니다.");}};
const showToast=t=>toast(t);
function toast(s){const el=document.getElementById("toast");el.textContent=s;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400);}
function getRoute(){let raw=decodeURIComponent((location.hash||"#home").replace(/^#/,""));if(!raw||raw==="/")raw="home";if(raw.startsWith("/"))raw=raw.slice(1);return raw;}
function link(path,label,cls=""){return '<a class="'+cls+'" href="#'+E(path)+'">'+label+"</a>";}
function btn(label,action,cls="btn sm",extra=""){return '<button type="button" class="'+cls+'" data-action="'+E(action)+'" '+extra+'>'+label+"</button>";}
function prog(){
  const ids=["method",...C.weeks.map(w=>w.id)];
  const n=ids.filter(id=>state.done[id]).length;
  const pct=Math.round(n/ids.length*100);
  document.getElementById("railProgressNum").textContent=pct+"%";
  document.getElementById("railProgressFill").style.width=pct+"%";
  document.getElementById("railProgressText").textContent=n+" / "+ids.length+"개 단원 학습 완료";
  return {n,pct,total:ids.length};
}
function kpi(k,val,desc){return '<div class="kpi"><span class="kpi-kicker">'+E(k)+'</span><span class="kpi-value">'+E(val)+'</span><span class="kpi-desc">'+E(desc)+'</span></div>';}
function sectionTitle(title,sub="",more=""){return '<div class="label-line"><h2>'+E(title)+'</h2>'+ (sub?'<small>'+E(sub)+'</small>':"")+(more?link(more,"전체 보기 ↗","more"):"")+'</div>';}
function pageHead(k,title,subtitle,end=""){return '<div class="page-header"><div><div class="eyebrow">'+E(k)+'</div><h1>'+E(title)+'</h1><p>'+E(subtitle)+'</p></div>'+(end?'<div class="header-side">'+end+'</div>':"")+'</div>';}
function renderWeekCard(w){
  const isDone=!!state.done[w.id];
  return '<a class="card interactive week-card '+(isDone?"active":"")+'" href="#source-'+w.id+'"><div class="week-card-top"><span class="week-number">'+w.id+'<span style="font-size:12px;margin-left:5px">W</span></span><span class="week-status">'+(isDone?"✓ 학습 완료":"강의 읽기 →")+'</span></div><h3 class="week-title">'+E(w.title)+'</h3><p class="week-desc">'+E(w.summary)+'</p><div class="tag-row">'+w.topics.slice(0,2).map(t=>'<span class="tag">'+E(t)+'</span>').join("")+'</div><div class="card-footer"><small>2026.'+E(w.date)+'</small><span class="number-tag">OPEN SOURCE ↗</span></div></a>';
}
function deadline(){
 const ms=new Date(C.exam.date).getTime()-Date.now();
 if(ms<0)return "시험 일정 종료";
 const days=Math.floor(ms/86400000);
 if(days>=1)return "D-"+Math.ceil(ms/86400000);
 const hours=Math.max(0,Math.ceil(ms/3600000));
 return "D-DAY · "+hours+"시간";
}
function toRoute(r){location.hash="#"+r;if(getRoute()===r)render();}
function home(){
 const pr=prog();
 let html='<div class="hero"><div class="hero-main"><div class="eyebrow">SEOUL NATIONAL UNIVERSITY · HISTORY SEMINAR / 2026</div><h1>강의의 표현을 읽고,<br><em>역사를 연결해 쓰기.</em></h1><p>교수 강의안의 질문과 용어, 발표자료의 구성, 수업 전사의 맥락을 먼저 확인합니다. 그다음 주제를 연결해 논술 답안을 작성하고 평가준거에 맞춰 점검합니다.</p><div class="hero-actions">'+link("sources","원자료부터 학습하기 ↗","btn cream")+link("essays","논술 실전연습","btn outline-white")+'</div></div><div class="hero-art" aria-hidden="true"><div class="orbit"><span class="orbit-label one">기록</span><span class="orbit-label two">해석</span><span class="orbit-label three">연결</span><span class="orbit-label four">맥락</span><span class="orbit-center">史</span></div></div><span class="hero-number" aria-hidden="true">26</span></div>';
 html+='<div class="kpi-row">'+kpi("시험 일시","12월 10일","목요일 · 18:30")+kpi("시험 장소","2116호","오프라인 시험")+kpi("논술 문항","2 × 50","모든 답안에 평가준거")+kpi("APA 가점","+10","APA 7판 별도 연습")+'</div>';
 html+=sectionTitle("이번 시험의 해법","5 STEP LEARNING");
 html+='<div class="path">'+[
   ["01","맥락 파악","당시의 산업·사회 조건"],
   ["02","사건 확인","제정·집행·성과 구별"],
   ["03","주제 연결","공통 질문으로 비교"],
   ["04","논술 작성","주장→근거→해석"],
   ["05","준거 점검","빠진 요구·과장 검토"]
 ].map(a=>'<div class="path-step"><span class="path-index">'+a[0]+'</span><strong>'+a[1]+'</strong><p>'+a[2]+'</p></div>').join("")+'</div>';
 html+=sectionTitle("주차별 강의","1주차 역사연구는 별도 필수 · 9·10·12~14주차","sources");
 html+='<div class="grid-three">'+C.weeks.map(renderWeekCard).join("")+'</div>';
 html+=sectionTitle("지금 할 학습","실제 시험 준비를 위한 권장 흐름");
 html+='<div class="grid-two"><div class="card"><div class="eyebrow">01 · HISTORICAL METHOD</div><h3>오리엔테이션 역사연구</h3><p>사실·기록·해석과 시대 구분, 원자료·삼각검증을 모든 논술의 공통 판단기준으로 익힙니다.</p><div class="card-footer"><small>'+(state.done.method?"✓ 학습 완료":"필수 학습")+'</small>'+link("source-01","역사연구 원자료 →","btn light sm")+'</div></div><div class="card"><div class="eyebrow">02 · ESSAY PRACTICE</div><h3>50점 포괄형 논술 4문항</h3><p>문제의 요구·역사적 맥락·비교 기준·자료의 한계를 먼저 확인하고 답안을 직접 써봅니다.</p><div class="card-footer"><small>학습용 예상문항 · 실제 출제 아님</small>'+link("essays","논술 연습 →","btn light sm")+'</div></div></div>';
 html+=sectionTitle("7일 학습 루틴","매일 한 가지 학습 완료");
 html+='<div class="card">'+C.plan.map((d,i)=>'<label class="day-row"><span class="day-num">'+E(d.date)+'</span><span><h4>'+E(d.title)+'</h4><p>'+E(d.desc)+'</p></span><input class="done-checkbox" type="checkbox" data-day="'+i+'" '+(state.days[i]?"checked":"")+' aria-label="'+E(d.date+" 학습 완료")+'"></label>').join("")+'</div>';
 html+='<p class="source-note"><span class="symbol">ⓘ</span><span>학습진도와 논술 초안은 이 기기의 브라우저에만 저장됩니다. 다른 기기나 브라우저에는 자동으로 동기화되지 않습니다. 중요 답안은 내보내기로 보관하세요.</span></p>';
 return html;
}
function chapterHTML(ch,id,index){
 return '<section id="section-'+index+'"><div class="eyebrow">SECTION '+String(index+1).padStart(2,"0")+'</div><h2>'+E(ch.title)+'</h2><div class="big-quote">'+E(ch.lead)+'</div>'+N(ch.paragraphs).map(p=>'<p>'+E(p)+'</p>').join("")+ (ch.bullets?.length?'<h3>시험에 사용할 논증 포인트</h3><ul>'+ch.bullets.map(p=>'<li>'+E(p)+'</li>').join("")+'</ul>':"")+'</section>';
}
function recallHTML(arr,prefix){
 return '<div class="quiz-grid">'+N(arr).map((q,i)=>'<div class="question-card"><span class="q-meta">RECALL '+String(i+1).padStart(2,"0")+'</span><h4>'+E(q.q)+'</h4><button class="answer-toggle" data-action="reveal" aria-expanded="false">답변 확인 ＋</button><div class="answer-panel" hidden><strong>답안의 핵심</strong>'+E(q.a)+'</div></div>').join("")+'</div>';
}
function timelineHTML(arr){
 return '<div class="timeline">'+N(arr).map(t=>'<div class="timeline-row"><div class="timeline-year">'+E(t[0])+'</div><div class="timeline-track"></div><div class="timeline-body"><strong>'+E(t[1])+'</strong><p>'+E(t[2])+'</p></div></div>').join("")+'</div>';
}
function readerView(isMethod,w){
 const m=isMethod?C.methods:w;
 const id=isMethod?"method":w.id;
 const label=isMethod?"01주차 · 오리엔테이션":"제"+w.id+"주차 · "+w.date;
 let html=pageHead("STUDY SYNTHESIS / "+label,m.title||m.title,m.subtitle||"");
 html+='<div class="notice"><strong>통합 정리 및 해설</strong><br>이 내용은 원자료를 재구성한 학습용 설명입니다. 원래 강의안·발표·전사의 표현은 '+link("source-"+(isMethod?"01":w.id),"원자료 학습실 ↗","btn sm")+'에서 확인하세요.</div>';
 if(!isMethod){
   html+='<div class="tag-row">'+w.topics.map(t=>'<span class="tag">'+E(t)+'</span>').join("")+'</div>';
 }
 html+='<div class="lesson-layout"><div class="lesson-main"><article class="reader">';
 html+='<div class="eyebrow">CENTRAL QUESTION</div><div class="big-quote">'+E(isMethod?m.lead:w.focus)+'</div>';
 html+=N(m.chapters).map((ch,i)=>chapterHTML(ch,id,i)).join("");
 if(w&&w.timeline?.length)html+='<section id="timeline"><h2>역사적 전환을 한눈에</h2><p>사건은 단순한 암기 대상이 아니라 이전 조건과 이후 변화의 관계를 설명하는 기준점입니다.</p>'+timelineHTML(w.timeline)+'</section>';
 if(w&&w.traps?.length)html+='<section id="pitfalls"><h2>시험에서 주의할 해석</h2>'+w.traps.map(t=>'<div class="inline-warning">'+E(t)+'</div>').join("")+'</section>';
 html+='<section id="recall"><h2>스스로 설명해 보기</h2><p>답을 보기 전에 자신의 말로 2~3문장 설명한 후 확인하세요.</p>'+recallHTML(m.recall,id)+'</section>';
 html+='<section id="source"><div class="source-note"><span class="symbol">↳</span><span><strong>근거 자료의 범위</strong><br>'+E(m.source||m.sources)+'</span></div></section></article>';
 if(w){
   const br=C.bridges.filter(b=>b.left[0]===w.id||b.right[0]===w.id).slice(0,3);
   html+=sectionTitle("이 주제를 다른 수업과 연결","INTERLINKS");
   html+='<div class="grid-two">'+br.map(b=>'<a href="#connections" class="card interactive"><span class="eyebrow">연결 질문</span><h3>'+E(b.title)+'</h3><p>'+E(b.reason)+'</p><div class="card-footer"><small>'+E(b.left[0])+"W ↔ "+E(b.right[0])+'W</small><span class="number-tag">CONNECTION ↗</span></div></a>').join("")+'</div>';
 }
 html+='</div><aside class="lesson-aside"><div class="side-summary"><h3>이 페이지에서 학습할 내용</h3><nav class="mini-toc">'+N(m.chapters).map((c,i)=>'<a href="#section-'+i+'" data-anchor="'+i+'">'+E(c.title)+'</a>').join("")+(w?'<a href="#timeline" data-anchor="timeline">역사적 전환 연표</a><a href="#pitfalls" data-anchor="pitfalls">주의할 해석</a>':"")+'<a href="#recall" data-anchor="recall">개념 확인 문제</a></nav></div>';
 if(w){html+='<div class="side-summary"><h3>기억할 핵심 개념</h3>'+w.topics.map(t=>'<span class="term-chip">'+E(t)+'</span>').join("")+'</div>';}
 html+='<div class="lesson-check"><h3>학습 완료 기록</h3><label><input type="checkbox" data-complete="'+id+'" '+(state.done[id]?"checked":"")+'> 오늘의 핵심 개념과 사료 해석을 설명할 수 있다.</label><p style="font-size:11px;margin:10px 0 0;color:var(--muted)">이 체크는 자가 기록이며 시험 점수가 아닙니다.</p></div></aside></div>';
 if(w){const idx=C.weeks.indexOf(w);html+='<div class="writing-footer" style="margin-top:20px">'+(idx>0?link("week-"+C.weeks[idx-1].id,"← 이전 주차","btn") : link("method","← 역사연구","btn"))+(idx<C.weeks.length-1?link("week-"+C.weeks[idx+1].id,"다음 주차 →","btn primary") : link("connections","이제 주제 연결하기 →","btn primary"))+'</div>';}
 else html+='<div class="writing-footer">'+link("week-09","9주차 학습으로 이동 →","btn primary")+'</div>';
 return html;
}
function weeksIndex(){
 let html=pageHead("LECTURE ARCHIVE / 9 · 10 · 12–14","주차별 강의","중간고사 이후 범위를 순서대로 읽고, 역사적 개념과 사례를 자신의 말로 설명합니다.");
 html+='<div class="notice"><strong>별도 필수 · 오리엔테이션의 역사연구</strong><br>사건·기록·해석, 시대구분, 원자료와 다각적 검증은 후반부 모든 주제에 적용하는 공통 관점입니다. '+link("source-01","역사연구 원자료 바로가기 ↗","")+'</div>';
 html+='<div class="grid-three">'+C.weeks.map(renderWeekCard).join("")+'</div>';
 html+=sectionTitle("어떻게 공부해야 하나","주차 암기 → 개념 확인 → 주제 연결 → 직접 쓰기");
 html+='<div class="path">'+[["01","읽기","강의의 중심 질문"],["02","복기","개념을 자기 말로"],["03","비교","다른 주제와 연결"],["04","검증","사료의 범위 확인"],["05","논술","50점 준거에 답하기"]].map(a=>'<div class="path-step"><span class="path-index">'+a[0]+'</span><strong>'+a[1]+'</strong><p>'+a[2]+'</p></div>').join("")+'</div>';
 return html;
}
function connections(){
 let html=pageHead("CROSS-TOPIC LAB / THEMATIC CONNECTIONS","주제를 연결해 보는 연습","두 주제의 이름을 나열하지 말고, 공통의 문제·서로 다른 해결방식·검증해야 할 근거를 한 문장으로 정리합니다.");
 html+='<div class="framework-grid">'+C.stages.map((x,i)=>'<div class="framework-card"><div class="symbol">0'+(i+1)+'</div><h3>'+E(x.title)+'</h3><p>'+E(x.text)+'</p></div>').join("")+'</div>';
 html+='<div class="label-line"><h2>8개의 연결 질문</h2><small>연결 의미를 보기 전 먼저 답하세요</small><span class="more">'+C.bridges.length+' CONNECTIONS</span></div>';
 html+=C.bridges.map((b,i)=>'<div class="link-pair"><div class="link-part"><span>WEEK '+E(b.left[0])+'</span><strong>'+E(b.left[1])+'</strong></div><div class="link-mid">↔</div><div class="link-part"><span>WEEK '+E(b.right[0])+'</span><strong>'+E(b.right[1])+'</strong></div><div class="link-bottom"><strong style="font-size:13px">'+E(b.title)+'</strong><p style="margin:6px 0;font-size:12px">'+E(b.question)+'</p><button data-action="reveal" aria-expanded="false">이 연결의 논리 보기 ＋</button><div class="answer-panel linked-answer" hidden><strong>연결 논리</strong><p>'+E(b.reason)+'</p><span style="font-size:11px">검증 주의: '+E(b.caution)+'</span></div></div></div>').join("");
 html+='<div class="notice"><strong>논술에 적용하기</strong><br>“A와 B는 관련이 있다”에서 멈추지 말고, “A의 변화 때문에 B에서 어떤 문제가 새로 제기되었고, 각각의 자료로 그 관계를 어디까지 말할 수 있는가”를 설명하세요.</div>';
 html+='<div class="writing-footer">'+link("essays","이 연결로 논술 연습하기 →","btn primary")+'</div>';
 return html;
}
function essayGroup(q){return [C.essays,C.comprehensiveEssays||[],C.historicalEssays||[],C.foundationEssays||[]].find(g=>g.includes(q))||C.essays;}
function essayGroupRoute(q){return C.essays.includes(q)?"model-answers":(C.comprehensiveEssays||[]).includes(q)?"comprehensive-answers":(C.historicalEssays||[]).includes(q)?"historical-answers":"foundation-answers";}
function findEssay(id){return [...C.essays,...(C.comprehensiveEssays||[]),...(C.historicalEssays||[]),...(C.foundationEssays||[])].find(q=>q.id===id);}
function handwritingChars(text){return Array.from(String(text).replace(/\s/g,"")).length;}
function isPrimary(q){return C.essays.includes(q);}
function writingPace(){return '<div class="essay-pace"><strong>심화 학습용 최종 윤문본 · 총 14,635자</strong><p>전체 논증을 이해하기 위한 학습용 답안입니다. 실제 시험에서는 발문과 평가준거에 맞게 핵심 주장과 사례를 선택하여 제한시간에 맞춰 작성하세요. 기존 60분 연습 기준의 목표는 공백 제외 2,300~2,800자입니다.</p></div>';}
function draftCountText(value,q){return handwritingChars(value).toLocaleString("ko-KR")+'자 (공백 제외) · '+String(value).length.toLocaleString("ko-KR")+'자 (포함)'+(q&&isPrimary(q)?' · 목표 2,300~2,800자':'')+' · 브라우저에 자동 저장';}
function model(q){return window.ESSAY_MODELS?.[q.id];}
function essayMinutes(){
 const parts=[["5분","문제·준거 파악"],["5분","논지·문단 구성"],["45분","답안 작성"],["5분","검토"]];
 return '<div class="essay-timing">'+parts.map(([v,k],i)=>'<div class="essay-time-part t'+i+'"><strong>'+v+'</strong><span>'+k+'</span></div>').join("")+'</div>';
}
function sourceAnchor(src){
 const [label,id,where]=src;
 const week=window.__PUBLIC_COURSE_PACK?.sources.find(x=>x.id===id)?.week||id.match(/\d\d/)?.[0]||"01";
 return '<a class="essay-source-ref" href="#source-'+E(week)+'" data-src-direct="'+E(id)+'"><strong>'+E(label)+' ↗</strong><span>'+E(where)+'</span></a>';
}
function pageAnchor(id,num,label){
 const src=window.__PUBLIC_COURSE_PACK?.sources.find(x=>x.id===id);
 if(!src?.publicPdf||!Number.isInteger(num)||num<1||num>src.publicPdfPages)return E(label);
 return '<a class="guide-pdf-link" href="'+E(src.publicPdf)+'#page='+num+'" target="_blank" rel="noopener">'+E(label)+' ↗</a>';
}
function guideMap(q){
 if(!q.guideMap?.length)return "";
 return '<section class="lecture-guide-map"><h3>교수 강의안 중심의 답안 구성</h3><p class="guide-map-note">강의안 질문·항목의 띄어쓰기를 정리하고 일부를 묶었습니다. 발표 사례는 강의안의 개념과 역사적 관계를 설명하는 근거로 활용합니다.</p>'+q.guideMap.map((x,i)=>'<div class="guide-map-row"><div class="guide-map-main"><div class="guide-map-caption"><span>교수 강의안</span>'+pageAnchor(x.id,x.page,Number(x.id.slice(1))+'주차 · '+x.page+'쪽')+'</div><strong>'+E(x.guide)+'</strong><p>'+E(x.focus)+'</p></div><div class="guide-map-example"><div class="guide-map-caption"><span>발표자료 활용</span>'+pageAnchor(x.caseId,x.casePage,'사례 '+x.casePage+'쪽')+'</div><p>'+E(x.evidence)+'</p><span class="guide-map-paragraph">답안 '+E(x.paragraph)+'</span></div></div>').join("")+'</section>';
}
function printLinks(){
 return '<div class="writing-footer print-pdfs"><a class="btn sm" href="./data/print/lecture-guide-essays-polished-20261206.pdf" target="_blank" rel="noopener">바탕체 PDF · 8쪽 ↗</a><a class="btn sm" href="./data/print/lecture-guide-essays-2up-polished-20261206.pdf" target="_blank" rel="noopener">2쪽 모아찍기 · 4장 ↗</a><a class="btn sm" href="./data/print/essay-concepts-supplement-2up-20261206.pdf" target="_blank" rel="noopener">문항별 심화해설 · 4장 ↗</a></div>';
}
function modelBody(q,index,includeQuestion){
 const m=model(q);if(!m)return "";
 const chars=m.paragraphs.join("\n\n").length;
 const handwritten=handwritingChars(m.paragraphs.join("\n\n"));
 const total=String(essayGroup(q).length).padStart(2,"0");
 const rubric=q.rubric.map(r=>'<tr><td>'+E(r[0])+'</td><td>'+E(r[2])+'</td><td>'+r[1]+'</td></tr>').join("");
 return '<article id="model-'+E(q.id)+'" class="card essay-model"><header class="essay-model-head"><div class="eyebrow">MODEL ANSWER · '+String(index+1).padStart(2,"0")+' / '+total+'</div><h2>'+E(q.title)+'</h2><div class="essay-model-meta"><span>연습용 50점</span><span>60분</span><span>'+m.paragraphs.length+'문단</span><span>공백 제외 '+handwritten.toLocaleString("ko-KR")+'자 · 포함 '+chars.toLocaleString("ko-KR")+'자</span>'+(isPrimary(q)?'<span>심화 학습용 최종 윤문본</span>':'')+'</div></header>'+(includeQuestion?'<section class="model-prompt"><h3>예상문제</h3><p>'+E(q.prompt)+'</p><h3>연습용 평가준거</h3><div class="model-rubric-wrap"><table class="rubric model-rubric"><thead><tr><th>평가기준</th><th>충족 조건</th><th>배점</th></tr></thead><tbody>'+rubric+'</tbody></table></div></section>':"")+(isPrimary(q)?"":guideMap(q))+'<div class="essay-thesis"><strong>핵심 논지</strong><p>'+E(m.thesis)+'</p></div><div class="essay-model-text"><h3>완성형 모범답안</h3>'+m.paragraphs.map((p,i)=>'<p data-model-paragraph="'+(i+1)+'">'+E(p)+'</p>').join("")+'</div>'+(isPrimary(q)?"":'<div class="essay-model-sources"><h3>근거 자료</h3>'+(q.guideMap?'<div class="eyebrow" style="margin-top:10px">01 · 교수 강의안</div>'+m.sources.filter(x=>x[1].startsWith("L")).map(sourceAnchor).join("")+'<div class="eyebrow" style="margin-top:16px">02 · 발표자료 및 사례</div>'+m.sources.filter(x=>!x[1].startsWith("L")).map(sourceAnchor).join(""):m.sources.map(sourceAnchor).join(""))+'</div>')+'<div class="writing-footer"><small class="subtle">연습용 모범답안 · 교수님의 공식 정답이 아님</small>'+(includeQuestion?link("essay-"+q.id,"60분 직접 작성 →","btn primary sm"):link(essayGroupRoute(q),essayGroup(q).length+"문항 모범답안 모아보기 →","btn sm"))+'</div></article>';
}
function modelAnswers(set="primary"){
 const primary=set==="primary",foundation=set==="foundation",comprehensive=set==="comprehensive";
 const questions=primary?C.essays:foundation?(C.foundationEssays||[]):comprehensive?(C.comprehensiveEssays||[]):(C.historicalEssays||[]);
 let html=pageHead(primary?"LECTURE GUIDE / FOUR ESSAYS":foundation?"FOUNDATION PRACTICE":comprehensive?"COMPREHENSIVE PRACTICE":"HISTORICAL INQUIRY PRACTICE",primary?"논증형 심화 예상문제·모범답안 4편":foundation?"기초형 논술·모범답안 6편":comprehensive?"이전 포괄형 4문항":"이전 역사적 탐구형 6문항",primary?"문제별 중심 주장을 세우고 역사적 근거를 연결한 확장 답안입니다. 본문 학습에 집중할 수 있도록 관련 자료 목록을 제외했습니다.":"이전 학습용 문제 세트입니다. 최신 학습은 교수 강의안 중심 4문항으로 진행합니다.");
 html+='<div class="writing-footer">'+(primary?link("comprehensive-answers","이전 포괄형 4문항","btn sm")+link("historical-answers","이전 탐구형 6문항","btn sm")+link("foundation-answers","이전 기초형 6문항","btn sm"):link("model-answers","최신 강의안 중심 4문항 →","btn primary"))+'</div>';
 html+='<div class="notice"><strong>실전 연습시간: 문항당 60분</strong><br>문제·평가준거·모범답안은 학습용입니다. 문제의 중심 질문에 답하도록 개념과 역사적 사례를 연결했습니다. 확장본을 학습한 뒤 실제 시험의 발문과 평가준거에 따라 답안을 구성하세요. 11주차는 제외했습니다.</div>'+essayMinutes()+(primary?writingPace()+printLinks():'');
 html+='<nav class="model-quick" aria-label="문항 빠른 이동">'+questions.map((q,i)=>'<button class="btn sm" data-model-jump="'+E(q.id)+'">'+(i+1)+'. '+E(q.title)+'</button>').join("")+'</nav>';
 html+='<div class="model-answer-list">'+questions.map((q,i)=>modelBody(q,i,true)).join("")+'</div>';
 return html;
}
function essayCard(q,index){
 const draft=state.drafts[q.id]||"";
 const hasDraft=draft.trim().length>20;
 return '<a href="#essay-'+q.id+'" class="card interactive"><div class="card-footer" style="border:0;margin:0;padding:0 0 14px"><span class="number-tag">ESSAY '+String(index+1).padStart(2,"0")+'</span><span class="tag green">50점 · 60분</span></div><h3>'+E(q.title)+'</h3><p>'+E(q.short)+'</p><div class="tag-row">'+q.weeks.map(w=>'<span class="tag">'+E(w)+'주차</span>').join("")+'</div><div class="card-footer"><small>'+(hasDraft?"초안 작성 중 · "+draft.length.toLocaleString()+"자":"모범답안 "+(model(q)?.paragraphs.length||0)+"문단")+'</small><span class="number-tag">WRITE ↗</span></div></a>';
}
function essays(){
 let html=pageHead("ESSAY STUDIO / 2 × 50 POINTS","논술 실전 연습실","교수 강의안의 질문과 핵심 개념에 기반한 포괄형 예상문제 4개입니다. 발표자료를 사례와 논증의 근거로 활용합니다.");
 html+='<div class="notice"><strong>시험문제에는 평가준거가 제시될 예정입니다.</strong><br>실제 시험에서는 제시된 준거를 읽고 문단에 대응시키세요. 여기의 항목별 50점 배점은 답안 연습을 위한 임의 준거이며 교수님 공식 배점이 아닙니다.</div>';
 html+=essayMinutes()+writingPace()+'<div class="writing-footer">'+link("model-answers","강의안 중심 예상문제·모범답안 4편 ↗","btn primary")+link("comprehensive-answers","이전 포괄형 문제","btn sm")+link("historical-answers","이전 탐구형 문제","btn sm")+link("foundation-answers","이전 기초형 문제","btn sm")+'</div><div class="grid-two">'+C.essays.map(essayCard).join("")+'</div>';
 html+=sectionTitle("50점 논술 답안의 기본 구조");
 html+='<div class="path">'+[["01","의문 파악","무엇이 설명되어야 하는가"],["02","개념과 기준","어떤 관점에서 볼 것인가"],["03","역사적 설명","왜 나타났고 어떻게 연결되는가"],["04","근거 검토","자료로 어디까지 말할 수 있는가"],["05","결론","현재 이해·미래 전망"]].map(a=>'<div class="path-step"><span class="path-index">'+a[0]+'</span><strong>'+a[1]+'</strong><p>'+a[2]+'</p></div>').join("")+'</div>';
 html+='<div class="notice"><strong>저장 안내</strong><br>작성한 답안은 이 브라우저의 로컬 저장공간에만 저장됩니다. 개인정보 보호를 위해 서버 전송과 AI 자동 채점은 수행하지 않습니다. 완성한 답안은 “MD 내보내기”로 파일을 저장하세요.</div>';
 return html;
}
function essayEditor(q){
 const group=essayGroup(q);
 const i=group.indexOf(q);
 const draft=state.drafts[q.id]||"";
 let checked=state.checks[q.id]||{};
 const sum=q.rubric.reduce((a,r)=>a+r[1],0);
 let html=pageHead("PRACTICE ESSAY / "+String(i+1).padStart(2,"0")+" OF "+String(group.length).padStart(2,"0"),"논술 연습실","맥락과 평가준거를 기준으로 직접 작성하고, 스스로 증거의 강도와 주제 연결을 검토하세요.");
 html+='<div class="writing-footer">'+link(isPrimary(q)?"essays":essayGroupRoute(q),"← 전체 논술","btn sm")+'<div class="switcher">'+group.map(z=>'<button class="'+(z.id===q.id?"active":"")+'" data-jump="'+E(z.id)+'">'+E(z.id.toUpperCase())+'</button>').join("")+'</div></div>';
 html+='<div class="essay-layout"><div class="essay-editor"><div class="card"><div class="prompt-heading"><div class="eyebrow">INTEGRATIVE ESSAY · 50 POINTS · 60 MINUTES</div><h2>'+E(q.title)+'</h2><p>'+E(q.prompt)+'</p></div>'+essayMinutes()+(isPrimary(q)?writingPace():'')+'<div class="writing-footer"><span class="subtle" style="font-size:12px">모범답안은 직접 작성 후 아래에서 비교할 수 있습니다.</span>'+btn("모범답안 바로보기 ↓","showModel","btn light sm")+'</div><div class="tag-row">'+q.weeks.map(w=>'<span class="tag green">제'+E(w)+'주차</span>').join("")+'</div><div class="writing-steps"><span>① 주장 한 문장</span><span>② 시대적 맥락</span><span>③ 역사적 관계 설명</span><span>④ 근거·반론</span><span>⑤ 결론</span></div><label for="essayDraft" class="eyebrow">MY ESSAY / 직접 작성</label><textarea class="writing-area" id="essayDraft" spellcheck="true" placeholder="첫 문단에서 질문에 대한 자신의 주장을 밝히세요. 다음 문단에서는 해당 시대의 조건과 구체적 사건을 활용해 주제들의 관계를 논증합니다.&#10;&#10;답안은 이 브라우저에만 자동 저장됩니다.">'+E(draft)+'</textarea><div class="writing-footer"><span class="writing-counter" id="draftCounter">'+E(draftCountText(draft,q))+'</span><div class="writing-actions">'+btn("답안 복사","copyEssay","btn sm")+btn("MD 내보내기","downloadEssay","btn sm primary")+'</div></div></div>';
 html+='<div class="card" style="margin-top:15px"><div class="writing-footer"><h3 style="margin:0">문단 설계 참고</h3>'+btn("개요 보기","toggleOutline","btn sm")+'</div><div id="outlineWrap" hidden><div class="outline-box"><strong>문단별 논증 순서</strong>'+q.outline.map((x,i)=>(i+1)+". "+E(x)).join("<br>")+'</div><div class="notice"><strong>답안 작성 시 검토사항</strong><br>'+q.pitfalls.map(E).join("<br>")+'</div></div></div>'+modelBody(q,i,false)+'</div>';
 html+='<aside class="essay-side"><div class="side-summary"><h3>연습용 평가준거 · 총 '+sum+'점</h3><table class="rubric"><thead><tr><th>평가 기준</th><th>배점</th></tr></thead><tbody>'+q.rubric.map(r=>'<tr><td><strong>'+E(r[0])+'</strong><br><span class="subtle">'+E(r[2])+'</span></td><td>'+r[1]+'</td></tr>').join("")+'</tbody></table></div>';
 html+='<div class="side-summary"><h3>스스로 점검하기</h3><div class="self-check">'+q.rubric.map((r,ix)=>'<label><input type="checkbox" data-rubric="'+ix+'" data-essay="'+E(q.id)+'" '+(checked[ix]?"checked":"")+'><span><strong>'+E(r[0])+'</strong><br>'+E(r[2])+'</span></label>').join("")+'</div><div class="score-preview"><strong id="rubricSelf">'+q.rubric.reduce((a,r,i)=>a+(checked[i]?r[1]:0),0)+'</strong><small>/ '+sum+' 점검 항목 충족 표시</small></div><p style="font-size:10px;color:var(--muted);margin:9px 0 0">표시 점수는 체크한 준거 배점의 합계일 뿐, 실제 내용의 채점 결과가 아닙니다.</p></div>';
 html+='<div class="side-summary"><h3>학습 근거 찾아보기</h3><div class="mini-toc">'+q.weeks.map(id=>link("week-"+id,"제"+id+"주차 강의 ↗")).join("")+link("method","역사연구 방법 ↗")+'</div></div></aside></div>';
 return html;
}
function apa(){
 let answered=Object.keys(state.apa).filter(id=>String(state.apa[id]||"").trim()).length;
 let html=pageHead("APA 7TH / EXTRA 10 POINTS","APA 가점 연습","저자·연도, 직접·간접 인용, 복수 문헌 및 참고문헌을 작성해 봅니다. 교수님이 제공한 APA 7판 Quick Guide의 공통 규칙을 적용했습니다.");
 html+='<div class="kpi-row">'+kpi("시험 배점","+10","가점 별도 문항")+kpi("학습 범위","APA 7","수업 제공 가이드")+kpi("연습문제",C.apa.length+"개","모두 학습용 문제")+kpi("입력한 답변",answered+"개","브라우저에서만 저장")+'</div>';
 html+='<div class="notice"><strong>진행방법</strong><br>각 질문 아래에 답을 직접 작성하고 “정답과 이유 보기”를 눌러 비교하세요. 실제 시험의 문제 형식은 확인되지 않았습니다. 일부 서지정보는 규칙 연습을 위해 만든 가상 사례입니다.</div>';
 html+='<div class="grid-two">'+C.apa.map((a,i)=>'<div class="apa-question"><div class="apa-question-head"><span>APA 7 · '+String(i+1).padStart(2,"0")+'</span><span>'+ (state.apa[i]?"입력함":"연습")+'</span></div><h3>'+E(a.q)+'</h3><div class="apa-example">'+E(a.context)+'</div><input type="text" data-apa="'+i+'" value="'+E(state.apa[i]||"")+'" aria-label="APA 연습 '+(i+1)+'번 답안" placeholder="여기에 직접 답을 작성하세요"><button class="answer-toggle" data-action="reveal" aria-expanded="false">정답과 이유 보기 ＋</button><div class="apa-answer" hidden><strong>권장 표기</strong><p>'+E(a.answer)+'</p><span>'+E(a.why)+'</span></div></div>').join("")+'</div>';
 html+='<div class="card" style="margin-top:18px"><div class="eyebrow">5-MINUTE RECALL</div><h3>시험 직전 확인할 APA 규칙</h3><div class="grid-two">'+[
   ["저자 1인","(Author, 2022)"],["저자 2인","(Author & Author, 2022)"],["저자 3인 이상","(Author et al., 2022)"],["직접인용","(Author, 2022, p. 45)"],["복수 문헌","첫 저자 알파벳순 + 세미콜론"],["참고문헌","본문에 실제 인용한 자료만 목록에 포함"]
 ].map(a=>'<div class="day-row" style="grid-template-columns:125px 1fr;gap:5px"><strong class="day-num">'+E(a[0])+'</strong><span style="font-size:12px">'+E(a[1])+'</span></div>').join("")+'</div></div>';
 return html;
}
function updateNav(route){
 let active=route==="method"?"method":route.startsWith("week-")?"weeks":(route.startsWith("essay-")||route==="model-answers"||route==="foundation-answers"||route==="historical-answers"||route==="comprehensive-answers")?"essays":route.startsWith("source-")?"sources":route;
 for(const el of links()){
   const act=el.dataset.link===active;el.classList.toggle("active",act);if(act)el.setAttribute("aria-current","page");else el.removeAttribute("aria-current");
 }
 const label={home:"학습실 홈",sources:"원자료 학습실",method:"역사연구",weeks:"주차별 강의",connections:"주제 연결",essays:"논술 연습실",apa:"APA 가점"}[active]||"학습실";
 document.getElementById("crumb").innerHTML="산업인력개발사 <span>/</span> "+E(label);
 document.title=label+" | 산업인력개발사 기말 논술";
}
function render(){
 if(!C){root.innerHTML="<p>강의 콘텐츠를 읽지 못했습니다. 페이지를 새로 고침해 주세요.</p>";return;}
 const route=getRoute();
 try{
   if(route==="home")root.innerHTML=home();
   else if(route==="method")root.innerHTML=readerView(true);
   else if(route==="week-11" || route==="source-11")root.innerHTML=window.SOURCE_READER.render("sources");
   else if(route==="sources" || route.startsWith("source-"))root.innerHTML=window.SOURCE_READER.render(route);
   else if(route==="weeks")root.innerHTML=weeksIndex();
   else if(route.startsWith("week-") && week(route.slice(5)))root.innerHTML=readerView(false,week(route.slice(5)));
   else if(route==="connections")root.innerHTML=connections();
   else if(route==="essays")root.innerHTML=essays();
   else if(route==="model-answers")root.innerHTML=modelAnswers();
   else if(route==="foundation-answers")root.innerHTML=modelAnswers("foundation");
   else if(route==="historical-answers")root.innerHTML=modelAnswers("historical");
   else if(route==="comprehensive-answers")root.innerHTML=modelAnswers("comprehensive");
   else if(route.startsWith("essay-") && findEssay(route.slice(6)))root.innerHTML=essayEditor(findEssay(route.slice(6)));
   else if(route==="apa")root.innerHTML=apa();
   else root.innerHTML=pageHead("NOT FOUND","내용을 찾을 수 없습니다","홈으로 이동해 주세요.")+link("home","학습실 홈 →","btn primary");
   updateNav(route);prog();
   if(route.startsWith("source-")){const strip=root.querySelector(".src-week-strip"),selected=strip?.querySelector(".src-week.selected");if(strip&&selected)strip.scrollLeft=Math.max(0,selected.offsetLeft-strip.offsetLeft-(strip.clientWidth-selected.clientWidth)/2);}
 }catch(err){console.error(err);root.innerHTML="<div class='notice'>페이지 표시 중 오류가 발생했습니다. 새로 고침하거나 홈으로 이동해 주세요.</div>"+link("home","학습실 홈","btn");}
 closeMenu();
 window.scrollTo({top:0,behavior:"instant"});
}
function closeMenu(){rail.classList.remove("open");document.getElementById("modalBackdrop").classList.add("hidden");}
function setTheme(t){state.theme=t==="dark"?"dark":"light";document.documentElement.dataset.theme=state.theme;document.getElementById("themeToggle").textContent=state.theme==="dark"?"☾":"☼";save();}
function toggleTheme(){setTheme(state.theme==="dark"?"light":"dark");}
function closeSearch(){searchOverlay.classList.add("hidden");searchOverlay.setAttribute("aria-hidden","true");searchInput.value="";searchResults.innerHTML="";}
function openSearch(){searchOverlay.classList.remove("hidden");searchOverlay.setAttribute("aria-hidden","false");searchResults.innerHTML=searchHTML("");searchInput.focus();}
function corpus(){
 return [
  {tag:"방법",name:"역사연구의 관점",text:C.methods.lead+" "+C.methods.chapters.map(x=>x.title+" "+x.paragraphs.join(" ")).join(" "),route:"method"},
  ...C.weeks.map(w=>({tag:"제"+w.id+"주차",name:w.title,text:w.focus+" "+w.summary+" "+w.chapters.map(x=>x.title+" "+x.lead+" "+x.paragraphs.join(" ")).join(" "),route:"week-"+w.id})),
  ...C.bridges.map(b=>({tag:"주제 연결",name:b.title,text:b.reason+" "+b.question,route:"connections"})),
  ...C.essays.map(e=>({tag:"논술",name:e.title,text:e.prompt,route:"essay-"+e.id})),
  {tag:"APA",name:"APA 가점 연습",text:C.apa.map(x=>x.q+" "+x.answer).join(" "),route:"apa"}
 ];
}
const searchData=corpus();
function searchHTML(term){
 const query=term.trim().toLowerCase();
 const matches=searchData.filter(x=>!query||[x.name,x.text,x.tag].join(" ").toLowerCase().includes(query)).slice(0,12);
 if(!matches.length)return '<div class="search-empty">일치하는 자료를 찾지 못했습니다. 다른 개념을 검색해 주세요.</div>';
 return matches.map(x=>'<a href="#'+E(x.route)+'" class="search-result"><small>'+E(x.tag)+'</small><strong>'+E(x.name)+'</strong><span>'+E(x.text).slice(0,110)+'…</span></a>').join("");
}
function copyEssay(){
 const p=document.getElementById("essayDraft");if(!p)return;
 const text=p.value;
 if(!text.trim()){toast("복사할 답안을 먼저 작성하세요.");return;}
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>toast("답안을 복사했습니다.")).catch(()=>toast("복사 권한을 확인해 주세요."));
 else{p.select();document.execCommand("copy");toast("답안을 복사했습니다.");}
}
function exportEssay(){
 const qid=getRoute().slice(6);const q=findEssay(qid);if(!q)return;
 const raw=state.drafts[q.id]||"";
 const lines=["# "+q.title,"","작성일: "+new Date().toLocaleDateString("ko-KR"),"","## 연습문제",q.prompt,"","## 작성한 답안",raw,"","## 연습용 평가준거",...q.rubric.map(x=>"- "+x[0]+" ("+x[1]+"점): "+x[2]),"","※ 연습용이며 정진철 교수의 실제 출제문항과 채점표가 아닙니다."];
 const blob=new Blob([lines.join("\n")],{type:"text/markdown;charset=utf-8"});
 const url=URL.createObjectURL(blob);
 const a=document.createElement("a");a.href=url;a.download="산업인력개발사_논술_"+q.id.toUpperCase()+".md";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
 toast("답안을 Markdown 파일로 내보냈습니다.");
}
function updateCounter(){const el=document.getElementById("draftCounter"),txt=document.getElementById("essayDraft");if(el&&txt)el.textContent=draftCountText(txt.value,findEssay(getRoute().slice(6)));}
function updateRubric(){
 const q=findEssay(getRoute().slice(6));if(!q)return;
 const selected=state.checks[q.id]||{};
 const score=q.rubric.reduce((sum,row,i)=>sum+(selected[i]?row[1]:0),0);
 const el=document.getElementById("rubricSelf");if(el)el.textContent=score;
}
root.addEventListener("click",e=>{
 const modelJump=e.target.closest("[data-model-jump]");if(modelJump){document.getElementById("model-"+modelJump.dataset.modelJump)?.scrollIntoView({behavior:"smooth",block:"start"});return;}
 const anchor=e.target.closest("[data-anchor]");
 if(anchor){e.preventDefault();const id=anchor.dataset.anchor;document.getElementById("section-"+id)?.scrollIntoView({behavior:"smooth",block:"start"});document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"});return;}
 const jump=e.target.closest("[data-jump]");if(jump){toRoute("essay-"+jump.dataset.jump);return;}
 const btn=e.target.closest("[data-action]");if(!btn)return;
 switch(btn.dataset.action){
  case "reveal":{const panel=btn.nextElementSibling;if(!panel)return;panel.hidden=!panel.hidden;const expanded=!panel.hidden;btn.setAttribute("aria-expanded",String(expanded));btn.textContent=expanded?"정답·설명 접기 −":"답변·연결 내용 보기 ＋";break;}
  case "toggleOutline":{const panel=document.getElementById("outlineWrap");panel.hidden=!panel.hidden;btn.textContent=panel.hidden?"개요 보기":"개요 접기";break;}
  case "showModel":document.getElementById("model-"+getRoute().slice(6))?.scrollIntoView({behavior:"smooth",block:"start"});break;
  case "copyEssay":copyEssay();break;
  case "downloadEssay":exportEssay();break;
 }
});
root.addEventListener("change",e=>{
 const t=e.target;
 if(t.matches("[data-day]")){state.days[t.dataset.day]=t.checked;save();toast(t.checked?"오늘의 학습을 완료했습니다.":"학습 완료 표시를 해제했습니다.");}
 if(t.matches("[data-complete]")){state.done[t.dataset.complete]=t.checked;save();prog();toast(t.checked?"이 단원을 완료했습니다.":"학습 완료 표시를 해제했습니다.");}
 if(t.matches("[data-rubric]")){
   const id=t.dataset.essay;state.checks[id]=state.checks[id]||{};state.checks[id][t.dataset.rubric]=t.checked;save();updateRubric();
 }
});
root.addEventListener("input",e=>{
 const t=e.target;
 if(t.id==="essayDraft"){const id=getRoute().slice(6);state.drafts[id]=t.value;save();updateCounter();}
 if(t.matches("[data-apa]")){state.apa[t.dataset.apa]=t.value;save();}
});
document.getElementById("menuToggle").addEventListener("click",()=>{rail.classList.toggle("open");document.getElementById("modalBackdrop").classList.toggle("hidden",!rail.classList.contains("open"));});
document.getElementById("themeToggle").addEventListener("click",toggleTheme);
document.getElementById("searchTrigger").addEventListener("click",openSearch);
document.getElementById("searchClose").addEventListener("click",closeSearch);
document.getElementById("modalBackdrop").addEventListener("click",closeMenu);
searchOverlay.addEventListener("click",e=>{if(e.target.matches('[data-dismiss="search"]'))closeSearch();});
searchInput.addEventListener("input",e=>searchResults.innerHTML=searchHTML(e.target.value));
searchResults.addEventListener("click",e=>{if(e.target.closest("a"))closeSearch();});
window.addEventListener("hashchange",render);
document.addEventListener("keydown",e=>{
 const typing=["INPUT","TEXTAREA"].includes(document.activeElement.tagName)||document.activeElement.isContentEditable;
 if(e.key==="/"&&!typing){e.preventDefault();openSearch();}
 if(e.key==="Escape"){closeSearch();closeMenu();}
});
document.documentElement.dataset.theme=state.theme||"light";
document.getElementById("themeToggle").textContent=state.theme==="dark"?"☾":"☼";
if(!location.hash)history.replaceState(null,"","#home");
render();
})();