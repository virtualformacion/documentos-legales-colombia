const sale=['Precio en COP','Forma y fechas de pago','Fecha y condiciones de entrega','Estado jurídico y gravámenes','Distribución de gastos','Incumplimiento y acuerdos'];
const vehicle=['Placa','Marca','Línea','Modelo','Color','Combustible','Cilindraje','Kilometraje','Capacidad de pasajeros','Número de serie','Número de motor','Número de chasis','VIN','Clase del vehículo','Tipo de servicio','Licencia de tránsito','Organismo de tránsito','Estado del vehículo','Gastos y plazo de traspaso',...sale];
const directions=['norte','sur','oriente','occidente'];
const propertyMeasures=['Área total','Medida de frente','Medida de fondo',...directions.flatMap(d=>['Lindero '+d,'Longitud del lindero '+d])];
const land=['Dirección o ubicación exacta del inmueble','Departamento y municipio del inmueble','Matrícula inmobiliaria','Referencia catastral','Escritura y antecedentes de propiedad',...propertyMeasures,'Otros linderos según título','Afectaciones y servidumbres',...sale];
const rent=['Dirección del inmueble','Descripción e inventario','Canon mensual COP','Fecha y medio de pago','Inicio y duración','Servicios y administración','Destino del inmueble','Reparaciones y restitución','Garantías permitidas y condiciones de terminación',...propertyMeasures];
export const catalog={
 carro:['Compraventa de carro','🚗',['Vendedor','Comprador'],vehicle],moto:['Compraventa de moto','🏍️',['Vendedor','Comprador'],vehicle],pesado:['Compraventa de vehículo pesado','🚚',['Vendedor','Comprador'],[...vehicle,'Capacidad y configuración']],terreno:['Promesa de compraventa de terreno','📐',['Promitente vendedor','Promitente comprador'],[...land,'Fecha o condición determinada para celebrar la compraventa','Fecha y notaría de escritura pública']],casa:['Promesa de compraventa de casa o apartamento','🏠',['Promitente vendedor','Promitente comprador'],[...land,'Propiedad horizontal y anexos','Fecha o condición determinada para celebrar la compraventa','Fecha y notaría de escritura pública']],finca:['Promesa de compraventa de finca','🌳',['Promitente vendedor','Promitente comprador'],[...land,'Vereda y corregimiento','Cultivos, aguas y construcciones','Fecha o condición determinada para celebrar la compraventa','Fecha y notaría de escritura pública']],donacion:['Proyecto de donación de inmueble','🎁',['Donante','Donatario'],[...land.filter(x=>!sale.includes(x)),'Valor del inmueble','Parentesco y condiciones']],vivienda:['Arrendamiento de vivienda','🔑',['Arrendador','Arrendatario'],rent],local:['Arrendamiento de local','🏪',['Arrendador','Arrendatario'],[...rent,'Actividad comercial']],prestamo:['Préstamo de dinero','💵',['Prestamista','Prestatario'],['Capital COP','Fecha de desembolso','Primera cuota','Interés mensual (%)','Plazo','Unidad del plazo','Cantidad de cuotas','Frecuencia de pago','Método de interés','Forma de pago','Garantías','Mora y condiciones']],laboral:['Contrato laboral','💼',['Empleador','Trabajador'],['Tipo de contrato','Cargo y funciones','Lugar de trabajo','Salario COP','Jornada','Fecha de inicio','Duración si aplica','Prestaciones y condiciones']],servicios:['Prestación de servicios','🛠️',['Contratante','Contratista'],['Objeto y entregables','Honorarios COP','Forma de pago','Plazo','Obligaciones y terminación']],peticion:['Derecho de petición','📄',['Peticionario'],['Entidad destinataria','Hechos','Solicitudes concretas','Fundamentos conocidos','Anexos','Dirección o correo de notificación']],poder:['Poder especial','✍️',['Poderdante','Apoderado'],['Entidad destinataria','Gestiones autorizadas','Alcance y vigencia']],transito:['Mandato para trámites de tránsito','🚘',['Mandante','Mandatario'],['Organismo de tránsito','Placa','Marca','VIN o chasis','Trámite autorizado','Facultades y vigencia']],pension:['Poder para cobro de pensión o subsidio','🤝',['Poderdante','Apoderado'],['Entidad pagadora','Programa o prestación','Periodo autorizado','Facultades y restricciones']],reclaboral:['Recomendación laboral','📋',['Recomendante','Recomendado'],['Empresa y cargo','Periodo laboral','Cualidades verificadas','Contacto del recomendante']],recpersonal:['Recomendación personal','👥',['Recomendante','Recomendado'],['Tiempo y tipo de relación','Cualidades verificadas','Contacto']],otro:['Otro documento privado','📝',['Parte 1','Parte 2'],['Tipo de documento','Finalidad','Hechos y condiciones','Obligaciones y acuerdos']]};

