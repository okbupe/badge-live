/* The Badge Sports: studio games engine (15 Dec 2026). Same build as the street games page:
   each game is its own tile; tap it to play; swipe left for next, right for back.
   A page sets window.GAMES = [...] and window.TIPS = [...] before loading this file. */
{
const G=window.GAMES,TIPS=window.TIPS||[];
const rng=n=>Array.from({length:n},(_,i)=>i+1);
const by=Object.fromEntries(G.map(o=>[o.id,o]));
const main=document.getElementById("main");
const e=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ln=x=>'<span class="ln">'+e(x).replace(/([.!?]"?) (?=[A-Z'"])/g,'$1</span><span class="ln">')+'</span>';
const tab=t=>["games","trivia","tips"].forEach(k=>{const el=document.getElementById("tb-"+k);if(el)el.classList.toggle("on",k===t)});
let S=null,tm=null,TG=null;
function games(){tab("games");const GG=G.filter(o=>o.tab!=="trivia"),gold=GG.filter(o=>o.gold),rest=GG.filter(o=>!o.gold);
 const tile=(o,i)=>'<a href="#'+o.id+'">'+(o.gold?'<small class="gnum">'+(o.goldTag?e(o.goldTag):'New game '+(i+1))+'</small>':'')+'<b>'+e(o.n)+'</b><span>'+ln(o.how)+'</span></a>';
 main.innerHTML=(gold.length?'<h2 class="sec">'+(gold[0].goldTag?'Games':'New games')+'</h2><div class="tiles gold">'+gold.map(tile).join("")+'</div>':'')+(gold.length&&gold[0].goldTag?'<div class="tiles" style="margin-top:10px">':'<h2 class="sec">'+(gold.length?'More games':'Games')+'</h2><div class="tiles">')+rest.map(o=>tile(o)).join("")+'</div>'}
function trivia(){tab("trivia");const TQ=G.filter(o=>o.tab==="trivia");
 if(TQ.length&&TQ[0].grp){const gs=[...new Set(TQ.map(o=>o.grp))];if(!gs.includes(TG))TG=gs[0];
  main.innerHTML='<div class="choices two clubs">'+gs.map(g=>'<button data-grp="'+e(g)+'" class="'+(g===TG?"on":"")+'">'+e(g)+'</button>').join("")+'</div><div class="tiles">'+TQ.filter(o=>o.grp===TG).map(o=>'<a href="#'+o.id+'"><b>'+e(o.n)+'</b><span>10 questions: easy, medium, hard</span></a>').join("")+'</div>';return}
 main.innerHTML='<h2 class="sec">Trivia</h2><div class="tiles">'+TQ.map(o=>'<a href="#'+o.id+'"><b>'+e(o.n)+'</b><span>'+ln(o.how)+'</span></a>').join("")+'</div>'}
function tips(){tab("tips");main.innerHTML='<h2 class="sec">Tips</h2><div class="box"><ul>'+TIPS.map(t=>'<li>'+e(t)+'</li>').join("")+'</ul></div>'}
function start(o,setName){clearInterval(tm);const names=Object.keys(o.sets);setName=setName||names[0];
 S={o,set:setName,items:o.sets[setName],i:0,picks:[],score:0,step:0,used:{},slots:{},shown:false,t:(o.secs||60),running:false,count:0};draw()}
function draw(){const {o}=S,tr=o.plain;tab(tr?"trivia":"games");const sets=Object.keys(o.sets);
 main.innerHTML='<div class="play" id="play"><div class="ph"><a class="btn" href="#'+(tr?"trivia":"")+'" style="min-height:40px;font-size:18px">'+(tr?"All sets":"Games")+'</a><div class="kicker">'+e(o.k||o.n)+'</div><button class="btn" id="reset" style="min-height:40px;font-size:18px">Restart</button></div>'+
 (sets.length>1?'<div class="sets">'+sets.map(s=>'<button data-set="'+e(s)+'" class="'+(s===S.set?"on":"")+'">'+e(s)+'</button>').join("")+'</div>':'')+
 '<div class="how">'+e(o.how)+'</div><div class="stage" id="stage">'+body()+'</div><div class="foot"><button class="btn" id="prev">Back</button><span class="score" id="sc">'+counter()+'</span><button class="btn red" id="next">Next</button></div></div>'}
