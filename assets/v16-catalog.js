// Ported verbatim from the current live site (Muse Space v16, index.html inline scripts).
// Only adaptations: asset paths prefixed with ../../ for this page depth, and two
// guarded DOM appends (department links / gift shelf) that are no-ops where the
// elements exist. Affiliate URL construction is byte-identical to v16.
// Catalog data + affiliate link builder, verbatim from v16 script 1.
'use strict';
/* ===== Catalog (same registered products & affiliate links as the original site) ===== */
var categoryCatalog = {
  '事務用品': ['枚', 'A4コピー用紙を必要枚数から見積もり。紙厚・白色度もご確認ください。', [
    ['ioprint/20134','A4コピー用紙 2,500枚','愛をプリント',4950,2500,'59ebb466.f9a12703.59ebb467.1483138f','../../assets/products/p-paper1.jpg','2,500枚の仕様を選択。'],
    ['rcmdse/tm-2294097','コクヨ KB-29 A4 2,500枚','リコメン堂生活館',16764,2500,'59ebb49e.83f89744.59ebb49f.822cf32b','../../assets/products/p-paper2.jpg','500枚×5冊。'],
    ['ioprint/20127','A6コピー用紙 4,000枚','愛をプリント',2970,4000,'59ebb466.f9a12703.59ebb467.1483138f','07826407/07845562/imgrc0085929503.jpg','A6サイズ。4,000枚の仕様を選択。',true],
    ['rcmdse/te-4901480077796','コクヨ LBP用紙 LBP-F35','リコメン堂生活館',748,50,'59ebb49e.83f89744.59ebb49f.822cf32b','','はがきサイズの厚紙用紙。両面印刷対応。']
  ]],
  'オフィス家具': ['脚', '椅子の座面高、肘掛け、組立・搬入条件を確認してください。', [
    ['sanwadirect/150-sncm018','ロッキングメッシュチェア','サンワダイレクト',10800,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','../../assets/products/p-chair1.jpg','ミドルバック。',true],
    ['sanwadirect/150-sncm014','ハイバック メッシュチェア','サンワダイレクト',11800,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','../../assets/products/p-chair2.jpg','ヘッドレスト・肘掛け付き。'],
    ['office-com/KE-CK01','ケルサ メッシュチェア','オフィスコム',null,1,'59ebb6c0.19f1ab64.59ebb6c1.b0e71f2d','','ランバーサポート付き。商品価格は店舗で確認。',false,2],
    ['sanwadirect/150-sncm43','メッシュチェア ヘッドレスト付き','サンワダイレクト',14480,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','1/150-sncm43.jpg','ヘッドレスト・跳ね上げ式肘掛け付き。'],
    ['office-com/oc-chfb-ny04','YS-1 メッシュチェア 肘なし','オフィスコム',23980,1,'59ebb6c0.19f1ab64.59ebb6c1.b0e71f2d','oc/officecom19/oc-chfb-ny04_050.jpg','可動式ランバーサポート付き。カラーは3色から選択。']
  ]],
  '接待・贈答': ['個', '個包装の中身の数を基準に計算します。箱単位で贈る場合は入数・のしも確認してください。', [
    ['matsukazeya-ec/ar-30','フーシェ クッキー詰め合わせ 30個','松風屋ネットショップ',3240,30,'59ebb546.7a67080c.59ebb547.ef1a7d55','../../assets/products/p-cookie1.jpg','贈答用。のし・手提げを確認。'],
    ['auc-hachidai/377-17h','銀座千疋屋 銀座クッキー詰合せ 30個','通販パーク',4104,30,'59ebb69e.3e7f17df.59ebb69f.effcb682','../../assets/products/p-cookie2.jpg','缶入り。お届け日と包装を確認。'],
    ['matsukazeya-ec/ar-50','フーシェ クッキー詰め合わせ 50個','松風屋ネットショップ',5400,50,'59ebb546.7a67080c.59ebb547.ef1a7d55','foucher/amanderois/ar-50_826.jpg','大容量50個入り。のし・手提げを確認。'],
    ['auc-hachidai/j6051ht12','法善寺あられ みやびかぜ MK-L','通販パーク',1858,14,'59ebb69e.3e7f17df.59ebb69f.effcb682','','あられアソート14g×14袋。取寄で出荷に2〜5営業日。']
  ]],
  'IT機器': ['台', 'ワイヤレスマウスの候補です。OS・接続方式・USB端子の互換性を確認してください。', [
    ['sanwadirect/400-mawbt197','Qi充電ワイヤレスマウス','サンワダイレクト',2480,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','../../assets/products/p-mouse1.jpg','Bluetooth・2.4GHz対応。',true],
    ['sanwadirect/400-mawbt203','充電式 静音ワイヤレスマウス','サンワダイレクト',4680,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','../../assets/products/p-mouse2.jpg','高速スクロール・マルチペアリング対応。'],
    ['sanwadirect/400-skb054','静音ワイヤレスキーボード テンキー付き','サンワダイレクト',4980,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','4/400-skb054.jpg','2.4GHzレシーバー式。充電式。'],
    ['sanwadirect/400-skb082','ワイヤレスキーボード マルチペアリング','サンワダイレクト',6280,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','event/1119_bfd/main/400-skb082.jpg','Bluetooth2台＋2.4GHz1台の3台切替対応。充電式。']
  ]],
  '衛生・清掃': ['本', 'ハンドソープは泡用と液体用で容器が異なります。既存設備と合わせてご確認ください。', [
    ['zaccaya-r/4903301181613','キレイキレイ 薬用泡ハンドソープ 4L','雑貨屋 楽天市場支店',3990,1,'59ebb468.ace92e75.59ebb469.c33156e6','../../assets/products/p-soap1.jpg','泡タイプ、4L。'],
    ['officetrust/1m3625','キレイキレイ 薬用ハンドソープ 4L','オフィストラスト',3740,1,'59ebb4b4.87a9245c.59ebb4b5.f679e358','../../assets/products/p-soap2.jpg','液体タイプ、4L。'],
    ['zaccaya-r/4516825003431','友和 ティポス 食品添加物 除菌アルコール 4L','雑貨屋 楽天市場支店',3004,1,'59ebb468.ace92e75.59ebb469.c33156e6','','食品添加物グレードで、食品に直接使える除菌アルコール。'],
    ['officetrust/1m6671','リセッシュ 業務用 除菌EX 詰め替え 2L','オフィストラスト',null,1,'59ebb4b4.87a9245c.59ebb4b5.f679e358','','衣類・布製品用の詰め替え。本体スプレー容器は別途用意。商品価格は店舗で確認。']
  ]],
  '防災用品': ['セット', 'セットごとの人数・食数・保存水の有無が異なります。必要な備蓄量は内容を確認して決めてください。', [
    ['saibou/10001696','保存食5年セレクトセットII','防災のサイボウ',5527,1,'59ebb4e8.8877a2b5.59ebb4e9.0dfad951','../../assets/products/p-emerg1.jpg','約3日分のセット。保存水入り。'],
    ['oiwaiya/ho-onishi-12set','尾西のアルファ米 12種類セット','本舗 Online Store',5600,1,'59ebb508.c5ad8515.59ebb509.c31e97f3','../../assets/products/p-emerg2.jpg','全12種類。調理用の水は別途用意。'],
    ['saibou/10001692','非常食7日間満足セット 38種類50品','防災のサイボウ',16500,1,'59ebb4e8.8877a2b5.59ebb4e9.0dfad951','','1人7日分の非常食セット。予約販売のため出荷時期を確認。'],
    ['oiwaiya/ho-onishi-qqset','あんしんQQ非常食セット','本舗 Online Store',11999,1,'59ebb508.c5ad8515.59ebb509.c31e97f3','','4人家族3日分。保存水2L×2本とアルファ米17個入り。予約販売商品。']
  ]],
  '社内イベント': ['点', '景品を渡した後の引換方法、有効期限、イベント当日までの納品を確認してください。', [
    ['henkaq/an0011','コカ・コーラ製品を選べる景品目録','エンタメゴルフ',4730,1,'59ebb542.654158d7.59ebb543.ec20ea94','../../assets/products/p-event1.jpg','パネル付き。景品は24本入り1ケース。'],
    ['kodawarikan/mokuroku5000_5','近江牛のパネル付き景品目録','だんらん 日曜の晩ごはん',6600,1,'59ebb54e.ff58bf42.59ebb54f.f543ff3f','../../assets/products/p-event2.jpg','コースにより価格が異なります。',true],
    ['henkaq/an-bm17','パネル付き目録 松阪牛 焼肉 （A28）','エンタメゴルフ',8250,1,'59ebb542.654158d7.59ebb543.ec20ea94','','パネル付き目録。松阪牛バラ肉300gと引換。'],
    ['kodawarikan/mokuroku-10000_2','近江牛のパネル付き景品目録 1万円コース','だんらん 日曜の晩ごはん',11000,1,'59ebb54e.ff58bf42.59ebb54f.f543ff3f','','オプションで価格が変わります。',true]
  ]],
  '福利厚生': ['本', '500ml飲料水の必要本数からケース数を算出します。置き場所と配送条件をご確認ください。', [
    ['lemonno-ki/itumono','北アルプス天然水 500ml×24本','レモンの木',1580,24,'59ebb476.7f7eb6b3.59ebb477.3ccdecad','../../assets/products/p-water1.jpg','24本入り。'],
    ['rack-kan/7091412','四季の恵み 天然水 500ml×24本','収納宅配館',2029,24,'59ebb4b6.874c1eca.59ebb4b7.03769d83','../../assets/products/p-water2.jpg','24本入り。代引不可。'],
    ['lemonno-ki/risou-48','シリカ水 500ml×48本 理想のシリカ','レモンの木',3970,48,'59ebb476.7f7eb6b3.59ebb477.3ccdecad','','500ml×48本のケース販売。定期購入だと割引価格。'],
    ['rack-kan/7245531','蛍の郷の天然水 500ml×24本','収納宅配館',1370,24,'59ebb4b6.874c1eca.59ebb4b7.03769d83','','24本入り。48本セットも選択可。代引不可。',true]
  ]],
  '物流資材': ['枚', '宅配60サイズの候補です。外寸だけでなく、梱包する品が内寸に収まるかご確認ください。', [
    ['danballone/s-60-l20','宅配60サイズ ダンボール20枚','ダンボールワン',3189,20,'59ebb4e6.f537982e.59ebb4e7.5647f798','../../assets/products/p-box1.jpg','240×185×150mmの掲載仕様。'],
    ['tea-motivation/10000041_eagles','宅配60サイズ ダンボール20枚（楽天イーグルス柄）','だんぼーる本舗',3400,20,'59ebb506.7feefb08.59ebb507.67ec48eb','','柄入り。社外出荷に使う場合は用途を確認。',false,1],
    ['danballone/da001-l40','宅配60サイズ ダンボール 40枚セット','ダンボールワン',4154,40,'59ebb4e6.f537982e.59ebb4e7.5647f798','','250×200×深さ100mmの掲載仕様。'],
    ['tea-motivation/10000046','宅配100サイズ ダンボール 10枚セット','だんぼーる本舗',2850,10,'59ebb506.7feefb08.59ebb507.67ec48eb','','38.5×27.5×29.5cmの掲載仕様。国産ダンボール。']
  ]],
  'ユニフォーム': ['着', '作業ジャケットの候補です。職場に合う素材・サイズ別在庫・名入れ対応を確認してください。', [
    ['otuka/bt1201','バートル BT:1201 作業ジャケット','作業服とカジュアルの店 オーツカ',5896,1,'59ebb540.48407edd.59ebb541.f49cdcd1','../../assets/products/p-jacket1.jpg','ツイル素材。サイズと色を確認。'],
    ['workstreet-g/wearws6051','バートル 3250 防寒ジャケット','ワークストリートG',3530,1,'59ebb6a2.a4f69d6c.59ebb6a3.746f8842','../../assets/products/p-jacket2.jpg','防寒タイプ。サイズ別の在庫を確認。'],
    ['otuka/bt6071','バートル BT:6071 ジャケット','作業服とカジュアルの店 オーツカ',6138,1,'59ebb540.48407edd.59ebb541.f49cdcd1','jamper/jyamper-2/bt6071-2.jpg','サイズで価格が変わります。色とサイズを確認。',true],
    ['workstreet-g/wearws2222','バートル 661 ジャケット（ユニセックス）','ワークストリートG',3130,1,'59ebb6a2.a4f69d6c.59ebb6a3.746f8842','','通年タイプ。送料別。サイズと色を確認。']
  ]],
  '法人サービス': ['枚', '名刺印刷の候補です。人数分を発注する場合、名刺の合計枚数と原稿ごとの最低ロットを確認してください。', [
    ['ioprint/00006','片面カラー名刺 100枚','愛をプリント',990,100,'59ebb466.f9a12703.59ebb467.1483138f','../../assets/products/p-card1.jpg','データ入稿可。デザインや紙の追加料金を確認。',true],
    ['auc-shikisai/meishi_t_ncc','トレーシングペーパー名刺 両面カラー100枚','紙アラカルトｅ紙季彩',6300,100,'59ebb5d2.1bedc55c.59ebb5d3.d5715425','../../assets/products/p-card2.jpg','両面カラー。透け感のある紙を使用。'],
    ['ioprint/00012','社名入り名入れ封筒印刷 長形3号 100枚','愛をプリント',1980,100,'59ebb466.f9a12703.59ebb467.1483138f','','価格は枚数により変動。校正は別途料金。',true],
    ['auc-shikisai/meishi_prr_180-100k','ペルーラ名刺印刷 片面モノクロ 100枚','紙アラカルトｅ紙季彩',3300,100,'59ebb5d2.1bedc55c.59ebb5d3.d5715425','','紙色が選べます。印刷仕様で価格が変わります。',true]
  ]]
};
var affiliateFormats = [
  'eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9',
  'eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9',
  'eyJwYWdlIjoidXJsIiwidHlwZSI6Imh5YnJpZF91cmwiLCJjb2wiOjF9'
];
function registeredProducts(rows, unit) {
  return rows.map(function(row) {
    var path = row[0], name = row[1], shop = row[2], price = row[3], size = row[4], id = row[5], image = row[6], note = row[7], variable = row[8], format = row[9] || 0;
    var url = new URL('https://hb.afl.rakuten.co.jp/ichiba/' + id + '/');
    url.searchParams.set('pc', 'https://item.rakuten.co.jp/' + path + '/');
    url.searchParams.set('link_type', 'hybrid_url');
    url.searchParams.set('ut', affiliateFormats[format]);
    return { name: name, shop: shop, price: price, size: size, image: image, href: url.href, note: note, unit: unit, variable: variable };
  });
}
