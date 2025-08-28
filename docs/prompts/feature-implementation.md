# 機能実装プロンプト

> **重要**: このプロンプトを使用する前に、必ず `docs/prompts/cursor.md` を確認してください。
> ディレクトリ構造、技術スタック、コーディング規約を理解してから実装を開始してください。

## 実装対象

-   機能名: [名前]
-   優先度: [高/中/低]

## 技術要件

-   使用する層: [domain/application/infrastructure/presentation]
-   依存関係: [他のコンポーネント/サービス]
-   テスト要件: [単体/統合]

## 期待する出力

-   実装ファイル
-   型定義
-   テストファイル

## 使用例

```
## 実装対象
- 機能名: タイマー開始機能
- 優先度: 高

## 技術要件
- 使用する層: application/use-cases
- 依存関係: TimerService, TimerRepository
- テスト要件: 単体

## 期待する出力
- StartTimerUseCase.ts
- StartTimerUseCase.test.ts
- 関連する型定義
```
