// Quản lý thư mục ảnh/CSS/JS.
//   npm run assets -- "C:\duong\dan\_assets"   chép thẳng vào public/assets (dùng GitHub Desktop)
//   npm run pack   -- "C:\duong\dan\_assets"   nén thành các file nhỏ trong assets-zip (upload trên web GitHub)
// Khi build (kể cả trên Vercel), các file zip trong assets-zip được tự giải nén vào public/assets.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unzipSync, zipSync } from 'fflate';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.join(root, 'public', 'assets');
const zipDir = path.join(root, 'assets-zip');
const LIMIT = 20 * 1024 * 1024; // web GitHub chỉ nhận file dưới 25 MB

const [mode = 'unpack', source] = process.argv.slice(2);

function sourceFiles() {
  if (!source || !fs.existsSync(source)) {
    console.error(`Không tìm thấy thư mục: ${source ?? '(chưa nhập đường dẫn)'}`);
    process.exit(1);
  }
  return fs
    .readdirSync(source, { withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .sort();
}

if (mode === 'pack') {
  const names = sourceFiles();
  fs.rmSync(zipDir, { recursive: true, force: true });
  fs.mkdirSync(zipDir);
  let group = {};
  let size = 0;
  let count = 0;
  const flush = () => {
    if (!size) return;
    const file = `assets-${String(++count).padStart(2, '0')}.zip`;
    fs.writeFileSync(path.join(zipDir, file), zipSync(group, { level: 6 }));
    console.log(`Đã tạo assets-zip/${file}`);
    group = {};
    size = 0;
  };
  for (const name of names) {
    const data = fs.readFileSync(path.join(source, name));
    if (data.length > LIMIT) console.warn(`File quá lớn, hãy giảm dung lượng: ${name}`);
    if (size + data.length > LIMIT) flush();
    group[name] = data;
    size += data.length;
  }
  flush();
  process.exit(0);
}

fs.mkdirSync(target, { recursive: true });

if (mode === 'copy') {
  for (const name of sourceFiles()) fs.copyFileSync(path.join(source, name), path.join(target, name));
  console.log('Đã chép vào public/assets');
}

if (fs.existsSync(zipDir)) {
  for (const zip of fs.readdirSync(zipDir).filter((n) => /\.zip$/i.test(n)).sort()) {
    const entries = unzipSync(fs.readFileSync(path.join(zipDir, zip)));
    for (const [entry, data] of Object.entries(entries)) {
      const name = entry.split(/[\\/]/).pop(); // bỏ thư mục cha (nếu có)
      if (name && name !== '..' && name !== '.') fs.writeFileSync(path.join(target, name), data);
    }
    console.log(`Đã giải nén ${zip}`);
  }
}

// Đổi _assets/ thành assets/ bên trong CSS và JS
for (const name of fs.readdirSync(target)) {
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
  console.log(`CẢNH BÁO: còn thiếu ${missing.length} file trong public/assets, ví dụ:`);
  console.log(missing.slice(0, 15).join('\n'));
} else {
  console.log('Đầy đủ tất cả file trong public/assets.');
}

// GitHub trên web không cho tạo thư mục [[...slug]], nên file trang được tạo tại đây trước khi build
const pageDir = path.join(root, 'app', '[[...slug]]');
fs.mkdirSync(pageDir, { recursive: true });
fs.writeFileSync(
  path.join(pageDir, 'page.jsx'),
  `import { notFound } from 'next/navigation';
import SiteShell from '../../components/SiteShell';
import PageContent from '../../components/PageContent';
import { allPages, getPage, getMain, getShared } from '../../lib/content';
import { slugToRoute } from '../../lib/slug';

export const dynamicParams = false;

export function generateStaticParams() {
  return allPages.map((p) => ({ slug: p.route.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }) {
  const page = getPage(slugToRoute((await params).slug));
  if (!page) return {};
  return {
    title: page.title,
    ...(page.canonical && { alternates: { canonical: page.canonical } }),
  };
}

export default async function Page({ params }) {
  const page = getPage(slugToRoute((await params).slug));
  if (!page) notFound();

  return (
    <SiteShell active={page.active} carousels={page.carousels}>
      <PageContent
        layout={page.layout}
        main={getMain(page)}
        left={page.left && getShared(page.left)}
        right={page.right && getShared(page.right)}
        bottom={page.bottom && getShared(page.bottom)}
      />
    </SiteShell>
  );
}
`,
);
console.log('Đã tạo app/[[...slug]]/page.jsx');
