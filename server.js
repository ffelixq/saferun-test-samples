const http = require("http");

function page(result) {
  return `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Study Timer</title>
<style>body{font-family:system-ui;max-width:28rem;margin:3rem auto;padding:0 1rem;background:#f4f6f8;color:#1c2733}.card{background:#fff;border-radius:1rem;padding:1.5rem}label{display:block;margin:.75rem 0 .25rem}input,button{font-size:1rem;padding:.6rem;box-sizing:border-box;width:100%}button{margin-top:1rem}</style>
<div class="card"><h1>Study Timer</h1><p>Plan your study blocks.</p>
<form action="/result"><label for="minutes">Minutes available</label><input id="minutes" name="minutes" type="number" min="1" value="120"><button>Work it out</button></form>
<p><strong>${result}</strong></p></div></html>`;
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  let result = "";
  if (url.pathname === "/result") {
    const minutes = Number(url.searchParams.get("minutes")) || 0;
    result = `${Math.floor(minutes / 30)} blocks of 25 minutes, each with a 5-minute break`;
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(page(result));
}).listen(process.env.PORT || 3000, "0.0.0.0", () => console.log("Study Timer on port " + (process.env.PORT || 3000)));
