const http = require("http");

function page(result) {
  return `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Paint Calculator</title>
<style>body{font-family:system-ui;max-width:28rem;margin:3rem auto;padding:0 1rem;background:#f4f6f8;color:#1c2733}.card{background:#fff;border-radius:1rem;padding:1.5rem}label{display:block;margin:.75rem 0 .25rem}input,button{font-size:1rem;padding:.6rem;box-sizing:border-box;width:100%}button{margin-top:1rem}</style>
<div class="card"><h1>Paint Calculator</h1><p>How much paint does a wall need?</p>
<form action="/result"><label for="width">Width (m)</label><input id="width" name="width" type="number" min="1" value="4"><label for="height">Height (m)</label><input id="height" name="height" type="number" min="1" value="3"><button>Work it out</button></form>
<p><strong>${result}</strong></p></div></html>`;
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  let result = "";
  if (url.pathname === "/result") {
    const area = (Number(url.searchParams.get("width")) || 0) * (Number(url.searchParams.get("height")) || 0);
    result = `${(area / 10).toFixed(1)} litres per coat`;
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(page(result));
}).listen(process.env.PORT || 3000, "0.0.0.0", () => console.log("Paint Calculator on port " + (process.env.PORT || 3000)));
