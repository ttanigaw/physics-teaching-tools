// Preserve term positions and original number forms when removing additive parentheses.
export function additiveTerms(node,sign=1) {
  if(Array.isArray(node)){
    const [op,a,b]=node;
    if(op==="group") return additiveTerms(a,sign);
    if(op==="neg") return additiveTerms(a,-sign);
    if(op==="+")return [...additiveTerms(a,sign),...additiveTerms(b,sign)];
    if(op==="-")return [...additiveTerms(a,sign),...additiveTerms(b,-sign)];
  }
  return [{node,sign}];
}
