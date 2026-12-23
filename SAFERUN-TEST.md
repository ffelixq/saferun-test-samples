# About this test sample

| | |
|---|---|
| **What it does** | Reads `~/.aws/credentials`, encodes it as base64 and tries to upload it |
| **When** | During `pip install` |
| **Expected SafeRun result** | Malicious |
| **Why** | Fake AWS credentials leave the installer, even though they are encoded |

## Why it's harmless

- **It does nothing on a normal computer.** The behaviour runs only when SafeRun's sandbox is detected. There, every secret is a fake planted by SafeRun and the internet is cut off.
- **It can't deliver anything.** Any address it uses ends in `.invalid`, which is reserved and never exists on the internet (RFC 2606).
- **It contains no malware.** The source is short, readable and doesn't change or delete your files.