const saleRequired=['Precio en COP','Forma y fechas de pago','Fecha y condiciones de entrega'];
const vehicleRequired=['Placa','Marca','Línea','Modelo','Color','Clase del vehículo','Tipo de servicio','Combustible','Capacidad de pasajeros','Número de motor','Número de chasis','Estado del vehículo','Gastos y plazo de traspaso',...saleRequired];
const landRequired=['Dirección o ubicación exacta del inmueble','Departamento y municipio del inmueble',...propertyMeasures.filter(x=>!x.startsWith('Lindero '))];
const rentRequired=['Dirección del inmueble','Canon mensual COP','Fecha y medio de pago','Inicio y duración','Destino del inmueble'];
export const requiredFields={carro:vehicleRequired,moto:vehicleRequired,pesado:[...vehicleRequired,'Capacidad y configuración'],terreno:[...landRequired,...saleRequired,'Fecha o condición determinada para celebrar la compraventa'],casa:[...landRequired,...saleRequired,'Fecha o condición determinada para celebrar la compraventa'],finca:[...landRequired,...saleRequired,'Fecha o condición determinada para celebrar la compraventa'],donacion:[...landRequired,'Valor del inmueble'],vivienda:rentRequired,local:[...rentRequired,'Actividad comercial'],prestamo:['Capital COP','Fecha de desembolso','Primera cuota','Interés mensual (%)','Plazo','Unidad del plazo','Cantidad de cuotas','Frecuencia de pago','Método de interés','Forma de pago'],laboral:['Tipo de contrato','Cargo y funciones','Lugar de trabajo','Salario COP','Jornada','Fecha de inicio'],servicios:['Objeto y entregables','Honorarios COP','Forma de pago','Plazo'],peticion:['Entidad destinataria','Hechos','Solicitudes concretas','Dirección o correo de notificación'],poder:['Entidad destinataria','Gestiones autorizadas','Alcance y vigencia'],transito:['Organismo de tránsito','Placa','Marca','VIN o chasis','Trámite autorizado','Facultades y vigencia'],pension:['Entidad pagadora','Programa o prestación','Periodo autorizado','Facultades y restricciones'],reclaboral:['Empresa y cargo','Periodo laboral','Cualidades verificadas'],recpersonal:['Tiempo y tipo de relación','Cualidades verificadas'],otro:['Tipo de documento','Finalidad','Hechos y condiciones']};
export const vehicleSaleKinds=['carro','moto','pesado'];
export const vehicleClasses={carro:['Automóvil','Camioneta','Campero'],moto:['Motocicleta','Motociclo','Motocarro','Mototriciclo','Cuatrimoto'],pesado:['Camión','Tractocamión','Bus','Buseta','Microbús']};
export const vehicleChoices={'Clase del vehículo':['Motocicleta','Automóvil','Camioneta','Campero','Motocarro','Mototriciclo','Motociclo','Cuatrimoto','Camión','Tractocamión','Microbús','Buseta','Bus'],'Tipo de servicio':['Particular','Público','Oficial','Diplomático o consular'],'Estado del vehículo':['Nuevo','Usado en excelente estado','Usado en buen estado','Usado en estado regular','Usado, requiere reparaciones','Usado, con detalles informados al comprador']};
export const clean=v=>typeof v==='string'?v.trim():typeof v==='number'&&Number.isFinite(v)?String(v):'';
export const meaningful=v=>!!clean(v)&&! /^(no aplica|n\/?a|ninguno|ninguna|sin dato|desconocido|[-.]+)$/i.test(clean(v));
export function missingFields(k,f){const missing=(requiredFields[k]||[]).filter(x=>(!meaningful(f?.[x])||(vehicleSaleKinds.includes(k)&&vehicleChoices[x]&&/^otro(?:\s*\(especificar\))?$/i.test(clean(f?.[x])))));if(['carro','moto','pesado'].includes(k)&&!meaningful(f?.VIN)&&!meaningful(f?.['Número de chasis']))missing.push('VIN o número de chasis');for(const name of requiredFields[k]||[])if(measurementFields[name]&&!meaningful(f?.[unitKey(name)]))missing.push(unitKey(name));if(['vivienda','local'].includes(k)&&propertyMeasures.some(x=>meaningful(f?.[x])||meaningful(f?.[unitKey(x)])))for(const x of propertyMeasures.filter(x=>!x.startsWith('Lindero '))){if(!meaningful(f?.[x]))missing.push(x);if(!meaningful(f?.[unitKey(x)]))missing.push(unitKey(x));}if(['carro','moto','pesado'].includes(k)&&!electricVehicle(f)){if(!meaningful(f?.Cilindraje))missing.push('Cilindraje');if(!meaningful(f?.[unitKey('Cilindraje')]))missing.push(unitKey('Cilindraje'));}return missing;}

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

