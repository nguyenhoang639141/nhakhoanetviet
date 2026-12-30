// npm run assets -- "C:\duong\dan\_assets"   -> chép ảnh vào public/assets/img
// npm run pack   -- "C:\duong\dan\_assets"   -> nén ảnh thành các file zip nhỏ trong assets-zip
import fs from "node:fs";
import path from "node:path";
import { zipSync } from "fflate";
import { imgDir, zipDir, walk, reportMissing } from "./lib.mjs";

const args = process.argv.slice(2);
const zip = args.includes("--zip");
const input = args.find((a) => !a.startsWith("--"));

if (!input || !fs.existsSync(input)) {
  console.error('Hãy đưa đường dẫn thư mục ảnh, ví dụ: npm run assets -- "C:\\web\\_assets"');
  process.exit(1);
}

// chấp nhận _assets, assets hoặc thư mục img
const src = [path.join(input, "img"), input].find((d) => fs.existsSync(path.join(d, "p1")));
if (!src) {
  console.error("Không thấy thư mục img/p1 bên trong đường dẫn này.");
  process.exit(1);
}

if (!zip) {
  fs.cpSync(src, imgDir, { recursive: true });
  console.log("Đã chép ảnh vào public/assets/img");
  reportMissing();
} else {
  const LIMIT = 20 * 1024 * 1024;
  fs.rmSync(zipDir, { recursive: true, force: true });
  fs.mkdirSync(zipDir);
  let batch = {};
  let size = 0;
  let n = 0;
  const flush = () => {
    if (!size) return;
    const name = `anh-${String(++n).padStart(2, "0")}.zip`;
    fs.writeFileSync(path.join(zipDir, name), zipSync(batch, { level: 0 }));
    batch = {};
    size = 0;
  };
  for (const file of walk(src)) {
    const data = fs.readFileSync(file);
    if (data.length > LIMIT) console.log(`Lưu ý: file lớn hơn 20 MB: ${file}`);
    if (size + data.length > LIMIT) flush();
    batch[path.relative(src, file).split(path.sep).join("/")] = data;
    size += data.length;
  }
  flush();
  console.log(`Đã tạo ${n} file zip trong thư mục assets-zip`);
}
