const f=require('fs'),d='/input/',n=f.readdirSync(d)[0],t=f.readFileSync(d+n,'utf8').split('\n'),m=+t[0]
f.writeFileSync('/output/'+n.slice(0,-3)+'.out',t.slice(1,m+1).map(s=>s.replace(/(.)\1*/g,(r,c)=>r.length+c)).join('\n')+'\n')
