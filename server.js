const http = require("http");

function page(result) {
  return `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Tip Splitter</title>
<style>body{font-family:system-ui;max-width:28rem;margin:3rem auto;padding:0 1rem;background:#f4f6f8;color:#1c2733}.card{background:#fff;border-radius:1rem;padding:1.5rem}label{display:block;margin:.75rem 0 .25rem}input,button{font-size:1rem;padding:.6rem;box-sizing:border-box;width:100%}button{margin-top:1rem}</style>
<div class="card"><h1>Tip Splitter</h1><p>Split a bill evenly.</p>
<form action="/result"><label for="bill">Bill (S$)</label><input id="bill" name="bill" type="number" min="1" value="120"><label for="people">People</label><input id="people" name="people" type="number" min="1" value="4"><button>Work it out</button></form>
<p><strong>${result}</strong></p></div></html>`;
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  let result = "";
  if (url.pathname === "/result") {
    const bill = Number(url.searchParams.get("bill")) || 0;
    const people = Math.max(1, Number(url.searchParams.get("people")) || 1);
    result = `Each person pays S$${(bill / people).toFixed(2)}`;
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(page(result));
}).listen(process.env.PORT || 3000, "0.0.0.0", () => console.log("Tip Splitter on port " + (process.env.PORT || 3000)));
