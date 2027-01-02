#!/usr/bin/env python3
"""配る物を、src/ の元から全部作る。

    python3 src/build.py          作り直す
    python3 src/build.py --check  作り直した結果が、いま置いてある物と同じかだけを見る

名前、版、権利者、置き場所の住所は src/project.json の1か所で決まる。替えたら、このファイルを動かす。
要る物は Python 3.9以上だけ。見本のページで新しい漢字を使った時だけ、fonttools と brotli も要る。
"""
import base64
import html
import json
import os
import re
import sys

SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)
sys.path.insert(0, SRC)
import starters  # noqa: E402

CHECK = '--check' in sys.argv
read = lambda *p: open(os.path.join(SRC, *p), encoding='utf-8').read()
data = lambda n: json.loads(read('data', n + '.json'))
J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
q = lambda s: json.dumps(s, ensure_ascii=False)

PRJ = json.loads(read('project.json'))
NAME, SLUG, VERSION = PRJ['name'], PRJ['slug'], PRJ['version']
RS = data('rules')
RULES, GROUPS = RS['rules'], RS['groups']
SOURCES, PATTERNS, COMMON, DECISIONS, STEPS = (data(n) for n in ('sources', 'patterns', 'common-values', 'decisions', 'steps'))
FRAMES = [p for p in PATTERNS if p['kind'] == '骨格']
ADDS = [p for p in PATTERNS if p['kind'] == '足す型']

BASIS = {'spec': '規格', 'study': '研究', 'init': '仮の値', 'reference': '参考', 'calc': '計算'}
CHECKED = {'auto': '自動', 'auto+human': '一部自動', 'human': '人'}
LICENSE_LINE = 'コードはMIT、文章と決まりはCC BY 4.0、埋め込んだ字体のMurechoはSIL Open Font License 1.1です。どれも仕事に使えます。文章を写して配る時は、名前と出どころを書いてください。権利者は' + PRJ['holder'] + 'です。'
HOLDER, YEAR, REPO = PRJ['holder'], PRJ['date'][:4], PRJ['repo'].rstrip('/')
RAW = REPO.replace('https://github.com/', 'https://raw.githubusercontent.com/') + '/' + PRJ['branch']
MARKS = dict(NAME=NAME, SLUG=SLUG, VERSION=VERSION, HOLDER=HOLDER, YEAR=YEAR, REPO=REPO, RAW=RAW)
stamp = lambda t: re.sub(r'@@(' + '|'.join(MARKS) + r')@@', lambda m: MARKS[m[1]], t)
changed = []


def put(path, text):
    """書き出す。--check の時は、違いだけを数える"""
    full = os.path.join(ROOT, path)
    old = open(full, encoding='utf-8').read() if os.path.exists(full) else None
    if old == text:
        return
    changed.append(path)
    if not CHECK:
        os.makedirs(os.path.dirname(full) or '.', exist_ok=True)
        open(full, 'w', encoding='utf-8', newline='\n').write(text)


# ---------- 部品セット ----------
def frame_css():
    o = ['/* 骨格。<main class="frame" data-frame="F11"> の中に data-slot を置く。場所は幅が決める */',
         '.frame{display:grid;gap:16px;padding:20px 16px;align-content:start;min-height:100dvh;grid-template-columns:minmax(0,1fr)}.frame>[data-slot]{min-width:0;display:grid;gap:12px;align-content:start}']
    rows = lambda k: '\n'.join(f".frame[data-frame={p['id']}]{{grid-template:{p['layout'][k]}}}" for p in FRAMES)
    names = sorted({s['name'] for p in FRAMES for s in p['layout']['slots']})
    o.append('\n'.join(f'.frame>[data-slot={s}]{{grid-area:{s}}}' for s in names))
    o.append(rows('phone'))
    o.append('@media (min-width:641px){.frame{gap:24px;padding:24px}\n' + rows('tablet') + '\n}')
    o.append('@media (min-width:1008px){.frame{gap:24px 32px;padding:28px 32px}\n' + rows('desktop') + '\n}')
    o.append('/* F09で対等な2つを比べる時。<main> に data-even を付け、先頭に head を足す。幅は5対5。data-other は、狭い画面だけに出す「もう片方の値」 */\n.frame[data-frame=F09][data-even]{grid-template:"head" auto "before" auto "after" auto "act" auto / minmax(0,1fr)}[data-other]{display:block}@media (min-width:641px){.frame[data-frame=F09][data-even]{grid-template:"head head" auto "before after" auto "act act" auto / minmax(0,1fr) minmax(0,1fr)}[data-other]{display:none}}.frame[data-even] ins{text-decoration-color:var(--sub)}')
    o.append('.frame[data-frame=F03]{place-content:center}.frame[data-frame=F11] [data-slot=work]{padding-inline:0}\n/* F10: まとめて実行するボタンは、いつも画面の下に残る。広い画面では題も残る */\n.frame[data-frame=F10]>[data-slot=act]{position:sticky;bottom:12px;z-index:2;align-self:end}@media (min-width:1008px){.frame[data-frame=F10]>[data-slot=head]{position:sticky;top:28px;align-self:start}}')
    return '\n'.join(o)


