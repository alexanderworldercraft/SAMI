import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createServer } from "../server/createServer.js";
import { INDEXABLE_PAGE_PATHS, buildRouteSeo } from "../../frontend/src/seo/routePolicy.mjs";
import { resolveFrontendSiteName } from "../services/frontendBuildMetadata.js";

let root;
let server;
const script = fileURLToPath(new URL("../../frontend/scripts/write-build-metadata.cjs", import.meta.url));
const writeMetadata = (metadata) => fs.writeFile(path.join(root, "build/sami-build.json"), JSON.stringify(metadata));
beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), "sami-site-name-"));
  await fs.mkdir(path.join(root, "build"));
  await fs.mkdir(path.join(root, "uploads"));
  await fs.writeFile(path.join(root, "package.json"), '{"name":"fixture","version":"1.0.0"}');
  await fs.writeFile(path.join(root, "build/index.html"), '<html><head><meta name="sami-meta-start" content=""><title>SAMI</title><meta name="sami-meta-end" content=""></head><body><div id="root"></div></body></html>');
});
afterEach(async () => { await server?.close(); server = undefined; await fs.rm(root, { recursive: true, force: true }); });

async function startServer() {
  server = createServer({
    frontendBuildRootPath: path.join(root, "build"), uploadsRootPath: path.join(root, "uploads"),
    appName: "SAMI-LOCAL", publicUrl: "https://sami.example", publicHost: "sami.example",
    loadSocialPreviewMetadata: async () => ({ type: "movie", video: { title: "Un film", summary: "Un résumé" } }),
    loadPersonSocialPreviewMetadata: async () => ({ personId: 7, firstName: "Une", lastName: "Personne" }),
  });
  await server.ready();
}

describe("nom public issu du build frontend", () => {
  it("produit uniquement le nom et la version avec la hiérarchie .env de React", async () => {
    await fs.writeFile(path.join(root, ".env"), 'REACT_APP_NAME="Nom de base"\nREACT_APP_VER="8.7.3"\n');
    await fs.writeFile(path.join(root, ".env.production.local"), 'REACT_APP_NAME="  Médiathèque & amis  "\n');
    const env = { ...process.env, APP_NAME: "SAMI-LOCAL", REACT_APP_SECRET_TEST: "ne-pas-exporter", PRIVATE_SECRET_TEST: "ne-pas-exporter" };
    delete env.REACT_APP_NAME; delete env.REACT_APP_VER; delete env.BUILD_PATH;
    const result = spawnSync(process.execPath, [script], { cwd: root, env, encoding: "utf8" });
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(await fs.readFile(path.join(root, "build/sami-build.json"), "utf8"))).toEqual({ schemaVersion: 1, siteName: "Médiathèque & amis", version: "8.7.3" });
    const cliResult = spawnSync(process.execPath, [script], { cwd: root, env: { ...env, REACT_APP_NAME: "Autre instance", REACT_APP_VER: "9.0.0" }, encoding: "utf8" });
    expect(cliResult.status, cliResult.stderr).toBe(0);
    expect(JSON.parse(await fs.readFile(path.join(root, "build/sami-build.json"), "utf8"))).toEqual({ schemaVersion: 1, siteName: "Autre instance", version: "9.0.0" });
  });

  it("aligne les cinq pages sur React malgré APP_NAME=SAMI-LOCAL", async () => {
    await writeMetadata({ schemaVersion: 1, siteName: "SAMI", version: "8.7.3" });
    await startServer();
    for (const pathname of INDEXABLE_PAGE_PATHS) {
      const response = await server.inject({ url: pathname });
      const meta = buildRouteSeo({ pathname, siteName: "SAMI", origin: "https://sami.example" });
      expect(response.statusCode).toBe(200);
      expect(response.headers["x-robots-tag"]).toBe("index, follow");
      expect(response.body).not.toContain("SAMI-LOCAL");
      expect(response.body).toContain(`content="${meta.description.replaceAll("'", "&#39;")}"`);
      expect(response.body).toContain(`href="${meta.canonicalUrl}"`);
      expect(response.body).toContain('property="og:site_name" content="SAMI"');
      expect(response.body).toContain('name="application-name" content="SAMI"');
    }
    for (const url of ["/lecture/42", "/personnes/7"]) {
      const response = await server.inject({ url });
      expect(response.statusCode).toBe(200);
      expect(response.headers["x-robots-tag"]).toBe("noindex, nofollow");
      expect(response.body).toContain('property="og:site_name" content="SAMI"');
      expect(response.body).not.toContain("SAMI-LOCAL");
    }
    for (const url of ["/login", "/inconnue"]) {
      const response = await server.inject({ url });
      expect(response.headers["x-robots-tag"]).toBe("noindex, nofollow");
      expect(response.body).not.toContain("SAMI-LOCAL");
    }
  });

  it("relit le nom personnalisé quand le build est remplacé, y compris les aperçus", async () => {
    await writeMetadata({ schemaVersion: 1, siteName: "SAMI" });
    await startServer();
    expect((await server.inject({ url: "/" })).body).toContain("<title data-rh=\"true\">SAMI</title>");
    await writeMetadata({ schemaVersion: 1, siteName: '  Médiathèque & "amis"  ' });
    for (const url of ["/", "/lecture/42", "/personnes/7"]) {
      const response = await server.inject({ url });
      expect(response.body).toContain('property="og:site_name" content="Médiathèque &amp; &quot;amis&quot;"');
      expect(response.body).not.toContain("SAMI-LOCAL");
    }
  });

  it("préserve le nom backend pour les anciens builds ou métadonnées invalides", async () => {
    expect(await resolveFrontendSiteName(path.join(root, "build"), "Mon instance")).toBe("Mon instance");
    for (const metadata of [null, { schemaVersion: 2, siteName: "Nouveau" }, { schemaVersion: 1, siteName: " " }, { schemaVersion: 1, siteName: 42 }]) {
      await writeMetadata(metadata);
      expect(await resolveFrontendSiteName(path.join(root, "build"), "Mon instance")).toBe("Mon instance");
    }
    await fs.writeFile(path.join(root, "build/sami-build.json"), "{");
    expect(await resolveFrontendSiteName(path.join(root, "build"), "Mon instance")).toBe("Mon instance");
  });
});
