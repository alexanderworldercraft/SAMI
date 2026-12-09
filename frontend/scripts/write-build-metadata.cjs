const fs = require("node:fs/promises");
const path = require("node:path");

// Charger exactement la même hiérarchie .env.production/.env que react-scripts.
process.env.NODE_ENV = "production";
const getClientEnvironment = require("react-scripts/config/env");
const paths = require("react-scripts/config/paths");

async function main() {
  const { normalizeSiteName } = await import("../src/seo/routePolicy.mjs");
  const { raw } = getClientEnvironment();
  // Liste fermée : ne jamais sérialiser l'environnement de build.
  const metadata = {
    schemaVersion: 1,
    siteName: normalizeSiteName(raw.REACT_APP_NAME),
    version: raw.REACT_APP_VER || require("../package.json").version,
  };
  const target = path.join(paths.appBuild, "sami-build.json");
  await fs.writeFile(target + ".tmp", JSON.stringify(metadata) + "\n");
  await fs.rename(target + ".tmp", target);
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
