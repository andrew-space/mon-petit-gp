import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET(): Promise<Response> {
  const legacyPath = path.join(process.cwd(), "legacy", "mon-petit-gp-v56-driver-scroll-fix.html");
  const html = await readFile(legacyPath, "utf8");

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8"
    }
  });
}
