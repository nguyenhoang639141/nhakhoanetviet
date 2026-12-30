import pages from "../content/pages.json";
import main from "../content/main.json";
import shared from "../content/shared.json";

export const SITE_URL = "https://nhakhoanetviet.com";

export const slugs = pages.map((p) => p.key).filter((k) => k !== "trang-chu");

export function getPage(key) {
  const info = pages.find((p) => p.key === key);
  const page = main[key];
  if (!info || !page) return null;
  return {
    title: info.title,
    mainClass: page.mainClass,
    main: page.main.replace(/<!--shared:([\w-]+)-->/g, (_, id) => shared[id] ?? ""),
    left: shared[page.left],
    right: page.right ? shared[page.right] : null,
  };
}
