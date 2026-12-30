/* ============================================================
   商品データ（ソイプロテインのコスパ最強ランキング）
   ------------------------------------------------------------
   ・楽天市場で販売されているソイプロテイン（ホエイは除外）10点を
     調査し、各商品の
       価格(price) / 内容量(volumeG) / たんぱく質含有率(proteinPercent)
     を掲載しています。
   ・「1gあたり価格」はここでは持たず、下の calcPricePerGramProtein()
     で毎回計算しています。price・volumeG・proteinPercent を書き換える
     だけでランキングの順位も自動で入れ替わります（rank は持ちません）。
   ・proteinPercent は、商品ページ・公式の栄養成分表示（製品そのまま
     100gあたり、または1食あたりからの換算）をもとにした参考値です。
     「無水物換算」の値ではなく、袋から出したままの重さで揃えています。
   ・price はセール・クーポン・店舗により大きく変動します。必ず
     rakutenUrl 先の商品ページで最新価格をご確認ください。
   ・image / rakutenUrl は楽天市場の商品ページ・画像のURLです。
     アフィリエイトリンクに差し替える場合は、この2項目だけ書き換えれば
     OKです（それ以外の項目は変更不要です）。
   ============================================================ */

   export const PRODUCTS = [
    {
      id: 1,
      brand: "OgarMade（オーガーメイド）",
      name: "ソイプロテイン プレーン（ノンフレーバー）5kg",
      type: "ソイプロテイン（大豆由来100%）",
      volume: "5kg（1kg×5袋）",
      volumeG: 5000,
      price: 7700,
      proteinPercent: 89.5,
      badges: ["含有率 約89.5%", "保存料・甘味料不使用", "5kgの大容量"],
      tags: ["売上実績の多いブランド", "大容量", "ノンフレーバー"],
      color: "#5B8C3E",
      tagline: "5kgのまとめ買いと高い含有率で、1gあたりの単価が今回もっとも安いソイプロテイン",
      features: [
        "公式の栄養成分表示は20gあたりたんぱく質17.9g。製品そのまま100gに直すと約89.5%と、今回の10商品で最も高い含有率",
        "1kg×5袋の小分け包装なので、開封後の湿気や風味の劣化を抑えながら大容量を使い切りやすい",
        "保存料・甘味料を使わないノンフレーバー設計で、水・牛乳・豆乳など好きな飲み物に合わせて使える",
        "1回約28gが目安。毎日飲む人ほど、まとめ買いによる単価の安さが効いてくる"
      ],
      aroma:
        "味付けをしていないため、大豆らしい穀物っぽい香ばしさがほのかに立つ程度で、香りの主張は控えめです。豆乳やココア、コーヒーと合わせると大豆の風味が溶け込み、毎日飲んでも飽きにくい仕上がりになります。",
      recommendFor: ["とにかく1gあたりの単価を最安に近づけたい人", "毎日たっぷり飲むのでまとめ買いしたい人", "甘味料の入っていないプレーンを選びたい人"],
      image: "https://shop.r10s.jp/libertylife/cabinet/sale/tujou/o_soy_5kg_non.jpg",
      rakutenUrl: "https://a.r10.to/h55lq9"
    },
    {
      id: 2,
      brand: "NICHIGA（ニチガ）",
      name: "大豆プロテイン instant 1kg",
      type: "ソイプロテイン（プレーン）",
      volume: "1kg",
      volumeG: 1000,
      price: 1960,
      proteinPercent: 85,
      badges: ["含有率 約85%", "甘味料無添加", "水に溶けやすいinstant"],
      tags: ["1kgで2,000円未満", "溶けやすい", "プレーン"],
      color: "#3F6B3D",
      tagline: "1kgあたり2,000円を切る価格で含有率85%。溶けやすさにも配慮したinstantタイプ",
      features: [
        "100gあたりたんぱく質85.0gで、1kg 1,960円という価格でも1gあたりの単価は2円台前半に収まる",
        "水への分散性を高め、溶かしたときの粘度が低くなるよう作られた「instant」タイプ",
        "甘味料は無添加。味付けのないプレーンなので、料理や飲み物へのアレンジもしやすい",
        "脂質は100gあたり約4.0gで、同ブランドの国内製造タイプ（約1.0g）よりやや多め"
      ],
      aroma:
        "大豆臭を抑えたとされるプレーンで、粉のままだと淡い豆の香りがする程度です。溶かすと口当たりが軽く、豆乳やバナナと合わせるスムージーでは香りがほとんど気になりません。",
      recommendFor: ["まず1kgの少量で安く試したい人", "プレーンを手軽に溶かして飲みたい人", "スムージーやヨーグルトに混ぜて使いたい人"],
      image: "https://thumbnail.image.rakuten.co.jp/@0_mall/auc-garlic/cabinet/protein-amins/imgrc0094755285.jpg?_ex=300x300",
      rakutenUrl: "https://a.r10.to/hgzpJG"
    },
    {
      id: 3,
      brand: "ニチエー",
      name: "ソイプロテイン 3kg（1kg×3袋）",
      type: "ソイプロテイン（プレーン）",
      volume: "3kg（1kg×3袋）",
      volumeG: 3000,
      price: 5880,
      proteinPercent: 85,
      badges: ["含有率 約85%", "脱脂大豆と乳化剤のみ", "レビュー4,000件超"],
      tags: ["大容量", "原材料シンプル", "レビュー数が多い"],
      color: "#8B5E3C",
      tagline: "含有率85%の3kgで単価は2円台前半。楽天レビューの数が群を抜いて多い定番プレーン",
      features: [
        "原材料は脱脂大豆（非遺伝子組換え）と乳化剤のみで、100gあたりたんぱく質85.0g",
        "1kgずつ3袋に分かれているため、開封後の保管がしやすく湿気にも強い",
        "楽天のレビュー件数は4,000件を超える（2026年12月時点の参考値）定番商品",
        "泡立ちを抑える加工はしていないため、シェイカーで振ると泡が立ちやすい点は事前に把握しておきたい"
      ],
      aroma:
        "味付けのないプレーンのため、水だけで飲むと大豆の風味がはっきり感じられます。牛乳や豆乳、きなこ、ココアなどと組み合わせると、香ばしさが引き立って飲みやすくなります。",
      recommendFor: ["実績・レビュー数の多い商品で選びたい人", "3kgをまとめて買って単価を下げたい人", "割り物を用意してアレンジを楽しめる人"],
      image: "https://thumbnail.image.rakuten.co.jp/@0_mall/collagenkirei/cabinet/cart/daizu-03.jpg?_ex=300x300",
      rakutenUrl: "https://a.r10.to/h5FB2G"
    },
    {
      id: 4,
      brand: "NICHIGA（ニチガ）",
      name: "大豆プロテイン（国内製造）1kg",
      type: "ソイプロテイン（プレーン）",
      volume: "1kg",
      volumeG: 1000,
      price: 2310,
      proteinPercent: 84.1,
      badges: ["含有率 約84.1%", "香料・甘味料・着色料・保存料不使用", "脂質1.0g/100g"],
      tags: ["国内製造", "低脂質", "プレーン"],
      color: "#3F6B3D",
      tagline: "国内製造で香料・甘味料・着色料・保存料不使用。脂質が低くシンプルな構成のプレーン",
      features: [
        "脱脂大豆（国内製造）にレシチンを加え、水馴染みと大豆臭の軽減を図った製法",
        "香料・甘味料・着色料・保存料を使用しておらず、100gあたりたんぱく質84.1g",
        "脂質は100gあたり約1.0gと少なく、アメリカ産のinstantタイプより低脂質",
        "楽天レビューは約460件で評価も高め（2026年12月時点の参考値）"
      ],
      aroma:
        "香料を使っていないため、素材由来の穏やかな豆の香りが中心です。レシチンの効果で水に馴染みやすく、粉っぽさが出にくいので、香りも口当たりもクセが少なめです。",
      recommendFor: ["国内製造・無添加志向でコスパも重視したい人", "脂質を抑えたい人", "余計な味付けをしたくない人"],
      image: "https://thumbnail.image.rakuten.co.jp/@0_mall/auc-garlic/cabinet/06927854/r-soyproko_1000.jpg?_ex=300x300",
      rakutenUrl: "https://a.r10.to/hF34Kn"
    },
    {
      id: 5,
      brand: "ヘルシーカンパニー",
      name: "大豆プロテイン 1kg",
      type: "ソイプロテイン（プレーン）",
      volume: "1kg",
      volumeG: 1000,
      price: 2450,
      proteinPercent: 85,
      badges: ["含有率 約85%", "脂質0.4%と低脂質", "レビュー約950件"],
      tags: ["低脂質", "原材料シンプル", "プレーン"],
      color: "#5B8C3E",
      tagline: "含有率85%・脂質0.4%。余計な原材料を入れずに2円台で押さえたい人向けのプレーン",
      features: [
        "標準分析値でたんぱく質85.0%・脂質0.4%と、低脂質・高たんぱくのバランス",
        "原材料は脱脂大豆（非遺伝子組換え）と乳化剤の2つだけ",
        "大豆臭を抑えたすっきりした風味をうたっており、飲みにくさを気にする人にも向く",
        "原料の原産地はアメリカなど。国産原料にこだわる場合は購入前に確認したい"
      ],
      aroma:
        "香料を使わないプレーンですが、大豆特有の青臭さは控えめにまとめられています。粉のままだと淡い豆の香りがあり、豆乳やココアで割るとほとんど気にならなくなります。",
      recommendFor: ["脂質をできるだけ抑えたい人", "原材料の少なさとコスパを両立したい人", "レビュー実績のある商品を選びたい人"],
      image: "https://thumbnail.image.rakuten.co.jp/@0_mall/healthy-company/cabinet/00356156/imgrc0080039418.jpg?_ex=300x300",
      rakutenUrl: "https://a.r10.to/h8J1PX"
    },
    {
      id: 6,
      brand: "ニチエー",
      name: "ソイプロテイン 1kg",
      type: "ソイプロテイン（プレーン）",
      volume: "1kg",
      volumeG: 1000,
      price: 2580,
      proteinPercent: 85,
      badges: ["含有率 約85%", "脱脂大豆と乳化剤のみ", "1kgから試せる"],
      tags: ["お試しサイズ", "原材料シンプル", "プレーン"],
      color: "#8B5E3C",
      tagline: "3kg版と同じ中身を1kgから試せる入口。まず1袋で溶け方と風味を確かめたい人向け",
      features: [
        "3kg版と同じ原材料（脱脂大豆と乳化剤）・同じ含有率85%で、内容量だけが異なる",
        "1gあたりの単価は3kgのまとめ買いより約3割高いが、置き場所を取らず試しやすい",
        "気に入ったら3kgに切り替えると、同じ味のまま単価を下げられる",
        "泡立ちを抑える加工はしていないため、割り方は工夫したい"
      ],
      aroma:
        "プレーンらしい穏やかな大豆の香りです。ヨーグルトやオートミールに混ぜると香りが馴染みやすく、水だけで飲む場合は少量から慣らすと続けやすくなります。",
      recommendFor: ["同じ中身を小さい袋で試してから3kgに移りたい人", "置き場所が限られている人", "まずは1袋の味と溶け方を確認したい人"],
      image: "https://thumbnail.image.rakuten.co.jp/@0_mall/collagenkirei/cabinet/cart/daizu-02.jpg?_ex=300x300",
      rakutenUrl: "https://a.r10.to/hgHXwT"
    },
    {
      id: 7,
      brand: "GronG（グロング）",
      name: "ソイプロテイン 1kg（ステビア使用・ビタミン11種配合）",
      type: "ソイプロテイン（フレーバー付き）",
      volume: "1kg",
      volumeG: 1000,
      price: 2980,
      proteinPercent: 80,
      badges: ["含有率 約80%", "人工甘味料不使用（ステビア）", "ビタミン11種・ミネラル3種"],
      tags: ["フレーバー豊富", "国内製造", "ビタミン配合"],
      color: "#5B8C3E",
      tagline: "人工甘味料を使わずステビアで甘みをつけた、味付き・ビタミン配合で続けやすいソイプロテイン",
      features: [
        "甘みは植物由来のステビアで、人工甘味料は不使用。ココア・黒糖きなこ・抹茶・バナナなど味の選択肢がある",
        "ビタミン11種とミネラル3種を配合し、プロテインと一緒に栄養も補給できる",
        "含有率は約80%で、味付きタイプとしては高めのたんぱく質密度",
        "楽天レビューは約2,000件と多く、味付きソイの定番として選ばれている（2026年12月時点の参考値）"
      ],
      aroma:
        "ココア風味は甘さが控えめで、大豆の風味をカカオの香りが包み込みます。黒糖きなこはコクのある和風の香りで、水割りでも飲み続けやすい味づくりです。",
      recommendFor: ["プレーンは苦手だが人工甘味料は避けたい人", "ビタミンも一緒に摂りたい人", "毎日の味の選択肢を持ちたい人"],
      image: "https://thumbnail.image.rakuten.co.jp/@0_mall/grong/cabinet/07429343/cp_px15/grong-596_1_251209.jpg?_ex=300x300",
      rakutenUrl: "https://a.r10.to/h5tmLU"
    },
    {
      id: 8,
      brand: "VALX（バルクス）",
      name: "ソイプロテイン 2kg（1kg×2袋）",
      type: "ソイプロテイン（フレーバー付き）",
      volume: "2kg（1kg×2袋）",
      volumeG: 2000,
      price: 5999,
      proteinPercent: 80.5,
      badges: ["含有率 約80.5%", "フレーバー6種", "泡立ち・粉っぽさを抑制"],
      tags: ["味付き", "ブランド力", "2kgセット"],
      color: "#14213D",
      tagline: "泡立ちと粉っぽさを抑える配合の味付きソイ。6種類のフレーバーから選べる2kgセット",
      features: [
        "チョコレート味は1食20gあたりたんぱく質16.1gで、袋全体の含有率は約80.5%",
        "泡立ちと粉っぽさを抑える配合で、シェイカーで混ぜたときの飲み心地を重視している",
        "フレーバーは6種類。甘味料の構成は味により異なる（チョコレート味はステビア・アスパルテーム・スクラロースを使用）",
        "楽天レビューは約380件で評価も高い（2026年12月時点の参考値）"
      ],
      aroma:
        "チョコレート味は、ココアの甘さと大豆のコクが重なる落ち着いた香りです。フレーバーごとに香りの作り込みがあり、水で割ってもプレーンのような豆臭さを感じにくい設計です。",
      recommendFor: ["プレーンが続かず味付きが欲しい人", "ブランドの信頼感を重視する人", "2kgでまとめて買いたい人"],
      image: "https://thumbnail.image.rakuten.co.jp/@0_mall/valx/cabinet/10936495/soy_set_1kg.jpg?_ex=300x300",
      rakutenUrl: "https://a.r10.to/heFgyV"
    },
    {
      id: 9,
      brand: "ナチュラルモード",
      name: "ソイプロテイン 1kg（ビタミン・ミネラル・乳酸菌配合）",
      type: "ソイプロテイン（オールインワン設計）",
      volume: "1kg",
      volumeG: 1000,
      price: 3480,
      proteinPercent: 66.7,
      badges: ["含有率 約66.7%", "人工甘味料不使用（ステビア）", "ビタミン・ミネラル・乳酸菌配合"],
      tags: ["オールインワン", "高評価レビュー", "女性にも人気"],
      color: "#8B5E3C",
      tagline: "たんぱく質に加えてビタミン・ミネラル・乳酸菌まで1杯で摂れる、オールインワン設計のソイ",
      features: [
        "1食30gあたりたんぱく質20gで含有率は約66.7%。残りにビタミン11種・ミネラル11種・乳酸菌100億個を配合",
        "甘味は人工甘味料ではなくステビア。保存料・着色料・乳化剤も使わない構成",
        "たんぱく質の密度はプレーン系より低く、単価は上がる分、サプリを別に買う手間が省ける",
        "楽天レビューは約650件で、平均評価は今回の10商品でも上位（2026年12月時点の参考値）"
      ],
      aroma:
        "ステビアのやさしい甘さに、大豆のコクが重なる穏やかな香りです。乳化剤を使わない分、粉の溶けやすさは控えめですが、香りのクセが少なく置き換え用途で飲みやすい味づくりです。",
      recommendFor: ["たんぱく質と栄養を1杯にまとめたい人", "人工甘味料を避けつつ味付きが欲しい人", "朝食や間食の置き換えに使いたい人"],
      image: "https://thumbnail.image.rakuten.co.jp/@0_mall/cherie-brin/cabinet/soy1ara2a-.jpg?_ex=300x300",
      rakutenUrl: "https://a.r10.to/heFgN2"
    },
    {
      id: 10,
      brand: "SAVAS（ザバス／明治）",
      name: "ソイプロテイン100 ココア味 900g",
      type: "ソイプロテイン（フレーバー付き）",
      volume: "900g",
      volumeG: 900,
      price: 4118,
      proteinPercent: 71.4,
      badges: ["含有率 約71.4%", "大手ブランドの定番", "店頭でも購入可"],
      tags: ["知名度No.1クラス", "ココア味", "入手しやすい"],
      color: "#6B3A2A",
      tagline: "知名度の高い定番ブランド。コスパではネット通販の大容量勢に劣るが、入手しやすさは随一",
      features: [
        "1食28gあたりたんぱく質20gで、製品そのまま100gでは約71.4%（パッケージの「75%」は水分を除いた無水物換算）",
        "たんぱく源は大豆のみ。ココア味で、水だけでも飲みやすく仕上げられている",
        "ドラッグストアやスーパーでも買えるため、ネット注文を待たずに今日から始められる",
        "楽天での出品価格は店舗によって4,000円台〜7,000円台と幅が大きい。計算には4,118円を使用しているため、購入前に価格を確認したい"
      ],
      aroma:
        "ココアの甘く香ばしい香りが中心で、大豆の風味はかなり抑えられています。水で割ってもチョコ飲料に近い飲み口になり、プレーンが苦手な人でも取り組みやすい香り立ちです。",
      recommendFor: ["初めてのソイプロテインで味付きから始めたい人", "近所の店頭でも買える安心感が欲しい人", "知名度・ブランドの実績を重視する人"],
      image: "https://thumbnail.image.rakuten.co.jp/@0_mall/p-tano/cabinet/shohin600_03/666-4572.jpg?_ex=300x300",
      rakutenUrl: "https://a.r10.to/hgPrSd"
    }
  ];
  
  /* ============================================================
     計算ロジック
     ------------------------------------------------------------
     1gあたりの価格 = 価格(円) ÷ (内容量(g) × たんぱく質含有率(%) ÷ 100)
     例）3,000円・1,000g・含有率75% → 3000 ÷ 750 = 4.0円/g
     ============================================================ */
  export function calcProteinGrams(product) {
    return product.volumeG * (product.proteinPercent / 100);
  }
  
  export function calcPricePerGramProtein(product) {
    const proteinGrams = calcProteinGrams(product);
    if (!proteinGrams) return null;
    return product.price / proteinGrams;
  }
  
  // たんぱく質1gあたりの価格が安い順に並べ替え、順位(rank)を付与した配列を返す
  // （小数第2位までの値が同じ場合は、PRODUCTSの並び順を優先します）
  export function getRankedProducts() {
    return [...PRODUCTS]
      .map((p) => ({
        ...p,
        proteinGrams: calcProteinGrams(p),
        pricePerGramProtein: calcPricePerGramProtein(p)
      }))
      .sort((a, b) => {
        const diff =
          Math.round(a.pricePerGramProtein * 100) -
          Math.round(b.pricePerGramProtein * 100);
        return diff !== 0 ? diff : a.id - b.id;
      })
      .map((p, index) => ({ ...p, rank: index + 1 }));
  }
  
  export function getRankedProductById(id) {
    return getRankedProducts().find((p) => String(p.id) === String(id));
  }
  
  // 仮画像（画像を差し替えたい／取得できない場合のフォールバック）
  export function placeholderImage(label, bg) {
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>` +
      `<rect width='600' height='600' fill='${bg}'/>` +
      `<text x='300' y='288' font-family='sans-serif' font-size='40' fill='#ffffff' text-anchor='middle' font-weight='700'>${label}</text>` +
      `<text x='300' y='336' font-family='sans-serif' font-size='20' fill='#ffffffb0' text-anchor='middle'>仮画像（差し替え用）</text>` +
      `</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  
  export function getImage(p) {
    return p.image || placeholderImage(p.brand, p.color);
  }
  