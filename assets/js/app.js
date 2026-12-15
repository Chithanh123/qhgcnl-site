(() => {
"use strict";
const {el, $, $$, esc, shuffle}=QH;
const main=$("#main"), BASE_TITLE=document.title, fmt=n=>String(n).padStart(2,"0");
const icons={
book:'<path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',
globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
flag:'<path d="M5 21V4c6-5 8 4 15 0v10c-7 4-9-5-15 0"/>',
stack:'<path d="m2 8 10-5 10 5-10 5L2 8Zm0 4 10 5 10-5M2 16l10 5 10-5"/>',
search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
shuffle:'<path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3m4-6c1-2 2-3 4-3h3m-3-3 3 3-3 3"/>',
info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-5h-1m1-4v.3"/>',
expand:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/>',
check:'<path d="m5 12 5 5L20 7"/>',
close:'<path d="m5 5 14 14M5 19 19 5"/>',
clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
print:'<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z"/>',
list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1"/>',
grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',
};
function icon(name){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+icons[name]+'</svg>'}
$$("[data-icon]").forEach(b=>b.insertAdjacentHTML("afterbegin",icon(b.dataset.icon)));
const done = new Set(QH.store(STORE.done)||[]), best = QH.store(STORE.best)||{};
QH.isDone = n=>done.has(n);
QH.setBest=(n,value)=>{best[n]=Math.max(best[n]||0,value); QH.store(STORE.best,best)};
QH.setDone=(n,value)=>{
  value?done.add(n):done.delete(n);
  QH.store(STORE.done,[...done]);
  if($("#mark")) $("#mark").innerHTML=icon("check")+(value?"Đã đọc · Bỏ đánh dấu":"Đánh dấu đã đọc");
  if($("#cards")) drawCards();
};
const covers=[
 ["Khái niệm nước lớn","Thế nào là một nước lớn?","white-house"],
 ["Phân tầng quyền lực","Phân biệt bốn khái niệm cường quốc","kremlin"],
 ["Chính sách đối ngoại","Đặc trưng trong cách các nước lớn hành động","quad-leaders-2021"],
 ["Sự thay đổi sức mạnh","Tương quan lực lượng qua ba giai đoạn","berlin-wall-1989"],
 ["Tác động của toàn cầu hóa","Sự phụ thuộc và những điểm nghẽn","wto-geneva"],
 ["Hợp tác hay xung đột?","Sáu điều kiện chi phối lựa chọn","new-start-2010"],
 ["Tính bị động của nước lớn","Những ràng buộc đối với chính sách","japan-diet"],
 ["Mâu thuẫn giữa các nước lớn","Các hình thức đối đầu trong 35 năm","putin-munich-2007"],
 ["Xung đột và hợp tác","So sánh 15 cặp quan hệ theo thời kỳ","brics-2023"],
 ["Tác động tới quan hệ quốc tế","An ninh, phát triển và luật chơi","eu-parliament"]
];
let compact=!!QH.store('qhgcnl_list');
function drawCards(){
 const grid=$("#cards");
 grid.replaceChildren();
 grid.classList.toggle("compact",compact);
 $("#toggle-list").innerHTML=icon(compact?"grid":"list");
 $("#toggle-list").title=compact?"Xem dạng lưới":"Xem dạng danh sách";
 $("#toggle-list").setAttribute("aria-label",$("#toggle-list").title);
 $("#progress").innerHTML='<span>Đã đọc <b>'+done.size+'/10</b></span><div class="segments">'+QLIST.map((_,i)=>'<i class="'+(i<done.size?"lit":"")+'"></i>').join("")+'</div>';
 covers.forEach(([title,sub,image],i)=>{
   const n=i+1, learned=done.has(n);
   const card=el("article","topic"+(learned?" done":""));
   const a=el("a","",'<div class="photo"><img alt="" src="assets/img/'+image+'.jpg"></div><div class="topic-text"><span class="label">VẤN ĐỀ '+fmt(n)+'</span><h3>'+title+'</h3><div class="topic-desc">'+sub+'</div></div>');
   a.href="#q"+n;
   let label=(learned?"Bỏ đánh dấu":"Đánh dấu đã đọc")+" vấn đề "+n;
   const mark=el("button","mark",icon("check"));mark.title=label;
   mark.setAttribute("aria-pressed",String(learned));mark.setAttribute("aria-label",label);
   mark.onclick=()=>{QH.setDone(n,!learned); $$(".mark")[i].focus({preventScroll:true})};
   card.append(a,mark);
   if(best[n]!=null)a.querySelector(".label").append(el("span","result"," · "+best[n]+"%"));
   grid.append(card);
 });
}
function heroMap(){
  const D=MAP_DATA, cv=$("#atlas"), ctx=cv.getContext("2d");
  cv.width=2000;cv.height=1000;
  ctx.scale(2,2);
  D.dots.forEach(([x,y,c])=>{
    ctx.fillStyle=c?"#57db8b":"#299a61";
    ctx.globalAlpha=(c?.92:.73)*Math.min(1,Math.max(.2,(y-40)/75));
    ctx.beginPath();ctx.arc(x,y,c?1.94:1.75,0,Math.PI*2);ctx.fill();
  });
  ctx.globalAlpha=1;
  const pts=D.caps;
  [[1,6,105],[6,3,32],[3,2,80],[6,5,50],[5,2,37],[2,4,28],[1,2,194]].forEach(([a,b,h],i)=>{
    const [x,y]=pts[a],[u,v]=pts[b];
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+u)/2,Math.min(y,v)-h,u,v);
    ctx.lineWidth=1.7;ctx.strokeStyle=i===6?"#9dffac":"#a6ffcbbb";ctx.stroke();
  });
  Object.values(pts).forEach(([x,y])=>{
    ctx.shadowColor="#57ff86"; ctx.shadowBlur=22;
    ctx.fillStyle="#e2ffbd";ctx.beginPath();ctx.arc(x,y,5.5,0,Math.PI*2);ctx.fill();
    ctx.shadowBlur=0;ctx.strokeStyle="#baffb5";ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,11,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle="#87ffaf70";ctx.beginPath();ctx.arc(x,y,17,0,Math.PI*2);ctx.stroke();
  });
}
function home(){
  document.title=BASE_TITLE;
  main.innerHTML=`
   <section class="hero"><div class="shell hero-in">
    <div class="intro"><div class="eyebrow"><span>1991–2026</span><i></i> QUAN HỆ QUỐC TẾ</div>
    <h1>Quan hệ giữa các nước lớn<br><em>sau Chiến tranh Lạnh</em><span class="cursor"></span></h1>
    <div class="actions"><button class="primary" id="draw">${icon("shuffle")}Chọn ngẫu nhiên</button><button id="info">${icon("info")}Giới thiệu về website</button></div></div>
    <a class="world" href="#map" aria-label="Mở bản đồ tương tác"><canvas id="atlas" aria-hidden="true"></canvas><span>${icon("expand")}Mở bản đồ</span></a>
   </div></section>
   <section class="shell syllabus"><div class="section-head"><h2>Vấn đề tìm hiểu</h2><div id="progress" aria-live="polite"></div><button id="toggle-list"></button></div><div id="cards"></div></section>`;
  heroMap();drawCards();
  $("#toggle-list").onclick=()=>{ compact=!compact; QH.store('qhgcnl_list',compact); drawCards() };
  $("#info").onclick=examInfo;
  $("#draw").onclick=()=>drawExam();
}
const popup=$("#popup"), body=$("#pop-content");
let timer;
function modal(html){ clearInterval(timer); body.innerHTML=html; if(!popup.open)popup.showModal();popup.scrollTop=0 }
function examInfo(){
 modal(`<div class="sec-tag">QHGCNL</div><h2 id="pop-title">Giới thiệu về website</h2>
 <p>Đây là website tự học độc lập về quan hệ giữa các nước lớn sau Chiến tranh Lạnh. Các nhận định và thang so sánh do người biên soạn lựa chọn. Website không đại diện cho bất kỳ cơ sở đào tạo nào.</p>
 <p>Chọn một trong mười vấn đề để xem phân tích hoặc chuyển sang văn bản đọc thành tiếng. Bôi chọn một đoạn để tô sáng hoặc ghi chú. Dữ liệu cá nhân chỉ lưu trong trình duyệt trên trang này.</p>
 <p>Bạn có thể luyện trình bày trong 10 phút và tự đánh giá bằng các tiêu chí gợi ý dưới đây.</p>
 ${rubric()}<p class="muted">Nội dung chỉ mang tính chất minh họa, người tạo website không chịu trách nhiệm về nội dung</p>
 <button class="primary" id="start">${icon("shuffle")} Chọn ngẫu nhiên</button>`);
 $("#start").onclick=()=>drawExam();
}
const oral = QHEXAM;
const scoreText = value => value.toLocaleString("vi-VN", {minimumFractionDigits:1, maximumFractionDigits:1});
const timeText = seconds => fmt(Math.floor(seconds / 60))+":"+fmt(seconds % 60);
const readExamLog = () => oral.normalize(QH.store(oral.key));
function rubric(){
 return oral.criteria.map(([t,v])=>'<div class="rubric"><span>'+t+'</span><b>'+v+'%</b></div>').join("");
}
function examHistory(){
 const log=readExamLog();
 const rows=log.map(entry=>{
   const date=new Date(entry.at);
   const when=date.toLocaleString("vi-VN",{dateStyle:"short",timeStyle:"short"});
   const breakdown=oral.criteria.map(([name],i)=>'<li>'+esc(name)+': <b>'+scoreText(entry.values[i])+'/10</b></li>').join("");
   return `<details class="oral-entry"><summary><span>Vấn đề ${fmt(entry.n)} · ${esc(QDATA[entry.n].short)}</span> <b>${scoreText(oral.score(entry.values))}/10</b></summary>
   <p class="small muted"><time datetime="${date.toISOString()}">${esc(when)}</time> · Thời gian nói: ${timeText(entry.seconds)}</p>
   <ul>${breakdown}</ul><a class="tool" href="#q${entry.n}">Xem lại vấn đề ${entry.n}</a></details>`;
 }).join("");
 const seen=new Set(log.map(entry=>entry.n));
 const missed=QLIST.filter(({n})=>!seen.has(n)).map(({n})=>n);
 modal(`<div class="sec-tag">LUYỆN TRÌNH BÀY</div><h2 id="pop-title">Nhật ký luyện nói</h2>
 <p class="muted">Tối đa 20 lượt tự chấm gần nhất, chỉ lưu trên trình duyệt này. Điểm chỉ dùng để tự đánh giá.</p>
 ${log.length?`<p>Đã tự chấm <b>${seen.size}/10 vấn đề</b> trong các lượt lưu gần đây.</p>`+rows:'<p>Chưa có lượt tự chấm. Hãy chọn một chủ đề để bắt đầu.</p>'}
 <div class="actions"><button type="button" class="primary" id="history-start">${icon("shuffle")}${missed.length&&log.length?"Chọn chủ đề chưa tự chấm":"Chọn chủ đề"}</button></div>`);
 $("#history-start").onclick=()=>drawExam(0,log.length&&missed.length?shuffle(missed)[0]:0);
}
function drawExam(prev, chosen){
 const n=chosen||shuffle(QLIST.filter(q=>q.n!==prev))[0].n, q=QDATA[n], f=shuffle(q.follow)[0];
 modal(`<div class="sec-tag">LUYỆN NÓI · VẤN ĐỀ ${fmt(n)}</div><h2 id="pop-title">${q.title}</h2><p class="original-prompt">${esc(q.prompt)}</p>
 <p class="muted">Trả lời thành tiếng. Mở vấn đề mở rộng khi đã trình bày xong ý chính. Gợi ý chỉ hiện sau khi kết thúc.</p>
 <div class="actions"><b id="timer" role="timer" aria-label="Thời gian còn lại">10:00</b>
 <button type="button" class="primary" id="tick">Bắt đầu</button><button type="button" id="finish-exam" disabled>Kết thúc lượt</button>
 <button type="button" id="again">${icon("shuffle")}Đổi chủ đề</button></div>
 <p id="exam-status" class="small muted" role="status"></p>
 <details><summary>Vấn đề mở rộng</summary><p>${f.q}</p></details>
 <div id="exam-review" hidden></div>`);
 const clock=oral.clock();
 const tick=$("#tick"), finish=$("#finish-exam"), again=$("#again"), status=$("#exam-status"), display=$("#timer"), review=$("#exam-review");
 let started=false, ended=false;
 function showRemaining(){
   display.textContent=timeText(Math.ceil(clock.remaining()/1000));
   if(clock.remaining()<=0)showReview(true);
 }
 function showReview(expired=false){
   if(ended)return;
   ended=true;
   clock.finish();
   clearInterval(timer);
   display.textContent=timeText(Math.ceil(clock.remaining()/1000));
   tick.disabled=true;
   finish.disabled=true;
   status.textContent=expired?"Hết giờ. Bạn có thể đối chiếu và tự chấm.":"Đã kết thúc. Bạn có thể đối chiếu và tự chấm.";
   review.innerHTML=`<details><summary>Đối chiếu ý chính</summary><p>${q.tldr}</p>${outline(n).outerHTML}</details>${reviewNote(q)}
   <details><summary>Gợi ý trả lời vấn đề mở rộng</summary><p>${f.a}</p></details>
   <form id="oral-score" class="oral-score">
    <fieldset><legend>Tự chấm theo tiêu chí gợi ý</legend>
    <p class="small muted">Chọn từ 0 đến 10 cho từng tiêu chí. Điểm tổng tính theo trọng số 40% · 30% · 20% · 10%.</p>
    ${oral.criteria.map(([name,weight,hint],i)=>`<div class="oral-criterion"><label for="oral-criterion-${i}"><b>${esc(name)} · ${weight}%</b><span id="oral-hint-${i}" class="small muted">${esc(hint)}</span></label>
      <select required id="oral-criterion-${i}" name="c${i}" aria-describedby="oral-hint-${i}"><option value="">Chọn điểm</option>${Array.from({length:11},(_,j)=>`<option value="${j}">${j}/10</option>`).join("")}</select></div>`).join("")}
    </fieldset>
    <div class="actions"><button type="submit" class="primary">Lưu điểm tự chấm</button><button type="button" id="review-history">Nhật ký luyện nói</button></div>
    <p id="oral-result" role="status"></p>
   </form><a class="tool" href="#q${n}">Tìm hiểu vấn đề ${n}</a>`;
   review.hidden=false;
   $("#review-history").onclick=examHistory;
   const form=$("#oral-score");
   form.onsubmit=e=>{
     e.preventDefault();
     const fields=$$("select",form);
     if(fields.some(field=>field.value===""))return;
     const values=fields.map(field=>Number(field.value));
     const value=oral.score(values);
     if(value===null)return;
     const entry={n,at:Date.now(),seconds:clock.secondsUsed(),values};
     const stored=QH.store(oral.key,[entry,...readExamLog()].slice(0,20))!==null;
     $("#oral-result").textContent="Điểm tự chấm: "+scoreText(value)+"/10. "+(stored?"Đã lưu vào nhật ký.":"Không lưu được trên trình duyệt này.");
     if(stored){
       fields.forEach(field=>{field.disabled=true});
       $('button[type="submit"]',form).disabled=true;
     }
   };
   $("summary",review).focus();
 }
 tick.onclick=()=>{
   if(clock.remaining()<=0){showReview(true);return}
   if(clock.running()){
     clock.pause();
     clearInterval(timer);
     tick.textContent="Tiếp tục";
     status.textContent="Đã tạm dừng đồng hồ.";
   }else{
     clock.start();
     started=true;
     finish.disabled=false;
     tick.textContent="Tạm dừng";
     status.textContent="Đồng hồ đang chạy.";
     timer=setInterval(showRemaining,200);
   }
   showRemaining();
 };
 finish.onclick=()=>showReview();
 again.onclick=()=>{
   if(started&&!ended&&!window.confirm("Bỏ lượt đang làm và chọn chủ đề khác?"))return;
   drawExam(n);
 };
}
popup.addEventListener("close",()=>clearInterval(timer));
function sources(){
 modal(`<div class="sec-tag">THƯ MỤC</div><h2 id="pop-title">Nguồn tư liệu</h2>
 <p>Nội dung chỉ mang tính chất minh họa, người tạo website không chịu trách nhiệm về nội dung</p>
 <p>Chọn nút “Nguồn” bên cạnh lập luận để xem văn kiện, số liệu hoặc tài liệu nghiên cứu liên quan. Phần nhận định, cách xếp mức và các mô phỏng do website tổng hợp. Một số liên kết học thuật chỉ cung cấp tóm tắt hoặc mục lục.</p>
 <details><summary>Sách tham khảo và dữ liệu bản đồ</summary>
 <p>Bản đồ chấm khái quát vị trí địa lý, không xác định chủ quyền.</p>
 ${sourceLinks(QH.references(["bookSource","naturalSource","atlasSource"]))}</details>
 <p><a href="https://www.consilium.europa.eu/en/council-eu/how-does-the-council-vote/unanimity/" target="_blank" rel="noopener">Hội đồng EU · Các quyết định cần đồng thuận</a></p><h3>Đọc theo chủ đề</h3>
 <p>Mở “Điểm dễ nhầm” ở mỗi vấn đề để xem phần giải thích và tài liệu đối chiếu.</p>
 <details><summary>Tài liệu học thuật theo 10 vấn đề</summary>${QLIST.map(({n})=>'<h4>Vấn đề '+n+' · '+esc(QDATA[n].short)+'</h4>'+sourceLinks(QDATA[n].review.reading)).join('')}</details>
 <h3>Chuyên đề Mỹ và lý thuyết</h3>${sourceLinks(USA.sources)}<h3>Tài liệu về Trung Quốc</h3>${sourceLinks(CHINA.sources)}
 <details><summary>Số liệu về 15 cặp quan hệ</summary>${PAIRS.map(p=>'<h4>'+esc(p.name)+'</h4>'+sourceLinks([PAIR_FACTS[p.id].ref,...(PAIR_FACTS[p.id].rowRefs||[]),...[PAIR_FACTS[p.id].goods,PAIR_FACTS[p.id].extra].filter(Boolean).map(x=>x.ref)])).join('')}</details>
 <details><summary>Văn kiện và quan điểm đối ngoại của Việt Nam</summary>${sourceLinks([...DOCUMENTS.congress,...QH.references(["Q.9.1","Q.9.2","C.20"]),...DOCUMENTS.vnUkraine])}</details>
 <details><summary>Cam kết an ninh và văn kiện về Ukraine</summary>${sourceLinks([...DOCUMENTS.alliance,...DOCUMENTS.ukraine,...QH.references(["bud","bud2","tri3","tri22"])])}</details>
 <details><summary>Tư liệu đại sự ký và bản đồ</summary>${sourceLinks(Object.entries(ATLAS_REFS).filter(([k])=>!["bookSource","naturalSource","atlasSource"].includes(k)).map(([,row])=>row))}</details>
 <h3>Ảnh tư liệu</h3><p>Ảnh từ Wikimedia Commons. Ảnh bìa đã cắt khung và phủ tông xanh. Chọn tên tác giả để xem bản gốc.</p>${Object.keys(window.CREDITS||{}).map(k=>'<div class="attribution"><img alt="" loading="lazy" src="assets/img/'+k+'">'+QH.credit(k)+'</div>').join("")}`);
}
function reviewNote(q){
 const r=q.review;
 return `<details class="lecture-note"><summary><span>Điểm dễ nhầm</span><strong>${esc(r.point)}</strong></summary>
 <div><p>${esc(r.evidence)}</p>${sourceLinks(r.reading)}
 <a class="review-link" href="#practice-13">Xem 10 điểm dễ nhầm →</a></div></details>`;
}
function sourceLinks(sources){
 const rows=Array.from(new Map(sources.map(row=>[row[1],row])).values());
 return '<ul>'+rows.map(([name,url])=>'<li><a href="'+esc(url).replaceAll('"','&quot;')+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a></li>').join("")+'</ul>';
}
$("#source-btn").onclick=sources;
  function renderBlocks(blocks, root, n, mediaRoot) {
    const qd=QDATA[n];
    blocks.forEach(function (b) {
      if (b.h) root.appendChild(el("h2", "block", b.h));
      else if (b.h3) root.appendChild(el("h3", "sub", b.h3));
      else if (b.p) root.appendChild(el("p", b.cls || "", b.p));
      else if (b.callout) root.appendChild(QH.callout(b.callout, b.amber));
      else if (b.table) root.appendChild(QH.tbl(b.table.head, b.table.rows || (b.table.ref ? qd[b.table.ref] : []), b.table.first));
      else if (b.stats) root.appendChild(QH.statRow(b.stats));
      else if (b.ul) { var ulb = el("ul", "plain"); ulb.innerHTML = b.ul.map(function (x) { return "<li>" + x + "</li>"; }).join(""); root.appendChild(ulb); }
      else if (b.cases) {
        root.append(QH.selectDetail(b.cases, function(det, [label, paragraph, sources]) {
          const refs=sources.map(id=>qd.review.reading[id-1]);
          det.append(el("h4","",esc(label)),el("p","",esc(READINGS[n][paragraph-1])+QH.cite(refs)));
        }, {cls:"reading-cases", label:row=>esc(row[0])}));
      }
      else if (b.widget) {
        var w = el("div", "widget");
        root.appendChild(w);
        try { (QH.W[b.widget] || function (r) { r.innerHTML = "<p class='muted'>[widget chưa có: " + b.widget + "]</p>"; })(w, qd); }
        catch (err) { w.innerHTML = "<p class='red'>[Lỗi widget " + esc(b.widget) + ": " + esc(err.message) + "]</p>"; if (window.console) console.error(err); }
      }
      else if (b.media) (mediaRoot || root).appendChild(QH.mediaGrid(b.media));
      else if (b.china) root.appendChild(QH.chinaBox(b.china+QH.chinaEvidence(n)));
      if (b.annotation) root.appendChild(el("p","small muted",esc(b.annotation)));
      if (b.sources) root.appendChild(el("p", "small", QH.doc(b.sources, "Nguồn đối chiếu")));
    });
  }
  // The third outline field is the last paragraph, numbered from one.
  function passage(n, part) {
    const items=QDATA[n].outline;
    const start=part===1?0:items[part-2][2], [title,,end]=items[part-1];
    const range=start+1===end?String(end):[start+1,end].join("–");
    const q=QDATA[n];
    const sources=new Map(q.blocks.flatMap(b=>b.cases||[]).map(([,paragraph,ids])=>[paragraph,ids]));
    const body=READINGS[n].slice(start,end).map((s,i)=>{
      const ids=sources.get(start+i+1);
      return "<p>"+esc(s)+(ids?QH.cite(ids.map(id=>q.review.reading[id-1])):"")+"</p>";
    }).join("");
    return {title:esc(title),range,body};
  }
  function practiceReading({n,part,us,china,review}) {
    const button=el("button","read-argument",icon("book")+"Đọc lập luận · Vấn đề "+n);
    button.type="button";
    button.onclick=()=>{
      const {title,range,body}=passage(n,part);
      const topic=QDATA[n];
      const example=us?topic.us.text:china?topic.blocks.find(b=>b.china).china:review?esc(topic.review.evidence):"";
      const context=example?'<aside class="callout"><b>'+(us?"Chuyên đề Mỹ":china?"Chuyên đề Trung Quốc":"Điểm dễ nhầm")+'</b><p>'+example+'</p></aside>':"";
      const refs=[...topic.review.reading,...(us?QH.usSources(n):china?QH.references(CHINA.appRefs[n-1]):[]),...([8,9].includes(n)?DOCUMENTS.congress:[])];
      modal('<div class="sec-tag">VẤN ĐỀ '+fmt(n)+' · ĐOẠN '+range+'</div><h2 id="pop-title">'+title+'</h2>'+
        '<div class="argument-body">'+body+'</div>'+context+'<details><summary>Nguồn của vấn đề '+n+'</summary>'+
        sourceLinks([...new Map(refs.map(r=>[r[1],r])).values()])+'</details>');
    };
    return button;
  }
  function outline(n) {
    var ol = el("ol", "outline");
    QDATA[n].outline.forEach(function (it,i) {
      var m = /^([IVX]+\.)\s*(.*)$/.exec(it[0]);
      var li = el("li", "", m ? "<b class='amber'>" + m[1] + "</b> " + m[2] : "<b>" + it[0] + "</b>");
      if (it[1] && it[1].length) { var sub = el("ul"); it[1].forEach(function (s) { sub.appendChild(el("li", "", s)); }); li.appendChild(sub); }
      const {range,body}=passage(n,i+1);
      li.append(el("details","argument","<summary>Đọc lập luận · đoạn "+range+"</summary><div class='argument-body'>"+body+"</div>"));
      ol.appendChild(li);
    });
    return ol;
  }

  /* ================= QUIZ (dùng chung) ================= */
  function quizUI(root, pool, opts) {
    opts = opts || {};
    var S = { deck: shuffle(pool), i: 0, right: 0, lives: opts.nolives ? Infinity : 3, streak: 0 };
    var shell = el("div", "quiz-shell" + (opts.inline ? " inline" : ""));
    shell.innerHTML =
      '<div class="quiz-head"><div class="quiz-stat">' + (opts.inline ? "" : 'ĐIỂM <b data-s="score">0</b> · CHUỖI <b data-s="streak">0</b> · <span class="lives" data-s="lives"></span> · ') + 'MỤC <b data-s="idx">1</b>/<b data-s="total">' + S.deck.length + "</b></div></div>" +
      '<div class="quiz-q" data-s="q"></div><div class="answers" data-s="a"></div><div class="quiz-msg" role="status" data-s="msg"></div>' +
      '<button class="quiz-next" data-s="next">Tiếp theo</button><div class="quiz-complete" data-s="done"></div>';
    root.appendChild(shell);
    function g(k) { return $('[data-s="' + k + '"]', shell); }
    function stats() {
      if (!opts.inline) g("score").textContent = S.right * 10;
      if (!opts.inline) g("streak").textContent = S.streak;
      if (!opts.nolives) g("lives").textContent = "\u2665".repeat(Math.max(0, S.lives)) + "\u2661".repeat(Math.max(0, 3 - S.lives));
      g("idx").textContent = Math.min(S.i + 1, S.deck.length);
    }
    function show() {
      if (S.i >= S.deck.length || S.lives <= 0) return finish();
      var q = S.deck[S.i], locked = false;
      g("q").innerHTML = '<span class="cat">[ VẤN ĐỀ ' + q.n + " ]</span>" + q.t;
      g("msg").textContent = ""; g("msg").className = "quiz-msg"; g("next").style.display = "none";
      g("a").innerHTML = "";
      shuffle(q.a.map(function (t, j) { return { t: t, ok: j === 0 }; })).forEach(function (o) {
        var b = el("button", "ans", o.t); b.dataset.correct=String(o.ok);
        b.addEventListener("click", function () {
          if (locked) return; locked = true;
          $$(".ans", g("a")).forEach(function (x) { if (x.dataset.correct === "true") x.classList.add("right"); x.disabled = true; });
          if (o.ok) { S.right++; S.streak++; g("msg").innerHTML = "Đúng — <span class='muted'>" + q.why + "</span>"; g("msg").classList.add("granted"); }
          else { b.classList.remove("right"); b.classList.add("wrong"); S.streak = 0; S.lives--; g("msg").innerHTML = "Chưa đúng — <span class='muted'>" + q.why + "</span>"; g("msg").classList.add("denied"); }
          $$(".ans", g("a")).forEach(function (x) { if (!x.classList.contains("right") && !x.classList.contains("wrong")) x.classList.add("dim"); });
          if(q.sources) g("msg").append(el("span","",QH.doc(q.sources)));
          g("msg").append(practiceReading(q));
          stats(); g("next").style.display = "inline-block"; g("next").textContent=S.i+1>=S.deck.length||S.lives<=0?"Xem kết quả":"Tiếp theo"; g("next").focus({preventScroll:true});
        });
        g("a").appendChild(b);
      });
      stats();
    }
    function finish() {
      g("q").innerHTML = ""; g("a").innerHTML = ""; g("msg").textContent = ""; g("next").style.display = "none";
      var total = Math.min(S.i,S.deck.length), dead = S.lives <= 0, pct = Math.round(S.right / total * 100);
      var rank = dead ? "Hết lượt" : pct === 100 ? "Chính xác toàn bộ!" : pct >= 70 ? "Khá tốt!" : "Hãy ôn lại những ý còn thiếu";
      g("done").style.display = "block";
      g("done").innerHTML = '<div class="big">' + rank + "</div><p class='muted'>Đúng <b class='hl'>" + S.right + "</b> / " + total + (opts.inline ? "" : " · điểm " + S.right * 10) + (dead ? " · hết mạng" : "") + "</p>";
      if (opts.onFinish) opts.onFinish(g("done"), pct, dead);
      var rb = el("button", "mini-btn", "&#8635; Làm lại");
      rb.addEventListener("click", function () { S = { deck: shuffle(pool), i: 0, right: 0, lives: opts.nolives ? Infinity : 3, streak: 0 }; g("done").style.display = "none"; show(); shell.scrollIntoView({block:"start"}); });
      g("done").appendChild(rb);
    }
    g("next").addEventListener("click", function () { S.i++; show(); shell.scrollIntoView({block:"start"}); });
    show();
  }


function reading(n){
 const title=QDATA[n].title;
 document.title="Văn bản · "+QDATA[n].short+" | QHGCNL";
 main.innerHTML=`<div class="read-controls"><a class="tool" href="#q${n}">Xem bản tương tác</a></div>`;
 const article=el("article","speech");
 article.append(el("h1","",esc(title)),el("p","original-prompt",esc(QDATA[n].prompt)),...READINGS[n].map(text=>el("p","",esc(text))));
 main.append(article);
}
function question(n){
 const qd=QDATA[n];
 document.title="Vấn đề "+n+" · "+qd.short+" | QHGCNL";
 const box=main;
 box.innerHTML=`<div class="sec-tag"><a href="#home">TỔNG QUAN</a> &nbsp; / &nbsp; VẤN ĐỀ ${fmt(n)} / 10</div>
 <h1>${qd.title}</h1><p class="original-prompt">${esc(qd.prompt)}</p>
 <div class="actions"><a class="primary" href="#q${n}-read">${icon("book")}Chỉ văn bản</a><button id="mark">${icon("check")}${done.has(n)?"Đã đọc · Bỏ đánh dấu":"Đánh dấu đã đọc"}</button><button id="print">${icon("print")}In</button><button id="choose">${icon("list")}Chọn vấn đề</button><button id="exam-this">${icon("clock")}Luyện nói</button></div>`;
 $("#mark").onclick=()=>QH.setDone(n,!done.has(n));
 $("#print").onclick=()=>window.print();
 $("#exam-this").onclick=()=>drawExam(0,n);
 $("#choose").onclick=()=>{modal('<h2 id="pop-title">Vấn đề tìm hiểu</h2>'+covers.map(([title],i)=>'<a class="hit" href="#q'+(i+1)+'"><b>'+fmt(i+1)+'</b> '+title+'</a>').join(''))};
    var sub = el("nav", "q-subnav");
    [["q-quick", "Trả lời nhanh"], ["q-outline", "Dàn ý"], ["q-analysis", "Phân tích"], ["q-media", "Tư liệu"], ["q-follow", "Hỏi thêm"], ["q-check", "Tự kiểm tra"]].forEach(function (s) {
      var a = el("a", "", s[1]); a.href = "#q" + n + "-" + s[0]; sub.appendChild(a);
    });
    box.appendChild(sub);

    var quick = el("div", "panel bright"); quick.id = "q-quick";
    quick.appendChild(el("div", "panel-title", "TRẢ LỜI TRONG 60 GIÂY"));
    quick.appendChild(el("div", "tldr", qd.tldr+QH.cite([...qd.review.reading,...([8,9].includes(n)?DOCUMENTS.congress:[])],"Tài liệu đối chiếu")));
    var kw = el("div", "tagrow");
    qd.keywords.forEach(function (k) { kw.appendChild(el("span", "chip", k)); });
    quick.appendChild(kw);
    box.appendChild(quick);
    box.insertAdjacentHTML("beforeend",reviewNote(qd));
    const lookup=["","1","6","2","triangle","cn-eu","us-cn","us-cn","cn-jp","cn-ru","triangle"][n];
    const headline=lookup==="triangle"?"Mỹ – Nga – Trung Quốc":MAPPOWERS[lookup]?.name||PAIRS.find(p=>p.id===lookup).name;
    box.insertAdjacentHTML("beforeend",'<a class="review-link" href="#history-'+lookup+'">Đại sự ký · '+headline+' ↗</a>');
    const example = el("aside","us-example");
    example.append(el("a","","Chuyên đề Mỹ  ↗"),el("h3","",qd.us.topic),el("p","",qd.us.text+QH.cite(QH.usSources(n))),
        el("details","", "<summary>Chứng cứ và giới hạn</summary><p>"+qd.us.limit+"</p>"+sourceLinks(QH.usSources(n))));
    example.firstChild.href="#us";
    box.append(example);

    var ol = el("div"); ol.id = "q-outline";
    ol.appendChild(el("h2", "block", "DÀN Ý TRẢ LỜI"));
    ol.appendChild(outline(n));
    box.appendChild(ol);

    var an = el("div"); an.id = "q-analysis";
    an.appendChild(el("h2", "block", "PHÂN TÍCH VÀ MINH HỌA"));
    var med = el("div"); med.id = "q-media";
    med.appendChild(el("h2", "block", "TƯ LIỆU HÌNH ẢNH VÀ VIDEO"));
    var blocks = qd.blocks.filter((b,i)=>!b.h || !(qd.blocks[i+1]?.media || /^Tư liệu/i.test(b.h)));
    renderBlocks(blocks, an, n, med);
    box.appendChild(an);
    if (med.children.length > 1) box.appendChild(med);

    var fo = el("div"); fo.id = "q-follow";
    fo.appendChild(el("h2", "block", "VẤN ĐỀ MỞ RỘNG"));
    fo.appendChild(QH.accordion(qd.follow.map(function (f) { return { tag: "?", t: f.q, build: function (b) { b.appendChild(el("p", "small", f.a)); } }; }), false));
    fo.appendChild(QH.callout("<b>Bí quyết trình bày về chủ đề</b><br>" + qd.tip, true));
    box.appendChild(fo);

    var ck = el("div"); ck.id = "q-check";
    ck.appendChild(el("h2", "block", "TỰ KIỂM TRA NHANH"));
    var pool = window.QUIZ.filter(function (q) { return q.n === n; });
    const sample=shuffle(qd.outline.map((_,i)=>shuffle(pool.filter(x=>x.part===i+1))[0]));
    quizUI(ck, sample, { inline: true, nolives: true, onFinish: function (doneBox, pct) {
      QH.setBest(n, pct);
      var m = el("button", "mini-btn", "Đánh dấu đã đọc");
      m.style.marginLeft = "10px";
      m.addEventListener("click", function () { QH.setDone(n, true); m.textContent="Đã đánh dấu"; });
      doneBox.appendChild(m);
    } });
    var more = el("a", "small", "Luyện thêm về vấn đề " + n + "");
    more.href = "#practice-" + n;
    var pm = el("p"); pm.appendChild(more); ck.appendChild(pm);
    box.appendChild(ck);


 box.appendChild(el("div","q-nav",'<a class="tool" href="#home">Tất cả vấn đề</a>'+(n>1?'<a class="tool" href="#q'+(n-1)+'">Vấn đề '+(n-1)+'</a>':'')+(n<10?'<a class="tool" href="#q'+(n+1)+'">Vấn đề '+(n+1)+'</a>':'<a class="tool" href="#practice">Luyện tập</a>')));
}
function practice(presetN){
 document.title="Luyện tập | QHGCNL";
 const box=main;
 box.innerHTML=`<div class="sec-tag">TỰ ĐÁNH GIÁ</div><h1>Luyện tập</h1><p>Chọn một chủ đề hoặc ôn toàn bộ ${QUIZ.length} mục trắc nghiệm và ${CARDS.length} thẻ ghi nhớ. Mỗi lượt trắc nghiệm kết thúc khi bạn hoàn thành tất cả các mục hoặc sai ba lần.</p><div class="actions"><button id="exam" class="primary">${icon("clock")} Luyện nói 10 phút</button><button id="exam-history">${icon("list")} Nhật ký luyện nói</button></div>`;
 $("#exam").onclick=()=>drawExam();
 $("#exam-history").onclick=examHistory;
    function poolFor(items,n){
      if(!n)return items;
      const tag={11:"china",12:"us",13:"review"}[n];
      return items.filter(item=>tag?item[tag]:item.n===n);
    }
    function filterChips(onPick, active) {
      var c = el("div", "chips");
      [{ n: 0, label: "Tất cả" }, {n:13,label:"Điểm dễ nhầm"}, {n:12,label:"Hoa Kỳ"}, {n:11,label:"Trung Quốc"}].concat(window.QLIST.map(function (q) { return { n: q.n, label: "Vấn đề " + q.n }; })).forEach(function (o) {
        var b = el("button", "chip click" + (o.n === active ? " on" : ""), o.label);
        b.dataset.n = o.n;
        b.addEventListener("click", function () { $$(".chip", c).forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); onPick(o.n); });
        c.appendChild(b);
      });
      return c;
    }

    var quizPane = el("div");
    var qChips = filterChips(function (n) { startQuiz(n); }, presetN);
    var qHolder = el("div");
    quizPane.appendChild(qChips); quizPane.appendChild(qHolder);

    function startQuiz(n) {

      qHolder.innerHTML = "";
      var pool = poolFor(window.QUIZ,n);
      quizUI(qHolder, pool, { lives: 3, onFinish: function (doneBox, pct, dead) { if (n && n<=10 && !dead) { QH.setBest(n, pct); } if (n && n<=10 && !dead) { var m = el("p", "small muted", "&#10003; Điểm tốt nhất của vấn đề " + n + ": " + best[n] + "%. "); doneBox.appendChild(m); } } });
    }
    startQuiz(presetN);

    var cardPane = el("div");
    var cHolder = el("div", "fc-grid");
    var tools = el("div", "fc-controls");
    var sh = el("button", "mini-btn", "Trộn lại");
    var all = el("button", "mini-btn", "Lật tất cả");
    tools.appendChild(sh); tools.appendChild(all);
    all.addEventListener("click", function () { var any = $$(".flip", cHolder).some(function (x) { return !x.classList.contains("flipped"); }); $$(".flip", cHolder).forEach(function (x) { x.classList.toggle("flipped", any); x.setAttribute("aria-pressed",String(any)); }); });
    sh.addEventListener("click", function () { buildCards(curC[0]); });
    var curC = [presetN];
    var cChips = filterChips(function (n) { curC[0] = n; buildCards(n); }, presetN);
    function buildCards(n) {
      cHolder.innerHTML = "";
      shuffle(poolFor(window.CARDS,n)).forEach(function (c) {
        const unit=el("div","study-card");
        unit.append(QH.flip(esc(c.f) + '<span class="en">' + esc(c.e) + "</span>", esc(c.b)),practiceReading(c));
        if(c.sources) unit.append(el("div","small",QH.doc(c.sources)));
        cHolder.appendChild(unit);
      });
    }
    buildCards(presetN);
    cardPane.appendChild(cChips); cardPane.appendChild(tools); cardPane.appendChild(cHolder);

    box.appendChild(QH.tabs([
      { label: "Trắc nghiệm", build: function (p) { p.appendChild(quizPane); } },
      { label: "Thẻ ghi nhớ", build: function (p) { p.appendChild(cardPane); } },
    ]));
  }


