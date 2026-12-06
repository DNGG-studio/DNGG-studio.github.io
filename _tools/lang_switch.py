# -*- coding: utf-8 -*-
"""全ページの先頭に「日本語 | English」の切り替えを入れる（何度流しても同じ結果になる）。

ページを足したら、リポジトリのいちばん上で
    python _tools/lang_switch.py
を実行し、変わったページも同じ PR に入れる。

- 紹介ページ・プライバシーポリシー・トップ：英語の部分（<hr> の次の lang="en" の要素）の前に
  id="en" の切り替えを置き、English でそこへ飛ぶ。日本語で先頭へ戻る
- ブラウザの言語が日本語でない人は、開いたときに自動で英語の部分へ飛ぶ（URL に # があるときは飛ばない）
- 使い方のページ（manual.html）は英語版がないので、English で紹介ページの英語の部分（./#en）へ移る。自動では飛ばない
  （使い方のページに英語の部分があるときは、紹介ページと同じに扱う）
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BEGIN, END = '<!-- lang-switch -->', '<!-- /lang-switch -->'

STYLE = ('<style>'
         '.lang-switch{display:flex;justify-content:center;gap:10px;margin:0 0 20px;font-size:1.15em;font-weight:bold}'
         '.lang-switch a,.lang-switch span{display:inline-block;min-width:7em;padding:8px 18px;border-radius:24px;'
         'border:2px solid #1a73e8;text-align:center;text-decoration:none;line-height:1.4}'
         '.lang-switch a{color:#1a73e8;background:#fff}'
         '.lang-switch span{color:#fff;background:#1a73e8}'
         '.lang-switch small{display:block;font-size:.7em;font-weight:normal}'
         '</style>')

AUTO = ('<script>(function(){if(location.hash)return;'
        'var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";'
        'if(/^ja/i.test(l))return;'
        'var e=document.getElementById("en");if(!e)return;e.scrollIntoView();'
        'history.replaceState(null,"","#en");'
        # 画像やアプリの一覧（apps.js）が読み込まれて位置がずれるので、読み込みが終わったらもう一度合わせる
        'addEventListener("load",function(){if(location.hash==="#en")e.scrollIntoView();});})();</script>')


def block(html):
    return BEGIN + html + END


def top_switch(manual):
    if manual:
        en = '<a href="./#en" lang="en">English<small>App info in English</small></a>'
    else:
        en = '<a href="#en" lang="en">English ↓</a>'
    return block(STYLE + '<nav class="lang-switch" id="lang-top" aria-label="Language">'
                 '<span lang="ja" aria-current="true">日本語</span>' + en + '</nav>')


EN_SWITCH = block('<nav class="lang-switch" id="en" aria-label="Language">'
                  '<a href="#lang-top" lang="ja">日本語 ↑</a>'
                  '<span lang="en" aria-current="true">English</span></nav>')


def apply(path):
    s = open(path, encoding='utf-8').read()
    orig = s
    s = re.sub(re.escape(BEGIN) + '.*?' + re.escape(END) + r'\n?', '', s, flags=re.S)
    # 使い方のページでも、英語の部分（<hr> の次の lang="en" の要素）があれば、紹介ページと同じに扱う
    has_en = re.search(r'<hr>\s*\n?<\w+[^>]*\blang="en"', s)
    manual = os.path.basename(path) == 'manual.html' and not has_en
    s = re.sub(r'(<body[^>]*>\n?)', lambda m: m.group(1) + top_switch(manual) + '\n', s, count=1)
    if not manual:
        m = re.search(r'<hr>\s*\n?(<(\w+)([^>]*)\blang="en"([^>]*)>)', s)
        if not m:
            raise SystemExit('英語の部分が見つからない: ' + path)
        # 英語の部分の先頭に、id="en" の切り替えを置く（English と自動のジャンプはここへ飛ぶ）
        s = s[:m.start(1)] + EN_SWITCH + '\n' + s[m.start(1):]
        s = s.replace('</body>', block(AUTO) + '\n</body>', 1)
    if s != orig:
        open(path, 'w', encoding='utf-8', newline='\n').write(s)
        return True
    return False


def main():
    n = 0
    for dp, dns, fns in os.walk(ROOT):
        dns[:] = [d for d in dns if not d.startswith(('.', '_'))]
        for fn in fns:
            if fn.endswith('.html') and not fn.startswith('google'):
                n += apply(os.path.join(dp, fn))
    print('changed', n)


if __name__ == '__main__':
    main()