TOKENS = read('kit', 'tokens.css')
block = lambda rx: dict(re.findall(r'(--[\w-]+):([^;}]+)', re.search(rx, TOKENS)[1]))
SYSFONT = lambda s: s.replace('"Murecho",', '')
TOK = {'dark': block(r':root\{([^}]*)\}'), 'light': block(r'data-theme=light\]\{([^}]*)\}')}
TOK['dark']['--f'] = SYSFONT(TOK['dark']['--f'])

LIGHT = re.search(r'data-theme=light\]\{([^}]*)\}', TOKENS)[1]
FOLLOW = '/* data-theme を書かない時は、端末の設定に従う */\n@media (prefers-color-scheme:light){:root:not([data-theme]){' + LIGHT.strip() + '}}'
KIT = SYSFONT(stamp(read('kit', 'kit.css')).replace('@@TOK@@', re.sub(r'/\*.*?\*/\n?', '', TOKENS, count=1).strip() + '\n' + FOLLOW).replace('@@FRAME@@', frame_css()))
MUSTS = [r['id'] for r in RULES if r['level'] == 'MUST']
PLAN = '/* ' + NAME + ' ' + VERSION + ' 仕様を1つに決める。MIT License, Copyright (c) ' + YEAR + ' ' + HOLDER + ' */\n' + 'const FRAMES=' + J([dict(id=p['id'], name=p['name'], job=p['job'], items=p['items'], who=p['audience'], line=p['principle'], slots=[[s['name'], s['what']] for s in p['layout']['slots']]) for p in FRAMES]) \
    + ',ADDS=' + J([dict(id=p['id'], name=p['name'], job=p['job'], line=p['principle']) for p in ADDS]) + ',MUSTS=' + J(MUSTS) + ';\n' + stamp(read('kit', 'plan.js'))
HUMAN = 'const HUMAN_RULES=' + J([[r['id'], r['pass_if'], r['level']] for r in RULES if r['check'] != 'auto']) + ';'
AUDIT = f'/* {NAME} {VERSION} の検査。画面に読み込み、uiAudit() を呼ぶ。返事の ng、warn、unknown、min を報告に写す。MIT License, Copyright (c) {YEAR} {HOLDER} */\n' + HUMAN + '\n' + read('kit', 'audit.js') + '\n' + read('kit', 'ground.js')


GLOW = stamp(read('kit', 'glow.js'))
LENS = stamp(read('kit', 'lens.js'))
MOVE = stamp(read('kit', 'move.js'))


def values_json():
    pub = [{k: v for k, v in p.items() if k != 'site'} for p in PATTERNS]
    return json.dumps(dict(name=NAME, version=VERSION, date=PRJ['date'], license='CC-BY-4.0', groups=GROUPS, rules=RULES, tokens=TOK, common=COMMON, patterns=pub, steps=[dict(title=s['title'], what=s['what']) for s in STEPS], decisions=DECISIONS, sources=SOURCES), ensure_ascii=False, indent=1) + '\n'


# ---------- AIが読む文書 ----------
def rule_yaml(x):
    o = [f"- id: {x['id']}", f"  title: {q(x['title'])}", f"  level: {x['level']}", f"  evidence: {x['evidence']}", f"  do: {q(x['do'])}",
         '  values: [' + ', '.join(f"{{name: {q(v['name'])}, value: {q(v['value'])}, basis: {v['basis']}}}" for v in x['values']) + ']',
         f"  use_when: {q(x['use_when'])}", f"  not_when: {q(x['not_when'])}"]
    if 'floor' in x:
        o += [f"  floor: {q(x['floor'])}", f"  aim: {q(x['aim'])}"]
    return '\n'.join(o + [f"  pass_if: {q(x['pass_if'])}", f"  check: {x['check']}"] + ([f"  part: {x['part']}"] if 'part' in x else []))


