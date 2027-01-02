/*
 * DNGG-studio のアプリの一覧（公開サイトの正本）。
 * トップページ（index.html）と、各アプリの紹介ページ・使い方のページの「ほかのアプリ」の欄は、ここから作る。
 * shots：トップページの札に並べる画面の画像 [名前, 日本語の説明, 英語の説明]（4 枚まで）。画像は <フォルダ>/images/thumbs/<ja か en>/<名前>.jpg（幅 240px の JPEG）。
 * enShots：英語の画像（thumbs/en/）があれば true。
 * play：Google Play で配信を始めたら、パッケージ名を書く（トップページの札が「配信中」とストアへのリンクになる）。
 * privacy：プライバシーポリシーがこのサイトの外にあるとき、その URL を書く（ふだんは書かない。<フォルダ>/privacy.html へリンクする）。
 * アプリを足すときは、下の APPS に 1 件足すだけでよい（テンプレート template-android の docs/public-pages-guide.md「アプリの一覧」）。
 *
 * 使い方（ページの側）：
 *   <section class="dngg-apps" data-mode="others" data-current="<アプリのフォルダ>" data-lang="ja">
 *     <p><a href="../">DNGG-studio のアプリ一覧</a></p>   … スクリプトが動かないときに出る
 *   </section>
 *   <script src="../apps.js" defer></script>
 *   data-mode：others＝ほかのアプリ（各アプリのページ）、all＝すべて（トップページ）
 *   data-lang：ja か en
 */
