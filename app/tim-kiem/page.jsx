import SiteShell from '../../components/SiteShell';
import SearchResults from '../../components/SearchResults';
import { getPage, getShared } from '../../lib/content';

export const metadata = { title: 'Tìm kiếm «  Nha khoa Thẩm mỹ Nét Việt', robots: 'noindex, follow' };

export default function SearchPage() {
  const home = getPage('/');
  const html = (id) => ({ __html: getShared(id) });

  return (
    <SiteShell carousels={home.carousels}>
      <div className="content-site">
        <div className="container">
          <div className="row">
            <div className="span3 sidebar-box" suppressHydrationWarning dangerouslySetInnerHTML={html(home.left)} />
            <div className="span6">
              <SearchResults />
            </div>
            <div className="span3 sidebar-box" suppressHydrationWarning dangerouslySetInnerHTML={html(home.right)} />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
