"""Anka ruh hâli simgeleri: Ali'nin logosunun SVG kopyası + ruh hâli çeşitleri.
Koordinatlar 1932x1932 (Ali'nin 2048 görselinin ölçüldüğü boyut)."""
import sys, os, cairosvg

W = 1932
CX = 966

BG = {  # (orta, köşe)
    'mutlu': ('#BC5622', '#7A3418'),
    'merakli': ('#2F9A8F', '#17504B'),
    'uykulu': ('#7A4A6A', '#3A2440'),
    'uzgun': ('#7D5E52', '#4A3530'),
    'agliyor': ('#5C6E8C', '#323C52'),
    'bayildi': ('#7D6A5E', '#4E4038'),
}
BODY = {
    'normal': ('#FFC077', '#FFA43C', '#FC9112'),
    'soluk': ('#D9B28C', '#C79A70', '#B5845A'),
}


def feathers(droop=0, pale=False):
    yl1, yl2 = ('#FFCB3C', '#E2A832') if not pale else ('#CDB58A', '#B09A70')
    rd1, rd2 = ('#DC4A20', '#C83A1C') if not pale else ('#A77A60', '#8E6650')
    a = droop
    return f'''
  <linearGradient id="fy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{yl1}"/><stop offset="1" stop-color="{yl2}"/></linearGradient>
  <linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{rd1}"/><stop offset="1" stop-color="{rd2}"/></linearGradient>
  <g transform="rotate({-a} 720 330)">
    <path d="M487 132 C640 152 740 200 800 250 L700 330 L606 322 C545 268 505 200 487 132Z" fill="url(#fy)"/>
    <path d="M642 242 L700 288 L672 292 C660 276 650 260 642 242Z" fill="#FFF1C2" opacity=".65"/>
  </g>
  <g transform="rotate({a} 1212 330)">
    <path d="M1418 141 C1290 160 1190 205 1130 252 L1230 330 L1312 315 C1368 262 1400 205 1418 141Z" fill="url(#fy)"/>
    <path d="M1273 245 L1226 282 L1252 288 C1260 276 1267 262 1273 245Z" fill="#FFF1C2" opacity=".65"/>
  </g>
  <g transform="rotate({-a * 0.6} 966 300)">
    <path d="M966 30 C1010 100 1045 175 1058 245 L872 245 C885 175 920 100 966 30Z" fill="url(#fr)"/>
    <path d="M972 155 C982 190 988 220 992 245 L948 245 C953 215 961 185 972 155Z" fill="#F2A090" opacity=".7"/>
  </g>'''


def body(pale=False):
    c1, c2, c3 = BODY['soluk' if pale else 'normal']
    belly1, belly2 = ('#FBE6B6', '#EBD3A0') if not pale else ('#EADCC4', '#D6C4A8')
    tl, td = ('#ECB45E', '#E09A3C') if not pale else ('#CDB291', '#BB9C78')
    tiles = []
    rows = [(1548, [849, 934, 1018], 0), (1633, [808, 892, 977, 1061], 1), (1718, [765, 849, 934, 1018, 1103], 0)]
    for y, xs, start in rows:
        for i, x in enumerate(xs):
            col = td if (i + start) % 2 else tl
            tiles.append(f'<rect x="{x}" y="{y}" width="65" height="65" rx="15" fill="{col}"/>')
    return f'''
  <radialGradient id="gv" gradientUnits="userSpaceOnUse" cx="720" cy="1180" r="1350">
    <stop offset="0" stop-color="{c1}"/><stop offset=".55" stop-color="{c2}"/><stop offset="1" stop-color="{c3}"/></radialGradient>
  <path d="M-10 1140 C190 560 560 235 966 235 C1372 235 1742 560 1942 1140 L1942 1942 L-10 1942Z" fill="url(#gv)"/>
  <ellipse cx="60" cy="1560" rx="70" ry="300" fill="#FFFFFF" opacity=".10" filter="url(#blur)"/>
  <radialGradient id="gb" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="{belly1}"/><stop offset=".8" stop-color="{belly1}"/><stop offset="1" stop-color="{belly2}"/></radialGradient>
  <ellipse cx="966" cy="1782" rx="440" ry="362" fill="#E08A2A" opacity=".35" filter="url(#blur)"/>
  <ellipse cx="966" cy="1780" rx="425" ry="347" fill="url(#gb)"/>
  {''.join(tiles)}'''


def wings(pale=False, sad=False):
    w1, w2 = ('#B2623F', '#7C3A22') if not pale else ('#9A7A66', '#6E5444')
    stripe = '#F2B93B' if not pale else '#C9AE80'
    rot = 10 if sad else 0
    left = f'''
    <path d="M229 1346 C380 1346 480 1410 483 1505 C472 1622 402 1730 304 1748 C205 1680 170 1585 174 1500 C176 1430 195 1385 229 1346Z" fill="url(#gw)"/>
    <path d="M287 1390 L336 1410 C290 1455 252 1510 240 1585 C226 1505 245 1432 287 1390Z" fill="#E8B8A6" opacity=".45"/>
    <path d="M219 1540 L269 1520 C276 1610 305 1680 352 1722 C285 1682 238 1622 219 1540Z" fill="{stripe}"/>'''
    return f'''
  <linearGradient id="gw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{w1}"/><stop offset="1" stop-color="{w2}"/></linearGradient>
  <g transform="rotate({rot} 330 1380)">{left}</g>
  <g transform="translate({W} 0) scale(-1 1) rotate({rot} 330 1380)">{left}</g>'''


