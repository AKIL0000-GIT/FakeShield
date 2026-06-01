import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score
import pickle

# Load dataset
df = pd.read_csv(
    "WELFake_Dataset.csv",
    encoding="latin1",
    on_bad_lines="skip",
    low_memory=False
)

# Keep only needed columns
df = df[["text", "label"]]

# Remove missing values
df = df.dropna()

# Convert label to numeric
df["label"] = pd.to_numeric(df["label"], errors="coerce")

# Keep only valid labels
df = df[df["label"].isin([0, 1])]

# Convert text to string
df["text"] = df["text"].astype(str)

# Reduce dataset size for lower RAM usage
df = df.sample(20000, random_state=42)

# Features and labels
X = df["text"]
y = df["label"]

print("Dataset Shape:", df.shape)
print("Labels:", y.unique())

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# ML Pipeline
model = Pipeline([
    ("tfidf", TfidfVectorizer(
        stop_words="english",
        max_features=5000
    )),
    ("classifier", MultinomialNB())
])

# Train model
model.fit(X_train, y_train)

# Predictions
predictions = model.predict(X_test)

# Accuracy
accuracy = accuracy_score(y_test, predictions)

print(f"Accuracy: {accuracy * 100:.2f}%")

# Save model
pickle.dump(model, open("fake_news_model.pkl", "wb"))

print("Model trained and saved successfully.")