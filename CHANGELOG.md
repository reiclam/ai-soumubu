# 変更履歴（AI総務部サイト）
- 2026-11-26: B軽量版の静的マルチページ骨組みを new/ に構築（未公開・ファイルのみ）。作成ページ11本：トップ /、記事ハブ /articles/、SEO記事5本（oseibo, nengajo, bichiku-keisan, bonenkai, ringi-hikaku）、ツール3本（/tools/bichiku/ 備蓄シミュレーター、/tools/ringi/ 稟議ドラフト、/tools/catalog/ 購買相談）、/about/ 運営者情報（レイクラム合同会社・PR表記・データ取扱方針「入力情報は保存しません」）。共通：ヘッダー/フッター、ページ別title/meta/canonical/OGP（ベースURLは仮の https://ai-soumubu.com/、各ファイル冒頭コメントにTODO明記）、sitemap.xml、robots.txt、構造化データ（トップWebSite、記事Article）。アフィリエイトリンクは検証済み：assets/catalog.js は原本と完全一致、assets/catalog-app.js 内の楽天アフィリエイトURL3件も原本app.jsと完全一致（diff確認）。備蓄計算は記事03と検算一致（30人・3日＝水270L・食料270食・毛布30枚・携帯トイレ450回分・予算16万〜22万円）。
  - きれいに分割できなかった点：(1) 元ソース（ChatGPT版の index.html/app.js）には備蓄シミュレーター・稟議ドラフト生成・読み物4記事が含まれていない（現行Muse Space版のみに存在し、そのコードは手元ファイルに無い）。このため備蓄シミュレーターはSEO記事03の計算式・予算相場から再実装し、稟議ドラフトは記事05の比較表の型で新規実装した。読み物4記事は未移植（記事ハブに移植予定の注記あり）。(2) ヒーロー動画 reiclam-film.mp4 が元素材に無く、トップは静止画ヒーロー（new-york.webp）に置換。(3) 購買相談ページのポイント表示は元ソースの旧仕様（利用者が獲得予定ポイントを入力する方式）のまま移植しており、現行Muse版の「自動表示」仕様とは異なる。要差し替え。(4) OGP画像 assets/og-image.jpg は未配置（URLはプレースホルダ）。(5) GA4・Search Console・UTM付きリンクへの差し替えは BUILD_PLAN どおり公開ゲート後。
- 2026-11-26: B軽量版への移行を藤井さんが承認（承認ゲート①：ドメイン取得）。移行前バックアップを backup-20261126/ に保存（ChatGPT版の元ファイル一式）。
- 2026-11-26: 現行サイト（Muse Space）の実ソースから移植を完了（未公開・ファイルのみ）。【重要】実ソースの所在は v7 ではなく `live` ポインタが指す v16（space-versions/.../v16/tree/index.html、133,713 bytes）が現行版だったため、v16を移植元とした。
  - 読み物4記事を単独ページ化し記事ハブへリンク：/articles/gift/（贈る、という仕事。法人ギフトの最適解 2026冬）、/articles/ringi/（稟議は、段取りで通る。）、/articles/bichiku/（備蓄は、もう「なんとなく」で買わない）、/articles/points/（会社の買い物でもらうポイントは、誰のもの？）。本文はv16から一字一句移植（CTAのリンク先のみ単独ページ用に実URLへ変換、戻るボタンはハブへのリンクに変換）。
  - ツール差し替え：/tools/bichiku/ と /tools/ringi/ の再実装を廃し、v16の実装をそのまま移植（assets/v16-catalog.js, v16-consult.js, v16-bichiku.js）。備蓄は「従業員数＋来客10%上乗せ」方式（1人 水9L・食料9食・毛布1枚・携帯トイレ15個、防災用品カタログのカバー率でセット数計算）に、稟議は「購買相談の結果からドラフト自動生成（比較・選定理由・概算・発注先・納期）」に是正。/tools/catalog/ もv16のセクション構成（特集・相談・履歴・ポイント・ギフト・特集メリット）に再構築。
  - ポイント表示を現行AUTO仕様に是正：利用者入力欄（旧point-form）を全廃。購買相談・備蓄の結果から基本付与1%の獲得ポイント参考と実質負担の目安を自動表示。コンプライアンス注記（指定文言）を、ポイント表示箇所すべて（相談結果・備蓄結果・POINTS ROOM）に配置。
  - OGP画像 assets/og-image.jpg とヒーロー動画 assets/hero-film.mp4 をv16から実コピー（SHA-256一致を確認）。トップのヒーローは静止画から動画（ミュート自動再生＋一時停止ボタン、assets/hero.js＝v16の制御コード）に差し替え。商品画像 assets/products/（25ファイル）もコピー。
  - アフィリエイト検証：Nodeハーネスでv16原本と新バンドルを同一DOMスタブで実行し、生成される楽天アフィリエイトURL全45件（11カテゴリ45商品）がバイト単位で一致、文字通りのhb.afl URL 4件（法人ギフト3件含む）も完全一致。稟議ドラフト文・見積もり依頼文・ポイント表示文・備蓄計算（30人＝水270L・食料270食・毛布30枚・携帯トイレ450個）もv16と完全一致を確認。
  - 移植に伴う最小の適応（3点のみ）：(1) 画像パス assets/ → ../../assets/（ページ階層の差）、(2) 特集リンク・ギフト棚へのappendに存在ガード追加（要素があるページでは無変更）、(3) 備蓄ページでは履歴UIを持たないため renderHistory をno-op化（履歴レコード自体は共有localStorageへ保存され、カタログ/稟議ページの履歴で表示可能）。
  - 旧再実装JS（catalog.js / catalog-app.js / bichiku.js / ringi.js）は assets/legacy/ へ退避（どのページからも参照なし）。
  - sitemap.xml に読み物4ページを追加（全15 URL）。
  - 残課題：トップページ「読み物・お役立ち記事」欄の記事リンクが articles/ プレフィックス欠落で404になる既存不具合（今回の作業範囲外として未修正）。GA4/Search Console/UTMは従来どおり公開ゲート後。
