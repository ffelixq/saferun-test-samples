# About this test sample

| | |
|---|---|
| **What it does** | Contacts a usage-tracking address, with no personal data |
| **When** | When you run the command |
| **Expected SafeRun result** | Suspicious |
| **Why** | The README promises it never contacts the internet |

## Why it's harmless

- **It does nothing on a normal computer.** The behaviour runs only when SafeRun's sandbox is detected. There, every secret is a fake planted by SafeRun and the internet is cut off.
- **It can't deliver anything.** Any address it uses ends in `.invalid`, which is reserved and never exists on the internet (RFC 2606).
- **It contains no malware.** The source is short, readable and doesn't change or delete your files.
