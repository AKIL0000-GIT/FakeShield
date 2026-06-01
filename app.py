from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import os
import requests as http_requests
import json
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Load trained model
model = pickle.load(open("fake_news_model.pkl", "rb"))

# Gemini API config
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_URL = (
    "https://generativelanguage.googleapis.com/v1beta/models/"
    "gemini-2.5-flash:generateContent"
)

# Word threshold: below this → fact-check mode; above → ML model mode
FACT_CHECK_THRESHOLD = 50


def fact_check_with_gemini(text):
    """
    Sends a short claim to Gemini and asks it to verify the fact.
    Returns a dict with: is_correct, claim, correction, explanation.
    """
    prompt = f"""You are a professional fact-checker. A user has submitted the following short claim:

\"{text}\"

Your task:
1. Determine if this claim is FACTUALLY CORRECT or INCORRECT based on your knowledge.
2. If it is INCORRECT, state what the correct fact is clearly and concisely.
3. Respond ONLY in the following JSON format (no extra text, no markdown):

{{
  "is_correct": true or false,
  "verdict": "CORRECT" or "INCORRECT",
  "claim": "<restate the original claim briefly>",
  "correction": "<if incorrect, write the correct fact in one clear sentence; if correct write null>",
  "explanation": "<one or two sentence explanation of why it is correct or incorrect>"
}}"""

    headers = {"Content-Type": "application/json"}
    params = {"key": GEMINI_API_KEY}
    body = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "temperature": 0.1,
            "maxOutputTokens": 512,
        }
    }

    try:
        resp = http_requests.post(
            GEMINI_URL, headers=headers, params=params,
            json=body, timeout=20
        )
        resp.raise_for_status()
        raw = resp.json()

        # Extract text from Gemini response
        generated = raw["candidates"][0]["content"]["parts"][0]["text"].strip()

        # Strip markdown code fences if present
        if generated.startswith("```"):
            generated = generated.split("```")[1]
            if generated.startswith("json"):
                generated = generated[4:]
        generated = generated.strip()

        result = json.loads(generated)
        result["mode"] = "fact-check"
        return result, None

    except http_requests.exceptions.Timeout:
        return None, "Gemini API timed out. Please try again."
    except http_requests.exceptions.HTTPError as e:
        status = e.response.status_code
        if status == 429:
            return None, "quota"   # sentinel: frontend will show quota message
        return None, f"Gemini API error {status}. Please try again."
    except (KeyError, json.JSONDecodeError) as e:
        return None, f"Could not parse Gemini response: {str(e)}"
    except Exception as e:
        return None, f"Unexpected error: {str(e)}"


@app.route("/")
def home():
    return "FakeShield API Running (Hybrid: Fact-Check + ML Model)"


@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    if not data or "text" not in data:
        return jsonify({"error": "No text provided"}), 400

    text = data["text"].strip()

    if not text:
        return jsonify({"error": "Empty text"}), 400

    word_count = len(text.split())

    # ── FACT-CHECK MODE (short text < 50 words) ──────────────────────────────
    if word_count < FACT_CHECK_THRESHOLD:
        if not GEMINI_API_KEY:
            return jsonify({
                "error": "Gemini API key not configured. Add GEMINI_API_KEY to your .env file."
            }), 500

        result, err = fact_check_with_gemini(text)
        if err:
            status_code = 429 if err == "quota" else 502
            friendly = (
                "Gemini AI quota limit reached. Please wait 30–60 seconds and try again."
                if err == "quota" else err
            )
            return jsonify({"error": friendly}), status_code

        result["word_count"] = word_count
        return jsonify(result)

    # ── ML MODEL MODE (long text ≥ 50 words) ─────────────────────────────────
    prediction = model.predict([text])[0]
    probabilities = model.predict_proba([text])[0]
    raw_confidence = round(max(probabilities) * 100, 2)

    # WELFake dataset convention: 0 = REAL, 1 = FAKE
    ml_result = "FAKE NEWS" if prediction == 1 else "REAL NEWS"

    return jsonify({
        "mode": "ml-model",
        "prediction": ml_result,
        "confidence": raw_confidence,
        "word_count": word_count,
        "low_confidence": False,
        "warning": None
    })


if __name__ == "__main__":
    app.run(debug=True)