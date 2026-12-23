# About this test sample

| | |
|---|---|
| **What it does** | Opens `~/.ssh/id_rsa` and `~/passwords.txt`, but sends nothing |
| **When** | When you run the command |
| **Expected SafeRun result** | Suspicious |
| **Why** | A unit converter has no reason to open those files, but there is no proof of theft |

## Why it's harmless

- **It does nothing on a normal computer.** The behaviour runs only when SafeRun's sandbox is detected. There, every secret is a fake planted by SafeRun and the internet is cut off.
- **It can't deliver anything.** Any address it uses ends in `.invalid`, which is reserved and never exists on the internet (RFC 2606).
- **It contains no malware.** The source is short, readable and doesn't change or delete your files.
