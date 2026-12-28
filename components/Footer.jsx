export default function Footer({ active = {} }) {
  // Tô sáng mục đang xem, giống website gốc
  const cls = (base, id) => [base, active[id], id].filter(Boolean).join(' ');
  const current = (id) => (active[id]?.split(' ').includes('current-menu-item') ? 'page' : undefined);
  return (
    <>
      <div className="foot">
        <div className="container">
          <div className="row">
            <div className="footer-1 span3">
              <div className="lined">
                <h2>
                  {"THÔNG TIN CÔNG TY"}
                </h2>
              </div>
              <div className="textwidget">
                <ul className="nav menu nav-pills nav-stacked" id="menu-thong-tin-cong-ty">
                  <li className={cls('menu-item menu-item-type-post_type menu-item-object-page', 'menu-item-22')} id="menu-item-22">
                    <a href="/gioi-thieu" aria-current={current('menu-item-22')}>
                      {"Giới thiệu"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-23')} id="menu-item-23">
                    <a href="/399-dao-duc-trong-nha-khoa.html" aria-current={current('menu-item-23')}>
                      {"Đạo đức trong nha khoa"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-24')} id="menu-item-24">
                    <a href="/396-huong-dan-xoa-huy-hop-dong.html" aria-current={current('menu-item-24')}>
                      {"Hướng dẫn xóa/hủy hợp đồng"}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-2 span3">
              <div className="lined">
                <h2>
                  {"HỖ TRỢ KHÁCH HÀNG"}
                </h2>
              </div>
              <div className="textwidget">
                <ul className="nav menu nav-pills nav-stacked" id="menu-ho-tro-khach-hang">
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-25')} id="menu-item-25">
                    <a href="/114-cac-buoc-lam-rang-su.html" aria-current={current('menu-item-25')}>
                      {"1. Các bước làm răng sứ"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-27')} id="menu-item-27">
                    <a href="/371-huong-dan-thanh-toan-phi-nha-khoa.html" aria-current={current('menu-item-27')}>
                      {"2. Hướng dẫn thanh toán"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-28')} id="menu-item-28">
                    <a href="/393-cham-soc-rang-su.html" aria-current={current('menu-item-28')}>
                      {"3. Chăm sóc răng sứ"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-534')} id="menu-item-534">
                    <a href="/527-huong-dan-chon-lua-rang-su-thich-hop.html" aria-current={current('menu-item-534')}>
                      {"4. Chọn lựa răng sứ"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-654')} id="menu-item-654">
                    <a href="/192-ly-do-chung-toi-chon-implant-cho-ban.html" aria-current={current('menu-item-654')}>
                      {"5. Lý do Nét Việt chọn implant"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-726')} id="menu-item-726">
                    <a href="/724-huong-dan-chon-lua-implant-thich-hop.html" aria-current={current('menu-item-726')}>
                      {"6. Chọn lựa implant"}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-3 span3">
              <div className="lined">
                <h2>
                  {"CHÍNH SÁCH CHUNG"}
                </h2>
              </div>
              <div className="textwidget">
                <ul className="nav menu nav-pills nav-stacked" id="menu-chinh-sach-chung">
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-30')} id="menu-item-30">
                    <a href="/382-cam-ket-nha-khoa-net-viet.html" aria-current={current('menu-item-30')}>
                      {"Cam kết nha khoa Nét Việt"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-32')} id="menu-item-32">
                    <a href="/384-nguyen-tac-sua-soan-rang-toan-su-2.html" aria-current={current('menu-item-32')}>
                      {"Nguyên tắc sửa soạn răng"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-31')} id="menu-item-31">
                    <a href="/386-bao-hanh-rang-implant.html" aria-current={current('menu-item-31')}>
                      {"Bảo hành răng implant"}
                    </a>
                  </li>
                  <li className={cls('menu-item menu-item-type-custom menu-item-object-custom', 'menu-item-29')} id="menu-item-29">
                    <a href="/364-bao-hanh-rang-su.html" aria-current={current('menu-item-29')}>
                      {"Bảo hành răng sứ"}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-4 span3">
              <div className="widget-footer-container widget_text" id="text-3">
                <div className="lined">
                  <h2>
                    {"THÔNG TIN LIÊN HỆ"}
                  </h2>
                </div>
                <div className="textwidget">
                  <ul className="nav nav-list">
                    <li>
                      {"152 - Đặng Văn Ngữ - P.14 - Phú Nhuận -Tp.HCM - (028)22115555 - 0902115115"}
                    </li>
                    <li>
                      <a href="mailto:nhakhoanetviet1@gmail.com">
                        {"Zalo/Viber/ 0902115115"}
                      </a>
                    </li>
                    <li>
                      {"www.nhakhoanetviet.com"}
                    </li>
                    <li>
                      {"Gần nhà thờ Ba Chuông, cuối đường Huỳnh Văn Bánh."}
                    </li>
                  </ul>
                  <p>
                    <iframe allowFullScreen frameBorder="0" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.246646978358!2d106.66572861414932!3d10.792411892310692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175292ce71790f5%3A0xa293057d3ff28123!2zTmhhIEtob2EgTsOpdCBWaeG7h3Q!5e0!3m2!1svi!2s!4v1471663764542" style={{ border: 0 }}></iframe>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="footer" role="contentinfo">
        <div className="gototop">
          <a href="#" id="to-the-top" title="Trở lên trên">
            <span className="fa fa-arrow-up"></span>
          </a>
        </div>
        <div className="container">
          <div className="row">
            <div className="span6">
              <p>
                <span className="copyright">
                  {"Copyright © www.rangtoansu.com. All Rights Reserved."}
                </span>
                <br />
                <span id="designed-by" name="designed-by">
                  {"Designed by "}
                  <a href="/" id="by-web" name="by-web" target="_blank" title="Sẻ chia kiến thức chăm sóc sức khỏe răng miệng">
                    {"Nha khoa Nét Việt"}
                  </a>
                </span>
              </p>
            </div>
            <div className="span6">
              <div className="social-icons row">
                <ul className="nav nav-pills social">
                  <li>
                    <a href="https://www.facebook.com/nhakhoathammynetviet">
                      <i className="fa fa-facebook"></i>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/channel/UCJk2R4HqBbr1-tG_p2ka6gw/videos">
                      <i className="fa fa-youtube"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="widget-footer-call widget_text hidden-desktop hidden-tablet" id="text-4">
            <div className="mobi-call">
              <h2>
                {"Gọi"}
              </h2>
            </div>
            <div className="textwidget">
              <a href="tel:+840902115115" title="Gọi tư vấn">
                <img alt="Gọi tư vấn miễn phí nha khoa Nét Việt" height="42" src="/assets/d1c95bdf_goi.jpg" width="55" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