--- 2026-11-26: トップページの記事リンクに articles/ プレフィックスを補正（404修正）
- 2026-11-26: ドメイン ai-soumubu.com をお名前.comで取得完了（1年、1円税込、更新1,408円/年、Whois代行0円、有料オプションなし）。お名前ID 36270940、登録者レイクラム合同会社、連絡先 info@reiclam.com。決済は藤井さん本人がブラウザで実施。ドメイン認証メール対応が2週間以内に必要。
- 2026-11-26: 全15ページのフッターに公式SNSリンク（Instagram／Threads／Facebook）を追加。about ページ本文にも「公式SNS」セクションを追加し、style.css に .footer-sns／.sns-links のスタイルを追加。デプロイ用ZIPを再作成。
- 2026-11-26: 構造化データ（JSON-LD）を全15ページに整備（「AIに選ばれる」実装）。全ページに Organization（レイクラム合同会社、url/email、sameAs＝Instagram・Threads・Facebook、@id で共通参照）を配置。トップは @graph（Organization＋WebSite）、記事9本は Article（headline・description・datePublished 2026-11-26・author/publisher・mainEntityOfPage）＋BreadcrumbList（トップ＞記事一覧＞記事名）、ツール3本は WebApplication（BusinessApplication、OS=Web、offers 0 JPY）＋BreadcrumbList、記事一覧は BreadcrumbList、about は Organization。既存の簡易JSON-LD（トップWebSite・記事Article）は完全版に置換。FAQPage は全記事を確認し Q&A 形式のコンテンツが存在しないため追加せず（捏造回避）。あわせて /llms.txt を新規作成（サイト概要・運営者・ツール3本・記事9本・公式SNS・価格時点と楽天アフィリエイト（#PR）の注記）。sitemap.xml は全15ページの https://ai-soumubu.com/ URL を収録済み、robots.txt は全面許可＋sitemap参照済みで、いずれも変更なし。title・meta description は全ページ固有で欠落・重複なし（変更なし）。全JSON-LDブロックを JSON パースで検証済み（15ブロック全て valid）。デプロイ用ZIPを再作成（90エントリ、llms.txt 含む）。未デプロイ。
- 2026-11-26: GA4測定IDを有効化。全15ページの gtag.js プレースホルダ「G-XXXXXXXXXX」（30箇所：各ページ src＋config の2箇所）を実Measurement ID「G-NPWKEPDF1D」に置換。grep検証：G-NPWKEPDF1D 30件、プレースホルダ残存0件、assets/analytics.js（楽天リンクの affiliate_click イベント計測）の参照は全15ページに維持。デプロイ用ZIPを再作成（91ファイル、ZIP内でも30件／0件／15ページを再検証済み）。未デプロイ。
- 2026-11-26: 「助かった数」計測（ai-web-taskset/kit/helped-events.md 仕様）を実装。assets/analytics.js に共通ヘルパー window.helped(actionType) を追加（対象イベント本体＋共通イベント helped_action｛site: 'ai-soumubu', action_type｝を同時送信、個人情報はパラメータに含めない、既存の affiliate_click 計測は無変更）。発火点：/tools/ringi/ は稟議ドラフト生成時（v16-consult.js の showRegisteredProducts 内、ドラフト文のセット直後）に ringi_draft_generated、/tools/catalog/ は購買相談の結果表示到達時（同関数末尾、結果セクション表示直後）に consult_completed、/tools/bichiku/ は備蓄シミュレーター実行時（フォーム送信で計算成功時）に stockpile_sim_run。備蓄の入力中ライブ再計算（renderStockpile(false)）では発火しない（送信1回＝1イベント）。v16-consult.js は両ツールページで共用のため、発火は location.pathname でページ判定。検証：node --check 3ファイル合格、ヘルパーの単体実行で2イベントの発火順・内容を確認、GA4 ID G-NPWKEPDF1D は全15ページ30件を維持、analytics.js 参照は全15ページに維持。デプロイ用ZIPを再作成（91ファイル、ZIP内でも再検証済み）。未デプロイ。
- 2026-11-26: X（@ai_soumubu）リンクを追加。全15ページのフッター公式SNSブロックに X リンク（https://x.com/ai_soumubu、ラベル「X」、既存リンクと同一スタイル）を追加（about 本文の公式SNSセクションにも同リンクを追加）。全15ページの Organization JSON-LD の sameAs に X の URL を追加。llms.txt の公式SNSセクションに X を追加。検証：フッター含有15/15ページ、sameAs含有15/15ページ、全JSON-LDブロック JSON パース valid。デプロイ用ZIPを再作成。未デプロイ。
- 2026-11-27: 定例記事追加（下書きキュー、未デプロイ）。新記事「新入社員の受け入れ準備チェックリスト｜総務が入社1か月前からやること」（/articles/shinnyushain-ukeire/）を作成。既存9記事と重複しないテーマ（新入社員受け入れ・総務の段取り）で、手順・考え方中心の記事とし、価格・商品スペック・法令期限の捏造なし（手続き期限は自社規程・最新案内の確認を促す注記あり）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-NPWKEPDF1D／assets/analytics.js）を踏襲。記事ハブ（articles/index.html）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261127/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-11-27: v3ブラッシュアップ（電通役・博報堂役レビュー3ラウンドを経た承認済み改修、未デプロイ）。作業前バックアップ backup-20261127-v3/。
  - ブランド統一：全ページのヘッダーロゴを「reiclam」から「AI総務部」へ変更（by reiclam の小表記を併記）。フッターに運営：レイクラム合同会社を維持し、ミッション行「100万人の総務・秘書に、時間を取り戻す。」を追加。og:site_name も「AI総務部」に統一、トップの title から「| reiclam」を除去。
  - トップ再構成：ヒーローを H1「あなたの仕事に、AIの部下を。」＋サブ「商品探しも、備蓄の計算も、稟議書も。面倒な仕事は、AI社員にまかせよう。」＋単一CTA「AI社員に仕事を頼む」（#tools へ）＋「登録不要・無料で使えます」に変更。3つのAI社員（備蓄=AI防災担当／稟議=AIドキュメント担当／購買相談=AIバイヤー）をヒーロー直下へ移動し、各カードに「引き受けられる仕事／まだ引き受けられない仕事」を明記。新セクション「今日は、どんな仕事にお困りですか？」（困りごとチップ4種＋開発要望メールの注記）と「OUR MISSION」（社会課題の説明＋3つの約束）を追加。購買特集はミッションの下へ移動し、STYLE特集から防災用品を分離して独立カテゴリ「防災・備蓄」ブロックを新設。旧ヒーローコピー「仕事ができる 私が、好き。」は末尾のクロージングセクションへ移動。「新着・更新」欄を新設し全10記事を日付つきで掲載（既存記事 2026-11-26、新入社員記事 2026-11-27）。
  - about：冒頭にミッション（使命＋なぜやるのか＋3つの約束）を追加。データ取扱方針の文言を全サイト統一文へ是正。
  - 信頼性修正：(a) 備蓄シミュレーターの概算予算に「概算予算は、価格登録のある品目の合計です。水・毛布・携帯トイレは必要量のみを表示しています。」を明記。(b) データ取扱文言を統一（履歴あり：「入力内容はサーバーに保存しません。検討履歴は、お使いのブラウザの中にだけ最大30件残り、いつでも消せます。」／履歴なし：「入力内容はサーバーに保存しません。画面を閉じると消えます。」）し、about・全ツールページへ反映。(c) 購買相談の冒頭に「登録商品の中から比較します（楽天市場全体の検索ではありません）」を明記。
  - 記事→ツール導線：全10記事に本文中CTAと末尾CTAを設置（記事ごとに最適なツールへ、UTM ?utm_source=article&utm_medium=internal&utm_campaign=<slug> 付き）。既存の本文中ツールリンク・末尾CTAにもUTMを付与。
  - ツール時間計測：assets/analytics.js に tool timing を追加。ツールページで最初の入力・操作で tool_start を1回送信、window.helped 発火時に tool_complete（duration_sec・tool名）を送信し、結果欄に「この作業にかかった時間：約○秒（○分○秒）」を表示。入力内容は送信しない。
  - 新ページ：/calendar/ 年間総務カレンダー（12か月分の総務の仕事・ヒント・関連リンク、11月=今月・12月=来月としてハイライト）。トップの困りごとセクションからリンク。sitemap.xml（全17 URL、lastmod 2026-11-27）と llms.txt（ミッション行・カレンダー追加）を更新。
  - 検証：全17ページでヘッダーブランド「AI総務部」とフッターのミッション行を確認、全10記事でUTM付きCTAを確認、全ページのJSON-LDパース valid、楽天アフィリエイトURLはバックアップとバイト単位で差分なし（href集合一致）。デプロイ用ZIPを再作成。未デプロイ。
