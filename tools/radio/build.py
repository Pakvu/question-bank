"""라디오 대본(sNN.txt) 읽기 도구. make_audio.py가 가져다 씁니다."""
import re, json, os

PR = [['ASEAN+3','아세안 플러스 쓰리'],['ASEAN','아세안'],['CPTPP','씨피티피피'],['RCEP','알셉'],['CMIM','씨엠아이엠'],['AMRO','암로'],['ERPD','이알피디'],['SCPA','에스씨피에이'],['IPEF','아이펙'],['FORGE','포지'],['CHIP4','칩 포'],['APEC','에이펙'],['WTO','더블유티오'],['GDP','지디피'],['IMF','아이엠에프'],['FTA','에프티에이'],['EPA','이피에이'],['TPP','티피피'],['CMI','씨엠아이'],['EAS','이에이에스'],['APT','에이피티'],['FOIP','포입'],['EAEG','이이에이지'],['EAEC','이이에이씨'],['AMF','에이엠에프'],['ARF','에이알에프'],['ASEM','아셈'],['ACD','에이씨디'],['TAC','티에이씨'],['SCO','에스씨오'],['EPG','이피지'],['AOIP','에이오아이피'],['APC','에이피씨'],['AEC','에이이씨'],['AUKUS','오커스'],['ADMM','에이디엠엠'],['ADB','에이디비'],['AIIB','에이아이아이비'],['TCS','티씨에스'],['OTT','오티티'],['SNS','에스엔에스'],['PKO','피케이오'],['NSC','엔에스씨'],['ODA','오디에이'],['GSOMIA','지소미아'],['GCAP','지캡'],['JJOC','제이제이오씨'],['GPR','지피알'],['VER','브이이알'],['SII','에스아이아이'],['GATT','가트'],['OECD','오이씨디'],['KEDO','케도'],['BTS','비티에스'],['BRI','비알아이'],['QI','큐아이'],['G20','지 이십'],['G7','지 칠'],['EU','이유']]
def say(t):
    for a, b in PR:
        t = t.replace(a, b)
    return t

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

def spoken(t):
    t=re.sub(r'\{([^|{}]+)\|([^{}]+)\}', r'\2', t)
    return t.replace('**','')

TITLES={6:'동아시아, 누가 어떤 동네를 만들까',7:'동아시아 공동체의 분수령 ①',8:'동아시아 공동체의 분수령 ②',9:'일본의 대외정책: 안보·동맹·통상',10:'함께 사는 동아시아 경제질서',11:'한일 FTA의 정치경제',12:'한일관계의 정치적 이해',13:'문화교류와 한일관계',14:'한일관계의 미래비전'}
