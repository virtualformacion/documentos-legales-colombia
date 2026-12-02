# Documentos Legales Colombia — V3 — prototipo sin R2

No publicar comercialmente sin pruebas de integración, revisión jurídica colombiana y revisión de seguridad. No es una notaría. Las promesas de venta de inmuebles no transfieren dominio. El modelo puede cometer errores. La vista previa usa texto protegido por CSS, no impide capturas ni extracción técnica. La marca de agua es textual, no el escudo del ejemplo. No incluye webhook, correo, recuperación de tickets en otro dispositivo, eliminación automática, rate limiting ni copias de seguridad. La verificación se realiza consultando Wompi desde el servidor al regresar del checkout. El panel permite cambiar precios y consultar los últimos 100 registros. La sesión administrativa es un token estático derivado del secreto: rotar SESSION_SECRET para revocarlo; sustituir por sesiones con expiración y protección contra intentos antes de producción. La clave de Gemini compartida debe revocarse.

## Cloudflare Pages
1. Subir el contenido de esta carpeta a un repositorio GitHub (preferiblemente privado; público permitido sin datos ni secretos). No subir credenciales.
2. En Cloudflare crear D1 `documentos-legales-db`, ejecutar el contenido de schema.sql en su consola.
3. Crear proyecto Pages desde GitHub, framework None, comando de compilación `npm install`, directorio de salida `public`, raíz del repositorio.
4. En Settings > Bindings agregar D1 con nombre `DB`. Configurar en producción y en preview si se usa.
5. En Variables and Secrets configurar GEMINI_API_KEY (nueva), GEMINI_MODEL (modelo disponible en tu cuenta), WOMPI_PUBLIC_KEY, WOMPI_INTEGRITY_SECRET, WOMPI_ENVIRONMENT=sandbox, ADMIN_USERNAME, ADMIN_PASSWORD, SESSION_SECRET. Usar claves de pruebas Wompi primero. Escribir la contraseña directamente como secreto cifrado de Cloudflare, sin calcular hash manualmente. Usar secreto aleatorio largo, por ejemplo `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
6. Redesplegar después de configurar bindings y variables. Probar creación, revisión, descarga bloqueada sin pago, pago sandbox y acceso administrativo. No activar producción hasta validar todos los escenarios.

## Desarrollo
`npm install`, configurar bindings locales con Wrangler y ejecutar `npm run dev`. Las funciones usan APIs web estándar y un módulo PDF separado para facilitar migraciones futuras.

## Pendientes antes de producción
Plantillas legales revisadas por abogado, validación más profunda de datos, privacidad y consentimiento conforme a Ley 1581, política de retención, límites de uso, autenticación robusta, webhook firmado e idempotente, reconciliación de pagos, vista previa rasterizada, diseño PDF exacto, pruebas de integración reales. No se han ejecutado pagos ni llamadas Gemini en este entorno.

## V3: alojamiento gratuito
Solo se requiere D1 (DB). El PDF se genera bajo demanda desde el texto guardado, sin almacenamiento de objetos ni nueva llamada al modelo. Mantener el plan gratuito; los límites de CPU y cuotas pueden impedir solicitudes. Wompi cobra por ventas reales. Usar Gemini gratuito solo con datos ficticios hasta revisar privacidad.

## V4
Sin cambios de esquema D1. Sustituir archivos existentes y agregar src/crest.js. El escudo se incorpora desde la referencia aportada, con leyenda de documento privado. La descarga pública exige pago aprobado; la descarga administrativa usa una ruta separada con sesión firmada de una hora. El panel permite editar precios de documentos nuevos y el texto de borradores sin pago iniciado. Los documentos pendientes o pagados no se editan. Rotar SESSION_SECRET y ADMIN_PASSWORD antes de publicar; probar con Wompi sandbox y datos ficticios. No se ha realizado prueba de despliegue real de esta versión.

## V6
Los cuatro campos de nombres y apellidos son obligatorios por defecto. Marcar expresamente la ausencia de segundo nombre o segundo apellido permite omitir ese campo. Validación en cliente y servidor.

## V7
Conserva el esquema D1. Los nuevos registros guardan metadatos de huella y cuotas en parties; los PDF antiguos siguen siendo compatibles. Limpieza al acceder a la API y, para limpieza diaria sin visitas, desplegar una vez `npx wrangler deploy --config cleanup/wrangler.toml` desde la raíz, verificando el ID de D1. La eliminación incluye documentos pagados; conservar comprobantes de pago en Wompi. Préstamos: interés simple mensual, mes de 30 días para cálculo, capital constante en modalidad saldo; fechas mensuales de calendario. Verificar tasa máxima legal aplicable antes de contratar. Probar en entorno de pruebas antes de publicar.

## V7.2
Tipos de identificación por participante, validación del comprador antes del pago, títulos específicos, instrucciones de redacción contextual y cualidades confirmadas, marca de agua de vista previa. Sin migración D1. Pruebas de sintaxis y funciones de identificación; pendiente prueba integral en Cloudflare.

## V7.3
Recomendante y recomendado con identificación estructurada; solo firma el recomendante. Corrección del mismo borrador antes del pago, conservando formulario y pagador en memoria de la pestaña. No requiere migración D1.

## V7.4
Cartas con encabezado y cierre controlados por código, contacto del recomendante, instrucciones específicas de compraventa V6 y ajuste de papel según líneas y firmas. Validar en Cloudflare antes de producción.
