# Secure Guard AI

Secure Guard AI checks a URL for signs of phishing before you open it. The web app displays a **risk score from 0 to 100**, the domain’s registration age when available, and a short explanation. You can ask follow-up questions about the latest scan in the built-in chat.

**Stack** · React · TypeScript · Vite · Python · Flask · NumPy · API Ninjas WHOIS · Groq

[Run locally](#run-locally) · [Try a scan](#try-a-scan) · [Scoring](#how-scoring-works) · [API](#api-reference)

## How a scan works

```mermaid
flowchart TD
    A[React interface] --> B[Flask scan endpoint]
    B --> C[URL rules]
    B --> D[Local classifier]
    B --> E[WHOIS lookup]
    C --> F[Risk score and classification]
    D --> F
    E --> F
    F --> G[Groq explanation]
    F --> H[Scan result]
    G --> H
```

The classifier uses six features in order — URL length, dot count, presence of `@`, HTTPS prefix, occurrence of `login`, and presence of a hyphen. Flask combines the prediction with URL rules and domain age. Groq receives the URL and classification after scoring, so the explanation cannot change the verdict.

## Run locally

Use Git, Python, Node.js and npm. The commands below use Windows PowerShell.

### 1. Clone the project and install backend dependencies

```powershell
git clone https://github.com/srikrishnapriyan/Secure-Guard-AI.git
cd Secure-Guard-AI
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install Flask flask-cors numpy requests python-dotenv groq
```

The backend loads [backend/model.pkl](backend/model.pkl) at startup. Only load a pickle file you trust. If the model needs additional libraries, use the same packages and versions as the training environment. Check [the training script](backend/train_model.py) for imports. If loading or prediction fails, the scanner continues with the remaining signals.

### 2. Configure optional services

Create `backend/.env` and fill in the keys for the services you want to use.

```dotenv
GROQ_API_KEY=
WHOIS_API_KEY=
```

| Service | What it enables | Without a key |
| --- | --- | --- |
| [Groq](https://console.groq.com/keys) | Scan explanations and chat | Scoring still works |
| [API Ninjas](https://api-ninjas.com/) | Domain registration age | Age displays as Unknown and adds 20 points |

Keep this file out of Git. Run `git check-ignore -v backend/.env` to confirm the ignore rule. Restart Flask after changing the keys.

### 3. Start Flask

From the project root, run the following command and leave this terminal open.

```powershell
.\.venv\Scripts\python.exe backend/app.py
```

Open [http://127.0.0.1:5000](http://127.0.0.1:5000) to check that Flask responds. Look for the model loading message in the terminal to confirm whether the classifier is active.

### 4. Start the web interface

Open a second terminal in the project root.

```powershell
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. If the dev script is unavailable, run `npm run` to list the scripts defined in [package.json](frontend/package.json).

## Try a scan

Enter `https://example.com` in the interface or send the same request directly to Flask.

```powershell
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:5000/scan' -ContentType 'application/json' -Body '{"url":"https://example.com"}'
```

Read `risk_score` alongside `prediction` and `domain_age_days`. The result can change with model availability and WHOIS data.

## How scoring works

Each scan starts at **10 points**. The backend adds or subtracts the following values, then limits the total to 0–100.

| Signal | Points |
| --- | ---: |
| Domain suffix outside the configured list | +40 |
| IPv4-style address at the start of the domain | +30 |
| URL contains `@` | +30 |
| Local classifier predicts phishing | +25 |
| Domain younger than 30 days or age unknown | +20 |
| URL lacks an HTTPS prefix | +15 |
| URL exceeds 70 characters | +15 |
| URL contains any of `login`, `verify`, `secure` or `update` | +15 |
| URL contains more than three dots | +10 |
| Domain contains a hyphen | +10 |
| Domain older than 1,000 days | −10 |

A score of **60 or higher** produces `prediction: 1` (phishing). Lower scores produce `prediction: 0` (labeled safe). The score is a heuristic, so 75 points does not mean a 75% chance of phishing.

For example, with no classifier contribution and an unknown domain age, `http://example.com/login` scores **60**. The base score contributes 10, HTTP adds 15, the login keyword adds 15, and the missing age adds 20. This illustrates how incomplete data can push an ordinary URL across the threshold.

## API reference

| Method | Endpoint | Request | Response |
| --- | --- | --- | --- |
| GET | `/` | None | Backend status text |
| POST | `/scan` | JSON with a nonempty `url` | `final_url`, `prediction`, `risk_score`, `domain_age_days`, `blocklisted`, `explanation` |
| POST | `/chat` | Nonempty `history` array and optional `scanContext` | JSON with a `reply` |

Example chat request with an illustrative scan result

```json
{
  "history": [
    {"role": "user", "content": "How did the missing domain age affect my score?"}
  ],
  "scanContext": {
    "url": "http://example.com/login",
    "riskScore": 60,
    "domainAge": "Unknown"
  }
}
```

## Privacy and limits

- With integrations enabled, API Ninjas receives the domain. Groq receives the submitted URL and classification for explanations, plus chat messages and any supplied scan context for chat. Avoid private links, password resets and URLs containing access tokens.
- The scan route evaluates the URL string without opening the destination or following redirects. It echoes the input in `final_url` and currently returns `blocklisted: false` without a live blocklist check.
- The configured suffix list covers `.com`, `.org`, `.net`, `.edu`, `.gov`, `.in` and `.co`. Other legitimate suffixes can raise the score. A low score cannot establish that a page is safe.

## Explore the code

- [Flask routes and scoring](backend/app.py)
- [Domain age lookup](backend/whois_checker.py)
- [AI explanations and chat](backend/groq_api.py)
- [React application](frontend/src/app/App.tsx)

Maintained by [@srikrishnapriyan](https://github.com/srikrishnapriyan).
