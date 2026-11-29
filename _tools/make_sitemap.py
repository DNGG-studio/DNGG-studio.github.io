# -*- coding: utf-8 -*-
"""公開サイトのサイトマップ（sitemap.xml）を作る。

ページ（.html）を足したり変えたりしたら、リポジトリのいちばん上で
    python _tools/make_sitemap.py
を実行し、できた sitemap.xml も同じ PR に入れる。
- 最終更新日（lastmod）は、そのファイルの最後のコミットの日付
- Search Console の確認用ファイル（google*.html）は入れない
- フォルダ名が _ や . で始まるもの（このフォルダなど）は公開されないので入れない
"""
import os
import subprocess
from xml.sax.saxutils import escape

SITE = 'https://dngg-studio.com/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def last_commit_date(path):
    out = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', path],
                         cwd=ROOT, capture_output=True, text=True).stdout.strip()
    return out or None


def pages():
    for dp, dns, fns in os.walk(ROOT):
        dns[:] = sorted(d for d in dns if not d.startswith(('.', '_')))
        for fn in sorted(fns):
            if not fn.endswith('.html') or fn.startswith('google'):
                continue
            rel = os.path.relpath(os.path.join(dp, fn), ROOT).replace(os.sep, '/')
            url = rel[:-len('index.html')] if fn == 'index.html' else rel
            yield rel, SITE + url


def main():
    items = sorted(pages(), key=lambda p: (p[1] != SITE, p[1]))
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for rel, url in items:
        lines.append('  <url>')
        lines.append('    <loc>%s</loc>' % escape(url))
        d = last_commit_date(rel)
        if d:
            lines.append('    <lastmod>%s</lastmod>' % d)
        lines.append('  </url>')
    lines.append('</urlset>')
    with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(lines) + '\n')
    print('sitemap.xml: %d pages' % len(items))


if __name__ == '__main__':
    main()
