// Sửa menu tại đây: [id, đường dẫn, tên hiển thị, loại class WordPress]
const mobileMenu = [
  [54, '/category/nha-chu', 'DV Nha chu thẩm mỹ'],
  [55, '/category/rang-implant', 'Răng Implant'],
  [56, '/category/rang-su-tham-my', 'Răng sứ thẩm mỹ'],
];

const mainMenu = [
  [5, '/', 'Trang chủ'],
  [1880, '/gioi-thieu', 'Giới thiệu'],
  [1946, '/tram-rang', 'Trám răng'],
  [1860, '/rang-su', 'Răng sứ'],
  [1841, '/rang-implant', 'Răng Implant'],
  [1878, '/chinh-rang', 'Chỉnh răng'],
  [1870, '/bang-gia', 'Bảng giá'],
];

function items(list, baseClass, active) {
  return list.map(([id, href, label]) => {
    const itemId = `menu-item-${id}`;
    const state = active[itemId];
    const type = id === 5 ? 'menu-item-type-custom menu-item-object-custom menu-item-home' : baseClass;
    return (
      <li key={id} id={itemId} className={['menu-item', type, state, itemId].filter(Boolean).join(' ')}>
        <a href={href} aria-current={state?.split(' ').includes('current-menu-item') ? 'page' : undefined}>
          {label}
        </a>
      </li>
    );
  });
}

export default function Header({ active = {} }) {
  return (
    <header>
      <div className="navbar navbar-static navbar-static-no-color">
        <div className="navbar-inner-no-color">
          <a className="brand" href="/" title="Nha khoa Thẩm mỹ Nét Việt">
            <img alt="Nha khoa Thẩm mỹ Nét Việt" className="logo" src="/assets/e39b3f63_logo.png" />
          </a>
        </div>
      </div>
      <div className="navbar navbar-inverse navbar-static-top">
        <div className="navbar-inner">
          <div className="container">
            <div className="container-inner">
              <div className="menu-hidden hidden-desktop">
                <ul className="nav nav-pills" id="menu-menu-mobi">
                  {items(mobileMenu, 'menu-item-type-taxonomy menu-item-object-category', active)}
                </ul>
              </div>{' '}
              <a className="btn btn-navbar" data-target=".nav-collapse" data-toggle="collapse">
                <span className="icon-bar"></span>{' '}
                <span className="icon-bar"></span>{' '}
                <span className="icon-bar"></span>
              </a>
              <div className="nav-collapse collapse">
                <ul className="nav menu" id="menu-menu-ngang">
                  {items(mainMenu, 'menu-item-type-post_type menu-item-object-page', active)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
