/** Keluar dengan kode 1 bila ada berkas yang lebih baru daripada hasil build terakhir. */
import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const built = existsSync(".next/BUILD_ID") ? statSync(".next/BUILD_ID").mtimeMs : 0;
const newer = (p) => {
  const s = statSync(p);
  return s.isDirectory() ? readdirSync(p).some((f) => newer(path.join(p, f))) : Math.max(s.mtimeMs, s.ctimeMs) > built;
};
process.exit(["src", "public", "package.json", "next.config.ts"].some(newer) ? 1 : 0);
