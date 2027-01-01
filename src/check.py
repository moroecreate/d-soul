#!/usr/bin/env python3
"""配る物の確かめ。ブラウザは使わない。違う所があれば、並べて終わりの番号1を返す。"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bad, seen = [], []
ok = lambda c, m: seen.append(m) or (None if c else bad.append(m))
read = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()
prj = json.loads(read('src/project.json'))
V = json.loads(read(prj['slug'] + '/values.json'))
R = {r['id']: r for r in V['rules']}

# 決まりと出典
ok(len(R) == len(V['rules']), '決まりの番号が重なっていない')
for r in V['rules']:
    for k in ('title', 'do', 'values', 'use_when', 'not_when', 'pass_if', 'why', 'decision'):
        ok(r.get(k), f"{r['id']} に {k} がある")
    ok((r['level'] == 'MUST') == ('floor' in r), f"{r['id']} 「必ず」だけが下限を持つ")
    for s in r['sources']:
        ok(s in V['sources'], f"{r['id']} の出典 {s} が一覧にある")
    ok(r['evidence'] == 'X' or r['sources'], f"{r['id']} 根拠があるなら出典もある")
used = {s for r in V['rules'] for s in r['sources']}
for k, s in V['sources'].items():
    ok(k in used, f'出典 {k} を使っている')
    ok(s['url'].startswith('https://') and s['read'], f'出典 {k} に場所と、確かめた範囲がある')

# 文の中に出てくる決まりの番号
files = [os.path.relpath(os.path.join(d, f), ROOT) for d, ds, fs in os.walk(ROOT) for f in fs if '.git/' not in d + '/' and '__pycache__' not in d]
texts = {f: read(f) for f in files if f.endswith(('.md', '.html', '.js', '.css', '.json', '.py', '.yml', '.txt')) or '/' not in f and f.startswith('LICENSE')}
for f, t in texts.items():
    t = re.sub(r'base64,[A-Za-z0-9+/=]+', '', t)
    for i in set(re.findall(r'\b(?:SIG|FRM|CON|ICO|TYP|COL|MAT|TCH|LAY|SHP|INF|STA|MOV|TIM|EVA)-\d+\b', t)):
        ok(i in R, f'{f} の {i} がある')
    # 個人の情報らしい形
    hits = [m for m in re.findall(r'[\w.+-]+@[\w-]+\.[\w.]+', t) if not re.search(r'@(example\.(com|jp)|expo-google|v\d)', m)] + re.findall(r'(?:/home/|/root/|/Users/|/mnt/)[\w./-]+', t)
    ok(not hits or f == 'src/check.py', f'{f} に、メールや手元の場所が無い {hits[:3]}')

# リンク
for f, t in texts.items():
    if not f.endswith('.md') or f.startswith('src/text/'):
        continue
    for u in re.findall(r'\]\(([^)\s]+)\)|<img src="([^"]+)"', t):
        u = (u[0] or u[1]).split('#')[0]
        if u and not u.startswith(('http', 'mailto')):
            ok(os.path.exists(os.path.normpath(os.path.join(ROOT, os.path.dirname(f), u))), f'{f} のリンク {u} が開ける')
for f in files:
    if f.startswith(('examples/', prj['slug'] + '/starters/')) and f.endswith('.html'):
        for u in re.findall(r'(?:href|src)="([^"#]+)"', texts[f].split('<script>')[0]):
            ok(not u.startswith('http') and os.path.exists(os.path.normpath(os.path.join(ROOT, os.path.dirname(f), u))), f'{f} の {u} が手元にある')

# 住所、権利者、AIの入口
raw = prj['repo'].replace('https://github.com/', 'https://raw.githubusercontent.com/') + '/' + prj['branch']
for f in ('README.md', 'AGENTS.md', 'llms.txt', 'docs/beginner.md', 'docs/pro.md', prj['slug'] + '/SKILL.md', f"chat/{prj['slug']}-chat.md"):
    for u in re.findall(r'https://[\w-]+\.github\.io/[^\s)`"]+', texts[f]):
        ok(u.startswith(prj['site'] + '/'), f'{f} の住所 {u} が project.json と同じ')
        ok(os.path.exists(os.path.join(ROOT, 'docs', u[len(prj['site']) + 1:] or 'index.html')), f'{f} の {u} に当たるファイルがある')
    for u in re.findall(r'https://(?:raw\.githubusercontent|github)\.com/[^\s)`]+', texts[f]):
        ok(u.startswith((prj['repo'], raw)), f'{f} の住所 {u} が project.json と同じ')
        if u.startswith(raw + '/'):
            ok(os.path.exists(os.path.join(ROOT, u[len(raw) + 1:])), f'{f} の {u} に当たるファイルがある')
for f in ('LICENSE', 'LICENSE-docs.md', prj['slug'] + '/LICENSE.txt'):
    ok(f"Copyright (c) {prj['date'][:4]} {prj['holder']}" in texts[f] and prj['holder'] in texts['THIRD_PARTY.md'], f'{f} の権利者が project.json と同じ')
for f, t in texts.items():
    for line in re.sub(r'base64,[A-Za-z0-9+/=]+', '', t).split('\n'):
        for m in re.finditer(re.escape(prj['holder']), line):
            ok(re.search(r'Copyright \(c\)|権利者|「' + prj['name'] + r'」\(|"holder"', line[max(0, m.start() - 60):m.start() + 20]), f'{f} の「{prj["holder"]}」は、権利者の表示だけ')
if '--release' in sys.argv:
    ok('__OWNER__' not in prj['repo'], '公開の前に、src/project.json の repo を本当の住所に替えた')

# 数のそろい
n = {k: sum(r['level'] == k for r in V['rules']) for k in ('MUST', 'SHOULD', 'TEST')}
vals = [v['basis'] for r in V['rules'] for v in r['values']]
top = read('README.md')
for word in (f"決まりが{len(R)}", f"{len(V['sources'])}件", f"値{len(vals)}個のうち、{vals.count('init')}個", f"骨格が{sum(p['kind'] == '骨格' for p in V['patterns'])}"):
    ok(word in top, f'READMEの数「{word}」が中身と同じ')
std = sum(s['who'] == '規格・公式指針' for s in V['sources'].values())
for p, word in (('README.md', f"規格と公式指針が{std}件"), ('docs/ergonomics.md', f"規格と公式指針が{std}件、研究と調査が{len(V['sources']) - std}件"), ('docs/ergonomics.md', f"値{len(vals)}個のうち{vals.count('init')}個")):
    ok(word in read(p), f'{p}の数「{word}」が中身と同じ')
ok(f"必ず{n['MUST']}、原則{n['SHOULD']}、試す{n['TEST']}" in read('CHANGELOG.md') and f"## {prj['version']}" in read('CHANGELOG.md'), 'CHANGELOGの数と版が中身と同じ')

# 色の対比
def lum(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return sum(w * (x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for w, x in zip((.2126, .7152, .0722), c))
con = lambda a, b: (max(lum(a), lum(b)) + .05) / (min(lum(a), lum(b)) + .05)
sets = {'D-Soul ' + k: {a[2:]: b for a, b in v.items()} for k, v in V['tokens'].items()}
brand = read('examples/team-brand/brand.css')
for k, b in zip(('暗い地', '明るい地'), re.findall(r'\{([^}]*)\}', brand)):
    sets['自社の色の例 ' + k] = dict(re.findall(r'--([\w-]+):\s*(#\w{6})', b))
low = 99
for k, t in sets.items():
    for a, base, need in [(a, g, 4.5) for a in ('ink', 'sub', 'acc') for g in ('g0', 'g1', 'g2', 'g3')] + [('edge', g, 3) for g in ('g0', 'g1', 'g2', 'g3')] + [('on-main', 'main', 4.5), ('on-acc', 'acc', 4.5)] + [(a, g, 4.5) for a in ('ok', 'warn', 'ng') if a in t for g in ('g0', 'g1', 'g2')]:
        c = con(t[a], t[base])
        low = min(low, c if need == 4.5 else 99)
        ok(c >= need, f'{k} の {a} と {base} が {need}:1以上({c:.1f})')

print(f'{len(seen)}か所を見て、違う所は{len(bad)}。字の一番低い対比 {low:.1f}:1')
print('\n'.join('  ' + b for b in bad))
sys.exit(1 if bad else 0)
