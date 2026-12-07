'use strict';
(async()=>{
 const node=document.getElementById('node-runtime-summary');if(!node)return;
 try{const r=await fetch('week14-nodejs/runtime.json');if(!r.ok)return;const d=await r.json();
 node.textContent='Node '+d.node.replace(/^v/,'')+' · '+Object.keys(d.routes).length+' HTTP routes checked · '+d.grades.length+' grade records processed (recorded run)';
 }catch{}
})();