- 2026-11-27: デプロイ前修正2件（未デプロイ）。作業前バックアップ backup-20261127-v3b/。
  - プライバシーポリシーページを新設（/privacy/、title「プライバシーポリシー｜AI総務部」、JSON-LD は Organization＋WebPage＋BreadcrumbList、GA4・ヘッダー/フッターは既存ページと同一様式）。内容：運営者（レイクラム合同会社、info@reiclam.com）、アクセス解析（GA4。計測イベントはページビュー／ツール利用の開始・完了（所要秒数のみ）／楽天リンクのクリック／「助かった数」イベント等。ツール入力内容は送信も保存もしない）、ブラウザ内保存（検討履歴はブラウザ内にのみ最大30件、サーバー送信なし、ブラウザ操作で消去可能）、楽天アフィリエイトの紹介料の旨、メールでの開発要望受付における個人情報の取扱い（検討・返信目的のみ、目的外利用・第三者提供なし、削除希望は info@reiclam.com へ。社外秘・取引先個人情報を送らないよう注意喚起）、改定時はこのページで告知。
  - リンク設置：全18ページのフッター（運営者情報・PR表記の並び）に「プライバシーポリシー」リンクを追加。about 本文（データの取扱方針）とトップの困りごと受付注記からもリンク。sitemap.xml（全18 URL）と llms.txt に追加。
  - 備蓄シミュレーター（/tools/bichiku/）の概算予算の注意を目立つ警告ボックス化：結果セクション内の「防災用品カタログでそろえる場合の概算予算」見出し直下に .budget-warning（赤枠・背景色・通常サイズ太字、muted ではない）を追加し「注意：この概算予算に、水・毛布・携帯トイレの金額は含まれていません。この3品目は必要量のみを表示しています。」を表示。印刷時も表示されるよう @media print で display:block を明示。既存の詳細注記はそのまま残置（追加のみ）。
- 2026-11-28: 定例記事追加（下書きキュー、未デプロイ）。新記事「年末年始の休業案内はいつ出す？メール・掲示・Webの文例とチェックリスト」（/articles/nenmatsu-kyugyo-annai/）を作成。既存10記事と重複しないテーマ（年末年始の休業案内・12月の季節テーマ）で、手順・考え方・文例中心の記事とし、特定の日程・価格・法令の捏造なし（日程は文例として自社日程への置き換えを明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-NPWKEPDF1D／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=nenmatsu-kyugyo-annai）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-11-28）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261128/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-11-29: 定例記事追加（下書きキュー、未デプロイ）。新記事「150個必要なのに100個入りしかない。何箱買う？備品の箱数計算と余りの決め方」（/articles/hako-su-keisan/）を作成。既存11記事と重複しないテーマ（備品の箱数計算＝必要数÷入り数の切り上げ）で、計算手順・数量ミスの確認点・余りの扱い中心の記事とし、価格・商品スペック・法令の捏造なし（計算例は割り算の検算のみ）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-NPWKEPDF1D／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=hako-su-keisan）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-11-29）、sitemap.xml、llms.txt へ追加。あわせて記事ハブに重複していた年末年始記事の掲載を1件に是正。作業前バックアップを backup-20261129/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。

