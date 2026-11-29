'use strict';
const categoryCatalog = {
  '事務用品': ['枚', 'A4コピー用紙を必要枚数から見積もり。紙厚・白色度もご確認ください。', [
    ['ioprint/20134','A4コピー用紙 2,500枚','愛をプリント',4950,2500,'59ebb466.f9a12703.59ebb467.1483138f','07826407/07845562/imgrc0085929646.jpg','2,500枚の仕様を選択。'],
    ['rcmdse/tm-2294097','コクヨ KB-29 A4 2,500枚','リコメン堂生活館',16764,2500,'59ebb49e.83f89744.59ebb49f.822cf32b','dsproducts/898/0002294097-1.jpg','500枚×5冊。']
  ]],
  'オフィス家具': ['脚', '椅子の座面高、肘掛け、組立・搬入条件を確認してください。', [
    ['sanwadirect/150-sncm018','ロッキングメッシュチェア','サンワダイレクト',10800,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','1/150-sncm018.jpg','ミドルバック。',true],
    ['sanwadirect/150-sncm014','ハイバック メッシュチェア','サンワダイレクト',11800,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','1/150-sncm014.jpg','ヘッドレスト・肘掛け付き。'],
    ['office-com/KE-CK01','ケルサ メッシュチェア','オフィスコム',null,1,'59ebb6c0.19f1ab64.59ebb6c1.b0e71f2d','','ランバーサポート付き。商品価格は店舗で確認。',false,2]
  ]],
  '接待・贈答': ['個', '個包装の中身の数を基準に計算します。箱単位で贈る場合は入数・のしも確認してください。', [
    ['matsukazeya-ec/ar-30','フーシェ クッキー詰め合わせ 30個','松風屋ネットショップ',3240,30,'59ebb546.7a67080c.59ebb547.ef1a7d55','other/pc/ar-30_1119.jpg','贈答用。のし・手提げを確認。'],
    ['auc-hachidai/377-17h','銀座千疋屋 銀座クッキー詰合せ 30個','通販パーク',4104,30,'59ebb69e.3e7f17df.59ebb69f.effcb682','sozai/smn/imgrc0107307235.jpg','缶入り。お届け日と包装を確認。']
  ]],
  'IT機器': ['台', 'ワイヤレスマウスの候補です。OS・接続方式・USB端子の互換性を確認してください。', [
    ['sanwadirect/400-mawbt197','Qi充電ワイヤレスマウス','サンワダイレクト',2480,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','4/400-mawbt197.jpg','Bluetooth・2.4GHz対応。',true],
    ['sanwadirect/400-mawbt203','充電式 静音ワイヤレスマウス','サンワダイレクト',4680,1,'59ebb4cc.501b10db.59ebb4cd.b82a7d13','4/400-mawbt203.jpg','高速スクロール・マルチペアリング対応。']
  ]],
  '衛生・清掃': ['本', 'ハンドソープは泡用と液体用で容器が異なります。既存設備と合わせてご確認ください。', [
    ['zaccaya-r/4903301181613','キレイキレイ 薬用泡ハンドソープ 4L','雑貨屋 楽天市場支店',3990,1,'59ebb468.ace92e75.59ebb469.c33156e6','img37/4903301181613.jpg','泡タイプ、4L。'],
    ['officetrust/1m3625','キレイキレイ 薬用ハンドソープ 4L','オフィストラスト',3740,1,'59ebb4b4.87a9245c.59ebb4b5.f679e358','life/life01/1m3625_1a.jpg','液体タイプ、4L。']
  ]],
  '防災用品': ['セット', 'セットごとの人数・食数・保存水の有無が異なります。必要な備蓄量は内容を確認して決めてください。', [
    ['saibou/10001696','保存食5年セレクトセットII','防災のサイボウ',5527,1,'59ebb4e8.8877a2b5.59ebb4e9.0dfad951','hijoshoku/2322-1-3.jpg','約3日分のセット。保存水入り。'],
    ['oiwaiya/ho-onishi-12set','尾西のアルファ米 12種類セット','本舗 Online Store',5600,1,'59ebb508.c5ad8515.59ebb509.c31e97f3','02861361/onishi/ho-onishi-12set.jpg','全12種類。調理用の水は別途用意。']
  ]],
  '社内イベント': ['点', '景品を渡した後の引換方法、有効期限、イベント当日までの納品を確認してください。', [
    ['henkaq/an0011','コカ・コーラ製品を選べる景品目録','エンタメゴルフ',4730,1,'59ebb542.654158d7.59ebb543.ec20ea94','item/a/an0011_r.jpg','パネル付き。景品は24本入り1ケース。'],
    ['kodawarikan/mokuroku5000_5','近江牛のパネル付き景品目録','だんらん 日曜の晩ごはん',6600,1,'59ebb54e.ff58bf42.59ebb54f.f543ff3f','ohomigyu2/mokuroku/nokueoku-top/imgrc0084410994.jpg','コースにより価格が異なります。',true]
  ]],
  '福利厚生': ['本', '500ml飲料水の必要本数からケース数を算出します。置き場所と配送条件をご確認ください。', [
    ['lemonno-ki/itumono','北アルプス天然水 500ml×24本','レモンの木',1580,24,'59ebb476.7f7eb6b3.59ebb477.3ccdecad','itumono/itumono-sam-n24.jpg','24本入り。'],
    ['rack-kan/7091412','四季の恵み 天然水 500ml×24本','収納宅配館',2029,24,'59ebb4b6.874c1eca.59ebb4b7.03769d83','10835129/11987975/7293580.jpg','24本入り。代引不可。']
  ]],
  '物流資材': ['枚', '宅配60サイズの候補です。外寸だけでなく、梱包する品が内寸に収まるかご確認ください。', [
    ['danballone/s-60-l20','宅配60サイズ ダンボール20枚','ダンボールワン',3189,20,'59ebb4e6.f537982e.59ebb4e7.5647f798','item/takuhai01/s-60-l20-s.jpg','240×185×150mmの掲載仕様。'],
    ['tea-motivation/10000041_eagles','宅配60サイズ ダンボール20枚（楽天イーグルス柄）','だんぼーる本舗',3400,20,'59ebb506.7feefb08.59ebb507.67ec48eb','','柄入り。社外出荷に使う場合は用途を確認。',false,1]
  ]],
  'ユニフォーム': ['着', '作業ジャケットの候補です。職場に合う素材・サイズ別在庫・名入れ対応を確認してください。', [
    ['otuka/bt1201','バートル BT:1201 作業ジャケット','作業服とカジュアルの店 オーツカ',5896,1,'59ebb540.48407edd.59ebb541.f49cdcd1','jamper/jyamper-2/bt1201-tham.jpg','ツイル素材。サイズと色を確認。'],
    ['workstreet-g/wearws6051','バートル 3250 防寒ジャケット','ワークストリートG',3530,1,'59ebb6a2.a4f69d6c.59ebb6a3.746f8842','item30/wearws6051.jpg','防寒タイプ。サイズ別の在庫を確認。']
  ]],
  '法人サービス': ['枚', '名刺印刷の候補です。人数分を発注する場合、名刺の合計枚数と原稿ごとの最低ロットを確認してください。', [
    ['ioprint/00006','片面カラー名刺 100枚','愛をプリント',990,100,'59ebb466.f9a12703.59ebb467.1483138f','07826407/07845562/imgrc0086170979.jpg','データ入稿可。デザインや紙の追加料金を確認。',true],
    ['auc-shikisai/meishi_t_ncc','トレーシングペーパー名刺 両面カラー100枚','紙アラカルトｅ紙季彩',6300,100,'59ebb5d2.1bedc55c.59ebb5d3.d5715425','img_print/meishi/meishi_item_tracing.jpg','両面カラー。透け感のある紙を使用。']
  ]]
};
const affiliateFormats = [
  'eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9',
  'eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjEwMHgxMDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9',
  'eyJwYWdlIjoidXJsIiwidHlwZSI6Imh5YnJpZF91cmwiLCJjb2wiOjF9'
];
function registeredProducts(rows, unit) {
  return rows.map(([path, name, shop, price, size, id, photo, note, variable, format = 0]) => {
    const url = new URL('https://hb.afl.rakuten.co.jp/ichiba/' + id + '/');
    url.searchParams.set('pc', 'https://item.rakuten.co.jp/' + path + '/');
    url.searchParams.set('link_type', 'hybrid_url');
    url.searchParams.set('ut', affiliateFormats[format]);
    const image = photo ? 'https://thumbnail.image.rakuten.co.jp/@0_mall/' + path.split('/')[0] + '/cabinet/' + photo + '?_ex=240x240' : '';
    return { name, shop, price, size, image, href: url.href, note, unit, variable };
  });
}
