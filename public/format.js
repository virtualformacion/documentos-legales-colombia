// Formato colombiano: no redondear ni reinterpretar valores ambiguos.
function integer(n){
 if(typeof n==='string'){
  n=n.trim();
  if(!/^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(n))return NaN;
  n=Number(n.replace(/\./g,''));
 }
 return typeof n==='number'&&Number.isSafeInteger(n)&&n>=0?n:NaN;
}
export const digits=n=>{const v=integer(n);return Number.isNaN(v)?'':String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.');};
const small=['CERO','UNO','DOS','TRES','CUATRO','CINCO','SEIS','SIETE','OCHO','NUEVE','DIEZ','ONCE','DOCE','TRECE','CATORCE','QUINCE','DIECISÉIS','DIECISIETE','DIECIOCHO','DIECINUEVE','VEINTE','VEINTIUNO','VEINTIDÓS','VEINTITRÉS','VEINTICUATRO','VEINTICINCO','VEINTISÉIS','VEINTISIETE','VEINTIOCHO','VEINTINUEVE'];
const ap=s=>s.replace(/VEINTIUNO$/,'VEINTIÚN').replace(/UNO$/,'UN');
export function words(n){
 n=integer(n);if(Number.isNaN(n))return '';
 if(n<30)return small[n];
 if(n<100)return ['','','','TREINTA','CUARENTA','CINCUENTA','SESENTA','SETENTA','OCHENTA','NOVENTA'][Math.floor(n/10)]+(n%10?' Y '+words(n%10):'');
 if(n===100)return 'CIEN';
 if(n<1000)return ['','CIENTO','DOSCIENTOS','TRESCIENTOS','CUATROCIENTOS','QUINIENTOS','SEISCIENTOS','SETECIENTOS','OCHOCIENTOS','NOVECIENTOS'][Math.floor(n/100)]+(n%100?' '+words(n%100):'');
 for(const [v,s,p] of [[1e12,'BILLÓN','BILLONES'],[1e6,'MILLÓN','MILLONES'],[1000,'MIL','MIL']]){
  if(n>=v){const q=Math.floor(n/v),r=n%v;return (v===1000&&q===1?'MIL':ap(words(q))+' '+(q===1?s:p))+(r?' '+words(r):'');}
 }
 return '';
}
export function moneyWords(n){
 n=integer(n);if(Number.isNaN(n))return '';
 return ap(words(n))+(n===1?' PESO':n>=1e6&&n%1e6===0?' DE PESOS':' PESOS')+' ($'+digits(n)+' COP)';
}
export const formalDate=s=>{
 const value=String(s??'');if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return value;
 const [y,m,d]=value.split('-'),date=new Date(value+'T00:00:00Z');
 if(Number.isNaN(date.getTime())||date.toISOString().slice(0,10)!==value)return value;
 const months=['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
 return `${d} DÍAS DEL MES DE ${months[Number(m)-1]} DEL AÑO ${y}`;
};
export function formatBody(s){
 let text=String(s??'').replace(/\r\n?/g,'\n');
 // Solo cantidades completas: nunca modificar una parte de un decimal.
 text=text.replace(/\$[ \t]*[\d.,]+(?:[ \t]*COP\b)?|(?<![\w.,$])\d[\d.,]*[ \t]+COP\b/gi,match=>{
  const raw=match.replace(/^\$[ \t]*/,'').replace(/[ \t]+COP$/i,'');
  const tail=/[.,]$/.test(raw)?raw.slice(-1):'';
  const value=tail?raw.slice(0,-1):raw;
  const n=integer(value);return Number.isNaN(n)?match:'$'+digits(n)+' COP'+tail;
 });
 // Corregir únicamente patrones lingüísticos claros, sin tocar identificaciones.
 text=text.replace(/,((?:\*\*)?quien\b)/giu,', $1');
 text=text.replace(/\b(PRIMER[AO]|SEGUND[AO]|TERCER[AO]|CUART[AO]|QUINT[AO]|SEXT[AO]|SÉPTIM[AO]|OCTAV[AO]|NOVEN[AO]|DÉCIM[AO])\.(?=[A-ZÁÉÍÓÚÑ])/g,'$1. ');
 text=text.replace(/(\d)[ \t]*%/g,'$1 %');
 text=text.replace(/\b(A|DE) EL (?=(?:VENDEDOR|COMPRADOR|PRESTAMISTA|PRESTATARIO|ARRENDADOR|ARRENDATARIO|EMPLEADOR|TRABAJADOR|CONTRATANTE|CONTRATISTA|DONANTE|DONATARIO|PODERDANTE|APODERADO|MANDANTE|MANDATARIO|PETICIONARIO|PROMITENTE)\b)/g,(_,p)=>p==='A'?'AL ':'DEL ');
 // No convertir fechas ISO globalmente: pueden formar parte de un identificador.
 // Las fechas legales se generan explícitamente mediante formalDate.
 return text.replace(/[ \t]{2,}/g,' ').replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n').trim();
}
