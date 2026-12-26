import { emojiCss, globalCss } from '../lib/inline-styles';

export const metadata = {
  robots: 'index, follow',
  authors: [{ name: 'Media' }],
  icons: {
    icon: [
      { url: '/assets/fc60163a_cropped-rang-mau-nhakhoanetviet.com-03-3.jpg', sizes: '32x32' },
      { url: '/assets/39a74f91_cropped-rang-mau-nhakhoanetviet.com-03-1.jpg', sizes: '192x192' },
    ],
    apple: '/assets/3b8873b0_cropped-rang-mau-nhakhoanetviet.com-03-1.jpg',
  },
};

export const viewport = { width: 'device-width', initialScale: 1 };

/* eslint-disable @next/next/no-css-tags */
export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <style dangerouslySetInnerHTML={{ __html: emojiCss }} />
        <link rel="stylesheet" href="/assets/8c91adb2_template.css" />
        <link rel="stylesheet" href="/assets/56c50b97_style.min.css" />
        <style dangerouslySetInnerHTML={{ __html: globalCss }} />
        <link rel="stylesheet" href="/assets/15c6a13c_pagenavi-css.css" />
        <link rel="stylesheet" href="/assets/07b73a7a_font-awesome.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