let selectPair;
function historyPage(){
 const {PAIRS,MAPPOWERS,POLICIES,TRIANGLE}=window;
 const filter=location.hash.slice(9), code=Number(filter);
 const mode=filter==="triangle"?"triangle":POLICIES[code]?"policy":"pairs";
 const pair=PAIRS.find(p=>p.id===filter)||PAIRS[0];
 const name=mode==="pairs"?pair.name:mode==="triangle"?"Mỹ – Nga – Trung Quốc":MAPPOWERS[code].name;
 document.title="Đại sự ký · "+name+" | QHGCNL";
 const link=(id,title,active)=>'<a class="chip click'+(active?' on" aria-current="page"':'"')+' href="#history-'+id+'">'+title+'</a>';
 main.innerHTML='<div class="sec-tag">TRA CỨU &nbsp; / &nbsp; 1991–2026</div><h1>Đại sự ký</h1>'+
  '<nav class="chron-modes" aria-label="Nội dung đại sự ký">'+
  [["us-cn","15 cặp song phương","pairs"],["triangle","Mỹ – Nga – Trung Quốc","triangle"],["1","Chính sách đối ngoại","policy"]].map(([id,t,m])=>'<a href="#history-'+(m===mode?(filter||id):id)+'"'+(mode===m?' aria-current="page"':'')+'>'+t+'</a>').join('')+'</nav>';
 if(mode==="pairs"){
  main.append(el("div","chips",PAIRS.map(p=>link(p.id,p.name,p===pair)).join("")),el("h2","block",pair.name),
    el("p","muted","Chọn mốc thương mại để xem số liệu hai chiều, hợp tác và bất đồng trong cùng giai đoạn."));
 }else if(mode==="policy"){
  const subject=MAPPOWERS[code];
  main.append(el("div","chips",Object.entries(MAPPOWERS).map(([id,p])=>link(id,p.name,+id===code)).join("")),
   el("h2","block",name),el("p","muted",subject.metric+QH.doc(subject.refs,"Nguồn số liệu")));
 }else{
  main.append(el("h2","block","Tam giác Mỹ – Nga – Trung Quốc"),el("p","muted","Ba nước đều là thành viên thường trực Hội đồng Bảo an. Đối chiếu lá phiếu và hành động của từng bên để thấy khi nào ba nước phối hợp, khi nào lập trường tách ra. Tam giác ở đây là cách phân tích quan hệ giữa ba nước."+QH.doc(["U.un"])));
 }
 const choices=el("div","chips chron-filter");
 const content=el("div","chron-content");
 main.append(choices,content);
 const tabs=["Tất cả",...QH.periods];
 function show(k){
   Array.from(choices.children).forEach((b,j)=>{b.classList.toggle("on",j===k);b.setAttribute("aria-pressed",String(j===k))});
   content.replaceChildren();
   for(let i=0;i<3;i++){
     if(k && k!==i+1)continue;
     const block=el("section","chron-period");
     const rows=mode==="pairs"?pair.timeline[i]:mode==="policy"?POLICIES[code].filter((_,j)=>Math.min(j,2)===i).map(([date,t,b,r])=>[date,b,r,t]):TRIANGLE.filter(r=>r[0]===i).map(([,date,t,b,r])=>[date,b,r,t]);
     block.append(el("h3","",QH.periods[i]));
     if(mode==="pairs")block.append(el("p","",pair.sum[i]),el("div","",QH.timeList(rows)),
       el("p","small",'<a class="review-link" href="#map-'+pair.id+'-'+i+'">Thương mại năm '+PAIR_FACTS[pair.id].rows[i][0]+' và quan hệ hai bên ↗</a>'));
     else block.append(el("div","",QH.timeList(rows)));
     if(mode==="triangle")block.append(el("div","",QH.pairLinks(["us-ru","us-cn","cn-ru"].map(id=>[id,i]))));
     content.append(block);
   }
 }
 tabs.forEach((t,i)=>{const b=el("button","chip click",t);b.onclick=()=>show(i);choices.append(b)});show(0);
 main.append(el("p","meta",'Năm 2008 là mốc chuyển tiếp. Phần chính sách tách thêm giai đoạn từ 2017 để làm rõ thay đổi về ưu tiên. <a href="#q4-read">Xem cách phân kỳ</a>.'));
 if(mode==="policy")main.append(el("h3","","Quan hệ song phương"),el("div","chips",PAIRS.filter(p=>p.a===code||p.b===code).map(p=>link(p.id,p.name,false)).join("")));
 main.append(el("div","",QH.qlinks(mode==="pairs"?pair.q:mode==="policy"?[2,3,4,5,7]:[4,6,8,9,10])));
}

