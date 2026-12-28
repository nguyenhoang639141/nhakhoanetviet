'use client';

import { useEffect } from 'react';

// Các thư viện gốc của giao diện (jQuery + Bootstrap 2), nạp đúng thứ tự sau khi trang hiển thị
const SCRIPTS = [
  '/assets/0a091aa0_jquery.min.js',
  '/assets/47e29e17_jquery-migrate.min.js',
  '/assets/c77a3b84_bootstrap.min.js',
  '/assets/12f34f53_placeholder.js',
  '/assets/769d4f43_plugins.js',
];

const loaded = new Map();

function loadScript(src) {
  if (!loaded.has(src)) {
    loaded.set(
      src,
      new Promise((resolve) => {
        const el = document.createElement('script');
        el.src = src;
        el.onload = resolve;
        el.onerror = resolve;
        document.body.appendChild(el);
      }),
    );
  }
  return loaded.get(src);
}

export default function SiteScripts({ carousels = [] }) {
  useEffect(() => {
    (async () => {
      for (const src of SCRIPTS) await loadScript(src);
      const $ = window.jQuery;
      if (!$?.fn?.carousel) return;
      for (const [id, interval] of carousels) $(`#${id}`).carousel({ pause: 'hover', interval });
    })();
  }, [carousels]);

  return null;
}
