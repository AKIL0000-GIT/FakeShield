# 🛡️ FakeShield — AI-Powered Fake News & Fact-Check Platform

A full-stack misinformation detection web app with a **hybrid AI engine**:
- **Short claims** (< 50 words) → Fact-checked in real-time by **Google Gemini 2.5 Flash**
- **Full articles** (≥ 50 words) → Classified by a custom-trained **ML model** (TF-IDF + Naive Bayes)

---

## 🚀 Features

- 🔍 **Fact-Check Mode** — Verifies short factual claims (e.g. *"The PM of India is Modi"*) and returns ✅ CORRECT or ❌ INCORRECT with the correct fact
- 📊 **Article Analysis Mode** — Classifies full news articles as REAL or FAKE with a confidence score and risk meter
- ⏰ **Knowledge Cutoff Notice** — Warns users when results may not reflect recent events
- 📜 **History Tracking** — Saves past analyses in localStorage
- 🌗 **Dark / Light Theme**
- 📋 **Copy & Export** results as JSON

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), Tailwind CSS |
| Backend | Python, Flask, Flask-CORS |
| ML Model | scikit-learn (TF-IDF + Naive Bayes) |
| AI Fact-Check | Google Gemini 2.5 Flash API |
| Dataset | WELFake (72,134 news articles) |

---

## ⚙️ Setup & Run

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/fakeshield.git
cd fakeshield
```

### 2. Backend Setup
```bash
pip install flask flask-cors scikit-learn python-dotenv requests
```

Create a `.env` file in the root:
```
GEMINI_API_KEY=your_gemini_api_key_here
```
Get a free key at: https://aistudio.google.com/app/apikey

> **Note:** The ML model (`fake_news_model.pkl`) and dataset (`WELFake_Dataset.csv`) are not included in the repo due to size. Train the model yourself using `train_model.py` after downloading the dataset from [Kaggle](https://www.kaggle.com/datasets/saurabhshahane/fake-news-classification).

### 3. Train the ML Model (first time only)
```bash
python train_model.py
```

### 4. Start the Flask API
```bash
python app.py
```
API runs at: `http://127.0.0.1:5000`

### 5. Start the Frontend
```bash
cd fakeshield
npm install
npm run dev
```
App runs at: `http://localhost:5173`

---

## 📸 How It Works

```
User Input
    │
    ├── < 50 words? ──► FACT-CHECK MODE (Gemini AI)
    │                       ✅ CORRECT / ❌ INCORRECT + correction
    │
    └── ≥ 50 words? ──► ML MODEL MODE (TF-IDF + Naive Bayes)
                            REAL NEWS / FAKE NEWS + confidence %
```

---

## 📄 License

MIT License — feel free to use, modify, and share.
