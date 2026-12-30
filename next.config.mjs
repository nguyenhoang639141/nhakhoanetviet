/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: true });
    const dup = "125-rang-su-hybrid-c-ll-zolid-germany";
    const kept = "/125-rang-su-hybrid-ceramill-zolid-germany";
    return [
      to("/index.html", "/"),
      to(`/${dup}`, kept),
      to(`/${dup}.html`, kept),
      to("/pages/p1/:slug(author-.*|tag-.*)", "/"),
      to("/author/:path*", "/"),
      to("/tag/:path*", "/"),
      to("/pages/p1/:slug.html", "/:slug"),
      // đường dẫn cũ của WordPress: /171-ham-rang-duc-nhu-lai.html
      to("/:slug.html", "/:slug"),
    ];
  },
};

export default nextConfig;
