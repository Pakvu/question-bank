import re, json, html, sys, os

PR = [['ASEAN+3','아세안 플러스 쓰리'],['ASEAN','아세안'],['CPTPP','씨피티피피'],['RCEP','알셉'],['CMIM','씨엠아이엠'],['AMRO','암로'],['ERPD','이알피디'],['SCPA','에스씨피에이'],['IPEF','아이펙'],['FORGE','포지'],['CHIP4','칩 포'],['APEC','에이펙'],['WTO','더블유티오'],['GDP','지디피'],['IMF','아이엠에프'],['FTA','에프티에이'],['EPA','이피에이'],['TPP','티피피'],['CMI','씨엠아이'],['EAS','이에이에스'],['APT','에이피티'],['FOIP','포입'],['EAEG','이이에이지'],['EAEC','이이에이씨'],['AMF','에이엠에프'],['ARF','에이알에프'],['ASEM','아셈'],['ACD','에이씨디'],['TAC','티에이씨'],['SCO','에스씨오'],['EPG','이피지'],['AOIP','에이오아이피'],['APC','에이피씨'],['AEC','에이이씨'],['AUKUS','오커스'],['ADMM','에이디엠엠'],['ADB','에이디비'],['AIIB','에이아이아이비'],['TCS','티씨에스'],['OTT','오티티'],['SNS','에스엔에스'],['PKO','피케이오'],['NSC','엔에스씨'],['ODA','오디에이'],['GSOMIA','지소미아'],['GCAP','지캡'],['JJOC','제이제이오씨'],['GPR','지피알'],['VER','브이이알'],['SII','에스아이아이'],['GATT','가트'],['OECD','오이씨디'],['KEDO','케도'],['BTS','비티에스'],['BRI','비알아이'],['QI','큐아이'],['G20','지 이십'],['G7','지 칠'],['EU','이유']]
def say(t):
    for a,b in PR: t=t.replace(a,b)
    return t


CSS = r'''
:root{--bg:#f6f7f9;--card:#fff;--ink:#17202b;--sub:#5b6675;--line:#dde2e9;--a:#1f5c8b;--soft:#e8f1f8;--mk:#ffe49a;--mki:#3d2c00;--ba:#e8f1f8;--bb:#fdf1e3}
@media(prefers-color-scheme:dark){:root{--bg:#11151b;--card:#1a212b;--ink:#e8edf3;--sub:#a3afbd;--line:#2e3845;--a:#7fbbe8;--soft:#1e3042;--mk:#6b5310;--mki:#fff1c2;--ba:#1e3042;--bb:#3a2c1a}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:15.5px/1.65 -apple-system,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif;word-break:keep-all;overflow-wrap:anywhere}
main{max-width:720px;margin:0 auto;padding:0 16px 200px}
header{padding:20px 0 8px}header small{color:var(--a);font-weight:700}h1{font-size:1.5rem;line-height:1.3;margin:4px 0 8px}
.sub{color:var(--sub);font-size:.92rem;margin:0}
.top{margin:12px 0 0;font-size:.9rem;display:flex;gap:14px;flex-wrap:wrap}.top a{color:var(--a)}
mark{background:var(--mk);color:var(--mki);padding:0 2px;border-radius:3px}
.note{background:var(--soft);border-radius:12px;padding:10px 14px;margin:12px 0;font-size:.92rem}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 4px}
.chips button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:5px 12px;font:inherit;font-size:.85rem;cursor:pointer}
h2{font-size:1.1rem;margin:30px 0 10px;padding-top:10px;border-top:3px solid var(--a)}
.ln{display:flex;flex-direction:column;margin:10px 0;max-width:92%;cursor:pointer}
.ln b{font-size:.75rem;color:var(--sub);margin:0 6px 2px}
.ln p{margin:0;padding:9px 13px;border-radius:14px;background:var(--ba);border:2px solid transparent}
.ln.B{margin-left:auto;align-items:flex-end}.ln.B p{background:var(--bb)}
.ln.on p{border-color:var(--a);box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 25%,transparent)}
.player{position:fixed;left:0;right:0;bottom:0;background:var(--card);border-top:1px solid var(--line);padding:8px 14px calc(10px + env(safe-area-inset-bottom));z-index:5}
.pin{max-width:720px;margin:0 auto}
.row{display:flex;align-items:center;gap:8px}
.row.btns{justify-content:space-between;margin-top:6px}
.player button,.player select{font:inherit;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:10px;padding:8px 0;min-width:44px;cursor:pointer}
.player button.main{background:var(--a);color:var(--bg);border-color:var(--a);flex:1.4;font-weight:700}
.player button{flex:1}.player select{padding:8px 6px;flex:1.2}
input[type=range]{flex:1;accent-color:var(--a)}
.pos{font-size:.8rem;color:var(--sub);min-width:62px;text-align:right}
.cur{font-size:.82rem;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px}
details{margin-top:6px;font-size:.85rem}summary{color:var(--sub);cursor:pointer}
details label{display:flex;gap:8px;align-items:center;margin-top:6px}details select{flex:1}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
'''

