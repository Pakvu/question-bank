(()=>{
const DATA={"dongbuka":[{"t":"ASEAN(아세안)","w":[6,7],"d":"동남아 나라들의 모임. 동아시아 협력의 \"운전석\" 역할"},{"t":"ASEAN+3 (APT)","w":[6,7,8],"d":"아세안 + 한·중·일 협력체. 1997 외환위기 뒤 출범"},{"t":"EAS 동아시아정상회의","w":[6,7,8],"d":"2005 출범 정상회의. 2011 미·러 가입해 18개국"},{"t":"APEC","w":[6,7],"d":"아시아태평양 경제협력체 (1989)"},{"t":"ARF 아세안지역포럼","w":[7,8],"d":"아태 국가들의 안보 대화 모임 (1994)"},{"t":"ADMM-Plus","w":[8],"d":"아세안과 주요국 국방장관 회의"},{"t":"ACD 아시아협력대화","w":[7],"d":"태국 제안, 아시아~중동 35개국 대화체"},{"t":"SCO 상하이협력기구","w":[7],"d":"2001 중·러·중앙아가 만든 안보기구. 이후 인도·파키스탄·이란 가입"},{"t":"6자회담","w":[7],"d":"남·북·미·중·일·러의 북핵 협상 틀"},{"t":"TCS","w":[8],"d":"한중일 3국 협력 사무국"},{"t":"CMI 치앙마이 이니셔티브","w":[6,7,10],"d":"위기 때 서로 외화를 빌려주는 1:1 약속 묶음 (2000)"},{"t":"CMIM","w":[7,8,10],"d":"CMI를 하나의 다자 협정으로 바꾼 것 (2010). 2,400억 달러"},{"t":"AMRO","w":[8,10],"d":"아세안+3의 경제 감시·분석 기구. 2016 국제기구 전환"},{"t":"AMF 아시아통화기금","w":[6,8],"d":"1997 일본이 제안한 \"아시아판 IMF\". 미국·IMF 반대로 좌절"},{"t":"ADB / AIIB","w":[8],"d":"아시아개발은행(일본 주도) / 아시아인프라투자은행(중국 주도)"},{"t":"ERIA","w":[10],"d":"동아시아·아세안 경제연구센터"},{"t":"NEAT","w":[8],"d":"동아시아 싱크탱크 네트워크 (민간 Track 2)"},{"t":"JJOC","w":[9],"d":"일본 자위대 통합작전사령부 (2025)"},{"t":"NSC","w":[9],"d":"국가안전보장회의. 일본은 2013 설치"},{"t":"DICAS","w":[9],"d":"미일 방위산업 협력 포럼"},{"t":"국제교류기금","w":[13],"d":"일본의 문화·언어·학술 교류 전담기관 (1972)"},{"t":"국제문화진흥회","w":[13],"d":"전쟁 전 일본의 문화교류 기관"},{"t":"통상교섭본부","w":[11],"d":"한국의 FTA 협상 담당 조직"},{"t":"FTA","w":[11],"d":"서로 관세를 없애자는 약속"},{"t":"EPA","w":[11],"d":"FTA에 투자·인력·지재권 등을 더한 일본식 명칭"},{"t":"RTA 지역무역협정","w":[11],"d":"FTA 등 일부 나라끼리의 특혜 무역협정 전체"},{"t":"RCEP","w":[7,10,11],"d":"아세안+한중일+호주·뉴질랜드의 거대 FTA (2022 발효). 첫 한일 FTA 관계"},{"t":"TPP / CPTPP","w":[9,10,11],"d":"높은 수준의 태평양 FTA. 미국 탈퇴 후 일본 주도 CPTPP (2018)"},{"t":"IPEF","w":[10],"d":"미국 주도 인태 경제틀. 공급망 중심, 관세 협상 없음"},{"t":"FTAAP","w":[9,10],"d":"아태 전체를 묶는 FTA 구상"},{"t":"DEPA","w":[10],"d":"디지털 경제 동반자 협정. 한국 2024 가입"},{"t":"SCPA","w":[11,14],"d":"한일 공급망 파트너십 약정 (2026.3)"},{"t":"FORGE","w":[10,11],"d":"핵심광물 협력체"},{"t":"CHIP4","w":[10],"d":"한·미·일·대만 반도체 협력 구상"},{"t":"EAEG / EAEC","w":[6,7],"d":"마하티르의 \"동아시아끼리\" 경제모임 구상. 미국 반대로 좌절"},{"t":"일대일로 (BRI)","w":[6],"d":"중국의 육·해상 실크로드 인프라 구상 (2013)"},{"t":"FOIP","w":[6,7,9],"d":"자유롭고 열린 인도·태평양. 아베 제창(2016), 중국 견제 성격"},{"t":"AOIP","w":[7],"d":"아세안의 인도·태평양 관점 (2019)"},{"t":"APC","w":[7,8],"d":"호주 러드 총리의 아태공동체 구상"},{"t":"동아시아공동체론","w":[6],"d":"하토야마가 \"우애\"를 내세워 제안"},{"t":"자유와 번영의 호","w":[6,7],"d":"민주국가를 활 모양으로 잇는 일본 구상 (2006)"},{"t":"동북아 균형자론","w":[6],"d":"노무현 정부: 갈등을 예방하는 중견국 역할"},{"t":"동북아평화협력구상","w":[6],"d":"박근혜 정부: 환경·재난 등 쉬운 것부터 다자협력"},{"t":"동북아플러스 책임공동체","w":[6],"d":"문재인 정부의 지역 구상"},{"t":"지역화 / 지역주의","w":[6],"d":"시장이 저절로 이어짐 / 국가가 제도·정체성을 만듦"},{"t":"인식공동체","w":[6],"d":"국경을 넘어 지식·가치를 공유하는 전문가 네트워크"},{"t":"지역 아키텍처","w":[6],"d":"지역협력의 \"건물 설계도\"(범위·규칙·제도)"},{"t":"소프트파워","w":[6],"d":"강제나 돈이 아닌 매력으로 원하는 것을 얻는 힘"},{"t":"열린 지역주의","w":[6,7],"d":"바깥 나라도 참여할 수 있게 열어둔 지역협력"},{"t":"불간섭주의","w":[7],"d":"남의 나라 안의 일에 끼어들지 않기"},{"t":"ASEAN Way","w":[7,8],"d":"비공식·합의제·불간섭의 아세안식 일처리"},{"t":"ASEAN 중심성","w":[7,8],"d":"동아시아 협력을 아세안이 중심에서 이끈다는 원칙"},{"t":"허브앤스포크","w":[7,8],"d":"미국이 중심축, 각 나라가 바큇살인 1:1 동맹망"},{"t":"구성주의 / 현실주의","w":[7,8],"d":"규범·생각을 중시 / 힘·이익을 중시하는 국제정치 이론"},{"t":"제도적 다위니즘","w":[8],"d":"성과 내는 협력제도만 살아남는다는 전망"},{"t":"도광양회 / 주동작위","w":[6],"d":"힘을 감추고 기르기 / 주도적으로 나서기"},{"t":"화평굴기","w":[6],"d":"평화롭게 우뚝 선다"},{"t":"신형대국관계","w":[6],"d":"중국 제안: 충돌 말고 핵심이익 존중"},{"t":"베이징 컨센서스","w":[6,10],"d":"권위주의 아래 국가 주도 시장경제 발전 모델"},{"t":"워싱턴 컨센서스","w":[6,10],"d":"시장개방·민영화·규제완화 처방"},{"t":"연성균형","w":[6],"d":"매력·비전으로 하는 세력균형"},{"t":"안보 딜레마","w":[9],"d":"내가 방어를 키우면 남도 키워 모두 불안해짐"},{"t":"요시다 독트린","w":[9],"d":"가볍게 무장, 미국에 의존, 경제 우선"},{"t":"전수방위","w":[9],"d":"공격받았을 때만 방어한다는 원칙"},{"t":"비핵 3원칙","w":[9],"d":"핵을 만들지도, 갖지도, 들이지도 않는다"},{"t":"방위장비이전 3원칙","w":[9],"d":"무기수출 금지를 바꿔 수출을 허용하는 기준 (2014)"},{"t":"문민통제","w":[9],"d":"군대는 선거로 뽑힌 민간 정치인이 통제"},{"t":"종합안보·경제안보론","w":[9],"d":"자원·경제·환경도 안보라는 생각"},{"t":"보통국가론","w":[9],"d":"일본도 군사적으로 \"보통 나라\"가 되자 (오자와)"},{"t":"적극적 평화주의","w":[9,12],"d":"평화를 위해 적극적 역할(군사 포함)을 하자"},{"t":"집단적 자위권","w":[9],"d":"동맹이 공격받으면 함께 싸울 권리"},{"t":"존립위기사태","w":[9,14],"d":"일본의 존립이 위험해 무력행사가 가능한 상황"},{"t":"반격능력","w":[9],"d":"상대 미사일 기지 등을 타격할 능력"},{"t":"방위협력지침","w":[9],"d":"미일이 어떻게 협력할지 정한 가이드라인 (1978·97·2015)"},{"t":"주변사태","w":[9],"d":"일본 주변의 분쟁. 미군 후방지원 근거"},{"t":"RMA / 군사변환","w":[9],"d":"정보기술로 전쟁 방식을 바꾸는 혁신 / 미군의 개편"},{"t":"GPR","w":[9],"d":"해외 주둔 미군 재배치 계획"},{"t":"GSOMIA","w":[12],"d":"한일 군사정보보호협정 (2016)"},{"t":"ACSA","w":[14],"d":"상호군수지원협정 (한일은 미체결)"},{"t":"비교우위","w":[9],"d":"상대적으로 더 잘하는 것에 집중하면 모두 이익"},{"t":"신중상주의","w":[9],"d":"국가가 나서 수출을 늘리고 산업을 보호"},{"t":"발전국가","w":[9],"d":"관료가 산업정책으로 성장을 이끄는 국가"},{"t":"수출자율규제 (VER)","w":[9],"d":"상대 압력에 \"스스로\" 수출을 줄임"},{"t":"플라자 합의","w":[9],"d":"1985 엔화 가치를 크게 올리기로 한 합의"},{"t":"미일구조협의 (SII)","w":[9],"d":"일본 국내 제도·관행까지 다룬 협상"},{"t":"아베노믹스","w":[10],"d":"금융완화·재정·성장전략의 \"세 개의 화살\""},{"t":"새로운 자본주의","w":[10],"d":"성장과 분배의 선순환 (기시다)"},{"t":"양적완화 / 양적긴축","w":[10],"d":"중앙은행이 돈을 풀기 / 거둬들이기"},{"t":"차이나+1","w":[10],"d":"중국 외에 생산기지를 하나 더 두기"},{"t":"경제적 강압","w":[10],"d":"무역을 무기로 상대를 압박"},{"t":"누들볼 효과","w":[10],"d":"FTA마다 규칙이 달라 국수처럼 얽힘"},{"t":"IMF 링크","w":[10],"d":"CMIM 돈을 많이 쓰려면 IMF 프로그램이 필요한 조건"},{"t":"ERPD","w":[10],"d":"아세안+3 경제점검·정책대화"},{"t":"무역전환효과","w":[11],"d":"더 효율적인 바깥 대신 회원국에서 수입하게 됨"},{"t":"매개중심성","w":[11],"d":"네트워크에서 \"다리\" 역할을 하는 정도"},{"t":"린치핀","w":[11],"d":"바퀴가 빠지지 않게 하는 핀. 핵심축"},{"t":"가마우지 경제론","w":[11],"d":"한국이 벌어도 핵심 이익은 일본이 가져간다는 비유"},{"t":"오클랜드 3원칙","w":[11],"d":"CPTPP 신규 가입의 기준"},{"t":"IEEPA 관세 / 301조","w":[10,11,14],"d":"미국의 비상권한 관세(2026 위법 판결) / 불공정무역 대응 조항"},{"t":"CBAM","w":[11,14],"d":"EU의 탄소국경조정제도"},{"t":"1965년 체제","w":[12,13],"d":"한일기본조약·청구권협정으로 만들어진 관계의 틀"},{"t":"55년 체제","w":[12],"d":"1955년부터 이어진 자민당 장기집권 구조"},{"t":"고노 / 무라야마 담화","w":[12],"d":"위안부 관여 인정(1993) / 식민지배 사죄(1995)"},{"t":"김대중-오부치 선언","w":[12,13,14],"d":"1998 한일 파트너십 공동선언. 반성·사죄와 미래협력"},{"t":"화해·치유재단","w":[12],"d":"2015 합의로 만든 재단. 2018 해산 결정"},{"t":"국가면제","w":[12],"d":"한 나라는 다른 나라 법정에서 재판받지 않는다는 원칙"},{"t":"제3자 변제","w":[12,14],"d":"일본 기업 대신 한국 재단이 판결금을 지급 (2023)"},{"t":"사법화","w":[12],"d":"법원 판결이 외교 문제를 좌우하게 됨"},{"t":"투 트랙","w":[12,14],"d":"역사 문제와 협력을 따로 진행"},{"t":"디커플링","w":[12,14],"d":"한 문제가 다른 영역에 번지지 않게 분리"},{"t":"예방외교","w":[12],"d":"갈등이 커지기 전에 미리 관리"},{"t":"셔틀외교","w":[12,14],"d":"정상이 서로 오가며 정기적으로 만남"},{"t":"한류 / 문화개방","w":[13],"d":"한국 대중문화 유행 / 일본 대중문화 단계적 허용(1998~2004)"},{"t":"복합공생 네트워크","w":[14],"d":"여러 분야·주체가 얽혀 함께 사는 관계망"},{"t":"과제선진국","w":[10,12],"d":"문제를 먼저 겪어 타국에 교훈을 줄 수 있는 나라(일본)"},{"t":"군산복합체","w":[9],"d":"군대와 방위산업의 결합. 무기수출 3원칙이 발전을 억제"},{"t":"포괄정당의 딜레마","w":[9],"d":"여러 계층을 안은 자민당이 개방·보호 대립에 흔들림"},{"t":"미일 반도체협정","w":[9],"d":"1986 협정. 일본 점유율 하락, 한국·대만 추격"},{"t":"구보타 발언","w":[12,13],"d":"1953 \"좋은 일도 했다\" 발언으로 한일회담 중단"}],"maumri":[{"t":"리더십","w":[1],"d":"목표를 달성하도록 구성원에게 영향을 미치는 힘·능력"},{"t":"특성론 / 과정론","w":[1],"d":"리더 자질은 타고남 / 배워서 얻음"},{"t":"임명적 / 자생적 리더","w":[1],"d":"공식 권한의 리더 / 구성원이 인정한 리더"},{"t":"7S 모델","w":[1],"d":"맥킨지의 조직문화 7요소, 중심은 공유가치"},{"t":"가치경합모형","w":[1],"d":"퀸: 관계·혁신·위계·시장 문화"},{"t":"르윈-샤인 모형","w":[1],"d":"해빙 → 이동 → 재동결"},{"t":"조직효과성","w":[1],"d":"과업성과 + 구성원 유지·발전"},{"t":"특성이론","w":[2],"d":"효과적 리더의 자질을 찾는 이론"},{"t":"스톡딜 연구","w":[2],"d":"특성만으론 부족, 상황도 중요"},{"t":"관리격자","w":[2],"d":"생산·인간 관심으로 5유형. 팀형(9,9)이 이상적"},{"t":"LPC 척도","w":[2],"d":"가장 싫은 동료를 평가해 리더 성향 측정(피들러)"},{"t":"경로-목표이론","w":[2],"d":"하우스. 지시·지원·참여·성취지향"},{"t":"상황적 리더십","w":[2],"d":"허쉬·블랜차드. 부하 성숙에 따라 지시·설득·참여·위임"},{"t":"수퍼 리더십","w":[3],"d":"부하를 셀프 리더로 키움(만즈·심즈)"},{"t":"임파워먼트","w":[3,6],"d":"권한부여. 자율성×방향×후원"},{"t":"카리스마 귀인이론","w":[3],"d":"추종자가 카리스마라고 인식(콩거·카눈고)"},{"t":"변혁적 리더십","w":[3],"d":"가치관을 바꿔 변화를 이끔(Burns, Bass)"},{"t":"거래적 리더십","w":[3],"d":"성과와 보상의 교환"},{"t":"서번트 리더십","w":[3],"d":"섬기는 리더(그린리프 1977)"},{"t":"진정성 리더십","w":[3],"d":"본연의 자기대로 행동"},{"t":"피그말리온 효과","w":[4],"d":"긍정적 기대가 실제 결과를 만듦"},{"t":"욕구단계이론","w":[5],"d":"매슬로우: 생리·안전·소속·존경·자아실현"},{"t":"ERG이론","w":[5],"d":"알더퍼: 존재·관계·성장, 좌절-퇴행"},{"t":"2요인 이론","w":[5],"d":"허츠버그: 동기요인과 위생요인"},{"t":"기대이론","w":[5],"d":"브룸: 기대감×수단성×유의성"},{"t":"공정성 이론","w":[5],"d":"아담스: 준거인물과 투입·산출 비교"},{"t":"인지부조화","w":[5],"d":"페스팅거 이론. 공정성 이론에 영향"},{"t":"Big 5","w":[6],"d":"감성안정성·외향성·개방성·친화성·성실성"},{"t":"권한","w":[6],"d":"공식 지위에 부여된 합법적 권력"},{"t":"지위권력 / 개인권력","w":[6],"d":"보상·강제·합법 / 전문·준거"},{"t":"조직정치","w":[6],"d":"권력을 써서 자원을 통제하는 활동"},{"t":"갈등","w":[7],"d":"가치중립적. 순기능도 역기능도 가능"},{"t":"위기","w":[7],"d":"예기치 못한 심각한 손실·생존 위협"},{"t":"메디치 효과","w":[10],"d":"이질적인 것의 결합으로 새것 창조"},{"t":"유약겸하 / 여민동락","w":[10],"d":"몸을 낮춤 / 대중이 원하는 옳은 일"},{"t":"시뇨리아","w":[10,11],"d":"피렌체 정부(통치 위원회)"},{"t":"피렌체 공의회","w":[10],"d":"동서 교회 회의. 코시모 후원"},{"t":"플라톤 아카데미","w":[10,11],"d":"코시모가 후원한 학술 모임, 책임자 피치노"},{"t":"바사리 회랑","w":[10],"d":"피티궁과 베키오궁을 잇는 비밀 통로"},{"t":"파치 가문 음모","w":[11],"d":"로렌초 형제 암살 시도"},{"t":"백반","w":[12],"d":"모직 염색에 필수인 광물, 메디치 독점"},{"t":"비르투스 / 포르투나","w":[12],"d":"탁월함 / 행운"},{"t":"군주론","w":[12],"d":"마키아벨리의 위기의 정치학"}]};
const path=location.pathname,sub=/\/maumri\//.test(path)?'maumri':'dongbuka';
const wm=/week(\d+)/.exec(path),week=wm?+wm[1]:null;
const all=DATA[sub],mine=week?all.filter(x=>x.w.includes(week)):[];
const key=t=>t.split(/[\s(/]/)[0];
const css=`
#ns{position:fixed;z-index:30;left:max(16px,calc(50% - 360px - 300px));top:calc(50% + 28px);transform:translateY(-50%);width:276px;max-height:calc(100vh - 160px);overflow:auto;background:color-mix(in srgb,var(--card) 55%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:0;border-radius:20px;padding:14px;box-shadow:none;opacity:.82;transition:opacity .25s ease,background .25s ease;animation:nsin .6s ease both;translate:0 var(--ny,0px);will-change:translate;font-size:.88rem;line-height:1.5}
#ns:hover,#ns:focus-within{opacity:1;background:var(--card)}
@keyframes nsin{from{opacity:0;transform:translateY(calc(-50% + 8px))}to{opacity:.82;transform:translateY(-50%)}}
#ns h5{margin:0 0 8px;font-size:.78rem;color:var(--a);letter-spacing:.04em}
#ns .row{display:flex;gap:6px;align-items:center}
#ns input{flex:1;min-width:0;padding:9px 11px;border:1.5px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:inherit}
#ns input:focus{outline:0;border-color:var(--a)}
#ns button{border:0;background:var(--soft);color:var(--a);border-radius:10px;padding:7px 10px;font:inherit;font-weight:700;cursor:pointer}
#ns button:hover{filter:brightness(.96)}
#ns .cnt{margin:6px 2px 0;color:var(--sub);font-size:.8rem;min-height:1.2em}
#ns .res{margin-top:8px;display:grid;gap:6px}
#ns .res div{background:var(--soft);border-radius:12px;padding:8px 10px;cursor:pointer}
#ns .res b{display:block;color:var(--a)}#ns .res span{color:var(--ink);font-size:.82rem}
#ns .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
#ns .chips button{background:var(--bg);border:1px solid var(--line);color:var(--ink);font-weight:500;border-radius:999px;padding:4px 10px;font-size:.82rem}
#ns .chips button:hover{border-color:var(--a);color:var(--a)}
#ns .empty{color:var(--sub);font-size:.82rem}
.sq{background:#ffd54a;color:#1a1400;border-radius:3px;padding:0 1px}.sq.cur{background:#ff8a3d;color:#fff;outline:2px solid #ff8a3d}
#nsb{display:none;position:fixed;z-index:31;right:16px;bottom:16px;width:52px;height:52px;border-radius:50%;border:0;background:var(--a);color:var(--bg);font-size:22px;box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer}
@media(max-width:1239px){#nsb{display:block}#ns{display:none;left:12px;right:12px;top:auto;bottom:76px;transform:none;width:auto;max-height:62vh;opacity:1;animation:none;background:var(--card);box-shadow:0 8px 28px rgba(0,0,0,.15)}#ns.open{display:block}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const box=document.createElement('aside');box.id='ns';box.setAttribute('aria-label','용어 검색');
box.innerHTML=`<h5>용어 검색</h5><div class="row"><input id="nsq" type="search" placeholder="용어를 입력하세요" aria-label="용어 검색" autocomplete="off"><button id="nsp" type="button" aria-label="이전">↑</button><button id="nsn" type="button" aria-label="다음">↓</button></div><div class="cnt" id="nsc"></div><div class="res" id="nsr"></div><h5 style="margin-top:14px">${week?week+'주차 핵심 용어':'핵심 용어'}</h5><div class="chips" id="nsk"></div>`;
document.body.appendChild(box);
const fab=document.createElement('button');fab.id='nsb';fab.type='button';fab.textContent='🔍';fab.setAttribute('aria-label','용어 검색 열기');document.body.appendChild(fab);
fab.onclick=()=>{const nr=document.getElementById('nr');if(nr)nr.classList.remove('open');box.classList.toggle('open');if(box.classList.contains('open'))q.focus()};
const q=box.querySelector('#nsq'),cnt=box.querySelector('#nsc'),res=box.querySelector('#nsr'),chips=box.querySelector('#nsk');
chips.innerHTML=mine.length?mine.map(x=>`<button type="button" data-k="${esc(key(x.t))}" title="${esc(x.d)}">${esc(x.t)}</button>`).join(''):'<span class="empty">이 페이지에 등록된 핵심 용어가 없습니다.</span>';
let hits=[],cur=-1;
function clear(){document.querySelectorAll('span.sq').forEach(s=>{const p=s.parentNode;p.replaceChild(document.createTextNode(s.textContent),s);p.normalize()});hits=[];cur=-1}
function mark(term){
 const re=new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');
 const root=document.querySelector('main')||document.body;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('#ns,#nsb,script,style,nav')?NodeFilter.FILTER_REJECT:(re.test(n.nodeValue)?(re.lastIndex=0,NodeFilter.FILTER_ACCEPT):NodeFilter.FILTER_REJECT)});
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(n=>{const t=n.nodeValue,f=document.createDocumentFragment();let last=0,m;re.lastIndex=0;
  while((m=re.exec(t))){if(m[0]==='')break;f.appendChild(document.createTextNode(t.slice(last,m.index)));const s=document.createElement('span');s.className='sq';s.textContent=m[0];f.appendChild(s);last=m.index+m[0].length}
  f.appendChild(document.createTextNode(t.slice(last)));n.parentNode.replaceChild(f,n)});
 hits=[...root.querySelectorAll('span.sq')];
}
function go(i){if(!hits.length)return;hits[cur]?.classList.remove('cur');cur=(i+hits.length)%hits.length;const h=hits[cur];h.classList.add('cur');h.scrollIntoView({block:'center',behavior:'smooth'});cnt.textContent=`${cur+1} / ${hits.length}`}
function run(v,jump){
 v=v.trim();clear();res.innerHTML='';
 if(!v){cnt.textContent='';return}
 mark(v);
 const lv=v.toLowerCase();
 const m=all.filter(x=>x.t.toLowerCase().includes(lv)||x.d.toLowerCase().includes(lv));
 m.sort((a,b)=>(b.t.toLowerCase().includes(lv)-a.t.toLowerCase().includes(lv))||(b.w.includes(week)-a.w.includes(week)));
 res.innerHTML=m.slice(0,5).map(x=>`<div data-k="${esc(key(x.t))}"><b>${esc(x.t)} <small style="font-weight:400;color:var(--sub)">${x.w.join('·')}주</small></b><span>${esc(x.d)}</span></div>`).join('');
 if(!hits.length)cnt.textContent=m.length?'이 페이지에는 없어요':'검색 결과가 없습니다';
 else if(jump!==false)go(0);else cnt.textContent=`1 / ${hits.length}`;
}
let tm;q.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>run(q.value),120)});
q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();hits.length?go(e.shiftKey?cur-1:cur+1):run(q.value)}if(e.key==='Escape'){q.value='';run('')}});
box.querySelector('#nsn').onclick=()=>go(cur+1);box.querySelector('#nsp').onclick=()=>go(cur-1);
box.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(t){q.value=t.dataset.k;run(q.value)}});

/* 관성: 스크롤 속도만큼 살짝 끌려갔다가 스프링으로 돌아옴 */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
let y=0,tg=0,last=scrollY,raf=0;
function step(){
 tg*=.94;y+=(tg-y)*.06;
 box.style.setProperty('--ny',y.toFixed(2)+'px');
 if(Math.abs(y)>.03||Math.abs(tg)>.03)raf=requestAnimationFrame(step);else{box.style.setProperty('--ny','0px');raf=0}
}
addEventListener('scroll',()=>{
 const dy=scrollY-last;last=scrollY;
 tg=Math.max(-9,Math.min(9,tg-dy*.12));
 if(!raf)raf=requestAnimationFrame(step);
},{passive:true});
}
})();
