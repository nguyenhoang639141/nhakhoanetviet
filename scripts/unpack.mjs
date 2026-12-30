// Chạy tự động trước khi build (cả trên Vercel): giải nén assets-zip nếu có.
import fs from "node:fs";
import path from "node:path";
import { unzipSync } from "fflate";
import { imgDir, zipDir, reportMissing } from "./lib.mjs";

if (fs.existsSync(zipDir)) {
  for (const name of fs.readdirSync(zipDir).filter((f) => f.endsWith(".zip"))) {
    const files = unzipSync(fs.readFileSync(path.join(zipDir, name)));
    for (const [rel, data] of Object.entries(files)) {
      const out = path.resolve(imgDir, rel);
      if (!out.startsWith(imgDir + path.sep) || rel.endsWith("/")) continue;
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, data);
    }
    console.log(`Đã giải nén ${name}`);
  }
}
reportMissing();
