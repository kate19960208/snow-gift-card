'use strict';
const fs=require('node:fs'),p=require('node:path');
const [input,output]=process.argv.slice(2);
if(!input||!output||!output.toLowerCase().endsWith('.html'))throw Error('node make.cjs settings.json new.html');
const cfg=JSON.parse(fs.readFileSync(input,'utf8').replace(/^\uFEFF/,''));
for(const k of Object.keys(cfg))if(!['nickname','wish','treeColor','boxColor','shape','tiers','gift','image','giftName'].includes(k))throw Error('未知参数 '+k);
const template=p.join(__dirname,'../assets/base.html');
let html=fs.readFileSync(template,'utf8');
function edit(old,value){
 if(!html.includes(old))throw Error('模板不匹配 '+old);
 html=html.replace(old,()=>value)
}
function section(begin,end,fn){
 const a=html.indexOf(begin),b=html.indexOf(end,a);
 if(a<0||b<a)throw Error(begin);
 const old=html.slice(a,b);edit(old,fn(old))
}
const safe=x=>JSON.stringify(x).replaceAll('<','\\u003c');
function field(s,n){
 if(typeof s!=='string'||!s.trim()||s.length>n)throw Error('请提供非空文本，长度上限 '+n);
 return s.trim()
}
if(cfg.nickname!==undefined||cfg.wish!==undefined){
 const old=html.match(/id="initial">([^<]+)<\/script>/)[1], [n,w]=JSON.parse(old);
 edit(old,safe([field(cfg.nickname??n,16),field(cfg.wish??w,88)]))
}
const {shape='pine',tiers=8,gift=cfg.image?'image':'globe'}=cfg;
if(!['pine','slim','full','cone'].includes(shape)||!Number.isInteger(tiers)||tiers<3||tiers>14)throw Error('树形或层数不支持');
if(shape!=='pine'||tiers!==8){
 const width={pine:1,slim:.77,full:1.09,cone:.98}[shape];
 edit('h*8+.19*Math.sin(a*5)', 'h*'+tiers+'+.19*Math.sin(a*5)');
 edit('(.013+.393*treeH**.91)*(.68+.32*pineTier(treeH,a))',width+'*(.013+.393*treeH**.91)*'+(shape==='cone'?'1':'(.68+.32*pineTier(treeH,a))'));
 edit('return (.013+.393*h**.91)*contour','return '+width+'*(.013+.393*h**.91)*'+(shape==='cone'?'.99':'contour'));
 edit('Math.sin(T*h*8)','Math.sin(T*h*'+tiers+')');
 edit('S*(.012+.38*h)','S*'+width+'*(.012+.38*h)')
}
function palette(hex){
 if(!/^#[a-f0-9]{6}$/i.test(hex))throw Error('颜色须为 #RRGGBB');
 const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16));
 return (level=1,white=0)=>'#'+rgb.map(x=>Math.round(Math.min(255,x*level*(1-white)+255*white)).toString(16).padStart(2,'0')).join('')
}
if(cfg.treeColor){
 const f=palette(cfg.treeColor);
 // Only the tree uses the new sprites. The background and handwriting share the originals.
 edit('function dot(x,y,r,a,k=1)',"const treeTint=lights.push(sprite('"+f()+"'))-1,treeSoft=lights.push(sprite('"+f(1,.28)+"'))-1;\nfunction dot(x,y,r,a,k=1)");
 section('function risingSilk','function starIgnition',s=>s.replaceAll('?10:1','?treeTint:1').replaceAll(',10);',',treeTint);').replaceAll(',11);',',treeSoft);').replaceAll('#ffb8d9',f(1,.4)).replaceAll('#ffc1d900',f()+'00'));
 edit('if(box>.16+v*.68)',"if(k===4||k===10||k===11)k=k===11?treeSoft:treeTint;\n if(box>.16+v*.68)");
 edit('pulse*.095,i%2?10:1','pulse*.095,i%2?treeTint:1');
 edit('box>.6?0:4','box>.6?0:tree?treeTint:4');
 edit('stage===2?iceIndex:4)','stage===2?iceIndex:tree?treeTint:4)');
 edit('q>.3?4:1','q>.3?(tree?treeTint:4):1');
 edit('.58*flash,4)', '.58*flash,treeTint)');
 edit('.17,4);','.17,treeTint);');
 edit("['#ffde99','#ffbbdd'][k===4?1:0]","k===treeTint?'"+f(1,.48)+"':['#ffde99','#ffbbdd'][k===4?1:0]")
}
if(cfg.boxColor){
 const f=palette(cfg.boxColor);
 const levels={'#c31032':1.12,'#8c0627':.76,'#c30830':1,'#54031b':.43,'#80001f':.66,'#380317':.27,'#580019':.45,'#760724':.62,'#a50925':.81,'#dd0e35':1,'#ff2849':1.18,'#ff6461':1.4,'#eb4151':1.26,'#26000c':.19,'#631023':.38,'#190015':.12};
 section('function grit()', 'const silkDust=grit()',s=>s.replace(/#[a-f0-9]{6}/gi,v=>levels[v]?f(levels[v]):v));
 edit("['#ff3520','#9b0007'],['#ff9040','#e80b10']",JSON.stringify([[f(1,.34),f(.78)],[f(1,.52),f()]]).slice(1,-1))
}
if(!['globe','heart','image'].includes(gift)||cfg.image&&gift!=='image')throw Error('礼物类型与图片不匹配');
if(gift!=='globe'||cfg.giftName){
 const name=field(cfg.giftName??(gift==='heart'?'心愿吊坠':gift==='image'?'惊喜':'水晶球'),5);
 if(!/^[\p{L}\p{N} ]+$/u.test(name))throw Error('礼物名请用中英文或数字');
 html=html.replaceAll('水晶球',name)
}
if(gift!=='globe'){
 let render;
 if(gift==='image'){
  const file=p.resolve(p.dirname(input),cfg.image),type={'.png':'png','.webp':'webp','.jpg':'jpeg','.jpeg':'jpeg'}[p.extname(file).toLowerCase()];
  if(!type)throw Error('仅支持 PNG、WebP、JPEG');
  const data=fs.readFileSync(file);
  if(!(type==='png'?data.toString('hex',0,8)==='89504e470d0a1a0a':type==='webp'?data.toString('ascii',8,12)==='WEBP':data[0]===255&&data[1]===216))throw Error('图片格式错误');
  render="const keepsake=new Image();keepsake.src='data:image/"+type+";base64,"+data.toString('base64')+"';\nfunction present(){if(!keepsake.naturalWidth)return;const k=188/Math.max(keepsake.width,keepsake.height);c.scale(k,k);c.drawImage(keepsake,-keepsake.width/2,-keepsake.height/2)}"
 }else render=fs.readFileSync(p.join(__dirname,'../assets/heart.js'),'utf8');
 edit('function globe(x,y,r,opacity,turn){',render+'\nfunction globe(x,y,r,opacity,turn){');
 edit('globe(X,ay,ar,seen,Math.sin(t*.54));',"if(seen>0){c.save();c.globalCompositeOperation='source-over';c.globalAlpha=seen;c.translate(X,ay);c.rotate(.045*Math.sin(t*.54)+lean*.08);c.scale(ar/100,ar/100);c.shadowColor='#ffe9bf77';c.shadowBlur=14;present();c.restore()}")
}
fs.mkdirSync(p.dirname(output),{recursive:true});
fs.writeFileSync(output,html,{flag:'wx'});
console.log(p.resolve(output));

