// Pone un número de versión nuevo (?v=...) a los archivos .js y .css que cargan las páginas.
// Así los navegadores descargan la versión nueva enseguida, sin esperar a que caduque su copia
// guardada (GitHub Pages deja guardar los archivos 10 minutos).
//
// Uso, antes de subir cambios a GitHub:   node actualizar-version.js
const fs = require("fs");
const path = require("path");

const version = new Date().toISOString().replace(/\D/g, "").slice(0, 12); // ej. 202612011906
const patron = /((?:src|href)="(?:assets|datos)\/[^"?]+\.(?:js|css))(?:\?v=[^"]*)?"/g;

for (const archivo of fs.readdirSync(__dirname).filter((f) => f.endsWith(".html"))) {
  const ruta = path.join(__dirname, archivo);
  const antes = fs.readFileSync(ruta, "utf8");
  const despues = antes.replace(patron, `$1?v=${version}"`);
  if (despues !== antes) fs.writeFileSync(ruta, despues);
  console.log(`${archivo}: ${(despues.match(patron) || []).length} archivos con v=${version}`);
}
