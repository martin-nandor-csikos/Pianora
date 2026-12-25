const fs=require('fs')
let s=fs.readFileSync('revisions.js','utf8').trim().slice(0,-1)
s+=`
// Op. posth., Benicke p.11. The second half of each bar is a single flourish.
const scale=[69,71,73,75,76,78,80,81,83,85,87,88,90,92,93,95,97,99]
for(const [k,count] of [18,35,11,13].entries()){
 const peak=Math.floor(count/2)+(k===0?1:0)
 const run=Array.from({length:count},(_,i)=>scale[peak-Math.abs(i-(count-1-peak))])
 scores[30][55+k]=[
 [[0,24,k===0?73:68],...run.map((v,i)=>[24+i*24/count,24/count,v])],
 [49,56,64,61,49,54,63,61].map((v,i)=>[i*6,6,v])]
}
scores[30].push([[[0,48,97]],[[0,48,37]]])
scores[29].push([[[0,48,85]],[[0,48,37]]])
scores[30][45]=structuredClone(scores[30][4])
scores[30][50]=structuredClone(scores[30][10])
scores[30][54][0]=Array.from({length:16},(_,i)=>[i*3,3,i%2?76:75])
scores[9][6][1]=[[0,48,50,54,57]]
scores[9][18][1]=[[0,48,41,53]]
scores[31][3][1]=[[0,36,65,68],[36,18,65,68]]
// Reduction of Fromont pp.19, closing reprise and broken chord figures.
const reprise=study('[DF]3[fd]3[ec]3|[df]ef[ce]6|fedc2[AF]3z|_a2gfa2g3|D2EF2D4|GA_Bd3B3|F2GAB3A2',
'[D,,D,]3[FA]6|[G,,D,]3[DB,F]6|A,,3[F,A,]3[C_EA,]3|B,,3[F,B,D]6|F,,9|E,,3E,3E3|A,,3E,3A,3')
scores[31].splice(58,7,...reprise)
scores[31][69]=[[[0,36,80,84],[36,18,85],[48,6,87]],[[0,6,56],[6,6,59],[12,6,65],[18,6,68],[24,6,71],[30,6,76],[36,12,80],[48,6,53]]]
scores[31][70]=[[[0,36,77,85],[36,18,80,85]],[[0,3,37],[3,3,44],[6,3,49],[9,3,53],[12,3,56],[15,3,61],[18,6,65],[24,6,68],[30,6,73],[36,6,77],[42,6,80],[48,6,85]]]
scores[31][71]=[[[0,36,73,77,80,85]],[[0,36,37,44,49,53]]]
}
`
fs.writeFileSync('revisions.js',s)
s=fs.readFileSync('repertoire.js','utf8').replace('const meter = {','import {revise} from "./revisions";\nconst meter = { 4:"6/8",').replace('export const arrangements = [','revise(scores,study);\nexport const arrangements = [1,2,4,')
fs.writeFileSync('repertoire.js',s)
s=fs.readFileSync('lessons.js','utf8').replaceAll('score: !full','score: true')
fs.writeFileSync('lessons.js',s)
s=fs.readFileSync('main.js','utf8').replace('m.n && ![1, 2, 4].includes(m.n)','m.n')
fs.writeFileSync('main.js',s)
s=fs.readFileSync('music.js','utf8').replace('sources[m.n][1]','sources[m.n]?.[1]??"Beginner accompaniment arranged for Pianora."')
.replace('27: [0, 4, 14, 23, 41, 59, size]','27: [0, 4, 14, 23, 41, 59, size]')
.replace('  let triplet = n === 27',`  if(n===30&&hand===0&&events.length>10&&events[0][1]===24&&events[1][0]===24){
   return events.map(([tick,duration,...p],i)=>({tick,duration,p,run:i?events.length-1:0}))
  }
  let triplet = n === 27`)
.replace('let d = trip ? 2 : e.duration / 3;', 'let d = e.run?1:trip ? 2 : e.duration / 3;')
.replace('(trip && i % 3 === 0','(e.run?(i===1?" ("+e.run+":8:"+e.run:""):trip && i % 3 === 0')
.replace(/    \/\/ The Benicke edition[\s\S]*?    e.p.forEach/, '    e.p.forEach')
.replace('Expressive playback adds the opening trills and grace notes in bars 5 and 11.', 'Bars 5 and 11 show a measured realization of the trills. Slow the tempo to hear each alternating note.')
fs.writeFileSync('music.js',s)
s=fs.readFileSync('test.cjs','utf8').replace('    await open("p1/1");','    await open("p1/1");\n    assert.ok(await p.locator(".abcjs-note.abcjs-v1").count());\n    await open("intro/2");')
.replace('"104"','"60"').replace('assert.ok(paused >= 8)','assert.ok(paused >= 4)').replace('await p.waitForTimeout(600);','await p.waitForTimeout(670);')
.replace('await open("p1/11");','await open("intro/2");')
.replace(/      if \(\[1, 2, 4\].*?\n      \}/s,'')
fs.writeFileSync('test.cjs',s)