JS = r'''
(function(){
var D=window.__RADIO__, L=D.lines, CH=D.chapters, KEY='radio'+D.week;
var AU=null,T=null;
var synth=window.speechSynthesis, ok=!!(synth&&window.SpeechSynthesisUtterance);
var idx=0, playing=false, tok=0, rate=1, vA='', vB='', wake=null;
var $=function(s){return document.querySelector(s)};
var els=[].slice.call(document.querySelectorAll('.ln'));
var PR=__PR__;
function say(t){PR.forEach(function(p){t=t.split(p[0]).join(p[1])});return t}
function save(){try{localStorage.setItem(KEY,JSON.stringify({i:idx,r:rate,a:vA,b:vB}))}catch(e){}}
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');if(o.i>=0&&o.i<L.length)idx=o.i;if(o.r)rate=o.r;vA=o.a||'';vB=o.b||''}catch(e){}}
function koVoices(){return ok?synth.getVoices().filter(function(v){return /^ko/i.test(v.lang)}):[]}
function fillVoices(){
  var vs=koVoices(), a=$('#vA'), b=$('#vB');
  [a,b].forEach(function(s){s.innerHTML='';var o=document.createElement('option');o.value='';o.textContent='기본 목소리';s.appendChild(o);
    vs.forEach(function(v){var o=document.createElement('option');o.value=v.name;o.textContent=v.name;s.appendChild(o)})});
  if(vs.length>1){ if(!vA)vA=vs[0].name; if(!vB)vB=vs[1].name }
  a.value=vA; b.value=vB;
}
function voice(n){if(!n)return null;var vs=koVoices();for(var i=0;i<vs.length;i++)if(vs[i].name===n)return vs[i];return null}
function mark(i){
  els.forEach(function(e,k){e.classList.toggle('on',k===i)});
  var cur=L[i];
  $('#cur').textContent=(cur.s==='A'?'하나':'도윤')+' · '+CH[cur.c];
  $('#pos').textContent=(i+1)+' / '+L.length;
  $('#seek').value=i;
  els[i].scrollIntoView({block:'center',behavior:'smooth'});
}
function speak(i){
  if(i>=L.length){stop(true);return}
  idx=i; mark(i); save();
  var my=tok, l=L[i];
  var u=new SpeechSynthesisUtterance(say(l.t));
  u.lang='ko-KR'; u.rate=rate; u.pitch=(l.s==='A')?1.12:0.88;
  var v=voice(l.s==='A'?vA:vB); if(v){u.voice=v; u.lang=v.lang; if(vA&&vB&&vA!==vB)u.pitch=1}
  u.onend=function(){ if(my===tok&&playing) speak(i+1) };
  u.onerror=function(e){ if(my!==tok)return; if(e&&(e.error==='interrupted'||e.error==='canceled'))return; if(playing)setTimeout(function(){if(my===tok&&playing)speak(i+1)},200) };
  synth.speak(u);
}
function lock(on){try{if(on&&navigator.wakeLock){navigator.wakeLock.request('screen').then(function(w){wake=w}).catch(function(){})}else if(!on&&wake){wake.release();wake=null}}catch(e){}}
function play(){ if(AU){AU.playbackRate=rate;playing=true;$('#pp').textContent='⏸ 일시정지';lock(true);AU.play();return} if(!ok)return; tok++; synth.cancel(); playing=true; $('#pp').textContent='⏸ 일시정지'; lock(true); speak(idx) }
function pause(){ if(AU){playing=false;AU.pause();$('#pp').textContent='▶ 재생';lock(false);return} tok++; playing=false; if(ok)synth.cancel(); $('#pp').textContent='▶ 재생'; lock(false) }
function stop(done){ pause(); if(done){idx=0;mark(0);save()} }
function go(i){ i=Math.max(0,Math.min(L.length-1,i)); idx=i; mark(i); save(); if(AU){AU.currentTime=T[i]+0.02;return} if(playing){tok++;synth.cancel();speak(i)} }
function chStart(c){for(var i=0;i<L.length;i++)if(L[i].c===c)return i;return 0}
function curCh(){return L[idx].c}
load();
els.forEach(function(e,k){e.addEventListener('click',function(){go(k);if(!playing)play()})});
var chs=$('#chs');
CH.forEach(function(t,c){var b=document.createElement('button');b.textContent=t;b.addEventListener('click',function(){go(chStart(c))});chs.appendChild(b)});
var seek=$('#seek'); seek.max=L.length-1; seek.addEventListener('input',function(){go(+seek.value)});
$('#pp').addEventListener('click',function(){playing?pause():play()});
$('#prev').addEventListener('click',function(){go(idx-1)});
$('#next').addEventListener('click',function(){go(idx+1)});
$('#pch').addEventListener('click',function(){var c=curCh();go(idx>chStart(c)?chStart(c):chStart(Math.max(0,c-1)))});
$('#nch').addEventListener('click',function(){go(chStart(Math.min(CH.length-1,curCh()+1)))});
var rs=$('#rate'); rs.value=String(rate); if(rs.value!==String(rate)){rs.value='1';rate=1}
rs.addEventListener('change',function(){rate=+rs.value;save();if(AU){AU.playbackRate=rate;return}if(playing){tok++;synth.cancel();speak(idx)}});
$('#vA').addEventListener('change',function(e){vA=e.target.value;save();if(playing){tok++;synth.cancel();speak(idx)}});
$('#vB').addEventListener('change',function(e){vB=e.target.value;save();if(playing){tok++;synth.cancel();speak(idx)}});
if(!ok){$('#warn').hidden=false;$('#warn').textContent='이 브라우저는 음성 재생을 지원하지 않아요. 아래 대본을 읽으며 공부해 주세요.';document.querySelector('.player').hidden=true}
else{
  fillVoices(); if(synth.addEventListener)synth.addEventListener('voiceschanged',fillVoices);
  setTimeout(function(){fillVoices(); if(!AU&&!koVoices().length){$('#warn').hidden=false;$('#warn').textContent='한국어 음성을 찾지 못했어요. 기본 음성으로 재생을 시도하니, 소리가 이상하면 기기의 한국어 음성을 설치해 주세요.'}},1500);
}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&playing&&wake===null)lock(true)});
function useAudio(j){
  T=j.t; var a=new Audio('./audio/radio'+D.week+'.mp3'); a.preload='metadata';
  if(ok){tok++;synth.cancel()} playing=false; $('#pp').textContent='▶ 재생';
  AU=a; a.playbackRate=rate;
  a.addEventListener('loadedmetadata',function(){a.currentTime=T[idx]||0});
  a.addEventListener('timeupdate',function(){
    var t=a.currentTime,k=idx;
    if(!(t>=T[k]&&(k+1>=T.length||t<T[k+1]))){k=0;for(var i=0;i<T.length;i++){if(T[i]<=t+0.01)k=i;else break}}
    if(k!==idx){idx=k;mark(k);save()}
  });
  a.addEventListener('ended',function(){stop(true);a.currentTime=0});
  a.addEventListener('error',function(){AU=null;T=null;playing=false;$('#pp').textContent='▶ 재생'});
  document.querySelector('.player').hidden=false; $('#warn').hidden=true;
  var dt=document.querySelector('details'); if(dt)dt.hidden=true;
  var n=document.getElementById('mode'); if(n)n.textContent='녹음된 음성으로 재생해요.';
}
if(window.fetch){fetch('./audio/radio'+D.week+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j.t||j.t.length!==L.length)throw 0;useAudio(j)}).catch(function(){})}
mark(idx);
})();
'''
JS = JS.replace('__PR__', json.dumps(PR, ensure_ascii=False))