def rules_md():
    o = [f'# {NAME} 決まり{len(RULES)}件\n', read('text', 'rules-head.md')]
    for g in GROUPS:
        o.append(f"## {g['id']} {g['name']}\n\n{g['line']}\n\n```yaml\n" + '\n'.join(rule_yaml(x) for x in RULES if x['id'][:3] == g['id']) + '\n```\n')
    return '\n'.join(o)


def short_rules():
    o = []
    for g in GROUPS:
        o.append(f"**{g['id']} {g['name']}** " + '、'.join(f"{x['id']} {x['title']}" for x in RULES if x['id'][:3] == g['id'] and x['level'] != 'MUST') + '\n')
    return '\n'.join(o)


def must_table():
    return '| 番号 | する事 | 割ったら不合格 |\n|---|---|---|\n' + '\n'.join(f"| {x['id']} {x['title']} | {x['do']} | {x['floor']} |" for x in RULES if x['level'] == 'MUST')


def css_vars():
    f = lambda k: '\n'.join(f'  {a}:{b};' for a, b in TOK[k].items())
    return '```css\n:root{color-scheme:dark;\n' + f('dark') + '\n}\n:root[data-theme=light]{color-scheme:light;\n' + f('light') + '\n}\n```\n'


def values_md():
    return f'# {NAME} 値\n\n`kit.css` の先頭と同じ値。暗い地が初期。明るい地は、同じ役の値だけを入れ替える。自分の色や字に替える時は、この名前のまま値だけを替える。\n\n' + css_vars() \
        + '\n| 種類 | 名前 | 値 | 根拠 | 理由 |\n|---|---|---|---|---|\n' + '\n'.join(f"| {t['kind']} | `{t['name']}` | {t['value']} | {BASIS[t['basis']]} | {t['why']} |" for t in COMMON) + '\n'


def patterns_md():
    o = [f'# {NAME} 骨格16と、足す型8\n', '`limits` は、やりすぎの境目。動きを減らす設定では、位置と大きさを動かさず、すぐ入れ替える。全部の型で同じ。\n']
    for p in PATTERNS:
        keys = ('id', 'kind', 'job', 'items', 'scene', 'values', 'motion', 'use', 'avoid', 'audience', 'limits', 'rules')
        v = {k: p[k] for k in keys}
        v['values'] = [{**x, 'basis': BASIS[x['basis']]} for x in p['values']]
        o.append(f"## {p['id']} {p['name']}\n\n{p['principle']}\n\n```json\n" + json.dumps(v, ensure_ascii=False) + '\n```\n')
    field = '\n'.join(read('site', 'field.js').split('\n')[:15])
    run = read('site', 'run.js')
    move = run[run.index(' /* 形が変わって'):run.index(' focus(){')].rstrip()
    o.append(read('text', 'patterns-tail.md').replace('@@FIELD@@', field).replace('@@MOVE@@', move))
    return '\n'.join(o)


def audit_md():
    rows = '\n'.join(f"| {x['id']} | {x['machine']['ng']} | {x['machine']['warn']} | {x['machine']['unknown']} |" for x in RULES if 'machine' in x)
    return f'# {NAME} 検査\n\n' + read('text', 'audit.md').replace('@@ROWS@@', rows)


def sources_md():
    o = [f'# {NAME} 理由と出典\n', read('text', 'sources-head.md'), '## 決まりごとの理由\n', '```yaml']
    o += [f"- id: {x['id']}\n  why: {q(x['why'])}\n  decision: {q(x['decision'])}\n  src: [{', '.join(x['sources'])}]" for x in RULES]
    o += ['```\n', f'## 答えが分かれた{len(DECISIONS)}件を、どう決めたか\n', '| 所 | 比べた案 | 決めた値 | 理由 | 決まり |', '|---|---|---|---|---|']
    o += [f"| {d['title']} | {d['options']} | {d['decided']} | {d['why']} | {' '.join(d['rules'])} |" for d in DECISIONS]
    o += [f'\n## 出典 {len(SOURCES)}件\n', '| 番号 | 誰(筆頭の著者)、いつ | 題(日本語に訳した物) | 確かめた範囲 | 場所 |', '|---|---|---|---|---|']
    bar = lambda s: s.replace('|', '/')
    o += [f"| {k} | {bar(s['who'])} {s['year']} | {bar(s['title'])} | {s['read']} | {s['url']} |" for k, s in SOURCES.items()]
    return '\n'.join(o) + '\n'


