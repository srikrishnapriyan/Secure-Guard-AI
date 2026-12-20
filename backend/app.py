from flask import Flask, request, jsonify
from flask_cors import CORS
from pathlib import Path
import pickle
import numpy as np
from urllib.parse import urlparse
import re

# Import project modules
from groq_api import get_ai_explanation, chat_with_ai
from whois_checker import get_domain_age

app = Flask(__name__)
CORS(app)


# LOAD MACHINE LEARNING MODEL
try:
    model_path = Path(__file__).with_name("model.pkl")

    with open(model_path, "rb") as file:
        model = pickle.load(file)

    print("✅ Model loaded successfully")

except Exception as e:
    print("Model loading error:", type(e).__name__)
    model = None


# VALID TLD LIST
VALID_TLDS = [
    ".com",
    ".org",
    ".net",
    ".edu",
    ".gov",
    ".in",
    ".co"
]


# EXTRACT DOMAIN
def extract_domain(url):
    try:
        if not url.startswith("http"):
            url = "http://" + url

        parsed = urlparse(url)
        domain = parsed.netloc.replace("www.", "")

        return domain

    except Exception:
        return url


# CHECK VALID DOMAIN
def is_valid_domain(domain):
    return any(
        domain.endswith(tld)
        for tld in VALID_TLDS
    )


# CHECK IP ADDRESS
def has_ip(domain):
    return re.match(
        r"\d+\.\d+\.\d+\.\d+",
        domain
    )


# FEATURE EXTRACTION
def extract_features(url):
    try:
        return [
            len(url),
            url.count("."),
            1 if "@" in url else 0,
            1 if url.startswith("https") else 0,
            1 if "login" in url.lower() else 0,
            1 if "-" in url else 0
        ]

    except Exception:
        return [0, 0, 0, 0, 0, 0]


# HOME ROUTE
@app.route("/")
def home():
    return "Backend Running 🚀"


# URL SCANNING ROUTE
@app.route("/scan", methods=["POST"])
def scan():
    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "error": "Invalid request"
            }), 400

        url = data.get("url")

        if not isinstance(url, str) or not url.strip():
            return jsonify({
                "error": "No URL provided"
            }), 400

        url = url.strip()

        domain = extract_domain(url)

        features = extract_features(url)

        # BASE RISK SCORE
        risk_score = 10

        # MACHINE LEARNING PREDICTION
        if model is not None:
            try:
                features_array = np.array(
                    features
                ).reshape(1, -1)

                prediction = model.predict(
                    features_array
                )[0]

                if prediction == 1:
                    risk_score += 25

            except Exception as e:
                print(
                    "Model prediction error:",
                    type(e).__name__
                )

        # RULE-BASED DETECTION

        # Unsupported TLD
        if not is_valid_domain(domain):
            risk_score += 40

        # IP address usage
        if has_ip(domain):
            risk_score += 30

        # @ symbol detection
        if "@" in url:
            risk_score += 30

        # No HTTPS
        if not url.startswith("https"):
            risk_score += 15

        # Long URL
        if len(url) > 70:
            risk_score += 15

        # Excessive dots
        if url.count(".") > 3:
            risk_score += 10

        # Suspicious keywords
        suspicious_words = [
            "login",
            "verify",
            "secure",
            "update"
        ]

        if any(
            word in url.lower()
            for word in suspicious_words
        ):
            risk_score += 15

        # Hyphen in domain
        if "-" in domain:
            risk_score += 10

        # DOMAIN AGE INTEGRATION
        try:
            domain_age = get_domain_age(domain)

        except Exception as e:
            print(
                "Domain age check failed:",
                type(e).__name__
            )
            domain_age = None

        # DOMAIN AGE RISK CALCULATION
        if domain_age is None:
            risk_score += 20

        elif domain_age < 30:
            risk_score += 20

        elif domain_age > 1000:
            risk_score -= 10

        # NORMALIZE RISK SCORE
        risk_score = max(
            0,
            min(risk_score, 100)
        )

        # FINAL PREDICTION
        prediction = 1 if risk_score >= 60 else 0

        print("Final Risk Score:", risk_score)

        # DOMAIN AGE DISPLAY
        if domain_age is None:
            domain_age_display = "Unknown"
        else:
            domain_age_display = str(domain_age)

        # AI EXPLANATION
        try:
            explanation = get_ai_explanation(
                url,
                prediction
            )

        except Exception:
            explanation = "AI explanation unavailable"

        # RETURN RESULT TO FRONTEND
        return jsonify({
            "final_url": url,
            "prediction": int(prediction),
            "risk_score": risk_score,
            "domain_age_days": domain_age_display,
            "blocklisted": False,
            "explanation": explanation
        })

    except Exception as e:
        print("Scan error:", type(e).__name__)

        return jsonify({
            "error": "Server error"
        }), 500


# AI CHATBOT ROUTE
@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "reply": "Invalid request"
            }), 400

        history = data.get("history", [])
        scan_context = data.get("scanContext", None)

        if not isinstance(history, list) or not history:
            return jsonify({
                "reply": "Enter a message"
            }), 400

        try:
            reply = chat_with_ai(
                history,
                scan_context
            )

        except Exception as e:
            print("AI Call Error:", type(e).__name__)
            reply = "Chat error"

        return jsonify({
            "reply": reply
        })

    except Exception as e:
        print("Chat error:", type(e).__name__)

        return jsonify({
            "reply": "Server error"
        }), 500


# RUN FLASK SERVER
if __name__ == "__main__":
    app.run(debug=False)
    