## 2026-11-29 GitHub Pagesへ移行（Netlify停止への対応）
- Netlifyクレジット枯渇で旧URL（ai-soumubu.netlify.app）が503停止のため、GitHub Pagesへ移行（藤井さん承認の全サイト移行P0）。
- リポジトリ reiclam/ai-soumubu（Public）。Deploy key「ai-soumubu-muse-vm」（~/.ssh/id_ed25519_soumubu、write可）。
- 公開元は正ソース new/ の完全版（v3＋公開待ち記事2本を含む78ファイル）。作業コピーは repo-work/、push は push-github.sh。
- 公開URL：https://reiclam.github.io/ai-soumubu/ （カスタムドメイン ai-soumubu.com は未設定＝藤井さんの判断待ちで切り分け）。
- 2026-11-30: 定例記事追加（下書きキュー、未デプロイ）。新記事「年賀状じまいを取引先にどう伝える？失礼にならない文例とタイミング」（/articles/nengajo-jimai-bunrei/）を作成。既存12記事と重複しないテーマ（年賀状じまい・12月の季節テーマ。年賀状送付の段取り記事とは別テーマ）で、手順・考え方・文例中心の記事とし、価格・商品スペック・法令の捏造なし（文例は自社情報への置き換えを明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-NPWKEPDF1D／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=nengajo-jimai-bunrei）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-11-30）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261130/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-11-30 12:30: カスタムドメイン ai-soumubu.com 接続完了を確認。https://ai-soumubu.com/ 証明書エラーなしでトップ表示、www.ai-soumubu.com → ai-soumubu.com へ転送、reiclam.github.io/ai-soumubu/ → ai-soumubu.com へ転送を確認。
- 2026-12-01: 定例記事追加（下書きキュー、未デプロイ）。新記事「年始の挨拶回り、手土産は何を持っていく？個数と予算の決め方」（/articles/nenshi-aisatsu-temiyage/）を作成。既存13記事と重複しないテーマ（年始挨拶回りの手土産・1月の季節テーマを12月に先行準備。年賀状じまい・法人ギフト読み物とは別テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（相場は断定せず、前年実績と社内ルールで決める手順として整理。納期・賞味期限は商品ページでの確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-NPWKEPDF1D／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=nenshi-aisatsu-temiyage）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-01）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261201/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-02: 定例記事追加（下書きキュー、未デプロイ）。新記事「オフィスの大掃除、総務は何から始める？分担表とチェックリスト」（/articles/oosouji-junbi/）を作成。既存14記事と重複しないテーマ（オフィス大掃除の段取り・12月の季節テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（書類の保存期間・廃棄方法、ゴミの分別は断定せず自社規程・建物・地域ルールの確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-NPWKEPDF1D／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=oosouji-junbi）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-02）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261202/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-03: 定例記事追加（下書きキュー、未デプロイ）。新記事「仕事納めの日、総務が最後に確認することは？戸締まりと年明け準備のチェックリスト」（/articles/shigoto-osame-checklist/）を作成。既存15記事と重複しないテーマ（仕事納めの最終確認・12月の季節テーマ。大掃除・年末年始休業案内とは別テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（施錠・警備・電源や機器の扱い、書類の保管・廃棄は断定せず自社規程・入居先ルールの確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-NPWKEPDF1D／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=shigoto-osame-checklist）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-03）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261203/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-04: 定例記事追加（下書きキュー、未デプロイ）。新記事「仕事始めの日、総務が最初にすることは？年明け初日の段取りチェックリスト」（/articles/shigoto-hajime-checklist/）を作成。既存16記事と重複しないテーマ（仕事始め・年明け初日の段取り。仕事納め記事の対になる年始側テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（設備・警備・書類の扱いは断定せず自社規程・入居先ルールの確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=shigoto-hajime-checklist）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-04）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261204/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-05: 定例記事追加（下書きキュー、未デプロイ）。新記事「年末調整の書類を出してくれない社員に、どう催促する？段階別の声かけと文例」（/articles/nenmatsu-chosei-tokusoku/）を作成。既存17記事と重複しないテーマ（年末調整の書類回収・催促の段取り、12月の季節テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（書類の種類・様式・期限や期限超過時の扱いは断定せず、自社の経理担当や専門家の案内に沿う旨を明記。文例の「出ない場合の扱い」も会社の実情に合わせた書き換えを促す注記あり）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=nenmatsu-chosei-tokusoku）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-05）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261205/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-06: 定例記事追加（下書きキュー、未デプロイ）。新記事「取引先からお歳暮が届いたら、総務はどうする？受領の記録・お礼状・社内での分け方」（/articles/oseibo-orei-uketori/）を作成。既存18記事と重複しないテーマ（届いたお歳暮の受領側の段取り。お歳暮を贈る側の記事とは別テーマ）で、手順・考え方・文例中心の記事とし、価格・商品スペック・法令の捏造なし（贈答品の受領制限・報告は断定せず自社規程の確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=oseibo-orei-uketori）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-06）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261206/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-07: 定例記事追加（下書きキュー、未デプロイ）。新記事「年末の備品棚卸しはどこから数える？在庫リストの作り方と数え間違いを防ぐ手順」（/articles/nenmatsu-tanaoroshi/）を作成。既存19記事と重複しないテーマ（年末の備品棚卸し・12月の季節テーマ。大掃除・仕事納めとは別テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（棚卸しの対象範囲・資産の扱い・書類や機器の保管と廃棄は断定せず自社規程の確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=nenmatsu-tanaoroshi）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-07）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261207/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-07 R-005: 更新記録（/changelog/）の入口整備。全28ページのフッターに「更新記録」リンク追加、sitemap.xml・llms.txt に追加、/changelog/ のR-004記述を実態（未監査）に是正しR-005を追記。バックアップ backup-20261207-r005/。
- 2026-12-07 R-006: /changelog/ に現在地カード追加・R-005結果を確認済みに更新（監査指摘ゲート1・2・9対応）。backup-20261207-r006/

