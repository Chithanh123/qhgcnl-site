const fs=require("node:fs"), vm=require("node:vm"), assert=require("node:assert/strict");
const {join,relative}=require('node:path'),base=__dirname;
const read=path=>fs.readFileSync(join(base,path),'utf8');
const html=read('index.html');

// Resolve references as a Pages project, including on case-insensitive Windows.
const project = new URL('https://example.org/test-project/');
const entries = fs.readdirSync(join(base,'assets'), {recursive:true, withFileTypes:true});
const files = new Set(['index.html']);
assert(fs.existsSync(join(base,'.nojekyll')));
assert(html.includes('src="assets/js/app.js"') && html.includes('id="main"'));
for (const entry of entries) {
  assert(!entry.isSymbolicLink() && !entry.name.startsWith('.'), entry.name);
  if (entry.isFile()) {
    const path = relative(base, join(entry.parentPath, entry.name));
    files.add(path.replaceAll('\\', '/'));
  }
}
function checkAsset(ref, from = 'index.html') {
  const url = new URL(ref, new URL(from, project));
  assert(url.href.startsWith(project.href), from + ' leaves the project: ' + ref);
  const path = decodeURIComponent(url.pathname.slice(project.pathname.length));
  assert(files.has(path), from + ' missing asset or wrong filename case: ' + ref);
}
for (const [, ref] of html.matchAll(/<(?:link|script|img)\b[^>]*?\b(?:href|src)=["']([^"']+)["']/gi)) {
  checkAsset(ref);
}
for (const path of files) {
  if (!path.endsWith('.css')) continue;
  for (const [, ref] of read(path).matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/gi)) {
    if (!ref.startsWith('data:')) checkAsset(ref, path);
  }
}
const ctx=vm.createContext({window:{}});
for(const [,src] of html.matchAll(/<script src="([^"]+)"/g)){
 const script=new vm.Script(read(src),{filename:src});
 if(!src.endsWith('/app.js'))script.runInContext(ctx);
}
const {QDATA,QLIST,QH,QUIZ,CARDS,PAIRS,CHINA,USA,MAP_DATA,MAPPOWERS,MAPHOTSPOTS,CREDITS,VIDEO}=ctx.window;
assert.equal(QLIST.length,10);
const media=[...CHINA.media,...USA.media];
assert.equal(USA.channels.length,6);
assert.equal(USA.stages.length,3);
assert(USA.sources.every(([name,url])=>name&&new URL(url).protocol==="https:"));
for(const channel of USA.channels)assert(channel[4].every(k=>USA.refs[k]));
assert.equal(PAIRS.filter(p=>p.a===1||p.b===1).length,5);
assert.equal(USA.gdp.at(-1)[3],30.77);
assert(html.includes('href="#us"'));
for(const {n} of QLIST){
 const q=QDATA[n];
 assert(q.title&&q.tldr&&q.follow.length&&q.outline.length);
 assert(q.blocks.some(b=>b.china));
 assert(q.us.topic && q.us.text && q.us.limit && q.us.refs.every(k=>USA.refs[k]));
 assert(q.review.point && q.review.evidence && q.review.reading.length>=2);
 for(const [name,url] of q.review.reading)assert(name&&new URL(url).protocol==="https:");
 assert(q.follow.every(f=>f.q&&f.a));
 for(const key of ["us","china","review"]) {
   assert.equal(QUIZ.filter(x=>x.n===n && x[key]).length,1);
   assert.equal(CARDS.filter(x=>x.n===n && x[key]).length,1);
 }
 for(const b of q.blocks){
   if(b.widget)assert.equal(typeof QH.W[b.widget],"function",b.widget);
   if(b.table?.ref)assert(q[b.table.ref].length);
   if(b.media)media.push(...b.media);
 }
 assert(QUIZ.filter(x=>x.n===n).length>=4);
 assert(CARDS.some(x=>x.n===n));
}
assert.equal(QDATA[4].phases[2].tab,"Từ 2008");
assert.equal(USA.stages[2][0],CHINA.stages[2][0]);
assert.equal(QDATA[8].axes[2][0],USA.stages[2][0]);
assert.equal(QDATA[10].order[2][0],USA.stages[2][0]);
assert.equal(QDATA[3].features.length,4);
assert(QDATA[3].outline[1][1].every((line,i)=>line.startsWith(QDATA[3].features[i].n)));
assert.equal(Object.keys(MAPPOWERS).length,6);
assert.equal(Object.keys(QDATA[4].matrix.powers).length,6);
for(const pw of Object.values(QDATA[4].matrix.powers))assert.equal(pw.cells.length,3);
assert.equal(new Set(PAIRS.map(p=>[p.a,p.b].sort().join('-'))).size,15);
for(const p of PAIRS)assert(p.a!==p.b&&p.sum.length===3&&p.score.length===3&&p.conf.length&&p.coop.length);
for(const k of Object.keys(MAPPOWERS))assert(MAP_DATA.dots.some(d=>d[2]==k));
for(const q of QUIZ)assert(q.why&&q.a.length>=2&&new Set(q.a).size===q.a.length,q.t);
for(const c of CARDS)assert(c.f&&c.b);
for (const [type,key] of media) {
  if (type === "vid") assert(VIDEO[key]?.id.length === 11, key);
  else {
    assert(CREDITS[key], key);
    checkAsset(ctx.window.IMG + key);
  }
}
for(const k of fs.readdirSync(join(base,"assets/img")))assert(CREDITS[k]?.author&&CREDITS[k].url,k);
assert(CHINA.gdp.length===35&&CHINA.sources.every(s=>s[1].startsWith("https://")));
const {READINGS,PAIR_FACTS,DOCUMENTS}=ctx.window;
const {ATLAS_REFS,POLICIES,TRIANGLE}=ctx.window;
const verifyCitations=keys=>{
 assert(keys.length);
 for(const [label,url] of QH.references(keys))assert(label && new URL(url).protocol==='https:',label);
};
verifyCitations(Object.keys(ATLAS_REFS));
for(const country of [USA,CHINA]){
 assert.equal(country.channels.length,6);
 assert.equal(country.appRefs.length,10);
 assert.equal(country.channelRefs.length,country.channels.length);
 [country.statRefs,country.baseRefs,...country.channelRefs,...country.appRefs,...country.caseRefs,...country.stageRefs].forEach(verifyCitations);
}
const numbers=new Set();
for(const [code,pw] of Object.entries(MAPPOWERS)){
 assert(pw.metric && pw.short);
 verifyCitations(pw.refs);
 assert.equal(POLICIES[code].length,4);
 POLICIES[code].forEach(([date,title,body,keys])=>{assert(date&&title&&body);verifyCitations(keys)});
}
assert.equal(MAPHOTSPOTS.length,10);
for(const h of MAPHOTSPOTS){
 verifyCitations(h.refs);
 assert(h.pairs.every(([id,i])=>PAIRS.some(p=>p.id===id&&p.timeline[i]?.length)));
}
assert.equal(TRIANGLE.length,10);
for(const [i,date,title,body,keys] of TRIANGLE){assert(QH.periods[i]&&date&&title&&body);verifyCitations(keys)}
assert.deepEqual(Array.from(QDATA[9].coopScale,r=>r[0]),["Liên minh","Liên kết","Đối tác có thể chế","Hợp tác theo vấn đề","Đối thoại"]);
assert(!/Bộ tứ|Điều 9/i.test(QDATA[9].coopScale[0].slice(1,4).join(" ")));
const levels=QDATA[9].coopScale;
assert(levels[1][2].includes("Nga – Trung Quốc") && levels[1][2].includes("Quad"));
assert(levels[1][3].includes("Điều 9") && levels[1][4].includes("rusLink"));
assert(levels[2][2].includes("Ấn Độ") && !levels[2].join(" ").includes("Nga"));
assert(levels[3][2].includes("Busan") && levels[3][2].includes("New START"));
assert(levels[4][2].includes("2026"));
for(const {n} of QLIST){
 const q=QDATA[n];
 q.blocks.filter(b=>b.sources).forEach(b=>verifyCitations(b.sources));
 for(const pool of [CARDS, QUIZ]){
   const exercises=pool.filter(x=>x.n===n && x.sources);
   assert(exercises.length);
   exercises.forEach(x=>verifyCitations(x.sources));
 }
}
QDATA[6].caseSix.stages.forEach(s=>verifyCitations(s[3]));
for(const c of [CHINA,USA])assert.equal(c.caseRefs.length,c.cases.length);
const pairById=id=>PAIRS.find(p=>p.id===id);
assert.equal(QDATA[6].caseUsRu.length,pairById("us-ru").timeline.length);
for(const [id,phase,date,ref] of [
 ["us-ru",0,"5/12/1994","bud"],["us-ru",2,"5/3/2014","bud2"],
 ["us-cn",2,"12/11/2014","cl14"],["us-cn",2,"3/9/2016","cl16"],
 ["us-cn",2,"30/10/2025","busUS"],["cn-ru",2,"8/2024","rusLink"]
]) assert(pairById(id).timeline[phase].some(r=>r[0]===date&&r[2].includes(ref)),id+" "+date);
assert([6,10].every(n=>READINGS[n].join(" ").includes("Giác thư Budapest")));
assert([9,10].every(n=>READINGS[n].join(" ").includes("đồng quản trị")));
assert(QDATA[9].tldr.includes("thuộc mức liên kết") && pairById("cn-ru").sum[2].includes("thuộc mức liên kết"));
assert(CHINA.cases.some(c=>c.answer.includes("thuộc mức liên kết")));
const {references}=QH;
const verifyRows=(rows,label)=>{
  assert(rows.length,label);
  for(const [title,url] of rows){
    const u=new URL(url);
    assert(title.trim() && u.protocol==="https:" && !u.username && !u.password,label);
    assert(!/\/(error[.]htm|undefined|null)(?:[?#]|$)/i.test(u.pathname),label);
  }
};
const cites=(keys,re)=>assert(references(keys).some(([,url])=>re.test(url)),keys.join(" "));
// Keep evidence attached to the correct event even if the reference order changes.
const historyKeys=(id,when)=>pairById(id).timeline.flat().find(r=>r[0]===when)[2];
cites(historyKeys("us-ru","24/5/2002"),/strategic-offensive-reductions-treaty/);
cites(historyKeys("us-ru","5/12/1994"),/treaties[.]un[.]org/);
cites(historyKeys("us-cn","12/11/2014"),/joint-announcement-climate-change/);
cites(historyKeys("us-cn","3/9/2016"),/2016\/09\/03/);
cites(historyKeys("ru-jp","2025"),/jogmec[.]go[.]jp/);
assert.equal(PAIR_FACTS["ru-jp"].year,"2025");
assert.equal(PAIR_FACTS["ru-jp"].value,"8,9%");
cites(TRIANGLE.find(t=>t[1]==="20/7/2015")[4],/7488/);
cites(TRIANGLE.find(t=>t[1]==="2/3/2022")[4],/ES-11/i);
for (const country of [CHINA,USA])verifyRows(country.sources,country.title);
verifyRows(Object.values(ATLAS_REFS),"atlas");
verifyRows(Object.values(DOCUMENTS).flat(),"documents");
for(const p of Object.values(PAIR_FACTS)){
  verifyRows([p.ref,...(p.rowRefs||[]),...[p.extra,p.goods].filter(Boolean).map(k=>k.ref)],p.name);
}
for(const {n} of QLIST){
 const q=QDATA[n];
 verifyRows(q.review.reading,q.title);
 const cases=q.blocks.flatMap(b=>b.cases||[]);
 for (const [label,par,idx] of cases){
   const links=idx.map(id=>q.review.reading[id-1]);
   verifyRows(links,label);
   assert.equal(new Set(links.map(r=>r[1])).size,links.length,"Duplicate source in "+n+"."+par);
 }
}
for(const {url,licenseUrl} of Object.values(CREDITS)){
 for (const link of [url,licenseUrl].filter(Boolean))assert.equal(new URL(link).protocol,"https:");
}
for(const match of (read("assets/js/app.js")+read("assets/js/widgets.js")).matchAll(/QH\.(?:doc|references)\(\[("[^"\]]+"(?:,\s*"[^"\]]+")*)\]/g)){
 verifyCitations(JSON.parse("["+match[1]+"]"));
}
const wb=new URL(USA.refs.gdp[1]);
assert.equal(wb.searchParams.get("date"),CHINA.gdp[0][0]+":"+CHINA.gdp.at(-1)[0]);
assert(+wb.searchParams.get("per_page")>=CHINA.gdp.length*3);
assert.equal((QH.cite([USA.refs.gdp,USA.refs.gdp]).match(/<a /g)||[]).length,1);
console.log("Checked source bindings for trade, GDP, treaties, votes and reading selections.");
QDATA[9].coopScale.forEach(r=>verifyCitations(r[4]));
QDATA[8].ladder.forEach(r=>verifyCitations(r.refs));
for(const p of PAIRS){
 const f=PAIR_FACTS[p.id];
 assert.equal(p.timeline.length,3);
 assert.equal(p.coop.length,3);assert.equal(p.conf.length,3);
 p.q.forEach(n=>{assert(QDATA[n]);numbers.add(n)});
 for(let i=0;i<3;i++){
   const [year,x,m]=f.rows[i];
   assert.equal(year,[2000,2007,2025][i]);assert(x>0&&m>0&&f.reporter&&f.name);
   assert(p.timeline[i].length&&p.sum[i]&&p.coop[i]&&p.conf[i]);
   p.timeline[i].forEach(([when,body,keys])=>{assert(when&&body);verifyCitations(keys)});
   const html=QH.pairBody(p,i);
   assert(html.includes(f.reporter+' xuất sang '+f.name)&&html.includes(f.reporter+' nhập từ '+f.name));
   assert(!/undefined|NaN/.test(html));
   if(i<2)assert(!html.includes("· 2025")&&!html.includes("Tài khóa")&&!html.includes("2021–2025"));
   if(p.a!==1){
     const params=new URL(f.rowRefs[i][1]).searchParams;
     assert.equal(params.get('period'),String(year));
     assert.equal(params.get('cmdCode'),'TOTAL');
   }
 }
}
assert.equal(numbers.size,10);
console.log("Checked 45 relationship views, 90 trade flows,",PAIRS.flatMap(p=>p.timeline.flat()).length,"bilateral events,",TRIANGLE.length,"trilateral cases and",Object.values(POLICIES).flat().length,"policy summaries.");
// Outlines and exercises index contiguous sections of the same spoken answer.
let sectionCount=0,caseCount=0;
for(const {n} of QLIST){
  const {outline,blocks,tldr,review}=QDATA[n];
  let first=0;
  assert(tldr.split(/\s+/).length>=90 && tldr.split(/\s+/).length<=165,"Quick answer "+n);
  for(const [index,[title,bullets,end]] of outline.entries()){
    const part=index+1;
    assert(title && bullets.length>=2 && bullets.every(x=>x.trim()),"Outline "+n+"/"+part);
    assert(Number.isInteger(end) && end>first && end<=READINGS[n].length,"Paragraphs "+n+"/"+part);
    for(const pool of [QUIZ,CARDS])assert(pool.some(x=>x.n===n && x.part===part),"Missing practice "+n+"/"+part);
    first=end;
    sectionCount++;
  }
  assert.equal(first,READINGS[n].length,"Unmapped end of reading "+n);
  const cases=blocks.flatMap(b=>b.cases||[]);
  assert(cases.length>=3,"Missing case study "+n);
  for(const [label,paragraph,refs] of cases){
    assert(label && READINGS[n][paragraph-1] && refs.length && refs.every(id=>review.reading[id-1]),"Case "+n+"/"+label);
    caseCount++;
  }
}
for(const item of [...QUIZ,...CARDS]){
  assert(Number.isInteger(item.part) && QDATA[item.n]?.outline[item.part-1],"Invalid section "+item.n+"/"+item.part);
  assert(!/undefined|phụ thuộc lẫn nhau|vũ khí hóa sự phụ thuộc|khóa mục tiêu/i.test(JSON.stringify(item)));
}
for(const [pool,key] of [[QUIZ,"t"],[CARDS,"f"]]){
  assert.equal(new Set(pool.map(x=>x.n+" "+x[key])).size,pool.length,"Duplicate practice prompt");
}
for(const item of QUIZ)assert(item.a.length===4 && item.a.every(x=>x.trim()),item.t);
assert.equal(QDATA[7].blocks.find(b=>b.table?.head[0]==="Nguyên nhân").table.rows.length,3);
assert(QDATA[9].features.some(row=>row.join(" ").includes("chưa hình thành liên minh phòng thủ chính thức mới")));
assert(READINGS[2].some(p=>p.includes("tháng 3/2026") && p.includes("quý IV/2025")));
console.log("Checked",sectionCount,"outline sections covering",Object.values(READINGS).flat().length,"paragraphs and",caseCount,"sourced case selections.");
// Check key examples as well as length so an expanded answer cannot silently lose them.
const readingTopics=[
  [],
  ["tư duy bá quyền","Hedley Bull","Robert Gilpin","Brand Finance"],
  ["cường quốc lĩnh vực","Brantly Womack","Christopher Layne"],
  ["phần dư sức mạnh","What Does China Want?","chính trị nội bộ"],
  ["sức mua tương đương","bẫy Thucydides","năm 2008"],
  ["tuần hoàn kép","độ nhạy","Hà Lan"],
  ["Nhân tố thứ sáu","liên kết vấn đề","Sunnylands"],
  ["Điều 232","Điều 301","128 dòng","106 mặt hàng","818 dòng","đậu tương"],
  ["nghịch lý ổn định","Galwan","Busan"],
  ["lưỡng nan liên minh","chưa hình thành liên minh phòng thủ chính thức mới","AUKUS"],
  ["Oslo","Ottawa","Nghị quyết 1718","Kazan","hạn ngạch"],
];
for(const {n} of QLIST){
  assert(QDATA[n].prompt.startsWith(n <= 2 ? "Trình bày " : "Trình bày và phân tích ") && QDATA[n].prompt!==QDATA[n].title);
  assert(READINGS[n].length>=9 && READINGS[n].every(x=>typeof x==='string' && !x.includes('<')));
  const answer=READINGS[n].join(' ');
  const minimum=[0,689,890,795,921,625,1018,859,697,694,840];
  assert(answer.split(/\s+/).length>=minimum[n],"Incomplete spoken answer "+n);
  for(const topic of readingTopics[n]) assert(answer.includes(topic),"Missing from reading "+n+" — "+topic);
  assert(!/phụ thuộc lẫn nhau|xâm lược toàn diện|Câu \d+:/i.test(answer));
  assert(!answer.includes("undefined"));
}
for(const {id} of PAIRS){
  const f=PAIR_FACTS[id];
  assert(f && f.note && new URL(f.ref[1]).protocol==='https:',id);
  if(f.rows) assert(f.rows.length===3 && f.rows.every(r=>r.length===3 && r.every(Number.isFinite)));
  else assert(f.label && f.value && f.year);
}
const mix=PAIR_FACTS['us-eu'].goods;
assert.equal(mix.shares.reduce((n,r)=>n+Math.round(r[1]*10),0),521);
for(const refs of Object.values(DOCUMENTS)) for(const [title,url] of refs) assert(title && new URL(url).protocol==='https:');
assert.equal(MAP_DATA.dots.find(([x,y])=>x===585.1 && y===173)?.[2],0);
assert(QDATA[9].tldr.includes('chưa hình thành liên minh phòng thủ chính thức mới'));
assert(html.includes('href="#china"') && html.includes('Nội dung chỉ mang tính chất minh họa, người tạo website không chịu trách nhiệm về nội dung'));
for(const {n} of QLIST) assert(QH.chinaEvidence(n).includes('href="https://'));
for(const country of [USA,CHINA]){
 country.stages.forEach((_,i)=>assert(QH.stageEvidence(country===USA,i).includes('href="https://')));
 country.cases.forEach((_,i)=>assert(QH.caseEvidence(country===USA,i).includes('href="https://')));
}
for(const pair of PAIRS) for(let period=0;period<3;period++){
 const card=QH.pairEvidence(pair,period)+QH.eventEvidence(pair,period);
 assert(card.includes('href="https://')&&!/undefined|NaN/.test(card),pair.id);
}
const oral=ctx.window.QHEXAM;
assert.equal(oral.criteria.reduce((total, row)=>total+row[1],0),100);
assert.equal(oral.score([8,7,9,10]),8.1);
assert.equal(oral.score([0,0,0,0]),0);
assert.equal(oral.score([10,10,10,10]),10);
for (const invalid of [[10,0,0],["10",0,0,0],[11,0,0,0],[NaN,0,0,0],null]) assert.equal(oral.score(invalid),null);
const example={n:10,at:1700000000000,seconds:600,values:[8,7,9,10]};
assert.equal(oral.normalize(Array(25).fill(example)).length,20);
assert.equal(oral.normalize([null,{...example,n:11},{...example,seconds:601},{...example,at:1e20},example]).length,1);
let now=0;
const clock=oral.clock(()=>now);
assert.equal(clock.remaining(),600000);
assert.equal(clock.running(),false);
clock.start();
now=13000;
assert.equal(clock.secondsUsed(),13);
clock.pause();
now=18000;
assert.equal(clock.remaining(),587000);
clock.start();
clock.start();
now=19000;
assert.equal(clock.secondsUsed(),14);
clock.finish();
now=40000;
clock.start();
assert.equal(clock.running(),false);
assert.equal(clock.secondsUsed(),14);
const expiry=oral.clock(()=>now);
expiry.start();
now+=601000;
assert.equal(expiry.remaining(),0);
assert.equal(expiry.secondsUsed(),600);
console.log("Passed",QLIST.length,"prompts,",QUIZ.length,"quiz items,",CARDS.length,"flashcards,",PAIRS.length,"pairs,",MAPHOTSPOTS.length,"hotspots and",media.length,"media references.");