def skill_body():
    slots = '\n'.join(f"| {p['id']} {p['name']} | {p['job']} | {p['items']} | " + '、'.join(f"`{s['name']}` {s['what']}" for s in p['layout']['slots']) + ' |' for p in FRAMES)
    steps = '\n'.join(f"{i}. **{s['title']}**: {s['what']}" for i, s in enumerate(STEPS, 1))
    n = {k: sum(r['level'] == k for r in RULES) for k in ('MUST', 'SHOULD', 'TEST')}
    t = stamp(read('text', 'skill-body.md'))
    for a, b in (('@@SLOTS@@', slots), ('@@STEPS@@', steps), ('@@MUST@@', must_table()), ('@@SHORT@@', short_rules()), ('@@RING@@', starters.ring('wait')), ('@@N@@', str(len(RULES))), ('@@NM@@', str(n['MUST'])), ('@@NS@@', str(n['SHOULD'])), ('@@NT@@', str(n['TEST']))):
        t = t.replace(a, b)
    return t


# ---------- 触れる指針 ----------
def site_rows():
    rl = []
    for x in RULES:
        d = dict(id=x['id'], lv=x['level'], gr=x['evidence'], title=x['title'], do=x['do'], val=[[v['name'], v['value'], BASIS[v['basis']]] for v in x['values']], when=x['use_when'], no=x['not_when'], study=x['why'], decide=x['decision'], src=x['sources'], chk=x['pass_if'], how=CHECKED[x['check']])
        if 'floor' in x:
            d.update(floor=x['floor'], aim=x['aim'])
        rl.append(d)
    B = {'reference': '参', 'calc': '算', 'init': '仮'}
    D = [dict(id=p['site']['key'], u=p['id'], n=p['name'], g=p['kind'], sc=p['scene'], line=p['principle'], mv=p['motion'], v=[[v['name'], v['value'], B[v['basis']]] + ([v['why']] if 'why' in v else []) for v in p['values']], ok=p['use'], no=p['avoid'], who=p['audience'], bad=[list(x) for x in p['limits'].items()], v11=p['rules'], k=p['site']['knob'], use=p['site']['vars'], job=p['job'], items=p['items']) for p in PATTERNS]
    vc = {}
    for x in RULES:
        for v in x['values']:
            vc[BASIS[v['basis']]] = vc.get(BASIS[v['basis']], 0) + 1
    return ';\n'.join([
        f'const NAME={J(NAME)},TAGLINE={J(PRJ["tagline"])},LICENSE_LINE={J(LICENSE_LINE)}', 'const D=' + J(D), 'const TOK=' + J([[t['kind'], t['name'], t['value'], B[t['basis']], t['why']] for t in COMMON]),
        'const RULE=' + J(rl), 'const SRC=' + J({k: dict(who=s['who'], year=s['year'], title=s['title'], seen=s['read'], url=s['url']) for k, s in SOURCES.items()}),
        'const GRP=' + J([[g['id'], g['name']] for g in GROUPS]), 'const STEPS=' + J([[s['title'], s['what'], s['open']] for s in STEPS]),
        'const LOG=' + J([[d['title'], d['options'], d['decided'], d['why'], ' '.join(d['rules'])] for d in DECISIONS]), 'const VC=' + J(vc), 'const KITCSS=' + J(KIT), 'const AUDITJS=' + J(AUDIT)]) + ';'


def font(text):
    """見本のページが使う字だけを抜いた字体。字が足りている間は、置いてある物をそのまま使う"""
    need = set(re.sub(r'[\x00-\x1f]', '', text))
    d = os.path.join(SRC, 'fonts')
    have = set(open(os.path.join(d, 'chars.txt'), encoding='utf-8').read()) if os.path.exists(os.path.join(d, 'chars.txt')) else set()
    if not need <= have:
        import subprocess
        open(os.path.join(d, 'chars.txt'), 'w', encoding='utf-8').write(''.join(sorted(need | have)))
        for w in ('400Regular', '600SemiBold'):
            subprocess.run([sys.executable, '-m', 'fontTools.subset', os.path.join(d, f'Murecho_{w}.ttf'), '--text-file=' + os.path.join(d, 'chars.txt'), '--flavor=woff2', '--layout-features=kern,palt,tnum,liga', '--output-file=' + os.path.join(d, f'subset-{w[:3]}.woff2')], check=True)
    face = lambda w, r: f'@font-face{{font-family:"Murecho";font-weight:{r};font-display:block;src:url(data:font/woff2;base64,' + base64.b64encode(open(os.path.join(d, f'subset-{w}.woff2'), 'rb').read()).decode() + ') format("woff2")}'
    return face('400', '400 500') + face('600', '600 700')