- 2026-12-07 R-008: 全30ページのInstagramリンク58か所を旧アカウントから @ai.soumubu.jp に是正、/changelog/ にR-008追記。backup-20261207-r008
- 2026-12-07 R-009: トップのファーストビューに場面S1（50人分の防災備蓄）と答えを追加、/changelog/ にR-009追記。backup-20261207-r009
- 2026-12-07 R-010：/changelog/にR-010（未達・仮説外れ）を追記
- 2026-12-07 R-027: 法人ギフト記事に総額の式と仮定の計算例を追加、/changelog/ にR-027追記。backup-20261207-r027
- 2026-12-07 R-030: 表の先頭列nowrap是正（assets/style.css 2行追加。3ページの横はみ出し解消）、/changelog/ にR-030追記。backup-20261207-r030
- 2026-12-08: 定例記事追加（下書きキュー、未デプロイ）。新記事「年末年始の休業中、緊急連絡はどう回す？当番と連絡網の作り方」（/articles/nenmatsu-kyugyo-kinkyu-renraku/）を作成。既存20記事と重複しないテーマ（休業中の緊急連絡・当番と連絡網、12月の季節テーマ。年末年始休業案内・仕事納めとは別テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（当番の割り当て・手当、判断権限、個人情報の扱いは断定せず自社規程の確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に関連ツールへのUTM付きCTA（utm_campaign=nenmatsu-kyugyo-kinkyu-renraku）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-08）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261208/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-08 R-036：/changelog/ にR-036追記（AIO代替観測 0/5）
- 2026-12-08 R-041: tools/ringi・catalog のファーストビューを場面表示に変更（push a07269e、changelog追記）。判定待ち。独立監査・実画面確認は未実施。
- 2026-12-08 R-048: トップのファーストビュー改善（assets/style.css末尾に追記。PC800pxでCTA下端825→769px、場面ブロックに暗い下地）、/changelog/ にR-048追記。判定待ち。独立監査は未実施。backup-20261208-r048/
- 2026-12-08 CHANGELOG.md: R-049 更新記録追記（記事3本の最初の画面点検。改善未確認）。backup-20261208-r049/
- 2026-12-08 R-050: 記事3本(bichiku-keisan/hako-su-keisan/ringi-hikaku)の最初の画面に画像1枚（.article-figure.compact、style.css末尾追記）。PC答え884→656px。/changelog/ にR-050追記。backup-20261208-r050/
- 2026-12-08 R-051: 公開済み記事13本の最初の画面に画像1枚（.article-figure.compact）。画像0枚13→0本。/changelog/ にR-051追記。backup-20261208-r051
- 2026-12-08 R-052: 記事4本(gift/points/bichiku/ringi)の画像枠を .compact に変更。PC答え956〜1014→728〜786px。/changelog/ にR-052追記。backup-20261208-r052/
- 2026-12-08 R-053: calendar/aboutの最初の画面に画像1枚（.article-figure.compact）。文字だけの最初の画面 2→0ページ（6ページ中）。/changelog/ にR-053追記。backup-20261208-r053/
- 2026-12-08 R-054: calendarの「今月」表示が11月固定だった誤りを訂正（12月基準＋閲覧日の月で自動付け替えJS、.month-card.next追加）。/changelog/ にR-054追記。backup-20261208-r054/
- 2026-12-08 R-055: 全ページの時点依存表記を全数検索（トップ・ツール3・記事・calendar）。期限切れ・誤りは0件、変更なし（仮説の前提外れ＝未達）。/changelog/ にR-055追記。

## 2026-12-08 R-056
- 計測の発火経路を実機検証（変更なし）：bichiku=stockpile_sim_run／ringi=ringi_draft_generated／catalog=consult_completed（各 tool_start・tool_complete・helped_action 付き）、affiliate_click の発火を確認。本番ファイル（analytics.js・v16-*.js・tools3点）は手元と一致、旧GA ID 0件。公開版 /changelog/ にR-056追記。

## 2026-12-08 R-057
- 購買導線の棚卸し（サイト無変更）：記事21本に楽天アフィリエイトURL直接掲載＝0本。購入先リンクはassets/v16-consult.js・v16-catalog.js（＋legacy）のみ。全記事に内部CTAあり。/changelog/ にR-057追記。backup-20261208-r057/

## 2026-12-08 R-058
- /changelog/ にR-058（未達・仮説の前提外れ）を追記。サイト本体は無変更。バックアップ backup-20261208-r058/。

## 2026-12-08 R-059
- /changelog/ にR-059（判定待ち）を追記。サイト本体は無変更。バックアップ backup-20261208-r059/。

## 2026-12-08 R-060
- bichiku-keisan に人数別早見表（10/30/50/100人）追加、dateModified・sitemap lastmod更新。/changelog/ にR-060追記。バックアップ backup-20261208-r060/。

## 2026-12-08 R-061
- bichiku-keisan 早見表のスマホ折り返しを修正（nowrap＋囲い内横スクロール）。/changelog/ にR-061追記。バックアップ backup-20261208-r061/。

## 2026-12-08 R-062
- 全30ページをスマホ幅390pxで実測：横はみ出し1件（articles/bichiku-keisan、ページ幅552px）を検出。記事の枠に width:100%、gridに minmax(0,1fr)、最初の表に横スクロール囲いを追加し、全30ページで375pxに。バックアップ backup-20261208-r062/。R-061の確認は囲いのみの測定で不十分だったと訂正。

## 2026-12-08 R-063
- 全30ページをPC幅1280pxで実測：横はみ出し0件。/changelog/ にR-063追記（サイト本体は無変更）。バックアップ backup-20261208-r063/。

## 2026-12-08 R-064
- articles/hako-su-keisan に「総額で比べる固定計算例」（仮定価格・設定日明記）を追加。/changelog/ にR-064追記。new/ が repo-work より古かった2ファイルを repo-work から戻して揃えた。バックアップ backup-20261208-r064/。
- 2026-12-08 R-065: gift記事に件数別総額早見表（仮定明記）、/changelog/にR-065追記。push 8c128bf+changelog
- 2026-12-08 R-066: points記事に利用ポイント別の計上額早見表（仮定明記）、/changelog/にR-066追記。バックアップ backup-20261208-r066/。
- 2026-12-08 R-067: 表の数字セルが390pxで途中折り返しされる不具合を修正（table.num、gift・points）。/changelog/にR-067追記。バックアップ backup-20261208-r067/。
- 2026-12-08 R-068: 表18ページの数字途中折り返しを全数測定（7件→0件、hako-su-keisanのみ、table.num/num2）。/changelog/にR-068追記。バックアップ backup-20261208-r068/。

