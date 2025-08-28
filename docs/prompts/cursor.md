# Cursor 開発ガイド

## ディレクトリ構造

```
Pomodoro_Timer/
├── src/
│   ├── domain/                    # ドメイン層 - ビジネスロジックの中心
│   │   ├── entities/              # エンティティ - 識別子を持つオブジェクト
│   │   │   └── Timer.ts           # タイマーエンティティ
│   │   ├── value-objects/         # 値オブジェクト - 不変な値
│   │   │   └── Duration.ts        # 時間の値オブジェクト
│   │   ├── repositories/          # リポジトリインターフェース
│   │   └── services/              # ドメインサービス
│   │       └── TimerService.ts    # タイマー関連のビジネスロジック
│   ├── application/               # アプリケーション層 - ユースケース
│   │   ├── use-cases/             # ユースケース - アプリケーションの機能
│   │   └── dto/                   # データ転送オブジェクト
│   ├── infrastructure/            # インフラストラクチャ層 - 外部との接続
│   │   ├── repositories/          # リポジトリ実装
│   │   └── services/              # 外部サービス
│   ├── presentation/              # プレゼンテーション層 - UI
│   │   ├── components/            # Reactコンポーネント
│   │   │   ├── Timer/             # タイマー関連コンポーネント
│   │   │   │   ├── TimerDisplay.tsx
│   │   │   │   ├── TimerDisplay.css
│   │   │   │   ├── TimerControls.tsx
│   │   │   │   └── TimerControls.css
│   │   │   └── common/            # 共通コンポーネント
│   │   ├── hooks/                 # カスタムフック
│   │   │   └── useTimer.ts        # タイマー機能のカスタムフック
│   │   └── pages/                 # ページコンポーネント
│   │       ├── TimerPage.tsx
│   │       └── TimerPage.css
│   └── shared/                    # 共有ユーティリティ
│       ├── constants/             # 定数
│       │   └── timerConstants.ts  # タイマー関連の定数
│       ├── types/                 # 型定義
│       │   └── index.ts           # 共通の型定義
│       └── utils/                 # ユーティリティ関数
│           └── timeUtils.ts       # 時間関連のユーティリティ
├── docs/                          # ドキュメント
│   ├── prompts/                   # プロンプト管理
│   │   ├── cursor.md              # このファイル
│   │   ├── component-generation.md
│   │   ├── feature-implementation.md
│   │   └── bug-fix.md
│   └── architecture/              # アーキテクチャドキュメント
│       └── ddd-structure.md
├── public/                        # 静的ファイル
├── package.json                   # 依存関係
├── tsconfig.json                  # TypeScript設定
├── vite.config.ts                 # Vite設定
└── README.md                      # プロジェクト説明
```

## 技術スタック

### フロントエンド

-   **React 18** - UI ライブラリ
-   **TypeScript 5** - 型安全な開発
-   **Vite 7** - 高速な開発環境とビルドツール

### 開発ツール

-   **ESLint** - コード品質管理
-   **Prettier** - コードフォーマット
-   **Git** - バージョン管理

### アーキテクチャ

-   **DDD (Domain-Driven Design)** - ドメイン駆動設計
-   **Clean Architecture** - クリーンアーキテクチャ
-   **SOLID 原則** - 設計原則

## コーディング規約と DDD 開発標準

### 1. ファイル命名規則

-   **PascalCase**: コンポーネント、クラス、型定義
    -   `TimerDisplay.tsx`, `TimerService.ts`, `TimerState`
-   **camelCase**: 関数、変数、プロパティ
    -   `startTimer()`, `remainingTime`, `isRunning`
-   **kebab-case**: CSS ファイル、ディレクトリ
    -   `timer-display.css`, `component-generation.md`

### 2. インポート順序

```typescript
// 1. React関連
import React from "react";

// 2. 外部ライブラリ
import { useState, useEffect } from "react";

// 3. 内部モジュール（相対パス）
import { Timer } from "../../domain/entities/Timer";

// 4. 型定義（type import）
import type { TimerState } from "../../shared/types";

// 5. 定数・ユーティリティ
import { TIMER_STATES } from "../../shared/constants/timerConstants";

// 6. スタイル
import "./Component.css";
```

### 3. DDD 開発標準

#### ドメイン層 (Domain Layer)

-   **エンティティ**: 識別子を持つビジネスオブジェクト
-   **値オブジェクト**: 不変な値の表現
-   **ドメインサービス**: エンティティに属さないビジネスロジック
-   **リポジトリインターフェース**: データアクセスの抽象化

#### アプリケーション層 (Application Layer)

-   **ユースケース**: アプリケーションの機能単位
-   **DTO**: 層間のデータ転送オブジェクト

#### インフラストラクチャ層 (Infrastructure Layer)

-   **リポジトリ実装**: データアクセスの具体実装
-   **外部サービス**: API、通知、ストレージ等

#### プレゼンテーション層 (Presentation Layer)

-   **コンポーネント**: React UI コンポーネント
-   **フック**: カスタムフック
-   **ページ**: ページレベルのコンポーネント

### 4. TypeScript 規約

-   **型定義**: `interface`を優先、必要に応じて`type`
-   **型インポート**: `import type`を使用
-   **厳密な型チェック**: `strict: true`を有効化

### 5. React 規約

-   **関数コンポーネント**: クラスコンポーネントは使用しない
-   **カスタムフック**: ロジックの再利用
-   **Props 型定義**: 明示的な型定義
-   **状態管理**: useState, useEffect, useCallback を適切に使用

### 6. CSS 規約

-   **BEM 記法**: Block\_\_Element--Modifier
-   **モジュール化**: コンポーネント単位で CSS ファイル
-   **レスポンシブ**: モバイルファースト

### 7. コミット規約

```
feat: 新機能の追加
fix: バグ修正
style: コードフォーマット
refactor: リファクタリング
docs: ドキュメント更新
test: テスト追加
```

### 8. 依存関係の方向

```
Presentation → Application → Domain
Infrastructure → Domain
```

-   内側の層（Domain）は外側の層に依存しない
-   外側の層は内側の層に依存する

## 開発フロー

1. **要件分析**: ドメイン層から設計開始
2. **実装順序**: Domain → Application → Infrastructure → Presentation
3. **テスト**: 各層で単体テストを実装
4. **統合**: 層間の統合テスト
5. **デプロイ**: ビルド・デプロイ

## 注意事項

-   **型安全性**: TypeScript の型チェックを活用
-   **パフォーマンス**: React.memo, useMemo, useCallback を適切に使用
-   **アクセシビリティ**: aria-label, semantic HTML を意識
-   **セキュリティ**: XSS 対策、入力値検証