EYES = [(702, 921, 318), (1212, 921, 318)]
PUP = [(739, 961), (1191, 961)]


def eye_whites(clip=True):
    s = ''
    for (x, y, r) in EYES:
        s += f'<circle cx="{x + 6}" cy="{y + 20}" r="{r}" fill="#E4DCD0"/>'
    for (x, y, r) in EYES:
        s += f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFFFFF"/>'
    return s


def pupils(dx=0, dy=0, r=201, teary=False):
    s = ''
    for (x, y) in PUP:
        x, y = x + dx, y + dy
        s += f'<circle cx="{x}" cy="{y}" r="{r}" fill="#1E1614"/>'
        s += f'<circle cx="{x + 54}" cy="{y - 62}" r="{57 if not teary else 66}" fill="#FFFFFF"/>'
        s += f'<circle cx="{x - 59}" cy="{y + 70}" r="22" fill="#E8E4DC"/>'
        if teary:
            s += f'<circle cx="{x - 20}" cy="{y + 120}" r="34" fill="#FFFFFF" opacity=".85"/>'
    return s


def beak(mode='open'):
    upper = '''
  <linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CA4A2C"/><stop offset="1" stop-color="#8E2A1E"/></linearGradient>
  <path d="M854 1180 Q966 1132 1078 1180 Q1042 1290 966 1332 Q890 1290 854 1180Z" fill="url(#gk)"/>
  <path d="M898 1191 Q966 1166 1034 1191 Q1000 1220 966 1229 Q932 1220 898 1191Z" fill="#DA7C6C"/>'''
    if mode == 'open':
        lower = '''<path d="M908 1280 Q918 1360 966 1387 Q1014 1360 1024 1280Z" fill="#6B1414"/>
  <ellipse cx="966" cy="1348" rx="30" ry="20" fill="#F7907E"/>'''
    elif mode == 'wail':
        lower = '''<path d="M896 1270 Q905 1420 966 1450 Q1027 1420 1036 1270Z" fill="#6B1414"/>
  <ellipse cx="966" cy="1402" rx="40" ry="26" fill="#F7907E"/>'''
    elif mode == 'tongue':
        lower = '''<path d="M930 1300 Q940 1345 966 1360 Q992 1345 1002 1300Z" fill="#6B1414"/>
  <path d="M948 1330 Q948 1400 980 1405 Q1010 1400 1004 1340Z" fill="#F7907E"/>'''
    else:  # kapalı
        lower = '<path d="M928 1300 Q940 1345 966 1356 Q992 1345 1004 1300Z" fill="#7A2018"/>'
    return lower + upper


def brows(kind, color='#5A2A14'):
    if kind == 'sad':  # iç uçlar yukarı
        d = ['M470 640 Q660 600 870 500', 'M1462 640 Q1272 600 1062 500']
    elif kind == 'raised':  # merak: biri kalkık
        d = ['M520 560 Q690 500 860 560', 'M1100 470 Q1260 380 1420 470']
    else:
        return ''
    return ''.join(f'<path d="{p}" fill="none" stroke="{color}" stroke-width="44" stroke-linecap="round"/>' for p in d)


def lids(cover_to, lidc='#F7A040', line='#7A3A18'):
    """Göz kapağı: beyazın üstünü cover_to'ya kadar kapatır."""
    s = ''
    for i, (x, y, r) in enumerate(EYES):
        s += f'<clipPath id="ec{i}"><circle cx="{x}" cy="{y}" r="{r + 2}"/></clipPath>'
        s += f'<g clip-path="url(#ec{i})"><path d="M{x - r - 10} {y - r - 10} H{x + r + 10} V{cover_to} Q{x} {cover_to + 40} {x - r - 10} {cover_to}Z" fill="{lidc}"/>'
        s += f'<path d="M{x - r - 10} {cover_to} Q{x} {cover_to + 40} {x + r + 10} {cover_to}" fill="none" stroke="{line}" stroke-width="22"/></g>'
    return s


