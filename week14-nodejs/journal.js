'use strict';
const $=id=>document.getElementById(id);
async function main(){
 try{
  const data=window.NodeWorkshopData||await fetch('runtime.json').then(r=>{if(!r.ok)throw Error('Execution record unavailable.');return r.json();});
  $('runtime').textContent='$ node --version\n'+data.node+'\n$ npm test\nPlatform: '+data.platform+'\nHTTP checks: '+data.verification.filter(r=>r.pass).length+'/'+data.verification.length+' passed\nSnapshot: '+new Date(data.recordedAt).toLocaleString()+'\nSource: local Node execution';
  $('files').textContent=data.files.length+' files';$('grades').textContent=data.grades.length+' students';$('modules').textContent=data.modules.length+' variants';
  $('verification').replaceChildren(...data.verification.map(r=>{const row=document.createElement('div');row.className='check-row';const label=document.createElement('span'),status=document.createElement('b');label.textContent=r.method+' '+r.path;status.textContent=r.status+(r.pass?' PASS':' FAIL');row.append(label,status);return row;}));
  const buttons=[];let mode='recorded',selected='/',request=0;
  const statusName=n=>({200:'OK',400:'Bad Request',404:'Not Found',405:'Method Not Allowed'}[n]||'Response');
  async function show(path){
   selected=path;const token=++request;$('body').textContent='Loading…';
   try{
    let item=data.routes[path];
    if(mode==='preview'){const t=performance.now(),result=await LabProtocol.dispatch('GET',path,LabProtocol.browserContext(data.data));item={status:result.status,type:result.headers['content-type'],body:result.body,ms:+(performance.now()-t).toFixed(2)};}
    if(token!==request)return;
    if(!item){const row=data.verification.find(r=>r.path===path&&r.method==='GET');item={status:row.status,type:'Status verified in local integration test',body:'Full response body was not retained in this snapshot. Select Browser execution to generate a new response.',ms:null};}
    $('status').textContent=item.status+' '+statusName(item.status)+(item.ms!==null?' · '+item.ms+' ms':'');
    $('status').classList.toggle('bad',item.status>=400);$('content-type').textContent=(mode==='preview'?'Browser execution · ':'Recorded Node · ')+item.type;$('body').textContent=item.body;
    buttons.forEach(b=>{const active=b.dataset.path===path;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
   }catch(error){if(token===request)$('body').textContent=error.message;}
  }
  for(const check of data.verification.filter(r=>r.method==='GET')){const path=check.path,b=document.createElement('button');b.type='button';b.dataset.path=path;b.textContent='GET '+path;b.addEventListener('click',()=>show(path));buttons.push(b);$('route-buttons').append(b);}
  for(const id of ['recorded','preview'])$(id).onclick=()=>{mode=id;for(const key of ['recorded','preview']){$(key).classList.toggle('active',mode===key);$(key).setAttribute('aria-pressed',String(mode===key));}show(selected);};
  show('/');
 }catch(error){$('runtime').textContent=error.message;$('body').textContent='Open the workshop to view the source and run the server.';}
}
main();