// 410 Gone response for pages that were removed for good and have no close replacement.
// The list of URLs lives in vercel.json: every rewrite whose destination is /api/gone.
const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>This page has been removed | SEO With Siva</title>
<style>
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f3f5f8; color: #111418; font: 17px/1.6 Manrope, system-ui, sans-serif; }
main { max-width: 34rem; padding: 32px; }
h1 { font-size: 34px; line-height: 1.15; letter-spacing: -.02em; margin: 0 0 12px; }
p { margin: 0 0 24px; color: #3d444d; }
a { color: #1568d8; font-weight: 600; margin-right: 20px; }
</style>
</head>
<body>
<main>
<h1>This page has been removed</h1>
<p>It's gone for good, so there's no new address for it. My current articles and tools are here:</p>
<a href="/blog/">Read the blog</a><a href="/tools/">Free SEO tools</a><a href="/">Homepage</a>
</main>
</body>
</html>`;

export function sendGone(res) {
  res.statusCode = 410;
  res.setHeader('content-type', 'text/html; charset=utf-8');
  res.setHeader('cache-control', 'public, max-age=0, s-maxage=86400');
  res.end(page);
}
