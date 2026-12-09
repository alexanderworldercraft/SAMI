import fs from "node:fs/promises";
import path from "node:path";
import { normalizeSiteName } from "../../frontend/src/seo/routePolicy.mjs";

// Relire le nom à chaque requête, comme index.html : un build peut être remplacé
// sans redémarrage. APP_NAME reste le repli pour les anciens builds.
export async function resolveFrontendSiteName(frontendBuildRoot, fallbackName) {
  try {
    const metadata = JSON.parse(await fs.readFile(path.join(frontendBuildRoot, "sami-build.json"), "utf8"));
    if (metadata?.schemaVersion === 1 && typeof metadata.siteName === "string" && metadata.siteName.trim()) {
      return normalizeSiteName(metadata.siteName);
    }
  } catch (error) {
    if (error.code !== "ENOENT" && !(error instanceof SyntaxError)) throw error;
  }
  return normalizeSiteName(fallbackName);
}
