# ClaudeCode SKILL配布ページ実装計画書

## 1. プロジェクト目的
ClaudeCodeの拡張機能（SKILL）をユーザーが簡単に発見し、ターミナルへのコピペだけで自身のローカル環境（~/.claude/）へ導入できるカタログサイトを構築する。

## 2. 技術スタック（推奨）
- Framework: Next.js (App Router)
- Styling: Tailwind CSS
- Icons: Lucide React
- Code Highlighting: react-syntax-highlighter または単純な code タグ
- Deployment: Vercel / Netlify / Cloudflare Pages

## 3. 主要機能
### A. SKILL一覧の表示
- 各SKILLの名称、バージョン、説明文をカード形式で表示。
- データソースは `src/data/skills.json` などの静的ファイルで管理し、追加を容易にする。

### B. インストールコマンドの提供
- 以下の形式のコマンドを生成し、1クリックでクリップボードにコピーできるボタンを設置する。
- コマンド例:
  `mkdir -p ~/.claude && curl -L [RAW_FILE_URL] -o ~/.claude/[SKILL_NAME].js`
- ユーザーが保存先を迷わないよう、パスを明示したUIにする。

### C. コードプレビュー
- SKILLの実装内容（JavaScript）をページ上で確認できるアコーディオンまたはモーダル。
- ユーザーが「何をインストールしようとしているか」を事前に確認できるようにし、信頼性を担保する。

## 4. データ構造 (Skills Data Schema)
```json
[
  {
    "id": "text-summarizer",
    "name": "Text Summarizer",
    "description": "長いテキストを要約するためのSKILLです。プロジェクトの概要把握に役立ちます。",
    "filename": "summarizer.js",
    "rawUrl": "[https://raw.githubusercontent.com/user/repo/main/skills/summarizer.js](https://raw.githubusercontent.com/user/repo/main/skills/summarizer.js)",
    "code": "// SKILL implementation code here..."
  }
]
```

## 5. 実装ステップ
1. プロジェクトの初期化: Next.js + Tailwind CSS の環境構築。
2. データ定義: 上記データ構造に基づいたサンプルSKILLデータの作成。
3. コンポーネント作成:
4. SkillCard: 名称、説明、コピーボタン、プレビューボタンを含む。
5. CopyButton: navigator.clipboard を使用したコマンドコピー機能。
6. CodeBlock: シンタックスハイライト済みのコード表示。
7. インストールコマンド生成ロジック: filename と rawUrl から curl コマンドを動的に生成する。
8. レイアウト調整: シンプルかつエンジニアフレンドリーなダークモード対応のデザイン。