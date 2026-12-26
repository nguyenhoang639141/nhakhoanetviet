/** @type {import('next').NextConfig} */
const nextConfig = {
  // Đường dẫn kiểu cũ (.../index.html) được chuyển về đường dẫn gọn
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:path*/index.html', destination: '/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