function counter(){if(S.o.type==="sixty")return S.count+" named";const n=S.items.length;return S.i<n?(S.i+1)+" / "+n:"Done"}
function done(){return S.i>=S.items.length}
const H=(t,sz)=>'<div class="hero"'+(sz?' style="font-size:'+sz+'"':'')+'>'+e(t)+'</div>';
function body(){const {o}=S,it=S.items[S.i];
 if(o.type==="pick"){if(done()){const t=o.teams;const P=S.picks.map((p,k)=>p&&{p,k}).filter(Boolean);
   let h=H(t?"Combined XI":"His picks","40px")+'<ul class="list" style="columns:2;column-gap:10px">'+P.map(x=>'<li>'+(S.items[x.k][0]?'<i>'+e(S.items[x.k][0])+'</i>':'')+e(x.p.name)+'</li>').join("")+'</ul>';
   if(t){const a=P.filter(x=>x.p.side===0).length;h+=H(t[0]+' '+a+' · '+t[1]+' '+(P.length-a),"34px")}return h}
  return (it[0]?'<div class="sub">'+e(it[0])+'</div>':'')+pkb(0,it[1])+'<div class="or">or</div>'+pkb(1,it[2])+(it[3]?'<div class="note2">'+e(it[3])+'</div>':'')}
 if(o.type==="save"&&o.sit&&!done()){const p=S.picks[S.i],nm=it.slice(1);return '<div class="hero" style="font-size:clamp(30px,8vw,48px);color:var(--red2)">'+e(it[0])+'</div><div class="sub">Who do you want?</div><div class="trio">'+nm.map((n,k)=>'<button class="pk '+(p===undefined?"":p===k+1?"on":"off")+'" data-save="'+(k+1)+'"><span class="hero" style="font-size:clamp(34px,10vw,60px)">'+e(n)+'</span></button>').join("")+'</div>'}
 if(o.type==="save"){if(done())return H(o.endT||"Saved","44px")+'<ul class="list">'+S.picks.map((p,k)=>p===undefined?'':'<li><i>'+e(o.tag||"Save")+'</i>'+e(S.items[k][p])+'</li>').join("")+'</ul>';
  const p=S.picks[S.i];return '<div class="sub">'+e(o.lead||"Save one, the other two are gone")+'</div><div class="trio">'+it.map((n,k)=>'<button class="pk '+(p===undefined?"":p===k?"on":"off")+'" data-save="'+k+'"><span class="hero" style="font-size:clamp(34px,10vw,64px)">'+e(n)+'</span></button>').join("")+'</div>'+(p!==undefined&&!o.lead?'<div class="sub">'+e(it.filter((_,k)=>k!==p).join(" and "))+': erased</div>':'')}
 if(o.type==="opts"){if(done()){return H(o.endT||"His calls","40px")+'<ul class="list">'+S.items.map((x,k)=>'<li><i>'+e(S.picks[k]||"-")+'</i>'+e(Array.isArray(x)?x[0]:x)+'</li>').join("")+'</ul>'}
  const name=Array.isArray(it)?it[0]:it,note=Array.isArray(it)?it[1]:"";
  return (o.pre?'<div class="sub">'+e(o.pre)+'</div>':'')+H(name,"clamp(40px,12vw,88px)")+'<div class="choices" style="grid-template-columns:repeat('+(o.cols||Math.min(o.opts.length,2))+',1fr)">'+o.opts.map(v=>'<button data-opt="'+e(v)+'" class="'+(S.picks[S.i]===v?"ok":"")+'">'+e(v)+'</button>').join("")+'</div>'+(S.picks[S.i]&&note?'<div class="note2">'+e(note)+'</div>':'')}
 if(o.type==="ladder"){if(done())return H("His prices","44px")+'<ul class="list">'+S.items.map((n,k)=>'<li><i>'+e(S.picks[k]||"Not for sale")+'</i>'+e(n)+'</li>').join("")+'</ul>';
  const fee=o.fees[S.step];return '<div class="sub">'+e(o.pre)+'</div>'+H(it)+'<div class="clock60">'+e(fee)+'</div><div class="choices two"><button class="ok" data-lad="1">Sell</button><button class="red" data-lad="0">'+(S.step<o.fees.length-1?"No, higher":"Never")+'</button></div>'}
 if(o.type==="versus"){const P=o.players;if(done()){const t=P.map(n=>S.picks.filter(x=>x===n).length);return H("Final score","44px")+'<ul class="list">'+P.map((n,k)=>'<li><i>'+t[k]+'</i>'+e(n)+'</li>').join("")+'</ul>'}
  return '<div class="sub">'+e(P.join(" v "))+'</div>'+H(it,"clamp(40px,12vw,84px)")+'<div class="choices" style="grid-template-columns:repeat('+P.length+',1fr)">'+P.map(n=>'<button data-opt="'+e(n)+'" class="'+(S.picks[S.i]===n?"ok":"")+'" style="font-size:20px">'+e(n)+'</button>').join("")+'</div>'}
 if(o.type==="rank"){const n=S.items.length;let h='';
  if(!done())h+='<div class="sub">Where does he go?</div>'+H(it);else h+=H("Final ranking","44px");
  h+='<div class="nums">'+rng(n).map(k=>S.slots[k]!==undefined?'<button class="used" disabled>'+k+'<br>'+e(S.items[S.slots[k]])+'</button>':'<button data-num="'+k+'" '+(done()?"disabled":"")+'>'+k+'</button>').join("")+'</div>';return h}
 if(o.type==="silent"){if(done()){const hit=S.picks.map((p,k)=>p?S.items[k]:null).filter(Boolean);return H("He spoke at","44px")+'<ul class="list">'+(hit.length?hit.map(c=>'<li>'+e(c)+'</li>').join(""):'<li>'+e(o.none||"Nobody. Arsenal are the biggest, apparently.")+'</li>')+'</ul>'}
  const on=S.picks[S.i]===1;return '<button class="pk '+(on?"on":"")+'" data-sil="1"><span class="hero">'+e(it)+'</span></button><div class="sub">'+(on?"He spoke! Ask him why.":(o.tap||"Tap the club if he speaks. Swipe for the next one."))+'</div>'}
 if(o.type==="qa"&&o.plain){TG=o.grp||TG;if(done())return H(o.n+" done","44px")+(o.nextSet?'<a class="btn red" href="#'+o.nextSet+'">Next set</a>':"");return (it[2]?'<div class="lvl '+e(it[2]).toLowerCase()+'">'+e(it[2])+'</div>':"")+H(it[0],"clamp(30px,8vw,54px)")+'<div class="sub">Answer, for you</div><div class="ans">'+e(it[1])+'</div>'}
 if(o.type==="qa"){if(done()){const v=typeof o.verdict==="function"?o.verdict(S.score,S.items.length):"";return H(S.score+' / '+S.items.length)+(v?H(v,"40px"):'')}
  return H(it[0],"clamp(30px,8vw,54px)")+(S.shown?'<div class="ans">'+e(it[1])+'</div>':'<div class="sub">Answer, for you: '+e(it[1])+'</div><div class="choices two"><button class="ok" data-qa="1">Right</button><button class="red" data-qa="0">Wrong</button></div>')}
 if(o.type==="ask"){if(done())return H("Done");return (o.pre?'<div class="sub">'+e(o.pre)+'</div>':'')+H(it,"clamp(34px,9vw,64px)")}
 if(o.type==="sixty"){const ans=Array.isArray(o.answers)?o.answers:((o.answers||{})[S.set]||[]);
  return (o.showSet?H(S.set,"clamp(28px,7vw,46px)"):'')+'<div class="clock60" id="c60">'+S.t+'</div>'+(o.guide?'<div class="sub">'+e(o.guide)+'</div>':'')+
  '<div class="choices two">'+(S.running?'<button class="ok" data-act="plus">Got one</button>':'<button class="red" data-act="go">'+(S.t<(S.o.secs||60)?"Again":"Start "+(S.o.secs||60)+"s")+'</button>')+(ans.length?'<button data-act="show">'+(S.shown?"Hide":"Answers")+'</button>':'<button data-act="minus">Undo</button>')+'</div>'+
  (S.shown?'<ul class="list" style="columns:2;column-gap:10px">'+ans.map(a=>'<li>'+e(a)+'</li>').join("")+'</ul>':'')}
 return ''}
