# LET トピック集

LET（言語交換サークル）の各回で使うお題をスマホで表示するシンプルな Web アプリです。

## 運用方法

### お題を追加したいとき

`src/data/topics.ts` の `topics` 配列に新しい要素を追加します。

- お題本文（`title`）が日本語なら `lang: 'ja'`、英語なら `lang: 'en'` を設定します。
- `keywords` も同じ言語で用意します。
- `id` は言語プレフィックス付きの連番にします（`ja-004` / `en-004` など）。

**例（日本語のお題を追加）:**

```ts
{
  id: 'ja-004',
  lang: 'ja',
  title: '好きな季節はいつ？',
  keywords: ['理由', 'その季節にすること', '思い出', '苦手な季節は？'],
},
```

### お題を削除したいとき

`src/data/topics.ts` の `topics` 配列から該当する要素を削除します。

### 変更を本番に反映する

```bash
git add src/data/topics.ts
git commit -m "update topics"
git push
```

`git push` すると Vercel が自動でデプロイし、本番に反映されます。

## ローカル確認

```bash
npm install
npm run dev
```

## 本番ビルド

```bash
npm run build
```

ビルド成果物は `dist/` に出力されます。Vercel はこれを自動で検知してデプロイします。
