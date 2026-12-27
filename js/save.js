// save.js - localStorage save
// ---------- save ----------
function save(){
 if(saveOff)return;
 try{
  const fObj=(typeof furnaces!=='undefined'&&furnaces.size)?Object.fromEntries(furnaces):undefined;
  const cObj=(typeof chests!=='undefined'&&chests.size)?Object.fromEntries(chests):undefined;
  const wObj=(typeof wear!=='undefined')?wear:undefined;
  localStorage.setItem(SAVEKEY,JSON.stringify({v:2,s:SEED,sl:String(SEEDL),mode,hp,clock,kills,inv,tools,wear:wObj,furn:fObj,chst:cObj,spawn,o:objI,bk:bruteKills,f:food,sa:sat,ate:ate,zs:sleeps,
   e:Object.fromEntries([...edits].map(([k,m])=>[k,Object.fromEntries(m)])),
   p:dead?[spawn[0],spawn[1],spawn[2],0,0]:[P.x,P.y,P.z,yaw,pitch]}));
 }catch(e){}
 dirtySave=false;
}
setInterval(()=>{if(running||dirtySave)save()},5000);
addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});