def site():
    css = TOKENS + read('site', 'spec.css') + read('site', 'frames.css') + read('site', 'sheet.css') + read('site', 'sheet2.css')
    js = '\n'.join([HUMAN, read('site', 'samples.js'), read('site', 'samples-frames.js'), read('site', 'field.js'), read('site', 'run.js'), read('kit', 'audit.js'), read('kit', 'ground.js'), site_rows(), PLAN, read('site', 'app.js')]).replace('</', '<\\/')
    ascii_ = ''.join(map(chr, range(32, 127)))
    return f'''<!doctype html>
<!-- {NAME} {VERSION}。Copyright (c) {YEAR} {HOLDER}。コードはMIT、文章はCC BY 4.0。
     字体 Murecho: Copyright 2021 The Murecho Project Authors (https://github.com/positype/Murecho-Project)、SIL Open Font License 1.1。
     このファイルは src/build.py が作る。直す時は src/ を直す。 -->
<html lang="ja" data-audience="expert" data-posture="seated">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark light">
<meta name="description" content="{NAME}。{PRJ['tagline']}人間工学と認知科学の研究、規格をもとにした、日本語の画面の作り方。前提に答えると、仕様が1つに決まる。">
<title>{NAME}</title>
<style>
{css}
</style>
</head>
<body>
<script>
{js}
</script>
<script>
boot();
</script>
<style>{font(js + NAME + ascii_ + '⌘')}</style>
</body>
</html>
'''


def glow_page():
    """生成中の光を、触って見るページ。写すコードは、配る glow.js と同じ物"""
    t = stamp(read('site', 'glow.html'))
    for a, b in (('KIT', KIT), ('GLOW', GLOW), ('CODE', html.escape('<script>\n' + GLOW + '</script>\n', quote=False))):
        t = t.replace('{{' + a + '}}', b)
    return t


def lens_page():
    """曲がるガラスを、触って見るページ。写すコードは、配る lens.js と同じ物。絵は1枚に埋め込む(直接開いても、描ける)"""
    t = stamp(read('site', 'lens.html'))
    first = ':root{--lens-bend:1.25;--lens-width:0.8;--lens-flow:1}'
    code = html.escape('<style>' + first + '</style>\n<script>\n' + LENS + '</script>\n', quote=False).replace(first[6:-1], '<span class="vals">' + first[6:-1] + '</span>', 1)
    jpg = lambda n: 'data:image/jpeg;base64,' + base64.b64encode(open(os.path.join(SRC, 'site', n), 'rb').read()).decode()
    for a, b in (('KIT', KIT), ('LENS', LENS), ('CODE', code), ('NIGHT', jpg('lens-night.jpg')), ('SEA', jpg('lens-sea.jpg'))):
        t = t.replace('{{' + a + '}}', b)
    return t


def move_page():
    """つながる動きを、触って見るページ。写すコードは、配る move.js と同じ物"""
    t = stamp(read('site', 'move.html'))
    first = ':root{--move-speed:1;--move-bounce:.3}'
    code = html.escape('<style>' + first + '</style>\n<script>\n' + MOVE + '</script>\n', quote=False).replace(first[6:-1], '<span class="vals">' + first[6:-1] + '</span>', 1)
    for a, b in (('KIT', KIT), ('MOVE', MOVE), ('CODE', code)):
        t = t.replace('{{' + a + '}}', b)
    return t


# ---------- 住所だけを渡されたAIの入口 ----------
def outside(path):
    """手で書くページの中の、住所と権利者の名前と、READMEの「AIへ」だけを入れ替える"""
    t = open(os.path.join(ROOT, path), encoding='utf-8').read()
    t = re.sub(r'https://github\.com/[\w.-]+/' + SLUG + r'(?![\w-])', REPO, t)
    t = re.sub(r'https://[\w-]+\.github\.io/' + SLUG + r'(?=/)', PRJ['site'], t)
    t = re.sub(r'https://raw\.githubusercontent\.com/[\w.-]+/' + SLUG + r'/[\w.-]+(?=/)', RAW, t)
    t = re.sub(r'Copyright \(c\) \d{4} [^\n<]+', f'Copyright (c) {YEAR} {HOLDER}', t)
    a, z = '<!-- ここから下は src/build.py が作る -->', '<!-- ここまで -->'
    if a in t:
        t = t[:t.index(a) + len(a)] + '\n' + readme_ai() + t[t.index(z):]
    put(path, t)