def esc(s): return html.escape(s, quote=False)

def parse(path):
    chapters=[]; lines=[]
    for raw in open(path,encoding='utf-8'):
        raw=raw.rstrip('\n')
        if not raw.strip(): continue
        if raw.startswith('## '):
            chapters.append(raw[3:].strip()); continue
        m=re.match(r'^([AB]):\s*(.+)$',raw)
        assert m, raw
        lines.append((m.group(1), m.group(2), len(chapters)-1))
    return chapters, lines

def disp(t):
    t=re.sub(r'\{([^|{}]+)\|([^{}]+)\}', r'\1', t)
    t=esc(t)
    return re.sub(r'\*\*(.+?)\*\*', r'<mark>\1</mark>', t)

def spoken(t):
    t=re.sub(r'\{([^|{}]+)\|([^{}]+)\}', r'\2', t)
    return t.replace('**','')

def build(week, title, src, out):
    chapters, lines = parse(src)
    chars=sum(len(spoken(t)) for _,t,_ in lines)
    mins=max(1,round(chars/335))
    data={'week':week,'chapters':chapters,'lines':[{'s':s,'t':spoken(t),'c':c} for s,t,c in lines]}
    body=''
    cur=-1
    for i,(s,t,c) in enumerate(lines):
        if c!=cur:
            cur=c; body+=f'<h2 id="c{c}">{esc(chapters[c])}</h2>'
        name='하나' if s=='A' else '도윤'
        body+=f'<div class="ln {s}" data-i="{i}"><b>{name}</b><p>{disp(t)}</p></div>'
    jd=json.dumps(data,ensure_ascii=False).replace('<','\\u003c')
    page=f'''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>동북아 {week}주차 라디오 · {title}</title><meta name="claude:search" content="동북아 {week}주차 강의 내용을 두 진행자가 대화로 풀어 주는 라디오 형식의 학습 페이지. 재생 버튼으로 음성으로 들을 수 있고 대본도 함께 보임."><style>{CSS}</style></head><body><main>
<p class="top"><a href="https://pakvu.github.io/question-bank/study.html">← 문제은행 · 공부하기</a><a href="./week{week:02d}.html">{week}주차 노트 보기</a><a href="./index.html">용어 사전</a></p>
<header><small>동북아 {week}주차 라디오</small><h1>{esc(title)}</h1><p class="sub">약 {mins}분 · 하나와 도윤이 비유로 풀어 주는 방송 · 화면을 켠 채로 들어 주세요</p></header>
<div class="note" id="warn" hidden></div>
<div class="note">▶ 재생을 누르면 대본을 읽어 줘요. <span id="mode"></span> 말풍선을 누르면 그 줄부터 들려요. 형광 표시는 시험에 나오는 핵심 용어예요.</div>
<div class="chips" id="chs"></div>
{body}
</main>
<div class="player"><div class="pin">
<div class="cur" id="cur"></div>
<div class="row"><input id="seek" type="range" min="0" value="0" step="1" aria-label="진행 위치"><span class="pos" id="pos"></span></div>
<div class="row btns"><button id="pch" aria-label="이전 장">⏮</button><button id="prev" aria-label="이전 줄">◀</button><button id="pp" class="main">▶ 재생</button><button id="next" aria-label="다음 줄">▶︎|</button><button id="nch" aria-label="다음 장">⏭</button><select id="rate" aria-label="재생 속도"><option value="0.8">0.8배</option><option value="0.9">0.9배</option><option value="1" selected>1배</option><option value="1.15">1.15배</option><option value="1.3">1.3배</option></select></div>
<details><summary>목소리 설정</summary><label>하나 <select id="vA"></select></label><label>도윤 <select id="vB"></select></label></details>
</div></div>
<script>window.__RADIO__={jd};</script><script>{JS}</script></body></html>'''
    open(out,'w',encoding='utf-8').write(page)
    return len(lines), chars, mins

TITLES={6:'동아시아, 누가 어떤 동네를 만들까',7:'동아시아 공동체의 분수령 ①',8:'동아시아 공동체의 분수령 ②',9:'일본의 대외정책: 안보·동맹·통상',10:'함께 사는 동아시아 경제질서',11:'한일 FTA의 정치경제',12:'한일관계의 정치적 이해',13:'문화교류와 한일관계',14:'한일관계의 미래비전'}
HERE=os.path.dirname(os.path.abspath(__file__))
OUT=os.path.join(HERE,'..','..','notes')
if __name__=='__main__':
    weeks=[int(a) for a in sys.argv[1:]] or sorted(TITLES)
    for w in weeks:
        print(w, build(w,TITLES[w],os.path.join(HERE,f's{w:02d}.txt'),os.path.join(OUT,f'radio{w}.html')))
