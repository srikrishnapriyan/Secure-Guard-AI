blocked_urls = [
    "phishing.com",
    "fake-login.com",
    "malicious-site.com",
    "http://login-google-security.xyz",
    "http://secure-paypal-update.net",
    "http://account-check-alert-secure.net",
    "http://update-now-login-confirm.info",
]

def is_blocklisted(url):
    for blocked in blocked_urls:
        if blocked in url:
            return True
    return False
