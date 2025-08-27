# DDD 構造の説明

## ディレクトリ構造

```
src/
├── domain/                    # ドメイン層 - ビジネスロジックの中心
│   ├── entities/              # エンティティ - 識別子を持つオブジェクト
│   ├── value-objects/         # 値オブジェクト - 不変な値
│   ├── repositories/          # リポジトリインターフェース
│   └── services/              # ドメインサービス
├── application/               # アプリケーション層 - ユースケース
│   ├── use-cases/             # ユースケース - アプリケーションの機能
│   └── dto/                   # データ転送オブジェクト
├── infrastructure/            # インフラストラクチャ層 - 外部との接続
│   ├── repositories/          # リポジトリ実装
│   └── services/              # 外部サービス
├── presentation/              # プレゼンテーション層 - UI
│   ├── components/            # Reactコンポーネント
│   ├── hooks/                 # カスタムフック
│   └── pages/                 # ページコンポーネント
└── shared/                    # 共有ユーティリティ
    ├── constants/             # 定数
    ├── types/                 # 型定義
    └── utils/                 # ユーティリティ関数
```

## 各層の責任

### Domain Layer (ドメイン層)

-   ビジネスルールとロジックを含む
-   外部依存を持たない
-   純粋なビジネスロジック

### Application Layer (アプリケーション層)

-   ユースケースを実装
-   ドメイン層とインフラ層を調整
-   トランザクション管理

### Infrastructure Layer (インフラストラクチャ層)

-   外部サービスとの接続
-   データベース操作
-   API 呼び出し

### Presentation Layer (プレゼンテーション層)

-   UI コンポーネント
-   ユーザーインタラクション
-   状態管理

## 依存関係の方向

```
Presentation → Application → Domain
Infrastructure → Domain
```

-   内側の層（Domain）は外側の層に依存しない
-   外側の層は内側の層に依存する
-   依存関係は内側に向かう
