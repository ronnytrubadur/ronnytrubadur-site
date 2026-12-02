(()=>{"use strict";
const $=id=>document.getElementById(id),canvas=$("card"),ctx=canvas.getContext("2d"),site="https://www.ronnytrubadur.no/";
const labels={there:["JEG VAR DER!"],music:["EN KVELD MED","LIVEMUSIKK"],bingo:["MUSIKKBINGO","MED RONNY"]};
let version=0,readyFile=null,readyBlob=null,imageURL=null,artist=null;
function status(text,error=false){$("status").textContent=text;$("status").classList.toggle("error",error);}
function fitted(text,x,y,max,size,font,weight,color){ctx.fillStyle=color;let n=size;do{ctx.font=weight+" "+n+"px "+font;if(ctx.measureText(text).width<=max)break;n-=2;}while(n>24);ctx.fillText(text,x,y);}
function crop(im,x,y,w,h){const scale=Math.max(w/im.naturalWidth,h/im.naturalHeight),sw=w/scale,sh=h/scale;const sx=Math.max(0,(im.naturalWidth-sw)*0.5),sy=Math.max(0,(im.naturalHeight-sh)*0.30);ctx.drawImage(im,sx,sy,sw,sh,x,y,w,h);}
function qr(x,y,size){if(typeof qrcode!=="function")return false;try{const q=qrcode(0,"M");q.addData(site);q.make();const n=q.getModuleCount(),step=Math.floor(size/(n+8)),actual=(n+8)*step;ctx.fillStyle="#fff";ctx.fillRect(x,y,actual,actual);ctx.fillStyle="#0E0D0B";for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))ctx.fillRect(x+(c+4)*step,y+(r+4)*step,step,step);return true;}catch{return false;}}
function draw(format,message,photo){const w=1080,h=format==="post"?1350:1920,story=format!=="post";canvas.width=w;canvas.height=h;
ctx.fillStyle="#0E0D0B";ctx.fillRect(0,0,w,h);ctx.textBaseline="alphabetic";
const inset=story?88:54,photoY=story?205:140,photoEnd=story?1120:760,photoHeight=photoEnd-photoY;
if(photo){crop(photo,0,photoY,w,photoHeight);const gradient=ctx.createLinearGradient(0,photoY,0,photoEnd);gradient.addColorStop(0,"rgba(14,13,11,.28)");gradient.addColorStop(.67,"rgba(14,13,11,0)");gradient.addColorStop(1,"#0E0D0B");ctx.fillStyle=gradient;ctx.fillRect(0,photoY,w,photoHeight);}
else{ctx.textAlign="center";const gradient=ctx.createLinearGradient(0,photoY,w,photoEnd);gradient.addColorStop(0,"#38281D");gradient.addColorStop(1,"#0E0D0B");ctx.fillStyle=gradient;ctx.fillRect(0,photoY,w,photoHeight);ctx.strokeStyle="#C88A3D";ctx.lineWidth=3;for(let k=0;k<4;k++){ctx.strokeRect(180+k*35,photoY+55+k*35,720-k*70,photoHeight-110-k*70);}fitted("RONNY",w/2,photoY+photoHeight*.48,700,150,'Oswald, sans-serif',700,"#F3EBDD");fitted("TRUBADUR",w/2,photoY+photoHeight*.70,700,105,'Oswald, sans-serif',600,"#C88A3D");}
ctx.textAlign="left";ctx.fillStyle="#0E0D0B";ctx.fillRect(0,0,w,photoY);ctx.fillStyle="#C88A3D";ctx.fillRect(inset,story?136:98,68,5);
fitted("RONNY TRUBADUR",inset,story?116:78,w-inset*2,48,'Oswald, sans-serif',600,"#C88A3D");
const lines=labels[message]||labels.there,first=photoEnd+(story?115:86),lineH=story?110:82;
lines.forEach((line,i)=>fitted(line,inset,first+i*lineH,w-inset*2,story?112:90,'Oswald, sans-serif',700,"#F3EBDD"));
const divider=photoEnd+(story?275:222);ctx.fillStyle="#C88A3D";ctx.fillRect(inset,divider,w-inset*2,3);
const footerY=story?1535:1090;
fitted("LIVEMUSIKK  /  ALLSANG",inset,footerY,w-inset*2,34,'Inter, sans-serif',600,"#B7AA9A");
fitted("ronnytrubadur.no",inset,footerY+66,w-inset*2-205,56,'Oswald, sans-serif',600,"#F3EBDD");
fitted("@ronnytrubadur",inset,footerY+118,w-inset*2-205,34,'Inter, sans-serif',500,"#C88A3D");
qr(w-inset-178,footerY-12,178);
}
function invalidate(){readyFile=null;readyBlob=null;if(imageURL){URL.revokeObjectURL(imageURL);imageURL=null;}$("fallback").hidden=true;$("saved-preview").removeAttribute("src");$("share-card").disabled=true;$("save-card").disabled=true;}
async function render(){const serial=++version;invalidate();status("Klargjør bildet …");try{
draw($("format").value,$("message").value,artist);
const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));if(serial!==version)return;if(!blob)throw Error("Bildet kunne ikke lages.");
readyBlob=blob;const filename="ronny-trubadur-"+($("format").value==="post"?"innlegg":"story")+".png";try{readyFile=new File([blob],filename,{type:"image/png"})}catch{readyFile=null}
imageURL=URL.createObjectURL(blob);$("save-card").disabled=false;let canShare=false;try{canShare=!!(readyFile&&navigator.share&&navigator.canShare&&navigator.canShare({files:[readyFile]}));}catch{}
$("share-card").disabled=!canShare;status(canShare?"Minnekortet er klart.":"Minnekortet er klart. Bruk «Lagre bilde» for å dele i en app.");
}catch{if(serial===version)status("Kunne ikke klargjøre bildet. Prøv å velge format på nytt.",true);}}
function showFallback(){if(!imageURL)return;$("saved-preview").src=imageURL;$("fallback").hidden=false;}
$("share-card").onclick=async()=>{if(!readyFile)return;const file=readyFile;try{await navigator.share({files:[file]});status("Minnekortet ble sendt til delingsfunksjonen.");}catch(error){if(error&&error.name==="AbortError")return;showFallback();status("Direktedeling var ikke tilgjengelig. Lagre bildet og del det fra appen.",true);}};
$("save-card").onclick=()=>{if(!readyBlob||!imageURL)return;const a=document.createElement("a");a.href=imageURL;a.download=readyFile?.name||"ronny-trubadur-minnekort.png";document.body.appendChild(a);a.click();a.remove();showFallback();status("Bruk bildet fra nedlastinger, eller hold fingeren på forhåndsvisningen for å lagre.");};
$("copy-caption").onclick=async()=>{const input=$("caption");try{await navigator.clipboard.writeText(input.value);$("copy-status").textContent="Tekst og lenke kopiert.";}catch{input.focus();input.select();$("copy-status").textContent="Marker og kopier teksten manuelt.";}};
$("format").onchange=render;$("message").onchange=render;
const selection=new URLSearchParams(location.hash.slice(1)).get("type");if(selection==="bingo")$("message").value="bingo";
function loadPhoto(){return new Promise(resolve=>{const im=new Image();let settled=false;const finish=v=>{if(settled)return;settled=true;clearTimeout(timer);resolve(v)};const timer=setTimeout(()=>finish(null),4500);im.onload=()=>finish(im);im.onerror=()=>finish(null);im.src="/ronny-trubadur-portrett.jpg";});}
function loadFonts(){if(!document.fonts)return Promise.resolve();return Promise.race([Promise.all([document.fonts.load('700 112px Oswald'),document.fonts.load('600 56px Oswald'),document.fonts.load('600 34px Inter')]).catch(()=>{}),new Promise(resolve=>setTimeout(resolve,2500))]);}
Promise.all([loadPhoto(),loadFonts()]).then(([photo])=>{artist=photo;render();}).catch(()=>render());
})();