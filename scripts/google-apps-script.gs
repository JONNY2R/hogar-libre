const SHEET_NAME = "Leads";
const EXPECTED_SECRET = "cambia-este-secreto";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");

    if (EXPECTED_SECRET && data.secret !== EXPECTED_SECRET) {
      return jsonResponse({ ok: false, error: "No autorizado" });
    }

    const sheet = getLeadSheet();
    const tipo = clean(data.tipoSolicitud);

    if (tipo === "Comprar casa") {
      sheet.appendRow([
        clean(data.fechaHora),
        "Comprar casa",
        clean(data.nombre),
        clean(data.telefono),
        clean(data.nss),
        clean(data.ciudad),
        "",
        ""
      ]);
    } else if (tipo === "Vender casa") {
      sheet.appendRow([
        clean(data.fechaHora),
        "Vender casa",
        clean(data.nombre),
        clean(data.telefono),
        "",
        "",
        clean(data.direccion),
        clean(data.comentarios)
      ]);
    } else {
      return jsonResponse({ ok: false, error: "Tipo de solicitud invalido" });
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error) });
  }
}

function getLeadSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Fecha y hora",
      "Tipo de solicitud",
      "Nombre",
      "Telefono",
      "NSS",
      "Ciudad",
      "Direccion",
      "Comentarios"
    ]);
  }

  return sheet;
}

function clean(value) {
  return String(value || "").trim().slice(0, 500);
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