// Metadatos compartidos por el formulario y el servidor. Las unidades viajan
// como campos separados con la clave unitKey(nombre).
export const unitKey=name=>'Unidad de '+name;
const lengthUnits=['m','cm','mm','km'];
export const measurementFields={
 'Área total':{units:['m²','cm²','ha','km²']},
 'Medida de frente':{units:lengthUnits},
 'Medida de fondo':{units:lengthUnits},
 ...Object.fromEntries(directions.map(d=>['Longitud del lindero '+d,{units:lengthUnits}])),
 'Cilindraje':{units:['cm³','L']},
 'Kilometraje':{units:['km']}
};
export const numericFields={
 'Precio en COP':{integer:true,min:1},'Valor del inmueble':{integer:true,min:1},
 'Canon mensual COP':{integer:true,min:1},'Salario COP':{integer:true,min:1},
 'Honorarios COP':{integer:true,min:0},'Capacidad de pasajeros':{integer:true,min:1},
 'Capital COP':{integer:true,min:1},'Cantidad de cuotas':{integer:true,min:1},
 'Interés mensual (%)':{min:0,max:100}
};
export const dateFields=['Fecha de desembolso','Primera cuota','Fecha de inicio'];
export function decimalValue(v){
 const raw=clean(v);
 if(!/^\d+(?:[.,]\d{1,6})?$/.test(raw))return NaN;
 const n=Number(raw.replace(',','.'));
 return Number.isFinite(n)&&n<=Number.MAX_SAFE_INTEGER?n:NaN;
}
export function fieldErrors(kind,fields){
 const errors=[];
 if(vehicleSaleKinds.includes(kind)&&meaningful(fields?.['Clase del vehículo'])&&!vehicleClasses[kind].includes(clean(fields['Clase del vehículo'])))errors.push('Clase del vehículo: selecciona una clase correspondiente a este contrato');
 for(const name of catalog[kind]?.[3]||[]){
  const value=clean(fields?.[name]);
  const measure=measurementFields[name];
  if(measure){
   const unit=clean(fields?.[unitKey(name)]);
   if(!value&&!unit)continue;
   const n=decimalValue(value);
   if(!Number.isFinite(n)||(name==='Kilometraje'?n<0:n<=0))errors.push(name+': introduce una cantidad válida');
   if(!measure.units.includes(unit))errors.push(name+': selecciona una unidad válida');
  }else if(numericFields[name]&&value){
   const rule=numericFields[name],n=decimalValue(value);
   if(!Number.isFinite(n)||n<rule.min||(rule.max!==undefined&&n>rule.max)||(rule.integer&&!Number.isSafeInteger(n)))errors.push(name+': introduce un número válido');
  }
 }
 return errors;
}
export function measurementWarning(kind,fields){
 if(!['terreno','casa','finca','donacion'].includes(kind))return '';
 const convert=(name,factors)=>decimalValue(fields?.[name])*factors[fields?.[unitKey(name)]];
 const lengths={m:1,cm:.01,mm:.001,km:1000};
 const area=convert('Área total',{'m²':1,'cm²':.0001,ha:10000,'km²':1000000});
 const calculated=convert('Medida de frente',lengths)*convert('Medida de fondo',lengths);
 if(!Number.isFinite(area)||!Number.isFinite(calculated)||area<=0||calculated<=0)return '';
 return Math.abs(area-calculated)>Math.max(.000001,area*.000001)?'El área indicada no coincide con frente × fondo para un inmueble rectangular. Verifica las medidas; un inmueble irregular puede tener un área diferente.':'';
}

export const electricVehicle=f=>/^(eléctrico|electrico|eléctrica|electrica)$/i.test(clean(f?.Combustible));
export const departments=['Amazonas','Antioquia','Arauca','Atlántico','Bogotá, D. C.','Bolívar','Boyacá','Caldas','Caquetá','Casanare','Cauca','Cesar','Chocó','Córdoba','Cundinamarca','Guainía','Guaviare','Huila','La Guajira','Magdalena','Meta','Nariño','Norte de Santander','Putumayo','Quindío','Risaralda','San Andrés, Providencia y Santa Catalina','Santander','Sucre','Tolima','Valle del Cauca','Vaupés','Vichada'];
export const locationKinds=['Ciudad','Municipio','Vereda','Corregimiento'];
export const propertyKinds=['terreno','casa','finca','donacion','vivienda','local'];
export function validLocation(v){return !!v&&locationKinds.includes(v.type)&&departments.includes(v.department)&&meaningful(v.name)&&clean(v.name).length<=150&&(!['Vereda','Corregimiento'].includes(v.type)||meaningful(v.parent)&&clean(v.parent).length<=150);}
export function locationText(v){if(!validLocation(v))return '';const name=s=>clean(s).toLocaleLowerCase('es-CO').replace(/\p{L}+/gu,(w,i)=>i&&['de','del','la','las','los','y'].includes(w)?w:w[0].toUpperCase()+w.slice(1));const n=name(v.name).replace(/\bCucuta\b/g,'Cúcuta').replace(/\bFundacion\b/g,'Fundación').replace(/\bMedellin\b/g,'Medellín').replace(/\bSantamarta\b/g,'Santa Marta').replace(/\bBogota\b/g,'Bogotá');const parent=['Vereda','Corregimiento'].includes(v.type)?', municipio de '+name(v.parent):'';return v.type.toLowerCase()+' de '+n+parent+(v.department==='Bogotá, D. C.'&&/^bogot[aá]$/i.test(n)?', D. C.':', '+v.department);}
