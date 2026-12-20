import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import pickle

# Sample dataset (you can replace later with real dataset)
data = {
    "url_length": [20, 100, 30, 150, 25],
    "has_at": [0, 1, 0, 1, 0],
    "has_https": [1, 0, 1, 0, 1],
    "label": [0, 1, 0, 1, 0]
}

df = pd.DataFrame(data)

X = df[["url_length", "has_at", "has_https"]]
y = df["label"]

# Train model
model = RandomForestClassifier()
model.fit(X, y)

# Save model
pickle.dump(model, open("model.pkl", "wb"))

print("Model trained and saved!")
