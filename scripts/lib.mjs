import fs from "node:fs";
import path from "node:path";

export const root = path.resolve(import.meta.dirname, "..");
export const imgDir = path.join(root, "public", "assets", "img");
export const zipDir = path.join(root, "assets-zip");

export const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

export function reportMissing() {
  const needed = JSON.parse(fs.readFileSync(path.join(root, "content", "images.json"), "utf8"));
  const missing = needed.filter((f) => !fs.existsSync(path.join(root, "public", "assets", f)));
  console.log(`Ảnh: có ${needed.length - missing.length}/${needed.length} file cần dùng.`);
  if (missing.length) {
    fs.writeFileSync(path.join(root, "anh-con-thieu.txt"), missing.join("\n") + "\n");
    console.log("CẢNH BÁO: thiếu ảnh, xem danh sách trong anh-con-thieu.txt");
  } else {
    fs.rmSync(path.join(root, "anh-con-thieu.txt"), { force: true });
  }
}
