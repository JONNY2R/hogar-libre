# Hogar Libre Landing Page

Landing page inmobiliaria para captar prospectos de compra con INFONAVIT y venta de propiedades.

## Ejecutar localmente

```bash
npm.cmd install
npm.cmd run dev
```

Si PowerShell no reconoce `npm.cmd`:

```bash
iniciar-localhost.cmd
```

Abre `http://localhost:3000`.

## Google Sheets

La pagina envia ambos formularios a `/api/leads`. Esa API valida los datos y los reenvia a Google Apps Script para guardar en Google Sheets.

### 1. Crear la hoja

1. Entra a Google Drive.
2. Crea una hoja nueva.
3. Nombra el archivo: `Hogar Libre - Leads`.
4. Crea o renombra una pestaña como `Leads`.
5. Agrega esta primera fila:

```text
Fecha y hora | Tipo de solicitud | Nombre | Telefono | NSS | Ciudad | Direccion | Comentarios
```

### 2. Crear Apps Script

1. En la hoja, ve a `Extensiones > Apps Script`.
2. Borra el contenido inicial.
3. Copia el contenido de [scripts/google-apps-script.gs](scripts/google-apps-script.gs).
4. Pega el codigo en Apps Script.
5. Cambia esta linea por tu propio secreto:

```js
const EXPECTED_SECRET = "cambia-este-secreto";
```

Ejemplo:

```js
const EXPECTED_SECRET = "hogar-libre-2026";
```

6. Guarda el proyecto.

### 3. Publicar como Web App

1. En Apps Script, presiona `Implementar > Nueva implementacion`.
2. En tipo, elige `Aplicacion web`.
3. Configura:

```text
Ejecutar como: Yo
Quien tiene acceso: Cualquier persona
```

4. Presiona `Implementar`.
5. Autoriza permisos.
6. Copia la URL de la Web App. Debe terminar parecido a `/exec`.

### 4. Conectar la pagina

En `.env` coloca:

```bash
GOOGLE_SHEETS_WEB_APP_URL="TU_URL_DE_APPS_SCRIPT"
GOOGLE_SHEETS_SECRET="el-mismo-secreto-del-script"
```

Reinicia el servidor local.

### 5. Probar

1. Abre `http://localhost:3000`.
2. Llena el formulario `Comprar casa`.
3. Revisa que llegue una fila con:
   `Fecha y hora`, `Comprar casa`, `Nombre`, `Telefono`, `NSS`, `Ciudad`.
4. Llena el formulario `Vender casa`.
5. Revisa que llegue una fila con:
   `Fecha y hora`, `Vender casa`, `Nombre`, `Telefono`, `Direccion`, `Comentarios`.

## GitHub

1. Crea una cuenta o entra a GitHub.
2. Crea un repositorio nuevo, por ejemplo `hogar-libre-landing`.
3. En una terminal dentro del proyecto ejecuta:

```bash
git init
git add .
git commit -m "Landing Hogar Libre con captacion a Google Sheets"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/hogar-libre-landing.git
git push -u origin main
```

## Vercel

1. Entra a Vercel.
2. Presiona `Add New Project`.
3. Conecta GitHub y selecciona el repositorio.
4. En `Environment Variables` agrega:

```bash
GOOGLE_SHEETS_WEB_APP_URL
GOOGLE_SHEETS_SECRET
```

5. Presiona `Deploy`.
6. Abre la URL publicada y prueba ambos formularios.

## Verificaciones

- Todos los botones de WhatsApp usan `https://wa.me/message/BOLE6BKJLOC2F1`.
- El catalogo usa `https://wa.me/c/5214775953053`.
- Los formularios validan campos obligatorios.
- Se evita spam basico con honeypot, tiempo minimo y limite simple por IP.
- Los formularios muestran mensajes de exito o error amigables.

## Comandos utiles

```bash
npm.cmd run lint
npm.cmd run build
npm.cmd run dev
```
