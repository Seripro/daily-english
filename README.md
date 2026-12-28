# DailyEnglish

## 概要

毎朝 LINE に英語のニュースを配信し、日常生活の中で自然と英語を読む習慣を作るサービスです。
Global Voices の RSS から取得した英語ニュースを Workers AI で約 100 words・TOEIC 600〜800 点レベルの英文にリライトし、Cloudflare D1 に保存したうえで毎朝 LINE へ配信します。

## アーキテクチャ

![DailyEnglish Architecture](./docs/architecture.png)

## 技術スタック

- TypeScript
- Hono
- Cloudflare Workers
- Cloudflare Cron Triggers
- Cloudflare Workers AI（`@cf/google/gemma-4-26b-a4b-it`）
- Cloudflare D1
- Drizzle ORM
- LINE Messaging API
- Global Voices RSS
