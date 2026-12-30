"use client";

import { usePathname } from "next/navigation";

export default function Header() {
  const path = usePathname();
  const cls = (base, href) => (path === href ? `${base} current-menu-item current_page_item` : base);

  return (
    <header>
      <div className="navbar navbar-static navbar-static-no-color">
        <div className="navbar-inner-no-color">
          <a className="brand" href="/" title="Nha khoa Thẩm mỹ Nét Việt">
            <img alt="Nha khoa Thẩm mỹ Nét Việt" className="logo" src="/assets/img/p1/e39b3f63-logo.png" />
          </a>
        </div>
      </div>
      <div className="navbar navbar-inverse navbar-static-top">
        <div className="navbar-inner">
          <div className="container">
            <div className="container-inner">
              <div className="menu-hidden hidden-desktop">
                <ul className="nav nav-pills" id="menu-menu-mobi">
                  <li className={cls("menu-item menu-item-type-taxonomy menu-item-object-category menu-item-54", "/category-nha-chu")} id="menu-item-54">
                    <a href="/category-nha-chu">
                      {"DV Nha chu thẩm mỹ"}
                    </a>
                  </li>
                  <li className={cls("menu-item menu-item-type-taxonomy menu-item-object-category menu-item-55", "/category-rang-implant")} id="menu-item-55">
                    <a href="/category-rang-implant">
                      {"Răng Implant"}
                    </a>
                  </li>
                  <li className={cls("menu-item menu-item-type-taxonomy menu-item-object-category menu-item-56", "/category-rang-su-tham-my")} id="menu-item-56">
                    <a href="/category-rang-su-tham-my">
                      {"Răng sứ thẩm mỹ"}
                    </a>
                  </li>
                </ul>
              </div>
              <a className="btn btn-navbar" data-target=".nav-collapse" data-toggle="collapse">
                <span className="icon-bar" />
                <span className="icon-bar" />
                <span className="icon-bar" />
              </a>
              <div className="nav-collapse collapse">
                <ul className="nav menu" id="menu-menu-ngang">
                  <li className={cls("menu-item menu-item-type-custom menu-item-object-custom menu-item-home menu-item-5", "/")} id="menu-item-5">
                    <a href="/">
                      {"Trang chủ"}
                    </a>
                  </li>
                  <li className={cls("menu-item menu-item-type-post_type menu-item-object-page menu-item-1880", "/gioi-thieu")} id="menu-item-1880">
                    <a href="/gioi-thieu">
                      {"Giới thiệu"}
                    </a>
                  </li>
                  <li className={cls("menu-item menu-item-type-post_type menu-item-object-page menu-item-1946", "/tram-rang")} id="menu-item-1946">
                    <a href="/tram-rang">
                      {"Trám răng"}
                    </a>
                  </li>
                  <li className={cls("menu-item menu-item-type-post_type menu-item-object-page menu-item-1860", "/rang-su")} id="menu-item-1860">
                    <a href="/rang-su">
                      {"Răng sứ"}
                    </a>
                  </li>
                  <li className={cls("menu-item menu-item-type-post_type menu-item-object-page menu-item-1841", "/rang-implant")} id="menu-item-1841">
                    <a href="/rang-implant">
                      {"Răng Implant"}
                    </a>
                  </li>
                  <li className={cls("menu-item menu-item-type-post_type menu-item-object-page menu-item-1878", "/chinh-rang")} id="menu-item-1878">
                    <a href="/chinh-rang">
                      {"Chỉnh răng"}
                    </a>
                  </li>
                  <li className={cls("menu-item menu-item-type-post_type menu-item-object-page menu-item-1870", "/bang-gia")} id="menu-item-1870">
                    <a href="/bang-gia">
                      {"Bảng giá"}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
