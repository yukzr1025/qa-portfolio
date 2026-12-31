# qa-portfolio

テスト計画・テスト設計からPlaywrightによるE2E自動化まで、QAの一連の成果物をまとめたポートフォリオ

## 題材

[HOTEL PLANISPHERE](https://hotel-example-site.takeyaqa.dev/ja/)（テスト自動化の練習用に公開されているWebサイト）

## ディレクトリ構成

> 「作成予定」と書いたものは、まだリポジトリにありません。

```
qa-portfolio/
├── README.md                    # このファイル。ポートフォリオの概要と構成
├── docs/                        # 仕様・テスト設計のドキュメント
│   ├── templates/               # ドキュメントのテンプレート
│   │   ├── screen-spec.md       # 画面仕様書のテンプレート
│   │   └── suspected-issues.md  # 不具合疑惑リストのテンプレート
│   ├── screens/                 # 画面仕様書（画面ごとに1ファイル）
│   │   ├── SCR-01-login.md      # ログイン
│   │   └── images/              # 画面仕様書に貼るスクリーンショット（画面ごとのフォルダ）
│   ├── suspected-issues.md      # 不具合疑惑リスト
│   ├── test-plan.md             # テスト計画書（範囲・方針・環境・スケジュール）（作成予定）
│   └── test-viewpoints.md       # テスト観点表（画面・機能ごとの観点）（作成予定）
├── tests/                       # Playwright のE2Eテスト
│   ├── login.spec.ts            # ログイン：成功・失敗（作成予定）
│   └── reserve.spec.ts          # 宿泊予約（作成予定）
├── .github/
│   └── workflows/
│       └── playwright.yml       # push 時に GitHub Actions でテストを実行（作成予定）
├── playwright.config.ts         # Playwright の設定（作成予定）
├── package.json                 # 依存パッケージと実行スクリプト（作成予定）
└── .gitignore
```

## 成果物の流れ

1. **画面仕様書**（`docs/screens/`）：公式の仕様書がないため、今の画面の動きを正として仕様を書き起こす
   - 書き起こしの途中で見つけた不具合の疑いは、**不具合疑惑リスト**（`docs/suspected-issues.md`）に根拠つきで切り出す
2. **テスト計画書**（`docs/test-plan.md`）で、何をどこまでテストするかを決める
3. **テスト観点表**（`docs/test-viewpoints.md`）で、画面仕様書の項目ごとに確認すべき観点を洗い出す
4. 観点のうち、繰り返し確認したいものを **Playwright のテスト**（`tests/`）にする
5. **GitHub Actions**（`.github/workflows/`）で、push のたびに自動でテストを実行する
