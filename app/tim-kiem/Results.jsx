"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

// Bỏ dấu để gõ "nieng rang" vẫn ra "niềng răng"
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();

export default function Results() {
  const query = (useSearchParams().get("s") ?? "").trim();
  const [index, setIndex] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/search-index.json")
      .then((r) => r.json())
      .then(setIndex)
      .catch(() => setFailed(true));
  }, []);

  const words = plain(query).split(/\s+/).filter(Boolean);
  const hits = !index || !words.length ? [] : index
    .map((p) => {
      const title = plain(p.t);
      const all = `${title} ${plain(p.x)}`;
      if (!words.every((w) => all.includes(w))) return null;
      return { ...p, score: words.filter((w) => title.includes(w)).length };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 50);

  return (
    <div className="content-box">
      <div className="page-detail">
        <h1 className="title">Kết quả tìm kiếm: {query}</h1>
        {failed && <p>Không tải được dữ liệu tìm kiếm.</p>}
        {!failed && !index && <p>Đang tìm…</p>}
        {index && !hits.length && <p>Không tìm thấy bài viết phù hợp.</p>}
        {hits.map((p) => (
          <div key={p.u} style={{ marginBottom: 16 }}>
            <h2 className="list-title-hot"><a href={p.u}>{p.t}</a></h2>
            <p>{p.x.slice(0, 200)}…</p>
          </div>
        ))}
      </div>
    </div>
  );
}
