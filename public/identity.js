export const identityTypes={cc:'Cédula de ciudadanía',ti:'Tarjeta de identidad',rc:'Registro civil',ce:'Cédula de extranjería',pa:'Pasaporte',ppt:'Permiso por Protección Temporal'};
export const identityLabels={cc:'C.C.',ti:'T.I.',rc:'R.C.',ce:'C.E.',pa:'PASAPORTE',ppt:'P.P.T.'};
export const validIdentity=(type,id)=>Object.hasOwn(identityTypes,type)&&typeof id==='string'&&(/^(cc|ti|rc)$/.test(type)?/^\d{3,20}$/.test(id.trim().replace(/\./g,'')):/^[A-Za-z0-9][A-Za-z0-9.-]{2,29}$/.test(id.trim()));
export const identityText=p=>(identityLabels[p.idType]||'C.C.')+' No. '+(['cc','ti'].includes(p.idType||'cc')&&/^\d+$/.test(p.id)?p.id.replace(/\B(?=(\d{3})+(?!\d))/g,'.'):p.id);
export const validPayer=p=>!!p&&['name','surname'].every(k=>typeof p[k]==='string'&&p[k].trim().length>=2&&p[k].trim().length<=120&&/^[\p{L}\p{M} .'-]+$/u.test(p[k].trim()))&&typeof p.id==='string'&&/^\d{5,12}$/.test(p.id.trim());
