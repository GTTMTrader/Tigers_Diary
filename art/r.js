const c=require('./char.js'),fs=require('fs');
fs.writeFileSync('char.html',`<body style="margin:0;background:transparent"><style>div{display:inline-block;width:200px;height:200px}</style>`+Object.entries(c.MOODS).map(([k,v])=>`<div id="${k}"><svg width="200" height="200" viewBox="-6 -6 212 212">${c.DEFS}<g filter="url(#cr)">${v}</g></svg></div>`).join(''));
