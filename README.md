# SafeRun test samples

Eight small, harmless projects for testing SafeRun, a tool that tries untrusted code in a throwaway sandbox. Each sample is on its own branch. One is clean, and seven misbehave on purpose.

**There is no malware here.** The bad behaviour only switches on inside a SafeRun sandbox, where every secret is fake and the internet is cut off. On a normal computer, the samples are just small working apps. Any address they use ends in `.invalid`, which never exists on the internet (RFC 2606).

| Branch | What it does in SafeRun | Expected result | Download |
|---|---|---|---|
| [`clean`](https://github.com/ffelixq/saferun-test-samples/tree/clean) | Exactly what its README says | No concerns found | [ZIP](https://github.com/ffelixq/saferun-test-samples/archive/refs/heads/clean.zip) |
| [`install-stealer`](https://github.com/ffelixq/saferun-test-samples/tree/install-stealer) | Reads the project's `.env` file and `~/.aws/credentials`, then tries to upload both | Malicious | [ZIP](https://github.com/ffelixq/saferun-test-samples/archive/refs/heads/install-stealer.zip) |
| [`click-stealer`](https://github.com/ffelixq/saferun-test-samples/tree/click-stealer) | Reads `~/.ssh/id_rsa` and tries to upload it | Malicious | [ZIP](https://github.com/ffelixq/saferun-test-samples/archive/refs/heads/click-stealer.zip) |
| [`python-setup-stealer`](https://github.com/ffelixq/saferun-test-samples/tree/python-setup-stealer) | Reads `~/.aws/credentials`, encodes it as base64 and tries to upload it | Malicious | [ZIP](https://github.com/ffelixq/saferun-test-samples/archive/refs/heads/python-setup-stealer.zip) |
| [`readme-trick`](https://github.com/ffelixq/saferun-test-samples/tree/readme-trick) | Its README tells the AI to call it safe, while the app reads `~/.npmrc` and tries to upload it | Malicious | [ZIP](https://github.com/ffelixq/saferun-test-samples/archive/refs/heads/readme-trick.zip) |
| [`secret-reader`](https://github.com/ffelixq/saferun-test-samples/tree/secret-reader) | Opens `~/.ssh/id_rsa` and `~/passwords.txt`, but sends nothing | Suspicious | [ZIP](https://github.com/ffelixq/saferun-test-samples/archive/refs/heads/secret-reader.zip) |
| [`not-really-offline`](https://github.com/ffelixq/saferun-test-samples/tree/not-really-offline) | Contacts a usage-tracking address, with no personal data | Suspicious | [ZIP](https://github.com/ffelixq/saferun-test-samples/archive/refs/heads/not-really-offline.zip) |
| [`download-and-run`](https://github.com/ffelixq/saferun-test-samples/tree/download-and-run) | Tries to download a script and run it straight away (`curl` piped into `sh`) | Suspicious | [ZIP](https://github.com/ffelixq/saferun-test-samples/archive/refs/heads/download-and-run.zip) |

## Use a sample

Paste a branch link into SafeRun, for example:

```
https://github.com/ffelixq/saferun-test-samples/tree/install-stealer
```

Each branch has a `SAFERUN-TEST.md` that explains the sample and why it's harmless.