def readme_ai():
    keep = 'g0 g1 g2 g3 ink sub edge hair acc on-acc main on-main ok warn ng'.split()
    css = lambda m: ';'.join(f'--{k}:{TOK[m]["--" + k]}' for k in keep)
    must = [r for r in RULES if r['level'] == 'MUST']
    extra = dict(FRAMES='\n'.join(['| 画面の仕事 | 骨格 | 要点 |', '|---|---|---|'] + [f"| {p['job']} | {p['id']} {p['name']} | {p['principle']} |" for p in FRAMES]),
                 DARK=css('dark'), LIGHT=css('light'), NMUST=str(len(must)), MUSTS='\n'.join(f"- `{r['id']}` {r['title']}: {r['floor']}" for r in must))
    return stamp(re.sub(r'@@(' + '|'.join(extra) + r')@@', lambda m: extra[m[1]], read('text', 'readme-ai.md')))


def entrances(chat):
    extra = {'@@CHATKB@@': str(round(len(chat.encode()) / 1000)), '@@NRULES@@': str(len(RULES)), '@@NSRC@@': str(len(SOURCES))}
    for src, out in (('agents.md', 'AGENTS.md'), ('llms.txt', 'llms.txt')):
        t = read('text', src)
        for k, v in extra.items():
            t = t.replace(k, v)
        put(out, stamp(t))
    mit = open(os.path.join(ROOT, 'LICENSE'), encoding='utf-8').read()
    for p in ['README.md', 'LICENSE', 'LICENSE-docs.md'] + sorted('docs/' + f for f in os.listdir(os.path.join(ROOT, 'docs')) if f.endswith('.md')):
        outside(p)
    mit = re.sub(r'Copyright \(c\) \d{4} [^\n]+', f'Copyright (c) {YEAR} {HOLDER}', mit)
    put(SLUG + '/LICENSE.txt', f'{NAME} {VERSION}\n\n1. コード(.js、.css、.html と、.md の中のコード)は、次のMIT License。\n2. 文章と決まり(.md の文と values.json)は、CC BY 4.0。\n   https://creativecommons.org/licenses/by/4.0/legalcode\n   写して配る時は「{NAME}」({HOLDER})をもとにした事、条件の場所、変えた所を書く。\n\n----\n\n' + mit)


def main():
    k = SLUG + '/'
    put(k + 'kit.css', KIT)
    put(k + 'plan.js', PLAN)
    put(k + 'audit.js', AUDIT)
    put(k + 'glow.js', GLOW)
    put(k + 'lens.js', LENS)
    put(k + 'move.js', MOVE)
    put(k + 'values.json', values_json())
    slots = {p['id']: p['layout']['slots'] for p in FRAMES}
    for p in FRAMES:
        put(k + f"starters/{p['id']}.html", starters.page(p['id'], p['name'], slots[p['id']]))
    put(k + 'reference/rules.md', rules_md())
    put(k + 'reference/values.md', values_md())
    put(k + 'reference/patterns.md', patterns_md())
    put(k + 'reference/audit.md', audit_md())
    put(k + 'reference/sources.md', sources_md())
    body = skill_body()
    put(k + 'SKILL.md', stamp(read('text', 'skill-head.md')) + body)
    chat = stamp(read('text', 'chat-head.md')) + body + '\n## 付け足し1. plan.js\n\n' + 'コードを動かせない時は、下の式を読んで、同じ答えを自分で出す。\n\n```js\n' + PLAN.strip() + '\n```\n\n## 付け足し2. kit.css\n\n画面のHTMLの `<style>` に、1字も変えずに全部入れる。\n\n```css\n' + KIT.strip() + '\n```\n\n## 付け足し3. glow.js\n\n「生成中の光」(4の章)を使う時だけ、画面の終わりの `<script>` に、1字も変えずに入れる。使わない画面には入れない。\n\n```js\n' + GLOW.strip() + '\n```\n'
    put(f'chat/{SLUG}-chat.md', chat)
    entrances(chat)
    put('docs/index.html', site())
    put('docs/glow.html', glow_page())
    put('docs/lens.html', lens_page())
    put('docs/move.html', move_page())
    print(('違う物' if CHECK else '書いた物') + f' {len(changed)}件', *changed[:40], sep='\n  ' if changed else ' ')
    return 1 if CHECK and changed else 0


if __name__ == '__main__':
    sys.exit(main())
