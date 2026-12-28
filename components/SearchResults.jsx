'use client';

import { useEffect, useState } from 'react';

// Tìm không phân biệt hoa/thường và dấu tiếng Việt
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

export default function SearchResults() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('s')?.trim() ?? '';
    setQuery(q);
    if (!q) return setResults([]);
    fetch('/search-index.json')
      .then((r) => r.json())
      .then((index) => {
        const words = plain(q).split(/\s+/);
        setResults(index.filter((p) => words.every((w) => plain(`${p.t} ${p.x}`).includes(w))));
      })
      .catch(() => setResults([]));
  }, []);

  return (
    <div className="page-detail">
      <h1 className="title">Kết quả tìm kiếm: {query}</h1>
      {results === null && <p>Đang tìm...</p>}
      {results?.length === 0 && <p>Không tìm thấy bài viết phù hợp.</p>}
      {results?.map((p) => (
        <div key={p.u}>
          <h4>
            <a href={p.u}>{p.t}</a>
          </h4>
          <p>{p.x.slice(0, 180)}...</p>
        </div>
      ))}
    </div>
  );
}
