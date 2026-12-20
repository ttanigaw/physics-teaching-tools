// Exact arithmetic for the numeric expression nodes used by A1/A3/A5.
// No floating-point conversion or arbitrary code evaluation.
const abs = n => n < 0n ? -n : n;
export function rational(n,d=1n) {
  if (!d) return null;
  if (d<0n) [n,d]=[-n,-d];
  let a=abs(n),b=d;
  while(b) [a,b]=[b,a%b];
  return [n/a,d/a];
}
export function equal(a,b) {
  return a!==null && b!==null && a[0]===b[0] && a[1]===b[1];
}
export function evaluate(node) {
  if(typeof node==="string") {
    if(!/^\d+(?:\.\d+)?$/.test(node)) throw Error("Invalid literal: "+node);
    const [i,f=""]=node.split(".");
    return rational(BigInt(i+f),10n**BigInt(f.length));
  }
  if(!Array.isArray(node)) throw Error("Invalid expression node");
  const [op,l,r]=node;
  if(["neg","group"].includes(op)) {
    if(node.length!==2) throw Error("Invalid unary node");
    const x=evaluate(l);
    return !x?null:op==="neg"?[-x[0],x[1]]:x;
  }
  if(node.length!==3 || !["+","-","mul","frac","pow"].includes(op)) throw Error("Invalid binary node");
  const x=evaluate(l), y=evaluate(r);
  if(!x||!y) return null;
  const [a,b]=x,[c,d]=y;
  switch(op){
    case "+":return rational(a*d+b*c,b*d);
    case "-":return rational(a*d-b*c,b*d);
    case "mul":return rational(a*c,b*d);
    case "frac":return rational(a*d,b*c);
    case "pow":
      if(d!==1n||c<0n||c>100n) throw Error("Unsupported exponent");
      return a===0n&&c===0n?null:rational(a**c,b**c);
  }
}
export function latex(node) {
  if(typeof node==="string") return node;
  const [op,l,r]=node,a=latex(l);
  switch(op){
    case "neg":return "-"+a;
    case "group":return "("+a+")";
    case "frac":return "\\frac{"+a+"}{"+latex(r)+"}";
    case "mul":return a+"\\times "+latex(r);
    case "pow":return a+"^{"+latex(r)+"}";
    case "+":case "-":return a+op+latex(r);
    default:throw Error("Unknown node: "+op);
  }
}
