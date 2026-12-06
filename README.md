# DNGG-studio.github.io
DNGG-studioで作成しているアプリの紹介や説明を記載しています。

## サイトマップ

`sitemap.xml`（Google などに全ページを知らせる一覧）は、ページから自動で作る。`.html` を足したり変えたりしたら、ここで次を実行し、できた `sitemap.xml` も同じ PR に入れる。

```
python _tools/make_sitemap.py
```

`robots.txt` にサイトマップの場所を書いてある。Search Console（dngg-studio.com）にも 2026-11-30 に送信済み。

## 日本語と English の切り替え

どのページも、先頭に「日本語 | English」の切り替えを置く（日本語の下の英語の部分へ飛ぶ）。日本語以外のブラウザで開いた人は、自動で英語の部分へ飛ぶ。使い方のページは英語版がないので、English で紹介ページの英語の部分へ移る（使い方のページに英語の部分を置いたときは、紹介ページと同じに扱う）。

ページを足したら、ここで次を実行し、変わったページも同じ PR に入れる（何度流しても同じ結果になる）。

```
python _tools/lang_switch.py
```

切り替えは `<!-- lang-switch -->` と `<!-- /lang-switch -->` の間に入る。手で直さず、変えるときは `_tools/lang_switch.py` を直して流し直す。
