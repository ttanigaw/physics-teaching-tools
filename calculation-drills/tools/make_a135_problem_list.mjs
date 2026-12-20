// Generate the existing human-readable draft documents from the fixed JSON banks.
import {readFileSync} from "node:fs";
import {readBank,writeList} from "./lib/bank_io.mjs";
import {evaluate,equal,latex,rational} from "./lib/exact_expression.mjs";
import {validateAdditiveFocus} from "./lib/validate_additive_focus.mjs";
import {validateA1Focus} from "./lib/validate_a1_focus.mjs";
const math = node => "$"+latex(node)+"$";
function answerText(p) {
  const a=p.answer;
  if(a.kind==="undefined") return "未定義";
  if(p.answer_display!==undefined) return "$"+p.answer_display+"$";
  return a.denominator===1?"$"+a.numerator+"$":`$\\frac{${a.numerator}}{${a.denominator}}$`;
}
function validate(p,skill) {
  const axes=p.id.split("-").slice(1,-1);
  const pattern=skill==="A1"?/^A1-E[0-4]-N\d\dP(?:\d\d)+-D[0-6]+R[012]-V[ID]+S[01]+-\d{2}$/:
    skill==="A3"?/^A3-N\dP(?:\d\d)+-R[0-4]+-V[IDF]+S[01]+-\d{2}$/:
      /^A5-N\dP(?:\d\d)+-R[01]+-B(?:0|(?:[PM]\d\d)+)-V[IDFMX]+S[01]+-\d{2}$/;
  if(!pattern.test(p.id)||p.id.endsWith("-00")||JSON.stringify(axes)!==JSON.stringify(p.diagnostic_axes)||p.skill!==skill)
    throw Error("Invalid classification: "+p.id);
  if(skill==="A1")validateA1Focus(p);else validateAdditiveFocus(p);
  const v=evaluate(p.expression), s=evaluate(p.solution);
  const a=p.answer;
  const expected=a.kind==="undefined"?null:rational(BigInt(a.numerator),BigInt(a.denominator));
  if(expected===null ? v!==null||a.kind!=="undefined" : !equal(v,expected)||expected[0]!==BigInt(a.numerator)||expected[1]!==BigInt(a.denominator))
    throw Error("Wrong answer: "+p.id);
  if(p.answer_display!==undefined) {
    const str=p.answer_display, node=str.startsWith("-")?["neg",str.slice(1)]:str;
    if(!equal(v,evaluate(node))) throw Error("Wrong answer display: "+p.id);
  }
  if(p.task_type==="judge_transform"){
    if(typeof p.transform_valid!=="boolean"||p.transform_valid!==equal(v,s)) throw Error("Wrong judgment: "+p.id);
  }else if(!["calculate","choose_cancellation"].includes(p.task_type)||!equal(v,s)) throw Error("Wrong solution: "+p.id);
}
function row(p) {
  let c=[p.id,math(p.expression)];
  if(p.task_type==="judge_transform")
    c.push(math(p.solution),p.transform_valid?"正しい":"誤り",answerText(p),p.description);
  else {
    if(p.task_type==="choose_cancellation")
      c.push(p.cancellation_positions.length?p.cancellation_positions.map(x=>x.join("・")).join("、"):"なし");
    c.push(math(p.solution),answerText(p));
  }
  return "| "+c.join(" | ")+" |";
}
function build(bank,skill,template) {
  const seen=new Set(),legacy=new Set();
  for(const p of bank.problems) {
    validate(p,skill);
    const key=JSON.stringify(p.expression);
    if(seen.has(key)) throw Error("Duplicate expression: "+p.id);
    seen.add(key);
    if(p.previous_id){
      if(legacy.has(p.previous_id))throw Error("Duplicate old ID: "+p.previous_id);
      legacy.add(p.previous_id);
    }
    if(!template.includes("{{rows:"+p.group+"}}"))throw Error("Unknown group: "+p.id);
  }
  return template.replace(/{{total}}/g,String(bank.problems.length))
    .replace(/{{(count|rows):([A-G])}}/g,(_,type,group)=>{
      const ps=bank.problems.filter(p=>p.group===group);
      return type==="count"?String(ps.length):ps.map(row).join("\n");
    }).replace("{{mapping}}",bank.problems.filter(p=>p.previous_id).map(p=>`| ${p.previous_id} | ${p.id} |`).join("\n"));
}
const skills=process.argv.slice(2);
for(const skill of skills.length?skills:["A1","A3","A5"]){
  if(!["A1","A3","A5"].includes(skill))throw Error("Unknown skill: "+skill);
  const path=`${skill}_PROBLEM_BANK_DRAFT.md`;
  const bank=readBank(skill);
  const template=readFileSync("problems/templates/"+path+".in","utf8");
  writeList("problems/"+path,build(bank,skill,template));
  console.log(skill,bank.problems.length,"validated and listed");
}
