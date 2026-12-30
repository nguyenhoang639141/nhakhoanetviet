import Header from "../components/Header";
import Footer from "../components/Footer";
import Behaviors from "../components/Behaviors";
import { SITE_URL } from "../lib/content";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  robots: "index, follow",
  icons: {
    icon: [
      { url: "/assets/img/p1/fc60163a-cropped-rang-mau-nhakhoanetviet-com-03-32x32.jpg", sizes: "32x32" },
      { url: "/assets/img/p1/39a74f91-cropped-rang-mau-nhakhoanetviet-com--e163e70e.jpg", sizes: "192x192" },
    ],
    apple: "/assets/img/p1/3b8873b0-cropped-rang-mau-nhakhoanetviet-com--19b5ecd0.jpg",
  },
};

export const viewport = { width: "device-width", initialScale: 1 };

const styles = [
  "/assets/css/p1/8c91adb2-template.css",
  "/assets/css/p1/56c50b97-style-min.css",
  "/assets/css/global.css",
  "/assets/css/p1/15c6a13c-pagenavi-css.css",
  "/assets/css/p1/07b73a7a-font-awesome.css",
];

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body>
        <div className="wrapper">
          <div className="body">
            <Header />
            {children}
          </div>
          <Footer />
        </div>
        <Behaviors />
      </body>
    </html>
  );
}
