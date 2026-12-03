import {identityText} from '../public/identity.js';
import {digits,moneyWords,formatBody} from '../public/format.js';
import {PDFDocument,StandardFonts,rgb} from 'pdf-lib';
import {crest} from './crest.js';

export async function makePDF(body,stored,paper){

 const {
  people,
  fingerprint=false,
  loan=null
 }=Array.isArray(stored)?{people:stored}:stored;

 const parties=people.filter(p=>p.role!=='Recomendado');

 const pdf=await PDFDocument.create();

 // Fuente clásica estilo Times New Roman.
 const font=await pdf.embedFont(StandardFonts.TimesRoman);
 const bold=await pdf.embedFont(StandardFonts.TimesRomanBold);

 const image=await pdf.embedJpg(crest);

 let page,y,H=792;

 // CONFIGURACIÓN GENERAL DEL DOCUMENTO.
 const size=12;
 const margin=85; // 3 cm aproximadamente
 const width=612-2*margin;
 const bottom=margin;
 const borderOuter=48;
 const borderInner=52;
 let lineHeight=16;
 let titleSpacing=32;
 let paragraphSpacing=6;

 // CONFIGURACIÓN DE LA MARCA DE AGUA.
 const watermarkWidth=530;
 const watermarkOpacity=0.13;

 const clean=s=>String(s??'')
  .replace(/\r/g,'')
  .replace(/[\u2010-\u2015]/g,'-')
  .replace(/[“”]/g,'"')
  .replace(/[‘’]/g,"'")
  .replace(/[^\x20-\x7e\xa0-\xff\u2022\n]/g,' ');

 const escapeRegex=s=>String(s)
  .replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

 // Resaltar nombres, identificaciones y valores importantes.
 function emphasize(value){

  let text=clean(value);

  const names=people
   .map(p=>clean(p.name).trim())
   .filter(Boolean)
   .sort((a,b)=>b.length-a.length);

  const namePattern=names.length
   ?names.map(escapeRegex).join('|')
   :'(?!)';

  const pattern=new RegExp(
   '(?<![\\p{L}\\p{N}])(?:'+namePattern+
   ')(?![\\p{L}\\p{N}])'+
   '|\\$\\s*\\d[\\d.,]*(?:\\s*COP\\b)?'+
   '|\\b\\d+(?:[.,]\\d+)?\\s*%'+
   '|\\b\\d{1,3}(?:\\.\\d{3})+\\b'+
   '|\\b\\d{5,15}\\b'+
   '|\\b\\d+\\s+(?:DÍAS?|MESES?|AÑOS?|CUOTAS?|SEMANAS?)\\b',
   'giu'
  );

  return text.split('**').map((part,index)=>{

   if(index%2===1){
    return part;
   }

   return part.replace(
    pattern,
    m=>'**'+m.toUpperCase()+'**'
   );

  }).join('**');

 }

 // Distribución de palabras y negritas.
 function wrap(t,title=false,maxWidth=width,auto=true){

  const words=[];

  const content=clean(t).replace(/^#+\s*/,'');

  let current=[];
  let emph=false;

  function finishWord(){

   if(!current.length)return;

   const text=current.map(p=>p.t).join('');

   const automaticBold=auto&&
    /^[A-ZÁÉÍÓÚÑÜ0-9.$,%()/-]{2,}$/.test(text);

   const runs=current.map(p=>{

    const f=title||p.emph||automaticBold
     ?bold:font;

    return {
     t:p.t,
     f
    };

   });

   let pieces=[];
   let used=0;

   for(const run of runs){

    for(const ch of run.t){

     const z=run.f.widthOfTextAtSize(ch,size);

     if(pieces.length&&used+z>maxWidth){

      words.push({runs:pieces,w:pieces.reduce((a,p)=>a+p.f.widthOfTextAtSize(p.t,size),0)});

      pieces=[];
      used=0;

     }

     const last=pieces[pieces.length-1];

     if(last&&last.f===run.f){

      last.t+=ch;

     }else{

      pieces.push({t:ch,f:run.f});

     }

     used+=z;

    }

   }

   if(pieces.length){

    words.push({runs:pieces,w:pieces.reduce((a,p)=>a+p.f.widthOfTextAtSize(p.t,size),0)});

   }

   current=[];

  }

  for(const part of content.split('**')){

   for(const ch of part){

    if(/\s/.test(ch)){

     finishWord();

    }else{

     const last=current[current.length-1];

     if(last&&last.emph===emph){

      last.t+=ch;

     }else{

      current.push({t:ch,emph});

     }

    }

   }

   emph=!emph;

  }

  finishWord();

  const lines=[];
  const space=Math.max(font.widthOfTextAtSize(' ',size),bold.widthOfTextAtSize(' ',size),size*.30);

  let l=[],used=0;

  for(const w of words){

   if(l.length&&used+space+w.w>maxWidth){

    lines.push(l);

    l=[];
    used=0;

   }

   used+=w.w+(l.length?space:0);

   l.push(w);

  }

  if(l.length)lines.push(l);

  return lines;

 }

 const paragraphTexts=clean(formatBody(body)).split('\n').filter(x=>x.trim());
 const centered=i=>i===0||paragraphTexts[i].trim().replace(/\*\*/g,'').toUpperCase()==='A QUIEN INTERESE:';
 const vehicleLine=/^\s*(?:•\s*)?\*\*(?:PLACA|MARCA|LÍNEA|MODELO|COLOR|COMBUSTIBLE|CILINDRADA|CAPACIDAD|CLASE Y SERVICIO|CLASE DEL VEHÍCULO|TIPO DE SERVICIO|NÚMERO DE MOTOR|NÚMERO DE CHASIS|NÚMERO DE SERIE|VIN|KILOMETRAJE|LICENCIA DE TRÁNSITO|ORGANISMO DE TRÁNSITO|ESTADO DEL VEHÍCULO|CAPACIDAD Y CONFIGURACIÓN):\*\*/i;
 const roles=[...new Set(people.map(p=>clean(p.roleHeading||'')).filter(Boolean))].sort((a,b)=>b.length-a.length);
 const rolePattern=roles.length?new RegExp('(?<![\\p{L}])(?:'+roles.map(escapeRegex).join('|')+')(?![\\p{L}])','giu'):null;
 const roleEmphasis=t=>rolePattern?t.split('**').map((part,i)=>i%2?part:part.replace(rolePattern,m=>'**'+m.toUpperCase()+'**')).join('**'):t;
 const paragraphs=paragraphTexts.map((t,i)=>vehicleLine.test(t)?wrap(t, false,width,false):wrap(
   emphasize(roleEmphasis(t)),
   centered(i)
  ));

 // Configuración de firmas.
 const signatureSize=10;
 const signatureHeadingSize=12;
 const signatureLineHeight=12;
 const signatureGap=20;
 const fingerprintWidth=50;
 const fingerprintHeight=65;
 const fingerprintGap=6;
 const fingerprintLabelSize=10;
 const signatureTopSpace=fingerprint?108:52;
 const signatureTextOffset=13;
 const signatureWidth=(width-signatureGap)/2;

 function signatureIssue(p){
  return String(p.issue??'').trim().split(',')[0]
   .replace(/^(?:de\s+)?(?:la\s+|el\s+)?(?:ciudad|municipio|vereda|corregimiento)\s+de(?:l)?\s+/i,'')
   .trim();
 }

 function signatureText(p){
  const issue=signatureIssue(p);

  return [
   p.name,
   identityText(p)+(issue?' de '+issue:''),
   p.contact?'TEL. '+p.contact:''
  ]
   .filter(Boolean)
   .map((t,i)=>i===0?clean(t).toUpperCase():clean(t));

 }

 function signatureHeading(p){
  return clean(p.roleHeading||p.role||'FIRMANTE').toUpperCase().replace(/:+$/,'')+':';
 }

 function signatureLines(text){

  const lines=[];
  let current='';

  for(const word of text.split(/\s+/)){

   const candidate=current
    ?current+' '+word
    :word;

   if(
    current&&
    bold.widthOfTextAtSize(
     candidate,signatureSize
    )>signatureWidth
   ){

    lines.push(current);
    current=word;

   }else{

    current=candidate;

   }

  }

  if(current)lines.push(current);

  return lines;

 }

 function signatureRowHeight(index){

  let maxLines=0;

  for(let j=0;j<2&&index+j<parties.length;j++){

   const count=signatureText(parties[index+j])
    .reduce(
     (a,t)=>a+signatureLines(t).length,
     0
    );

   maxLines=Math.max(maxLines,count);

  }

  return signatureTopSpace+signatureTextOffset
   +Math.max(0,maxLines-1)*signatureLineHeight+18;

 }

 const signatureRows=[];

 for(let i=0;i<parties.length;i+=2){

  signatureRows.push(signatureRowHeight(i));

 }

 const totalSignatureHeight=signatureRows
  .reduce((a,b)=>a+b,0);

 const firstSignatureHeight=signatureRows[0]||0;

 function spacing(i){

  return i===0
   ?titleSpacing
   :paragraphSpacing;

 }

 // Un único plan de paginación para medir y dibujar.
 // Mantener al menos dos líneas juntas cuando sea posible.
 function plan(pageHeight){
  const capacity=pageHeight-2*margin;
  const pages=[{items:[],used:0}];
  let p=pages[0];
  const fresh=()=>{p={items:[],used:0};pages.push(p);};
  const put=(item,h)=>{p.items.push({...item,h});p.used+=h;};
  for(let i=0;i<paragraphs.length;i++){
   const l=paragraphs[i];let j=0;
   while(j<l.length){
    let room=Math.floor((capacity-p.used)/lineHeight);
    const left=l.length-j;
    if(room<Math.min(2,left)&&p.items.length){fresh();continue;}
    let n=Math.min(room,left);
    if(left-n===1&&n>2)n--;
    for(let k=0;k<n;k++,j++)put({type:'line',i,j},lineHeight);
    if(j<l.length)fresh();
   }
   const gap=paragraphTexts[i].startsWith('• ')&&paragraphTexts[i+1]?.startsWith('• ')?0:i===paragraphs.length-1?Math.min(spacing(i),4):spacing(i);
   if(p.used+gap<=capacity)put({type:'space'},gap);
  }
  // Reservar texto auténtico junto a las firmas; mover sólo las líneas necesarias.
  if(firstSignatureHeight&&p.used+firstSignatureHeight>capacity){
   const moved=[];let count=0;
   while(p.items.length&&count<4){const item=p.items.pop();p.used-=item.h;moved.unshift(item);if(item.type==='line')count++;}
   if(!p.items.length&&pages.length>1)pages.pop();
   fresh();
   while(moved[0]?.type==='space')moved.shift();
   for(const item of moved)put(item,item.h);
  }
  for(let i=0;i<signatureRows.length;i++){
   const h=signatureRows[i];
   if(p.used+h>capacity){fresh();put({type:'continuation'},lineHeight*2);}
   put({type:'signature',index:i*2},h);
  }
  return pages;
 }
 // Elegir la distribución menos compacta que reduzca páginas.
 // No modificar la fuente, los márgenes ni las dimensiones de las firmas.
 const profiles=[
  {line:16,title:32,paragraph:6},
  {line:15,title:24,paragraph:5},
  {line:14,title:20,paragraph:4}
 ];
 function applyProfile(profile){
  lineHeight=profile.line;
  titleSpacing=profile.title;
  paragraphSpacing=profile.paragraph;
 }
 function bestPlan(height){
  let best;
  for(const profile of profiles){
   applyProfile(profile);
   const pages=plan(height);
   if(!best||pages.length<best.pages.length)best={pages,profile};
   if(pages.length===1)break;
  }
  return best;
 }
 const carta=bestPlan(792),oficio=bestPlan(936);
 H=paper==='carta'?792:paper==='oficio'?936:oficio.pages.length<carta.pages.length?936:792;
 const selected=H===936?oficio:carta;
 applyProfile(selected.profile);
 const layout=selected.pages;

 // Crear página con escudo y bordes.
 function next(){

  page=pdf.addPage([612,H]);

  y=H-margin;

  // Escudo grande, centrado y proporcional.
  const scale=Math.min(
   Math.min(watermarkWidth,612-2*borderInner)/image.width,
   (H-2*borderInner)/image.height
  );

  const w=image.width*scale;
  const h=image.height*scale;

  page.drawImage(image,{

   x:(612-w)/2,
   y:(H-h)/2,
   width:w,
   height:h,
   opacity:watermarkOpacity

  });

  // Doble borde cobrizo.
  for(const n of [borderOuter,borderInner]){

   page.drawRectangle({

    x:n,
    y:n,
    width:612-2*n,
    height:H-2*n,
    borderColor:rgb(.65,.35,.12),
    borderWidth:n===borderOuter?2:1

   });

  }

  page.drawText(
   'Página '+pdf.getPageCount(),
   {
    x:612-margin-font.widthOfTextAtSize('Página '+pdf.getPageCount(),8),
    y:65,
    size:8,
    font
   }
  );

 }

 // Dibujar líneas justificadas o centradas.
 function line(l,justify=false,center=false){

  if(y-lineHeight<bottom)next();

  const sum=l.reduce(
   (a,w)=>a+w.w,
   0
  );

  const normalGap=Math.max(font.widthOfTextAtSize(' ',size),bold.widthOfTextAtSize(' ',size),size*.30);
  if(center){const text=l.map(w=>w.runs.map(r=>r.t).join('')).join(' ');const w=bold.widthOfTextAtSize(text,size);page.drawText(text,{x:margin+(width-w)/2,y,size,font:bold});y-=lineHeight;return;}

  const gap=justify&&l.length>1
   ?(width-sum)/(l.length-1)
   :normalGap;

  let x=center
   ?margin+(width-sum-gap*(l.length-1))/2
   :margin;

  for(const [wi,word] of l.entries()){

   for(const [ri,run] of word.runs.entries()){

    page.drawText(run.t+(ri===word.runs.length-1&&wi<l.length-1?' ':''),{

     x,
     y,
     size,
     font:run.f

    });

    x+=run.f.widthOfTextAtSize(
     run.t,size
    );

   }

   x+=gap;

  }

  y-=lineHeight;

 }

 // Firmas y huellas.
 function signatures(start=0,end=parties.length){

  for(let i=start;i<end;i+=2){

   const rowHeight=signatureRowHeight(i);

   if(y<bottom+rowHeight){

    next();

    for(const l of wrap(
     'CONTINUACIÓN DE FIRMAS',
     true
    )){

     line(l);

    }

   }

   for(let j=0;j<2&&i+j<parties.length;j++){

    const p=parties[i+j];

    const x=margin+j*(signatureWidth+signatureGap);

    const heading=signatureHeading(p);
    let headingSize=signatureHeadingSize;
    while(bold.widthOfTextAtSize(heading,headingSize)>signatureWidth&&headingSize>6)headingSize-=.5;
    page.drawText(heading,{x,y:y-12,size:headingSize,font:bold});
    const signatureY=y-signatureTopSpace;
    const boxX=x+signatureWidth-fingerprintWidth;

    if(fingerprint){
     page.drawRectangle({
      x:boxX,
      y:signatureY,
      width:fingerprintWidth,
      height:fingerprintHeight,
      borderWidth:1,
      borderColor:rgb(0,0,0),
      color:rgb(1,1,1)
     });

     const label='HUELLA';
     const labelWidth=bold.widthOfTextAtSize(label,fingerprintLabelSize);
     page.drawText(label,{
      x:boxX+(fingerprintWidth-labelWidth)/2,
      y:signatureY+fingerprintHeight+3,
      size:fingerprintLabelSize,
      font:bold
     });
    }

    page.drawLine({
     start:{x,y:signatureY},
     end:{x:fingerprint?boxX-fingerprintGap:x+signatureWidth,y:signatureY},
     thickness:1
    });

    let textY=signatureY-signatureTextOffset;

    for(const t of signatureText(p)){

     for(const text of signatureLines(t)){

      let z=signatureSize;

      while(
       bold.widthOfTextAtSize(text,z)
        >signatureWidth&&z>6
      ){

       z-=.5;

      }

      page.drawText(text,{

       x,
       y:textY,
       size:z,
       font:bold

      });

      textY-=signatureLineHeight;

     }

    }

   }

   y-=rowHeight;

  }

 }

 // Dibujar exactamente el plan seleccionado.
 for(const planned of layout){
  next();
  for(const item of planned.items){
   if(item.type==='line')line(paragraphs[item.i][item.j],!centered(item.i)&&!paragraphTexts[item.i].startsWith('• ')&&item.j<paragraphs[item.i].length-1,centered(item.i));
   else if(item.type==='space')y-=item.h;
   else if(item.type==='signature')signatures(item.index,item.index+2);
   else if(item.type==='continuation'){
    for(const l of wrap('Las firmas siguientes corresponden al documento precedente.'))line(l);
    y-=lineHeight;
   }
  }
 }

 // Anexo de control de pagos para préstamos.
 if(loan){

  applyProfile(profiles[0]);
  next();

  const columns=[
   24,62,68,68,62,64,94
  ];

  const title=()=>{

   for(const l of wrap(
    'CONTROL Y REGISTRO DE PAGOS DEL PRÉSTAMO',
    true
   )){

    line(l,false,true);

   }

   y-=titleSpacing;

   for(const l of wrap(
    'TOTAL: '+moneyWords(loan.total),
    true
   )){

    line(l,false,true);

   }

   y-=8;

   const heads=[
    'N.º',
    'Vencimiento',
    'Cuota COP',
    'Saldo capital',
    'Fecha pago',
    'Recibido',
    'Firma / OK'
   ];

   let x=margin;

   for(let i=0;i<heads.length;i++){

    page.drawText(heads[i],{

     x:x+3,
     y:y-12,
     size:Math.min(8,(columns[i]-6)*8/bold.widthOfTextAtSize(heads[i],8)),
      font:bold

    });

    x+=columns[i];

   }

   y-=22;

  };

  title();

  const acceptance=wrap(
   'Las partes aceptan el calendario de pagos anterior.',
   true
  );

  const closingHeight=
   12+
   acceptance.length*lineHeight+
   totalSignatureHeight;

  for(let i=0;i<loan.rows.length;i++){

   const last=i===loan.rows.length-1;

   const reserve=last
    ?Math.min(
      closingHeight,
      firstSignatureHeight+
       acceptance.length*lineHeight+12
     )
    :0;

   if(y<bottom+25+reserve){

    next();

    title();

   }

   const r=loan.rows[i];

   const vals=[

    String(i+1),
    r.date.split('-').reverse().join('/'),
    '$'+digits(r.amount),
    '$'+digits(r.balance),
    '',
    '',
    ''

   ];

   let x=margin;

   for(let j=0;j<7;j++){

    const w=columns[j];

    page.drawRectangle({

     x,
     y:y-25,
     width:w,
     height:25,
     borderWidth:.5,
     borderColor:rgb(0,0,0),
     color:rgb(1,1,1)

    });

    if(vals[j]){

     const cellFont=j===2||j===3
      ?bold:font;

     let cellSize=9;

     while(
      cellFont.widthOfTextAtSize(
       vals[j],cellSize
      )>w-6&&cellSize>5
     ){

      cellSize-=.5;

     }

     page.drawText(vals[j],{

      x:x+3,
      y:y-15,
      size:cellSize,
      font:cellFont

     });

    }

    if(j===6){

     page.drawRectangle({

      x:x+w-15,
      y:y-18,
      width:10,
      height:10,
      borderWidth:.6,
      borderColor:rgb(0,0,0),
      color:rgb(1,1,1)

     });

    }

    x+=w;

   }

   y-=25;

  }

  y-=12;

  for(const l of acceptance){

   line(l);

  }

  signatures();

 }

 return pdf.save();

}
