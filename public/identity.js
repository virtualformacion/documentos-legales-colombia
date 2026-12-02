export const identityTypes={cc:'Cédula de ciudadanía',ti:'Tarjeta de identidad',rc:'Registro civil',ce:'Cédula de extranjería',pa:'Pasaporte',ppt:'Permiso por Protección Temporal'};
export const identityLabels={cc:'C.C.',ti:'T.I.',rc:'R.C.',ce:'C.E.',pa:'PASAPORTE',ppt:'P.P.T.'};
const numericTypes=['cc','ti','rc'];
export function normalizeIdentity(type,id){
 if(!Object.hasOwn(identityTypes,type)||typeof id!=='string')return '';
 const value=id.trim();
 if(numericTypes.includes(type)){
  if(!/^(?:\d{3,20}|\d{1,3}(?:\.\d{3})+)$/.test(value))return '';
  const number=value.replace(/\./g,'');
  return /^\d{3,20}$/.test(number)?number:'';
 }
 return /^[A-Za-z0-9][A-Za-z0-9.-]{2,29}$/.test(value)?value:'';
}
export const validIdentity=(type,id)=>normalizeIdentity(type,id)!=='';
export function identityText(p){
 if(!p)return '';
 const type=p.idType;
 const id=normalizeIdentity(type,p.id);
 if(!id)return '';
 const number=['cc','ti'].includes(type)?id.replace(/\B(?=(\d{3})+(?!\d))/g,'.'):id;
 return identityLabels[type]+' No. '+number;
}
// Usar cuando la plantilla requiera el lugar de expedición.
// identityText conserva su contrato anterior para evitar duplicaciones.
export function identityWithIssue(p){
 const text=identityText(p);
 const issue=typeof p?.issue==='string'?p.issue.trim():'';
 return text&&issue&&!/^(no aplica|n\/?a|ninguno|ninguna|sin dato|desconocido|[-.]+)$/i.test(issue)?text+' de '+issue:text;
}
export const validPayer=p=>!!p&&['name','surname'].every(k=>typeof p[k]==='string'&&p[k].trim().length>=2&&p[k].trim().length<=120&&/^[\p{L}\p{M} .'-]+$/u.test(p[k].trim()))&&typeof p.id==='string'&&/^\d{5,12}$/.test(p.id.trim());