def sad_lids(lidc='#F7A040', line='#7A3A18'):
    """Üzgün göz kapağı: dış köşe aşağıda, iç köşe yukarıda."""
    s = ''
    for i, (x, y, r) in enumerate(EYES):
        sx = -1 if i == 0 else 1  # dış taraf yönü
        xo, xi = x + sx * (r + 20), x - sx * (r + 20)
        yo, yi = y - 70, y - 250
        s += f'<clipPath id="sc{i}"><circle cx="{x}" cy="{y}" r="{r + 2}"/></clipPath>'
        s += f'<g clip-path="url(#sc{i})"><path d="M{xo} {y - r - 20} L{xo} {yo} L{xi} {yi} L{xi} {y - r - 20}Z" fill="{lidc}"/>'
        s += f'<path d="M{xo} {yo} L{xi} {yi}" stroke="{line}" stroke-width="22"/></g>'
    return s


def x_eyes():
    s = ''
    for (x, y) in PUP:
        for a in (45, -45):
            s += f'<rect x="{x - 150}" y="{y - 30}" width="300" height="60" rx="30" fill="#2A221E" transform="rotate({a} {x} {y})"/>'
    return s


def tears():
    s = '<linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE9FF"/><stop offset="1" stop-color="#6CC2F0"/></linearGradient>'
    for sx in (1, -1):
        x0 = CX - 330 * sx  # göz altı, dış taraf
        s += (f'<path d="M{x0 - 55} 1200 C{x0 - 70 * sx - 50} 1400 {x0 - 120 * sx - 60} 1600 {x0 - 140 * sx - 40} 1930 '
              f'L{x0 - 140 * sx + 90} 1930 C{x0 - 90 * sx + 60} 1600 {x0 - 30 * sx + 50} 1400 {x0 + 55} 1200Z" fill="url(#gt)" opacity=".92"/>')
        s += f'<path d="M{x0 - 20} 1240 C{x0 - 40 * sx - 20} 1400 {x0 - 70 * sx - 20} 1560 {x0 - 90 * sx - 10} 1700" fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" opacity=".7"/>'
    return s


def zzz():
    s = ''
    for (x, y, k) in ((870, 575, 0.7), (965, 495, 0.85), (1080, 405, 1.0)):
        w = 60 * k
        s += (f'<path d="M{x} {y} h{w} l{-w} {w * 1.1} h{w}" fill="none" stroke="#FFFFFF" stroke-width="{16 * k}" '
              f'stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>')
        s = (f'<path d="M{x} {y} h{w} l{-w} {w * 1.1} h{w}" fill="none" stroke="#5A2A6A" stroke-width="{16 * k + 18}" '
             f'stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>') + s
    return s


def qmark():
    return ('<text x="1410" y="1320" transform="rotate(14 1410 1240)" font-family="DejaVu Sans" font-weight="bold" font-size="300" fill="#FFD54A" '
            'stroke="#7A3418" stroke-width="16" paint-order="stroke" text-anchor="middle">?</text>')


def svg(mood):
    bg1, bg2 = BG[mood]
    pale = mood == 'bayildi'
    sad = mood in ('uzgun', 'agliyor', 'bayildi')
    droop = {'uzgun': 28, 'agliyor': 38, 'bayildi': 45, 'uykulu': 12}.get(mood, 0)
    face = ''
    over = ''
    if mood == 'mutlu':
        face = eye_whites() + pupils() + beak('open')
    elif mood == 'merakli':
        face = brows('raised') + eye_whites() + pupils(dx=75, dy=35) + beak('closed')
        over = qmark()
    elif mood == 'uykulu':
        face = eye_whites() + pupils(dy=60) + lids(960) + beak('closed')
        over = zzz()
    elif mood == 'uzgun':
        face = brows('sad') + eye_whites() + pupils(dy=70) + sad_lids() + beak('closed')
    elif mood == 'agliyor':
        face = brows('sad') + eye_whites() + pupils(dy=40, teary=True) + sad_lids() + tears() + beak('wail')
    elif mood == 'bayildi':
        face = eye_whites() + x_eyes() + beak('tongue')
    stars = ''
    if mood == 'bayildi':
        for (x, y, k) in ((520, 470, 1), (1420, 460, .8), (980, 210, .7)):
            stars += f'<path d="M0-1 L.25-.3 L1-.3 L.4 .15 L.6 .9 L0 .45 L-.6 .9 L-.4 .15 L-1-.3 L-.25-.3Z" fill="#FFC64A" transform="translate({x} {y}) scale({70 * k})"/>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {W}" width="{W}" height="{W}">
  <defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
  <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="966" cy="560" r="1450"><stop offset="0" stop-color="{bg1}"/><stop offset="1" stop-color="{bg2}"/></radialGradient></defs>
  <rect width="{W}" height="{W}" fill="url(#bg)"/>
  {feathers(droop, pale)}
  {body(pale)}
  {wings(pale, sad)}
  {face}
  {stars}
  {over}
</svg>'''


MOODS = ['mutlu', 'merakli', 'uykulu', 'uzgun', 'agliyor', 'bayildi']

if __name__ == '__main__':
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for m in MOODS:
        s = svg(m)
        open(f'{out}/anka-{m}.svg', 'w').write(s)
        cairosvg.svg2png(bytestring=s.encode(), write_to=f'{out}/anka-{m}-1024.png', output_width=1024, output_height=1024)
    print('ok')