function pkb(k,name){const p=S.picks[S.i];const c=p?(p.side===k?"on":"off"):"";return '<button class="pk '+c+'" data-pick="'+k+'"><span class="hero">'+e(name)+'</span></button>'}
function go(d){if(S.o.type==="sixty")return;const n=S.items.length;
 if(d>0){if(S.i<n){S.i++;S.shown=false;S.step=0}}
 else if(S.i>0){S.i--;S.shown=false;S.step=0;if(S.o.type==="rank"){for(const k in S.slots)if(S.slots[k]>=S.i)delete S.slots[k]}}
 refresh()}
function refresh(){const st=document.getElementById("stage");if(!st)return;st.innerHTML=body();document.getElementById("sc").textContent=counter()}
main.addEventListener("click",ev=>{const b=ev.target.closest("button");if(b&&b.dataset.grp){TG=b.dataset.grp;trivia();return}if(!b||!S)return;const it=S.items[S.i];
 if(b.dataset.set!==undefined){start(S.o,b.dataset.set);return}
 if(b.id==="reset"){start(S.o,S.set);return}
 if(b.id==="next"){go(1);return} if(b.id==="prev"){go(-1);return}
 if(b.dataset.pick!==undefined){const s=+b.dataset.pick;const p=S.picks[S.i];if(p&&p.side===s)delete S.picks[S.i];else S.picks[S.i]={name:it[1+s],side:s};refresh();return}
 if(b.dataset.save!==undefined){const k=+b.dataset.save;S.picks[S.i]=S.picks[S.i]===k?undefined:k;refresh();return}
 if(b.dataset.opt!==undefined){S.picks[S.i]=b.dataset.opt;refresh();if(!(Array.isArray(it)&&it[1]))setTimeout(()=>go(1),350);return}
 if(b.dataset.lad!==undefined){if(+b.dataset.lad){S.picks[S.i]=S.o.fees[S.step];go(1)}else if(S.step<S.o.fees.length-1){S.step++;refresh()}else{S.picks[S.i]="Never";go(1)}return}
 if(b.dataset.sil!==undefined){S.picks[S.i]=S.picks[S.i]===1?0:1;refresh();return}
 if(b.dataset.num){S.slots[b.dataset.num]=S.i;go(1);return}
 if(b.dataset.qa!==undefined){if(+b.dataset.qa)S.score++;S.shown=true;refresh();return}
 const a=b.dataset.act;
 if(a==="show"){S.shown=!S.shown;refresh()}
 if(a==="plus"){S.count++;refresh()}
 if(a==="minus"){S.count=Math.max(0,S.count-1);refresh()}
 if(a==="go"){S.running=true;S.t=(S.o.secs||60);S.count=0;S.shown=false;refresh();clearInterval(tm);tm=setInterval(()=>{S.t--;const c=document.getElementById("c60");if(c)c.textContent=Math.max(S.t,0);if(S.t<=0){clearInterval(tm);S.running=false;refresh()}},1000)}
});
let sx=null,sy=null;
main.addEventListener("touchstart",ev=>{if(!S||!document.getElementById("play"))return;const t=ev.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
main.addEventListener("touchend",ev=>{if(sx===null)return;const t=ev.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){if(ev.target.closest(".sets"))return;go(dx<0?1:-1)}},{passive:true});
function route(){clearInterval(tm);S=null;const h=location.hash.slice(1);document.body.classList.toggle("playing",!!by[h]);if(by[h])start(by[h]);else if(h==="tips")tips();else if(h==="trivia")trivia();else games();scrollTo(0,0)}
addEventListener("hashchange",route);route();
}
