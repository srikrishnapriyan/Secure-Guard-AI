import os
import requests
from pathlib import Path
from dotenv import load_dotenv
from datetime import datetime, timezone
from urllib.parse import urlparse

# Load API keys from .env
load_dotenv(Path(__file__).with_name(".env"))

WHOIS_API_KEY = os.getenv("WHOIS_API_KEY")


def get_domain_age(url, api_key=None):
    try:
        api_key = WHOIS_API_KEY or api_key

        if not api_key:
            print("WHOIS API key is missing")
            return None

        # Ensure URL contains a scheme
        if not url.startswith(("http://", "https://")):
            url = "http://" + url

        parsed = urlparse(url)
        domain = parsed.hostname

        if not domain:
            return None

        # Remove www prefix
        if domain.startswith("www."):
            domain = domain[4:]

        # WHOIS API endpoint
        api_url = "https://api.api-ninjas.com/v1/whois"

        headers = {
            "X-Api-Key": api_key
        }

        response = requests.get(
            api_url,
            params={"domain": domain},
            headers=headers,
            timeout=5,
            allow_redirects=False
        )

        # Handle API errors
        if response.status_code != 200:
            print("WHOIS API Error:", response.status_code)
            return None

        data = response.json()

        if not isinstance(data, dict):
            return None

        creation_date = data.get("creation_date")

        if not creation_date:
            return None

        # Handle multiple creation dates
        if isinstance(creation_date, list):
            creation_date = creation_date[0]

        # Handle UNIX timestamp
        if (
            isinstance(creation_date, (int, float))
            or str(creation_date).isdigit()
        ):
            creation_date_obj = datetime.fromtimestamp(
                float(creation_date),
                timezone.utc
            )

        else:
            creation_date_obj = datetime.strptime(
                str(creation_date)[:10],
                "%Y-%m-%d"
            ).replace(tzinfo=timezone.utc)

        # Calculate domain age
        age_days = (
            datetime.now(timezone.utc) - creation_date_obj
        ).days

        return max(age_days, 0)

    except Exception as e:
        print("WHOIS Exception:", type(e).__name__)
        return None