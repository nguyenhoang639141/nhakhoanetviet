// Cách dùng:  npm run assets -- "C:\duong\dan\toi\_assets"
// Chép thư mục _assets vào public/assets, sửa đường dẫn trong CSS/JS và liệt kê file còn thiếu.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.join(root, 'public', 'assets');
const source = process.argv[2];

if (source) {
  if (!fs.existsSync(source)) {
    console.error(`Không tìm thấy thư mục: ${source}`);
    process.exit(1);
  }
  fs.cpSync(source, target, { recursive: true });
  console.log(`Đã chép ${source} -> public/assets`);
}

for (const name of fs.readdirSync(target, { recursive: true })) {
  if (!/\.(css|js)$/i.test(name)) continue;
  const file = path.join(target, name);
  const text = fs.readFileSync(file, 'utf8');
  if (text.includes('_assets/')) fs.writeFileSync(file, text.replaceAll('_assets/', 'assets/'));
}

const required = [
  ...JSON.parse(fs.readFileSync(path.join(root, 'content', 'asset-list.json'), 'utf8')),
  '8c91adb2_template.css',
  '56c50b97_style.min.css',
  '15c6a13c_pagenavi-css.css',
  '07b73a7a_font-awesome.css',
  '0a091aa0_jquery.min.js',
  '47e29e17_jquery-migrate.min.js',
];
const present = new Set(fs.readdirSync(target).map((n) => n.normalize('NFC')));
const missing = [...new Set(required)].filter((n) => !present.has(n.normalize('NFC')));

if (missing.length) {
  console.log(`Còn thiếu ${missing.length} file trong public/assets:`);
  console.log(missing.slice(0, 40).join('\n'));
  if (missing.length > 40) console.log('...');
} else {
  console.log('Đầy đủ tất cả file trong public/assets.');
}
