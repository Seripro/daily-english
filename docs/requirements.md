# **DailyEnglish 要件定義書**

## **1. サービス概要**

毎朝LINEに英語のニュースを配信し、日常生活の中で自然と英語を読む習慣を作るサービス。

SmartNewsなどとの差別化として、自分からアプリを開かなくても、受動的に英語に触れられることを重視する。

## **2. 基本要件**

| 項目         | 仕様                             |
| ------------ | -------------------------------- |
| サービス名   | DailyEnglish                     |
| 想定ユーザー | まず自分で利用し、その後一般公開 |
| 利用料金     | 完全無料                         |
| 利用人数     | 上限あり                         |
| 上限到達時   | 新規登録を停止                   |
| 提供方法     | LINE公式アカウント               |
| 配信頻度     | 1日1回                           |
| 配信時間     | 毎朝8時（JST）                   |
| 配信内容     | 全ユーザー共通                   |
| ユーザー設定 | なし                             |

## **3. コンテンツ要件**

| 項目             | 仕様                                       |
| ---------------- | ------------------------------------------ |
| 文章量           | 約100 words                                |
| 難易度           | TOEIC 600〜800点程度                       |
| ジャンル         | 科学・経済・IT・社会・雑学など幅広く       |
| ニュース取得方法 | RSS・公式発表                              |
| ニュース選定方法 | ランダム選択                               |
| 選定件数         | 1日1件                                     |
| 英文生成方法     | ニュースの事実をもとにAIで独自の英文を生成 |
| 出典             | 元のニュース記事・公式発表のURLを添付      |
| 日本語訳         | なし                                       |
| 単語解説         | なし                                       |
| 読解問題         | なし                                       |

## **4. 機能要件**

| ID   | 機能         | 仕様                                  |
| ---- | ------------ | ------------------------------------- |
| F-01 | ユーザー登録 | LINE公式アカウントの友達追加          |
| F-02 | 初回配信     | 友達追加時に当日の英文を即時送信      |
| F-03 | ニュース取得 | RSS・公式発表からニュースを取得       |
| F-04 | ニュース選定 | 取得したニュースからランダムに1件選択 |
| F-05 | 英文生成     | ニュースをもとにAIで英文を生成        |
| F-06 | 定期配信     | 毎朝8時に共通の英文を配信             |
| F-07 | 配信停止     | LINE公式アカウントをブロック          |
| F-08 | 人数制限     | 上限到達時に新規登録を停止            |
| F-09 | 履歴閲覧     | LINEのトーク履歴を利用                |

## **5. 配信イメージ**

**DailyEnglish**

今日 8:00

**📰 DailyEnglish #001**

**The Future of Solar Energy**

Solar energy is becoming an important part of the global energy supply. As technology improves, solar panels are becoming more efficient and affordable. Many countries are investing in renewable energy to reduce their dependence on fossil fuels. However, storing electricity remains a challenge because solar panels cannot generate power at night. Scientists are developing new battery technologies to solve this problem. These improvements could make renewable energy more reliable and accessible. In the future, solar energy may play an even greater role in powering homes, businesses, and public transportation around the world.

Source: ニュース記事のURL

※配信イメージ用のサンプル英文。

## **6. システム構成**

## **7. 技術スタック（暫定）**

| 用途           | 技術                     |
| -------------- | ------------------------ |
| 言語           | TypeScript               |
| バックエンド   | Hono                     |
| 実行環境       | Cloudflare Workers       |
| データベース   | Cloudflare D1            |
| ORM            | Drizzle ORM              |
| 定期実行       | Cloudflare Cron Triggers |
| メッセージ配信 | LINE Messaging API       |
| 生成AI         | Cloudflare Workers AI    |
| ニュース取得   | RSS（Global Voices）     |

## **8. 異常時の挙動**

| 状況               | 対応                   |
| ------------------ | ---------------------- |
| ニュース取得失敗   | その日の配信をスキップ |
| 英文生成失敗       | その日の配信をスキップ |
| LINE配信失敗       | その日の配信をスキップ |
| 利用人数の上限到達 | 新規登録を停止         |

## **9. 実装対象外**

- Webアプリ・スマートフォンアプリ
- ログイン・認証画面
- ユーザー設定
- パーソナライズ
- 日本語訳
- 単語解説・単語帳
- 読解問題
- 音声読み上げ
- 学習記録
- お気に入り
- 過去の英文一覧画面
- 有料プラン

## **10. 未確定事項**

| 項目                                 | 決定時期               |
| ------------------------------------ | ---------------------- |
| ニュースの鮮度                       | 実装設計時             |
| 生成AIモデル（Workers AI）           | 実装設計時             |
| 利用人数の上限・登録制限方法         | LINEの仕様・料金調査後 |
| 当日の英文が存在しない場合の初回配信 | 実装設計時             |
| API・Webhook設計                     | 実装設計時             |
| ディレクトリ構成                     | 実装設計時             |

## **11. テーブル定義**

### **message テーブル**

| カラム名   | 型      | 制約             | 説明                         |
| ---------- | ------- | ---------------- | ---------------------------- |
| id         | INTEGER | PK, NOT NULL     | 配信ID（自動採番・配信番号） |
| date       | TEXT    | UNIQUE, NOT NULL | 配信日（`YYYY-MM-DD` / JST） |
| title      | TEXT    | NOT NULL         | 英文タイトル                 |
| content    | TEXT    | NOT NULL         | 英文本文                     |
| source_url | TEXT    | UNIQUE, NOT NULL | 元記事・公式発表のURL        |

## **12. 決定事項（技術・運用）**

- **ニュース取得元**：Global Voices RSS（`https://globalvoices.org/feed/`）
  - ライセンスは **CC BY**（出典明記により改変・再配布可）。
  - 配信時は `Source:` に `Global Voices` と元記事URL（可能なら著者名 `<dc:creator>` も）を記載する。
  - `<content:encoded>` に本文が含まれるためスクレイピングは行わない。HTMLタグ・画像キャプションを除去し、HTMLエンティティをデコードしたうえで、先頭 1,500〜2,500文字程度を Workers AI に渡す。
- **定期配信フロー**：Cloudflare Cron Triggers で毎朝 8:00 JST（`0 23 * * *` UTC）に実行。
  - `RSS取得 → 未配信記事のランダム選定 → Workers AIで英文生成 → D1保存 → LINE送信` の順で処理する。
- **重複防止**：`message` テーブルの `date` と `source_url` に `UNIQUE` 制約を付ける。
