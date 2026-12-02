import {digits} from './format.js';
export const money=n=>'$'+digits(n)+' COP';
const DAY=86400000;
function number(f,key){const v=f[key];if(v==null||String(v).trim()==='')throw Error('Completa '+key+'.');const n=Number(v);if(!Number.isFinite(n))throw Error('Valor inválido: '+key);return n;}
function date(v){const d=new Date(String(v)+'T00:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(+d)||d.toISOString().slice(0,10)!==v)throw Error('Fecha inválida.');return d;}
function addMonths(d,n){const x=new Date(d);const day=x.getUTCDate();x.setUTCDate(1);x.setUTCMonth(x.getUTCMonth()+n);const end=new Date(x);end.setUTCMonth(end.getUTCMonth()+1,0);x.setUTCDate(Math.min(day,end.getUTCDate()));return x;}
const iso=d=>d.toISOString().slice(0,10);
// El límite EA debe provenir de una fuente oficial vigente, validada en el servidor.
export function loan(f,{maxAnnualEffectiveRate}={}){
 const capital=number(f,'Capital COP'),term=number(f,'Plazo'),rate=number(f,'Interés mensual (%)'),n=number(f,'Cantidad de cuotas');
 const unit=f['Unidad del plazo'],freq=f['Frecuencia de pago'],mode=f['Método de interés'];
 const step={diaria:1,semanal:7,quincenal:15,mensual:30}[freq];
 if(!Number.isSafeInteger(capital)||capital<1||capital>1e12||!Number.isSafeInteger(term)||term<1||!['meses','días'].includes(unit)||rate<0||rate>100||!step||!Number.isInteger(n)||n<1||n>1000||n>capital||!['fijo','saldo'].includes(mode))throw Error('Revisa capital, plazo, tasa y cantidad de cuotas.');
 const days=term*(unit==='meses'?30:1);
 if(n!==Math.ceil(days/step))throw Error('La cantidad de cuotas debe coincidir con el plazo y la frecuencia.');
 const start=date(f['Fecha de desembolso']),first=date(f['Primera cuota']);
 const maturity=unit==='meses'?addMonths(start,term):new Date(+start+term*DAY);
 if(!Number.isFinite(+maturity)||first<=start||first>maturity)throw Error('La primera cuota debe ser posterior al desembolso y no superar el vencimiento.');
 const rows=[];let balance=capital,totalInterest=0,total=0;
 for(let i=0;i<n;i++){
  const due=freq==='mensual'?addMonths(first,i):new Date(+first+i*step*DAY);
  if(due>maturity)throw Error('El calendario supera el vencimiento. Revisa la primera cuota.');
  if(i===n-1&&+due!==+maturity)throw Error('La última cuota debe coincidir con el vencimiento. Revisa las fechas.');
  const principal=i===n-1?balance:Math.floor(capital/n);
  const periodDays=Math.min(step,days-i*step);
  const interest=Math.round((mode==='fijo'?capital:balance)*rate/100*periodDays/30);
  balance-=principal;totalInterest+=interest;total+=principal+interest;
  rows.push({date:iso(due),amount:principal+interest,balance,principal,interest});
 }
 // Rendimiento anual efectivo de los flujos reales, incluido el interés fijo.
 let annualEffectiveRate=0;
 if(totalInterest>0){const npv=r=>rows.reduce((s,row)=>s+row.amount*Math.exp(-r*((+date(row.date)-+start)/DAY)/365),-capital);let lo=0,hi=1;while(npv(hi)>0&&hi<1024)hi*=2;for(let i=0;i<80;i++){const mid=(lo+hi)/2;if(npv(mid)>0)lo=mid;else hi=mid;}annualEffectiveRate=Math.expm1((lo+hi)/2)*100;}
 if(maxAnnualEffectiveRate!==undefined){if(!Number.isFinite(maxAnnualEffectiveRate)||maxAnnualEffectiveRate<0)throw Error('Límite de interés no válido.');if(annualEffectiveRate>maxAnnualEffectiveRate+1e-8)throw Error('La tasa efectiva anual del préstamo supera el límite configurado.');}
 return {capital,term,unit,rate,n,freq,mode,total,rows,totalInterest,annualEffectiveRate,maturity:iso(maturity),start:iso(start),first:iso(first)};
}
