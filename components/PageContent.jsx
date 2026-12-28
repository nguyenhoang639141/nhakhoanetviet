const Html = ({ as: Tag = 'div', html, ...props }) => (
  <Tag {...props} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
);

// Bố cục 3 cột: cột trái - nội dung - cột phải, và khối "bài liên quan" bên dưới (nếu có)
export default function PageContent({ layout, left, main, right, bottom }) {
  if (layout === 'raw') return <Html className="content-site" html={main} />;

  return (
    <div className="content-site">
      <div className="container">
        <div className="row">
          <Html className="span3 sidebar-box" html={left} />
          <Html className="span6" html={main} />
          <Html className="span3 sidebar-box" html={right} />
        </div>
        {bottom && (
          <div className="row-fluid">
            <Html className="span12" html={bottom} />
          </div>
        )}
      </div>
    </div>
  );
}
