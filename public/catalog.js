const sale=['Precio en COP','Forma y fechas de pago','Fecha y condiciones de entrega','Estado jurídico y gravámenes','Distribución de gastos','Incumplimiento y acuerdos'];
const vehicle=['Placa','Marca','Línea','Modelo','Color','Combustible','Cilindraje','Capacidad de pasajeros','Número de serie','Número de motor','Número de chasis','VIN','Clase y servicio','Licencia de tránsito','Organismo de tránsito','Estado del vehículo','Gastos y plazo de traspaso',...sale];
const land=['Dirección o ubicación','Departamento y municipio del inmueble','Matrícula inmobiliaria','Referencia catastral','Escritura y antecedentes de propiedad','Área total y unidad (m² o hectáreas)','Medidas de frente y fondo','Lindero norte','Lindero sur','Lindero este','Lindero oeste','Otros linderos según título','Afectaciones y servidumbres',...sale];
const rent=['Dirección del inmueble','Descripción e inventario','Canon mensual COP','Fecha y medio de pago','Inicio y duración','Servicios y administración','Destino del inmueble','Reparaciones y restitución','Garantías permitidas y condiciones de terminación'];
export const catalog={
 carro:['Compraventa de carro','🚗',['Vendedor','Comprador'],vehicle],moto:['Compraventa de moto','🏍️',['Vendedor','Comprador'],vehicle],pesado:['Compraventa de vehículo pesado','🚚',['Vendedor','Comprador'],[...vehicle,'Capacidad y configuración']],terreno:['Promesa de compraventa de terreno','📐',['Promitente vendedor','Promitente comprador'],[...land,'Fecha y notaría de escritura pública']],casa:['Promesa de compraventa de casa o apartamento','🏠',['Promitente vendedor','Promitente comprador'],[...land,'Propiedad horizontal y anexos','Fecha y notaría de escritura pública']],finca:['Promesa de compraventa de finca','🌳',['Promitente vendedor','Promitente comprador'],[...land,'Vereda y corregimiento','Cultivos, aguas y construcciones','Fecha y notaría de escritura pública']],donacion:['Proyecto de donación de inmueble','🎁',['Donante','Donatario'],[...land.filter(x=>!sale.includes(x)),'Valor del inmueble','Parentesco y condiciones']],vivienda:['Arrendamiento de vivienda','🔑',['Arrendador','Arrendatario'],rent],local:['Arrendamiento de local','🏪',['Arrendador','Arrendatario'],[...rent,'Actividad comercial']],prestamo:['Préstamo de dinero','💵',['Prestamista','Prestatario'],['Capital COP','Fecha de desembolso','Primera cuota','Interés mensual (%)','Plazo','Unidad del plazo','Cantidad de cuotas','Frecuencia de pago','Método de interés','Forma de pago','Garantías','Mora y condiciones']],laboral:['Contrato laboral','💼',['Empleador','Trabajador'],['Tipo de contrato','Cargo y funciones','Lugar de trabajo','Salario COP','Jornada','Fecha de inicio','Duración si aplica','Prestaciones y condiciones']],servicios:['Prestación de servicios','🛠️',['Contratante','Contratista'],['Objeto y entregables','Honorarios COP','Forma de pago','Plazo','Obligaciones y terminación']],peticion:['Derecho de petición','📄',['Peticionario'],['Entidad destinataria','Hechos','Solicitudes concretas','Fundamentos conocidos','Anexos','Dirección o correo de notificación']],poder:['Poder especial','✍️',['Poderdante','Apoderado'],['Entidad destinataria','Gestiones autorizadas','Alcance y vigencia']],transito:['Mandato para trámites de tránsito','🚘',['Mandante','Mandatario'],['Organismo de tránsito','Placa','Marca','VIN o chasis','Trámite autorizado','Facultades y vigencia']],pension:['Poder para cobro de pensión o subsidio','🤝',['Poderdante','Apoderado'],['Entidad pagadora','Programa o prestación','Periodo autorizado','Facultades y restricciones']],reclaboral:['Recomendación laboral','📋',['Recomendante','Recomendado'],['Empresa y cargo','Periodo laboral','Cualidades verificadas','Contacto del recomendante']],recpersonal:['Recomendación personal','👥',['Recomendante','Recomendado'],['Tiempo y tipo de relación','Cualidades verificadas','Contacto']],otro:['Otro documento privado','📝',['Parte 1','Parte 2'],['Tipo de documento','Finalidad','Hechos y condiciones','Obligaciones y acuerdos']]};

