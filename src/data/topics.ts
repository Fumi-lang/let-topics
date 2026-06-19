export type Topic = {
  id: string;
  lang: 'ja' | 'en';
  title: string;
  keywords: string[];
};

export const topics: Topic[] = [
  // --- 日本語のお題（lang: 'ja'）---
  {
    id: 'ja-001',
    lang: 'ja',
    title: 'テスト派 vs レポート派',
    keywords: ['どちらが得意？', '理由は？', 'それぞれのメリット・デメリット', 'どちらが公平な評価だと思う？'],
  },
  {
    id: 'ja-002',
    lang: 'ja',
    title: '一生Wi-Fiなし vs 一生エアコンなし',
    keywords: ['どちらを選ぶ？', '日常生活への影響', '代わりの手段はある？', '季節や生活スタイルは関係する？'],
  },
  {
    id: 'ja-003',
    lang: 'ja',
    title: '一人旅 vs グループ旅行',
    keywords: ['それぞれの良さ', '一人旅で困ること', 'グループで困ること', '旅の目的によって変わる？'],
  },
  {
    id: 'ja-004',
    lang: 'ja',
    title: '過去に行く vs 未来に行く',
    keywords: ['どちらを選ぶ？', 'いつの時代に行きたい？', '何をしたい？', '戻ってこられる？'],
  },
  {
    id: 'ja-005',
    lang: 'ja',
    title: '計画して行動する vs 行き当たりばったり',
    keywords: ['自分はどちらのタイプ？', '計画のメリット・デメリット', '予想外の出来事への対応', '旅行・仕事・日常で違う？'],
  },
  {
    id: 'ja-006',
    lang: 'ja',
    title: '新しいことにチャレンジする vs 変わらないことをする',
    keywords: ['安定 vs 刺激', '失敗したらどうする？', '年齢によって変わる？', '具体的な経験は？'],
  },
  {
    id: 'ja-007',
    lang: 'ja',
    title: 'ピザにパイナップルをのせる vs のせない',
    keywords: ['甘いものと塩辛いものの組み合わせ', '食べたことある？', '他に意外な組み合わせは？', '友達と意見が分かれた経験'],
  },
  {
    id: 'ja-008',
    lang: 'ja',
    title: '100万円を今もらう vs 10年後に1000万円もらう',
    keywords: ['どちらを選ぶ？', 'お金の使い道', '将来への信頼・不安', '投資や貯蓄の考え方'],
  },
  {
    id: 'ja-009',
    lang: 'ja',
    title: '一生夏 vs 一生冬',
    keywords: ['好きな季節は？', '夏・冬それぞれの楽しみ', '体や健康への影響', '住みたい場所は変わる？'],
  },
  {
    id: 'ja-010',
    lang: 'ja',
    title: '透明人間になれる vs 人の心が読める',
    keywords: ['どちらを選ぶ？', '何に使いたい？', 'プライバシーや倫理の問題', '怖いと思う場面は？'],
  },
  {
    id: 'ja-011',
    lang: 'ja',
    title: '1日だけ有名人になる vs 1日だけ大富豪になる',
    keywords: ['どちらを選ぶ？', '有名人なら何をする？', '大富豪なら何を買う・する？', '1日では何が変えられる？'],
  },
  {
    id: 'ja-012',
    lang: 'ja',
    title: '無人島に持って行くなら スマホ vs ナイフ',
    keywords: ['どちらを選ぶ？', 'スマホで何ができる？', 'ナイフで何ができる？', '他に持って行きたいものは？'],
  },
  {
    id: 'ja-013',
    lang: 'ja',
    title: '一生英語だけ話す vs 一生日本語だけ話す',
    keywords: ['どちらを選ぶ？', '日常生活への影響', 'アイデンティティと言語', '仕事やチャンスはどう変わる？'],
  },

  // --- 英語のお題（lang: 'en'）---
  {
    id: 'en-001',
    lang: 'en',
    title: 'Living abroad your entire life vs living in your home country',
    keywords: ['which would you choose?', 'pros and cons of each', 'culture shock and adaptation', 'what would you miss most?'],
  },
  {
    id: 'en-002',
    lang: 'en',
    title: 'Eating out vs cooking yourself',
    keywords: ['which do you prefer?', 'cost and convenience', 'health and nutrition', 'how often do you cook?'],
  },
  {
    id: 'en-003',
    lang: 'en',
    title: 'Which season is the best?',
    keywords: ['your favorite season', 'what do you do in that season?', 'weather preferences', 'seasonal events or food'],
  },
  {
    id: 'en-004',
    lang: 'en',
    title: 'Is it better to travel to the same place or a new one?',
    keywords: ['comfort vs discovery', 'a place you would revisit', 'surprises of new destinations', 'what makes a trip memorable?'],
  },
  {
    id: 'en-005',
    lang: 'en',
    title: 'Countryside vs city',
    keywords: ['where would you rather live?', 'lifestyle differences', 'pros and cons of each', 'where did you grow up?'],
  },
  {
    id: 'en-006',
    lang: 'en',
    title: 'Which country will win the FIFA World Cup?',
    keywords: ['your prediction and why', 'favorite team or player', 'do you watch soccer?', 'memorable World Cup moments'],
  },
  {
    id: 'en-007',
    lang: 'en',
    title: 'Pineapple on pizza vs no pineapple on pizza',
    keywords: ['which side are you on?', 'sweet and savory combinations', 'have you tried it?', 'other unusual toppings you like'],
  },
  {
    id: 'en-008',
    lang: 'en',
    title: 'Ability to fly or ability to teleport?',
    keywords: ['which would you choose?', 'how would you use it daily?', 'limitations or rules', 'what would change in your life?'],
  },
  {
    id: 'en-009',
    lang: 'en',
    title: 'Living in the Star Wars universe vs the Harry Potter universe',
    keywords: ['which would you choose?', 'which character would you be?', 'what appeals to you about each?', 'dangers in each world'],
  },
  {
    id: 'en-010',
    lang: 'en',
    title: 'Japanese food vs Korean food',
    keywords: ['which do you prefer?', 'favorite dishes from each', 'similarities and differences', 'have you cooked either at home?'],
  },
];
