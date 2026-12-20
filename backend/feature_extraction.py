import re
from urllib.parse import urlparse

def extract_features(url):
    parsed = urlparse(url)

    return [
        1 if re.match(r"(\d{1,3}\.){3}\d{1,3}", parsed.netloc) else 0,
        1 if len(url) > 75 else 0,
        1 if "bit.ly" in url else 0,
        1 if "@" in url else 0,
        1 if "//" in url[7:] else 0,
        1 if "-" in parsed.netloc else 0,
        len(parsed.netloc.split(".")) - 2,
        1 if parsed.scheme == "https" else 0,
        1,
        1 if "https" in parsed.netloc else 0
    ]
    