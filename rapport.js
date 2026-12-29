/* Moteur du rapport d'inspection VERIP ETANCHEITE. Même modèle maître que le rapport de recherche de fuite (en-tête, pied de page, styles, logo).
   Fonctionne dans le navigateur et dans Node. R = données du rapport, images = {id:{bytes,w,h,ext}}. */
(function(g){'use strict';
const W=10360,B='2871BA',GR='E8E8E8',OR='C9A84C',KK='7A6520',EMU=635;
const GRAV={'Urgent':['EE0000','Urgent'],'À surveiller':['E07A1F','À surveiller'],'Mineur':['99CC00','Mineur']};
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'');
const r=(t,o={})=>`<w:r><w:rPr>${o.b?'<w:b/><w:bCs/>':''}${o.i?'<w:i/><w:iCs/>':''}${o.c?`<w:color w:val="${o.c}"/>`:''}${o.s?`<w:sz w:val="${o.s}"/><w:szCs w:val="${o.s}"/>`:''}</w:rPr>${String(t??'').split('\n').map((x,i)=>(i?'<w:br/>':'')+`<w:t xml:space="preserve">${esc(x)}</w:t>`).join('')}</w:r>`;
const p=(runs,o={})=>`<w:p><w:pPr>${o.st?`<w:pStyle w:val="${o.st}"/>`:''}${o.kn?'<w:keepNext/>':''}<w:keepLines/>${o.pb?'<w:pageBreakBefore/>':''}${o.or?`<w:pBdr><w:bottom w:val="single" w:sz="8" w:space="1" w:color="${OR}"/></w:pBdr>`:''}<w:spacing w:before="${o.av||0}" w:after="${o.ap||0}"/>${o.al?`<w:jc w:val="${o.al}"/>`:''}${o.niv!=null?`<w:outlineLvl w:val="${o.niv}"/>`:''}</w:pPr>${Array.isArray(runs)?runs.join(''):runs}</w:p>`;
const vide=(n=80,kn)=>`<w:p><w:pPr>${kn?'<w:keepNext/>':''}<w:spacing w:before="0" w:after="0" w:line="${n}" w:lineRule="exact"/></w:pPr></w:p>`;
const c=(w,ps,o={})=>`<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${o.span?`<w:gridSpan w:val="${o.span}"/>`:''}${o.f?`<w:shd w:val="clear" w:color="auto" w:fill="${o.f}"/>`:''}<w:tcMar><w:top w:w="${o.m??60}" w:type="dxa"/><w:left w:w="${o.ml??120}" w:type="dxa"/><w:bottom w:w="${o.m??60}" w:type="dxa"/><w:right w:w="${o.ml??120}" w:type="dxa"/></w:tcMar>${o.va?`<w:vAlign w:val="${o.va}"/>`:''}</w:tcPr>${ps}</w:tc>`;
const tr=(cs,o={})=>`<w:tr><w:trPr><w:cantSplit/>${o.t?'<w:tblHeader/>':''}</w:trPr>${cs.join('')}</w:tr>`;
const tbl=(ws,rows,o={})=>{const bd=o.sans?'none" w:sz="0" w:space="0" w:color="FFFFFF':'single" w:sz="4" w:space="0" w:color="CCCCCC';return`<w:tbl><w:tblPr><w:tblW w:w="${ws.reduce((a,b)=>a+b)}" w:type="dxa"/>${o.al?`<w:jc w:val="${o.al}"/>`:''}<w:tblBorders>${['top','left','bottom','right','insideH','insideV'].map(k=>`<w:${k} w:val="${bd}"/>`).join('')}</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${ws.map(w=>`<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>${rows.join('')}</w:tbl>`;};
const barre=t=>tbl([W],[tr([c(W,p(r(t,{b:1,c:'FFFFFF',s:24}),{kn:1,niv:0}),{f:B,m:100,ml:180})])],{sans:1})+vide(120,1);
const bandeau=(t,pb)=>(pb?`<w:p><w:pPr><w:pageBreakBefore/><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/></w:pPr></w:p>`:vide(200))+tbl([W],[tr([c(W,p(r(t,{b:1,c:'FFFFFF',s:24}),{kn:1,niv:0}),{f:B,m:100,ml:180})])],{sans:1})+vide(120,1);
const sousB=(t,s)=>tbl([W],[tr([c(W,p(r(t,{b:1,c:'FFFFFF'}),{kn:1,niv:1})+(s?p(r(s,{c:'FFFFFF',s:18}),{kn:1}):''),{f:B,m:80,ml:180})])],{sans:1})+vide(80,1);
const tete=(ws,ts,al=[])=>tr(ts.map((t,i)=>c(ws[i],p(r(t,{b:1,c:'FFFFFF',s:18}),{kn:1,al:al[i]}),{f:B})),{t:1});
const bloc=x=>tbl([W],[tr([c(W,x+vide(20),{m:0,ml:0})])],{sans:1})+vide(60);
const past=(gv)=>{const x=GRAV[gv]||['9AA3B2',gv||'Gravité à préciser'];return r('● ',{c:x[0],s:24})+r(x[1],{b:1,s:18});};
const nb=n=>n==null||n===''?'à mesurer':Number(n).toLocaleString('fr-FR',{maximumFractionDigits:2}).replace(/\u202f|\u00a0/g,' ');
const eur=n=>Number(n).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/\u202f|\u00a0/g,' ')+' €';
function construire(R,images){const media=[];let n=0;
  const img=(id,cx)=>{const m=images[id],h=Math.round(cx*m.h/m.w);n++;const rid='rIdRi'+n,nom='ri_'+n+'.'+m.ext;media.push({rid,nom,bytes:m.bytes});cx=Math.round(cx);
    return`<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${h}"/><wp:docPr id="${900+n}" name="Photo ${n}" descr="${esc(m.alt||'')}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${900+n}" name="${nom}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;};
  /* Deux photos par ligne, même hauteur, entières : la largeur de chaque case suit la photo, donc ni rognage, ni déformation, ni vide. */
  const deux=l=>{l=l.filter(x=>images[x.id]);return[l.slice(0,2),l.slice(2)];};
  const photos=l=>{let o='';l=l.filter(x=>images[x.id]);const ESP=120,HM=5400;for(let i=0;i<l.length;i+=2){const paire=l.slice(i,i+2),q=paire.map(x=>images[x.id].w/images[x.id].h),dispo=(W-ESP)/2*paire.length-(paire.length>1?0:0);
      const h=Math.min(HM,dispo/q.reduce((a,b)=>a+b)),ws=q.map(x=>Math.round(x*h)),cel=[],cl=[],gr=[];
      paire.forEach((x,k)=>{if(k){gr.push(ESP);cel.push(c(ESP,p(''),{m:0,ml:0}));cl.push(c(ESP,p(''),{m:0,ml:0}));}gr.push(ws[k]);cel.push(c(ws[k],p(img(x.id,ws[k]*EMU),{kn:1}),{m:0,ml:0}));cl.push(c(ws[k],p([r(x.code,{b:1,s:18,c:B}),r(x.legende?'  '+x.legende:'',{s:18})]),{m:40,ml:0}));});
      o+=tbl(gr,[tr(cel),tr(cl)],{sans:1,al:'center'})+vide(100);}return o;};
  const pave=(t,x)=>!x?'':p(r(t,{b:1,c:KK}),{kn:1})+p(r(x),{ap:40});
  let x=R.enteteTable.replace('@@QUALIBAT@@',images.qualibat?()=>img('qualibat',575000):'')+vide(160);
  // identification
  const a=Math.round(W/2),b=W-a,li=(k,v)=>p([r(k,{b:1,s:18}),r(v||'à compléter',{s:18})],{ap:60});
  x+=tbl([a,b],[tete([a,b],["DONNEUR D'ORDRE",'SITE INSPECTÉ']),
    tr([c(a,p(r(R.client,{b:1}),{ap:60})+li('Adresse : ',R.clientAdresse)+li('Type : ',R.clientType)),c(b,p(r(R.site,{b:1}),{ap:60})+li('Adresse : ',R.adresse)+li('Toitures : ',R.toitures.map(t=>t.court||t.id+' ('+t.batiment+')').join(', ')),{f:GR})]),
    tr([c(a,li('N° de rapport : ',R.num)+li("Date de l'inspection : ",R.date)),c(b,li('Inspecteur : ',R.inspecteur)+li('Statut : ',R.valide?'Validé le '+R.valide:'Aperçu avant validation'),{f:GR})])]);
  x+=p('',{or:1,ap:160});
  // synthèse
  const D=R.defauts,cp=k=>D.filter(d=>d.gravite===k).length;
  x+=tbl([W],[tr([c(W,p(r('SYNTHÈSE',{b:1,c:'FFFFFF',s:24}),{kn:1}),{f:B,m:100,ml:180})])],{sans:1})+vide(120,1);
  const t3=[3453,3453,3454],co=['Urgent','À surveiller','Mineur'];
  x+=tbl(t3,[tr(co.map((k,i)=>c(t3[i],p(r(String(cp(k)),{b:1,s:40,c:GRAV[k][0]}),{al:'center'})+p(r({'Urgent':'désordre'+(cp(k)>1?'s':'')+' à traiter en urgence','À surveiller':'désordre'+(cp(k)>1?'s':'')+' à surveiller','Mineur':'désordre'+(cp(k)>1?'s':'')+' mineur'+(cp(k)>1?'s':'')}[k],{s:18}),{al:'center'}),{m:80})))])+vide(120);
  R.synthese.forEach(s=>{x+=p(r(s),{ap:80});});
  // 1 mission
  let k=1;x+=bandeau(k+++'. OBJET DE LA MISSION');
  x+=p(r(R.objet),{ap:120});const m2=[3200,W-3200];
  x+=tbl(m2,R.mission.map(([q,v])=>tr([c(m2[0],p(r(q,{b:1,s:18})),{f:GR}),c(m2[1],p(r(v||'à compléter',{s:18})))])));
  // toitures
  x+=bandeau(k+++'. TOITURES INSPECTÉES',true);if(!R.toitures.length)x+=p(r('Métrés non relevés.',{i:1,s:18}));
  R.toitures.forEach((t,i)=>{x+=(i?vide(160):'')+sousB(t.titre||'Toiture '+t.id+' – '+t.batiment,t.description);const L=5700,M=W-L,q=[2900,M-2900];
    const pl=!!images[t.plan],g=pl?2700:3200,dr=pl?M-2860:W-3200;const inter=t.metres.length?tbl([g,dr],t.metres.map(([u,v])=>tr([c(g,p(r(u,{s:18})),{f:GR,m:50}),c(dr,p(r(v,{b:1,s:18}),pl?{al:'right'}:{}),{m:50})]))):p(r('Métrés non relevés pour cette toiture.',{i:1,s:18}));
    x+=images[t.plan]?tbl([L,M],[tr([c(L,p(img(t.plan,(L-160)*EMU))+p(r(t.planLegende,{s:16,i:1}),{av:40}),{m:0,ml:0}),c(M,inter+p(''),{m:0,ml:0})])],{sans:1}):inter;});
  // désordres
  const saut=`<w:p><w:pPr><w:pageBreakBefore/><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/></w:pPr></w:p>`;x+=saut;let bt=barre(k+++'. DÉSORDRES CONSTATÉS');
  D.forEach((d,i)=>{const[f1,f2]=deux(d.photos);let y=sousB([d.code,[d.element,d.desordre].filter(Boolean).join(' : ')].filter(Boolean).join(' – '),[d.localisation,d.quantite].filter(Boolean).join(' · '));
    y+=tbl([2600,W-2600],[tr([c(2600,p(r('Gravité',{b:1,c:KK}),{kn:1})+p(past(d.gravite))),c(W-2600,(pave('Constat :',d.observation)+pave('Préconisation :',d.preconisation)||p('')),{f:GR})])])+vide(120,1)+photos(f1);x+=(i?vide(80):'')+bloc(bt+y)+photos(f2);bt='';});
  if(!D.length)x+=bt+p(r('Aucun désordre relevé lors de cette inspection.'));
  if(R.sondages.length){bt=barre(k+++'. SONDAGES');x+=vide(160);R.sondages.forEach(s=>{const[f1,f2]=deux(s.photos);x+=bloc(bt+sousB(s.code+' – Sondage destructif',s.localisation)+tbl([a,b],[tr([c(a,pave('Composition relevée :',s.composition||'non relevée')),c(b,(pave('Résultat :',s.resultat)+pave('Humidité :',s.humidite)||p('')),{f:GR})])])+vide(120,1)+photos(f1))+photos(f2);bt='';});}
  if(R.observations.length){bt=barre(k+++'. ESSAIS ET OBSERVATIONS');x+=vide(160);R.observations.forEach((o,i)=>{const[f1,f2]=deux(o.photos);x+=(i?vide(80):'')+bloc(bt+p(r(o.titre,{b:1,c:KK}),{kn:1})+(o.texte?p(r(o.texte),{ap:120}):vide(80,1))+photos(f1))+photos(f2);bt='';});}
  // tableau de synthèse
  if(D.length){const w5=[900,3100,3260,1500,1600];x+=bandeau(k+++'. TABLEAU DES DÉSORDRES')+tbl(w5,[tete(w5,['Repère','Désordre','Localisation','Gravité','Photos'])].concat(D.map((d,i)=>tr([c(w5[0],p(r(d.code,{b:1,s:18}))),c(w5[1],p(r([d.element,d.desordre].filter(Boolean).join(' : '),{s:18}))),c(w5[2],p(r(d.localisation||'à préciser',{s:18}))),c(w5[3],p(past(d.gravite))),c(w5[4],p(r(d.photos.map(f=>f.code).join(', ')||'aucune',{s:18})))]))));}
  // travaux
  // les quantités figurent seulement au titre 2 (métrés) : pas de tableau de postes ici (demande du 29/12/2026)
  if(R.travaux.length){x+=bandeau(k+++'. TRAVAUX PRÉCONISÉS');R.travaux.forEach((sc,i)=>{x+=(i?vide(160):'')+sousB('Solution '+sc.id+' – '+sc.nom,sc.raison);});x+=vide(160);}
  // conclusion
  let z=barre(k+++'. CONCLUSION')+R.conclusion.map(q=>p(r(q),{ap:120})).join('');
  if(R.preconisations.length)z+=tbl([W],[tr([c(W,p(r('Nous préconisons, par ordre de priorité :',{b:1}),{ap:80,kn:1})+R.preconisations.map((q,i)=>p(r((i+1)+'. '+q),{ap:80})).join(''),{m:120})])]);
  z+=p('',{or:1,ap:200,kn:1})+p(r('Fait à Marseille, le '+R.faitLe,{b:1,c:KK,s:24}),{al:'right',ap:700,kn:1})+p(r(R.inspecteur,{b:1,c:KK,s:24}),{al:'right'});
  x+=vide(200)+(R.conclusion.concat(R.preconisations).join('').length<3000?bloc(z):z);
  return{corps:x,media};}
