(function(){
"use strict";
const {QH,PAIR_FACTS}=window;
const {el,esc,$,$$}=QH;
const fmt=(n,digits=2)=>n.toLocaleString("vi-VN",{minimumFractionDigits:digits,maximumFractionDigits:digits});
let serial=0;
QH.cite=function(refs,label="Nguồn"){
  const id="refs-"+(++serial);
  const unique=Array.from(new Map(refs.map(row=>[row[1],row])).values());
  const links=unique.map(([title,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url).replaceAll('"','&quot;')+'">'+esc(title)+'</a>').join("");
  return ' <span class="citation"><button type="button" class="cite-btn" aria-expanded="false" aria-controls="'+id+'">'+esc(label)+'</button><span class="cite-pop" id="'+id+'" role="group" aria-label="Nguồn đối chiếu" hidden>'+links+'</span></span>';
};
// U and C point to country sources, Q to a reading, D to a document and F to a pair statistic.
QH.references=function(keys){
  const unique=new Map();
  for(const key of keys){
    const [type,k,i]=key.split(".");
    const row=type==="U"?window.USA.refs[k]:type==="C"?window.CHINA.sources[k]:
      type==="D"?window.DOCUMENTS[k][i]:type==="Q"?window.QDATA[k].review.reading[i-1]:
      type==="F"?PAIR_FACTS[k].ref:window.ATLAS_REFS[key];
    if(!row)throw Error("Thiếu nguồn "+key);
    unique.set(row[1],row);
  }
  return [...unique.values()];
};
QH.doc=(keys,label)=>QH.cite(QH.references(keys),label);
QH.chinaEvidence=n=>QH.doc(window.CHINA.appRefs[n-1]);
QH.usSources=n=>QH.references([...window.QDATA[n].us.refs.map(k=>"U."+k), ...window.USA.appRefs[n-1]]);
QH.caseEvidence=(us,i)=>QH.doc((us?window.USA:window.CHINA).caseRefs[i]);
QH.stageEvidence=(us,i)=>QH.doc((us?window.USA:window.CHINA).stageRefs[i]);
QH.eventEvidence=(pair,period)=>QH.doc(pair.timeline[period].flatMap(r=>r[2]),"Tư liệu sự kiện");
QH.periods=["1991–2000","2001–2008","Từ 2008"];
QH.pairLinks=function(links){
  return '<div class="tagrow">'+links.map(([id,i])=>{
    const p=window.PAIRS.find(p=>p.id===id);
    return '<a class="chip click" href="#map-'+id+'-'+i+'">'+p.name+' · '+QH.periods[i]+' ↗</a>';
  }).join("")+'</div>';
};
QH.timeList=rows=>'<ol class="time-list">'+rows.map(([date,body,refs,title])=>
  '<li><span>'+esc(date)+'</span><div>'+(title?'<h4>'+esc(title)+'</h4>':'')+'<p>'+esc(body)+QH.doc(refs)+'</p></div></li>').join("")+'</ol>';
QH.pairEvidence=function(pair,period){
  const f=PAIR_FACTS[pair.id], [year,out,incoming]=f.rows[period];
  const head=(label,refs)=>'<div class="fact-head"><span>'+esc(label)+'</span>'+QH.cite(refs)+'</div>';
  const money=n=>fmt(n/1000,Math.abs(n)<1000?3:2)+' tỷ USD';
  const eu=pair.a===6||pair.b===6;
  const refs=f.rowRefs?[f.rowRefs[period],...QH.references(eu?["comtrade","eu97"]:["comtrade"])]:[f.ref];
  let html='<section class="pair-fact" aria-label="Thương mại hàng hóa">'+head("Thương mại hàng hóa · "+year,refs);
  html+='<div class="flows annual">'+[[out," xuất sang "],[incoming," nhập từ "]].map(([n,t])=>
    '<div><b>'+money(n)+'</b><span>'+f.reporter+t+f.name+'</span><i aria-hidden="true"><i style="width:'+(100*n/Math.max(out,incoming))+'%"></i></i></div>').join("")+'</div>';
  html+='<p class="balance-line">Tổng hai chiều <b>'+money(out+incoming)+'</b> · '+f.reporter+(out>=incoming?" xuất siêu ":" nhập siêu ")+'<b>'+money(Math.abs(out-incoming))+'</b></p>';
  html+='<p class="meta">'+(f.rowRefs?'UN Comtrade':'Cục Điều tra Dân số Mỹ')+' · '+f.reporter+' báo cáo, USD theo giá hiện hành. Số liệu riêng năm '+year+', chưa gồm dịch vụ.'+
     (eu?' Thành phần EU thay đổi theo thời gian.'+(f.rowRefs?' Chỉ tính giao dịch ngoài khối.':''):'')+'</p>';
  if(period===2){
    if(!f.rowRefs) html+='<p>'+esc(f.note)+'</p>';
    const m=f.extra||(f.value&&f);
    if(m)html+='<div class="mix">'+head("Đối chiếu · "+m.year,[m.ref])+'<div class="flows"><div><b>'+esc(m.value)+'</b><span>'+esc(m.label)+'</span></div></div><p>'+esc(m.note)+'</p></div>';
    if(f.goods){
      const g=f.goods;
      html+='<div class="mix">'+head("Mỹ bán gì cho EU? · "+g.year,[g.ref])+
        '<p>Theo Eurostat, EU nhập <b>'+g.total+' tỷ EUR</b> hàng hóa từ Mỹ và xuất sang Mỹ <b>'+g.reverse+' tỷ EUR</b>. Năm nhóm dưới đây chiếm 52,1% giá trị hàng EU nhập từ Mỹ.</p>'+
        g.shares.map(([label,n])=>'<div class="share"><span>'+label+'</span><i aria-hidden="true"><i style="width:'+(100*n/g.shares[0][1])+'%"></i></i><b>'+fmt(n,1)+'%</b></div>').join("")+
        '<p class="meta">Cơ cấu theo bên nhập khẩu EU. Đồng tiền và phương pháp thống kê khác nhau nên giá trị quy đổi có thể chênh lệch.</p></div>';
    }
  }
  return html+'</section>';
};
QH.pairBody=function(p,i){
  return '<p>'+p.sum[i]+QH.eventEvidence(p,i)+'</p><div class="grid g2"><div class="term-box"><h4 class="hl">Hợp tác</h4><p>'+p.coop[i]+'</p></div><div class="term-box"><h4 class="amber">Bất đồng và giới hạn</h4><p>'+p.conf[i]+'</p></div></div>'+
    QH.timeList(p.timeline[i])+QH.pairEvidence(p,i)+'<a class="review-link" href="#history-'+p.id+'">Đại sự ký · '+p.name+' ↗</a>'+QH.qlinks(p.q);
};
let started=false;
function citations(){
  let active, pinned=false, dismiss;
  function close(){
    clearTimeout(dismiss);
    if(active){
      const pop=$(".cite-pop",active);
      if(pop.hidePopover && pop.matches(":popover-open"))pop.hidePopover();
      pop.hidden=true;
      $(".cite-btn",active).setAttribute("aria-expanded","false");
    }
    active=null;pinned=false;
  }
  function place(){
    if(!active)return;
    if(!active.isConnected)return close();
    const rect=$(".cite-btn",active).getBoundingClientRect(), pop=$(".cite-pop",active);
    const w=pop.offsetWidth,h=pop.offsetHeight;
    const x=Math.max(12,Math.min(innerWidth-w-12,rect.left+rect.width/2-w/2));
    const y=rect.bottom+8+h<innerHeight ? rect.bottom+6 : rect.top-h-6;
    pop.style.left=x+"px";pop.style.top=Math.max(10,Math.min(innerHeight-h-10,y))+"px";
  }
  function show(box){
    clearTimeout(dismiss);
    if(active===box)return;
    close();active=box;
    const pop=$(".cite-pop",box);
    $(".cite-btn",box).setAttribute("aria-expanded","true");
    pop.hidden=false;
    if(pop.showPopover){pop.popover="manual";pop.showPopover()}
    place();
  }
  function later(){clearTimeout(dismiss); if(!pinned)dismiss=setTimeout(close,200)}
  document.addEventListener("pointerover",e=>{
    if(e.pointerType!=="mouse")return;
    const box=e.target.closest(".citation");
    if(box && (!pinned||box===active))show(box);
  });
  document.addEventListener("pointerout",e=>{
    if(active && e.pointerType==="mouse" && active.contains(e.target) && !active.contains(e.relatedTarget))later();
  });
  document.addEventListener("focusin",e=>{
    if(active&&!active.contains(e.target))close();
    if(e.target.matches(".cite-btn:focus-visible"))show(e.target.closest(".citation"));
  });
  document.addEventListener("click",e=>{
    const box=e.target.closest(".citation");
    if(!box)return close();
    if(e.target.closest(".cite-btn")){
      if(active===box&&pinned)return close();
      show(box);pinned=true;clearTimeout(dismiss);
    }
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&active){
      const btn=$(".cite-btn",active);btn.focus({preventScroll:true});close();
    }
  });
  window.addEventListener("resize",place);
  document.addEventListener("scroll",place,true);
  window.addEventListener("hashchange",close);
}

// Store selected text and nearby context. Re-rendering a widget cannot turn
// an old numeric offset into a highlight on an unrelated sentence.
let dispose=()=>{};
QH.mountReader=function(main,page,n){
  dispose();
  if(!started){citations();started=true}
  if(!["question","reading","us","china","map","history"].includes(page))return;
  const scope=n?"q"+n:page, key="qhgcnl_notes_v1_"+scope;
  const read=page==="reading";
  let list=QH.store(key);
  if(!Array.isArray(list))list=[];
  let choice=null,frame,observer;
  const events=new AbortController();
  function on(node,event,handler){node.addEventListener(event,handler,{signal:events.signal})}
  const tools=el("div","note-tools");
  const open=el("button","notes-open");
  tools.append(open);
  const controls=$(read?".read-controls":".actions",main);
  if(controls)controls.append(tools);
  else $("h1",main).after(tools);
  const dialog=el("dialog","note-dialog");
  dialog.setAttribute("aria-label","Ghi chú và tô sáng");
  const bar=el("div","selection-tools",'<button class="hl-save" type="button">Tô sáng</button><button class="note-save" type="button">Ghi chú</button><button class="hide-tools" aria-label="Đóng">×</button>');
  bar.hidden=true;
  document.body.append(bar,dialog);
  function count(){open.textContent="Ghi chú"+(list.length?" ("+list.length+")":"");open.title="Chọn chữ trong nội dung để tô sáng hoặc ghi chú"}
  count();
  function clear(){bar.hidden=true;choice=null;getSelection()?.removeAllRanges()}
  function nodes(){
    const walker=document.createTreeWalker(main,NodeFilter.SHOW_TEXT,{
      acceptNode:t=>t.data.length&&!t.parentElement.closest("button,input,textarea,select,script,style,nav,.citation,.actions,.note-tools,.q-nav,.quiz-shell,.read-controls,.credit,.sec-tag,.map-tip,.q-nav,.video-card")?1:2
    });
    let text="",t,parts=[];
    while(t=walker.nextNode()){parts.push({t,start:text.length,end:text.length+t.length});text+=t.data}
    return {text,parts};
  }
  function selected(){
    const sel=getSelection();
    if(dialog.open||document.querySelector("dialog[open]"))return;
    if(!sel||sel.isCollapsed||!sel.rangeCount||!main.contains(sel.anchorNode)||!main.contains(sel.focusNode)){
      if(!bar.contains(document.activeElement)){bar.hidden=true;choice=null}
      return;
    }
    const range=sel.getRangeAt(0);
    const {parts,text}=nodes();
    let start,end;
    for(const part of parts){
      const {t}=part;
      if(!range.intersectsNode(t))continue;
      const a=part.start+(range.startContainer===t?range.startOffset:0);
      const b=range.endContainer===t?part.start+range.endOffset:part.end;
      if(a>=b)continue;
      if(start==null)start=a;
      end=b;
    }
    if(end==null||!text.slice(start,end).trim()){bar.hidden=true;choice=null;return}
    const raw=text.slice(start,end);
    start+=raw.length-raw.trimStart().length;end-=raw.length-raw.trimEnd().length;
    const quote=text.slice(start,end);
    choice={id:Date.now().toString(36),quote,before:text.slice(Math.max(0,start-30),start),after:text.slice(end,end+30),read,note:""};
    const rect=range.getBoundingClientRect();
    bar.hidden=false;
    bar.style.left=Math.max(8,Math.min(innerWidth-bar.offsetWidth-8,rect.left+rect.width/2-bar.offsetWidth/2))+"px";
    bar.style.top=Math.min(innerHeight-bar.offsetHeight-10,Math.max(8,rect.top>80?rect.top-bar.offsetHeight-8:rect.bottom+8))+"px";
  }
  function find(text,item){
    let i=text.indexOf(item.quote);
    if(i<0||!item.quote)return -1;
    if(text.indexOf(item.quote,i+1)<0)return i;
    while(i>=0){
      if((item.before&&text.slice(0,i).endsWith(item.before))||(item.after&&text.slice(i+item.quote.length).startsWith(item.after)))return i;
      i=text.indexOf(item.quote,i+1);
    }
    return -1;
  }
  function paint(){
    observer.disconnect();
    const parents=new Set();
    for(const mark of $$("mark.saved",main)){parents.add(mark.parentNode);mark.replaceWith(...mark.childNodes)}
    parents.forEach(p=>p.normalize());
    const items=list.filter(i=>i.read===read);
    if(items.length){
      const {text,parts}=nodes();
      const spans=items.map(item=>({item,a:find(text,item)})).filter(r=>r.a>=0).map(r=>({...r,b:r.a+r.item.quote.length}));
      for(const {t,start,end} of parts){
        const matches=spans.filter(s=>s.a<end&&s.b>start);
        if(!matches.length)continue;
        const cuts=[...new Set([start,end,...matches.flatMap(s=>[Math.max(start,s.a),Math.min(end,s.b)])])].sort((a,b)=>a-b);
        const frag=document.createDocumentFragment();
        for(let j=1;j<cuts.length;j++){
          const a=cuts[j-1],b=cuts[j],part=text.slice(a,b);
          const match=matches.find(s=>a>=s.a&&b<=s.b);
          if(!match)frag.append(part);
          else{
            const mark=el("mark","saved"+(match.item.note?" annotated":""));
            mark.textContent=part;mark.dataset.note=match.item.id;
            mark.title=match.item.note||"Sửa phần tô sáng"; frag.append(mark);
          }
        }
        t.replaceWith(frag);
      }
    }
    if(items.length)observer.observe(main,{subtree:true,childList:true});
  }
  function commit(next){
    try{localStorage.setItem(key,JSON.stringify(next))}
    catch{window.alert("Trình duyệt chưa lưu được ghi chú. Hãy kiểm tra quyền lưu trữ hoặc dung lượng còn trống.");return}
    list=next;clear();dialog.close();count();paint();
  }
  function save(entry){
    const prev=list.find(x=>x.read===entry.read&&x.quote===entry.quote&&x.before===entry.before&&x.after===entry.after);
    commit(prev?list.map(x=>x===prev?{...x,note:entry.note}:x):[...list,entry]);
  }
  function header(title){
    dialog.replaceChildren(el("h2","",title));
    const close=el("button","note-close","×");close.setAttribute("aria-label","Đóng");
    close.onclick=()=>dialog.close();dialog.append(close);
    if(!dialog.open)dialog.showModal();
  }
  function edit(entry){
    if(!entry)return;
    clear();
    header("Ghi chú");
    const text=el("textarea");text.rows=5;text.value=entry.note;text.placeholder="Ghi lại cách hiểu của bạn…";
    text.setAttribute("aria-label","Nội dung ghi chú");
    const ok=el("button","primary","Lưu ghi chú");ok.onclick=()=>save({...entry,note:text.value.trim()});
    const actions=el("div","actions");actions.append(ok);
    if(list.some(i=>i.id===entry.id)){
      const del=el("button","delete-note","Xóa tô sáng và ghi chú");
      del.onclick=()=>commit(list.filter(i=>i.id!==entry.id));actions.append(del);
    }
    const quote=el("blockquote");quote.textContent=entry.quote;
    dialog.append(quote,text,actions);text.focus();
  }
  open.onclick=()=>{
    header("Tô sáng và ghi chú");
    dialog.append(el("p","muted","Bôi chọn một đoạn rồi chọn Tô sáng hoặc Ghi chú. Chạm vào phần đã tô để sửa hoặc xóa. Các đoạn được lưu riêng trên trình duyệt này."));
    if(!list.length)dialog.append(el("p","","Chưa có đoạn nào được lưu ở đây."));
    for(const entry of list){
      const row=el("div","note-row");
      const quote=el("blockquote");quote.textContent=entry.quote;
      const note=el("p");note.textContent=entry.note;
      const change=el("button","","Sửa");change.onclick=()=>edit(entry);
      row.append(quote,note,change);
      if(entry.read!==read){
        const link=el("a","tool",entry.read?"Mở văn bản":"Mở bản tương tác");
        link.href="#q"+n+(entry.read?"-read":"");row.append(link);
      }else{
        const mark=$$("mark.saved",main).find(m=>m.dataset.note===entry.id);
        if(mark){
          const go=el("button","","Đến đoạn này");
          go.onclick=()=>{dialog.close();for(let el=mark.parentElement;el;el=el.parentElement)if(el.tagName==="DETAILS")el.open=true;mark.scrollIntoView({block:"center"})};row.append(go);
        }
      }
      dialog.append(row);
    }
  };
  on(main,"click",e=>{
    const mark=e.target.closest("mark.saved");
    if(mark&&getSelection().isCollapsed&&!e.target.closest("a"))edit(list.find(i=>i.id===mark.dataset.note));
  });
  on(bar,"pointerdown",e=>e.preventDefault());
  $(".hl-save",bar).onclick=()=>{if(choice){const old=list.find(i=>i.quote===choice.quote&&i.before===choice.before&&i.read===read);if(old)edit(old);else save(choice)}};
  $(".note-save",bar).onclick=()=>edit(choice);
  $(".hide-tools",bar).onclick=clear;
  on(document,"keydown",e=>{if(e.key==="Escape"&&!bar.hidden)clear()});
  on(document,"selectionchange",selected);
  on(window,"resize",()=>{if(!bar.hidden)selected()});
  on(window,"scroll",()=>{if(!bar.hidden)selected()});
  observer=new MutationObserver(changes=>{
    if(changes.every(c=>c.target.closest?.(".note-tools,.map-tip,button,.citation")))return;
    cancelAnimationFrame(frame);frame=requestAnimationFrame(paint);
  });
  paint();
  dispose=()=>{events.abort();cancelAnimationFrame(frame);observer.disconnect();dialog.remove();bar.remove()};
};
})();
