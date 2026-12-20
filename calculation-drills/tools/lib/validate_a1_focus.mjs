import {evaluate} from "./exact_expression.mjs";
import {additiveTerms} from "./additive_terms.mjs";
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const ungroup=n=>Array.isArray(n)&&n[0]==="group"?ungroup(n[1]):n;
function factors(n){
  n=ungroup(n);
  return Array.isArray(n)&&n[0]==="mul"?[...factors(n[1]),...factors(n[2])]:[n];
}
const literal=n=>typeof n==="string"?n:n[0]==="neg"?"-"+literal(n[1]):null;
export function validateA1Focus(p) {
  const [,e,n1,n2,positions,ds,r,forms,signs]=p.id.match(/^A1-E([0-4])-N(\d)(\d)P(\d+)-D(\d+)R([012])-V([ID]+)S([01]+)-/);
  const expr=p.expression;
  let num,den;
  if(e==="0"||e==="4"){
    if(expr[0]!=="frac")throw Error("Expected fraction: "+p.id);
    num=e==="4"?additiveTerms(expr[1]).map(({node,sign})=>sign<0?["neg",node]:node):factors(expr[1]);
    den=factors(expr[2]);
  }else if(e==="1"||e==="3"){
    if(expr[0]!=="mul")throw Error("Expected product: "+p.id);
    const l=ungroup(expr[1]),q=ungroup(expr[2]);
    if(l[0]!=="frac"||(e==="1"&&q[0]!=="frac"))throw Error("Expected fraction factors: "+p.id);
    num=[...factors(l[1]),...factors(e==="1"?q[1]:q)];
    den=[...factors(l[2]),...(e==="1"?factors(q[2]):[])];
  }else{
    if(expr[0]!=="frac"||expr[1][0]!=="frac"||expr[2][0]!=="frac")throw Error("Expected fraction quotient: "+p.id);
    num=[...factors(expr[1][1]),...factors(expr[2][2])];
    den=[...factors(expr[1][2]),...factors(expr[2][1])];
  }
  const literals=[...num,...den].map(literal);
  if(num.length!==+n1||den.length!==+n2||literals.some(x=>x===null)||literals.map(x=>x.includes(".")?"D":"I").join("")!==forms||literals.map(x=>x.startsWith("-")?"1":"0").join("")!==signs)
    throw Error("Factor axes mismatch: "+p.id);
  const value=evaluate(expr),actualR=value===null?"0":value[1]===1n?"1":"2";
  if(r!==actualR)throw Error("Wrong A1 result axis: "+p.id);
  const integers=ns=>ns.map(literal).map(x=>x.includes(".")?null:abs(BigInt(x)));
  const a=integers(num),b=integers(den);
  let P="",D="";
  if(e==="4"){
    if(a.includes(null)||b.length!==1||!b[0])throw Error("Unsupported additive numerator: "+p.id);
    const g=a.reduce((x,y)=>gcd(x,y),b[0]);
    D=a.every(x=>x%b[0]===0n)?"4":g>1n?"5":"6";
  }else if(value!==null){
    for(;;){
      const pairs=[];
      for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){
        if(!a[i]||!b[j])continue;
        const g=gcd(a[i],b[j]);if(g>1n)pairs.push({i,j,g,divisible:g===a[i]||g===b[j]});
      }
      const pair=pairs.find(x=>x.divisible)||pairs[0];if(!pair)break;
      const {i,j,g}=pair;
      a[i]/=g;b[j]/=g;
      P+=String(i+1)+String(j+1);
      D+=b[j]===1n?"1":a[i]===1n?"2":"3";
    }
  }
  if((P||"00")!==positions||(D||"0")!==ds)throw Error("Wrong A1 cancellation axes: "+p.id);
}
