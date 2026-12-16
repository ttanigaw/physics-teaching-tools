# 三角関数の式変形・展開 — 初期問題バンク案

状態：暫定 v0.1。**11群68問（基本・補習・発展の10群各6問＋対照・混合・応用8問）**。紙とスマホ・PC向けCBDの試作で使う候補。全員が全問を解く必要はなく、正式な認定用の問題群でもない。

関連：[三角関数の詳細設計](../design/TRIGONOMETRIC_TRANSFORMATIONS.md)／[技能分類](../design/SKILLS.md)／[共通設計](../design/DESIGN.md)／[評価](../design/ASSESSMENT.md)／[B1](B1_PROBLEM_BANK_DRAFT.md)／[B2](B2_PROBLEM_BANK_DRAFT.md)。

## 学習目標と分類

公式を思い出す練習、使える箇所を自力で探す練習、目的に合う変形の選択を区別する。式を短くすること自体ではなく、後の計算を楽にすることを目指す。展開が有利な場面も、逆にくくる方が有利な場面も扱う。初期は正弦・余弦・正接の相互関係と平方和を優先し、代数的な展開は必要に応じた補習、倍角・加法定理は既習者向けの発展とする。

| 仮分類 | 内容 | 問題数 | 優先度 |
|---|---|---:|---|
| [TR-Q](#tr-q) | 正弦と余弦の商を正接にする | 6 | 初期・最優先 |
| [TR-P](#tr-p) | 正接と正弦・余弦の積・商を整理する | 6 | 初期・最優先 |
| [TR-S](#tr-s) | 平方和を1にする | 6 | 初期・最優先 |
| [TR-D](#tr-d) | 平方和の恒等式を移項した形に使う | 6 | 初期 |
| [TR-F](#tr-f) | 共通因子をくくって平方和を使う | 6 | 初期・圧縮パズル向け |
| [TR-C](#tr-c) | 分数・約分と組み合わせて整理する | 6 | 初期・圧縮パズル向け |
| [TR-E](#tr-e) | 分配法則で展開する | 6 | 基礎補習・必要時 |
| [TR-H](#tr-h) | 積・二乗を展開する | 6 | 基礎補習・必要時 |
| [TR-J](#tr-j) | 倍角の関係を両方向に使う | 6 | 発展・公式既習時 |
| [TR-K](#tr-k) | 加法定理で展開・圧縮する | 6 | 発展・公式既習時 |
| [TR-M](#tr-m) | 対照・混合・物理への転移 | 8 | 初期から一部混在 |
| 合計 | | 68 | |

各行のTR-Q-01等は試作用の仮IDであり、新系列・正式な技能IDではない。末尾2桁はこの草案の例の識別に使う。詳細分類を決める際は、公式の種類・利用方向、引数、係数、配置、分子分母・括弧等の文脈、複合操作を独立した軸として検討する。既存の技能IDは維持する。

角度は実数（度数を明示した場合を除き弧度法）、文字係数は実数とする。条件欄の「—」は追加の制約がないことを表す。代表解は元の式が定義される範囲で成立する。同値な別解も認めるが、目的に合う表現かどうかは別に評価する。例えば展開指定では積の括弧を除くことが目的であり、簡略化を目的とした問題で不必要な展開を求めるわけではない。

本表は教員・開発者用であり、公式別の見出しや解説・ねらいをそのまま学生に提示するものではない。発見・チャレンジでは分類を伏せ、条件・必要な既知事項と問題だけを示す。特定の公式を知っているか調べるときは、公式を直接問う補助問題を別に用いる。

<a id="tr-q"></a>

## TR-Q：正弦と余弦の商を正接にする

優先度：初期・最優先。主な着眼点：商の認識と置き換え。

出題例：式を簡単にする。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-Q-01 | $\frac{\sin \theta}{\cos \theta}$ | $\tan \theta$ | $\cos \theta\ne0$ | 基本形。分母が非零。 |
| TR-Q-02 | $\frac{\sin \alpha}{\cos \alpha}$ | $\tan \alpha$ | $\cos \alpha\ne0$ | 文字が変わっても同じ関係。 |
| TR-Q-03 | $\frac{\sin 2\,\theta}{\cos 2\,\theta}$ | $\tan 2\,\theta$ | $\cos 2\,\theta\ne0$ | 引数全体が同じであることを確認する。 |
| TR-Q-04 | $\frac{3\,\sin \theta}{\cos \theta}$ | $3\,\tan \theta$ | $\cos \theta\ne0$ | 係数3を残して商をまとめる。 |
| TR-Q-05 | $\frac{\sin \beta}{2\,\cos \beta}$ | $\frac{\tan \beta}{2}$ | $\cos \beta\ne0$ | 分母の係数2を残す。 |
| TR-Q-06 | $\frac{-\sin 3\,\theta}{\cos 3\,\theta}$ | $-\tan 3\,\theta$ | $\cos 3\,\theta\ne0$ | 負号を保持する。 |

<a id="tr-p"></a>

## TR-P：正接と正弦・余弦の積・商を整理する

優先度：初期・最優先。主な着眼点：相互関係の逆利用。

出題例：式を簡単にする。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-P-01 | $\tan \theta\,\cos \theta$ | $\sin \theta$ | $\cos \theta\ne0$ | 正接を商に戻せば約分できる。 |
| TR-P-02 | $\cos \alpha\,\tan \alpha$ | $\sin \alpha$ | $\cos \alpha\ne0$ | 積の順序を変えて出題する。 |
| TR-P-03 | $4\,\cos \beta\,\tan \beta$ | $4\,\sin \beta$ | $\cos \beta\ne0$ | 係数を残す。 |
| TR-P-04 | $\frac{\sin \theta}{\tan \theta}$ | $\cos \theta$ | $\sin \theta\ne0$、$\cos \theta\ne0$ | 正接を分母に持つ元の式は正弦・余弦ともに非零。 |
| TR-P-05 | $\frac{\tan \alpha}{\sin \alpha}$ | $\frac{1}{\cos \alpha}$ | $\sin \alpha\ne0$、$\cos \alpha\ne0$ | 逆数の形まで整理する。 |
| TR-P-06 | $\tan^{2} \theta\,\cos^{2} \theta$ | $\sin^{2} \theta$ | $\cos \theta\ne0$ | 平方された積にも同じ関係を使う。 |

<a id="tr-s"></a>

## TR-S：平方和を1にする

優先度：初期・最優先。主な着眼点：同じ引数を持つ平方和の認識。

出題例：式を簡単にする。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-S-01 | $\sin^{2} \theta+\cos^{2} \theta$ | $1$ | — | 基本形。 |
| TR-S-02 | $\cos^{2} \alpha+\sin^{2} \alpha$ | $1$ | — | 順序が逆でも成立。 |
| TR-S-03 | $\sin^{2} 2\,\theta+\cos^{2} 2\,\theta$ | $1$ | — | 同じ引数2θを一まとまりと見る。 |
| TR-S-04 | $\sin^{2} \theta+7+\cos^{2} \theta$ | $8$ | — | 離れた項から平方和を見つける。 |
| TR-S-05 | $9-\left(\cos^{2} \beta+\sin^{2} \beta\right)$ | $8$ | — | 括弧の中を先に整理する。 |
| TR-S-06 | $\sin^{2} \theta+\cos^{2} \theta+\sin^{2} \alpha+\cos^{2} \alpha$ | $2$ | — | 引数ごとに2組を見つける。 |

<a id="tr-d"></a>

## TR-D：平方和の恒等式を移項した形に使う

優先度：初期。主な着眼点：差・正接平方の関係。

出題例：式を簡単にする。D-05・06は正接を含む平方の関係を既習の場合に扱う。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-D-01 | $1-\sin^{2} \theta$ | $\cos^{2} \theta$ | — | 平方和の関係を差に使う。 |
| TR-D-02 | $1-\cos^{2} \alpha$ | $\sin^{2} \alpha$ | — | 正弦と余弦を入れ替える。 |
| TR-D-03 | $\sin^{2} \beta-1$ | $-\cos^{2} \beta$ | — | 負号を落とさない。 |
| TR-D-04 | $\cos^{2} 2\,\theta-1$ | $-\sin^{2} 2\,\theta$ | — | 引数と負号を同時に確認する。 |
| TR-D-05 | $1+\tan^{2} \theta$ | $\frac{1}{\cos^{2} \theta}$ | $\cos \theta\ne0$ | 後で逆数を取る場合などに便利な形。 |
| TR-D-06 | $\frac{1}{\cos^{2} \alpha}-1$ | $\tan^{2} \alpha$ | $\cos \alpha\ne0$ | 同じ恒等式を逆向きに利用する。 |

<a id="tr-f"></a>

## TR-F：共通因子をくくって平方和を使う

優先度：初期・圧縮パズル向け。主な着眼点：共通因子の発見と恒等式の組合せ（B2/A4）。

出題例：式を簡単にする。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-F-01 | $3\,\sin^{2} \theta+3\,\cos^{2} \theta$ | $3$ | — | 3をくくる。 |
| TR-F-02 | $a^{2}\,\cos^{2} \theta+a^{2}\,\sin^{2} \theta$ | $a^{2}$ | — | 文字の平方を共通因子として扱う。 |
| TR-F-03 | $5\,\cos^{2} \theta+2+5\,\sin^{2} \theta$ | $7$ | — | 離れた項を選び5をくくる。 |
| TR-F-04 | $-4\,\sin^{2} \alpha-4\,\cos^{2} \alpha$ | $-4$ | — | 負の共通係数。 |
| TR-F-05 | $2\,\sin^{2} \alpha+3\,\cos^{2} \beta+2\,\cos^{2} \alpha+7$ | $9+3\,\cos^{2} \beta$ | — | 異なる引数βの項は残す。 |
| TR-F-06 | $5\,\sin^{2} \theta+3\,\cos^{2} \theta$ | $3+2\,\sin^{2} \theta$ | — | 5を3+2に分ける。5−2cos²θも同様に認める。 |

<a id="tr-c"></a>

## TR-C：分数・約分と組み合わせて整理する

優先度：初期・圧縮パズル向け。主な着眼点：恒等式で分子・分母を整理して約分（A1）。

出題例：式を簡単にし、元の式が定義される範囲を保つ。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-C-01 | $\frac{1-\cos^{2} \theta}{\sin \theta}$ | $\sin \theta$ | $\sin \theta\ne0$ | 分子を正弦の平方にして約分する。 |
| TR-C-02 | $\frac{1-\sin^{2} \alpha}{\cos \alpha}$ | $\cos \alpha$ | $\cos \alpha\ne0$ | 分子を余弦の平方にする。 |
| TR-C-03 | $\frac{\sin^{2} \theta+\cos^{2} \theta}{a}$ | $\frac{1}{a}$ | $a\ne0$ | 分子を1にする。 |
| TR-C-04 | $\frac{\sin^{2} \alpha+\cos^{2} \alpha}{\cos \alpha}$ | $\frac{1}{\cos \alpha}$ | $\cos \alpha\ne0$ | 分子の平方和を先に処理する。 |
| TR-C-05 | $\frac{\sin^{2} \theta}{\sin \theta\,\cos \theta}$ | $\tan \theta$ | $\sin \theta\ne0$、$\cos \theta\ne0$ | 共通因子を除いてから商を正接にする。 |
| TR-C-06 | $\frac{1}{1+\tan^{2} \beta}$ | $\cos^{2} \beta$ | $\cos \beta\ne0$ | 正接平方の関係から逆数を整理する。D-05既習が前提。 |

<a id="tr-e"></a>

## TR-E：分配法則で展開する

優先度：基礎補習・必要時。主な着眼点：括弧を開く操作（B2と逆方向）。

出題例：括弧の外の因子を各項に掛け、積の括弧を除く。初めから展開が有利だという意味ではない。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-E-01 | $2\,\left(\sin \theta+\cos \theta\right)$ | $2\,\sin \theta+2\,\cos \theta$ | — | 基本的な分配。 |
| TR-E-02 | $3\,\left(\sin \alpha-\cos \alpha\right)$ | $3\,\sin \alpha-3\,\cos \alpha$ | — | 減算項の符号。 |
| TR-E-03 | $-\left(\sin \theta-\cos \theta\right)$ | $-\sin \theta+\cos \theta$ | — | 括弧全体の負号。 |
| TR-E-04 | $a\,\left(\sin \theta+\cos \theta\right)$ | $a\,\sin \theta+a\,\cos \theta$ | — | 文字係数を各項に掛ける。 |
| TR-E-05 | $\sin \theta\,\left(\sin \theta+\cos \theta\right)$ | $\sin^{2} \theta+\sin \theta\,\cos \theta$ | — | 関数全体を一つの因子として扱う。 |
| TR-E-06 | $-2\,\left(1-\cos^{2} \beta\right)$ | $-2+2\,\cos^{2} \beta$ | — | 負の係数。平方和の利用が目的なら−2sin²βの方が簡潔。 |

<a id="tr-h"></a>

## TR-H：積・二乗を展開する

優先度：基礎補習・必要時。主な着眼点：二項の積、平方、平方差（B3）。

出題例：積の括弧を除くところまで展開する。次に簡単にできる場合は、その形も考える。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-H-01 | $\left(\sin \theta+\cos \theta\right)^{2}$ | $\sin^{2} \theta+2\,\sin \theta\,\cos \theta+\cos^{2} \theta$ | — | 交差項を忘れない。さらに1+2sinθcosθ。 |
| TR-H-02 | $\left(\sin \alpha-\cos \alpha\right)^{2}$ | $\sin^{2} \alpha-2\,\sin \alpha\,\cos \alpha+\cos^{2} \alpha$ | — | 交差項は負。さらに1−2sinαcosα。 |
| TR-H-03 | $\left(\sin \theta+\cos \theta\right)\,\left(\sin \theta-\cos \theta\right)$ | $\sin^{2} \theta-\cos^{2} \theta$ | — | 交差項が相殺する。 |
| TR-H-04 | $\left(1+\sin \theta\right)^{2}$ | $1+2\,\sin \theta+\sin^{2} \theta$ | — | 定数を含む二乗。 |
| TR-H-05 | $\left(1-\cos \alpha\right)\,\left(1+\cos \alpha\right)$ | $1-\cos^{2} \alpha$ | — | 平方差。さらにsin²αにできる。 |
| TR-H-06 | $\left(2\,\sin \theta+\cos \theta\right)^{2}$ | $4\,\sin^{2} \theta+4\,\sin \theta\,\cos \theta+\cos^{2} \theta$ | — | 係数の平方と交差項を区別する。 |

<a id="tr-j"></a>

## TR-J：倍角の関係を両方向に使う

優先度：発展・公式既習時。主な着眼点：倍角の圧縮と展開。

出題例：J-01〜04は倍角でまとめ、J-05・06は指定の形に展開する。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-J-01 | $2\,\sin \theta\,\cos \theta$ | $\sin 2\,\theta$ | — | 正弦の倍角。 |
| TR-J-02 | $\cos^{2} \alpha-\sin^{2} \alpha$ | $\cos 2\,\alpha$ | — | 余弦の倍角・平方差。 |
| TR-J-03 | $1-2\,\sin^{2} \theta$ | $\cos 2\,\theta$ | — | 平方和で導かれる別の形。 |
| TR-J-04 | $2\,\cos^{2} \beta-1$ | $\cos 2\,\beta$ | — | 余弦平方からの倍角。 |
| TR-J-05 | $\sin 2\,\alpha$ | $2\,\sin \alpha\,\cos \alpha$ | — | 積で表すことが目的の場合。 |
| TR-J-06 | $\cos 2\,\theta$ | $1-2\,\sin^{2} \theta$ | — | 正弦のみで表すことが目的。余弦のみなら2cos²θ−1。 |

<a id="tr-k"></a>

## TR-K：加法定理で展開・圧縮する

優先度：発展・公式既習時。主な着眼点：和・差の角の関係。

出題例：K-01〜04は和・差の角を展開し、K-05・06は一つの三角関数にまとめる。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-K-01 | $\sin\left(\alpha+\beta\right)$ | $\sin \alpha\,\cos \beta+\cos \alpha\,\sin \beta$ | — | 正弦・和。 |
| TR-K-02 | $\sin\left(\alpha-\beta\right)$ | $\sin \alpha\,\cos \beta-\cos \alpha\,\sin \beta$ | — | 正弦・差。 |
| TR-K-03 | $\cos\left(\alpha+\beta\right)$ | $\cos \alpha\,\cos \beta-\sin \alpha\,\sin \beta$ | — | 余弦・和は積の差。 |
| TR-K-04 | $\cos\left(\alpha-\beta\right)$ | $\cos \alpha\,\cos \beta+\sin \alpha\,\sin \beta$ | — | 余弦・差は積の和。 |
| TR-K-05 | $\sin \theta\,\cos \alpha+\cos \theta\,\sin \alpha$ | $\sin\left(\theta+\alpha\right)$ | — | 加法定理を逆向きに使う。 |
| TR-K-06 | $\cos \theta\,\cos \beta+\sin \theta\,\sin \beta$ | $\cos\left(\theta-\beta\right)$ | — | 余弦の差の公式を逆向きに使う。 |

<a id="tr-m"></a>

## TR-M：対照・混合・物理への転移

優先度：初期から一部混在。主な着眼点：選択・誤変形の回避・計算負担の削減。

出題例：M-01〜04は式を観察して有用な変形を判断する。M-05は後の操作を見通す。M-06〜08は公式名や変形の指示を与えず、値または物理量を求める。

| 仮ID | 問題式 | 代表解・変形後の形 | 条件（実数） | 解説・ねらい |
|---|---|---|---|---|
| TR-M-01 | $\sin^{2} \alpha+\cos^{2} \beta$ | $\sin^{2} \alpha+\cos^{2} \beta$ | — | αとβは独立。平方和として1にまとめない。対象の基本恒等式ではそのままでよい。 |
| TR-M-02 | $\sin \theta+\cos \theta$ | $\sin \theta+\cos \theta$ | — | 二乗されていない。対象の基本恒等式ではそのままでよい（発展の合成は別）。 |
| TR-M-03 | $\sin^{2} \theta+\sin^{2} \theta$ | $2\,\sin^{2} \theta$ | — | 平方和の公式ではなく同類項をまとめる。 |
| TR-M-04 | $\sqrt{\sin^{2} \theta}$ | $\lvert \sin \theta\rvert$ | — | θは任意の実数。絶対値が必要（R系列）。 |
| TR-M-05 | $\left(a+b\right)\,\sin \theta$ | $\left(a+b\right)\,\sin \theta$ | $a+b\ne0$ | この後a+bで割ると伝える。展開せず積の形を保てばsinθに約分できる。 |
| TR-M-06 | $\sqrt{12^{2}\,\sin^{2} 37^\circ+12^{2}\,\cos^{2} 37^\circ}$ | $12$ | — | 値を求める。三角関数の数値計算や途中の丸めを避けられる。 |
| TR-M-07 | $\sqrt{\left(v\,\cos \theta\right)^{2}+\left(v\,\sin \theta\right)^{2}}$ | $v$ | $v\geq0$ | 速度成分v cosθ、v sinθから速さを求める（v≥0）。 |
| TR-M-08 | $\frac{F\,\sin \theta}{F\,\cos \theta}$ | $\tan \theta$ | $F\ne0$、$\cos \theta\ne0$ | 力の成分Fy=F sinθ、Fx=F cosθの比Fy/Fxを求める。 |

## CBDでの試作候補

まずはTR-Q-01、TR-P-01、TR-S-01、TR-S-04、TR-F-03、TR-C-01、TR-M-01、TR-M-06などから選び、タップ・クリックで変形箇所を指定し、操作を選ぶ方式を試す。TR-F-03では離れた2項を選択→共通因子をくくる→平方和を1にする→定数を整理する、という経路がある。TR-C-01では分子の差を置き換えてから約分する。TR-M-01では無理に置き換えない判断を確認する。

ゲーム的な得点より、正しい変形、見落とし、必要な支援、目的への適合性を区別する。計算節約の表示は、TR-M-06のように数値を直接計算する代表経路と比較する。紙・通常の物理問題での自発的な活用は別に確認する。

## 生成規則の候補と検証

Q・P・S・Dの基本構造は、引数、係数、項の位置を変えるテンプレートの候補。F・Cでは必要な共通因子や分母を構成した上で、引数・符号・余分な項・非零条件を検証する。E・H・J・Kも式の構造から生成できるが、展開することが有利かどうかは設問の目的に依存する。Mの対照問・物理応用は固定問題を中心に用意し、生成型の検証にも活用する。どの方式を実装するかは試作で決める。

作成時に全68問の仮IDと件数を確認し、代表解について恒等式・分配法則・約分・符号・定義域を照合した。さらに、数値代入による簡易照合を行った（非零条件を満たす実数の組、各問32点を候補とする）。数値照合は恒等性や定義域の証明ではなく、転記・計算ミスの補助検査である。問題の難度・学習効果、別解の自動判定、CBDでの操作性、独立した認定用問題群は未検証・未実装。現段階では本Markdownを問題案の正本とし、構造化データや生成器・採点器は作成しない。
