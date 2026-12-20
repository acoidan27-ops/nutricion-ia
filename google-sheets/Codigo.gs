/**
 * Nutrición IA · almacén en Google Sheets
 * Guarda los datos de la app en una hoja de cálculo de tu Google Drive.
 * 1) Ejecuta la función «preparar» una vez: crea la hoja y una clave secreta
 *    (la verás en el registro de ejecución; no la compartas).
 * 2) Implementar > Nueva implementación > Aplicación web:
 *    Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario.
 * 3) En la app: Más > Historial, copias y Google Sheets: pega la URL y la clave.
 */
const HOJA = 'datos';
const MAX_CELDA = 49000;

function doGet() {
  return salida({ ok: true, app: 'nutricion-ia' });
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return salida({ ok: false, error: 'json' }); }
  const clave = PropertiesService.getScriptProperties().getProperty('CLAVE');
  if (!req || !clave || req.clave !== clave) return salida({ ok: false, error: 'clave' });
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const hoja = abrirHoja();
    if (req.action === 'get') {
      const filas = hoja.getDataRange().getValues();
      const docs = {};
      for (let i = 1; i < filas.length; i++) {
        if (!filas[i][0]) continue;
        try { docs[String(filas[i][0])] = JSON.parse(filas[i][1]); } catch (err) {}
      }
      return salida({ ok: true, docs: docs });
    }
    if (req.action === 'put' && Array.isArray(req.docs)) {
      const filas = hoja.getDataRange().getValues();
      const pos = {};
      for (let i = 1; i < filas.length; i++) if (filas[i][0]) pos[String(filas[i][0])] = i + 1;
      const borrar = [];
      req.docs.forEach(function (d) {
        const id = String(d.id || '');
        if (!/^(meta|d-\d{4}-\d{2}-\d{2})$/.test(id)) return;
        if (d.body === null) { if (pos[id]) borrar.push(pos[id]); return; }
        const json = JSON.stringify(d.body);
        if (json.length > MAX_CELDA) throw new Error('demasiado_grande:' + id);
        const fila = [id, json, new Date()];
        if (pos[id]) hoja.getRange(pos[id], 1, 1, 3).setValues([fila]);
        else { hoja.appendRow(fila); pos[id] = hoja.getLastRow(); }
      });
      borrar.sort(function (a, b) { return b - a; }).forEach(function (r) { hoja.deleteRow(r); });
      return salida({ ok: true });
    }
    return salida({ ok: false, error: 'accion' });
  } catch (err) {
    return salida({ ok: false, error: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function abrirHoja() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('HOJA_ID');
  let libro = null;
  if (id) { try { libro = SpreadsheetApp.openById(id); } catch (err) { libro = null; } }
  if (!libro) {
    libro = SpreadsheetApp.create('Nutrición IA · datos');
    props.setProperty('HOJA_ID', libro.getId());
  }
  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) {
    hoja = libro.getSheets()[0];
    hoja.setName(HOJA);
    hoja.getRange(1, 1, 1, 3).setValues([['id', 'datos', 'actualizado']]);
    hoja.setFrozenRows(1);
  }
  return hoja;
}

/** Ejecuta esta función una vez desde el editor para crear la hoja y dar permisos. */
function preparar() {
  const props = PropertiesService.getScriptProperties();
  let clave = props.getProperty('CLAVE');
  if (!clave) {
    clave = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
    props.setProperty('CLAVE', clave);
  }
  const hoja = abrirHoja();
  Logger.log('Hoja lista: ' + hoja.getParent().getUrl());
  Logger.log('CLAVE: ' + clave);
}

function salida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
