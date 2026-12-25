let fs=require('fs')
let s=['course.js','revisions.js','repertoire.js'].map(x=>fs.readFileSync(x,'utf8').replace(/^import .*$/gm,'').replaceAll('export default scores;','').replaceAll('export ','')).join('\n')
eval("let scores=require('./scores.json');"+s+`
for(let [n,b] of Object.entries(scores)){
let empty=h=>b.flatMap((x,i)=>x[h].length?[]:[i+1])
console.log(n,b.length,empty(0).join(','),'/',empty(1).join(','))
}
console.log(scores[27].map(([a,b],i)=>(i+1)+'='+b[0]?.[2]).join(' '))
`)
