/** @type {import('next').NextConfig} */
const nextConfig = {
  // Đường dẫn kiểu cũ (.../index.html) được chuyển về đường dẫn gọn
  async redirects() {
    return [
      // Đã bỏ trang tác giả và thẻ: chuyển link cũ về trang chủ
      { source: '/author/:path*', destination: '/', permanent: true },
      { source: '/tag/:path*', destination: '/', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:path*/index.html', destination: '/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
