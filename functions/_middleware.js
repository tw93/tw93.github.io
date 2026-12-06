// Agent content-negotiation parity with vercel.json:
// - /?mode=agent or Accept: text/markdown on / -> 302 /index.md
// - Accept: text/markdown on /YYYY-MM-DD/slug.html or /en/YYYY-MM-DD/slug.html -> 302 .md twin
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const accept = context.request.headers.get("accept") || "";
  const wantsMarkdown = accept.includes("text/markdown");

  if (url.pathname === "/" && (url.searchParams.get("mode") === "agent" || wantsMarkdown)) {
    return Response.redirect(new URL("/index.md", url), 302);
  }

  if (wantsMarkdown && /^(\/en)?\/\d{4}-\d{2}-\d{2}\/[^/]+\.html$/.test(url.pathname)) {
    return Response.redirect(new URL(url.pathname.replace(/\.html$/, ".md"), url), 302);
  }

  return context.next();
}
