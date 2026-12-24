import creditosHtml from "../../public/creditos.html?raw";
import indexHtml from "../../public/index.html?raw";
import privacidadeHtml from "../../public/privacidade.html?raw";
import reembolsoHtml from "../../public/reembolso.html?raw";
import termosHtml from "../../public/termos.html?raw";

const staticPages: Record<string, string> = {
  "/": indexHtml,
  "/index.html": indexHtml,
  "/privacidade.html": privacidadeHtml,
  "/termos.html": termosHtml,
  "/reembolso.html": reembolsoHtml,
  "/creditos.html": creditosHtml,
};

export function getStaticPage(pathname: string): string | undefined {
  return staticPages[pathname];
}

export function createStaticPageResponse(pathname: string): Response | undefined {
  const staticPage = getStaticPage(pathname);
  if (staticPage === undefined) return undefined;

  return new Response(staticPage, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