function mapPage(){
 document.title="Bản đồ quan hệ | QHGCNL";
 main.innerHTML='<div class="sec-tag">ĐỊA CHÍNH TRỊ &nbsp; / &nbsp; 1991–2026</div><h1>Bản đồ quan hệ</h1><p>Chọn một chủ thể hoặc điểm nóng trên bản đồ để xem phân tích và vấn đề liên quan.</p><div class="actions"><a href="#history" class="tool">Đại sự ký song phương</a><a href="#history-triangle" class="tool">Mỹ – Nga – Trung Quốc</a><a href="#history-1" class="tool">Chính sách đối ngoại</a></div><div class="atlas-detail"></div>';
 QH.mountMap($(".atlas-detail"),{mode:"hotspots"});
 main.append(el("h2","block","15 cặp quan hệ"),el("p","muted","Chọn cặp và giai đoạn để xem sự kiện cùng số liệu năm 2000, 2007 hoặc 2025. Thang đo là nhận định định tính về xu hướng quan hệ. Kim ngạch thương mại chỉ phản ánh một mặt của quan hệ."));
 selectPair=QH.W.pairs(main);
 main.append(el("p","muted","Nguồn bản đồ nền · Natural Earth. Các chấm minh họa vị trí địa lý ở tỷ lệ nhỏ, không thể hiện ranh giới chủ quyền."));
}
function country(us){
 const c=us?USA:CHINA, name=us?"Hoa Kỳ":"Trung Quốc";
 document.title=name+" | QHGCNL";
 main.innerHTML=`<div class="sec-tag">CHUYÊN ĐỀ &nbsp; / &nbsp; ${name.toUpperCase()}</div><h1>${c.title}</h1><p class="lead">${c.intro}</p><div class="actions"><a class="primary" href="#practice-${us?12:11}">Luyện tập chuyên đề</a><a class="tool" href="#q4-q-analysis">So sánh sức mạnh</a><a class="tool" href="${us?"#china":"#us"}">${us?"Chuyên đề Trung Quốc":"Chuyên đề Mỹ"}</a></div>`;
 const jump=el("button","tool","Vận dụng vào 10 vấn đề");
 jump.onclick=()=>{const title=$("#applications");title.focus({preventScroll:true});title.scrollIntoView({block:"start"})};
 $(".actions",main).insertBefore(jump,$(".actions",main).children[1]);
 $(".actions",main).insertAdjacentHTML("beforeend",'<a class="tool" href="#history-'+(us?1:2)+'">Đại sự ký đối ngoại</a>');
 main.append(QH.statRow(c.stats),el("p","small muted",c.statNote+QH.doc(c.statRefs,"Nguồn số liệu")));
 main.append(el("h2","block","Từ nguồn lực đến quyền lực"),el("p","",c.base+QH.doc(c.baseRefs)),
   QH.tabs(c.channels.map(([label,title,body,limit],i)=>({label,build:target=>{
     const refs=QH.references(c.channelRefs[i]);
     target.append(el("h3","",title),el("p","",body+QH.cite(refs)),el("p","",'<b class="hl">Giới hạn</b> · '+limit),
       el("details","references",'<summary>Nguồn đối chiếu</summary>'+sourceLinks(refs)));
   }}))));
 main.append(el("h2","block","Ba giai đoạn"),
   el("p","small muted",'Ở đây, năm 2008 được dùng làm mốc chuyển tiếp giữa hai giai đoạn. <a href="#q4">Xem cách phân kỳ ở vấn đề 4</a>.'));
 main.append(QH.tabs(c.stages.map(([label,title,text],i)=>({label,build:target=>target.append(el("h3","",title),el("p","",text+QH.stageEvidence(us,i)))}))));
 if(c.gdp?.length){
   main.append(el("h2","block","Tương quan kinh tế"),el("p","muted","GDP danh nghĩa, nghìn tỷ USD theo giá hiện hành. Chọn năm để so sánh quy mô của ba nền kinh tế."));
   const max=Math.max(...c.gdp.flatMap(row=>row.slice(1)));
   const control=el("div","chart",'<div class="year"><label for="year">Năm <b id="current-year"></b></label><input id="year" type="range" min="0" max="'+(c.gdp.length-1)+'" value=' +(c.gdp.length-1)+ '></div><div class="data-bars" aria-live="polite"></div>');
   function update(){
     const [year,cn,jp,usa]=c.gdp[$("#year").value];
     const values=us?[usa,cn,jp]:[cn,jp,usa], names=us?["Hoa Kỳ","Trung Quốc","Nhật Bản"]:["Trung Quốc","Nhật Bản","Hoa Kỳ"];
     $("#current-year").textContent=year;$("#year").setAttribute("aria-valuetext",year);
     $(".data-bars").innerHTML=values.map((v,i)=>'<div class="bar-row"><div>'+names[i]+'</div><div class="bar"><div class="bar-fill" style="width:'+(v/max*100)+'%"></div></div><b>'+Number(v).toLocaleString('vi-VN',{maximumFractionDigits:2})+'</b></div>').join("");
     $("#ratio").textContent="Năm "+year+", GDP Mỹ gấp "+(usa/cn).toLocaleString("vi-VN",{maximumFractionDigits:2})+" lần GDP Trung Quốc. So sánh này chịu tác động của tỷ giá và giá cả.";
   }
   {const ratio=el("p","small");ratio.id="ratio";control.append(ratio);}
   main.append(control,el("p","small muted","GDP theo USD hiện hành, giai đoạn 1991–2025. "+QH.doc(["U.gdp"],"Dữ liệu Ngân hàng Thế giới (JSON)")));
   $("#year").oninput=update; update();
 }
 main.append(el("p","small muted","Theo sức mua tương đương, năm 2021 Trung Quốc chiếm 18,9% sản lượng thế giới, Mỹ chiếm 15,5%. Thứ tự có thể thay đổi theo phương pháp tính. "+QH.doc(["Q.4.8"])));
 main.append(el("h2","block","Quan hệ với năm chủ thể còn lại"),el("p","muted","Thang đo là nhận định định tính. Các mốc thương mại năm 2000, 2007 và 2025 minh họa cho từng giai đoạn."));
 QH.W.pairs(main,{focusPower:us?1:2});
 main.append(el("h2","block","Tình huống thảo luận"), QH.accordion(c.cases.map((item,i)=>({t:item.title,build:p=>{
   p.append(el("p","",item.text+QH.caseEvidence(us,i)),el("details","",'<summary>'+item.question+'</summary><p>'+item.answer+QH.caseEvidence(us,i)+'</p>'));
 }})),true),el("h2","block","Tư liệu"),QH.mediaGrid(c.media),el("h2","block","Vận dụng vào 10 vấn đề"));
 main.lastChild.id="applications";main.lastChild.tabIndex=-1;
 main.append(QH.accordion(QLIST.map(({n})=>({t:covers[n-1][0],tag:"Vấn đề "+n,build:p=>{
   const q=QDATA[n];
   const text=us?"<b>"+q.us.topic+"</b><br>"+q.us.text+QH.cite(QH.usSources(n)):q.blocks.find(b=>b.china).china+QH.chinaEvidence(n);
   p.append(el("p","",text));
   if(us)p.append(el("p","small","<b>Giới hạn</b> · "+q.us.limit));
   p.insertAdjacentHTML("beforeend",reviewNote(q)+'<div class="tagrow"><a class="chip click" href="#q'+n+'">Vấn đề '+n+'</a><a class="chip click" href="#q'+n+'-read">Đọc bản văn bản</a></div>');
 }}))));
 main.append(el("h2","block","Đọc thêm"),el("div","references",sourceLinks(c.sources)));
}
const finder=$("#finder"), input=$("#search"), results=$("#results");
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
function plain(o){
 if(Array.isArray(o))return o.map(plain).join(" ");
 if(o&&typeof o==="object")return Object.values(o).map(plain).join(" ");
 return typeof o==="string"?o.replace(/<[^>]+>/g," "):"";
}
let index;
function search(){
 if(!index)index=[
   ...QLIST.map(({n})=>["q"+n,"Vấn đề "+n+" · "+covers[n-1][0],plain([QDATA[n],READINGS[n]])]),
   ["us","Chuyên đề Mỹ · Hoa Kỳ",plain([USA.title,USA.intro,USA.base,USA.channels,USA.stages,USA.cases])],
   ["china","Chuyên đề Trung Quốc",plain([CHINA.title,CHINA.intro,CHINA.base,CHINA.channels,CHINA.cases,CHINA.stages])],
   ...PAIRS.map(p=>["history-"+p.id,"Đại sự ký · "+p.name,plain(p.timeline)]),
   ...Object.entries(POLICIES).map(([code,list])=>["history-"+code,"Chính sách đối ngoại · "+MAPPOWERS[code].name,plain(list)]),
   ["history-triangle","Đại sự ký · Mỹ – Nga – Trung Quốc",plain(TRIANGLE)],
   ["map","Bản đồ và 15 cặp quan hệ",plain([MAPPOWERS,MAPHOTSPOTS,PAIRS,PAIR_FACTS])],
   ["practice-13","Xem 10 điểm dễ nhầm","Tài liệu đối chiếu · Trắc nghiệm và thẻ ghi nhớ"],
   ["practice","Luyện tập","Trắc nghiệm · Thẻ ghi nhớ · Luyện nói · Nhật ký luyện nói · Tự đánh giá"]
 ];
 const q=norm(input.value.trim());
 results.replaceChildren();
 const hits=index.map(([url,title,t])=>{
   const text=norm(t),p=text.indexOf(q);
   return {url,title,t,p,priority:norm(title).includes(q)?2:p>=0?1:0};
 }).filter(a=>a.priority).sort((a,b)=>b.priority-a.priority);
 hits.forEach(({url,title,t,p})=>{
   const link=el("a","hit",esc(title));link.href="#"+url;
   if(q&&p>=0)link.append(el("div","small muted",(p>35?"…":"")+esc(t.slice(Math.max(0,p-35),p))+ "<mark>"+esc(t.slice(p,p+q.length))+"</mark>"+esc(t.slice(p+q.length,p+q.length+65))+"…"));
   results.append(link);
 });
 if(!hits.length)results.append(el("p","muted","Không tìm thấy kết quả. Hãy thử một từ khóa khác."));
}
$("#open-search").onclick=()=>{input.value="";search();finder.showModal();input.focus()};
input.oninput=search;input.onkeydown=e=>{if(e.key==="Enter")$(".hit",results)?.click()};
document.addEventListener("keydown",e=>{if(!e.target.matches("input,textarea,[contenteditable]")&&e.key==="/"&&!$("dialog[open]")&&!e.metaKey&&!e.ctrlKey){e.preventDefault();$("#open-search").click()}});
$$("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target.closest("a,[data-close]")||e.target===d&&(e.clientX<d.getBoundingClientRect().left || e.clientX>d.getBoundingClientRect().right || e.clientY<d.getBoundingClientRect().top || e.clientY>d.getBoundingClientRect().bottom))d.close()}));
let current="";
function route(){
 const hash=location.hash.slice(1);
 const q=/^q(10|[1-9])(?:-(q-[a-z]+|read))?$/.exec(hash), pr=/^practice(?:-(13|12|11|10|[1-9]))?$/.exec(hash);
 const pair=/^map-([a-z]{2}-[a-z]{2})-([012])$/.exec(hash);
 const chron=/^history(?:-(?:triangle|[1-6]|[a-z]{2}-[a-z]{2}))?$/.test(hash);
 const page=chron?"history":pair?"map":q?(q[2]==="read"?"reading":"question"):pr?"practice":["us","china","map"].includes(hash)?hash:"home";
 const n=Number(q?.[1]||pr?.[1]||0), key=chron?hash:page+n;
 $$("dialog[open]").forEach(d=>d.close());
 if(current!==key){
   main.replaceChildren();QH.pauseMaps(); main.className=page==="home"?"":"study shell "+page;
   ({home,question,reading,practice,map:mapPage,history:historyPage,china:()=>country(false),us:()=>country(true)})[page](n);
   QH.mountReader(main,page,n);
   current=key;
   $$(".main-nav a").forEach(a=>{if(a.hash==="#"+(q?"home":page))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
   main.focus({preventScroll:true});
 }
 if(pair && PAIRS.some(p=>p.id===pair[1]))selectPair(pair[1],Number(pair[2]));
 else if(q?.[2]&&document.getElementById(q[2]))document.getElementById(q[2]).scrollIntoView({block:"start"});
 else window.scrollTo(0,0);
}
document.addEventListener("visibilitychange",()=>document.hidden?QH.pauseMaps():QH.resumeMaps());
window.addEventListener("hashchange",route);
document.addEventListener("click",e=>{let a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash){e.preventDefault();route()}});
const up=$("#toTop");
window.addEventListener("scroll",()=>{up.hidden=window.scrollY<850},{passive:true});
up.onclick=()=>window.scrollTo(0,0);
route();
})();
