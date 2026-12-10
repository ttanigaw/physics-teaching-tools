import {writeFileSync} from "node:fs";
const fixtureText="SC|SF11|2.50|×|0.40|1.0|SF03,SF07,SF11,SF17|switch-250-040|長さ2.50 cmと0.40 cmの長方形の面積|\nSC|SF11|2.50|+|0.40|2.90|SF03,SF06,SF09,SF11,SF17|switch-250-040|2本の長さ2.50 cmと0.40 cmの合計|\nSC|SF08|6.24|÷|2.0|3.1|SF01,SF08|-|距離6.24 mと時間2.0 sから求める平均速度|\nSC|SF10|5.37|−|2.1|3.3|SF06,SF10|-|測定した2つの長さの差|\nSC|SF07|0.040|×|2.0|0.080|SF02,SF03,SF07,SF17|-|測定した2辺0.040 mと2.0 mの面積|\nSC|SF09|1.20|+|0.30|1.50|SF03,SF06,SF09,SF17|-|質量1.20 gと0.30 gの合計|\nSC|SF13|2|×|1.25|2.50|SF07,SF13,SF17|-|測定長1.25 mの棒を正確に2本つないだ長さ|0\nSC|SF07|3.02|×|2.0|6.0|SF02,SF07,SF17|-|2辺3.02 cmと2.0 cmの長方形の面積|\nSC|SF09|1.20e3|+|2.0e2|1.40e3|SF05,SF06,SF09,SF17|-|科学的記数法で表した2つの距離の合計|\nSC|SF10|2.00|−|1.764|0.24|SF03,SF06,SF10|-|測定した2つの質量の差|\nC|SF01|4.7|2|basic-count|測定ノートに書いた4.7 s\nC|SF01|7.35|3|basic-count|実験で記録した7.35 cm\nC|SF02|0.0032|2|leading-zero|少量の液体0.0032 Lの記録\nC|SF02|3.02|3|internal-zero|実験で記録した3.02 s\nC|SF02|0.000503|3|leading-internal|微小な質量0.000503 gの記録\nC|SF03|2.5|2|trailing-25|長さ2.5 cmという記録\nC|SF03|2.50|3|trailing-25|長さ2.50 cmという記録\nC|SF03|1.200|4|trailing-1200|測定ノートに1.200 gと記録\nC|SF03|0.0400|3|trailing-leading|細い棒の直径0.0400 cmという記録\nA|SF04|1200|距離1200 mとだけ記録されている場合\nA|SF04|15000|質量15000 gとだけ記録されている場合\nC|SF05|1.20e3|3|sci-120|距離を1.20×10^3 mと記録\nC|SF05|1.200e3|4|sci-120|距離を1.200×10^3 mと記録\nP|SF06|12.3|-1|place-123|長さ12.3 cmの記録\nP|SF06|12.30|-2|place-123|長さ12.30 cmの記録\nP|SF06|0.0040|-4|place-leading|微小な質量0.0040 gの記録\nD|SF07|1.50|×|2.0|3.0|SF07,SF17|-|2辺1.50 cmと2.0 cmの長方形の面積|\nD|SF07|0.020|×|3.0|0.060|SF03,SF07,SF17|-|2辺0.020 mと3.0 mの長方形の面積|\nD|SF08|8.12|÷|2.0|4.1|SF08|-|距離8.12 mを時間2.0 sで割る平均速度|\nD|SF08|7.50|÷|2.5|3.0|SF08,SF17|-|距離7.50 mを時間2.5 sで割る平均速度|\nD|SF09|2.46|+|1.3|3.8|SF06,SF09|-|測定した長さ2.46 mと1.3 mの合計||SF09-A\nD|SF09|1.40|+|0.20|1.60|SF03,SF09,SF17|-|測定した質量1.40 gと0.20 gの合計|\nD|SF09|5.32|+|1.4|6.7|SF06,SF09|-|長さ5.32 mと1.4 mをつないだ合計||SF09-A\nD|SF09|9.8|+|3.3|13.1|SF06,SF09|-|長さ9.8 cmと3.3 cmをつないだ合計||SF09-B\nD|SF09|7.6|+|6.8|14.4|SF06,SF09|-|測定した2区間7.6 mと6.8 mの合計||SF09-B\nD|SF09|0.86|+|0.65|1.51|SF02,SF06,SF09|-|2回の測定で得た体積0.86 Lと0.65 Lの合計||SF09-B\nD|SF10|6.48|−|1.3|5.2|SF06,SF10|-|測定した長さ6.48 cmと1.3 cmの差|\nD|SF10|9.60|−|1.3|8.3|SF06,SF10|-|測定した2つの体積の差|\nD|SF11|12.54|+|1.3|13.8|SF06,SF09,SF11|switch-drill-1254-13|測定した長さ12.54 cmと1.3 cmの合計|\nD|SF11|12.54|×|1.3|16|SF07,SF11|switch-drill-1254-13|測定した2辺12.54 cmと1.3 cmの面積|\nD|SF11|3.20|+|0.45|3.65|SF06,SF09,SF11|switch-drill-320-045|測定した長さ3.20 cmと0.45 cmの合計|\nD|SF11|3.20|×|0.45|1.4|SF07,SF11|switch-drill-320-045|測定した2辺3.20 cmと0.45 cmの面積|\nD|SF13|2|×|1.35|2.70|SF07,SF13,SF17|-|長さ1.35 mの棒を正確に2本つないだ長さ|0\nD|SF13|3|×|0.24|0.72|SF07,SF13|-|長さ0.24 mの棒を正確に3本つないだ長さ|0\nR|SF17|3|2|3.0|3,3.0,3.00|同じ数値を有効数字2桁で書きたい場合\nR|SF17|10|2|1.0e1|10,1.0e1,1.00e1|10 mを有効数字2桁で書きたい場合\nR|SF17|0.08|2|0.080|0.08,0.080,0.0800|数値0.08を有効数字2桁で書きたい場合\nR|SF17|2.5|3|2.50|2.5,2.50,2.500|数値2.5を有効数字3桁で書きたい場合";
function makeSfBank(fixtures){
 const roman=s=>s.replace(/e([+-]?\d+)$/i,(_,e)=>"×10^"+e);
 const dec=t=>{
  const m=String(t).match(/^([+-]?)(\d+(?:\.\d+)?)(?:e([+-]?\d+))?$/i);
  if(!m)throw Error("Bad decimal "+t);
  const frac=(m[2].split(".")[1]||"").length,ex=Number(m[3]||0)-frac;
  const mantissa=BigInt((m[1]==="-"?"-":"")+m[2].replace(".",""));
  if(Math.abs(ex)>20)throw Error("Outside small pilot range");
  return {n:ex>=0?mantissa*10n**BigInt(ex):mantissa,d:ex<0?10n**BigInt(-ex):1n,place:ex};
 };
 const sig=t=>{
  const a=String(t).split(/e/i)[0];
  if(!a.includes(".")&&/0$/.test(a))return null;
  const z=a.replace(/[.+-]/g,"").replace(/^0+/,"");
  return z&&/[1-9]/.test(z)?z.length:null;
 };
 const calc=(a,op,b)=>{
  const x=dec(a),y=dec(b);
  if(op==="+")return {n:x.n*y.d+y.n*x.d,d:x.d*y.d};
  if(op==="−")return {n:x.n*y.d-y.n*x.d,d:x.d*y.d};
  if(op==="×")return {n:x.n*y.n,d:x.d*y.d};
  if(op==="÷")return {n:x.n*y.d,d:x.d*y.n};
  throw Error("bad op "+op);
 };
 const tags={
 SF01:["decimal_places_vs_significant_digits"],SF02:["leading_zero_counted","embedded_zero_ignored"],SF03:["trailing_zero_discarded"],
 SF04:["integer_trailing_zero_assumed_unambiguous"],SF05:["exponent_counted_as_digits"],SF06:["significant_digits_confused_with_place"],
 SF07:["additive_precision_rule_used_for_multiplication"],SF08:["additive_precision_rule_used_for_division"],
 SF09:["multiplicative_precision_rule_used_for_addition"],SF10:["multiplicative_precision_rule_used_for_subtraction"],
 SF11:["same_rule_used_for_all_operations"],SF13:["exact_count_limits_precision"],SF17:["significant_zero_removed_in_final_answer"]
 };
 const counters={},problems=[],canonical=new Set();
 for(const line of fixtures.trim().split("\n")){
  const fields=line.split("|"),[code,primary]=fields;
  if(!/^SF(?:0[1-9]|1\d|2[0-2])$/.test(primary))throw Error("Invalid primary "+primary);
  const group=code==="SC"?"SC":"D"+primary.slice(2);
  counters[group]=(counters[group]||0)+1;
  const id=`SF-${group}-${String(counters[group]).padStart(2,"0")}`;
  let role=code==="SC"?"screening":"diagnostic",question,answer,ids,pair=null,context,insight;
  // Optional SF09 subskill is the 11th fixture field (after exact-count indices).
  const subskill=code==="D"&&fields[10]?fields[10]:null;
  if(code==="SC"||code==="D"){
   const [_,__,a,op,b,expected,tagString,pairId,world,exactString]=fields;
   ids=tagString.split(",");
   pair=pairId!=="-"?pairId:null;context=world;
   const exact=(exactString||"").split(",").filter(Boolean).map(Number);
   if(exact.some(i=>i>1||i<0)||op!=="×"&&op!=="÷"&&exact.length)throw Error("Exact flag misuse "+id);
   const measurementSig=[a,b].filter((_,i)=>!exact.includes(i)).map(sig);
   if(measurementSig.some(n=>n===null)||!measurementSig.length)throw Error("Ambiguous input "+id);
   const rounded=dec(expected),raw=calc(a,op,b);
   const place=(op==="+"||op==="−")?Math.max(...[a,b].filter((_,i)=>!exact.includes(i)).map(t=>dec(t).place)):rounded.place;
   if((op==="+"||op==="−")?rounded.place!==place:sig(expected)!==Math.min(...measurementSig))throw Error("Significant digit rule mismatch "+id);
   // SF13: a positive exact integer count can also be evaluated by repeated addition.
   // For a focused diagnostic, both introductory rules must yield the same precision.
   if(primary==="SF13"&&op==="×"&&exact.length===1){
    const operands=[a,b],count=dec(operands[exact[0]]);
    if(count.n>0n&&count.n%count.d===0n&&rounded.place!==dec(operands[1-exact[0]]).place)
     throw Error("SF13 exact count and repeated addition disagree in precision: "+id);
   }
   const difference=raw.n*rounded.d-rounded.n*raw.d;
   const abs=difference<0n?-difference:difference;
   const factor=10n**BigInt(Math.abs(place));
   if(place>=0?(2n*abs>=raw.d*rounded.d*factor):(2n*abs*factor>=raw.d*rounded.d))throw Error("Bad numeric rounding "+id+" "+expected);
   question={kind:"calculation",statement:exact.length?`${world} ${roman(a)} ${op} ${roman(b)} の計算結果を記録してください。`:`${roman(a)} ${op} ${roman(b)} を計算し、測定値の結果として記録してください。`,operator:op,
     operands:[a,b].map((text,i)=>({text,exact:exact.includes(i)}))};
   answer={type:"formatted_number",display:expected,significant_digits:sig(expected),least_place_exponent:dec(expected).place};
   insight=exact.length?"個数は正確な数なので、掛け算の有効数字を制限しません。":op==="+"||op==="−"?"加減算では最も粗い位を基準にします。": "乗除算では有効数字の少ない測定値を基準にします。";
  }else if(code==="C"){
   const [_,__,num,n,pairId,world]=fields;
   const count=Number(n);if(sig(num)!==count)throw Error("Bad count "+id);
   ids=[primary];pair=pairId;context=world;
   question={kind:"sigfig_count",statement:`測定値 ${roman(num)} の有効数字は何桁ですか？`,value_text:num};
   answer={type:"integer",display:n,value:count};insight="0の位置と、記録された末尾の0の意味に注意します。";
  }else if(code==="P"){
   const [_,__,num,exp,pairId,world]=fields;
   if(dec(num).place!==Number(exp))throw Error("Bad last-place "+id);
   ids=[primary];pair=pairId;context=world;
   question={kind:"least_place",statement:`測定値 ${roman(num)} の最後に記録された数字は10の何乗の位ですか？`,value_text:num};
   answer={type:"power_of_ten",display:`10^${exp} の位`,place_exponent:Number(exp)};
   insight="有効数字の桁数ではなく、最後の数字が占める位を読み取ります。";
  }else if(code==="A"){
   const [_,__,num,world]=fields;
   if(sig(num)!==null)throw Error("No ambiguity "+id);
   ids=[primary];context=world;
   question={kind:"ambiguous",statement:`測定値 ${num} の有効数字は、この表記だけで一意に定まりますか？`,value_text:num};
   answer={type:"choice",display:"一意に定まらない",accepted:["一意に定まらない"]};
   insight="整数の末尾の0は、科学的記数法などで補わないと有効数字を判断できないことがあります。";
  }else if(code==="R"){
   const [_,__,value,requested,selected,optionList,world]=fields;
   const choices=optionList.split(",");
   if(sig(selected)!==Number(requested)||!choices.includes(selected)||new Set(choices).size!==choices.length)throw Error("Wrong options "+id);
   const v=dec(value);
   for(const opt of choices){const q=dec(opt);if(q.n*v.d!==v.n*q.d)throw Error("Option must represent same numeric value "+id);}
   ids=[primary];context=world;
   question={kind:"representation",statement:`数値 ${roman(value)} を有効数字${requested}桁と明確に分かる形で記録するなら、どれですか？`,value_text:value,required_sigfigs:Number(requested),options:choices.map(roman),option_values:choices};
   answer={type:"choice",display:selected,significant_digits:Number(requested)};
   insight="同じ値でも末尾の0によって伝える精度が異なります。";
  }else throw Error("Unknown fixture kind "+code);
  if(!ids.includes(primary)||ids.some(x=>!/^SF(?:0[1-9]|1\d|2[0-2])$/.test(x)))throw Error("bad skill tags "+id);
  const key=JSON.stringify({kind:question.kind,primary,question:question.statement});
  if(canonical.has(key)&&role==="diagnostic")throw Error("Repeated diagnostic prompt "+id);
  canonical.add(key);
  // SF09's subskill flags are meaningful diagnostic patterns, not new top-level skills.
  if(subskill){
    if(primary!=="SF09"||!["SF09-A","SF09-B"].includes(subskill)||question.kind!=="calculation"||question.operator!=="+")
      throw Error("Unsupported subskill "+id+": "+subskill);
    const [a,b]=question.operands.map(x=>x.text),places=[dec(a).place,dec(b).place];
    if(subskill==="SF09-A"&&places[0]===places[1])
      throw Error("SF09-A requires different last-significant places: "+id);
    if(subskill==="SF09-B"&&(places[0]!==places[1]||sig(answer.display)<=Math.max(sig(a),sig(b))||
        answer.least_place_exponent!==places[0]))
      throw Error("SF09-B requires same last place and a larger output significant-digit count: "+id);
  }
  const misconceptions=[...new Set(ids.flatMap(x=>tags[x]||[]))];
  const features=[...(JSON.stringify(question).includes("e3")||JSON.stringify(question).includes("e2")?["scientific_notation"]:[]),
    ...(question.value_text?.startsWith("0.")||question.operands?.some(x=>x.text.startsWith("0."))?["leading_zero"]:[]),
    ...(code==="A"?["ambiguous_integer_zero"]:[]),
    ...(subskill==="SF09-A"?["different_last_significant_places"]:[]),
    ...(subskill==="SF09-B"?["addition_increases_significant_digit_count"]:[])];
  if(subskill==="SF09-A")insight="加算では両方の有効数字の桁数を数えてそろえるのではなく、最も粗い位にそろえます。";
  if(subskill==="SF09-B")insight="2つの測定値の有効数字がどちらも2桁でも、加算では最後に記録した位を保持します。繰り上がりにより結果が3桁となっても、その位を勝手に削らないでください（例：9.8+3.3=13.1、13ではない）。";
  if(id==="SF-SC-10")insight="2.00は小数第2位まで、1.764は小数第3位まで記録されています。差の0.236は小数第2位へ丸めて0.24とします。入力の有効数字の桁数をそのまま使う計算ではありません。";
  if(primary==="SF11")insight+=" 同じ2数でも、加算は最後の位、乗算は少ない有効桁数に従います。対照問題と比較しましょう。";
  const rule=code==="C"?"位置合わせのための先頭の0は有効数字に含めず、途中や小数の末尾にある0は意味を持つ場合があります。":
    code==="P"?"最後に記録された数字の位を読み取ります。":
    code==="A"?"整数末尾の0の有効性を表記だけから一意に推定しません。":
    code==="R"?"数値の大きさと、有効数字の桁数に関する情報を区別します。":
    (question.operator==="+"||question.operator==="−"?"加減算では最も粗い位まで表記します。":"乗除算では測定値の有効数字の少ない方に合わせます。");
  problems.push({id,role,primary_skill:primary,...(subskill?{subskill_id:subskill}:{}),skill_ids:ids,diagnostic_pair_id:pair,question,answer,
   diagnostic:{misconception_tags:misconceptions,notation_features:features},
   explanation:{rule,insight,real_world_context:context,measurement_assumption:"測定値は記録された表示桁まで適切に書かれているものと仮定。実際の不確かさは表示桁だけでは決まらない。"},
   status:"draft"});
 }
 // diagnostic_pair_id denotes a controlled contrast, never a singleton category or unrelated pair.
 const groups=new Map();
 for(const p of problems)if(p.diagnostic_pair_id){
   const ids=groups.get(p.diagnostic_pair_id)||[];
   ids.push(p);groups.set(p.diagnostic_pair_id,ids);
 }
 for(const [name,items] of groups)if(items.length<2||name==="basic-count")
   for(const p of items)p.diagnostic_pair_id=null;
 for(const [name,items] of groups)if(name.startsWith("switch-")){
   if(items.length!==2)throw Error("SF11 contrasting set should contain 2 questions: "+name);
   const [first,second]=items;
   if(first.primary_skill!=="SF11"||second.primary_skill!=="SF11"||
     first.question.kind!=="calculation"||second.question.kind!=="calculation"||
     first.question.operands.map(x=>x.text).join(",")!==second.question.operands.map(x=>x.text).join(",")||
     !new Set([first.question.operator,second.question.operator]).has("+")||
     !new Set([first.question.operator,second.question.operator]).has("×")||
     first.question.operator===second.question.operator||
     first.answer.significant_digits===second.answer.significant_digits)
       throw Error("SF11 pair must distinguish addition from multiplication in answer sigfigs: "+name);
 }
 const screens=problems.filter(p=>p.role==="screening"),diagnostics=problems.filter(p=>p.role==="diagnostic");
 if(screens.length!==10||diagnostics.length!==38||problems.length!==48)throw Error("Wrong extended sample counts");
 if(new Set(problems.map(p=>p.id)).size!==problems.length)throw Error("Duplicate ID");
 for(const p of problems)if(p.role==="screening"&&p.skill_ids.length<2)throw Error("Screening must be composite "+p.id);
 return {schema_version:"sf-bank-0.1",created:"2026-12-05",status:"draft",
  description:"SF初期問題バンク。複合スクリーニング10問＋個別診断38問。SF09-A/B（加算の位の違い・結果の有効数字桁数の増加）を含む。確認モードの認定には未使用。",
  conventions:{measured_values:"数値は正確な個数と明示されたものを除き、測定値として扱う。",uncertainty:"学校段階の有効数字計算の簡便規則。真の不確かさは表示桁だけから決めない。",answer_storage:"表示文字列を保持する。3と3.0は異なる表記。",rounding:"ちょうど半分の丸めが必要な例は初期セットから除く。",scoring:"現時点では単一の代表表記を記録。等価な科学的記数法・単位の許容範囲はCBD採点器設計で決める。"},
  screening_set:screens.map(p=>p.id),validation:{count:problems.length,screening:screens.length,diagnostic:diagnostics.length,unique_ids:problems.length},
  problems};
}
const bank=makeSfBank(fixtureText);
writeFileSync("problems/sf_bank.json",JSON.stringify(bank,null,2)+"\n","utf8");
