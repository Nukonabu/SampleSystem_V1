## バックエンド立ち上げ
```
// Nest.jsのグローバルインストール
npm install -g @nestjs/cli

// プロジェクトの作成
nest new [名前]

```

## フロントエンド立ち上げ
```
// プロジェクト立ち上げ
npm create vite@latest

// 
npm install tailwindcss @tailwindcss/vite

// src/index.css
// 以下に変更する
@import "tailwindcss";

// tsconfig.json
// を以下に変更
{
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.node.json"
    }
  ],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}

// tsconfig.app.json
// に以下を導入
{
  "compilerOptions": {
    // ...
    "baseUrl": ".",
    "paths": {
      "@/*": [
        "./src/*"
      ]
    }
    // ...
  }
}

// typescriptを導入
npm install -D @types/node

// vite.config.ts
// に以下を導入
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
 
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})

// ?
npx shadcn@latest init

```