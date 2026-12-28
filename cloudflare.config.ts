import { bindings, defineConfig, triggers } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "daily-english",
    compatibilityDate: "2026-12-17",
    entrypoint,
    env: {
      // Declare bindings here with `import { bindings, defineConfig } from 'cf/config'`.
      // No options are needed for local development:
      // MY_KV: bindings.kv(),
      DB: bindings.d1(),
      // MY_BUCKET: bindings.r2(),
      // MY_VAR: bindings.text('my-variable'),
      AI: bindings.ai({ dev: { remote: true } }),
      LINE_CHANNEL_ACCESS_TOKEN: bindings.secret(),
    },
    // cloudflare.config.ts
    triggers: [
      triggers.scheduled({ schedule: "55 23 * * *" }), // JST 8:55 保存
      triggers.scheduled({ schedule: "0 0 * * *" }), // JST 9:00 送信
    ],
  },
});
