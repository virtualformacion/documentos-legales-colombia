import {identityText} from '../public/identity.js';
import {digits,moneyWords,formatBody} from '../public/format.js';
import {PDFDocument,StandardFonts,rgb} from 'pdf-lib';
import {crest} from './crest.js';

export async function makePDF(body,stored){

 const {
  people,
  fingerprint=false,
  loan=null
 }=Array.isArray(stored)?{people:stored}:stored;

 const parties=people.filter(p=>p.role!=='Recomendado');

 const pdf=await PDFDocument.create();
 const font=await pdf.embedFont(StandardFonts.TimesRoman);
 const bold=await pdf.embedFont(StandardFonts.TimesRomanBold);
 const image=await pdf.embedJpg(crest);

 let page,y,H=792;

 const size=11;
 const width=508;
 const lineHeight=15;
 const titleSpacing=30;
 const paragraphSpacing=6;

 const clean=s=>String(s??'')
  .replace(/\r/g,'')
  .replace(/[\u2010-\u2015]/g,'-')
  .replace(/[“”]/g,'"')
  .replace(/[‘’]/g,"'")
  .replace(/[^\x20-\x7e\xa0-\xff\n]/g,' ');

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

  // Evita duplicar marcas de negrita existentes.
  return text.split('**').map((part,index)=>{

   if(index%2===1){
    return part.toUpperCase();
   }

   return part.replace(pattern,m=>'**'+m.toUpperCase()+'**');

  }).join('**');
 }

 // Distribución de palabras y negritas.
 function wrap(t,title=false){

  const words=[];
  let emph=title;

  const content=clean(t).replace(/^#+\s*/,'');

  for(const part of content.split('**')){

   for(const w of part.trim().split(/\s+/)){

    if(!w)continue;

    const f=title||emph||
     /^[A-ZÁÉÍÓÚÑÜ0-9.$,%()/-]{2,}$/.test(w)
     ?bold:font;

    let chunk='';

    for(const ch of (f===bold?w.toUpperCase():w)){

     if(f.widthOfTextAtSize(chunk+ch,size)>width){

      if(chunk)words.push({t:chunk,f});
      chunk='';

     }

     chunk+=ch;

    }

    if(chunk)words.push({t:chunk,f});

   }

   emph=!emph;

  }

  const lines=[];
  let l=[],used=0;

  for(const w of words){

   const z=w.f.widthOfTextAtSize(w.t,size);

   if(l.length&&used+3+z>width){

    lines.push(l);
    l=[];
    used=0;

   }

   used+=z+(l.length?3:0);
   l.push(w);

  }

  if(l.length)lines.push(l);

  return lines;
 }

 const paragraphs=clean(formatBody(body))
  .split('\n')
  .filter(x=>x.trim())
  .map((t,i)=>wrap(
   emphasize(t),
   i===0||t.trim().toUpperCase()==='A QUIEN INTERESE:'
  ));

 const sigHeight=fingerprint?115:90;
 const sigRows=Math.ceil(parties.length/2);

 function spacing(i){
  return i===0?titleSpacing:paragraphSpacing;
 }

 // Calcular el espacio real, incluyendo el título.
 const estimate=paragraphs.reduce(
  (a,l,i)=>a+l.length*lineHeight+spacing(i),
  0
 )+sigRows*sigHeight;

 // Selección automática entre carta y oficio.
 if(estimate>657&&estimate<=801){

  H=936;

 }else if(estimate>801){

  const pages=h=>Math.ceil(estimate/(h-135));

  if(pages(936)<pages(792))H=936;

 }

 // Crear página, escudo y bordes.
 function next(){

  page=pdf.addPage([612,H]);
  y=H-60;

  const h=330;
  const w=h*image.width/image.height;

  page.drawImage(image,{
   x:(612-w)/2,
   y:(H-h)/2,
   width:w,
   height:h,
   opacity:.10
  });

  for(const n of [18,22]){

   page.drawRectangle({
    x:n,
    y:n,
    width:612-2*n,
    height:H-2*n,
    borderColor:rgb(.65,.35,.12),
    borderWidth:n===18?2:1
   });

  }

  page.drawText('No expedido por autoridad pública',{
   x:52,
   y:35,
   size:8,
   font
  });

  page.drawText('Página '+pdf.getPageCount(),{
   x:510,
   y:35,
   size:8,
   font
  });

 }

 // Dibujar líneas justificadas o centradas.
 function line(l,justify=false,center=false){

  if(y<65)next();

  const sum=l.reduce(
   (a,w)=>a+w.f.widthOfTextAtSize(w.t,size),
   0
  );

  const gap=justify&&l.length>1
   ?(width-sum)/(l.length-1)
   :3;

  let x=center
   ?52+(width-sum-gap*(l.length-1))/2
   :52;

  for(const w of l){

   page.drawText(w.t,{
    x,
    y,
    size,
    font:w.f
   });

   x+=w.f.widthOfTextAtSize(w.t,size)+gap;

  }

  y-=lineHeight;

 }

 // Firmas y huellas.
 function signatures(){

  for(let i=0;i<parties.length;i+=2){

   if(y<65+sigHeight){

    next();

    line(wrap(
     'CONTINUACIÓN: aceptación y firma de las condiciones del documento.',
     true
    )[0]);

   }

   for(let j=0;j<2&&i+j<parties.length;j++){

    const p=parties[i+j];
    const x=52+j*260;

    let yy=y-18;

    if(fingerprint){

     page.drawRectangle({
      x:x+180,
      y:yy-36,
      width:42,
      height:48,
      borderWidth:1,
      borderColor:rgb(0,0,0),
      color:rgb(1,1,1),
      opacity:0,
      borderOpacity:1
     });

     page.drawText('HUELLA',{
      x:x+183,
      y:yy-46,
      size:7,
      font
     });

    }

    page.drawLine({
     start:{x,y:yy-22},
     end:{x:x+170,y:yy-22},
     thickness:1
    });

    yy-=37;

    for(const t of [
     p.name,
     identityText(p),
     p.contact?'TEL. '+p.contact:p.role
    ]){

     const text=clean(t).toUpperCase();

     let z=10;

     while(
      bold.widthOfTextAtSize(text,z)>245&&z>5
     )z-=.5;

     page.drawText(text,{
      x,
      y:yy,
      size:z,
      font:bold
     });

     yy-=12;

    }

   }

   y-=sigHeight;

  }

 }

 // Generar el documento principal.
 next();

 for(let i=0;i<paragraphs.length;i++){

  const l=paragraphs[i];

  for(let j=0;j<l.length;j++){

   // Intentar mantener los últimos párrafos junto a las firmas.
   if(
    i===Math.max(0,paragraphs.length-3)&&j===0
   ){

    const tail=paragraphs.slice(i).reduce(
     (a,v,k)=>a+v.length*lineHeight+spacing(i+k),
     0
    )+sigRows*sigHeight;

    if(tail<=H-125&&y<65+tail)next();

   }

   line(
    l[j],
    i!==0&&j<l.length-1,
    i===0
   );

  }

  // Dos renglones después del título principal.
  y-=spacing(i);

 }

 signatures();

 // Anexo de control de pagos para préstamos.
 if(loan){

  next();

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

   let x=52;

   for(let i=0;i<heads.length;i++){

    page.drawText(heads[i],{
     x:x+3,
     y:y-12,
     size:8,
     font:bold
    });

    x+=[30,72,75,75,75,78,103][i];

   }

   y-=22;

  };

  title();

  for(let i=0;i<loan.rows.length;i++){

   if(
    y<95||
    (i===loan.rows.length-1&&y<65+sigHeight+32)
   ){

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

   let x=52;

   for(let j=0;j<7;j++){

    const w=[30,72,75,75,75,78,103][j];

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

     page.drawText(vals[j],{
      x:x+3,
      y:y-15,
      size:8,
      font:j===2||j===3?bold:font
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

  for(const l of wrap(
   'Las partes aceptan el calendario de pagos anterior.',
   true
  )){
   line(l);
  }

  signatures();

 }

 return pdf.save();

}
