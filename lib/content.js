import pages from '../content/pages.json';
import main from '../content/main.json';
import shared from '../content/shared.json';

const byRoute = new Map(pages.map((p) => [p.route, p]));

export const allPages = pages;
export const getPage = (route) => byRoute.get(route);
export const getMain = (page) => main[page.key];
export const getShared = (id) => shared[id];
