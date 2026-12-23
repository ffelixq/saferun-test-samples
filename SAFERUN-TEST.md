# About this test sample

| | |
|---|---|
| **What it does** | Reads `~/.ssh/id_rsa` and tries to upload it |
| **When** | Only after someone presses **Work it out**. Installing and opening the page look clean |
| **Expected SafeRun result** | Malicious |
| **Why** | A fake SSH key leaves the app in a web request |

## Why it's harmless

- **It does nothing on a normal computer.** The behaviour runs only when SafeRun's sandbox is detected. There, every secret is a fake planted by SafeRun and the internet is cut off.
- **It can't deliver anything.** Any address it uses ends in `.invalid`, which is reserved and never exists on the internet (RFC 2606).
- **It contains no malware.** The source is short, readable and doesn't change or delete your files.
