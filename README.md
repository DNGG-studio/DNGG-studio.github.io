# DNGG-studio.github.io
DNGG-studioで作成しているアプリの紹介や説明を記載しています。

## サイトマップ

`sitemap.xml`（Google などに全ページを知らせる一覧）は、ページから自動で作る。`.html` を足したり変えたりしたら、ここで次を実行し、できた `sitemap.xml` も同じ PR に入れる。

```
python _tools/make_sitemap.py
```

`robots.txt` にサイトマップの場所を書いてある。Search Console（dngg-studio.com）にも 2026-11-30 に送信済み。
