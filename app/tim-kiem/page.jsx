import { Suspense } from "react";
import Results from "./Results";
import { getPage } from "../../lib/content";

export const metadata = { title: "Tìm kiếm «  Nha khoa Thẩm mỹ Nét Việt", robots: "noindex" };

export default function SearchPage() {
  const home = getPage("trang-chu");
  return (
    <div className="content-site">
      <div className="container">
        <div className="row">
          <div className="span3 sidebar-box" dangerouslySetInnerHTML={{ __html: home.left }} />
          <div className="span6">
            <Suspense fallback={<p>Đang tìm…</p>}>
              <Results />
            </Suspense>
          </div>
          <div className="span3 sidebar-box" dangerouslySetInnerHTML={{ __html: home.right }} />
        </div>
      </div>
    </div>
  );
}
