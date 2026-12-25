// Stör guiden: «Visa guiden igen» på ett högt upprullat fartyg och från startmenyn, och flytta rum över en önskebubbla. node tools/prov/guidestor.cjs [375x667]
const V=(process.argv[2]||'390x844').split('x').map(Number);let fel=0;const ok=(v,t)=>{if(!v)fel++;console.log((v?'ok   ':'FEL  ')+t)};
require('./pw.cjs').kor(async(p,b)=>{const v=(ms)=>p.waitForTimeout(ms),e=(f,a)=>p.evaluate(f,a);
 const start=async()=>{await p.goto(b+'/index.html?lang=sv&notch=59,34&testkop=1');await p.waitForFunction(()=>window.__spel);await v(700)};
 const klick=async(id)=>{const r=await e(i=>{const q=__spel.R.HIT.filter(h=>h.id===i||(i.endsWith(':')&&h.id.startsWith(i))).at(-1);return q&&[(q.x+q.w/2)*__spel.R.U,(q.y+q.h/2)*__spel.R.U]},id);if(r)await p.mouse.click(...r);await v(700);return !!r};
 const mal=()=>e(()=>__spel.R.HIT.find(q=>q.guide)?.id);
 // väntar på läget i stället för en fast tid, så att en trög dator inte ger falska fel (högst 6 s)
 const pekar=async(id)=>{for(let i=0;i<60;i++){if(await e(()=>__spel.lage())==='spel'&&await mal()===id)return true;await v(100)}console.log('     ser:',await e(()=>JSON.stringify([__spel.lage(),__spel.P()?.id,__spel.GU(),__spel.W.K.y])));return false};
 await start();await e(()=>{const s=__spel.S();__spel.slutaGuide();s.klass=10;for(let i=0;i<23;i++)if(!s.rum[i])s.rum[i]={...s.rum[0]};__spel.G.spara()});
 await klick('spela');await v(600);for(let i=0;i<4&&await e(()=>__spel.P());i++){await e(()=>__spel.stang());await v(500)}
 await e(()=>{__spel.W.K.y=__spel.W.K.max});await v(300);ok(await e(()=>__spel.W.K.y>50&&!__spel.R.HIT.some(q=>q.id==='rum:0')),'fartyget är upprullat så att receptionen inte syns');
 await e(()=>__spel.oppna('inst'));await v(600);ok(await klick('iguide'),'Visa guiden igen går att trycka på');ok(await pekar('rum:0'),'upprullat fartyg: guiden pekar på första rummet');await p.screenshot({path:require('os').tmpdir()+'/cg-stor.png'});
 for(let i=0;i<14&&await e(()=>!!__spel.GU());i++){const m=await mal();if(!m||!await klick(m))await v(300)}ok(await e(()=>!__spel.GU()),'guiden går att trycka igenom till slutet');
 await e(()=>{const s=__spel;s.V.onsk.length=0;s.W.K.y=0;s.G.guideOnskan();s.V.onsk.length=1;s.V.onsk[0].plats=1;s.V.onsk[0].kvar=40});await v(400);let o=null;for(let k=0;k<20&&!o;k++){await v(100);o=await e(()=>{const q=__spel.R.HIT.find(h=>h.id.startsWith('onsk:'));if(!q)return null;const x=q.x+q.w/2,y=q.y+q.h/2,r=__spel.R.HIT.filter(h=>h.id.startsWith('rum:')&&x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h)[0];return r&&{x:x*__spel.R.U,y:y*__spel.R.U,i:+r.id.slice(4)}})}
 if(!o)ok(false,'ingen önskebubbla över ett rum');else{const fran=2;await e(i=>{const r=__spel.S().rum;r[i]={...r[i],n:7};__spel.oppna('rum',{i})},fran);await v(500);await klick('flytta');await v(300);await p.mouse.click(o.x,o.y);await v(400);ok(await e(i=>__spel.S().rum[i].n===7,o.i),'flytta: rummet hamnar där man trycker, fast en önskan ligger över')}
 await e(()=>__spel.G.spara());await start();await e(()=>__spel.oppna('inst'));await v(600);await klick('iguide');ok(await pekar('rum:0'),'från startmenyn: guiden visas');
 console.log(fel?fel+' FEL':'ALLT OK');
},{viewport:{width:V[0],height:V[1]}}).catch(x=>{console.log('STOPP',x.message);process.exit(1)});