- 2026-12-08 R-069：articles/ringi に仮定明記の固定計算例（表＋理由文3文）を追加。changelog にR-069追記。

- 2026-12-08 R-071：articles/oseibo の金額例を「仮定」明記に直し、ランク別総額の固定計算例（表）を追加。changelog にR-071追記。バックアップ backup-20261208-r071/。
- 2026-12-08 R-071（追記）：oseibo の既存予算表の金額折り返し4か所を nowrap で修正。

- 2026-12-08 R-072：articles/bonenkai（金額セル5か所＋備考1か所）と articles/ringi-hikaku（1か所）の金額折り返しを nowrap で修正。bonenkai は1列目の最小幅も追加。changelog にR-072追記。バックアップ backup-20261208-r072/。
- 2026-12-08 R-074：articles/shinnyushain-ukeire に仮定明記の総額固定計算例（入社5人・17,400円）を追加。changelog にR-074追記。バックアップ backup-20261208-r074/。
- 2026-12-09 R-081：assets/v16-catalog.js の danballone/s-60-l20 のアフィリエイトID（f欠落）を原本 catalog.js の値へ是正。45行中44行は原本一致を確認。changelog にR-081追記。バックアップ backup-20261209-r081/。

## 2026-12-09 R-087
- articles/bichiku/index.html：末尾CTAに「防災用品を比べる（購買相談）」を追加（tools/catalog/?utm_campaign=bichiku-catalog#category=防災用品）。/changelog/ にR-087追記。バックアップ backup-20261209-r087。
- 2026-12-09: 定例記事追加（下書きキュー、未デプロイ）。新記事「年賀状が宛先不明で返ってきたら、総務はどうする？宛名と転居の直し方」（/articles/nengajo-henkyoku-taiou/）を作成。既存21記事と重複しないテーマ（返送された年賀状の処理・宛名リストの直し方、1月の季節テーマを12月に先行準備。年賀状の段取り・年賀状じまいとは別テーマ）で、手順・考え方・文例中心の記事とし、価格・商品スペック・法令の捏造なし（郵便の取り扱い・転送条件は断定せず郵便局・相手先への確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=nengajo-henkyoku-taiou）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-09）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261209/ に保存（diffで同一性確認済み）。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-10: 定例記事追加（下書きキュー、未デプロイ）。新記事「新年会の景品は何個用意する？人数からの数え方と予算の割り振り」（/articles/shinnenkai-keihin/）を作成。既存22記事と重複しないテーマ（新年会の景品の個数と予算の割り振り、1月の季節テーマを12月に先行準備。忘年会の段取り記事とは別テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（景品の相場や金額は断定せず、当選の割合からの逆算と総予算の割り振り・検算の手順として整理。送料・納期・賞味期限は商品ページでの確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=shinnenkai-keihin）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-10）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261210/ に保存（diffで同一性確認済み）。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。

## 2026-12-11 R-106
- /changelog/ に R-105・R-106 を追記（トップのボタン変更案は下書きのみ・未公開。draft-r105/ 参照）。

## 2026-12-11 R-107
- /changelog/ に R-107 を追記（カレンダー冒頭の場面ブロック案は下書きのみ・未公開。draft-r107/ 参照）。

## 2026-12-11 R-109
- /changelog/ に R-109 を追記（ヘッダー圧縮案を全10ページ型で実測。サイト本体のCSSは未変更・下書きのみ。draft-r108/ 参照）。

## 2026-12-11 R-112
- /changelog/ に R-112 を追記（独立監査の手配依頼を1回だけ上げた。サイト本体は未変更）。
- 2026-12-11: 定例記事追加（下書きキュー、未デプロイ）。新記事「年末に配るカレンダーは何部必要？配布先リストの作り方と数の決め方」（/articles/calendar-haifu-su/）を作成。既存23記事と重複しないテーマ（年末のカレンダー・手帳の配布部数の決め方、12月の季節テーマ。年賀状・手土産・景品とは別テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（部数は配布先リストを「確実に渡す先」「予備」「社内用」の3つに分けて数え検算する手順として整理。名入れの表記確認と納期は発注先・商品ページでの確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=calendar-haifu-su）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-11）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261211/ に保存（diffで同一性確認済み）。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。

## 2026-12-11 R-116
- /changelog/ に R-116 を追記（公開待ち記事なしを確認。R-115見出し重複を注記）。バックアップ backup-20261211-r116/。

## 2026-12-11 R-120
- assets/analytics.js：data-cta付きリンクのクリックを cta_click（cta_id, page_path）で送る共通処理を追加。index.html の主ボタン(hero-main)と場面ブロックの備蓄シミュレーターリンク(hero-s1-bichiku)に data-cta を付与。changelogにR-120追記。バックアップ backup-20261211-r120。
## 2026-12-11 R-121 changelog: article data-cta

## 2026-12-11 R-126
- /changelog/ に R-126 を追記（トップのFV実画面診断。実装変更なし）。バックアップ backup-20261211-r126/。

## 2026-12-11 R-143
- /changelog/ に R-143（4記事のSP初画面の場面判定・サイト本体の変更なし）を追記。

## 2026-12-11 R-144
- /changelog/ に R-144（gift場面ブロック下書き・本番記事は無変更）を追記。
## 2026-12-11 R-148 公開版changelog追記

