'use strict';
const $=id=>document.getElementById(id);
async function main(){
 try{
  const response=await fetch('runtime.json');if(!response.ok)throw Error('Execution record unavailable.');
  const data=await response.json();
  $('runtime').textContent='$ node --version\n'+data.node+'\n$ node record.js\nPlatform: '+data.platform+'\nHTTP checks: '+Object.keys(data.routes).length+'\nRecorded: '+new Date(data.recordedAt).toLocaleString()+'\nSource: local Node execution';
  $('files').textContent=data.files.length+' files';
  $('grades').textContent=data.grades.length+' students';
  $('modules').textContent=data.modules.length+' variants';
  const buttons=[];
  function show(path){
   const item=data.routes[path];
   $('status').textContent=item.status+' '+(item.status===404?'Not Found':'OK')+' · '+item.ms+' ms';
   $('status').classList.toggle('bad',item.status===404);
   $('content-type').textContent=item.type;
   $('body').textContent=item.body;
   buttons.forEach(b=>{const active=b.dataset.path===path;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  }
  Object.keys(data.routes).forEach(path=>{const b=document.createElement('button');b.type='button';b.dataset.path=path;b.textContent='GET '+path;b.addEventListener('click',()=>show(path));buttons.push(b);$('route-buttons').append(b);});show('/');
 }catch(error){$('runtime').textContent=error.message;$('body').textContent='Open the workshop to view the source and run the server.';}
}
main();
