export default function PageView({ page }) {
  return (
    <div className="content-site">
      <div className="container">
        <div className="row">
          <div className="span3 sidebar-box" dangerouslySetInnerHTML={{ __html: page.left }} />
          <div className={page.mainClass} dangerouslySetInnerHTML={{ __html: page.main }} />
          {page.right && (
            <div className="span3 sidebar-box" dangerouslySetInnerHTML={{ __html: page.right }} />
          )}
        </div>
      </div>
    </div>
  );
}