const saleRequired=['Precio en COP','Forma y fechas de pago','Fecha y condiciones de entrega'];
const vehicleRequired=['Placa','Marca','Línea','Modelo','Color','Clase y servicio','Combustible','Capacidad de pasajeros','Número de motor','Número de chasis','Organismo de tránsito','Estado del vehículo','Gastos y plazo de traspaso',...saleRequired];
const landRequired=['Dirección o ubicación','Departamento y municipio del inmueble','Área total y unidad (m² o hectáreas)','Lindero norte','Lindero sur','Lindero este','Lindero oeste'];
const rentRequired=['Dirección del inmueble','Canon mensual COP','Fecha y medio de pago','Inicio y duración','Destino del inmueble'];
export const requiredFields={carro:vehicleRequired,moto:vehicleRequired,pesado:[...vehicleRequired,'Capacidad y configuración'],terreno:[...landRequired,...saleRequired,'Fecha y notaría de escritura pública'],casa:[...landRequired,...saleRequired,'Fecha y notaría de escritura pública'],finca:[...landRequired,...saleRequired,'Fecha y notaría de escritura pública'],donacion:[...landRequired,'Valor del inmueble'],vivienda:rentRequired,local:[...rentRequired,'Actividad comercial'],prestamo:['Capital COP','Fecha de desembolso','Primera cuota','Interés mensual (%)','Plazo','Unidad del plazo','Cantidad de cuotas','Frecuencia de pago','Método de interés','Forma de pago'],laboral:['Tipo de contrato','Cargo y funciones','Lugar de trabajo','Salario COP','Jornada','Fecha de inicio'],servicios:['Objeto y entregables','Honorarios COP','Forma de pago','Plazo'],peticion:['Entidad destinataria','Hechos','Solicitudes concretas','Dirección o correo de notificación'],poder:['Entidad destinataria','Gestiones autorizadas','Alcance y vigencia'],transito:['Organismo de tránsito','Placa','Marca','VIN o chasis','Trámite autorizado','Facultades y vigencia'],pension:['Entidad pagadora','Programa o prestación','Periodo autorizado','Facultades y restricciones'],reclaboral:['Empresa y cargo','Periodo laboral','Cualidades verificadas'],recpersonal:['Tiempo y tipo de relación','Cualidades verificadas'],otro:['Tipo de documento','Finalidad','Hechos y condiciones']};
export const clean=v=>typeof v==='string'?v.trim():typeof v==='number'&&Number.isFinite(v)?String(v):'';
export const meaningful=v=>!!clean(v)&&! /^(no aplica|n\/?a|ninguno|ninguna|sin dato|desconocido|[-.]+)$/i.test(clean(v));
export function missingFields(k,f){const missing=(requiredFields[k]||[]).filter(x=>!meaningful(f?.[x]));if(['carro','moto','pesado'].includes(k)&&!meaningful(f?.VIN)&&!meaningful(f?.['Número de chasis']))missing.push('VIN o número de chasis');if(['casa','terreno','finca','donacion'].includes(k)&&!meaningful(f?.['Matrícula inmobiliaria'])&&!meaningful(f?.['Escritura y antecedentes de propiedad']))missing.push('Matrícula inmobiliaria o antecedentes de propiedad');return missing;}

export function validPartyNames(p){return !!p && meaningful(p.first)&&meaningful(p.last)&&[["middle","noMiddle"],["secondLast","noSecondLast"]].every(([key,flag])=>p[flag]===true?!clean(p[key]):meaningful(p[key]));}

// Denominaciones controladas: conservar role como clave interna.
const rolePairs={
 'Vendedor':['vendedor','vendedora'], 'Comprador':['comprador','compradora'],
 'Promitente vendedor':['promitente vendedor','promitente vendedora'],
 'Promitente comprador':['promitente comprador','promitente compradora'],
 'Donante':['donante','donante'], 'Donatario':['donatario','donataria'],
 'Arrendador':['arrendador','arrendadora'], 'Arrendatario':['arrendatario','arrendataria'],
 'Prestamista':['prestamista','prestamista'], 'Prestatario':['prestatario','prestataria'],
 'Empleador':['empleador','empleadora'], 'Trabajador':['trabajador','trabajadora'],
 'Contratante':['contratante','contratante'], 'Contratista':['contratista','contratista'],
 'Peticionario':['peticionario','peticionaria'], 'Poderdante':['poderdante','poderdante'],
 'Apoderado':['apoderado','apoderada'], 'Mandante':['mandante','mandante'],
 'Mandatario':['mandatario','mandataria'], 'Recomendante':['recomendante','recomendante'],
 'Recomendado':['recomendado','recomendada']
};
export const validGender=g=>g==='hombre'||g==='mujer';
export function roleHeading(role,gender){
 const pair=Object.hasOwn(rolePairs,role)?rolePairs[role]:null;
 if(!pair||!validGender(gender))return clean(role).toUpperCase();
 return ((gender==='mujer'?'LA '+pair[1]:'EL '+pair[0])).toUpperCase();
}
// Las formalidades son orientaciones para la plantilla, no certificaciones jurídicas.
export const documentRules={
 terreno:'Promesa de compraventa: no afirmar transferencia de dominio. Precisar inmueble, condiciones y época de celebración del contrato prometido.',
 casa:'Promesa de compraventa: no afirmar transferencia de dominio. Precisar inmueble, condiciones y época de celebración del contrato prometido.',
 finca:'Promesa de compraventa: no afirmar transferencia de dominio. Precisar inmueble, condiciones y época de celebración del contrato prometido.',
 donacion:'Proyecto de donación: no afirmar transferencia de dominio ni cumplimiento de formalidades no acreditadas.',
 vivienda:'No inventar depósitos, garantías, reajustes ni causales de terminación. Respetar las reglas imperativas aplicables a vivienda urbana.',
 prestamo:'Usar exclusivamente el cálculo validado del servidor. No inventar capital, tasa, plazo, cuotas, vencimientos ni mora.',
 laboral:'No inventar salario, jornada, duración ni prestaciones; no excluir derechos laborales irrenunciables.',
 servicios:'No afirmar inexistencia de relación laboral como hecho comprobado ni inventar obligaciones.',
 reclaboral:'No inventar empleos, funciones, fechas o cualidades. Firma únicamente quien recomienda.',
 recpersonal:'No inventar relaciones, fechas o cualidades. Firma únicamente quien recomienda.',
 poder:'No ampliar las facultades autorizadas.', transito:'No ampliar las facultades autorizadas.', pension:'No ampliar las facultades autorizadas.',
 peticion:'No inventar hechos, anexos, destinatarios ni citas legales.'
};