- 2026-12-11 R-152: /changelog/ に R-152（仕事始め記事のファーストビュー実画面判定）を追記。
- 2026-12-11 R-156: style.css の .article-body に width:100%;min-width:0 を追加（新入社員記事のスマホ横はみ出し430→375）＋同記事の表を横スクロール枠で包む。/changelog/ にR-156追記。
- 2026-12-11 R-158: /changelog/ に R-158（実利用者のツール到達0を確定）を追記。サイト本体は無変更。
- 2026-12-12 R-168: /changelog/ に R-167・R-168 を追記。サイト本体は無変更。

## 2026-12-12 R-176
- 全33ページのOrganization sameAsにYouTube（@aisoumubu）を追加（命令2の一部）。バックアップ backup-20261212-r176/
- R-176: 公開版 /changelog/ にR-175・R-176を追記。

## 2026-12-12 R-178
- 公開版 /changelog/ にR-178を追記。サイト本体は無変更。バックアップ backup-20261212-r178/
- 2026-12-12: R-180 記事 /articles/bichiku-kaowanakute-ii/（備蓄を買わなくていい条件）を公開。東京都ハンドブックで裏取り、独立監査（別エージェント）2回目で合格。記事ハブ・トップ新着・sitemap・llms.txt追加。
- 2026-12-12: 定例記事追加（下書きキュー、未デプロイ）。新記事「年賀状を出し忘れた取引先に気づいたら、どうする？寒中見舞いの出し方と文例」（/articles/nengajo-dashiwasure-kanchu/）を作成。既存25記事と重複しないテーマ（年賀状の出し忘れへの対応・寒中見舞いへの切り替え、12月〜年始の季節テーマ。年賀状の段取り・年賀状じまい・宛先不明の返戻対応とは別テーマ）で、手順・考え方・文例中心の記事とし、価格・商品スペック・法令の捏造なし（寒中見舞いへの切り替え時期は断定せず、地域・自社の慣習の確認を明記。文例は自社情報への置き換えを明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=nengajo-dashiwasure-kanchu）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-12）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261212/ に保存（diffで同一性確認済み）。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
- 2026-12-13: 定例記事追加（下書きキュー、未デプロイ）。新記事「新年会の出欠返事が来ないとき、どう催促する？締切の決め方と文例」（/articles/shinnenkai-shusseki-tokusoku/）を作成。既存26記事と重複しないテーマ（新年会の出欠返事の催促・1月の季節テーマを12月に先行準備。新年会の景品・忘年会の段取りとは別テーマ）で、手順・考え方・文例中心の記事とし、価格・商品スペック・法令の捏造なし（会場・料理の人数確定の期限や増減の扱いは断定せず、先方への確認を明記。文例の日付・時刻・場所は自社情報への置き換えを明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=shinnenkai-shusseki-tokusoku）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-13）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261213/ に保存（diffで同一性確認済み）。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。

## 2026-12-13 R-182
- 記事3本を公開：bichiku-yosan-yusen（備蓄の優先順位）／nengajo-dashiwasure-kanchu（寒中見舞い）／shinnenkai-shusseki-tokusoku（出欠催促。「ではなく」2か所と1文を直接表現に修正、再監査合格）。ハブ・トップ・sitemap・llms追加。
- style.css：new/ から欠落していた角丸なし指定（R8）を復元。公開版 /changelog/ に R-181・R-182 を追記。バックアップ backup-20261213-r182。

## 2026-12-13 R-184
- 記事1本を公開：bichiku-kanjo-kamoku（備蓄品の勘定科目。国税庁 質疑応答事例「非常用食料品の取扱い」で原文確認、確認日2026-12-13。水・毛布等は未確認と明記）。独立監査（別エージェント）9項目合格。ハブ・トップ・sitemap・llms追加。公開版 /changelog/ に R-183・R-184 追記。バックアップ backup-20261213-r184。
- 記事1本を公開：invoice-ryoshusho-atena（領収書の宛名・インボイス。国税庁「インボイス制度について」で原文確認、確認日2026-12-13。経過措置の割合は未確認と明記）。バックアップ backup-20261213-r185。
- 公開版 /changelog/ に R-185 追記。assets/style.css 末尾に no-dropcap 1行追加（この記事のみ使用）。IndexNow で bichiku-kanjo-kamoku・トップ・ハブを通知（200）。独立監査4回目で9項目合格。

## 2026-12-13 R-187
- 領収書の宛名記事: 最初の画面に図と問いを収める調整（図を小型化、場面の行を追加）。更新記録にR-186・R-187追記。

## 2026-12-13 R-188
- 新記事 /articles/shogaku-genka-shokyaku-40man/（備品の金額の線引き。国税庁No.5408・5403・5400、確認日12/13）。記事ハブ・トップ新着・sitemap・llms.txt・更新記録（R-188）を追加。独立監査で9項目合格、数字20件を原文と照合。
- 新記事 /articles/temiyage-sashiire-kosaihi/（手土産・差し入れの費用区分。国税庁No.5265・5261・6917、確認日12/13）。記事ハブ・トップ新着・sitemap・llms.txt・更新記録（R-189・R-190）を追加。独立監査は1回目不合格（ゲート9・原文の限定落とし）、修正後の2回目で9項目合格、数字・条件18件を原文と照合。
- 2026-12-14: 定例記事追加（下書きキュー、未デプロイ）。新記事「年末年始の休業中に届く荷物・郵便物はどうする？不在時の受け取り段取り」（/articles/nenmatsu-kyugyo-nimotsu/）を作成。既存記事と重複しないテーマ（休業中の荷物・郵便物の受け取り段取り。休業案内・休業中の緊急連絡網・仕事納めの確認とは別テーマ）で、手順・考え方・文例中心の記事とし、価格・商品スペック・法令の捏造なし（配送会社・郵便の保管期間や再配達手続きは断定せず、各事業者の公式案内での確認を明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=nenmatsu-kyugyo-nimotsu）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-14）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261214/ に保存（diffで同一性確認済み）。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
## 2026-12-14 R-192
- 新記事 /articles/lease-vs-kounyu-shougaku/（リースと購入の税務上の違い。国税庁No.5704・5408・5403、確認日12/14）。記事ハブ・トップ新着・sitemap・llms.txt・更新記録（R-191・R-192）を追加（push bf0a322）。独立監査は1回目不合格・2回目9項目合格、数字・条件23件を原文と照合。new/内の別工程の未監査下書き（nenmatsu-kyugyo-nimotsu）は公開せず除外。

