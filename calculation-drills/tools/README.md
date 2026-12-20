# 教材生成・検証スクリプト

作業開始前に既存の処理を探す。開発の原則は [AGENTS.md](../AGENTS.md#6-スクリプト実装の管理) に従う。以下のコマンドは `calculation-drills/` で実行する。Node.js標準機能のみを使用する。

| スクリプト | 入力・役割 | 出力・実行方法 |
|---|---|---|
| [make_a1_bank.mjs](make_a1_bank.mjs) | A1の入門問題の生成規則、既存の固定JSON | a1_bank.jsonに追記：`node tools/make_a1_bank.mjs` |
| [make_a2_bank.mjs](make_a2_bank.mjs) | A2生成規則、作問・分類検証 | a2_bank.json：`node tools/make_a2_bank.mjs` |
| [make_a4_bank.mjs](make_a4_bank.mjs) | A4生成規則、作問・分類検証 | a4_bank.json：`node tools/make_a4_bank.mjs` |
| [make_a2_problem_list.mjs](make_a2_problem_list.mjs) | a2_bank.json、一覧に必要な検証 | A2_ALL_PROBLEMS.md：`node tools/make_a2_problem_list.mjs` |
| [make_a4_problem_list.mjs](make_a4_problem_list.mjs) | a4_bank.json | A4_ALL_PROBLEMS.md：`node tools/make_a4_problem_list.mjs` |
| [make_a135_problem_list.mjs](make_a135_problem_list.mjs) | A1/A3/A5の固定JSONとテンプレート、分類・正答・変形の検証 | 各PROBLEM_BANK_DRAFT.md：`node tools/make_a135_problem_list.mjs`（技能指定も可） |
| [make_sf_bank.mjs](make_sf_bank.mjs) | SFの固定候補・精度表現の検証 | SF問題バンク：`node tools/make_sf_bank.mjs` |

## 小さな共通部品

| 部品 | 役割・利用先 |
|---|---|
| [bank_io.mjs](lib/bank_io.mjs) | JSON読み込み、ID重複検査、一覧の書き出し。A2・A4・A1/A3/A5の一覧生成で使用 |
| [exact_expression.mjs](lib/exact_expression.mjs) | 数値式ノードの有理数演算とLaTeX表示。A1/A3/A5の検算・一覧生成で使用 |
| [additive_terms.mjs](lib/additive_terms.mjs) | 加減算の項位置と符号の抽出。A1の和差を含む分子・A3/A5の検証で使用 |
| [validate_a1_focus.mjs](lib/validate_a1_focus.mjs) | A1の因子数・約分位置・操作・表記・符号分類の検証 |
| [validate_additive_focus.mjs](lib/validate_additive_focus.mjs) | A3/A5の項数・位置・和差・相殺関係・表記・符号の検証 |

個別教材の再生成・選択プランは [問題バンクREADME](../problems/README.md) および [各教材のREADME](../README.md) も参照する。この表は共通部品および主なバンク生成処理の入口であり、全ての個別教材スクリプトの網羅一覧ではない。既存処理を共通化した場合は、利用している技能の一覧や検証結果が意図せず変わっていないか確認する。


## A1の入門問題を増やす

```sh
node tools/make_a1_bank.mjs
node tools/make_a135_problem_list.mjs A1
```

作問スクリプトは [A1の生成規則](../problems/A1_PROBLEM_BANK_DRAFT.md#入門問題の生成規則と検証) に沿って、各規則の目標数まで [a1_bank.json](../problems/a1_bank.json) に追記する。同じ条件で再実行しても件数やIDは変わらない。`--group B --per-pattern 4` のように指定すると、B群の各規則を合計4問まで補う。候補が不足した場合や、IDの連番上限に達した場合は、ファイルを書き換える前に終了する。2行目で全問を検算し、GitHubで読むための一覧を再生成する。
