export const slugToRoute = (slug) => '/' + (slug ?? []).map(decodeURIComponent).join('/');
