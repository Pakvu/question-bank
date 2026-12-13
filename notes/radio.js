(()=>{
const wm=/week(\d+)/.exec(location.pathname),week=wm?+wm[1]:null;
if(!week||week<6||week>14||/\/maumri\//.test(location.pathname))return;
const base=new URL('./audio/',document.currentScript?document.currentScript.src:location.href);
const KEY='radio'+week;
fetch(new URL('radio'+week+'.json',base)).then(r=>{if(!r.ok)throw 0;return r.json()}).then(init).catch(()=>{});
function init(J){
const CH=J.ch||[],D=J.d;
const css=`
#nr{position:fixed;z-index:30;right:max(16px,calc(50% - 360px - 300px));top:calc(50% + 28px);transform:translateY(-50%);width:276px;max-height:calc(100vh - 160px);overflow:auto;background:color-mix(in srgb,var(--card) 55%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:0;border-radius:20px;padding:14px;opacity:.82;transition:opacity .25s ease,background .25s ease;animation:nrin .6s ease both;translate:0 var(--ry,0px);will-change:translate;font-size:.88rem;line-height:1.5}
#nr:hover,#nr:focus-within,#nr.on{opacity:1;background:var(--card)}
@keyframes nrin{from{opacity:0;transform:translateY(calc(-50% + 8px))}to{opacity:.82;transform:translateY(-50%)}}
#nr h5{margin:0 0 8px;font-size:.78rem;color:var(--a);letter-spacing:.04em}
#nr .cur{margin:0 2px 6px;color:var(--ink);font-weight:600;min-height:1.4em}
#nr .row{display:flex;gap:6px;align-items:center}
#nr input[type=range]{flex:1;min-width:0;accent-color:var(--a)}
#nr .tm{font-size:.78rem;color:var(--sub);min-width:84px;text-align:right}
#nr button,#nr select{border:0;background:var(--soft);color:var(--a);border-radius:10px;padding:7px 0;font:inherit;font-weight:700;cursor:pointer}
#nr .btns{margin-top:8px}#nr .btns button{flex:1}#nr .btns .pp{flex:2;background:var(--a);color:var(--bg)}
#nr .vol{margin-top:10px}#nr .vol span:first-child{font-size:1rem;cursor:pointer}
#nr select{padding:7px 4px;font-weight:500}
#nr .chips{display:grid;gap:4px;margin-top:10px}
#nr .chips button{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;background:var(--bg);border:1px solid var(--line);color:var(--ink);font-weight:500;border-radius:10px;padding:8px 10px;font-size:.84rem;line-height:1.35}
#nr .chips button small{color:var(--sub);font-size:.74rem;flex:none}
#nr .chips button:hover{border-color:var(--a)}
#nr .chips button.on{border-color:var(--a);background:var(--soft);color:var(--a);font-weight:700}
#nrb{display:none;position:fixed;z-index:31;right:76px;bottom:16px;width:52px;height:52px;border-radius:50%;border:0;background:var(--a);color:var(--bg);font-size:22px;box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer}
#nrb.on{outline:3px solid color-mix(in srgb,var(--a) 40%,transparent)}
@media(max-width:1239px){#nrb{display:block}#nr{display:none;left:12px;right:12px;top:auto;bottom:76px;transform:none;width:auto;max-height:62vh;opacity:1;animation:none;background:var(--card);box-shadow:0 8px 28px rgba(0,0,0,.15)}#nr.open{display:block}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const h1=document.querySelector('h1');
const box=document.createElement('aside');box.id='nr';box.setAttribute('aria-label','라디오');
box.innerHTML=`<h5>🎧 ${week}주차 라디오</h5><div class="cur" id="nrc"></div><div class="row"><input id="nrs" type="range" min="0" max="${Math.floor(D)}" value="0" step="1" aria-label="재생 위치"><span class="tm" id="nrt"></span></div><div class="row btns"><button id="nrp" type="button" aria-label="이전 장">⏮</button><button id="nrb1" type="button" aria-label="15초 뒤로">−15</button><button id="nrpp" class="pp" type="button">▶ 재생</button><button id="nrf" type="button" aria-label="15초 앞으로">+15</button><button id="nrn" type="button" aria-label="다음 장">⏭</button></div><div class="row vol"><span id="nrvi" aria-hidden="true">🔊</span><input id="nrv" type="range" min="0" max="100" value="100" step="1" aria-label="볼륨"><span class="tm" id="nrvt" style="min-width:38px">100%</span></div><div class="row" style="margin-top:8px"><select id="nrr" aria-label="재생 속도"><option value="0.8">0.8배</option><option value="0.9">0.9배</option><option value="1" selected>1배</option><option value="1.15">1.15배</option><option value="1.3">1.3배</option><option value="1.5">1.5배</option></select></div><div class="chips" id="nrk"></div>`;
document.body.appendChild(box);
const fab=document.createElement('button');fab.id='nrb';fab.type='button';fab.textContent='🎧';fab.setAttribute('aria-label','라디오 열기');document.body.appendChild(fab);
fab.onclick=()=>{const o=box.classList.toggle('open');const ns=document.getElementById('ns');if(o&&ns)ns.classList.remove('open')};
const $=s=>box.querySelector(s);
const a=new Audio(new URL('radio'+week+'.mp3',base));a.preload='metadata';
let rate=1,saved=0,vol=1;
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');if(o.r)rate=o.r;if(o.v>=0&&o.v<=1)vol=o.v;if(o.t>=0&&o.t<D-3)saved=o.t}catch(e){}
const rs=$('#nrr');rs.value=String(rate);if(rs.value!==String(rate)){rs.value='1';rate=1}
a.playbackRate=rate;a.volume=vol;
const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const chips=$('#nrk');
CH.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<span></span><small>'+fmt(c.t)+'</small>';b.firstChild.textContent=c.n;b.onclick=()=>{a.currentTime=c.t+0.02;if(a.paused)play()};chips.appendChild(b)});
function chIdx(t){let k=0;CH.forEach((c,i)=>{if(c.t<=t+0.05)k=i});return k}
const sk=$('#nrs'),tm=$('#nrt'),cur=$('#nrc'),pp=$('#nrpp');
let drag=false,lastSave=0;
function ui(){
 const t=a.currentTime||0;
 if(!drag)sk.value=Math.floor(t);
 tm.textContent=fmt(t)+' / '+fmt(D);
 const k=chIdx(t);cur.textContent=CH[k]?CH[k].n:'';
 [...chips.children].forEach((b,i)=>b.classList.toggle('on',i===k));
 if(Date.now()-lastSave>2000){lastSave=Date.now();try{localStorage.setItem(KEY,JSON.stringify({t:t,r:rate,v:vol}))}catch(e){}}
}
function play(){a.playbackRate=rate;a.play().catch(()=>{})}
a.addEventListener('loadedmetadata',()=>{if(saved)a.currentTime=saved;ui()});
a.addEventListener('timeupdate',ui);
a.addEventListener('play',()=>{pp.textContent='⏸ 일시정지';fab.classList.add('on');box.classList.add('on')});
a.addEventListener('pause',()=>{pp.textContent='▶ 재생';fab.classList.remove('on');box.classList.remove('on')});
a.addEventListener('ended',()=>{a.currentTime=0;pp.textContent='▶ 재생'});
pp.onclick=()=>a.paused?play():a.pause();
$('#nrb1').onclick=()=>{a.currentTime=Math.max(0,a.currentTime-15)};
$('#nrf').onclick=()=>{a.currentTime=Math.min(D-0.5,a.currentTime+15)};
$('#nrp').onclick=()=>{const t=a.currentTime,k=chIdx(t);a.currentTime=(t-CH[k].t>3?CH[k].t:CH[Math.max(0,k-1)].t)+0.02};
$('#nrn').onclick=()=>{const k=chIdx(a.currentTime);if(k+1<CH.length)a.currentTime=CH[k+1].t+0.02};
sk.addEventListener('input',()=>{drag=true;tm.textContent=fmt(+sk.value)+' / '+fmt(D)});
sk.addEventListener('change',()=>{drag=false;a.currentTime=+sk.value});
rs.onchange=()=>{rate=+rs.value;a.playbackRate=rate;try{localStorage.setItem(KEY,JSON.stringify({t:a.currentTime,r:rate,v:vol}))}catch(e){}};
if('mediaSession' in navigator){
 try{navigator.mediaSession.metadata=new MediaMetadata({title:(h1?h1.textContent.trim():week+'주차')+' · 라디오',artist:'동북아 공부 라디오'});
 navigator.mediaSession.setActionHandler('play',play);navigator.mediaSession.setActionHandler('pause',()=>a.pause());
 navigator.mediaSession.setActionHandler('seekbackward',()=>{a.currentTime=Math.max(0,a.currentTime-15)});
 navigator.mediaSession.setActionHandler('seekforward',()=>{a.currentTime=Math.min(D-0.5,a.currentTime+15)})}catch(e){}
}
const vs=$('#nrv'),vt=$('#nrvt'),vi=$('#nrvi');let pre=1;
function setVol(v,keep){vol=Math.max(0,Math.min(1,v));a.volume=vol;a.muted=false;vs.value=Math.round(vol*100);vt.textContent=Math.round(vol*100)+'%';vi.textContent=vol===0?'🔇':vol<.5?'🔉':'🔊';if(!keep)try{localStorage.setItem(KEY,JSON.stringify({t:a.currentTime,r:rate,v:vol}))}catch(e){}}
vs.addEventListener('input',()=>{setVol(vs.value/100);if(vol>0)pre=vol});
vi.onclick=()=>{if(vol>0){pre=vol;setVol(0)}else setVol(pre||1)};
setVol(vol,true);
a.addEventListener('error',()=>{box.remove();fab.remove()});
ui();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let y=0,tg=0,last=scrollY,raf=0;
 function step(){tg*=.94;y+=(tg-y)*.06;box.style.setProperty('--ry',y.toFixed(2)+'px');if(Math.abs(y)>.03||Math.abs(tg)>.03)raf=requestAnimationFrame(step);else{box.style.setProperty('--ry','0px');raf=0}}
 addEventListener('scroll',()=>{const dy=scrollY-last;last=scrollY;tg=Math.max(-9,Math.min(9,tg-dy*.12));if(!raf)raf=requestAnimationFrame(step)},{passive:true});
}
}
})();