(function () {
  var APPS = [
    {
      id: 'calendar-plus', video: 'dm8i9lDrosg', category: 'tool', icon: true, manual: true, play: 'jp.dngg.calendarplus',
      shots: [['1', '天気が予定の横に並ぶ 3 週の表示', '3-week view with weather'], ['3', '画像と添付ファイルの付いた予定', 'Event with images and files'], ['4', 'やることと予定のウィジェット', 'Widget with to-dos'], ['5', '天気の詳しい予報', 'Detailed forecast']], enShots: false,
      name: { ja: 'カレンダープラスα', en: 'Calendar Plus α' },
      desc: {
        ja: 'Google カレンダーの予定に、画像・ファイルの添付と 1 週間の天気をプラス。',
        en: 'Adds images, file attachments and 7-day weather to your Google Calendar.'
      }
    },
    {
      id: 'talking-clock', category: 'tool', icon: true, manual: true, play: 'jp.dngg.talkingclock',
      shots: [['1', 'コーギーの写真の着せ替え', 'Corgi photo theme'], ['2', '夕日の海と針の時計', 'Ocean sunset with an analog face'], ['3', '着せ替えのカテゴリー', 'Theme categories'], ['4', '設定の画面', 'Settings']], enShots: true,
      name: { ja: 'しゃべる時計', en: 'Talking Clock' },
      desc: {
        ja: '時刻を声で知らせる時計。写真の着せ替えや今日の予定の読み上げにも対応。',
        en: 'A clock that tells the time out loud, with photo themes and today\'s events.'
      }
    },
    {
      id: 'morning-news', category: 'tool', icon: true, manual: true, play: 'jp.dngg.morningnews',
      shots: [['1', '次の再生と予定の一覧', 'Next playback and schedules'], ['2', '再生の画面に重ねる時計と天気', 'Clock and weather over the player'], ['3', 'NAS のフォルダの情報源', 'A NAS folder as a source'], ['4', '時計と天気の設定', 'Clock and weather settings']], enShots: true,
      name: { ja: 'おはようニュースタイマー', en: 'Good Morning News Timer' },
      desc: {
        ja: '決めた時刻に、ニュースの再生を自動で開始。だめなら次の情報源へ。URL や NAS にも対応。',
        en: 'Plays the news at your set time, trying the next source if one fails. NAS too.'
      }
    },
    {
      id: 'photoframe-clock', category: 'tool', icon: true, manual: true,
      shots: [['1', '写真の上に時計と 1 週間の天気', 'Clock and weekly weather over your photos'], ['2', '写真・動画の場所と再生の設定', 'Photo locations and playback settings'], ['3', '時計と天気の配置を自由に変える', 'Move and resize the clock and weather'], ['4', '決めた時刻に自動で始めるスケジュール', 'Schedule to start automatically']], enShots: true,
      name: { ja: 'SOLMADO フォトフレーム', en: 'SOLMADO Photo Frame' },
      desc: {
        ja: 'NAS やクラウドの写真・動画を、撮影日と場所つきで流すフォトフレーム。時計と 1 週間の天気も表示。',
        en: 'A photo frame for NAS and cloud photos and videos, with date and place, a clock and weekly weather.'
      }
    },
    {
      id: 'food-tag', category: 'tool', icon: true, manual: true,
      shots: [['1', '経過日数と期限の色が並ぶ一覧', 'Days stored and expiry colors'], ['2', '番号を打つだけで入れる', 'Just type the number'], ['3', '写真と名前の付いた食品', 'Food with a photo and name'], ['4', '使用中と空きの番号', 'Numbers in use and free']], enShots: true,
      name: { ja: 'たべもの番号帳', en: 'Food Tag Log' },
      desc: {
        ja: '容器に番号シール。入れる・出すは番号を打つだけで、冷蔵庫の食べ物の日数と期限を管理。',
        en: 'Number tags on containers: type the number to track how long food has been in your fridge.'
      }
    },
    {
      id: 'launch-timer', category: 'tool', icon: true, manual: true,
      shots: [['1', '電源を入れたとき・決めた時刻の予定', 'Start-up and timed schedules'], ['2', '開くアプリと時刻・曜日', 'App, time and days to open'], ['3', '決めた時刻に強制停止', 'Force stop at a set time'], ['4', '開いた・止めたの記録', 'Log of what was opened and stopped']], enShots: false,
      name: { ja: 'アプリ起動タイマー', en: 'App Launch Timer' },
      desc: {
        ja: '電源を入れたときや決めた時刻に、選んだアプリを自動で開く・強制停止する。',
        en: 'Opens the apps you choose on start-up or at a set time, and force stops them on schedule.'
      }
    },
    {
      id: 'fast-file-sync', category: 'tool', icon: true, manual: true,
      shots: [['1', 'タスクの一覧とまとめて同期', 'Task list and Sync all'], ['2', '転送の速さと進み具合', 'Speed and progress'], ['3', '撮影日でのフォルダ分け', 'Folders by date taken'], ['4', '4 つの方式', 'Four sync modes']], enShots: true,
      name: { ja: '高速ファイル同期', en: 'Fast File Sync' },
      desc: {
        ja: 'スマホの写真やファイルを、家の PC・NAS へ。移動も、コピーも、ミラーも。',
        en: 'Move, copy or mirror photos and files from your phone to your PC or NAS.'
      }
    },
    {
      id: 'photo-privacy-share', category: 'tool', icon: true, manual: true, play: 'jp.dngg.photoprivacy',
      shots: [['1', 'はじめの画面', 'Home'], ['2', '位置情報のある写真に赤い札', 'Red badges on photos with location'], ['3', '入っている情報を危ない順に', 'Hidden info, most sensitive first'], ['4', '消した項目にチェック', 'Checks for removed info']], enShots: true,
      name: { ja: '写真の撮影情報削除', en: 'Photo Info Remover' },
      desc: {
        ja: '写真の撮影地・日時・機種を確かめて、消した写しをそのまま共有。写真の権限なし。',
        en: 'See the location, date and device hidden in photos, and share clean copies.'
      }
    },
    {
      id: 'subscription-keeper', category: 'tool', icon: true, manual: true, play: 'jp.dngg.subkeeper',
      shots: [['1', '今月の支払いと更新が近い順の一覧', 'This month and upcoming renewals'], ['2', '1 分で入れる契約の登録', 'Add a subscription in a minute'], ['3', '1 年の見込みと 6 か月の支払い', 'The coming year and next 6 months'], ['4', '解約して減った金額', 'Money saved by cancelling']], enShots: true,
      name: { ja: 'サブスク見張り帳', en: 'Subscription Keeper' },
      desc: {
        ja: 'サブスクの金額と更新日を手で入れるだけ。更新の前日に通知し、月・年の合計と節約額も分かる。',
        en: 'Enter your subscriptions by hand and get a reminder the day before each renewal.'
      }
    },
    {
      id: 'tabi-log', category: 'tool', icon: true, manual: true, play: 'jp.dngg.tabilog',
      shots: [['1', '経路と写真の地図', 'Route and photos on a map'], ['2', '旅のスライドショー', 'Trip slideshow'], ['3', 'その日の移動の全体', 'The day at a glance'], ['4', '立ち寄りと滞在時間', 'Stops and length of stay']], enShots: true,
      name: { ja: 'たびログ', en: 'TabiLog' },
      desc: {
        ja: '出かけると自動で記録、帰ると振り返り動画が自動でできる。旅の道のりと写真・動画を 1 本の動画に。',
        en: 'Records when you head out, and your trip video is ready when you get home.'
      }
    },
    {
      id: 'phone-watchman', category: 'tool', icon: true, manual: true,
      shots: [['1', '危険度の点数の高い順の一覧', 'Apps ranked by risk score'], ['2', '入手元と見つかったこと', 'Source and findings'], ['3', '広告の犯人さがし', 'Find the ad source'], ['4', 'VirusTotal で調べる', 'Check on VirusTotal']], enShots: true,
      name: { ja: 'スマホ見張り番', en: 'Phone Watchman' },
      desc: {
        ja: '勝手に入ったアプリ・広告を出すアプリ・危ない許可を持つアプリを見つけて、点数順に。',
        en: 'Find apps installed without your knowledge, ad sources and risky permissions, ranked.'
      }
    },
    {
      id: 'hinata-scope', category: 'tool', icon: true, manual: true,
      shots: [['1', 'カメラに一年の太陽の通り道', 'The sun\'s path on camera'], ['2', '置いたものの日陰を確かめる', 'Check shade before you build'], ['3', '月と時刻ごとの日当たり', 'A year of sunlight in numbers'], ['5', '空と建物の境目を指で直す', 'Fix the skyline by finger']], enShots: true,
      name: { ja: 'ひなたスコープ', en: 'HinataScope' },
      desc: {
        ja: 'カメラに一年の太陽の通り道を重ねて、置く場所の日当たりと日陰を確かめる。ソーラーパネルの目安も。',
        en: 'See the sun\'s path for the whole year over your camera, and check sunlight and shade at any spot.'
      }
    },
    {
      id: 'irochogo', category: 'tool', icon: true, manual: true,
      shots: [['1', 'カメラの前でAR試し塗り', 'Try your color in AR'], ['2', '点を足すほど仕上がりに近づく', 'More points, more real'], ['3', '混ぜた色のめやす', 'Preview the mixed color'], ['7', '54 社の塗料の色見本', 'Paint swatches from 54 brands']], enShots: true,
      name: { ja: '色調合＆AR試し塗り', en: 'Color Mixer & AR Paint Preview' },
      desc: {
        ja: '作った色を、カメラに映した物へその場で試し塗り。点を足すほど仕上がりに近づく。混色の計算や近い塗料探しも。',
        en: 'Try your color on real things in AR, point by point. Mix recipes and similar paints too.'
      }
    },
    {
      id: 'family-map', category: 'tool', icon: true, manual: true,
      shots: [['01-map', '家族の位置と地点の地図', 'Family and places on the map'], ['04-places', '登録した地点', 'Saved places'], ['03-history', '1 日の移動経路', 'Daily route'], ['02-notices', '家族からのお知らせ', 'Family alerts']], enShots: false,
      name: { ja: 'かぞくマップ', en: 'Family Map' },
      desc: {
        ja: '家族の居場所を地図で確認。自宅や学校への到着・出発を知らせます。位置は各自のドライブに暗号化。',
        en: 'See where your family is and get arrival alerts. Locations are encrypted in each member\'s own Drive.'
      }
    },
    {
      id: 'closed-test', video: 'E6fRc964uB8', category: 'tool', icon: true, manual: true, privacy: 'https://dngg-closed-test.web.app/privacy',
      shots: [['1', 'アプリの最初の画面', 'First screen'], ['2', '不具合のレポートの見本', 'Sample issue report'], ['3', '14 日間の進み具合', 'Progress over the 14 days'], ['5', '申請の回答のたたき台', 'Draft answers for the application']], enShots: true,
      name: { ja: 'クローズドテスト代行', en: 'Closed Test by DNGG STUDIO' },
      desc: {
        ja: 'アプリ開発者の方へ。Google Play の 14 日間のクローズドテストをお手伝い。Web 版から申し込めます。',
        en: 'For app developers: we help with the 14-day closed test on Google Play. Apply on the web, in 12 languages.'
      }
    },
    {
      id: 'machigai', category: 'game', icon: true, manual: true,
      shots: [['1', 'まちがいを見つける', 'Find the differences'], ['2', '絵をえらぶ', 'Pick a picture'], ['3', 'ヒント', 'Hints'], ['5', 'ぜんぶ見つけた', 'All found']], enShots: false,
      name: { ja: '絵本のまちがい探し', en: 'Picture Book Spot the Difference' },
      desc: {
        ja: '昔話の絵をくらべて、ちがう所を見つけるまちがい探し。30問が無料。ヒントは何回でも、広告なし。',
        en: 'Spot the difference in picture-book scenes. 30 free puzzles. No ads.'
      }
    },
    {
      id: 'aha', category: 'game', icon: true, manual: true,
      shots: [['1', '絵がゆっくり変わる', 'A slow change'], ['2', 'はじめの画面', 'Home'], ['3', '気づいたら「アハ！」', 'Found it'], ['4', '絵本だな', 'Bookshelf']], enShots: false,
      name: { ja: 'お話絵本でアハ！', en: 'Aha! with Picture Books' },
      desc: {
        ja: '昔話の絵の1か所が、ゆっくり変わります。気づけたら「アハ！」。147問がすべて無料、広告なし。',
        en: 'One spot in a picture-book scene changes slowly. Can you notice it? 147 free changes. No ads.'
      }
    },
    {
      id: 'silhouette-slide', category: 'game', icon: true, manual: true,
      shots: [['1', 'タイトル', 'Title'], ['2', '板を滑らせて影をそろえる', 'Slide boards to match the shadow'], ['3', '影がそろった', 'Shadow complete'], ['4', '面を選ぶ', 'Levels']], enShots: true,
      name: { ja: '影絵スライド', en: 'Shadow Slide' },
      desc: {
        ja: '机の上の板を縦横に滑らせ、壁に映る影を見本の形にそろえるパズル。1 手先を読んで、少ない手数でそろえよう。',
        en: 'Slide wooden boards so their shadows on the wall match the picture. Think ahead and solve it in fewer moves.'
      }
    },
    {
      id: 'kumiki', category: 'game', icon: true, manual: true, play: 'jp.dngg.kumiki.puzzle',
      shots: [['1', 'タイトル画面', 'Title screen'], ['2', 'プレイ画面', 'Gameplay'], ['karakuri', 'からくり屋敷のステージ', 'Karakuri house stage'], ['4', '銀河のステージ', 'Galaxy stage']], enShots: true,
      name: { ja: 'Block KUMIKI', en: 'KUMIKI: Wooden Block Puzzle' },
      desc: {
        ja: '木のブロックパズル。10ステージの仕掛けと、詰め組木50問。列をそろえて消そう。',
        en: 'Wooden block puzzle: 10 gimmick stages and 50 KUMIKI Puzzles. Clear the lines!'
      }
    },
    {
      id: 'biribiri-course', video: 'FYNiXVxoVFk', category: 'game', icon: true, manual: true, play: 'jp.dngg.biribiri',
      shots: [['1', '鉄に触れずに運べ', 'Don\'t touch the metal'], ['2', '道が下をくぐる立体交差', 'Paths that pass under themselves'], ['3', '動く仕掛け', 'Moving traps'], ['4', '2 つの遊び方', 'Two ways to play']], enShots: true,
      name: { ja: '電流ハラハライライラ棒', en: 'Buzz Path' },
      desc: {
        ja: '指でつまんだ輪を、電気の流れる鉄に触れないように運ぶコースゲーム。全 60 ステージ。',
        en: 'Guide the ring through 60 electrified courses without touching the metal.'
      }
    },
    {
      id: 'yubi-racket', category: 'game', icon: true, manual: true, play: 'jp.dngg.yubiracket',
      shots: [['1', '指でなぞってスマッシュ', 'Swipe to smash'], ['2', 'かわいい動物たちとテニス', 'Tennis with cute animals'], ['3', '5 つの大会・30 ぴきのライバル', '5 tournaments, 30 rivals'], ['6', '練習コートで腕みがき', 'Practice court']], enShots: true,
      name: { ja: 'スワイプスマッシュ', en: 'Swipe Smash' },
      desc: {
        ja: '指でなぞって打ち返す動物テニス。30 ぴきのライバルと勝ち抜き戦、的あて・壁打ちも。',
        en: 'Swipe to smash in animal tennis. Beat 30 rivals, plus target and wall practice.'
      }
    },
    {
      id: 'dice-roguelike-5min', video: '5x8azlnHcc0', category: 'game', icon: true, manual: true,
      shots: [['1', '役を作って攻撃', 'Strike with combos'], ['2', '次の敵を選ぶ道', 'Choose your path'], ['3', 'サイコロの面を書き換える', 'Rewrite your dice'], ['4', '8 戦目の賽の魔王', 'The Dice Overlord']], enShots: true,
      name: { ja: 'ダイス・ローグ5', en: 'Dice Rogue 5' },
      desc: {
        ja: 'サイコロを振って役を作り、8 体の敵を倒す。5 分で遊び切るローグライト。',
        en: 'Roll dice, build combos and beat 8 foes. A roguelite you finish in 5 minutes.'
      }
    },
    {
      id: 'umineko-marche', category: 'game', icon: true, manual: true,
      shots: [['1', '島の港町', 'A harbor town on an island'], ['2', '思い出を覚えている住民', 'Residents who remember you'], ['5', '家具を DIY', 'Craft furniture'], ['6', '町をよみがえらせる', 'Revive the town']], enShots: true,
      name: { ja: 'うみねこマルシェへようこそ', en: 'Welcome to Umineko Marche' },
      desc: {
        ja: 'さびれた港町に移り住み、思い出を覚えている住民たちと町をよみがえらせる 3D スローライフ。',
        en: 'Revive a sleepy harbor town with residents who remember you. A 3D slow life game.'
      }
    },
    {
      id: 'flick-fishing', video: 'uoRGyqNHf_M', category: 'game', icon: true, manual: true,
      shots: [['1', 'フリックで打って巻く', 'Flick-type to reel in'], ['2', '魚が休んだら一気に', 'Reel when the fish rests'], ['3', '30 種類の魚', '30 kinds of fish'], ['4', '5 つの釣り場で大会', 'Contests at 5 spots']], enShots: true,
      name: { ja: 'フリックつり', en: 'Flick Fishing' },
      desc: {
        ja: 'フリック入力で言葉を打ってリールを巻く釣りゲーム。魚が休んだ瞬間に一気に打とう。',
        en: 'Flick-type words to reel in fish. Wait while it fights, then type fast.'
      }
    },
    {
      id: 'tetogravity', category: 'game', icon: true, manual: true, play: 'jp.dngg.tetogravity',
      shots: [['1', 'とことんテトグラ', 'Endless mode'], ['2', 'お城防衛', 'Castle defense'], ['3', '木を育てよう', 'Grow a tree'], ['4', '3 つのモード', '3 modes']], enShots: true,
      name: { ja: 'TETOGRAVITY（テトグラビティ）', en: 'TETOGRAVITY' },
      desc: {
        ja: '落ちてくるブロックを、空に浮かぶ島の上に積み上げる重力バランスゲーム。',
        en: 'Stack falling blocks on an island floating in the sky.'
      }
    },
    {
      id: 'irodori-survivor', category: 'game', icon: true, manual: true,
      shots: [['1', 'タイトル', 'Title'], ['2', 'プレイ画面', 'Gameplay'], ['4', '仲間を選ぶ', 'Choose a buddy'], ['5', 'ステージを選ぶ', 'Choose a stage']], enShots: true,
      name: { ja: 'いろどり冒険サバイバー', en: 'IRODORI SURVIVOR' },
      desc: {
        ja: '絵本の世界で 30 分生きのびよう。攻撃は自動、操作は移動だけのサバイバーアクション。',
        en: 'Survive 30 minutes in a picture-book world. Attacks are automatic. Just move.'
      }
    },
    {
      id: 'reversi', category: 'game', icon: true, manual: true, play: 'jp.dngg.reversi',
      shots: [['1', 'ホーム', 'Home'], ['2', 'ヒント', 'Hints'], ['3', '振り返り', 'Game review'], ['4', '定石レッスン', 'Opening lessons']], enShots: true,
      name: { ja: 'リバーシ先生', en: 'Reversi Sensei' },
      desc: {
        ja: '20 段階の CPU、理由つきヒント、振り返り、定石学習でリバーシが上達。',
        en: 'Get better at Reversi with 20 CPU levels, explained hints and game review.'
      }
    },
    {
      id: 'sky-license', category: 'game', icon: true, manual: true,
      shots: [['1', '軽飛行機', 'Light plane'], ['2', 'スカイダイビング', 'Skydiving'], ['3', 'ロケットベルト', 'Rocket belt'], ['4', '課題を選ぶ', 'Missions']], enShots: false,
      name: { ja: 'スカイライセンス', en: 'Sky License' },
      desc: {
        ja: 'スマホを向けて・傾けて空を飛ぶ。教官といっしょに、軽飛行機・スカイダイビング・ロケットベルト・パラグライダー・ハンググライダーで空のライセンスを取る 3D ゲーム。',
        en: 'Point and tilt your phone to fly, and earn sky licenses with your instructors in a light plane, skydiving, rocket belt, paraglider and hang glider.'
      }
    },
    {
      id: 'marine-license', category: 'game', icon: true, manual: true,
      shots: [['1', '水上バイク', 'Jet ski'], ['2', 'サーフィン', 'Surfing'], ['3', '沈没船のダイビング', 'Diving at a wreck'], ['4', '潜水艦と岩の門', 'Submarine and rock gate']], enShots: false,
      name: { ja: 'マリンライセンス', en: 'Marine License' },
      desc: {
        ja: 'スマホを向けて・傾けて海を走る・潜る。教官といっしょに、水上バイク・ダイビング・サーフィン・ウィンドサーフィン・潜水艦で海のライセンスを取る 3D ゲーム。',
        en: 'Point and tilt your phone to ride, surf and dive, and earn marine licenses with your instructors on a jet ski, scuba, surfboard, windsurfer and submarine.'
      }
    },
    {
      id: 'orbit-lancer', category: 'game', icon: true, manual: true,
      shots: [['1', '軌道クレーンとの戦い', 'The Orbital Crane'], ['2', '小惑星帯', 'Asteroid Belt'], ['3', '嵐の海', 'Storm Sea'], ['4', '地底都市の守護像', 'Guardian of the Sunken City']], enShots: true,
      name: { ja: 'オービットランサー', en: 'ORBIT LANCER' },
      desc: {
        ja: 'スマホを傾けて奥へ飛び込む 3D シューティング。相棒の玉で守り、ためた光の槍で貫く。6 つの面と声つきの物語。',
        en: 'Tilt to fly into the screen in this 3D shooter. Shield with your orb, charge the lance and pierce the enemy.'
      }
    },
    {
      id: 'tilt-drift', category: 'game', icon: true, manual: true,
      shots: [['1', '坂の街と路面電車', 'Tram town'], ['2', '大ジャンプ', 'Big jump'], ['3', '火山のコース', 'Volcano course'], ['4', '旗取りバトル', 'Flag Battle']], enShots: true,
      name: { ja: 'ジャイロカート', en: 'GYRO KART' },
      desc: {
        ja: 'スマホを傾けてハンドル、2 つのボタンでドリフト。10 カップ・40 コース、近くの友達と 8 人まで対戦できる 3D カートレース。',
        en: 'Tilt to steer and use two buttons to drift. A 3D kart race with 40 courses and up to 8-player local versus.'
      }
    },
    {
      id: 'strike-rescue', category: 'game', icon: true, manual: true,
      shots: [['1', '投げる前のボウリングの画面', 'Getting ready to bowl'], ['2', '会心の一投でピンが吹きとぶ', 'A perfect throw'], ['3', 'もえるビルの救助', 'Burning Building'], ['6', '巨大ロボとの対決', 'Giant Robot']], enShots: true,
      name: { ja: 'ストライク・レスキュー', en: 'STRIKE RESCUE' },
      desc: {
        ja: '指の一振りで投げるボウリング。同じ投げ方で人を助ける救助モードも。',
        en: 'Swipe bowling, plus rescue missions that use the very same throw.'
      }
    },
    {
      id: 'colonia', video: 'hxYDDNB9WS8', category: 'game', icon: true, manual: true,
      shots: [['1', '行列と餌', 'Trails and food'], ['2', '巣の断面', 'Nest cross-section'], ['3', '庭のマップ', 'Garden map'], ['4', 'タイトル', 'Title']], enShots: true,
      name: { ja: 'コロニア', en: 'Colonia' },
      desc: {
        ja: '庭の片隅でクロオオアリのコロニーを育て、アカヤマアリと縄張りを争うアリ・シミュレーション。',
        en: 'Raise an ant colony in the backyard and fight rival red ants for territory.'
      }
    },
    {
      id: 'ant-nest-watch', category: 'game', icon: true, manual: true,
      shots: [['1', '部屋で子どもを育てる', 'Raising brood in a chamber'], ['2', '巣の断面', 'Nest cross-section'], ['3', '巣のステータス', 'Nest status'], ['4', 'えさ・天気・天敵', 'Food, weather and enemies']], enShots: true,
      name: { ja: 'アリの巣ウォッチ', en: 'Ant Nest Watch' },
      desc: {
        ja: 'アリの種類をえらぶと、アリが自分で巣を掘り広げていく。季節・天気・重力つきの観察ケース。',
        en: 'Pick an ant species and watch the colony dig its own nest through seasons, weather and gravity.'
      }
    },
    {
      id: 'flick-spell', video: '3zPA0pmmj24', category: 'game', icon: true, manual: true,
      shots: [], enShots: false,
      name: { ja: 'FLICK SPELL 〜言霊の門〜', en: 'FLICK SPELL: Word Flick Battle' },
      desc: {
        ja: '敵の頭上の言葉をフリック入力で打って倒す、主人公視点のアクション。声を奪われた街で妹を探す全 7 章。',
        en: 'Defeat enemies by flick-typing the words above their heads in a 7-chapter first-person action story.'
      }
    },
    {
      id: 'kotowaza', category: 'study', icon: true, manual: true,
      shots: [['1', '動く絵と語り', 'Moving pictures'], ['2', '猫に小判', 'A cat and gold coins'], ['4', '意味から探す', 'Search by meaning'], ['5', '使いどころのクイズ', 'When-to-use quiz']], enShots: false,
      name: { ja: '動く！語る！ことわざ図鑑', en: 'Moving Proverbs' },
      desc: {
        ja: 'ことわざを、動く絵と声の語りで楽しむ図鑑。意味からの検索、使いどころのクイズ、今日のことわざつき。',
        en: 'Japanese proverbs with moving pictures and narration, search by meaning, and quizzes. Japanese only.'
      }
    },
    {
      id: 'seiza', category: 'study', icon: true, manual: true,
      shots: [['1', '向けた方向の星空', 'The sky where you point'], ['2', '矢印で惑星を探す', 'Arrow guide to planets'], ['3', '星座の神話と科学', 'Myths and science'], ['4', '惑星と衛星の写真', 'Planets and moons']], enShots: true,
      name: { ja: '星座と科学と神話の図鑑', en: 'Stars, Science & Myths' },
      desc: {
        ja: 'スマホを空に向けると星座がわかる。88 星座の神話と科学、惑星の写真、星のクイズつき。',
        en: 'Point your phone at the sky to find constellations. Myths, science, planets and quizzes.'
      }
    },
    {
      id: 'quiz-zukan', category: 'study', icon: true, manual: true,
      shots: [['1', '13のジャンル', '13 genres'], ['2', '4択の問題', 'Four-choice question'], ['3', '答えの根拠と説明', 'Answer with explanation'], ['6', '図鑑', 'Card collection']], enShots: false,
      name: { ja: 'なるほど！クイズ大図鑑', en: 'Quiz Zukan' },
      desc: {
        ja: '歴史・科学・乗り物からなぞなぞまで13ジャンル・約6,800問（650問は無料）。答えの根拠と背景まで読める4択クイズ。',
        en: 'A Japanese trivia quiz with about 6,800 questions in 13 genres (650 free), with the reason and background for every answer.'
      }
    },
    {
      id: 'kamishibai', category: 'study', icon: true, manual: true,
      shots: [['1', '花がさく場面', 'Trees in bloom'], ['2', 'お話をえらぶ', 'Pick a story'], ['3', 'かぐやひめ', 'Kaguya-hime'], ['4', 'うらしまたろう', 'Urashima Taro']], enShots: false,
      name: { ja: '動く！語る！お話絵本', en: 'Moving Storybook' },
      desc: {
        ja: '昔話や童話の絵が動き、声で語る読み聞かせの絵本。はじめから20話。広告なし。',
        en: 'Read-aloud Japanese folk tales with moving pictures. No ads.'
      }
    },
    {
      id: 'flashcard', category: 'study', icon: true, manual: true,
      shots: [['1', '動画の合間に絵カード', 'Cards between videos'], ['2', '動画→カード→動画', 'Video, cards, video'], ['3', '時間とジャンルを選ぶ', 'Choose time and categories'], ['4', 'カードだけでも', 'Cards on their own']], enShots: false,
      name: { ja: '動画の合間にフラッシュカード', en: 'Flashcards Between Videos' },
      desc: {
        ja: '動画を決めた時間だけ見たら、動画を止めて絵カードを1セット。終わると動画に戻る幼児向けアプリ。広告なし。',
        en: 'Pauses videos after a set time for a set of picture cards. No ads.'
      }
    },
    {
      id: 'eiken', video: 'I1hObTsgKpY', category: 'study', icon: true, manual: true, play: 'jp.dngg.eiken.trainer',
      shots: [['1', 'ホーム', 'Home'], ['2', '単語', 'Vocabulary'], ['3', '筆記と解説', 'Reading and explanations'], ['4', 'リスニング', 'Listening']], enShots: true,
      name: { ja: '英検トレーナー', en: 'Eiken Trainer' },
      desc: {
        ja: '英検 5 級・4 級・3 級の単語・筆記・リスニング・ライティングをまとめて学習。',
        en: 'Vocabulary, reading, listening and writing for Eiken Grades 5, 4 and 3.'
      }
    },
    {
      id: 'denko2', video: 'dx_LBcCWXCk', category: 'study', icon: true, manual: true, play: 'jp.dngg.denko2.trainer',
      shots: [['1', 'ホーム', 'Home'], ['2', '問題', 'Question'], ['3', '解説', 'Explanation'], ['5', '学習範囲', 'Study range']], enShots: true,
      name: { ja: '電工二種 過去問ドリル', en: 'Denko2 Drill' },
      desc: {
        ja: '第二種電気工事士の対策アプリ。令和5〜8年度の学科400問と技能の複線図88問、すべて解説つき。',
        en: '400 past written questions and 88 wiring questions for Japan\'s Class 2 Electrician exams, all explained.'
      }
    }
  ];

  var CATEGORIES = [
    { id: 'tool', ja: '暮らしに役立つアプリ', en: 'Everyday tools' },
    { id: 'study', ja: '学習アプリ', en: 'Study' },
    { id: 'game', ja: 'ゲーム', en: 'Games' }
  ];

  var TEXT = {
    ja: {
      others: 'DNGG-studio のほかのアプリ', all: 'すべてのアプリを見る', about: '紹介', video: '紹介動画', manual: '使い方',
      privacy: 'プライバシーポリシー', status: 'Google Play で配信準備中', onPlay: 'Google Play で配信中'
    },
    en: {
      others: 'More apps from DNGG-studio', all: 'See all apps', about: 'About', video: 'Promo video', manual: 'User guide (Japanese)',
      privacy: 'Privacy Policy', status: 'Coming soon to Google Play', onPlay: 'Get it on Google Play'
    }
  };

  var CSS = '' +
    '.dngg-apps[data-mode=others]{margin:2.5em 0 1em;padding-top:1em;border-top:1px solid #ddd}' +
    '.dngg-apps h2{font-size:1.1em;margin:0 0 .6em}' +
    '.dngg-apps h3{font-size:1em;margin:1.4em 0 .5em;color:#555}' +
    '.dngg-apps-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin:0;padding:0;list-style:none}' +
    '.dngg-app{display:flex;gap:12px;align-items:flex-start;padding:12px;border:1px solid #e3e3e3;border-radius:12px;background:#fff;color:#222;text-decoration:none;line-height:1.5}' +
    'a.dngg-app:hover{border-color:#4285f4;background:#f7faff}' +
    '.dngg-app-icon{flex:none;width:56px;height:56px;border-radius:14px;object-fit:cover;background:#eee}' +
    '.dngg-app-letter{display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:24px;color:#fff;background:#5c6bc0}' +
    '.dngg-app-body{min-width:0}' +
    '.dngg-app-name{display:block;font-weight:bold}' +
    '.dngg-app-desc{display:block;font-size:.88em;color:#555;margin-top:2px}' +
    '.dngg-app-links{display:block;font-size:.85em;margin-top:6px}' +
    '.dngg-app-links a{margin-right:.8em}' +
    '.dngg-app-status{display:block;font-size:.8em;color:#888;margin-top:4px}' +
    'a.dngg-app-play{display:inline-block;font-size:.85em;font-weight:bold;color:#fff;background:#01875f;padding:3px 12px;border-radius:999px;text-decoration:none;margin-top:6px}' +
    'a.dngg-app-play:hover{background:#016e4d}' +
    '.dngg-apps-more{margin-top:1em}' +
    '.dngg-apps[data-mode=all] .dngg-apps-list{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}' +
    '.dngg-app-full{display:block;padding:12px;border:1px solid #e3e3e3;border-radius:12px;background:#fff}' +
    '.dngg-app-head{display:flex;gap:12px;align-items:flex-start;line-height:1.5}' +
    '.dngg-app-shots{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}' +
    '.dngg-app-shots a{display:block;border-radius:6px;overflow:hidden;border:1px solid #e3e3e3;background:#eee;aspect-ratio:9/16}' +
    '.dngg-app-shots img{display:block;width:100%;height:100%;object-fit:cover}';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function icon(app, base) {
    if (app.icon) {
      var img = el('img', 'dngg-app-icon');
      img.src = base + app.id + '/images/icon.png';
      img.alt = '';
      img.width = 56;
      img.height = 56;
      img.loading = 'lazy';
      return img;
    }
    return el('span', 'dngg-app-icon dngg-app-letter', app.name.ja.charAt(0));
  }

  /** 1 件の札。full のときは紹介・使い方・プライバシーポリシーのリンクを並べ、そうでなければ札全体を紹介ページへのリンクにする */
  function card(app, lang, base, full) {
    var t = TEXT[lang];
    var box = el(full ? 'div' : 'a', full ? 'dngg-app-head' : 'dngg-app');
    if (!full) box.href = base + app.id + '/';
    box.appendChild(icon(app, base));
    var body = el('span', 'dngg-app-body');
    if (full) {
      var name = el('a', 'dngg-app-name', app.name[lang]);
      name.href = base + app.id + '/';
      body.appendChild(name);
    } else {
      body.appendChild(el('span', 'dngg-app-name', app.name[lang]));
    }
    body.appendChild(el('span', 'dngg-app-desc', app.desc[lang]));
    if (full) {
      var links = el('span', 'dngg-app-links');
      var items = [[t.about, app.id + '/']];
      if (app.video) items.push([t.video, 'https://www.youtube.com/watch?v=' + app.video]);
      if (app.manual) items.push([t.manual, app.id + '/manual.html']);
      items.push([t.privacy, app.privacy || app.id + '/privacy.html']);
      items.forEach(function (it) {
        var a = el('a', '', it[0]);
        a.href = /^https:/.test(it[1]) ? it[1] : base + it[1];
        if (/youtube\.com/.test(it[1])) { a.target = '_blank'; a.rel = 'noopener'; }
        links.appendChild(a);
      });
      body.appendChild(links);
      if (app.play) {
        var store = el('a', 'dngg-app-status dngg-app-play', t.onPlay);
        store.href = 'https://play.google.com/store/apps/details?id=' + app.play + '&hl=' + lang;
        store.target = '_blank';
        store.rel = 'noopener';
        body.appendChild(store);
      } else {
        body.appendChild(el('span', 'dngg-app-status', t.status));
      }
    }
    box.appendChild(body);
    var li = el('li');
    if (!full) {
      li.appendChild(box);
      return li;
    }
    var wrap = el('div', 'dngg-app-full');
    wrap.appendChild(box);
    if (app.shots && app.shots.length) wrap.appendChild(shots(app, lang, base));
    li.appendChild(wrap);
    return li;
  }

  /** 画面の小さな画像（images/thumbs/<言語>/<名前>.jpg）。押すと紹介ページを開く。英語の画像がないアプリは日本語の画像を出す */
  function shots(app, lang, base) {
    var dir = base + app.id + '/images/thumbs/' + (lang === 'en' && app.enShots ? 'en' : 'ja') + '/';
    var row = el('div', 'dngg-app-shots');
    app.shots.forEach(function (s) {
      var a = el('a');
      a.href = base + app.id + '/';
      var img = el('img');
      img.src = dir + s[0] + '.jpg';
      img.alt = s[lang === 'en' ? 2 : 1];
      img.title = img.alt;
      img.width = 240;
      img.height = 427;
      img.loading = 'lazy';
      a.appendChild(img);
      row.appendChild(a);
    });
    return row;
  }

  function render(section) {
    var lang = section.getAttribute('data-lang') === 'en' ? 'en' : 'ja';
    var mode = section.getAttribute('data-mode') === 'all' ? 'all' : 'others';
    var current = section.getAttribute('data-current');
    var base = mode === 'all' ? '' : '../';
    var t = TEXT[lang];
    section.textContent = '';
    if (mode === 'all') {
      CATEGORIES.forEach(function (c) {
        var apps = APPS.filter(function (a) { return a.category === c.id; });
        if (!apps.length) return;
        section.appendChild(el('h3', '', c[lang]));
        var ul = el('ul', 'dngg-apps-list');
        apps.forEach(function (a) { ul.appendChild(card(a, lang, base, true)); });
        section.appendChild(ul);
      });
      return;
    }
    section.appendChild(el('h2', '', t.others));
    var list = el('ul', 'dngg-apps-list');
    APPS.filter(function (a) { return a.id !== current; })
      .forEach(function (a) { list.appendChild(card(a, lang, base, false)); });
    section.appendChild(list);
    var more = el('p', 'dngg-apps-more');
    var link = el('a', '', t.all + ' →');
    link.href = base;
    more.appendChild(link);
    section.appendChild(more);
  }

  function start() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    var sections = document.querySelectorAll('.dngg-apps');
    for (var i = 0; i < sections.length; i++) render(sections[i]);
  }

  window.DNGG_APPS = APPS;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
