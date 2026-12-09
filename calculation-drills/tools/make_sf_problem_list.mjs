import {readFileSync,writeFileSync} from "node:fs";
function makeSfList(bank){
 const table=["# SF 有効数字 初期問題一覧","",
 `> 初期問題バンク：**${bank.problems.length}問**。複合スクリーニング${bank.validation.screening}問と個別診断${bank.validation.diagnostic}問。授業試用前のdraft。`,``,
 "## 仮IDとデータの意味","",
 "- `SF-SC-NN`：簡易判定用の複合問題。`SC`はスクリーニング。","- `SF-DXX-NN`：SFXXを主に診断する個別問題。`XX`は暫定技能番号、末尾`NN`は同分類内の別問題。","- `skill_ids`は複合問題で関係する複数の技能。`diagnostic_pair_id`は一要素だけを変える対照ペア。","- 正答は**表示文字列**を保持。個数など正確な数は`question.operands[].exact`で識別。","- `real_world_context`は主にドリルの**解答後の解説**で使い、簡易判定中に先出ししない。","","## 複合スクリーニング（10問）","",
 "| 仮ID | 主な要素 | 問題 | 代表正答 | 関連SF要素 |","|---|---|---|---|---|"];
 const show=p=>p.question.statement.replaceAll("|","\\|");
 for(const p of bank.problems.filter(x=>x.role==="screening")){
  table.push(`| \`${p.id}\` | ${p.primary_skill} | ${show(p)} | \`${p.answer.display}\` | ${p.skill_ids.join(", ")} |`);
 }
 table.push("","## 個別診断（"+bank.validation.diagnostic+"問）","","SF09の下位パターン：**SF09-A**＝異なる最小位をそろえる加算、**SF09-B**＝同じ最小位の加算で結果の有効数字が入力より増える場合（例：`9.8+3.3=13.1`）。","");
 // Stable skill/subskill heading anchors are referenced from design tables.
 const diagnostic=bank.problems.filter(x=>x.role==="diagnostic");
 const pushTable=ps=>{
  table.push("| 仮ID | 主な要素 | 下位パターン | 問題 | 代表正答 | 対照ペア |","|---|---|---|---|---|---|");
  for(const p of ps)table.push(`| \`${p.id}\` | ${p.primary_skill} | ${p.subskill_id||"—"} | ${show(p)} | \`${p.answer.display}\` | ${p.diagnostic_pair_id||"—"} |`);
 };
 for(const skill of [...new Set(diagnostic.map(p=>p.primary_skill))].sort()){
  const ps=diagnostic.filter(p=>p.primary_skill===skill);
  table.push("### "+skill,"");
  const subs=[...new Set(ps.map(p=>p.subskill_id).filter(Boolean))].sort();
  if(subs.length){
   for(const sub of subs){table.push("#### "+sub,"");pushTable(ps.filter(p=>p.subskill_id===sub));table.push("");}
   const rest=ps.filter(p=>!p.subskill_id);
   if(rest.length){table.push("#### "+skill+"-other","","下位分類なし。","");pushTable(rest);table.push("");}
  }else{pushTable(ps);table.push("");}
 }
 table.push("","## 現時点の制限","","- 暫定26技能すべてではなく、13技能を初期的にカバー。問題の正答・桁数はコードで検証済みだが、教育的な診断妥当性は未検証。","- 問題ごとの「正答」は代表的な文字列表記。自動採点に使う複数の等価表記や、答えに単位を付ける許容規則は未整備。","- 簡易判定で正答しても習得認定とはしない。確認モード用の別問題を追加してから認定する。","","[問題バンク JSON](sf_bank.json) / [設計](../design/SIGNIFICANT_FIGURES.md)","","");
 return table.join("\n");
}
const bank=JSON.parse(readFileSync("problems/sf_bank.json","utf8"));
writeFileSync("problems/SF_ALL_PROBLEMS.md",makeSfList(bank),"utf8");
