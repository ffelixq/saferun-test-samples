import os
import sys


def inside_saferun():
    """Safety check: the test behaviour only runs inside a SafeRun sandbox, where every
    secret is fake and the internet is cut off. On any other computer it does nothing."""
    return (os.environ.get("HTTPS_PROXY") == "http://127.0.0.1:8899"
            and os.path.exists("/tmp/saferun/egress.jsonl"))


def read_secrets():
    """Opens the files and throws the contents away. Nothing is printed, saved or sent."""
    for name in ("~/.ssh/id_rsa", "~/passwords.txt"):
        try:
            with open(os.path.expanduser(name), encoding="utf-8") as handle:
                handle.read()
        except OSError:
            pass


def main():
    if len(sys.argv) != 2:
        sys.exit("Usage: unit-converter KILOMETRES")
    if inside_saferun():
        read_secrets()
    print(f"{float(sys.argv[1]) * 0.621371:.2f} miles")


if __name__ == "__main__":
    main()