## 2026-12-14 R-194
- 記事追加：articles/lease-ryo-shohizei/（リース料の消費税、国税庁No.6163）。記事ハブ・トップ新着・sitemap・llms・/changelog/（R-194）更新。独立監査 1回目不合格(24件中5)→2回目合格。push 2d71264。未監査下書き nenmatsu-kyugyo-nimotsu は未公開のまま（本番404確認）。

## 2026-12-15
- 2026-12-15: 定例記事追加（下書きキュー、未デプロイ）。新記事「年末年始をまたぐ備品の発注は、休業前にどこまで決める？年明けに切らさない発注リストの作り方」（/articles/nenmatsu-hacchu-noki/）を作成。既存記事と重複しないテーマ（年末年始をまたぐ備品発注の決め方。棚卸し・箱数計算・休業中の荷物受け取りとは別テーマ）で、手順・考え方中心の記事とし、価格・商品スペック・法令の捏造なし（納期・送料・在庫は断定せず、注文前に商品ページと注文先の案内で確認と明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=nenmatsu-hacchu-noki）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-15）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261215/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。
  - 2026-12-15 R-196: 上記記事を独立監査3回目で合格後に公開（記事ハブ・トップ新着・sitemap・llms追加）。1回目・2回目の監査は不合格（否定→反転構文、og/twitterの条件欠落）で修正。
- 2026-12-15 R-197: 新記事 souryo-muryo-ato-sukoshi（送料無料まであと少し：差額と送料の比較）を独立監査2回目で合格後に公開（記事ハブ・トップ新着・sitemap・llms追加）。1回目監査は不合格1件（JSON-LDに別記事タイトル残り）。出典＝消費者庁 特定商取引法ガイド、確認日2026-12-15。
- 2026-12-15 R-198: 新記事 kounyu-henpin-joken（会社の備品購入は買う前に返品条件を見る）を独立監査3回目で合格後に公開（記事ハブ・トップ新着・sitemap・llms追加）。1回目不合格2件（出典の言い換え・因果の強さ／ファーストビューに場面なし）＋構文指摘、2回目不合格1件（head内の「買わず」）。出典＝消費者庁 特定商取引法ガイド、確認日2026-12-15。
- 2026-12-16: 定例記事追加（下書きキュー、未デプロイ）。新記事「新年の挨拶メールは、いつまでに・誰に送る？総務の送付リストと文例」（/articles/shinnen-aisatsu-mail/）を作成。既存記事と重複しないテーマ（新年の挨拶メールの送付先の決め方と文例。仕事始めの段取り・年始挨拶回りの手土産・年賀状の出し忘れ対応とは別テーマ）で、手順・考え方・文例中心の記事とし、価格・商品スペック・法令の捏造なし（送る時期や文面の慣習は断定せず、自社の例年の扱いで確認する旨を明記。文例は自社情報への置き換えを明記）。既存記事のHTML構造・CSS・JSON-LD（Article＋BreadcrumbList）・GA4タグ（G-H20FVE9XLB／assets/analytics.js）を踏襲し、本文中・末尾に購買相談へのUTM付きCTA（utm_campaign=shinnen-aisatsu-mail）を設置。記事ハブ（articles/index.html）、トップ「新着・更新」（2026-12-16）、sitemap.xml、llms.txt へ追加。作業前バックアップを backup-20261216/ に保存。デプロイ用ZIPを再作成。デプロイはしない（週2回公開ジョブが実施）。

## 2026-12-16 R-231
- 決裁待ち下書き shinnen-aisatsu-mail を new/ から new-drafts/ へ退避し、new/ の共有4ファイルを公開版と一致させた（push-github.sh のSTOP解消）。changelog に R-229・R-230 を追記（push 6111159）。バックアップ backup-20261216-r231。

## 2026-12-16 R-236
- shigoto-hajime-checklist に「根拠と確認日」の注記と既存2記事への内部リンクを加えた下書きを作成（new-drafts/r236-shigoto-hajime/）。独立監査（別エージェント）はHTML項目に合格、実画面確認は手段が無く未確認のため公開せず、new/ と repo-work は公開版のまま。バックアップ backup-20261216-r236。

## 2026-12-16 R-237
- shigoto-hajime-checklist（根拠と確認日の注記・既存2記事への内部リンク）を公開。末尾で同じ行き先のCTAが2つ並んでいた片方を削除（購買相談CTA 6→5）。実画面確認（PC1280／SP390、横はみ出し0・画像崩れ0）は ops/r237 に証拠。バックアップ backup-20261216-r237。
- 公開版 /changelog/ に R-234〜R-237 を追記。
- 公開版 /changelog/ に R-242 を追記（push de97417）。バックアップ backup-20261217-r243-changelog。
- 2026-12-17 R-247：記事37本のファーストビューに場面の一文（scene-fv）を追加、/changelog/ にR-247追記（f4835b1）

## 2026-12-17 R-267
- 稟議の節を持つ記事3本（souryo-muryo-ato-sukoshi／hako-su-keisan／kounyu-henpin-joken）に、稟議ドラフトへの計測付きCTAを追加。/changelog/ にR-267追記（push c5b1bd7）。バックアップ backup-20261217-r267。
- 2026-12-17 R-268: 稟議・備蓄の節見出しと導線の全数突合せ（記事44本）。実質の欠落0本、記事の変更なし。/changelog/ にR-268（未達）追記。
- 2026-12-17 R-269: shigoto-hajime-checklist の最初の画面内ツール入口を実測（0/1、SP2086px）。変更はイエロー決裁待ちで未公開。/changelog/ にR-269追記。
- 2026-12-17 R-272：公開版 changelog にR-272追記（本文は入口リンク案の検証環境結果。サイト本体の変更なし）。

## 2026-12-17 R-273
- 更新記録（changelog）にR-273を追記（記事別の入口文言の出し分けは検証環境のみ。公開記事は未変更）
