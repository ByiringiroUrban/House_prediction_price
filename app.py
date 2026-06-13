from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib

app = Flask(__name__)
CORS(app)

pipeline = joblib.load("models/house_price_model.pkl")


@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    df = pd.DataFrame([{
        "Area": float(data["Area"]),
        "Bedrooms": int(data["Bedrooms"]),
        "Bathrooms": int(data["Bathrooms"]),
        "Floors": int(data["Floors"]),
        "YearBuilt": int(data["YearBuilt"]),
        "Location": data["Location"],
        "Condition": data["Condition"],
        "Garage": data["Garage"]
    }])

    prediction = pipeline.predict(df)[0]

    return jsonify({
        "predicted_price": round(float(prediction), 2),
        "currency": "RWF"
    })


if __name__ == "__main__":
    app.run(debug=True)