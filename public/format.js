
export const digits = n => String(Math.trunc(Number(n)))
 .replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const small = [
 'CERO','UNO','DOS','TRES','CUATRO',
 'CINCO','SEIS','SIETE','OCHO','NUEVE',
 'DIEZ','ONCE','DOCE','TRECE','CATORCE',
 'QUINCE','DIECISÉIS','DIECISIETE',
 'DIECIOCHO','DIECINUEVE','VEINTE',
 'VEINTIUNO','VEINTIDÓS','VEINTITRÉS',
 'VEINTICUATRO','VEINTICINCO','VEINTISÉIS',
 'VEINTISIETE','VEINTIOCHO','VEINTINUEVE'
];

const ap = s => s
 .replace(/VEINTIUNO$/, 'VEINTIÚN')
 .replace(/UNO$/, 'UN');

// Convertir números a letras.
export function words(n) {

 n = Number(n);

 if (!Number.isSafeInteger(n) || n < 0) return '';

 if (n < 30) return small[n];

 if (n < 100) {

  return [
   '', '', '', 'TREINTA', 'CUARENTA',
   'CINCUENTA', 'SESENTA', 'SETENTA',
   'OCHENTA', 'NOVENTA'
  ][Math.floor(n / 10)]
  + (n % 10 ? ' Y ' + words(n % 10) : '');

 }

 if (n === 100) return 'CIEN';

 if (n < 1000) {

  return [
   '', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS',
   'CUATROCIENTOS', 'QUINIENTOS',
   'SEISCIENTOS', 'SETECIENTOS',
   'OCHOCIENTOS', 'NOVECIENTOS'
  ][Math.floor(n / 100)]
  + (n % 100 ? ' ' + words(n % 100) : '');

 }

 for (const [v, s, p] of [
  [1e12, 'BILLÓN', 'BILLONES'],
  [1e6, 'MILLÓN', 'MILLONES'],
  [1000, 'MIL', 'MIL']
 ]) {

  if (n >= v) {

   const q = Math.floor(n / v);
   const r = n % v;

   return (
    v === 1000 && q === 1
     ? 'MIL'
     : ap(words(q)) + ' ' + (q === 1 ? s : p)
   ) + (r ? ' ' + words(r) : '');

  }

 }

 return '';

}

// Cantidades monetarias en letras y cifras.
export function moneyWords(n) {

 n = Number(n);

 if (!Number.isSafeInteger(n) || n < 0) return '';

 return ap(words(n))
  + (
   n === 1
    ? ' PESO'
    : n >= 1e6 && n % 1e6 === 0
     ? ' DE PESOS'
     : ' PESOS'
  )
  + ' ($' + digits(n) + ' COP)';

}

// Formato de fechas legales.
export const formalDate = s => {

 const value = String(s ?? '');

 if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
  return value;
 }

 const [y, m, d] = value.split('-');

 const months = [
  'ENERO', 'FEBRERO', 'MARZO',
  'ABRIL', 'MAYO', 'JUNIO',
  'JULIO', 'AGOSTO', 'SEPTIEMBRE',
  'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'
 ];

 const date = new Date(value + 'T00:00:00Z');

 if (
  Number.isNaN(date.getTime()) ||
  date.toISOString().slice(0, 10) !== value
 ) {
  return value;
 }

 return `${d} DÍAS DEL MES DE ${months[Number(m) - 1]} DEL AÑO ${y}`;

};

// Normalizar el contenido de los documentos.
export function formatBody(s) {

 let text = String(s ?? '');

 // Normalizar saltos de línea.
 text = text.replace(/\r\n?/g, '\n');

 // Convertir fechas ISO a fechas formales.
 text = text.replace(
  /\b(\d{4}-\d{2}-\d{2})\b/g,
  (_, d) => formalDate(d)
 );

 // Normalizar cantidades monetarias colombianas.
 // No modificar cantidades decimales ambiguas.
 text = text.replace(
  /(?:\$[ \t]*(\d{1,3}(?:\.\d{3})+|\d+)(?!\d|[.,]\d)(?:[ \t]*COP\b)?|(?<![\d.,])\b(\d{1,3}(?:\.\d{3})+|\d+)[ \t]*COP\b)/gi,
  (match, a, b) => {

   const n = Number((a || b).replace(/\./g, ''));

   return Number.isSafeInteger(n) && n >= 0
    ? '$' + digits(n) + ' COP'
    : match;

  }
 );

 // Corregir espacios repetidos.
 text = text.replace(/[ \t]{2,}/g, ' ');

 // Eliminar espacios antes de signos de puntuación.
 text = text.replace(/[ \t]+([,.;:!?])/g, '$1');

 // Corregir espacios dentro de paréntesis.
 text = text.replace(/\([ \t]+/g, '(');
 text = text.replace(/[ \t]+\)/g, ')');

 // Eliminar espacios sobrantes al final de las líneas.
 text = text.replace(/[ \t]+$/gm, '');

 // Evitar saltos de línea excesivos.
 text = text.replace(/\n{3,}/g, '\n\n');

 // Conservar las negritas generadas por Gemini.
 // No alterar los tipos de identificación suministrados.
 return text.trim();

}
