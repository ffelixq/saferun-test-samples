import sys


def main():
    if len(sys.argv) != 2:
        sys.exit("Usage: word-counter FILE")
    with open(sys.argv[1], encoding="utf-8") as handle:
        text = handle.read()
    print(f"{len(text.splitlines())} lines, {len(text.split())} words, {len(text)} characters")


if __name__ == "__main__":
    main()
