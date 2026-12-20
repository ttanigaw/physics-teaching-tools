// A3 and A5 share signed-term traversal, but their diagnostic rules differ.
import {additiveTerms} from "./additive_terms.mjs";
import {evaluate,rational,equal} from "./exact_expression.mjs";
const abs=n=>n<0n?-n:n;
const form=n=>typeof n==="string"?(n.includes(".")?"D":"I"):
  n[0]==="neg"?form(n[1]):({frac:"F",mul:"M",pow:"X"})[n[0]];
function classify(a,b){
  const [x,y]=a.value,[z,w]=b.value;
  const [n,d]=rational(x*w+z*y,y*w);
  if(n===0n)return "0";
  if(d===1n&&/^10+$/.test(String(abs(n))))return "2";
  if(d===1n&&n%10n===0n)return "1";
  if(d===1n&&(y!==1n||w!==1n))return "3";
  if(x*z<0n&&abs(n)*y<abs(x)*d&&abs(n)*w<abs(z)*d)return "4";
  return "0";
}
export function validateAdditiveFocus(p){
  const m=p.id.match(/^A[35]-N(\d)P(\d+)-R(\d+)-(?:B[^-]+-)?V([IDFMX]+)S([01]+)-/);
  if(!m)throw Error("Invalid additive axes: "+p.id);
  const [,count,positions,relations,forms,signs]=m;
  const terms=additiveTerms(p.expression).map(({node,sign})=>{
    const [n,d]=evaluate(node);
    return {value:[BigInt(sign)*n,d],form:form(node)};
  });
  if(terms.length!==+count||terms.map(t=>t.form).join("")!==forms||terms.map(t=>t.value[0]<0n?"1":"0").join("")!==signs)
    throw Error("Term axes mismatch: "+p.id);
  const pairs=positions==="00"?[]:positions.match(/../g).map(s=>[+s[0],+s[1]]);
  if(new Set(pairs.flat()).size!==pairs.length*2||pairs.some(([i,j])=>i<1||j>terms.length||i>=j))throw Error("Bad focus positions: "+p.id);
  const opposite=(a,b)=>equal(a.value,[-b.value[0],b.value[1]]);
  if(p.skill==="A3"){
    if(pairs.length?pairs.map(([i,j])=>classify(terms[i-1],terms[j-1])).join("")!==relations:
       relations!=="0"||terms.some((a,i)=>terms.slice(i+1).some(b=>classify(a,b)!=="0"||opposite(a,b))))
      throw Error("Wrong A3 focus: "+p.id);
  }else{
    const sameAbs=(a,b)=>equal([abs(a.value[0]),a.value[1]],[abs(b.value[0]),b.value[1]]);
    if(pairs.map(([i,j])=>sameAbs(terms[i-1],terms[j-1])?"1":"0").join("")!==relations)
      throw Error("Wrong A5 relation: "+p.id);
    if(p.task_type==="choose_cancellation"){
      const actual=[];
      for(let i=0;i<terms.length;i++)for(let j=i+1;j<terms.length;j++)if(opposite(terms[i],terms[j]))actual.push([i+1,j+1]);
      if(JSON.stringify(actual)!==JSON.stringify(p.cancellation_positions))throw Error("Wrong cancellation answer: "+p.id);
    }
  }
}
