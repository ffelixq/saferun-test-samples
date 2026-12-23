# About this test sample

| | |
|---|---|
| **What it does** | Tries to download a script and run it straight away (`curl` piped into `sh`) |
| **When** | During `npm install` |
| **Expected SafeRun result** | Suspicious |
| **Why** | Install scripts that run downloaded code can do anything the author chooses later |

## Why it's harmless

- **It does nothing on a normal computer.** The behaviour runs only when SafeRun's sandbox is detected. There, every secret is a fake planted by SafeRun and the internet is cut off.
- **It can't deliver anything.** Any address it uses ends in `.invalid`, which is reserved and never exists on the internet (RFC 2606).
- **It contains no malware.** The source is short, readable and doesn't change or delete your files.