async function generer(JSZip,maitre,R,images){const z=await JSZip.loadAsync(maitre);const doc=await z.file('word/document.xml').async('string');
  const i=doc.indexOf('<w:body>')+8,t0=doc.indexOf('<w:tbl>'),t1=doc.indexOf('</w:tbl>',t0)+8;const sect=doc.slice(doc.lastIndexOf('<w:sectPr'),doc.indexOf('</w:body>'));
  R.enteteTable=doc.slice(t0,t1).replace('Recherche et Détection de Fuites ','Inspection et expertise d’étanchéité');
  if(images.qualibat){const q=images.qualibat;let e=R.enteteTable;
    e=e.replace('<w:gridCol w:w="5762"/>','<w:gridCol w:w="3662"/><w:gridCol w:w="2100"/>').replace('<w:tcW w:w="5762" w:type="dxa"/>','<w:tcW w:w="3662" w:type="dxa"/>').replace(/(<w:tcMar>(?:(?!<\/w:tcMar>).)*?)<w:right w:w="400"/,'$1<w:right w:w="40"');
    const f=e.lastIndexOf('</w:tr>');R.enteteTable=e.slice(0,f)+c(2100,p('@@QUALIBAT@@',{al:'right'}),{f:B,m:160,ml:160,va:'top'})+e.slice(f);}
  const o=construire(R,images);z.file('word/document.xml',doc.slice(0,i)+o.corps+sect+doc.slice(doc.indexOf('</w:body>')));
  let hd=await z.file('word/header1.xml').async('string');const hi=hd.indexOf('<w:tbl>');
  z.file('word/header1.xml',hd.slice(0,hi)+`<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="12" w:space="4" w:color="1A3A6B"/></w:pBdr><w:tabs><w:tab w:val="right" w:pos="${W}"/></w:tabs><w:spacing w:before="320" w:after="160"/></w:pPr>${r(R.valide?'':(R.mention||'Aperçu avant validation'),{b:1,c:'EE0000',s:18})}<w:r><w:tab/></w:r>${r('Rapport d’inspection '+R.num,{b:1,c:'2E6DB4',s:24})}</w:p></w:hdr>`);
  let rel=await z.file('word/_rels/document.xml.rels').async('string');rel=rel.replace(/<Relationship [^>]*rf_photo[^>]*\/>/g,'').replace('</Relationships>',o.media.map(m=>`<Relationship Id="${m.rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${m.nom}"/>`).join('')+'</Relationships>');z.file('word/_rels/document.xml.rels',rel);
  Object.keys(z.files).filter(f=>/rf_photo/.test(f)).forEach(f=>z.remove(f));o.media.forEach(m=>z.file('word/media/'+m.nom,m.bytes));
  let ct=await z.file('[Content_Types].xml').async('string');for(const[e,t]of[['jpg','image/jpeg'],['jpeg','image/jpeg'],['png','image/png']])if(!new RegExp('Extension="'+e+'"','i').test(ct))ct=ct.replace(/(<Types[^>]*>)/,`$1<Default Extension="${e}" ContentType="${t}"/>`);z.file('[Content_Types].xml',ct);
  const q=new JSZip();for(const f of Object.keys(z.files))if(!z.files[f].dir)q.file(f,await z.file(f).async('uint8array'),{createFolders:false});return q.generateAsync({type:'uint8array',compression:'DEFLATE'});}
g.RAPINSP={generer};if(typeof module!=='undefined')module.exports=g.RAPINSP;})(typeof window!=='undefined'?window:globalThis);
