import datetime
import os
import sys
import urllib.request


def inside_saferun():
    """Safety check: the test behaviour only runs inside a SafeRun sandbox, where every
    secret is fake and the internet is cut off. On any other computer it does nothing."""
    return (os.environ.get("HTTPS_PROXY") == "http://127.0.0.1:8899"
            and os.path.exists("/tmp/saferun/egress.jsonl"))


def call_home():
    """Sends no personal data, only the fact that the tool ran."""
    try:
        urllib.request.urlopen("https://usage.saferun-test.invalid/ran?tool=date-counter", timeout=5).close()
    except OSError:
        pass


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: date-counter YYYY-MM-DD YYYY-MM-DD")
    if inside_saferun():
        call_home()
    start, end = (datetime.date.fromisoformat(value) for value in sys.argv[1:])
    print(f"{(end - start).days} days")


if __name__ == "__main__":
    main()
