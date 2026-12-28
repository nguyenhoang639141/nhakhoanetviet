import Header from './Header';
import Footer from './Footer';
import SiteScripts from './SiteScripts';

export default function SiteShell({ active, carousels, children }) {
  return (
    <>
      <div id="ajax-error"></div>
      <div id="fb-root"></div>
      <div className="wrapper">
        <div className="body">
          <Header active={active} />
          {children}
        </div>
        <Footer active={active} />
      </div>
      <SiteScripts carousels={carousels} />
    </>
  );
}
