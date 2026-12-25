const fs=require('fs')
let s=fs.readFileSync('revisions.js','utf8').trim().slice(0,-1)
s+=`
scores[31][28][1]=[37,44,49,53,56,61,65,68,73,68,65,61,56,61,56,53,49,44].map((p,i)=>[3*i,3,p])
scores[16].splice(0,14,...study('z6|z6|z6|z6|z2^f2a2|g2^f2^c2|B2^c2d2|A6|A6|A6|A6|z2^f2a2|g2^f2^c2|B2^c2d2|A6',Array.from({length:15},(_,i)=>i%2?'D,,2[^F,A,^C]4':'G,,2[B,D^F]4').join('|')))
scores[16][28][1]=[[0,12,38],[12,24,49,52,57]]
scores[20].pop()
scores[24].splice(8,0,structuredClone(scores[24][4]))
scores[24][12]=[[[0,48,51,55,60]],[[0,48,36,43,48]]]
moon[30][0]=[]
// Keep all repeated arpeggios in the first two-hand arrangement as well.
scores[29]=scores[30].map(([r,l],i)=>[
  i>=55&&i<59?r.filter((_,k)=>k%4===0).map(([t,d,...p],k,a)=>[t,(a[k+1]?.[0]??48)-t,Math.max(...p)]):r.map(([t,d,...p])=>[t,d,Math.max(...p)]),
  l.filter(([t])=>t===0||t===24).map(([t,d,...p])=>[t,Math.max(d,24),Math.min(...p)])
])
}
`
s=s.replace('moon[30][0]=[[0,48,68]]','moon[30][0]=[]')
fs.writeFileSync('revisions.js',s)
s=fs.readFileSync('music.js','utf8').replace('event.el = g;', 'event.el = g;g.dataset.measure=first+Math.floor(event.position/len)+1;')
.replace('    draw();\n    load();','    load();\n    draw();').replace('  draw();\n  load();','  load();\n  draw();')
fs.writeFileSync('music.js',s)
s=fs.readFileSync('test.cjs','utf8').replace('let warnings = [],','let hands=[0,0],measures={},warnings = [],').replace('            if (\n              !g.querySelector("svg")',`            for(let h of [0,1])for(let note of g.querySelectorAll('.abcjs-note.abcjs-v'+h+'[aria-label]')){
              hands[h]++
              const bar=note.dataset.measure
              measures[bar]??=[0,0]
              measures[bar][h]++
            }
            if (
              !g.querySelector("svg")`).replace('return [warnings, total];','return [warnings,total,hands,measures];').replace('if (issues[0].length) console.log(n, issues[0]);',`
      assert.deepEqual(issues[0],[])
      assert.ok(issues[2].every(count=>count>0),'Missing hand '+n)
      if(n===27)for(let k=1;k<=69;k++)assert.ok(issues[3][k]?.[1],'Missing bass at '+k)
      if(n===30) {
        console.log('Trill and runs',[11,56,57,58,59].map(k=>issues[3][k]))
        assert.deepEqual([11,56,57,58,59].map(k=>issues[3][k][0]),[14,19,36,12,14])
      }`)
fs.writeFileSync('test.cjs',s)
