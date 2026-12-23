# 計算の工夫・精度表現・次元・自己点検を育てる学習教材

**計算の目的と対象を理解し、計算前に手順を見通し、適切な方法を自ら選び、途中や結果の妥当性を確かめる力**を育てる教材プロジェクトです。主な対象は、四則演算などを既習とする15〜16歳の学習者です。

> **開発・試作段階です。** 現在の学習領域・技能分類は暫定的で、今後の拡張や試用による改善を想定しています。進捗は[開発計画](design/ROADMAP.md)をご覧ください。

## 目指す学び

| 能力 | 学習者に身につけてほしいこと |
|---|---|
| 認識・理解 | 数や式の構造、数値表記や物理量の意味を読み取る |
| 見通し・判断・選択 | 式全体と計算の目的を踏まえて方法や結果の表現を選ぶ |
| 正確・適切な実行 | 条件を守って選んだ方法を正しく実行する |
| 自己点検・修正 | 答え合わせ前に違和感に気づき、必要な検証・修正をする |

最終目標は、教材内での正答にとどまらず、**通常の数学・物理の問題で指示されなくても自発的に活用できること**です。教育理念の正本は [CONCEPT.md](design/CONCEPT.md) です。

## 現在扱う技能

| 系列 | 主な学習内容 |
|---|---|
| **[N：数の構造認識](design/NUMBER_STRUCTURE.md)** | 倍数・因数、素数・合成数、素因数分解、平方因子、目的に応じた分解など |
| **[A：計算順序・演算の整理](design/SKILLS.md#a計算順序演算の整理5)** | 順序・結合法則、約分、共通因子、項の相殺など |
| **[B：代数的な式の変形](design/SKILLS.md#b代数的な式の変形4)** | 同類項、因数分解、文字式の整理など |
| **[C：数値表現](design/SKILLS.md#c数値表現5)** | 小数と分数、10のべき乗、計算に有利な表現、近似の扱いなど |
| **[R：平方根](design/SKILLS.md#r平方根8)** | 根号の整理、共役・有理化、符号、概算など |
| **[SF：有効数字・精度表現](design/SIGNIFICANT_FIGURES.md)** | 数値の桁に含まれる情報、演算に応じた精度、丸め、厳密な定数と測定値の区別など |
| **[DIM：文字式の次元・次元解析](design/DIMENSIONAL_ANALYSIS.md)** | 次元の計算、式の整合性、誤答発見、未知量・公式の推定など |

系列は技能を整理するためのものであり、必須の学習順序ではありません。技能ID・関連技能の詳細は[技能の分類](design/SKILLS.md)を参照してください。

## 学び方と教材形態

**自ら発見し、有用性を体験すること**を大切にします。学習者は実践的な問題から入り、必要な基礎技能に戻って再挑戦できます。理解済みの技能を一律に反復させず、配置や表記が変わっても自ら方法を選び、点検できることを目指します。

教材形態は学習目的に応じて選びます。印刷用ドリルでは途中式を書いて試行錯誤する学習を、CBT/CBDでは短い練習・即時フィードバック・適応的な診断と出題を重視します。具体的な設計は [DESIGN](design/DESIGN.md) と [ASSESSMENT](design/ASSESSMENT.md) を参照してください。

## 学校での利用と学習記録

**利用は自主的なものとし、学校の成績評価には使用しません。** 個人別学習記録は本人のための情報とし、学校・教員が取得・保有する機能は設けません。

将来のCBDはアカウント不要・本人の端末内での記録管理を基本とする構想です。まだ実装済みではありません。アプリの仕様・構想は [CBD_APP](design/CBD_APP.md) を参照してください。

[逐次約分ドリル・単独ゲーム](games/fraction-reduction/README.md)は、分数の共通因子を見つける練習から、積・商の事前約分へつなぐ教材として設計中です。

## 設計文書の案内

| 文書 | 役割 |
|---|---|
| **[CONCEPT](design/CONCEPT.md)** | 教育理念・到達目標（設計全体の判断基準） |
| [SKILLS](design/SKILLS.md) | 技能の体系・分類 |
| [DESIGN](design/DESIGN.md) | 教材・問題資産・学習経路の共通設計 |
| [CBD_APP](design/CBD_APP.md) | CBD・アプリの機能・操作・技術・学習記録 |
| [ASSESSMENT](design/ASSESSMENT.md) | 評価・診断・習得判定 |
| [ROADMAP](design/ROADMAP.md) | 開発の優先順位・進捗・公開計画 |
| [REFERENCES](design/REFERENCES.md) | 関連研究と教材への示唆 |

## 個別の教材・問題バンク

| 領域 | 詳細設計・問題バンク | 教材・試作 |
|---|---|---|
| 積・商の約分（A1） | [問題バンク・生成規則](problems/A1_PROBLEM_BANK_DRAFT.md) | [式の圧縮パズル](app/README.md) |
| 計算順序の工夫（A2） | [設計](design/A2_MULTIPLICATION_ORDER.md)／[問題バンク](problems/README.md) | [印刷用教材](printable/README.md)・[式の圧縮パズル](app/README.md) |
| 加減算の順序（A3） | [問題バンク案](problems/A3_PROBLEM_BANK_DRAFT.md) | 問題バンク案 |
| 共通因子をくくる計算（A4） | [設計](design/A4_COMMON_FACTOR.md)／[問題バンク](problems/README_A4.md) | [印刷用教材](printable/A4_README.md)・[式の圧縮パズル](app/README.md) |
| 項の相殺（A5） | [問題バンク案](problems/A5_PROBLEM_BANK_DRAFT.md) | 問題バンク案 |
| 文字式の整理（B1・B2） | [同類項](problems/B1_PROBLEM_BANK_DRAFT.md)／[共通因子](problems/B2_PROBLEM_BANK_DRAFT.md) | 問題バンク案 |
| 三角関数の式変形（分類検討中） | [設計](design/TRIGONOMETRIC_TRANSFORMATIONS.md)／[問題バンク案](problems/TRIGONOMETRIC_PROBLEM_BANK_DRAFT.md) | [式の圧縮パズル](app/README.md) |
| 有効数字（SF） | [技能・CBD設計](design/SIGNIFICANT_FIGURES.md)／[初期問題バンク](problems/README_SF.md) | CBDは構想・設計段階 |
| 次元解析（DIM） | [技能設計](design/DIMENSIONAL_ANALYSIS.md) | 紙・CBDの設計 |
| 数の構造認識（N） | [技能設計](design/NUMBER_STRUCTURE.md) | 診断・補習教材の設計 |

開発エージェント向けの作業指示は [AGENTS.md](AGENTS.md) を参照してください。

---

本教材は [physics-teaching-tools](../) の一部として、他の教材モジュールとは独立に開発しています。
