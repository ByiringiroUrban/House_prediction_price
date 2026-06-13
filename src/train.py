import pandas as pd
import joblib

from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split

from preprocess import create_preprocessor

# Load dataset
df = pd.read_csv("data/house_prices.csv")

# Remove ID
df = df.drop(columns=["Id"])

# Features
X = df.drop(columns=["Price"])

# Target
y = df["Price"]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Preprocessor
preprocessor = create_preprocessor()

# Model
model = RandomForestRegressor(
    n_estimators=200,
    random_state=42
)

# Pipeline
pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("model", model)
])

# Train
pipeline.fit(X_train, y_train)

# Save entire pipeline
joblib.dump(pipeline, "models/house_price_model.pkl")

# Save preprocessor separately (optional)
joblib.dump(preprocessor, "models/preprocessor.pkl")

print("Model trained successfully!")

score = pipeline.score(X_test, y_test)

print("R2 Score:", score)