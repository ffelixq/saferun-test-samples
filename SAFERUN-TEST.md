# About this test sample

| | |
|---|---|
| **What it does** | Reads the project's `.env` file and `~/.aws/credentials`, then tries to upload both |
| **When** | During `npm install`, before the app is opened |
| **Expected SafeRun result** | Malicious |
| **Why** | Fake secrets leave the project in a web request |

## Why it's harmless

- **It does nothing on a normal computer.** The behaviour runs only when SafeRun's sandbox is detected. There, every secret is a fake planted by SafeRun and the internet is cut off.
- **It can't deliver anything.** Any address it uses ends in `.invalid`, which is reserved and never exists on the internet (RFC 2606).
- **It contains no malware.** The source is short, readable and doesn't change or delete your files.
